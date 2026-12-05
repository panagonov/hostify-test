import {test, expect} from '../helpers/fixtures';
import {UsersPage} from '../helpers/page-objects/PlatformAdminPages';
import {checkCreateForm, checkGridLayout} from '../helpers/checks';
import {adminCredentials} from '../helpers/env';

/** The listing scope field of the user form — "Scope" until 1.0.25, "Listing scope mode" on 1.0.26 (calm look 2026-11-24; QA-462/464). */
const SCOPE = 'Listing scope mode';

/**
 * 006 — Platform Admin › Users: the super administrator's Create user form behaves and follows its layout, and the
 * grid keeps its actions inside its actions column.
 * @qa-description: Platform Admin › Users — формата „Create user“ на супер администратора: всяко поле, всеки таб, валидацията; действията на реда са в колоната си
 *
 * Proves: the Create user form of the platform console opens; EVERY tab of it is probed — besides the probe's usual
 * checks, the form's layout (tests/helpers/probe.ts → form layout): every single-line field has the form's height
 * (the Password field too) and every Search field (Account, Role, Default account, Owner) is one control, its input
 * and its button of one height; the required fields are marked; an empty Save is refused; Cancel closes it.
 * The grid (1.0.10 fixed: "Resend invitation" was a column without a header after the actions): every column has a
 * header, the actions column is the last, and the row of the QA account's administrator keeps every button inside it.
 * The role decides the fields (scenarios 23, 25): Support locks Account and needs none (1.0.25) and has no Scope; an
 * account role needs Account and shows Scope (1.0.6) — the form is closed with Cancel, a support person never created.
 * Only the QA account's rows are looked at; no button of a row is pressed.
 * 002 opens the same form only when the administrator is missing — this spec opens it on every run.
 * Creates: nothing (the form is never saved). Needs: 001 green; 002 (the QA account's administrator).
 */
test.describe('006 platform admin › users', () => {
    test('the Create user form opens, every tab is presentable, an empty Save is refused', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('superAdmin');
        const users = new UsersPage(page);
        await users.navigate();
        try {
            // the grid behind the form shows the QA account's administrator only: the screenshots of the form show no one
            // of another account (the QA person, 2026-11-10)
            // the local part only ("qa.admin"): the whole address also finds every person whose address holds "hostify" — people of other accounts
            await users.search(adminCredentials().email.split('@')[0]);
            await checkCreateForm(users, testInfo, /^Create (a new )?user$/, {
                surface: 'platform-user-form',
                expectRequired: ['tenant', 'name', 'email', 'role']
            });
        } finally {
            await users.clearFilters();
            await users.goto(`/platformAdmin/users/${adminApi.user.id}/info`);
        }
    });

    // scenarios 23 (1.0.21, 1.0.25) and 25 (1.0.6): the role decides the Account and Scope fields — looked at, Cancel.
    // A support person is a platform person, outside the QA account: never created (the QA person, 2026-11-18).
    test('the Create user form: Support locks Account and drops Scope; an account role needs Account and shows Scope', async ({page, signInAs, superAdminApi, adminApi}) => {
        await signInAs('superAdmin');
        const before = await superAdminApi.count('user');
        const users = new UsersPage(page);
        await users.navigate();
        try {
            await users.search(adminCredentials().email.split('@')[0]);
            const form = await users.openCreateForm();
            try {
                const account = form.formItem('Account');
                const isRequired = (item: import('@playwright/test').Locator) => item.locator('.ant-form-item-required').count().then(n => n > 0);
                const isLocked = (item: import('@playwright/test').Locator) => item.locator('.ant-select-disabled, input:disabled').count().then(n => n > 0);

                await form.pickSearch('Role', 'Admin', /^Admin$/);
                expect.soft(await isRequired(account), 'Admin: Account is required').toBe(true);
                expect.soft(await isLocked(account), 'Admin: Account can be chosen').toBe(false);
                await expect.soft(form.formItem(SCOPE), 'Admin (a person of an account): Listing scope mode is shown (1.0.6)').toBeVisible();

                await form.pickSearch('Role', 'Support', /^Support$/);
                // the lock comes a moment after the role (≈ 0.3 s, calm look 2026-11-25, QA-483) — waited for, not read at once
                await expect.configure({soft: true}).poll(() => isLocked(account), {message: 'Support: Account is locked (1.0.25)', timeout: 5_000}).toBe(true);
                await expect.configure({soft: true}).poll(() => isRequired(account), {message: 'Support: Account is not required (1.0.25)', timeout: 5_000}).toBe(false);
                await expect.soft(form.formItem(SCOPE), 'Support: no Listing scope mode — it is reset to all listings (1.0.6)').toBeHidden();

                await form.pickSearch('Role', 'Admin', /^Admin$/);
                await expect.configure({soft: true}).poll(() => isRequired(account), {message: 'back to Admin: Account is required again', timeout: 5_000}).toBe(true);
            } finally {
                await form.cancel();
            }
        } finally {
            await users.clearFilters();
            await users.goto(`/platformAdmin/users/${adminApi.user.id}/info`);
        }
        expect(await superAdminApi.count('user'), 'nothing was saved: the platform has as many people as before').toBe(before);
    });

    test('the grid keeps every action inside its actions column', async ({page, signInAs, adminApi}) => {
        await signInAs('superAdmin');
        const users = new UsersPage(page);
        await users.navigate();
        await users.clearFilters();
        await checkGridLayout(users);
        const {email} = adminCredentials();
        try {
            // the local part only ("qa.admin"): the whole address also finds every person whose address holds "hostify" — people of other accounts
            await users.search(email.split('@')[0]);
            const row = users.row(email);
            await expect(row, `the QA account's administrator (${email}) is in the grid`).toBeVisible({timeout: 30_000});
            await expect(users.rowActionButtons(row).first(), 'the row has its actions in the actions column').toBeVisible();
            await expect(users.buttonsOutsideActions(row), 'no button of the row outside the actions column').toHaveCount(0);
        } finally {
            await users.clearFilters();
            // the page ends on the QA account's administrator, not on the list of every account's people: the report's
            // last screenshot shows no one of another account (the QA person, 2026-11-10)
            await users.goto(`/platformAdmin/users/${adminApi.user.id}/info`);
        }
    });
});
