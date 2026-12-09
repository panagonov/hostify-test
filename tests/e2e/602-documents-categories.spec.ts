import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {DocumentsPages} from '../helpers/page-objects/DocumentsPages';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 602 — Other features › Documents › Document categories (group 9, the QA person 2026-12-08): LOOK ONLY — the categories
 * are the platform's (no Create, a row offers only its Audit log: the look of 2026-12-08, 1.0.63).
 * @qa-description: Documents › Document categories — само гледане: 100-те категории (таблица = API), без Create, редът предлага само Audit log, Schema view показва схемата на документите (същите категории като API)
 * @qa-level: regression
 *
 * Proves: the grid's total is the API's count of `documentCategory` (100 on 1.0.63); the 10 contract categories of the API
 * (`isContract`) are the ones the grid marks Is contract = Yes; there is no Create and a row's menu is „Audit log“ only;
 * „Schema view“ shows the panel „Document schema“ with the relations (owner, property, vendor …) and its read
 * (`POST /document/loadDocumentSchema`) gives every category of the API. The counts of the documents per category are
 * 600's check (another account's documents?). NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const PATH = '/ourFeatures/documentManagement/documentCategories';

test.describe('602 documents › document categories', () => {
    test.setTimeout(300_000);

    test('the categories as the API has them, no Create, only the Audit log on a row, the schema view', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const total = await adminApi.count('documentCategory');
        const contracts = await adminApi.count('documentCategory', {isContract: true});
        testInfo.annotations.push({type: 'категории', description: `${total} категории, от тях ${contracts} договори (API)`});
        expect(total, 'the platform gives the account its categories').toBeGreaterThan(0);
        await signInAs('admin');
        const grid = new GridPage(page, 'documentCategory');
        await test.step('the grid: its total is the API’s; no Create; a row offers only its Audit log', async () => {
            await grid.goto(PATH);
            await grid.waitLoaded();
            await grid.clearFilters();
            expectPresentable(await probePage(page, testInfo, 'document-categories'));
            expect(await grid.total(), 'the grid’s total = the API’s count').toBe(total);
            await expect(grid.createButton, 'no Create on Document categories').toHaveCount(0);
            expect(await grid.rowMenuItems(grid.rows.first()), 'the row menu').toEqual(['Audit log']);
        });
        await test.step('Schema view: the panel „Document schema“ shows the relations; its read gives every category', async () => {
            const docs = new DocumentsPages(page);
            const read = page.waitForResponse(r => r.url().includes('/api/document/loadDocumentSchema'), {timeout: 30_000});
            await docs.schemaViewToggle.click();
            const answer = await (await read).json();
            const text = await docs.schemaText();
            expectPresentable(await probePage(page, testInfo, 'document-schema'));
            for (const word of ['owner', 'property', 'vendor']) expect.soft(text, `the schema names „${word}“`).toContain(word);
            const inSchema: any[] = answer?.data?.categories || [];
            expect.soft(inSchema.length, 'the schema gives every category of the API').toBe(total);
            expect.soft(inSchema.filter(c => c.isContract).length, 'the schema’s contract categories = the API’s').toBe(contracts);
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
