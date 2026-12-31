import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {OperationsCalendar} from '../helpers/page-objects/OperationsCalendar';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
 * group „Listings and Calendar“ raised to full).
 * @qa-description: Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли)
 * @qa-level: regression
 *
 * Proves: the page opens and is presentable; an empty form is refused (its required fields named); „QA Meeting <run>“ (Meeting) for QA
 * Admin, tomorrow, all day, in the calendar „Meetings“, is saved — the API gives back its name, user and day; the event is shown
 * on the calendar — in Month, Week, Work Week (when tomorrow is a weekday) and Agenda (2026-12-17); the edit renames it and the API shows it; Remove (the event's card) deletes it and the API no longer has it. The event's card (a click on it) shows its user and type and
 * offers Edit / Add time / Remove. Meeting
 * collaborators, Watchers and Reminders stay EMPTY (nothing is sent to anybody); Work hours is only looked at.
 * Creates: calendar ×1 (removed at the end). Needs: 003.
 */
const ENTITY = 'calendar';

const NAME = `QA Meeting ${RUN_TAG}`;

test.describe('253 operations › calendar › an event', () => {
    test.setTimeout(400_000);

    test('an event goes through its form: refused empty, created, read back, shown, renamed, removed', async ({page, signInAs, adminApi}, testInfo) => {
        let id = '';
        try {
            await signInAs('admin');
            const base = new BasePage(page);
            await base.goto('/operations/calendar');
            await base.settle(20_000);
            expectPresentable(await probePage(page, testInfo, 'operations-calendar'));
            await page.locator('[data-test="grid-create"]').first().click();
            const form = new FormDrawer(page, /Create calendar/);
            await form.waitOpen();
            await form.saveButton.click();
            const required = (await form.root.locator('label.ant-form-item-required').allInnerTexts()).map(t => t.trim());
            testInfo.annotations.push({type: 'задължителни', description: required.join(', ')});
            for (const r of ['Name', 'User', 'Calendar name']) expect.soft(required, `„${r}“ is required`).toContain(r);
            await expect(form.root, 'the empty form is refused (stays open)').toBeVisible();
            await form.fill('name', NAME);
            await form.pickSelect('user', /^\s*QA Admin\s*$/);
            await form.pickSelect('calendarName', /^\s*Meetings\s*$/);
            await form.pickSelect('type', /^\s*Meeting\s*$/);
            // Period: a range picker of two inputs (`data-test="period"`, Start date / End date); typed text is not kept (trial
            // 2026-12-16: saved without a period) — both ends picked in its calendar: tomorrow, then the day after
            await form.root.locator('input[data-test="period"]').first().click();
            // the end is the day AFTER: both ends on one day save a period of no length (00:00–00:00, trial 2026-12-16), which the
            // calendar does not draw; the application's own all-day events run 00:00–23:59
            for (const day of [1, 2]) {
                const panel = page.locator('.ant-picker-dropdown:visible').last();
                await panel.locator(`td[title="${isoDateIn(day)}"]`).first().click();
                const ok = panel.getByRole('button', {name: /^\s*OK\s*$/});
                // an optional OK (some pickers close by themselves) — dismissing an optional control
                if (await ok.waitFor({state: 'visible', timeout: 1_000}).then(() => true, () => false)) await ok.click();
            }
            await expect(form.root.locator('input[data-test="period"]').first(), 'the period starts tomorrow').toHaveValue(new RegExp(isoDateIn(1).slice(8, 10)));
            await form.setSwitch('allDay', true);
            await form.saveButton.click();
            await expect(form.root, 'the form closes after the save').toBeHidden({timeout: 30_000});
            // findExact (searchTerm, page by page): `search` is no filter of the API — with the demo data's 3 600+ events the
            // first page never held ours (the night of 2026-12-21)
            const rec = (await adminApi.findExact<any>(ENTITY, 'name', NAME))[0];
            expect(rec, `the API has „${NAME}“`).toBeTruthy();
            id = rec.id;
            testInfo.annotations.push({type: 'записът', description: JSON.stringify({name: rec.name, user: rec.user?.name ?? rec.user, calendarName: rec.calendarName?.name ?? rec.calendarName, period: rec.period, allDay: rec.allDay}).slice(0, 400)});
            expect.soft(JSON.stringify(rec.calendarName), 'its calendar is Meetings').toMatch(/meeting/i);
            // the server keeps the period in UTC (2026-12-16T22:00Z = 17.12 00:00 in Sofia): compared as the account's local day
            const day = (iso: string) => new Date(iso).toLocaleDateString('sv-SE', {timeZone: 'Europe/Sofia'});
            expect(rec.period?.from && day(rec.period.from), `the event starts tomorrow (${JSON.stringify(rec.period)})`).toBe(isoDateIn(1));
            expect(rec.allDay, 'all day').toBe(true);
            await base.goto('/operations/calendar');
            await base.settle(20_000);
            // the calendar remembers the person's view and day (trials 2026-12-16): Month is set (an all-day event is drawn there —
            // the Day view draws the hours per person and did not show it), tomorrow picked in the month on the left; the view is
            // put back to Day at the end (the person's own state)
            await new OperationsCalendar(page).setView('Month');
            // only our event on the calendar: the demo data's many-day tasks cover the day (trial 2026-12-22); put back by the guard
            await new OperationsCalendar(page).search(NAME);
            await page.locator(`td[title="${isoDateIn(1)}"]`).first().click();
            await base.settle(15_000);
            await expect(page.getByText(NAME).first(), 'the event is on the calendar, tomorrow').toBeVisible({timeout: 30_000});
            // the other views (the QA person, 2026-12-17): Week and Agenda show it; Work Week (Monday–Friday) shows it when tomorrow is
            // a weekday and does not on a Saturday or Sunday (the night runs past midnight); Month again for the card
            await test.step('Week, Work Week and Agenda show the event', async () => {
                const ops = new OperationsCalendar(page);
                const weekday = ![0, 6].includes(new Date(`${isoDateIn(1)}T12:00:00Z`).getUTCDay());
                for (const v of ['Week', 'Work Week', 'Agenda'] as const) {
                    // Agenda with the search showed „There are no events in this range“ while Week showed the event (trial of
                    // 2026-12-22 — a question to the developer): Agenda is a list, our event is found in it without the search
                    if (v === 'Agenda') await ops.search('');
                    await ops.setView(v);
                    await base.settle(10_000);
                    if (v === 'Work Week' && !weekday) {
                        await expect(page.getByText(NAME, {exact: true}), 'Work Week: tomorrow is a weekend day — not shown').toHaveCount(0, {timeout: 15_000});
                        testInfo.annotations.push({type: 'Work Week', description: `утре (${isoDateIn(1)}) е събота / неделя — събитието не се показва, както се очаква`});
                    } else await expect(page.getByText(NAME, {exact: true}).first(), `${v}: the event is shown`).toBeVisible({timeout: 30_000});
                }
                await ops.setView('Month');
                await ops.search(NAME);
                await base.settle(10_000);
            });
            // a click on the event's title opens its card (a popover: the name, the day, the user, the type — Edit, Add time, Remove;
            // trial 2026-12-16). Its grip „Drag into the assistant“ is never touched (the AI).
            const card = async () => {
                await page.getByText(NAME, {exact: true}).first().click();
                const c = page.locator('.ant-popover:visible').filter({hasText: NAME}).last();
                await expect(c, 'the event\'s card').toBeVisible({timeout: 15_000});
                return c;
            };
            const c1 = await card();
            await expect(c1, 'the card names QA Admin and Meeting').toContainText(/QA Admin[\s\S]*Meeting/);
            await c1.getByText('Edit', {exact: true}).first().click(); // its icon names it too („edit Edit“)
            const edit = new FormDrawer(page, /calendar|QA Meeting/i);
            await edit.waitOpen();
            await edit.fill('name', `${NAME} Edited`);
            await edit.saveButton.click();
            await expect(edit.root, 'the edit closes after the save').toBeHidden({timeout: 30_000});
            await expect.poll(async () => (await adminApi.read<any>(ENTITY, id))?.name, {message: 'the API shows the new name', timeout: 30_000}).toBe(`${NAME} Edited`);
            // Remove through the event's card (and its confirmation, when it asks)
            await page.getByText(`${NAME} Edited`, {exact: true}).first().waitFor({timeout: 30_000});
            await page.getByText(`${NAME} Edited`, {exact: true}).first().click();
            const c2 = page.locator('.ant-popover:visible').filter({hasText: `${NAME} Edited`}).last();
            await expect(c2, 'the edited event\'s card').toBeVisible({timeout: 15_000});
            await c2.getByText('Remove', {exact: true}).first().click();
            const confirm = page.locator('.ant-popconfirm:visible, .ant-modal-confirm:visible, .ant-popover:visible').getByRole('button', {name: /^\s*(OK|Yes|Remove|Delete)\s*$/});
            // a confirmation may come a moment later (trial 2026-12-16: once removed at once, once not) — waited for, up to 5 s
            if (await confirm.first().waitFor({state: 'visible', timeout: 5_000}).then(() => true, () => false)) await confirm.first().click();
            await expect.poll(async () => !!(await adminApi.read(ENTITY, id)), {message: 'the event is gone from the API', timeout: 30_000}).toBe(false);
            id = '';
        } finally {
            // the person's calendar view and day are put back by the grid state guard (gridState.ts — as they were before the
            // test, not a fixed Day; the QA person, 2026-12-17)
            // a failure before the id was known (the night of 2026-12-21: the read-back failed and „QA Meeting 1221-2227“ stayed):
            // the event is found by its exact name (ours, this run's tag) and removed the same way
            if (!id) id = (await adminApi.findExact<any>(ENTITY, 'name', NAME))[0]?.id || (await adminApi.findExact<any>(ENTITY, 'name', `${NAME} Edited`))[0]?.id || '';
            if (id) {
                const gone = await adminApi.remove(ENTITY, id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — calendar event „${NAME}“ (${id}) could not be removed: ${gone.message}. Not retried.`);
            }
        }
    });
});
