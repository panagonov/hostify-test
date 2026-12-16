import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
 * group „Listings and Calendar“ raised to full).
 * @qa-description: Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара, редакция на името, изтриване; без участници и наблюдатели (никакви имейли)
 * @qa-level: regression
 *
 * Proves: the page opens and is presentable; an empty form is refused (its required fields named); „QA Meeting <run>“ (Meeting) for QA
 * Admin, tomorrow, all day, in the calendar „Meetings“, is saved — the API gives back its name, user and day; the event is shown
 * on the calendar; the edit renames it and the API shows it; Remove (the event's card) deletes it and the API no longer has it. The event's card (a click on it) shows its user and type and
 * offers Edit / Add time / Remove. Meeting
 * collaborators, Watchers and Reminders stay EMPTY (nothing is sent to anybody); Work hours is only looked at.
 * Creates: calendar ×1 (removed at the end). Needs: 003.
 */
const ENTITY = 'calendar';

/** The view select of the Operations calendar („Day ▾“ / „Month ▾“ … — GAP: no data-test), set to `view`. */
async function setView(page: import('@playwright/test').Page, view: 'Day' | 'Month') {
    // the current view's name opens a dropdown of Day / Week / Work Week / Month / Agenda (look of 2026-12-16)
    // its shown value carries its name in `title` (`.ant-select-content[title="Day"]`; look of 2026-12-16)
    const current = page.locator(['Day', 'Week', 'Work Week', 'Month', 'Agenda'].map(v => `.ant-select-content[title="${v}"]`).join(', ')).first();
    await expect(current, 'the view select').toBeVisible({timeout: 15_000});
    if ((await current.getAttribute('title')) === view) return;
    const option = page.locator(`.ant-select-dropdown:visible .ant-select-item-option[title="${view}"]`).first();
    // a click on the shown value did not always open the list (trial 2026-12-16): the select's own combobox, then ArrowDown
    await current.click();
    if (!(await option.waitFor({state: 'visible', timeout: 3_000}).then(() => true, () => false))) {
        await current.locator('input[role="combobox"]').focus();
        await page.keyboard.press('ArrowDown');
    }
    await option.click();
    await expect(current, `the view ${view}`).toHaveAttribute('title', view);
}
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
                if (await ok.isVisible().catch(() => false)) await ok.click();
            }
            await expect(form.root.locator('input[data-test="period"]').first(), 'the period starts tomorrow').toHaveValue(new RegExp(isoDateIn(1).slice(8, 10)));
            await form.setSwitch('allDay', true);
            await form.saveButton.click();
            await expect(form.root, 'the form closes after the save').toBeHidden({timeout: 30_000});
            const found = await adminApi.search<any>(ENTITY, {search: NAME});
            const rec = found.find(r => r.name === NAME);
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
            await setView(page, 'Month');
            await page.locator(`td[title="${isoDateIn(1)}"]`).first().click();
            await base.settle(15_000);
            await expect(page.getByText(NAME).first(), 'the event is on the calendar, tomorrow').toBeVisible({timeout: 30_000});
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
            // the person's calendar put back: the Day view, on today
            // cleanup of the person's own view: a failure here must not hide the test's own failure — it is recorded instead
            try {
                await setView(page, 'Day');
                await page.locator(`td[title="${isoDateIn(0)}"]`).first().click();
            } catch (e) {
                testInfo.annotations.push({type: 'изгледът не е върнат', description: String((e as Error)?.message || e).slice(0, 200)});
            }
            if (id) {
                const gone = await adminApi.remove(ENTITY, id);
                if (!gone.ok) throw new Error(`STOP — calendar event „${NAME}“ (${id}) could not be removed: ${gone.message}. Not retried.`);
            }
        }
    });
});
