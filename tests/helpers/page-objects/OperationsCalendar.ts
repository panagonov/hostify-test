import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

export type OpsView = 'Day' | 'Week' | 'Work Week' | 'Month' | 'Agenda';
const VIEWS: OpsView[] = ['Day', 'Week', 'Work Week', 'Month', 'Agenda'];

/**
 * Tasks › Operations calendar (`/operations/calendar`, 1.0.86): the view select (Day / Week / Work Week / Month / Agenda), ‹ Today ›
 * and the shown date. The person's view and day are kept by the application (`gridDecorator`, parent `calendar`,
 * `searchSettings.settings.view / date`) and put back at the end of every test by the grid state guard (gridState.ts) — a spec
 * sets the view IT needs and never counts on the one it finds (the QA person, 2026-12-17).
 * GAPs (docs/selectors.md): no data-test on the view select, ‹ ›, nor on the shown date — their visible names / text.
 */
export class OperationsCalendar extends BasePage {
    constructor(page: Page) { super(page); }
    /** The view select's shown value: it carries its name in `title` (`.ant-select-content[title="Day"]`; look of 2026-12-16). */
    get viewSelect(): Locator {
        return this.page.locator(VIEWS.map(v => `.ant-select-content[title="${v}"]`).join(', ')).first();
    }
    async view(): Promise<string> {
        await expect(this.viewSelect, 'the view select').toBeVisible({timeout: 15_000});
        return (await this.viewSelect.getAttribute('title')) || '';
    }
    /**
     * Sets the view. A click on the shown value did not always open the list (trial 2026-12-16) — then the select's own combobox
     * and ArrowDown; the option is scrolled into the list's sight before the click (from Week, „Month“ was out of sight and the
     * click waited — trial 2026-12-17); the view is read after each try, at most three.
     */
    /** The calendar's Search (over the calendar, next to „Create a new calendar“; no data-test — GAP): the term, then Enter. With
     *  the demo data a day is covered by the many-day demo tasks and an event of ours is not drawn without it (253, the trial of
     *  2026-12-22). The person's search is put back by the grid state guard (gridState.ts). */
    async search(term: string) {
        const box = this.page.getByPlaceholder('Search', {exact: true}).first();
        await expect(box, 'the calendar\'s Search').toBeVisible({timeout: 15_000});
        await box.fill(term);
        await box.press('Enter');
        await this.page.waitForTimeout(1500);
    }
    async setView(view: OpsView) {
        // the optional „Demo data is ready“ dialog (the account's demo data, 2026-12-21) comes again with a page load and covers the
        // select: its clicks went to the dialog and the view stayed Day (253, the night of 2026-12-21 and the trial of 2026-12-22).
        // Dismissed with its OK when it is there (CLAUDE.md allows dismissing an optional dialog)
        const ready = this.page.locator('.ant-modal').filter({hasText: /Demo data is ready/i});
        if (await ready.waitFor({state: 'visible', timeout: 3_000}).then(() => true, () => false)) {
            await ready.getByRole('button', {name: /^\s*OK\s*$/}).click({timeout: 5_000}).catch(() => undefined);
            await ready.waitFor({state: 'hidden', timeout: 10_000}).catch(() => undefined);
        }
        if ((await this.view()) === view) return;
        const option = this.page.locator(`.ant-select-dropdown:visible .ant-select-item-option[title="${view}"]`).first();
        for (let k = 0; k < 3 && (await this.viewSelect.getAttribute('title')) !== view; k++) {
            await this.viewSelect.click();
            if (!(await option.waitFor({state: 'visible', timeout: 3_000}).then(() => true, () => false))) {
                await this.viewSelect.locator('input[role="combobox"]').focus();
                await this.page.keyboard.press('ArrowDown');
            }
            await option.scrollIntoViewIfNeeded().catch(() => undefined);
            await option.click({timeout: 10_000}).catch(() => this.page.keyboard.press('Escape'));
            await this.page.waitForTimeout(1500);
        }
        await expect(this.viewSelect, `the view ${view}`).toHaveAttribute('title', view);
    }
    get today(): Locator { return this.page.getByRole('button', {name: /^\s*Today\s*$/}).first(); }
    /** The arrow after Today (GAP `ops-cal-next`). */
    get next(): Locator { return this.today.locator('xpath=following-sibling::button[1]'); }
    /** The shown date of the Day view, „Thursday Dec 17“ (GAP `ops-cal-date`). */
    get dateLabel(): Locator {
        return this.page.getByText(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) [A-Z][a-z]{2} \d{1,2}$/).first();
    }
    /** The Day view's label of a date, as the calendar writes it (en-US, the suite's time zone). */
    static dayLabel(d: Date): string {
        const o = (x: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', {...x, timeZone: 'Europe/Sofia'});
        return `${o({weekday: 'long'})} ${o({month: 'short'})} ${o({day: 'numeric'})}`;
    }
}
