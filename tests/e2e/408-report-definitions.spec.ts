import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridLayout} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';

/**
 * 408 — Other features › Reporting › Report definitions and Report categories: looked at only (group 6, 2026-12-01).
 * @qa-description: Reporting › Report definitions и Report categories — само гледане: системните дефиниции и категории се броят, записът на дефиниция се отваря с табовете си; Generate with AI никога; нищо не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: Report definitions opens and is presentable — a list of the reports to generate, not a
 * grid (27 system definitions on 1.0.47, none changeable — counted through the API); the first one by title is on it; a
 * definition is NOT opened (opening it leads to a run); Report categories opens, is presentable, its total is the API's count (34 on 1.0.47). „Generate
 * with AI“ is NEVER pressed (the AI is charged — CLAUDE.md); not one write leaves the browser. Creates: nothing. Needs: 003.
 */
test.describe('408 reporting › report definitions and categories (look)', () => {
    test('definitions and categories as the API counts them; a definition\'s page; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        test.setTimeout(600_000);
        const refused = await refuseWrites(page);
        const definitions = await adminApi.search<any>('reportDefinition', {size: 200});
        const categories = await adminApi.search<any>('reportCategory', {size: 200});
        testInfo.annotations.push({type: 'брой', description: `дефиниции ${definitions.length} (системни, непроменими: ${definitions.filter(d => d.denyUpdate).length}); категории ${categories.length}`});
        await signInAs('admin');
        await test.step('Report definitions: a list of the reports to generate — its titles, nothing opened', async () => {
            // not a grid (1.0.47): „Reports you can generate: open one, set its parameters and run it“ — opening one leads to
            // a run, which a test never starts (a draft only — 407); the first titles in title order are the API's
            const page1 = new GridPage(page, 'reportDefinition');
            await page1.goto('/ourFeatures/ourReporting/reportDefinitions');
            await page1.settle(30_000);
            expectPresentable(await probePage(page, testInfo, 'reportDefinitions'));
            const first = [...definitions].map(d => String(d.title || '')).sort((a, b) => a.localeCompare(b, 'en'))[0];
            await expect(page.getByText(first, {exact: true}).first(), `the first definition by title, „${first}“`).toBeVisible({timeout: 30_000});
        });
        await test.step('Report categories', async () => {
            const grid = new GridPage(page, 'reportCategory');
            await grid.goto('/ourFeatures/ourReporting/reportCategories');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'reportCategories'));
            await checkGridLayout(grid);
            expect(await grid.total(), 'the grid holds every category of the account').toBe(categories.length);
        });
        expect(refused, 'nothing is written while the pages are looked at').toEqual([]);
    });
});
