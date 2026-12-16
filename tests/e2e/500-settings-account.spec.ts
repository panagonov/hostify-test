import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {keepSetting, restoreSetting} from '../helpers/settings';
import {readState} from '../helpers/state';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 500 — Settings › Account (group 7, the QA person 2026-12-01): the modules only BY THEIR STATE (never switched) and ONE
 * harmless change restored in `finally` (STOP when not back). The account's name is never changed.
 * @qa-description: Settings › Account — табовете; една безобидна поправка (Brand subtitle): запис, API, Audit log, връщане накрая (иначе STOP); модулите, името, логото и API keys само по състояние; само администраторът
 * @qa-level: regression
 *
 * Proves: the page opens through the menu, presentable; the fields of the 1.0.47 look are there (name, e-mail, currency,
 * time zone, date / time format, logo, brand subtitle) and the API keys button; the modules (Tasks, Owners, Finance,
 * Advanced fees), the guidebook and the watermarks are read by their state only — the same before and after; the brand
 * subtitle (the account has no phone field — Brand subtitle, the QA person 2026-12-02) changed to „QA subtitle <run>“, saved, read again after a
 * reload; the whole account record kept through the API before, put back through the API in `finally` and read — a
 * field not back → STOP (the QA person's rule of 2026-12-02). Rights: the manager
 * and the booking agent do not open Settings › Account (TODO trial: the manager).
 * Creates: nothing (one value changed and restored). Needs: 003, 100.
 */
const SUBTITLE = `QA subtitle ${RUN_TAG}`;
const SWITCHES = ['account-guidebook-active', 'account-use-watermarks', 'account-module-tasks', 'account-module-owners', 'account-module-finance', 'account-module-advancedFees'];

test.describe('500 settings › account', () => {
    test.setTimeout(400_000);

    test('the modules by their state; the brand subtitle changed, read back and restored', async ({page, signInAs, adminApi}, testInfo) => {
        // the rule for a setting (CLAUDE.md, 2026-12-02): the whole account record kept through the API BEFORE the change
        const accountId = readState().tenantId; // the QA account (002) — the tenant record behind Settings › Account
        expect(accountId, 'the QA account’s id (002)').toBeTruthy();
        const kept = await keepSetting(adminApi, 'Settings › Account (Brand subtitle)', 'tenant', accountId!);
        await signInAs('admin');
        const form = new FormDrawer(page, /Account/i, page.locator('body')); // the account page is a form of its own, not a drawer
        const states = async () => Object.fromEntries(await Promise.all(SWITCHES.map(async s => [s, await form.switchState(s)])));
        const readSubtitle = async () => {
            // read back from the server: a reload of the page
            await page.reload();
            await form.control('account-brand-subtitle').waitFor();
            return form.valueOf('account-brand-subtitle');
        };
        const writeSubtitle = async (v: string) => {
            await form.fill('account-brand-subtitle', v);
            await form.control('account-save').click();
            await expect(page.getByText(/saved|updated/i).first(), 'the save is confirmed').toBeVisible({timeout: 20_000});
        };
        try {
            await test.step('the page opens through the menu; its fields are there', async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup('settings');
                await sidebar.openItem(['accountProfile']);
                await expect(page).toHaveURL(/\/app\/settings\/accountProfile/);
                expectPresentable(await probePage(page, testInfo, 'account'));
                for (const f of ['account-name', 'account-email', 'account-currency', 'account-timezone', 'account-format-date', 'account-format-time', 'account-brand-subtitle', 'account-save', 'account-logo-upload', 'account-api-keys'])
                    await expect(form.control(f), `${f} is on the page`).toBeVisible();
                // 1.0.81: the account's type is shown — the API's businessType of OUR account (read, never changed)
                const tenant = (await adminApi.get<any>('/tenant', {id: String(accountId)})).data || {};
                expect(tenant.businessType, 'the account’s type in the API').toBe('managementCompany');
                await expect(form.control('account-type'), 'the account’s type is shown').toContainText(/management company/i);
            });
            // the approved step „a required field emptied (never the name) is refused“ is left out: on 1.0.48 the account's ONLY
            // required field is its name, which is never touched (the trial of 2026-12-02 emptied the account e-mail — not required,
            // it was SAVED empty; restored by hand to its old value and checked through the API)
            // the session limits (approved step 3) are on Settings › Security — look only; the step is left out (the QA person, 2026-12-02)
            const modules = await states();
            testInfo.annotations.push({type: 'модули', description: JSON.stringify(modules)});
            const name = await form.valueOf('account-name');
            await test.step('the brand subtitle saved and read back after a reload', async () => {
                await writeSubtitle(SUBTITLE);
                expect(await readSubtitle(), 'the brand subtitle saved').toBe(SUBTITLE);
                expect(await form.valueOf('account-name'), 'the account’s name untouched').toBe(name);
                expect(await states(), 'the modules are as they were — nothing switched').toEqual(modules);
                // TODO trial: where the Audit log of the account is (a tab of the page / Settings › Activity log) — it names the change
            });
            await test.step('rights: only the administrator opens Settings › Account', async () => {
                await signOut(page);
                await signInAs('bookingAgent');
                expect.soft(await pageOpensFor(page, '/settings/accountProfile'), 'the booking agent does not').toBe(false);
                for (const role of ['manager', 'accountant'] as const) {
                    await signOut(page);
                    await signInAs(role);
                    expect.soft(await pageOpensFor(page, '/settings/accountProfile'), `only the administrator: the ${role} does not`).toBe(false);
                }
            });
        } finally {
            // back THROUGH THE API (never the form), read again; a field not back → STOP
            await restoreSetting(adminApi, kept);
        }
    });
});
