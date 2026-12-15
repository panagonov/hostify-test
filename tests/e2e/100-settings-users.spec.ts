import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm, checkGridColumns, checkGridLayout, checkItemTabs} from '../helpers/checks';
import {ApiHelper} from '../helpers/api';
import {activeTenant, usersPassword} from '../helpers/env';
import {USERS_WITHOUT_LISTINGS, QA_INVITED_USER, isSupportStaff} from '../fixtures/users';
import {rememberCreated, writeState} from '../helpers/state';

/** The listing scope field of the user form — "Scope" until 1.0.25, "Listing scope mode" on 1.0.26 (calm look 2026-11-24; QA-462/464). */
const SCOPE = 'Listing scope mode';
/** The owner's portal fields of 1.0.6–1.0.28 (shown for a Listing Owner); since 1.0.29 (the Owner Portal retired) shown for no role. */
const OWNER = 'Owner';
const PORTAL = 'Portal access status';

/**
 * 100 — Settings › Users: the people of the QA account, one per role, through the Users form.
 * @qa-description: Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола
 *
 * Proves: the Users page opens for the administrator and is presentable; the Create user form behaves (fields, an
 * empty save refused); a user of every role that needs no listing (manager, revenue manager, booking agent, accountant,
 * team supervisor, housekeeper, maintenance technician (1.0.69, added 2026-12-11) — the property manager is locked to "Selected listings" and comes with the listings, 2xx) exists — created through the form when missing, with the known password of .env
 * (`QA_USERS_PASSWORD`, else the administrator's); each of them signs in through the API; an INVITED person
 * (`qa.invited@hostify-qa.test`, status "Invited", no password) exists — created through the form when missing; every
 * column of the grid sorts and filters; the grid keeps every action inside its actions column (1.0.10: no column
 * without a header after the actions), "Resend invitation" is a button among the actions of the invited person's row
 * and of no active person's row — it is NEVER pressed (the only invitation is the one the platform sends on creation,
 * to a `.test` address); the item page of a user opens with its tabs. The users are the suite's own (`QA …`), so later
 * specs sign in as any role (`signInAs('housekeeper')`). The Create form shows no owner role and no owner's portal fields (Owner, Portal access status — retired in 1.0.29) and
 * Listing scope mode for a person of the account (1.0.6, scenario 25, Cancel); an e-mail that differs only in capitals from a person's
 * is refused (1.0.11 / QA-52, scenario 27 — accepted, it is deleted at once and the check fails).
 * Creates: user ×7 (when missing). Needs: 003 green.
 */
const SPEC = '100';
const ENTITY = 'user';
// the property manager needs a listing (the form locks it to "Selected listings"): created after the listings, by a 2xx spec
const ROLES = USERS_WITHOUT_LISTINGS;

test.describe('100 settings › users', () => {
    test.describe.configure({mode: 'serial'});
    test.setTimeout(600_000);

    test('the Users page opens through the menu and the Create form behaves', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('settings');
        await sidebar.openItem(['users']);
        await expect(page).toHaveURL(/\/app\/settings\/users/);
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'users'));
        await checkCreateForm(grid, testInfo, 'Create user', {expectRequired: ['name', 'email']});
    });

    test('a user of every role exists — created through the form when missing — and signs in', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        const password = usersPassword();
        const account = activeTenant();
        for (const base of ROLES) {
            const user = {...base, email: account.userEmail(base.email)};
            await test.step(`${user.roleLabel}: ${user.email}`, async () => {
                const existing = (await adminApi.search<any>(ENTITY, {searchTerm: user.email, size: 20})).find(u => u.email === user.email);
                if (!existing) {
                    const form = await grid.openCreate('Create user');
                    await form.fill('name', user.name);
                    await form.fill('email', user.email);
                    // the role is a Search field (a relation to the user roles): reached by its label
                    await form.pickSearch('Role', user.roleLabel, new RegExp(`^${user.roleLabel}$`));
                    await form.formItem('Password').locator('input').first().fill(password);
                    await form.saveAndClose();
                    await grid.dismissNotifications();
                    await grid.search(user.email);
                    await expect(grid.row(user.email)).toBeVisible({timeout: 30_000});
                    await grid.clearFilters();
                }
                const record = (await adminApi.search<any>(ENTITY, {searchTerm: user.email, size: 20})).find(u => u.email === user.email);
                expect(record?.id, `${user.email} is readable through the API`).toBeTruthy();
                rememberCreated(ENTITY, {id: record.id, name: user.name}, SPEC);
                expect(await ApiHelper.canLogin(user.email, password), `${user.roleLabel} signs in with the known password`).toBe(true);
            });
        }
        const invited = {...QA_INVITED_USER, email: account.userEmail(QA_INVITED_USER.email)};
        await test.step(`the invited person: ${invited.email} (status Invited, no password)`, async () => {
            const existing = (await adminApi.search<any>(ENTITY, {searchTerm: invited.email, size: 20})).find(u => u.email === invited.email);
            if (!existing) {
                const form = await grid.openCreate('Create user');
                await form.fill('name', invited.name);
                await form.fill('email', invited.email);
                await form.pickSearch('Role', invited.roleLabel, new RegExp(`^${invited.roleLabel}$`));
                await form.pickSelect('userStatus', 'Invited');
                await form.saveAndClose();
                await grid.dismissNotifications();
                await grid.search(invited.email);
                await expect(grid.row(invited.email)).toBeVisible({timeout: 30_000});
                await grid.clearFilters();
            }
            const record = (await adminApi.search<any>(ENTITY, {searchTerm: invited.email, size: 20})).find(u => u.email === invited.email);
            expect(record?.id, `${invited.email} is readable through the API`).toBeTruthy();
            rememberCreated(ENTITY, {id: record.id, name: invited.name}, SPEC);
            expect(record.userStatus, 'the invited person stays "invited"').toBe('invited');
        });
        writeState({usersReadyAt: new Date().toISOString()} as any);
        expectPresentable(await probePage(page, testInfo, 'users-filled'));
    });

    // 1.0.10 fixed: "Resend invitation" was a column without a header after the actions → a button among the row's
    // actions. Every column has a header, the actions column is the last, and no row keeps a button outside it.
    test('the grid keeps every action inside its actions column', async ({page, signInAs}) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        await checkGridLayout(grid);
        const account = activeTenant();
        for (const user of ROLES) {
            const row = grid.row(account.userEmail(user.email));
            await expect(row, `${user.name} is in the grid`).toBeVisible();
            await expect(grid.rowActionButtons(row).first(), `${user.name}: the row has its actions in the actions column`).toBeVisible();
            await expect(grid.buttonsOutsideActions(row), `${user.name}: no button of the row outside the actions column`).toHaveCount(0);
            await expect(grid.resendInvitationButton(row), `${user.name} is active: no "Resend invitation" on the row`).toHaveCount(0);
        }
        // looked at, never pressed: pressing it would send an invitation
        const invitedRow = grid.row(account.userEmail(QA_INVITED_USER.email));
        await expect(invitedRow, `${QA_INVITED_USER.name} is in the grid`).toBeVisible();
        await expect(grid.resendInvitationButton(invitedRow), 'the invited person\'s row has "Resend invitation" among its actions').toBeVisible();
        await expect(grid.buttonsOutsideActions(invitedRow), `${QA_INVITED_USER.name}: no button of the row outside the actions column`).toHaveCount(0);
    });

    test('every column sorts and filters; the item page of a user opens with its tabs', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await checkGridColumns(grid, testInfo, {skipFilter: ['lastLoginAt']});
        await checkItemTabs(grid, grid.row(activeTenant().userEmail(ROLES[0].email)), testInfo);
    });

    // QA-533 (1.0.29, seen by QA): the Name sort was case-sensitive — „admin (staff)“ (a lower-case name) stood after every
    // „QA …“; fixed in hydra-user 1.13.1 (the name sorted by its lower-case value). The check back in 100 (the QA person,
    // 2026-12-01): both directions in the order a person reads, capital letters aside; the account's support person
    // „admin (staff)“ is the lower-case name that makes the check prove something
    test('sorting by Name ignores capital letters: a lower-case name stands in alphabetical order among the others', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        const byLowerCase = (a: string, b: string) => (a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0);
        for (const direction of ['ascend', 'descend'] as const) {
            await grid.sortBy('name', direction);
            await grid.waitForSpinners();
            // without the avatar's initials the cell draws before the name („A“ + „admin (staff)“)
            const names = (await grid.cellLabels('name')).filter(Boolean);
            const lower = names.filter(n => /^\p{Ll}/u.test(n));
            testInfo.annotations.push({type: `Name, ${direction}`, description: `${names.length} имена, ${lower.length} с малка буква`});
            expect(lower.length, 'a name that starts with a lower-case letter is in the grid (the support person „admin (staff)“)').toBeGreaterThan(0);
            const expected = [...names].sort((a, b) => byLowerCase(a, b) * (direction === 'ascend' ? 1 : -1));
            expect(names, `Name ${direction}: the order a person reads — capital letters do not matter`).toEqual(expected);
        }
    });

    // scenario 25 (1.0.6): the owner's portal fields only for a Listing Owner, Scope only for a person of the account — Cancel
    test('the Create form shows Owner portal only for a Property Owner and Scope for a person of the account', async ({page, signInAs, adminApi}) => {
        await signInAs('admin');
        const before = await adminApi.count(ENTITY);
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        const form = await grid.openCreate('Create user');
        try {
            await form.pickSearch('Role', 'Housekeeper', /^Housekeeper$/);
            await expect.soft(form.formItem(PORTAL), 'Housekeeper: no Portal access status').toBeHidden();
            await expect.soft(form.formItem(SCOPE), 'Housekeeper (a person of the account): Listing scope mode is shown').toBeVisible();
            await expect.soft(form.formItem(OWNER), 'Housekeeper: no Owner field').toBeHidden();
            // 1.0.29: the Owner Portal is retired — an owner is a company of its own; the role „Listing Owner“ and its fields
            // Owner + Portal access status are gone (look 2026-11-26). The role list is searched for an owner role: none.
            const role = form.formItem('Role').locator('input').first();
            await role.click();
            await role.fill('Housekeeper');
            await expect(form.option(/^Housekeeper$/), 'the Role search answers').toBeVisible({timeout: 20_000});
            await role.fill('Owner');
            await expect(form.option(/^Housekeeper$/), 'the Role search filters by "Owner"').toBeHidden({timeout: 20_000});
            await expect.soft(form.option(/Owner/i), 'no owner role on 1.0.29 (the Owner Portal is retired)').toHaveCount(0);
            await form.pickSearch('Role', 'Admin', /^Admin$/);
            await expect.soft(form.formItem(PORTAL), 'Admin: no Portal access status').toBeHidden();
            await expect.soft(form.formItem(OWNER), 'Admin: no Owner field').toBeHidden();
        } finally {
            await form.cancel();
        }
        expect(await adminApi.count(ENTITY), 'nothing was saved').toBe(before);
    });

    // scenario 27 (1.0.11, QA-52): an e-mail that differs only in capitals from a person of the account is refused.
    // If the form ACCEPTS it, the new person is deleted at once; if that deletion fails, the report says who and when and
    // the run stops there (the QA person, 2026-11-23: never retried).
    test('an e-mail that differs only in capital letters from an existing one is refused', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const existing = activeTenant().userEmail(ROLES.find(r => r.role === 'manager')!.email);
        const variant = existing.replace(/^qa\.manager/, 'QA.Manager');
        expect(variant, 'the variant differs in capitals only').not.toBe(existing);
        const idsBefore = new Set((await adminApi.search<any>(ENTITY, {size: 100})).map(u => u.id));
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        const form = await grid.openCreate('Create user');
        await form.fill('name', 'QA Case Check');
        await form.fill('email', variant);
        await form.pickSearch('Role', 'Housekeeper', /^Housekeeper$/);
        await form.formItem('Password').locator('input').first().fill(usersPassword());
        await form.save();
        const closed = await expect(form.root).toBeHidden({timeout: 15_000}).then(() => true, () => false);
        if (!closed) {
            // the refusal is a server notice at the top right ("User already exists", 1.0.26) that covers the form's
            // Cancel (QA-486, 2026-11-25): written down, closed, then Cancel
            const notice = (await grid.notification().allInnerTexts()).join(' · ').replace(/\s+/g, ' ');
            testInfo.annotations.push({type: 'the refusal', description: notice || 'no notice'});
            await grid.dismissNotifications();
            await form.cancel();
        } else {
            // accepted: the finding — the person is deleted at once
            const created = (await adminApi.search<any>(ENTITY, {size: 100})).filter(u => !idsBefore.has(u.id));
            for (const u of created) {
                const at = new Date().toISOString();
                const gone = await adminApi.remove(ENTITY, u.id);
                if (!gone.ok) {
                    testInfo.annotations.push({type: 'СПРИ', description: `Приет имейл ${u.email} (id ${u.id}, създаден ${at}); изтриването не мина: ${gone.message || ''}. Не се опитва повторно.`});
                    throw new Error(`STOP: the person ${u.email} (id ${u.id}) was created at ${at} with an e-mail that differs only in capitals, and could not be deleted (${gone.message || 'no message'}). Not retried — remove it by hand.`);
                }
            }
        }
        expect(closed, `the form refuses ${variant}: ${existing} exists already (differs only in capitals)`).toBe(false);
        expect((await adminApi.search<any>(ENTITY, {size: 100})).filter(u => !idsBefore.has(u.id)).length, 'no new person stays').toBe(0);
    });

    test('the account holds exactly the administrator, the six people and the invited one', async ({adminApi}, testInfo) => {
        const users = await adminApi.search<any>(ENTITY, {size: 100});
        const emails = users.map(u => u.email);
        const account = activeTenant();
        // a support person of a staff session (Platform Admin, 1.0.29) is the account's own: counted apart, never named
        const staff = emails.filter(e => isSupportStaff(e, account.id));
        if (staff.length) testInfo.annotations.push({type: 'служител на поддръжката', description: `${staff.length} в Settings › Users (staff сесия от Platform Admin) — отчетени отделно`});
        expect(emails.filter(e => !String(e || '').endsWith('@hostify-qa.test') && !isSupportStaff(e, account.id)).length, 'people of another account (their number only)').toBe(0);
        for (const user of [...ROLES, QA_INVITED_USER]) expect(emails, `${account.userEmail(user.email)} is in the account`).toContain(account.userEmail(user.email));
        expect(users.filter(u => String(u.email || '').endsWith('@hostify-qa.test')).length, 'people of the QA account').toBe(ROLES.length + 2);
    });
});
