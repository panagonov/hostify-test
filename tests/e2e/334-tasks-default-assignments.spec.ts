import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {pageForRole, signOut} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 334 — Tasks › Assignments (default assignments): a rule for our listing gives a new task its assignee.
 * @qa-description: Tasks › Assignments — правило за наша обява (почистване → QA Housekeeper): отказ на празна, запис, четене през API; нова задача без отговорник го получава; изключено правило не дава; редакция, изтриване
 * @qa-level: full
 *
 * Proves, on our listing (API): an empty form is refused (Listing); the rule (our listing, cleaning, QA Housekeeper,
 * Active) is saved — the API gives back the same; a task of our listing made WITHOUT an assignee gets QA Housekeeper
 * (the e-mail „taskAssigned“ goes only to our person — accepted, CLAUDE.md); with the rule OFF a new task stays without
 * one; the rule is removed through its row. Rights: admin and manager have the page, the housekeeper does not.
 * Creates: listing ×1 (API; archived), defaultAssignment ×1, task ×2 (removed). Needs: 003, 100.
 */
const SPEC = '334';
const ENTITY = 'defaultAssignment';
const idOfRef = (v: any): string => String(v?.id ?? v ?? '');

test.describe('334 tasks › default assignments', () => {
    test.setTimeout(420_000);

    test('our rule gives a new task of our listing its assignee; switched off it does not', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G5 Assign Listing ${RUN_TAG}`, {price: 100, activate: true});
            const housekeeper = (await adminApi.search<any>('user', {size: 50})).find(p => p.name === 'QA Housekeeper');
            expect(housekeeper?.id, 'QA Housekeeper (100)').toBeTruthy();
            await signInAs('admin');
            const grid = new GridPage(page, ENTITY);
            await grid.goto('/operations/defaultAssignments');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'defaultAssignments'));
            let ruleId = '';
            await test.step('an empty form is refused; the rule of our listing is saved and read back', async () => {
                await checkCreateForm(grid, testInfo, 'Create default assignment', {expectRequired: ['listing']});
                const form = await grid.openCreate('Create default assignment');
                await form.pickFirst('listing', new RegExp(listing.nickname), listing.nickname);
                await form.pickFirst('taskType', /^\s*Cleaning\s*$/i);
                await form.pickFirst('assigneeUser', /QA Housekeeper/, 'QA Housekeeper');
                await form.setSwitch('active', true);
                await form.saveAndClose();
                const mine = (await adminApi.search<any>(ENTITY, {size: 50})).filter(r => idOfRef(r.listing) === listing.id);
                expect(mine.length, 'one rule of our listing in the API').toBe(1);
                ruleId = mine[0].id;
                seed.adoptRecord(ENTITY, ruleId, `default assignment of ${listing.nickname}`);
                const r: any = await adminApi.read(ENTITY, ruleId);
                expect(r.taskType, 'Task type').toBe('cleaning');
                expect(idOfRef(r.assigneeUser), 'Assignee').toBe(housekeeper.id);
                expect(r.active, 'Active').toBe(true);
            });
            await test.step('a task of our listing without an assignee gets QA Housekeeper', async () => {
                const t = await seed.task({title: `QA Task Assign ${RUN_TAG}`, listing, type: 'cleaning', startIn: 40});
                await expect.poll(async () => idOfRef((await adminApi.read<any>('task', t.id))?.assignee_user_id), {message: 'the default assignee', timeout: 60_000}).toBe(housekeeper.id);
            });
            await test.step('switched off, the rule gives nothing', async () => {
                await grid.goto('/operations/defaultAssignments');
                await grid.waitLoaded();
                await grid.rowAction(grid.row(listing.nickname), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, /default assignment/i);
                await form.waitOpen();
                await form.setSwitch('active', false);
                await form.saveAndClose();
                expect((await adminApi.read<any>(ENTITY, ruleId))?.active, 'Active OFF').toBe(false);
                const t = await seed.task({title: `QA Task NoAssign ${RUN_TAG}`, listing, type: 'cleaning', startIn: 41});
                await page.waitForTimeout(10_000);
                expect(idOfRef((await adminApi.read<any>('task', t.id))?.assignee_user_id), 'no assignee with the rule OFF').toBe('');
            });
            await test.step('the rule is removed through its row', async () => {
                await grid.goto('/operations/defaultAssignments');
                await grid.waitLoaded();
                await grid.removeRow(grid.row(listing.nickname));
                await expect.poll(async () => !!(await adminApi.read(ENTITY, ruleId)), {message: 'the rule is gone', timeout: 30_000}).toBe(false);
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

    test('rights: the administrator and the manager have the page; the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, has] of [['admin', true], ['manager', true], ['housekeeper', false]] as const) {
            await test.step(`${who}: ${has ? 'has' : 'has not'} the page`, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft((await pageForRole(page, '/operations/defaultAssignments', ENTITY)).opens, `${who}: the page opens`).toBe(has);
            });
        }
    });
});
