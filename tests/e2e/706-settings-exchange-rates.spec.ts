import {test, expect} from '../helpers/fixtures';
import {ExchangeRatesPage} from '../helpers/page-objects/ExchangeRatesPage';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 706 — Settings › Exchange rates (1.0.86; the QA person 2026-12-16): LOOK ONLY — a setting of the WHOLE account (every
 * conversion of invoices, payments, reservations, prices and reports uses it), so nothing is created, edited or removed.
 * @qa-description: Settings › Exchange rates — само гледане: страницата от менюто, колоните, редовете и стойностите сверени с API; „Create a new exchange rate“ се чете по състояние; нищо не се променя (настройка на целия акаунт)
 * @qa-level: regression
 *
 * Proves: the page opens through the Settings menu (`data-test="exchangeRates"`; the inventory of 2026-12-04 does not know it
 * yet) and is presentable; its columns are Pair, From currency, To currency, Rate, Accepted deviation %, Updated; the grid's rows
 * are the API's `exchangeRate` records — the same count, and each record's pair, currencies and rate in its row (0 on 1.0.86:
 * the QA account has no rate of its own, every pair converts at the market rate); „Create a new exchange rate“ is READ by state,
 * never pressed. NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
test.describe('706 settings › exchange rates, look only', () => {
    test.setTimeout(300_000);

    test('the page from the menu, the columns, the rows = the API’s rates; nothing changed', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const rates = await adminApi.search<any>('exchangeRate', {size: 100});
        await signInAs('admin');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('settings');
        const er = new ExchangeRatesPage(page);
        await er.menuEntry.click();
        await expect(page, 'the menu opens Exchange rates').toHaveURL(/\/settings\/exchangeRates/);
        await er.waitLoaded();
        await er.clearFilters();
        expectPresentable(await probePage(page, testInfo, 'exchange-rates'));
        expect(await er.headers(), 'the columns').toEqual(['PAIR', 'FROM CURRENCY', 'TO CURRENCY', 'RATE', 'ACCEPTED DEVIATION, %', 'UPDATED']);
        const rows = await er.rowTexts();
        expect(rows.length, 'one row per rate of the API').toBe(rates.length);
        for (const r of rates) {
            const row = rows.find(cells => cells.some(c => c === String(r.name)));
            expect.soft(row, `the row of „${r.name}“`).toBeTruthy();
            if (!row) continue;
            const text = row.join(' | ');
            for (const v of [r.from, r.to].map(c => String(c?.code ?? c?.name ?? c ?? '').toUpperCase()))
                expect.soft(text.toUpperCase(), `„${r.name}“ shows its currency ${v}`).toContain(v);
            expect.soft(row.some(c => Number(c.replace(/[^\d.]/g, '')) === Number(r.value)), `„${r.name}“ shows its rate ${r.value}`).toBe(true);
        }
        const create = await er.createButton.isVisible() ? (await er.createButton.isEnabled() ? 'enabled' : 'disabled') : 'няма';
        testInfo.annotations.push({type: 'Exchange rates', description: `${rates.length} курса на акаунта; Create: ${create} (не се натиска)`});
        expect(refused, 'nothing was written').toEqual([]);
    });
});
