import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {OperationsCalendar} from '../helpers/page-objects/OperationsCalendar';
import {probePage, type ProbeResult} from '../helpers/probe';
import {pageForRole, signOut, settleBeforeLeaving} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 333 — a task of our listing and reservation, where it should be seen: the reservation's Tasks tab, the Housekeeping
 * board, the Operations calendar, Calendar, Task dashboard, My tasks of the assignee — and not for a role without My tasks.
 * @qa-description: Tasks — задача на наша обява и резервация (API): вижда се в таба Tasks на резервацията, на Housekeeping (утре), в Operations calendar (утре), в Calendar, в Task dashboard и в My tasks на отговорника (QA Housekeeper); booking agent няма My tasks
 * @qa-level: regression
 *
 * Proves, on our listing, guest and reservation (API: in today, out tomorrow) and „QA Task Linked <run mark>“ (API:
 * cleaning, tomorrow — the day of departure, QA Housekeeper — the e-mail „taskAssigned“ goes only to our person, accepted —
 * shown on the calendar): the reservation's Tasks tab lists it (its row, waited for — the grid's summary says 1 before the
 * rows are drawn: the look of 2026-12-01); Housekeeping with „Tomorrow“ shows our listing's departure with it; the
 * Operations calendar on tomorrow shows it; Calendar and Task dashboard are presentable and whether they show it is
 * recorded; QA Housekeeper sees it in My tasks; the booking agent has no My tasks. Where each place shows the task is in
 * the annotations for the developers. The filters pressed (Tomorrow, the next day) only read.
 * Creates: listing, guest, reservation, task (API; removed / cancelled / known leftovers). Needs: 003, 100.
 */
const SPEC = '333';
const TITLE = `QA Task Linked ${RUN_TAG}`;

test.describe('333 tasks › the task where it should be seen', () => {
    test.setTimeout(900_000);

    test('a task of our reservation on the reservation, the board, the calendars, the dashboard and My tasks', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G5 Linked Listing ${RUN_TAG}`, {price: 100, activate: true});
            const guest = await seed.guest('QA G5 Linked', `Guest ${RUN_TAG}`, `qa.g5.linked.${RUN_TAG}@hostify-qa.test`);
            // in today, out tomorrow: the board and the calendar are read on tomorrow, the day of the departure and the task
            const res: any = await seed.reservation({listing, guest, inDays: 0, nights: 1});
            const housekeeper = (await adminApi.search<any>('user', {size: 50})).find(p => p.name === 'QA Housekeeper');
            const task: any = await seed.task({title: TITLE, listing, reservation: res, startIn: 1, dueIn: 1, assignee: housekeeper?.id, showOnCalendar: true});
            // the board shows the task by its code („T-000026“, the look of 2026-12-01: housekeepingView → cleaningTask.code)
            const number = String((await adminApi.read<any>('task', task.id))?.code || '');
            const theTask = page.getByText(TITLE).or(number ? page.getByText(number, {exact: false}) : page.getByText(TITLE)).first();
            const seenIn = async (where: string, timeout = 30_000) => {
                const seen = await theTask.waitFor({state: 'visible', timeout}).then(() => true, () => false);
                testInfo.annotations.push({type: 'задачата се вижда', description: `${where}: ${seen ? 'да' : 'НЕ'}`});
                return seen;
            };
            // every place is judged, softly: one page's defect (the raw key of the Operations calendar's month picker on
            // 1.0.47) must not hide whether the task is seen on the others
            const presentable = (r: ProbeResult) => expect.soft(r.findings.filter(f => f.severity === 'blocker' || f.severity === 'error').map(f => `[${f.tag}] ${f.message}`), `${r.surface}: presentable`).toEqual([]);
            await signInAs('admin');
            const base = new BasePage(page);
            await test.step('the reservation\'s Tasks tab lists the task', async () => {
                await base.goto(`/reservationsMenu/reservations/${res.id}/tasks`);
                presentable(await probePage(page, testInfo, 'reservation-tasks'));
                expect(await seenIn('резервацията, таб Tasks', 45_000), 'the task in the reservation\'s Tasks tab').toBe(true);
            });
            await test.step('Housekeeping, tomorrow: our listing\'s departure with the task', async () => {
                await base.goto('/operations/housekeepingBoard');
                await page.getByText(/^\s*Tomorrow\s*$/).first().click();
                await expect(page.getByText(listing.nickname).first(), 'our listing\'s departure tomorrow on the board').toBeVisible({timeout: 30_000});
                presentable(await probePage(page, testInfo, 'housekeepingBoard-tomorrow'));
                expect.soft(await seenIn('Housekeeping (Tomorrow)'), 'the task with the departure on the board').toBe(true);
            });
            await test.step('Operations calendar on tomorrow shows the task', async () => {
                await base.goto('/operations/calendar');
                await base.settle();
                // ‹ Today › checked in full (the QA person, 2026-12-17): today's day is reached first (Today, when it is not there
                // already), › moves the shown date on (Today enabled), Today brings today's date back (Today disabled) — then ›
                // once more: tomorrow, the task's day. The Day view is set HERE (it moves one day per ›) — the person's own view is
                // put back by the grid state guard at the end (gridState.ts), never counted on.
                const ops = new OperationsCalendar(page);
                await ops.setView('Day');
                const today = ops.today, next = ops.next, label = ops.dateLabel;
                const todayLabel = OperationsCalendar.dayLabel(new Date());
                await expect(today, 'the calendar\'s Today').toBeVisible({timeout: 20_000});
                if (await today.isEnabled()) { await today.click(); await base.settle(); }
                await expect(label, 'the calendar shows today').toHaveText(todayLabel, {timeout: 15_000});
                await expect(today, 'on today, „Today“ is disabled').toBeDisabled();
                await next.click();
                await expect(label, '› moves the date on').not.toHaveText(todayLabel, {timeout: 15_000});
                const moved = (await label.innerText()).trim();
                testInfo.annotations.push({type: '‹ Today ›', description: `днес „${todayLabel}“ → › „${moved}“ → Today`});
                await expect(today, 'away from today, „Today“ is enabled').toBeEnabled();
                await today.click();
                await expect(label, 'Today brings today\'s date back').toHaveText(todayLabel, {timeout: 15_000});
                await expect(today, 'back on today, „Today“ is disabled again').toBeDisabled();
                await next.click();
                await base.settle();
                presentable(await probePage(page, testInfo, 'operations-calendar-tomorrow'));
                expect.soft(await seenIn('Operations calendar (утре)'), 'the task on the Operations calendar').toBe(true);
            });
            await test.step('Calendar and Task dashboard', async () => {
                await base.goto('/multiCalendar');
                await seenIn('Calendar (Multi Calendar)', 15_000);
                await base.goto('/operations/taskDashboard');
                presentable(await probePage(page, testInfo, 'taskDashboard'));
                await seenIn('Task dashboard', 15_000);
            });
            await test.step('My tasks of the assignee shows it; the booking agent has no My tasks', async () => {
                await signOut(page);
                await signInAs('housekeeper');
                // the housekeeper's home (/operations/tasks) loads its workflow runs late; leaving at once cut them (QA-689, a test cause)
                await settleBeforeLeaving(page);
                await base.goto('/operations/myTasks');
                // My tasks opens on „Today“; the task is tomorrow's
                await page.getByText(/^\s*Tomorrow\s*$/).first().click();
                presentable(await probePage(page, testInfo, 'myTasks-housekeeper'));
                expect.soft(await seenIn('My tasks на QA Housekeeper (Tomorrow)'), 'the task in My tasks of its assignee').toBe(true);
                await settleBeforeLeaving(page);
                await signOut(page);
                await signInAs('bookingAgent');
                expect.soft((await pageForRole(page, '/operations/myTasks', 'task')).opens, 'the booking agent has no My tasks').toBe(false);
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
