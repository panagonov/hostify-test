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
     * A period button by its text („This month“, „Next 12 months (on the books)“) — a read. 1.0.86: the periods are tabs
     * (`role="tab"`) and each has a hidden `button[data-pill]` copy (measured for the „…“ overflow) — only the visible one.
     */
    period(text: RegExp): Locator {
        return this.page.locator('[role="tab"], button, .ant-segmented-item').filter({hasText: text, visible: true}).first();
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

    /** The pivot's head rows (their cells' texts) and the cells of the row whose header holds `name`. */
    async pivotRow(name: string): Promise<{heads: string[][]; cells: string[] | null}> {
        return this.page.evaluate(n => {
            const heads = Array.from(document.querySelectorAll('.ant-table thead tr')).map(tr => Array.from(tr.querySelectorAll('th')).map(th => (th.textContent || '').trim()));
            const row = Array.from(document.querySelectorAll('.ant-table tbody tr')).find(tr => (tr.querySelector('td')?.textContent || '').includes(n));
            return {heads, cells: row ? Array.from(row.querySelectorAll('td')).map(td => (td.textContent || '').trim()) : null};
        }, name);
    }
}
