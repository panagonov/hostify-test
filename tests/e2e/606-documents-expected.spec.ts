import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {DocumentsPages} from '../helpers/page-objects/DocumentsPages';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 606 — Other features › Documents › Expected documents (group 9, the QA person 2026-12-08): LOOK ONLY until documents of our
 * own exist (604 waits for the AI credit answer).
 * @qa-description: Documents › Expected documents — само гледане: шестте изгледа се отварят и са празни като API, Matrix показва „Expected documents by month“ за годината без очаквани документи; нищо не се записва
 * @qa-level: regression
 *
 * Proves: the account has no expected document (API `documentExpectation` 0 — nothing is uploaded); each view (Default,
 * Suspected missing, Awaiting receipt, Received, Delayed, Removed from missing) opens, is presentable and empty; „Matrix“
 * shows „Expected documents by month“ for the current year with „No expected documents for this year“. NOT ONE write
 * leaves the browser. When 604 uploads our documents, the views and the matrix get their numbers.
 * Creates: nothing. Needs: 003.
 */
const PATH = '/ourFeatures/documentManagement/documentExpectations';
const VIEWS = ['Default', 'Suspected missing', 'Awaiting receipt', 'Received', 'Delayed', 'Removed from missing'];

test.describe('606 documents › expected documents', () => {
    test.setTimeout(300_000);

    test('the views open and are empty as the API; the matrix of the year has no expected document', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        expect(await adminApi.count('documentExpectation'), 'the account has no expected document (API)').toBe(0);
        await signInAs('admin');
        const grid = new GridPage(page, 'documentExpectation');
        await grid.goto(PATH);
        await grid.waitLoaded();
        await grid.clearFilters();
        expect((await grid.viewNames()).map(v => v.trim()).sort(), 'the views of Expected documents').toEqual([...VIEWS].sort());
        for (const view of VIEWS) {
            await test.step(`the view „${view}“ opens and is empty`, async () => {
                await grid.openView(view);
                expectPresentable(await probePage(page, testInfo, `expected-${view.replace(/\s+/g, '-').toLowerCase()}`));
                await expect(grid.rows, `„${view}“ has no row`).toHaveCount(0);
            });
        }
        await test.step('Matrix: „Expected documents by month“ of this year, none expected', async () => {
            await grid.openFirstView();
            const docs = new DocumentsPages(page);
            await docs.matrixButton.click();
            const text = await docs.matrixText();
            expectPresentable(await probePage(page, testInfo, 'expected-matrix'));
            expect(text, 'the year of the matrix').toContain(`Year ${new Date().getFullYear()}`);
            expect(text, 'no expected document this year').toContain('No expected documents for this year');
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
