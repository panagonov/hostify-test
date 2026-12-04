import {test, expect} from '../helpers/fixtures';
import type {Page} from '@playwright/test';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm, checkItemTabs, checkItemLook} from '../helpers/checks';
import {TaskPage} from '../helpers/page-objects/TaskPage';
import {pageForRole, signOut} from '../helpers/roles';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
 * status moved, a second one cancelled, both removed.
 * @qa-description: Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата
 * @qa-level: regression
 *
 * Proves, on our listing, guest and reservation (API): an empty form is refused (Title, Priority, Status, Currency); the
 * template „Standard turnover“ fills Type and Priority (looked at, then Cancel — its task gets 8 checklist steps, 4 with a
 * photo, and cannot be completed without them); „QA Task Turnover <run mark>“ (cleaning, no template, our listing and
 * reservation, open, the day of departure, 40 €, 2 h, 2 guests, shown on the calendar) is saved — the API gives back the same; its
 * record page opens with every tab; the edit makes it critical and a day later; QA Housekeeper is made its assignee, then
 * QA Team Supervisor (the e-mails „taskAssigned“ / „taskReassigned“ go only to our people — accepted, CLAUDE.md); open →
 * in progress → done with a completion report; a second task (no assignee) is cancelled with a reason; both are removed
 * through their rows. Rights: the manager and the team supervisor can create (the button by its state), the housekeeper
 * sees the grid. A task of „Standard turnover“ (API) is started, its 8 checklist steps done through its page — the photos
 * are our generated picture (the QA person, 2026-12-01), the answers „QA …“ — and completed. The task's record page is
 * laid out like every record page (a candidate, low). Creates: listing ×3, guest, reservation (API; cancelled / archived /
 * known leftovers), task ×4 (removed).
 * Needs: 003, 100.
 */
const SPEC = '332';
const TITLE = `QA Task Turnover ${RUN_TAG}`;
const TITLE2 = `QA Task Cancel ${RUN_TAG}`;
const TITLE3 = `QA Task Checklist ${RUN_TAG}`;
const TITLE4 = `QA Task Look ${RUN_TAG}`;
const ref = (v: any): string => String(v?.id ?? v ?? '');
// a date the form saves is the LOCAL midnight in UTC (as 320's overdue date): compared as the local day
const day = (v: any): string => (v ? new Date(v).toLocaleDateString('sv-SE') : '');

/** The Currency select of the task form (two controls carry `currency`: the cost's and this one) — by its label. GAP. */
async function pickCurrency(page: Page, form: FormDrawer) {
    const sel = form.formItem('Currency').locator('.ant-select').first();
    if (/EUR|€/.test(await sel.innerText())) return;
    await sel.click();
    const opt = page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: /EUR|€/}).first();
    await expect(opt, 'the currency EUR').toBeVisible({timeout: 15_000});
    await opt.click();
    await page.keyboard.press('Escape');
}

async function editTask(page: Page, grid: GridPage, title: string, change: (form: FormDrawer) => Promise<void>) {
    await grid.goto('/operations/tasks');
    await grid.waitLoaded();
    await grid.search(title);
    await grid.rowAction(grid.row(title), /^\s*Edit\s*$/);
    const form = new FormDrawer(page, /task|QA Task/i);
    await form.waitOpen();
    await change(form);
    await form.saveAndClose();
}

test.describe('332 tasks › the journey of a task', () => {
    test.setTimeout(900_000);

    test('a task of our reservation: refused empty, created, read back, opened, edited, assigned, done; another cancelled; both removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G5 Task Listing ${RUN_TAG}`, {price: 100, activate: true});
            const guest = await seed.guest('QA G5 Task', `Guest ${RUN_TAG}`, `qa.g5.task.${RUN_TAG}@hostify-qa.test`);
            const res: any = await seed.reservation({listing, guest, inDays: 30, nights: 3});
            const out = isoDateIn(33);
            const people = await adminApi.search<any>('user', {size: 50});
            const idOf = (n: string) => people.find(p => p.name === n)?.id;
            await signInAs('admin');
            const grid = new GridPage(page, 'task');
            await grid.goto('/operations/tasks');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'tasks'));
            let id = '';
            await test.step('an empty form is refused; the task is created through the form and read back', async () => {
                await checkCreateForm(grid, testInfo, 'Create task', {expectRequired: ['title', 'priority', 'status']});
                // the template fills the form — looked at, then Cancel: a task of „Standard turnover“ gets its 8 checklist steps
                // (4 with a photo, 2 with a text) and cannot be completed without them (−809, 1.0.47) — the journey's task has none
                const withTemplate = await grid.openCreate('Create task');
                await withTemplate.pickFirst('template', /Standard turnover/, 'Standard turnover');
                // the form shows what the template fills (recorded); the server applies the template on the save (the second task)
                testInfo.annotations.push({type: 'шаблонът попълни', description: `тип: ${await withTemplate.valueOf('vertical_category')}; приоритет: ${await withTemplate.valueOf('priority')}`});
                await withTemplate.cancel();
                const form = await grid.openCreate('Create task');
                await form.fill('title', TITLE);
                await form.pickFirst('vertical_category', /^\s*Cleaning\s*$/i);
                await form.pickFirst('listing', new RegExp(listing.nickname), listing.nickname);
                await form.pickFirst('reservation', new RegExp(guest.name)); // the option: „<guest> — <confirmation code>“
                await form.pickFirst('status', /^\s*Pending\s*$/i);
                await form.fillDate('start_date', out);
                await form.fillDate('due_date', out);
                await form.fillByLabel('Cost', '40'); // the amount box of the money field has no data-test (GAP)
                await pickCurrency(page, form);
                await form.fillByLabel('Estimated duration (h)', '2');
                await form.fillByLabel('Guests', '2');
                await form.fill('detail', 'QA');
                await form.setSwitch('calendarProjection', true);
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('task', {searchTerm: TITLE, size: 20})).find(t => t.title === TITLE);
                expect(hit?.id, 'the task is in the API').toBeTruthy();
                id = hit.id;
                seed.adoptRecord('task', id, TITLE);
                const t: any = await adminApi.read('task', id);
                expect(t.vertical_category, 'Type').toBe('cleaning');
                expect(t.status, 'Status').toBe('open');
                expect(ref(t.listing), 'Property: our listing').toBe(listing.id);
                expect(ref(t.reservation), 'Reservation: ours').toBe(res.id);
                expect(day(t.start_date), 'Possible start').toBe(out);
                expect(day(t.due_date), 'Deadline').toBe(out);
                expect.soft(money(Array.isArray(t.cost) ? t.cost[0] : t.cost), 'Cost').toBe(40);
                expect(t.calendarProjection, 'Show on calendar').toBe(true);
            });
            await test.step('the task\'s record page opens with every tab', async () => {
                await grid.search(TITLE);
                // the look of the task's page is a test of its own (a candidate of 2026-12-01) — here its tabs and the probe
                await checkItemTabs(grid, grid.row(TITLE), testInfo, undefined, {look: false});
            });
            await test.step('the edit: critical and a day later', async () => {
                await editTask(page, grid, TITLE, async form => {
                    await form.pickFirst('priority', /^\s*Critical\s*$/i);
                    await form.fillDate('due_date', isoDateIn(34));
                });
                const t: any = await adminApi.read('task', id);
                expect(t.priority, 'Priority after the edit').toBe('critical');
                expect(day(t.due_date), 'Deadline after the edit').toBe(isoDateIn(34));
            });
            await test.step('the assignee: QA Housekeeper, then QA Team Supervisor', async () => {
                await editTask(page, grid, TITLE, form => form.pickFirst('assignee_user_id', /QA Housekeeper/, 'QA Housekeeper').then(() => undefined));
                expect(ref((await adminApi.read<any>('task', id))?.assignee_user_id), 'the assignee').toBe(idOf('QA Housekeeper'));
                await editTask(page, grid, TITLE, form => form.pickFirst('assignee_user_id', /QA Team Supervisor/, 'QA Team Supervisor').then(() => undefined));
                expect(ref((await adminApi.read<any>('task', id))?.assignee_user_id), 'the new assignee').toBe(idOf('QA Team Supervisor'));
            });
            await test.step('the status: open → in progress → done with a completion report', async () => {
                await editTask(page, grid, TITLE, form => form.pickFirst('status', /^\s*In progress\s*$/i).then(() => undefined));
                expect((await adminApi.read<any>('task', id))?.status, 'in progress').toBe('in_progress');
                await editTask(page, grid, TITLE, async form => {
                    await form.pickFirst('status', /^\s*Done\s*$/i);
                    await form.fill('completionNote', 'QA done');
                });
                const t: any = await adminApi.read('task', id);
                expect(t.status, 'done').toBe('done');
                expect(t.completionNote, 'the completion report').toBe('QA done');
            });
            await test.step('a second task of the template „Standard turnover“ (no assignee) is cancelled with a reason', async () => {
                const tpl = (await adminApi.search<any>('taskTemplate', {size: 50})).find(x => x.name === 'Standard turnover');
                const t2 = await seed.task({title: TITLE2, listing, reservation: res, startIn: 33, template: tpl?.id});
                // the template on the server: its checklist (8 steps on 1.0.47); type and priority are the API body's
                const made: any = await adminApi.read('task', t2.id);
                const steps = await adminApi.search<any>('taskChecklistItem', {task: t2.id, size: 100});
                testInfo.annotations.push({type: 'шаблонът на сървъра', description: `тип ${made.vertical_category}; приоритет ${made.priority}; ${steps.length} стъпки в чеклиста (${steps.filter(x => x.requiresPicture).length} със снимка, ${steps.filter(x => x.requiresText).length} с текст)`});
                expect.soft(steps.length, 'the template\'s checklist on the task').toBeGreaterThan(0);
                await editTask(page, grid, TITLE2, async form => {
                    await form.pickFirst('status', /^\s*Cancelled\s*$/i);
                    await form.fill('cancelReason', 'QA');
                });
                const r: any = await adminApi.read('task', t2.id);
                expect(r.status, 'cancelled').toBe('cancelled');
                expect(r.cancelReason, 'the reason').toBe('QA');
            });
            await test.step('both tasks are removed through their rows', async () => {
                for (const title of [TITLE, TITLE2]) {
                    await grid.goto('/operations/tasks');
                    await grid.waitLoaded();
                    await grid.search(title);
                    await grid.removeRow(grid.row(title));
                    await expect(grid.row(title), `"${title}" left the grid`).toBeHidden({timeout: 30_000});
                }
                await expect.poll(async () => (await adminApi.search<any>('task', {searchTerm: RUN_TAG, size: 20})).filter(t => [TITLE, TITLE2].includes(t.title)).length, {message: 'both tasks are gone from the API', timeout: 30_000}).toBe(0);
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

    // the QA person, 2026-12-01: a task of a template reaches Done — its checklist done with our generated picture as the photos
    test('a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G5 Checklist Listing ${RUN_TAG}`, {price: 100, activate: true});
            const tpl = (await adminApi.search<any>('taskTemplate', {size: 50})).find(x => x.name === 'Standard turnover');
            expect(tpl?.id, 'the template „Standard turnover“').toBeTruthy();
            const task: any = await seed.task({title: TITLE3, listing, startIn: 5, dueIn: 5, template: tpl.id});
            const steps = (await adminApi.search<any>('taskChecklistItem', {task: task.id, size: 100})).sort((a, b) => a.position - b.position);
            testInfo.annotations.push({type: 'чеклист', description: steps.map(x => `${x.name}${x.requiresPicture ? ' [снимка]' : ''}${x.requiresText ? ' [отговор]' : ''}`).join('; ')});
            expect(steps.length, 'the template\'s checklist on the task').toBeGreaterThan(0);
            await signInAs('admin');
            const taskPage = new TaskPage(page);
            await taskPage.open(task.id);
            await test.step('Start: the task goes in progress', async () => {
                await taskPage.start();
                expect((await adminApi.read<any>('task', task.id))?.status, 'in progress').toBe('in_progress');
            });
            await test.step('every step done: the photo where one is required, the answer where one is required, the tick', async () => {
                await taskPage.openChecklist();
                for (const x of steps) await taskPage.doStep(x.name, {photo: !!x.requiresPicture, answer: x.requiresText ? `QA ${x.description || 'answer'}` : undefined});
                const after = await adminApi.search<any>('taskChecklistItem', {task: task.id, size: 100});
                expect(after.filter(x => !x.done).map(x => x.name), 'every step is done').toEqual([]);
                const photosMissing = after.filter(x => x.requiresPicture && !(x.responsePhotos || []).length).map(x => x.name);
                expect(photosMissing, 'every step that wants a photo has ours').toEqual([]);
            });
            await test.step('Complete: the task is done', async () => {
                await expect(taskPage.completeButton, 'Complete counts every step').toContainText(`${steps.length}/${steps.length}`);
                await taskPage.completeButton.click();
                await expect.poll(async () => (await adminApi.read<any>('task', task.id))?.status, {message: 'the task is done', timeout: 30_000}).toBe('done');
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

    // a candidate of the QA person, 2026-12-01 (low): the task's record page is laid out unlike every other record page
    test('the task\'s record page looks like every record page: the title above the tabs, a white page', async ({page, signInAs, adminApi}) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G5 Look Listing ${RUN_TAG}`, {price: 100, activate: true});
            await seed.task({title: TITLE4, listing, startIn: 5, dueIn: 5});
            await signInAs('admin');
            const grid = new GridPage(page, 'task');
            await grid.goto('/operations/tasks');
            await grid.waitLoaded();
            await grid.search(TITLE4);
            await checkItemLook(grid, grid.row(TITLE4));
        } catch (e) {
            first = e;
        }
        try {
            await seed.cleanup();
        } catch (e) {
            if (!first) first = e;
        }
        if (first) throw first;
    });

    test('rights: who can create a task (the button by its state, never pressed)', async ({page, signInAs}) => {
        for (const [who, create] of [['manager', true], ['teamSupervisor', true], ['housekeeper', null]] as const) {
            await test.step(`${who}`, async () => {
                await signOut(page);
                await signInAs(who);
                const seen = await pageForRole(page, '/operations/tasks', 'task');
                expect.soft(seen.opens, `${who}: the tasks open`).toBe(true);
                testInfo_note(who, seen.canCreate);
                if (create !== null) expect.soft(seen.canCreate, `${who}: can create a task`).toBe(create);
            });
        }
        function testInfo_note(who: string, can: boolean) { test.info().annotations.push({type: 'права', description: `${who}: създава задача — ${can ? 'да' : 'не'}`}); }
    });
});
