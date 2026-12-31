import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Calendar (`/multiCalendar`, data-test `multi-calendar`, 1.0.35): a row per listing, a cell per night
 * (`td[data-test="mc-cell"][data-listing][data-date][data-state]`). Dragging over nights opens the selection bar
 * (`mc-sel-price`, `mc-sel-block`, `mc-sel-more`, `mc-sel-close`); „More“ opens „Update Calendar“ (its „Add reservation“
 * opens the dialog „Add reservation“). Never pressed: Sync (the toolbar) — channels are look-only.
 */
export class MultiCalendar extends BasePage {
    constructor(page: Page) { super(page); }
    get root(): Locator { return this.locator('multi-calendar'); }
    cell(listingId: string, date: string): Locator {
        return this.page.locator(`td[data-test="mc-cell"][data-listing="${listingId}"][data-date="${date}"]`);
    }
    async open() {
        await this.goto('/multiCalendar');
        await expect(this.root, 'the Calendar').toBeVisible({timeout: 45_000});
        await this.waitForSpinners().catch(() => undefined);
    }
    async search(text: string) {
        await this.locator('mc-search').fill(text);
        await this.page.waitForTimeout(1500);
    }
    /** Drags over the nights `from` … `to` (both included) of the listing, as a person selects them. */
    async select(listingId: string, from: string, to: string) {
        const a = this.cell(listingId, from), b = this.cell(listingId, to);
        await expect(a, `the night ${from} in the Calendar`).toBeVisible({timeout: 30_000});
        await b.scrollIntoViewIfNeeded();
        await a.scrollIntoViewIfNeeded();
        const ba = (await a.boundingBox())!, bb = (await b.boundingBox())!;
        await this.page.mouse.move(ba.x + ba.width / 2, ba.y + ba.height / 2);
        await this.page.mouse.down();
        await this.page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, {steps: 8});
        await this.page.mouse.up();
        await expect(this.locator('mc-sel-more'), 'the selection bar').toBeVisible({timeout: 15_000});
    }
    get selectionNights(): Locator { return this.locator('mc-selection-nights'); }

    /** The first day the grid shows (its first night cell's date; 251). */
    /**
     * The first night ON SCREEN. Since the Calendar scrolls without end (client 1.5.413) it draws a few days more than the
     * screen shows, and the days scroll under the listing's name: the first night drawn is not the first one seen. The
     * first seen is the first whose left edge is not under the row's sticky name cell — on the paged Calendar before it,
     * simply the first night.
     */
    async firstDay(): Promise<string> {
        await this.page.waitForTimeout(800);
        const cell = this.page.locator('td[data-test="mc-cell"]').first();
        await expect(cell, 'a night in the grid').toBeVisible({timeout: 20_000});
        return cell.evaluate((first: Element) => {
            const row = first.parentElement!;
            const sticky = Array.from(row.children).find(td => getComputedStyle(td).position === 'sticky');
            const edge = sticky ? sticky.getBoundingClientRect().right - 1 : -Infinity;
            const seen = Array.from(row.querySelectorAll('td[data-test="mc-cell"]')).find(td => td.getBoundingClientRect().left >= edge);
            return (seen || first).getAttribute('data-date') || '';
        });
    }

    /** The View panel (`mc-display` → `mc-view-panel`, 1.0.86) and its switches: `mc-show-prices`, `mc-show-minstay`,
     *  `mc-color-by-channel`, `mc-show-seasons` … — the person's own view. */
    private async viewSwitch(dataTest: string): Promise<Locator> {
        if (!(await this.locator('mc-view-panel').isVisible().catch(() => false))) await this.locator('mc-display').click();
        await expect(this.locator('mc-view-panel'), 'the View panel').toBeVisible({timeout: 10_000});
        return this.locator(dataTest);
    }
    async displayOption(dataTest: string): Promise<boolean> {
        const on = (await (await this.viewSwitch(dataTest)).getAttribute('aria-checked')) === 'true';
        await this.closeViewPanel();
        return on;
    }
    async setDisplayOption(dataTest: string, on: boolean) {
        const sw = await this.viewSwitch(dataTest);
        if (((await sw.getAttribute('aria-checked')) === 'true') !== on) await sw.click();
        // „Show the legend“ opens the legend's strip above the calendar and the panel moves with it: a click in that moment
        // can miss (look 2026-12-17) — one more click when the state did not change in 5 s
        if (!(await expect(sw).toHaveAttribute('aria-checked', String(on), {timeout: 5_000}).then(() => true, () => false))) await sw.click();
        await expect(sw, `${dataTest} ${on ? 'on' : 'off'}`).toHaveAttribute('aria-checked', String(on));
        await this.closeViewPanel();
    }
    /** The panel closes with an animation: a click while it closes misses (trial 2026-12-16) — waited until it is gone. */
    private async closeViewPanel() {
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(800);
        // Escape does not always close the popover: a click outside it (the page title's corner) does
        if (await this.locator('mc-view-panel').isVisible().catch(() => false)) await this.page.mouse.click(600, 30);
        await expect(this.locator('mc-view-panel'), 'the View panel closes').toBeHidden({timeout: 10_000});
    }

    /** Filters › Tag (`mc-filters` → `mc-tag`). */
    async filterTag(name: string) {
        if (!(await this.locator('mc-tag').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        await this.locator('mc-tag').click();
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first();
        await expect(o, `the tag „${name}“`).toBeVisible({timeout: 15_000});
        await o.click();
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(1500);
    }
    /** Filters › City (`mc-filters` → `mc-city`, 1.0.87): the options read (the dropdown closed again), one picked, cleared —
     *  like the Tag (a multiple select; look 2026-12-17). */
    async cityOptions(): Promise<string[]> {
        if (!(await this.locator('mc-city').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        await this.locator('mc-city').click();
        const list = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option');
        await expect(list.first(), 'the city filter offers cities').toBeVisible({timeout: 15_000});
        const texts = (await list.allInnerTexts()).map(t => t.trim());
        await this.page.keyboard.press('Escape');
        return texts;
    }
    /** Whether the city filter offers `name`: typed into its search, since the dropdown draws only the rows in view (a virtual
     *  list — with the demo data's 30+ cities „Sofia“ is not drawn; the night of 2026-12-21). */
    async offersCity(name: string): Promise<boolean> {
        if (!(await this.locator('mc-city').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        await this.locator('mc-city').click();
        // fill, not type: a text left in the search by an earlier look would add up („SofiaSofia“ — trial 2026-12-22)
        await this.locator('mc-city').locator('input').first().fill(name);
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first();
        const offered = await o.waitFor({state: 'visible', timeout: 10_000}).then(() => true, () => false);
        await this.locator('mc-city').locator('input').first().fill('');
        await this.page.keyboard.press('Escape');
        return offered;
    }
    async filterCity(name: string) {
        if (!(await this.locator('mc-city').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        await this.locator('mc-city').click();
        // typed first: the dropdown draws only the rows in view (offersCity)
        // fill, not type: a text left in the search by an earlier look would add up („SofiaSofia“ — trial 2026-12-22)
        await this.locator('mc-city').locator('input').first().fill(name);
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first();
        await expect(o, `the city „${name}“`).toBeVisible({timeout: 15_000});
        await o.click();
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(1500);
    }
    async clearCity() {
        if (!(await this.locator('mc-city').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        const input = this.locator('mc-city').locator('input').first();
        for (let k = 0; k < 5 && await this.locator('mc-city').locator('.ant-select-selection-item, .ant-select-content-item:not(.ant-select-content-item-prefix):not(.ant-select-content-item-suffix)').count(); k++) {
            await input.click();
            await this.page.keyboard.press('Backspace');
        }
        await this.page.keyboard.press('Escape');
        await expect(this.locator('mc-city').locator('.ant-select-placeholder'), 'no city left in the filter').toBeVisible({timeout: 10_000});
        await this.page.waitForTimeout(1500);
    }
    /** The listings' view of the toolbar (`mc-view`): All / Active / Inactive listings. */
    async listingsView(): Promise<string> { return (await this.locator('mc-view').innerText()).trim(); }
    async setListingsView(name: 'All listings' | 'Active listings' | 'Inactive listings' | string) {
        await this.locator('mc-view').click();
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first();
        await expect(o, `the view „${name}“`).toBeVisible({timeout: 15_000});
        await o.click();
        await expect(this.locator('mc-view'), `the view „${name}“ is chosen`).toContainText(name, {timeout: 10_000});
        await this.page.waitForTimeout(1500);
    }

    /** The tags the filter offers (only tags some listing carries — trial 2026-12-16); the dropdown closed again. */
    async tagOptions(): Promise<string[]> {
        const list = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option');
        let texts: string[] = [];
        // the list may shut again right after it opened (1.0.107, the Glass look — the trial of 2026-12-23 read [] with the Tag
        // select focused and its list closed): read until it holds options, opening it again whenever it is shut
        await expect(async () => {
            if (!(await this.locator('mc-tag').isVisible())) await this.locator('mc-filters').click();
            if (!(await list.first().isVisible())) await this.locator('mc-tag').click();
            await expect(list.first()).toBeVisible({timeout: 3_000});
            texts = (await list.allInnerTexts()).map(t => t.trim()).filter(Boolean);
            expect(texts.length).toBeGreaterThan(0);
        }, 'the tag filter offers tags').toPass({timeout: 20_000});
        await this.page.keyboard.press('Escape');
        return texts;
    }
    async clearTag() {
        if (!(await this.locator('mc-tag').isVisible().catch(() => false))) await this.locator('mc-filters').click();
        // a MULTIPLE select (1.0.86): Backspace in its input removes the last tag picked — until none is left
        const input = this.locator('mc-tag').locator('input').first();
        for (let k = 0; k < 5 && await this.locator('mc-tag').locator('.ant-select-selection-item, .ant-select-content-item:not(.ant-select-content-item-prefix):not(.ant-select-content-item-suffix)').count(); k++) {
            await input.click();
            await this.page.keyboard.press('Backspace');
        }
        await this.page.keyboard.press('Escape');
        await expect(this.locator('mc-tag').locator('.ant-select-placeholder'), 'no tag left in the filter').toBeVisible({timeout: 10_000});
        await this.page.waitForTimeout(1500);
    }

    /** The legend's names (`mc-legend-toggle` shows it; GAP: no data-test on its entries). */
    async legendTexts(): Promise<string[]> {
        await this.legendToggle();
        const text = await this.root.innerText();
        const m = text.match(/Legend([\s\S]*?)What the marks mean/);
        return (m ? m[1] : '').split('\n').map(t => t.trim()).filter(Boolean);
    }
    async legendToggle() {
        await this.locator('mc-legend-toggle').click();
        await this.page.waitForTimeout(800);
    }
    /** „More“ of the selection bar → the dialog „Update Calendar“. */
    async more(): Promise<UpdateCalendar> {
        await this.locator('mc-sel-more').click();
        const d = new UpdateCalendar(this.page);
        await expect(d.root, 'the dialog „Update Calendar“').toBeVisible({timeout: 20_000});
        return d;
    }
}

/** The dialog „Update Calendar“ of the selected nights. GAP: no data-test on its controls — their visible names. */
export class UpdateCalendar extends BasePage {
    readonly root: Locator;
    constructor(page: Page) {
        super(page);
        this.root = page.getByRole('dialog').filter({hasText: /Update Calendar/}).last();
    }
    get addReservation(): Locator { return this.root.getByRole('button', {name: /Add reservation/}); }
    /** A choice of a group by its exact text: „Blocked“, „Available (Default)“ (Availability), „Set“ (Daily price). */
    choice(text: string): Locator {
        const re = new RegExp(`^\\s*${text.replace(/[()]/g, m => '\\' + m)}\\s*$`);
        return this.root.locator('label.ant-radio-button-wrapper, label.ant-radio-wrapper').filter({hasText: re}).first();
    }
    /** The dialog closed without a change (its × — nothing is saved; QA-542). */
    async close() {
        await this.root.getByRole('button', {name: /^\s*(Close|Cancel)\s*$/}).first().click();
        await expect(this.root, 'Update Calendar closes').toBeHidden({timeout: 15_000});
    }
    get periodStart(): Locator { return this.root.getByRole('textbox', {name: /^Period$/}); }
    get periodEnd(): Locator { return this.root.getByRole('textbox', {name: /^End date$/}); }
    get blockReason(): Locator { return this.root.getByRole('combobox', {name: /Block reason/}).first(); }
    /** The period of the dialog: filled from the selection; a start the dialog left empty is typed (YYYY-MM-DD). */
    async ensurePeriod(fromIso: string, toIso: string) {
        for (const [box, v] of [[this.periodStart, fromIso], [this.periodEnd, toIso]] as const) {
            if (await box.inputValue()) continue;
            await box.click();
            await box.fill(v);
            await this.page.keyboard.press('Enter');
        }
        await expect(this.periodStart, 'the period starts').not.toHaveValue('');
        await expect(this.periodEnd, 'the period ends').not.toHaveValue('');
    }
    /** The End date of the period typed (YYYY-MM-DD) whatever the dialog filled in — the listing's Calendar tab opens the dialog
     *  of ONE clicked day (236, the look of 2026-12-22). */
    async setPeriodEnd(toIso: string) {
        await this.periodEnd.click();
        await this.periodEnd.fill(toIso);
        await this.page.keyboard.press('Enter');
        await expect(this.periodEnd, 'the period ends on the chosen day').toHaveValue(toIso);
    }
    async pickBlockReason(): Promise<string> {
        await this.blockReason.click();
        const o = this.page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').first();
        await expect(o, 'a block reason').toBeVisible({timeout: 15_000});
        const t = (await o.innerText()).trim();
        await o.click();
        return t;
    }
    get dailyPrice(): Locator { return this.root.getByPlaceholder('0.00').first(); }
    /** „Min stay“ of the period (1.0.86: No change / Custom / Default and a number; 252; GAP: no data-test — its label and the
     *  radio group and number that follow it). */
    private get minStayLabel(): Locator { return this.root.getByText('Min stay', {exact: true}).first(); }
    minStayChoice(text: 'No change' | 'Custom' | 'Default'): Locator {
        return this.minStayLabel.locator(`xpath=following::label[contains(@class,"ant-radio")][normalize-space(.)="${text}"][1]`);
    }
    get minStay(): Locator { return this.minStayLabel.locator('xpath=following::input[@role="spinbutton"][1]'); }
    get save(): Locator { return this.root.getByRole('button', {name: /^\s*(save\s+|check\s+)?(Save|Apply|Update)\s*$/}).last(); }
}
