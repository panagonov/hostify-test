import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';
import {Seed, money, reportLeftovers, type Leftover} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 338 — Tasks › Issues and Task expenses (a DRAFT only) of our task; Account checks looked at.
 * @qa-description: Tasks › Issues и Task expenses — проблем на наша резервация през формата (отказ на празна, запис, промяна, изтриване докато е отворен; втори — затворен с Dismiss, трети — решен; остават за 002) и разход на наша задача само като чернова (никога Posted); Account checks — само гледане
 * @qa-level: full
 *
 * Proves, on our listing, reservation and task (API): Issues — an empty form is refused (Listing, Type, Priority, Issue
 * text); „QA Issue <run mark>“ (damage, 30 €, found during our task) is saved — the API gives back the same, open (the
 * e-mail „issueReported“ goes only to our managers and supervisors — accepted, CLAUDE.md); its priority is changed through
 * Edit; it is removed while OPEN (the application deletes only an open issue without a resolution task). „QA Issue
 * Dismissed <run mark>“ is dismissed from open with a note, „QA Issue Resolved <run mark>“ resolved from open with a note —
 * neither is ever deleted (a resolved issue is not dismissed either, −835; the QA person, 2026-12-01, variant а): known
 * leftovers for the wipe of 002. Task expenses — an empty form is refused (Task, Description, Cost, Currency); „QA Task Expense <run mark>“,
 * 15 €, on our task, is saved as a DRAFT and never posted (a request that posts it is refused in the browser — a STOP);
 * removed. Account checks — the page and its form are only looked at (nothing written). „AI assessment“ is never used.
 * Creates: listing, guest, reservation, task (API; removed / cancelled / known leftovers), taskIssue ×3 (one removed; one
 * dismissed, one resolved — known leftovers), taskExpense ×1 (removed). Needs: 003, 100.
 */
const SPEC = '338';
const ISSUE = `QA Issue ${RUN_TAG}`;
const ISSUE_DISMISSED = `QA Issue Dismissed ${RUN_TAG}`;
const ISSUE_RESOLVED = `QA Issue Resolved ${RUN_TAG}`;
const EXPENSE = `QA Task Expense ${RUN_TAG}`;
const POSTED = /"status"\s*:\s*"posted"/i;

test.describe('338 tasks › issues, task expenses (draft), account checks (look)', () => {
    test.setTimeout(900_000);

    test('an issue of our reservation and a draft expense of our task through their forms; removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const stopped: string[] = [];
        await page.route('**/api/taskExpense**', route => {
            const q = route.request();
            if (q.method() !== 'GET' && (POSTED.test(q.postData() || '') || /\/(post|finali[sz]e)\b/i.test(q.url()))) { stopped.push(`${q.method()} ${q.url().split('/api')[1]}`); return route.abort(); }
            return route.fallback();
        });
        let first: unknown = null;
        // records this spec leaves on purpose — named in the report, removed by the demo-data wipe of 002
        const kept: Leftover[] = [];
        try {
            const listing = await seed.listing(`QA G5 Issue Listing ${RUN_TAG}`, {price: 100, activate: true});
            const guest = await seed.guest('QA G5 Issue', `Guest ${RUN_TAG}`, `qa.g5.issue.${RUN_TAG}@hostify-qa.test`);
            const res: any = await seed.reservation({listing, guest, inDays: 50, nights: 2});
            const task: any = await seed.task({title: `QA Task Issue ${RUN_TAG}`, listing, reservation: res, startIn: 52});
            await signInAs('admin');
            // the create form of an issue of our reservation — the same steps for both issues of this spec
            const reportIssue = async (grid: GridPage, text: string, o: {fromTask?: boolean} = {}) => {
                const form = await grid.openCreate('Create task issue');
                await form.pickFirst('listing', new RegExp(listing.nickname), listing.nickname);
                await form.pickFirst('reservation', new RegExp(guest.name)); // the option: „<guest> — <confirmation code>“
                const type = await form.pickFirst('type');
                await form.pickFirst('priority', /^\s*High\s*$/i);
                await form.setSwitch('isDamage', true);
                await form.fill('issueText', text);
                await form.fillByLabel('Estimated cost', '30'); // the amount box has no data-test (GAP)
                if (o.fromTask) await form.pickFirst('sourceTask', /QA Task Issue/, 'QA Task Issue');
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('taskIssue', {searchTerm: text, size: 20})).find(i => i.issueText === text);
                expect(hit?.id, `„${text}“ is in the API`).toBeTruthy();
                return {id: String(hit.id), type};
            };
            // the issue's Edit form: the status (and its note) or the priority changed, saved, read back
            const editIssue = async (grid: GridPage, text: string, change: {status?: RegExp; note?: string; priority?: RegExp}) => {
                await grid.goto('/operations/taskIssues');
                await grid.waitLoaded();
                await grid.search(text);
                await grid.rowAction(grid.row(text), /^\s*Edit\s*$/);
                const edit = new FormDrawer(page, /task issue|QA Issue/i);
                await edit.waitOpen();
                if (change.priority) await edit.pickFirst('priority', change.priority);
                if (change.status) await edit.pickFirst('status', change.status);
                if (change.note !== undefined) await edit.fill('resolutionNote', change.note);
                await edit.saveAndClose();
            };
            await test.step('Issues: refused empty; the issue is saved, read back, edited; removed while open', async () => {
                const grid = new GridPage(page, 'taskIssue');
                await grid.goto('/operations/taskIssues');
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'taskIssues'));
                await checkCreateForm(grid, testInfo, 'Create task issue', {expectRequired: ['listing', 'type', 'priority', 'issueText']});
                const {id, type} = await reportIssue(grid, ISSUE, {fromTask: true});
                seed.adoptRecord('taskIssue', id, ISSUE);
                const r: any = await adminApi.read('taskIssue', id);
                testInfo.annotations.push({type: 'проблем', description: `тип „${type}“ → ${r.type}; статус ${r.status}`});
                expect(String(r.listing?.id ?? r.listing), 'our listing').toBe(listing.id);
                expect(String(r.reservation?.id ?? r.reservation), 'our reservation').toBe(res.id);
                expect(r.priority, 'Priority').toBe('high');
                expect(r.isDamage, 'Damage').toBe(true);
                expect.soft(money(Array.isArray(r.estimatedCost) ? r.estimatedCost[0] : r.estimatedCost), 'Estimated cost').toBe(30);
                expect(String(r.sourceTask?.id ?? r.sourceTask), 'found during our task').toBe(task.id);
                expect(r.status, 'a new issue is open').toBe('open');
                await editIssue(grid, ISSUE, {priority: /^\s*Critical\s*$/i});
                const changed: any = await adminApi.read('taskIssue', id);
                expect(changed.priority, 'the priority changed through the form').toBe('critical');
                expect(changed.status, 'still open').toBe('open');
                // the application deletes only an OPEN issue without a resolution task (−829, 1.0.43) — this one
                await grid.goto('/operations/taskIssues');
                await grid.waitLoaded();
                await grid.search(ISSUE);
                await grid.removeRow(grid.row(ISSUE));
                await expect.poll(async () => !!(await adminApi.read('taskIssue', id)), {message: 'the open issue is gone', timeout: 30_000}).toBe(false);
            });
            // the QA person, 2026-12-01 (variant а): a resolved issue is neither deleted (−829) nor dismissed afterwards (−835 „This
            // status change is not allowed“) — one issue is dismissed from open, another resolved from open; both stay for 002
            await test.step('Issues: a second issue dismissed with a note — never deleted; a known leftover', async () => {
                const grid = new GridPage(page, 'taskIssue');
                await grid.goto('/operations/taskIssues');
                await grid.waitLoaded();
                const {id} = await reportIssue(grid, ISSUE_DISMISSED);
                kept.push({entity: 'taskIssue', id, name: ISSUE_DISMISSED, why: 'затворен с Dismiss — приложението не трие такъв проблем (−829)'});
                await editIssue(grid, ISSUE_DISMISSED, {status: /^\s*Dismissed\s*$/i, note: 'QA dismissed'});
                const r: any = await adminApi.read('taskIssue', id);
                expect(r.status, 'dismissed').toBe('dismissed');
                expect(r.resolutionNote, 'the note of the dismissal').toBe('QA dismissed');
            });
            await test.step('Issues: a third issue resolved with a note — never deleted; a known leftover', async () => {
                const grid = new GridPage(page, 'taskIssue');
                await grid.goto('/operations/taskIssues');
                await grid.waitLoaded();
                const {id} = await reportIssue(grid, ISSUE_RESOLVED);
                kept.push({entity: 'taskIssue', id, name: ISSUE_RESOLVED, why: 'решен — приложението не трие такъв проблем (−829) и не го затваря с Dismiss (−835)'});
                await editIssue(grid, ISSUE_RESOLVED, {status: /^\s*Resolved\s*$/i, note: 'QA resolved'});
                const r: any = await adminApi.read('taskIssue', id);
                expect(r.status, 'resolved').toBe('resolved');
                expect(r.resolutionNote, 'the resolution note').toBe('QA resolved');
            });
            await test.step('Task expenses: refused empty; a DRAFT of our task, read back, removed — never posted', async () => {
                const grid = new GridPage(page, 'taskExpense');
                await grid.goto('/operations/taskExpenses');
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'taskExpenses'));
                await checkCreateForm(grid, testInfo, 'Create task expense', {expectRequired: ['task', 'description']});
                const form = await grid.openCreate('Create task expense');
                await form.pickFirst('task', /QA Task Issue/, 'QA Task Issue');
                await form.fill('description', EXPENSE);
                await form.fillByLabel('Cost', '15'); // the amount box has no data-test (GAP)
                const cur = form.formItem('Currency').locator('.ant-select').first();
                if (!/EUR|€/.test(await cur.innerText())) {
                    await cur.click();
                    await page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: /EUR|€/}).first().click();
                    await page.keyboard.press('Escape');
                }
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('taskExpense', {searchTerm: EXPENSE, size: 20})).find(x => x.description === EXPENSE);
                expect(hit?.id, 'the expense is in the API').toBeTruthy();
                seed.adoptRecord('taskExpense', hit.id, EXPENSE);
                const r: any = await adminApi.read('taskExpense', hit.id);
                if (r.status !== 'draft') throw new Error(`STOP — the task expense „${EXPENSE}“ (${hit.id}) was saved as „${r.status}“, not a draft, at ${new Date().toISOString()}. Nothing else is done with it.`);
                expect(String(r.task?.id ?? r.task), 'our task').toBe(task.id);
                expect.soft(money(Array.isArray(r.cost) ? r.cost[0] : r.cost), 'Cost').toBe(15);
                await grid.goto('/operations/taskExpenses');
                await grid.waitLoaded();
                await grid.search(EXPENSE);
                await grid.removeRow(grid.row(EXPENSE));
                await expect.poll(async () => !!(await adminApi.read('taskExpense', hit.id)), {message: 'the draft is gone', timeout: 30_000}).toBe(false);
            });
            expect(stopped, 'STOP — nothing was posted').toEqual([]);
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, [...kept, ...await seed.cleanup()]);
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });

    test('Account checks are only looked at: the page and its form closed with Cancel; nothing is written', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'checkFinding');
        await grid.goto('/operations/checkFindings');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'checkFindings'));
        if (await grid.createButton.isVisible()) {
            const form = await grid.openCreate('Create check finding');
            expectPresentable(await probePage(page, testInfo, 'checkFinding-form'));
            await form.cancel();
        }
        expect(refused, 'nothing was written').toEqual([]);
    });
});
