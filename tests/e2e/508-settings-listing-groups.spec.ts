import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {Seed, reportLeftovers} from '../helpers/seed';
import {qaName, RUN_TAG} from '../fixtures/test-data';
import {readState} from '../helpers/state';

/**
 * 508 — Settings › Multi Unit (listing groups; group 7, the QA person 2026-12-02): Multi Unit is NOT switched on for the QA
 * account (1.0.48: the save answers „-373 Multi Unit is not enabled for this account“) and is never switched on through
 * Platform Admin — the spec checks the REFUSAL only. A candidate (low): the menu and the Create button are shown while the
 * module is off.
 * @qa-description: Settings › Multi Unit — модулът не е включен: страницата и формата се отварят, празна форма се отказва, група от наша обява се отказва с „Multi Unit is not enabled“ и не се записва; нищо не се включва
 * @qa-level: regression
 *
 * Proves: the page opens through the menu, presentable; an empty form is refused (Name, Leading listing); „QA Group <run>“
 * with our listing leading is refused by the server with „Multi Unit is not enabled for this account“ (the form stays open,
 * closed with Cancel) and no group of ours exists through the API; the account's feature stays off (read through the API).
 * Creates: listing ×1 (API; archived / a known leftover). Needs: 003.
 */
const SPEC = '508';
const ENTITY = 'listingGroup';
const NAME = qaName(`Group ${RUN_TAG}`);

test.describe('508 settings › multi unit (off)', () => {
    test.setTimeout(400_000);

    test('Multi Unit is off: a group is refused and nothing is saved', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(qaName(`G7 Unit A ${RUN_TAG}`));
            await signInAs('admin');
            const grid = new GridPage(page, ENTITY);
            await test.step('the page opens through the menu; an empty form is refused', async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup('settings');
                await sidebar.openItem(['listingGroups']);
                await expect(page).toHaveURL(/\/app\/settings\/listingGroups/);
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'listingGroups-grid'));
                await checkCreateForm(grid, testInfo, 'Create listing group', {expectRequired: ['name', 'leadingListing']});
            });
            await test.step('a group of our listing is refused: „Multi Unit is not enabled“; nothing saved', async () => {
                // the server's refusal is the check itself (`POST /listingGroup` 403) — recorded „очакван отказ“, never blocking
                const release = qaConsole.expectRefusal('POST', /\/api\/listingGroup(\?|$)/, 403);
                const form = await grid.openCreate('Create listing group');
                await form.fill('name', NAME);
                await form.pickSearch('Leading listing', listing.nickname, listing.nickname);
                await form.save();
                await expect(form.refusal, 'the server refuses: Multi Unit is not enabled').toContainText(/Multi Unit is not enabled/i, {timeout: 20_000});
                await form.dismissNotifications();
                await form.cancel();
                release();
                expect((await adminApi.search<any>(ENTITY, {size: 50})).filter(g => String(g.name).startsWith('QA Group')), 'no group of ours').toEqual([]);
                const account = await adminApi.read<any>('tenant', String(readState().tenantId));
                expect(account?.features?.multiUnit ?? false, 'Multi Unit stays off for the account').toBe(false);
            });
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
