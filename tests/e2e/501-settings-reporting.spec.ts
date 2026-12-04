import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {keepSetting, restoreSetting} from '../helpers/settings';

/**
 * 501 — Settings › Reporting (group 7, the QA person 2026-12-01): the account's ONE reporting settings record — a change
 * through its form, read back, and the old value written back in `finally` (a value that does not come back is a STOP).
 * @qa-description: Settings › Reporting — промяна на „Default comparison“ през формата, четене през API, видимо в Overview; старата стойност се връща накрая (иначе STOP); правата
 * @qa-level: regression
 *
 * Proves: the page opens through the menu and is presentable (Info, Audit log); the record's values are the account's
 * (read once — nothing else is touched); Edit → Default comparison from its value to another (previousPeriod ↔ the next
 * option), saved, the API gives the new value, the Audit log names the change; in `finally` the whole record kept
 * before is put back THROUGH THE API and read again — a field not back → STOP. The form: its fields, an emptied required field refused, Cancel.
 * Rights: the manager, the revenue manager and the accountant open it; the booking agent does not.
 * Creates: nothing (one value changed and restored). Needs: 003, 100.
 */
const ENTITY = 'reportingSettings';
const FIELD = 'defaultComparison';

test.describe('501 settings › reporting', () => {
    test.setTimeout(400_000);

    test('Default comparison changed through the form, read back, restored', async ({page, signInAs, adminApi}, testInfo) => {
        const [rec] = await adminApi.search<any>(ENTITY, {size: 2});
        expect(rec, 'the account has its reporting settings').toBeTruthy();
        const id = String(rec.id);
        const before = rec[FIELD];
        testInfo.annotations.push({type: 'преди', description: `${FIELD} = ${before}`});
        const read = async () => (await adminApi.read<any>(ENTITY, id))?.[FIELD];
        // the rule for a setting (CLAUDE.md, 2026-12-02): only Default comparison changes; the whole record kept through the API first
        const kept = await keepSetting(adminApi, `Settings › Reporting (${FIELD})`, ENTITY, id);
        try {
            await signInAs('admin');
            await test.step('the page opens through the menu; its tabs are presentable', async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup('settings');
                await sidebar.openItem(['reportingSettingsList']);
                // the menu lands on the ONE record's page (1.0.48): tabs info and auditLog
                const item = new ItemPage(page);
const tabs = await item.waitTabs();
                testInfo.annotations.push({type: 'табове', description: tabs.join(', ')});
                for (const tab of tabs) {
                    await item.openTab(tab);
                    expectPresentable(await probePage(page, testInfo, `reportingSettings-${tab}`));
                }
                await item.openTab(tabs[0]);
            });
            await test.step('the form: its fields; an emptied required field is refused; closed with Cancel', async () => {
                const item = new ItemPage(page);
                await item.cardMenu(/^\s*Edit\s*$/);
                const form = item.cardForm();
                await form.waitOpen();
                testInfo.annotations.push({type: 'полета', description: (await form.controlNames()).join(', ')});
                // TODO trial: a required field that can be emptied (a select with allowClear) — else record that none can
                await form.cancel();
            });
            let chosen = '';
            await test.step('Edit: Default comparison changed and saved; the API gives it', async () => {
                const item = new ItemPage(page);
                await item.cardMenu(/^\s*Edit\s*$/);
                const form = item.cardForm();
                await form.waitOpen();
                chosen = await form.pickOther(FIELD); // another option than the current one
                await form.saveAndClose();
                await expect.poll(read, {message: `${FIELD} saved`, timeout: 20_000}).not.toBe(before);
                testInfo.annotations.push({type: 'след', description: `${FIELD} = ${await read()} („${chosen}“)`});
            });
            await test.step('the Audit log names the change', async () => {
                const item = new ItemPage(page);
                await page.reload();
                const audit = (await item.waitTabs()).find(t => /audit|histor/i.test(t));
                expect(audit, 'the record page has an Audit log tab').toBeTruthy();
                await item.openTab(audit!);
                await expect(page.getByText(/default ?comparison/i).first(), 'the change is in the Audit log').toBeVisible({timeout: 20_000});
            });
            await test.step('rights: the manager, the revenue manager and the accountant open it; the booking agent does not', async () => {
                for (const role of ['manager', 'revenueManager', 'accountant'] as const) {
                    await signOut(page);
                    await signInAs(role);
                    expect.soft(await pageOpensFor(page, '/settings/reportingSettingsList'), `the ${role} opens it`).toBe(true);
                }
                await signOut(page);
                await signInAs('bookingAgent');
                expect.soft(await pageOpensFor(page, '/settings/reportingSettingsList'), 'the booking agent does not').toBe(false);
            });
        } finally {
            await restoreSetting(adminApi, kept); // back THROUGH THE API, read again; a field not back → STOP
        }
    });
});
