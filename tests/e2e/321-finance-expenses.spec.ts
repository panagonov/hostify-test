import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 321 — Finance › Expenses: a cost (a supplier's invoice) of our listing through „New cost“ — created, found, removed.
 * Never paid, never sent (CLAUDE.md — Finance).
 * @qa-description: Finance › Expenses — разход на наша обява през „New cost“: отказ на празен, запис (25 €), в грида, издаден (API); разходът и доставчикът — известни остатъци; никога плащане или изпращане
 * @qa-level: regression
 *
 * Proves, on our listing (API): „New cost (supplier invoice)“ refuses an empty save (Date, Description, Amount, Property);
 * „QA Expense Linen <run mark>“, 25 € gross, for our listing, is saved and is in the grid of Expenses with its amount; read
 * back through the API it is ISSUED with the final price 25. „Import CSV“ is never pressed; the cost is never paid, sent
 * or annulled.
 * Cleanup (the QA person, 2026-11-30): „New cost“ saves the cost ISSUED at once and an issued document cannot be removed
 * („Only draft documents can be removed.“) — the cost and its vendor („Can`t remove an item with db relations“) are KNOWN
 * LEFTOVERS, named with their id in the report; the demo wipe of 002 removes them (seen 2026-11-30). Any other refusal
 * is a STOP. Creates: listing ×1, vendor ×1 (API), a cost ×1 — the three known leftovers. The cost needs a vendor
 * (1.0.37: „Please enter vendor“ though the field is not marked required). Needs: 003 green.
 */
const SPEC = '321';
const DESC = `QA Expense Linen ${RUN_TAG}`;

test.describe('321 finance › expenses', () => {
    test.setTimeout(300_000);

    test('a cost of our listing: refused empty, saved, in the grid, issued with its amount; a known leftover', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let vendorId = '';
        let costId = '';
        try {
            const listing = await seed.listing(`QA G4 Expense Listing ${RUN_TAG}`, {price: 100});
            // the cost needs a vendor (1.0.37: „Please enter vendor“, not marked required) — ours, made through the API
            const vendor = await adminApi.must<any>('POST', '/vendor', {name: `QA Vendor ${RUN_TAG}`});
            vendorId = vendor.id;
            await signInAs('admin');
            const grid = new GridPage(page, 'invoice');
            await grid.goto('/finance/expenses');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'expenses'));
            const form = page.locator('[data-test="cost-form"]').or(page.getByRole('dialog').filter({hasText: /New cost/})).last();
            await page.locator('[data-test="cost-create"]').click();
            await expect(form, 'the dialog „New cost (supplier invoice)“').toBeVisible({timeout: 20_000});
            await page.locator('[data-test="cost-save"]').click();
            await expect(form.locator('.ant-form-item-explain-error').first(), 'an empty cost is refused').toBeVisible({timeout: 15_000});
            await page.locator('[data-test="cost-vendor"]').click();
            await page.keyboard.type(`QA Vendor ${RUN_TAG}`, {delay: 40});
            const v = page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: `QA Vendor ${RUN_TAG}`}).first();
            await expect(v, 'our vendor').toBeVisible({timeout: 20_000});
            await v.click();
            await page.locator('[data-test="cost-description"]').locator('input, textarea').or(page.locator('input[data-test="cost-description"], textarea[data-test="cost-description"]')).first().fill(DESC);
            await page.locator('[data-test="cost-amount"]').locator('input').or(page.locator('input[data-test="cost-amount"]')).first().fill('25');
            await page.locator('[data-test="cost-listing"]').click();
            await page.keyboard.type(listing.nickname, {delay: 40});
            const o = page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: listing.nickname}).first();
            await expect(o, 'our listing in Property').toBeVisible({timeout: 20_000});
            await o.click();
            await page.locator('[data-test="cost-save"]').click();
            await expect(form, 'the dialog closes after the save').toBeHidden({timeout: 30_000});
            // the grid finds it by its description but shows no description column (1.0.42): its row is our vendor's
            await grid.search(DESC);
            const row = grid.row(`QA Vendor ${RUN_TAG}`);
            await expect(row, 'the cost in the grid (found by its description, shown with our vendor)').toBeVisible({timeout: 30_000});
            await expect(row, 'its amount').toContainText(/25[.,]00/);
            await expect(row, 'our listing').toContainText(listing.nickname);
            // 1.0.81: every cost also shows its amount in the account's currency — a euro account, a euro cost: the same 25.00 €
            await expect(grid.cellOf(row, 'accountAmount'), 'Amount in account currency').toHaveText(/^\s*25[.,]00\s*€\s*$/);
            await grid.clearFilters();
            // read back: the one document of the account that carries our description
            const mine = (await adminApi.search<any>('invoice', {size: 50})).filter(d => JSON.stringify(d).includes(DESC));
            expect(mine.length, 'the cost is read back through the API, once').toBe(1);
            costId = mine[0].id;
            expect.soft(mine[0].status, 'the cost is saved ISSUED (not a draft)').toBe('issued');
            // the prices are lists of {value, currency} (1.0.42)
            const price = Array.isArray(mine[0].final_price) ? mine[0].final_price[0] : mine[0].final_price;
            expect.soft(money(price), 'its final price').toBe(25);
        } finally {
            const leftovers = await seed.cleanup();
            // an issued document is never removed — tried once; the refusal of an issued one is the known leftover
            if (costId) {
                const gone = await adminApi.remove('invoice', costId);
                if (!gone.ok && /Only draft documents can be removed/i.test(gone.message || '')) leftovers.push({entity: 'invoice', id: costId, name: DESC, why: gone.message || ''});
                else if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — cost "${DESC}" (${costId}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            if (vendorId) {
                const gone = await adminApi.remove('vendor', vendorId);
                if (!gone.ok && /relation/i.test(gone.message || '')) leftovers.push({entity: 'vendor', id: vendorId, name: `QA Vendor ${RUN_TAG}`, why: gone.message || ''});
                else if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — vendor "QA Vendor ${RUN_TAG}" (${vendorId}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, leftovers);
        }
    });
});
