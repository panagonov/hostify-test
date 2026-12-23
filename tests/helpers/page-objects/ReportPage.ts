import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * A report of Reporting (group 6, 1.0.47): a dashboard (Overview, Inbox reports) or the pivot of Listing performance —
 * its period buttons, its widgets and the pivot's table. No data-test on them yet (docs/selectors.md → Gaps, 2026-12-01):
 * by their texts and antd's parts.
 */
export class ReportPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    /**
     * A period button by its text („This month“, „Next 12 months (on the books)“) — the one ON SCREEN, a read. The
     * dashboard draws every period a second time out of sight, before its row (`.hydra-dashboard-period-measure`, what it
     * measures the row with — hydra-dashboard 1.10.1): the first button by text was that copy, and a click waited for it to
     * show (QA-717 / QA-718, 1.0.86). From hydra-dashboard 1.12.4 the pressable one is `data-test="dashboard-period-<value>"`.
     */
    period(text: RegExp): Locator {
        return this.page.locator('button:visible, .ant-segmented-item:visible').filter({hasText: text}).first();
    }

    /**
     * Chooses a period: its pill, or — when the row is too narrow for it — the item of the „more“ menu at the row's end
     * (`.hydra-dashboard-period-more`, „…“ or the active hidden period's name).
     */
    async choosePeriod(text: RegExp) {
        const pill = this.period(text);
        const more = this.page.locator('[data-test="dashboard-period-more"], .hydra-dashboard-period-more').filter({visible: true}).first();
        // both can be on screen at once (1.0.87: the pill `dashboard-period-thisMonth` AND the „more“ menu — a strict-mode
        // failure in the night of 2026-12-16): either one is enough here
        await expect(pill.or(more).first(), `the period ${text} or the „more“ menu`).toBeVisible({timeout: 30_000});
        // the pill is drawn a moment after the „more“ menu (trial 2026-12-17: the menu was opened while „This month“ was about to
        // show, and the menu does not hold it) — the pill is waited for first
        if (await pill.waitFor({state: 'visible', timeout: 5_000}).then(() => true, () => false)) {
            await pill.click();
            return;
        }
        await more.click();
        await this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({hasText: text}).first().click();
    }

    /** A button of the report's toolbar by its text („Excel“, „Export page CSV“). */
    button(text: RegExp): Locator {
        return this.page.locator('button').filter({hasText: text}).first();
    }

    /** Waits until the dashboard's widgets show `text` (their figures come seconds after the page). */
    async waitForWidget(text: RegExp, timeout = 60_000) {
        const widget = this.page.locator('.hydra-dashboard-widget, .hydra-kpi-card').filter({hasText: text}).first();
        await expect(widget, `the widget ${text}`).toBeVisible({timeout});
        // its FIGURE, not the title over a loading skeleton (402 on 1.0.48 read the card before its value — a test defect,
        // the QA person 2026-12-04): a number (or „No data“) right after the title, and no skeleton left in the card
        await expect(widget, `the widget ${text} shows its figure`).toHaveText(new RegExp(`${text.source}\\s*(€?\\s*[\\d.,]*\\d|No data)`, text.flags), {timeout});
        await expect(widget.locator('.ant-skeleton'), `the widget ${text} has no loading skeleton`).toHaveCount(0, {timeout});
    }

    /** The widgets of a dashboard: their texts (title and figure), as a person reads them. */
    async widgetTexts(): Promise<string[]> {
        return this.page.locator('.hydra-dashboard-widget, .hydra-kpi-card').evaluateAll(els => els
            .filter(e => (e as HTMLElement).getBoundingClientRect().width > 0)
            .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim()));
    }

    /** The widgets' LINES (innerText, one entry per line) — the figures of a widget apart from each other (the Nights widget of a
     *  listing's Performance glues „Booked“, 3 and 30% in its textContent; 237, 2026-12-22). The first line is the title. */
    async widgetLines(): Promise<string[][]> {
        return this.page.locator('.hydra-dashboard-widget').evaluateAll(els => els
            .filter(e => (e as HTMLElement).getBoundingClientRect().width > 0)
            .map(e => (e as HTMLElement).innerText.split('\n').map(l => l.trim()).filter(Boolean)));
    }

    /** The pivot's head rows (their cells' texts) and the cells of the row whose header holds `name`. */
    async pivotRow(name: string): Promise<{heads: string[][]; cells: string[] | null}> {
        return this.page.evaluate(n => {
            const heads = Array.from(document.querySelectorAll('.ant-table thead tr')).map(tr => Array.from(tr.querySelectorAll('th')).map(th => (th.textContent || '').trim()));
            const row = Array.from(document.querySelectorAll('.ant-table tbody tr')).find(tr => (tr.querySelector('td')?.textContent || '').includes(n));
            return {heads, cells: row ? Array.from(row.querySelectorAll('td')).map(td => (td.textContent || '').trim()) : null};
        }, name);
    }
}
