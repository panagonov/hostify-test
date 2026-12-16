import {type Locator, type Page} from '@playwright/test';
import {GridPage} from './GridPage';

/**
 * Settings › Exchange rates (1.0.86) — the account's own rates, used by EVERY conversion of the account (invoices, payments,
 * reservations, prices, reports). LOOK ONLY (the QA person, 2026-12-16): a setting of the whole account — nothing is created,
 * edited or removed; „Create a new exchange rate“ is only read by state.
 */
export class ExchangeRatesPage extends GridPage {
    static readonly PATH = '/settings/exchangeRates';

    constructor(page: Page) {
        super(page, 'exchangeRate');
    }

    /** The menu's entry of the page (Settings, `data-test="exchangeRates"`). */
    get menuEntry(): Locator {
        return this.page.locator('[data-test="exchangeRates"]');
    }

    /** The column headers as the grid shows them. */
    async headers(): Promise<string[]> {
        return (await this.page.locator('.ant-table thead th').allInnerTexts()).map(t => t.trim()).filter(Boolean);
    }

    /** The rows' cells as texts (the „No data“ row is not a row). */
    async rowTexts(): Promise<string[][]> {
        return this.page.locator('.ant-table-tbody tr.ant-table-row').evaluateAll(rows =>
            rows.map(r => Array.prototype.map.call(r.querySelectorAll('td'), (td: Element) => (td.textContent || '').trim()) as string[]));
    }
}
