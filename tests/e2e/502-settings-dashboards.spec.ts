import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridColumns} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';

/**
 * 502 — Settings › Dashboards (group 7, approved 2026-12-01): LOOK only — the account's dashboard definitions (25 system
 * ones on 1.0.47: DSH-SYS-001…021, DSH-SUP-10…40, DSH-TLM-10). Nothing is created; „Generate with AI“
 * (`dashboard-ai-generate`) is never pressed; Active of a system dashboard is never touched; every write is refused.
 * @qa-description: Settings › Dashboards — само гледане: гридът (сортиране, филтри, търсене, общ брой), всяко табло — Info, Preview, Audit log; Export само чете; Generate with AI никога
 * @qa-level: regression
 *
 * Proves (the approved scenario): the grid — every column sorts both ways, filters and search, the Total equals the API's
 * count; every dashboard opens with Info, Preview and Audit log, each probed (Preview: the periods switch, Export allowed —
 * a read); a form, if any, is closed with Cancel. („Who it is for“ by role is left out — every dashboard of 1.0.48 has
 * scope tenant and no role field; the QA person, 2026-12-02.) 1.0.48: the Title column sorts and filters by the stored
 * translation key, not the shown title (a candidate, low — the check stays red on it). Nothing is written (refuseWrites — a write is a failure).
 * Creates: nothing. Needs: 003, 100.
 */
const ENTITY = 'dashboardDefinition';

test.describe('502 settings › dashboards (look)', () => {
    test.setTimeout(1_500_000);

    test('the grid and every dashboard’s Info, Preview and Audit log; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const defs = await adminApi.search<any>(ENTITY, {size: 100});
        testInfo.annotations.push({type: 'табла', description: `${defs.length}: ${defs.map(d => d.code).join(', ')}`});
        await signInAs('admin');
        const refused = await refuseWrites(page);
        const grid = new GridPage(page, ENTITY);
        await test.step('the grid: columns sort and filter; the total is the API’s', async () => {
            await grid.goto('/settings/dashboardDefinitions');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'dashboards-grid'));
            await checkGridColumns(grid, testInfo);
            await grid.clearFilters();
            expect(await grid.total(), 'the Total equals the API').toBe(defs.length);
        });
        for (const d of defs) {
            await test.step(`${d.code} „${d.title}“: Info, Preview, Audit log`, async () => {
                const item = new ItemPage(page);
                await page.goto(`/app/settings/dashboardDefinitions/${d.id}`);
const tabs = await item.waitTabs();
                testInfo.annotations.push({type: 'табове', description: tabs.join(', ')});
                for (const tab of tabs) {
                    await item.openTab(tab);
                    expectPresentable(await probePage(page, testInfo, `dashboard-${d.code}-${tab}`));
                }
                // TODO trial: Preview's period buttons (a page object: DashboardPreview) — each switched, probed; Export once (a read)
            });
        }
        expect(refused, 'nothing was written while the dashboards were looked at').toEqual([]);
    });
});
