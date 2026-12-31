import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm, checkGridColumns, checkGridLayout, checkItemTabs} from '../helpers/checks';
import {ApiHelper} from '../helpers/api';
import {activeTenant, usersPassword} from '../helpers/env';
import {USERS_WITHOUT_LISTINGS, QA_INVITED_USER, QA_USERS, isSupportStaff, isQaPersona, isOfAccount} from '../fixtures/users';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {rememberCreated, rememberKnownLeftover, readKnownLeftovers, forgetCreated, writeState} from '../helpers/state';
import {RUN_TAG} from '../fixtures/test-data';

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
 * The test people are KEPT between runs (the QA person, 2026-12-18): the cleanup of 002 leaves them (`isQaPersona`, exact
 * addresses only) and this spec reuses them — finds by address → the role must be the expected one (another role is a STOP,
 * nothing changed) → signs in with `QA_USERS_PASSWORD` (its status recorded); when the known password does not work it is set again
 * through the Edit form and written in the report; a person is created through the form only when missing.
 * Creates: user ×7 (only the missing). Needs: 003 green.
 */
const SPEC = '100';
const ENTITY = 'user';
// the property manager needs a listing (the form locks it to "Selected listings"): created after the listings, by a 2xx spec
const ROLES = USERS_WITHOUT_LISTINGS;
/** The kept person has the expected role — by the role's id or its English name, as the Users form names it. */
const roleIs = (record: any, user: {roleLabel: string; role?: string}) =>
    (!!user.role && record?.role?.id === user.role) || String(record?.role?.name_en || '').toLowerCase() === user.roleLabel.toLowerCase();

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
                // the test people are kept between runs (the QA person, 2026-12-18): only a person made now is registered
                if (!existing) rememberCreated(ENTITY, {id: record.id, name: user.name}, SPEC);
                else testInfo.annotations.push({type: 'преизползван', description: `${user.roleLabel}: ${user.email} — намерен, не е създаван наново`});
                // a kept person with another role is a STOP: never changed by the test, the QA person decides
                if (!roleIs(record, user)) {
                    testInfo.annotations.push({type: 'СПРИ', description: `${user.email} има роля „${record?.role?.name_en || record?.role?.id || '—'}“, очаквана „${user.roleLabel}“ — нищо не е сменяно`});
                    throw new Error(`STOP: ${user.email} (id ${record.id}) has the role "${record?.role?.name_en || record?.role?.id}", expected "${user.roleLabel}". Nothing changed — the QA person decides.`);
                }
                // the status is recorded, not judged: the form saves a new person with a password as "invited" (1.0.91, trial
                // of 2026-12-18) — signing in with the known password is what the suite needs
                testInfo.annotations.push({type: 'състояние', description: `${user.roleLabel}: ${record.userStatus || '—'}`});
                if (!(await ApiHelper.canLogin(user.email, password))) {
                    // a kept person whose password is not the known one (QA_USERS_PASSWORD changed): set again through the
                    // Edit form — only for the suite's exact addresses — and written in the report
                    expect(isQaPersona(user.email, account.userEmail), `${user.email} is one of the suite's exact addresses`).toBe(true);
                    await grid.search(user.email);
                    await expect(grid.row(user.email)).toBeVisible({timeout: 30_000});
                    await grid.rowAction(grid.row(user.email), /Edit/);
                    const form = new FormDrawer(page, /Edit user|User/);
                    await form.waitOpen();
                    await form.formItem('Password').locator('input').first().fill(password);
                    await form.saveAndClose();
                    await grid.dismissNotifications();
                    await grid.clearFilters();
                    testInfo.annotations.push({type: 'паролата е сменена', description: `${user.roleLabel}: ${user.email} — известната парола не ставаше; сменена през формата в ${new Date().toISOString()}`});
                }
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
            if (!existing) rememberCreated(ENTITY, {id: record.id, name: invited.name}, SPEC);
            else testInfo.annotations.push({type: 'преизползван', description: `${invited.email} — намерен, не е създаван наново`});
            if (!roleIs(record, invited)) {
                testInfo.annotations.push({type: 'СПРИ', description: `${invited.email} има роля „${record?.role?.name_en || record?.role?.id || '—'}“, очаквана „${invited.roleLabel}“ — нищо не е сменяно`});
                throw new Error(`STOP: ${invited.email} (id ${record.id}) has the role "${record?.role?.name_en || record?.role?.id}", expected "${invited.roleLabel}". Nothing changed — the QA person decides.`);
            }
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
        // the account holds the QA person's demo people too (22 people on 2026-12-21) and the grid shows 10 a page: every
        // person on one page (the page size is put back by the grid-state guard)
        await grid.setPageSize(100);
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
        // 10 a page and the demo people of the account: our person is found by the address first (trial of 2026-12-21)
        // the page opened again after the column checks (a column filter stayed on in the trial of 2026-12-21), the filters
        // cleared, then the search — the grid must answer with our person
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        await grid.search(activeTenant().userEmail(ROLES[0].email));
        await expect(grid.row(activeTenant().userEmail(ROLES[0].email)), `the search finds ${ROLES[0].name}`).toBeVisible({timeout: 30_000});
        await checkItemTabs(grid, grid.row(activeTenant().userEmail(ROLES[0].email)), testInfo);
    });

    // QA-533 (1.0.29, seen by QA): the Name sort was case-sensitive — „admin (staff)“ (a lower-case name) stood after every
    // „QA …“; fixed in hydra-user 1.13.1 (the name sorted by its lower-case value). The check back in 100 (the QA person,
    // 2026-12-01): both directions in the order a person reads, capital letters aside. The lower-case name that makes the check
    // prove something is OUR OWN since 2026-12-21 (the QA person, variant б): the account made by hand has no support person
    // „admin (staff)“ and every demo name starts with a capital — a throwaway „qa lowercase …“ (a `.test` address, Housekeeper,
    // never signed in, nothing done in its name) is created through the form, the sort checked with it, and it is removed through
    // the grid at the end (in `finally`). Never an address search on it (QA-754: a remembered address search holds the person) —
    // it is found on the one page of 100 rows. A removal refused = STOP: the person is deactivated through the Edit form (read
    // back: not active) and written as a known leftover with the server's reason and its bug, as in 100a.
    test('sorting by Name ignores capital letters: a lower-case name stands in alphabetical order among the others', async ({page, signInAs, adminApi}, testInfo) => {
        const lower = {name: `qa lowercase ${RUN_TAG}`, email: `qa.lowercase.${RUN_TAG}`.replace(/[^a-z0-9.]+/g, '.') + '@hostify-qa.test', roleLabel: 'Housekeeper'};
        const earlier = (await adminApi.search<any>(ENTITY, {searchTerm: 'qa lowercase', size: 20})).filter(u => /^qa lowercase /.test(u?.name || ''));
        expect(earlier.map(u => `${u.name} (${u.id})`), 'no „qa lowercase“ person of an earlier run is left (a refused removal is a STOP of its own)').toEqual([]);
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        const form = await grid.openCreate('Create user');
        await form.fill('name', lower.name);
        await form.fill('email', lower.email);
        await form.pickSearch('Role', lower.roleLabel, new RegExp(`^${lower.roleLabel}$`));
        await form.formItem('Password').locator('input').first().fill(usersPassword());
        await form.saveAndClose();
        await grid.dismissNotifications();
        const record = (await adminApi.findExact<any>(ENTITY, 'email', lower.email))[0];
        expect(record?.id, `${lower.email} is readable through the API`).toBeTruthy();
        rememberCreated(ENTITY, {id: record.id, name: lower.name}, SPEC);
        testInfo.annotations.push({type: 'временен човек', description: `${lower.name} (${record.id}) — само за сортирането, изтрива се накрая`});
        let first: unknown = null;
        try {
            // every name on one page (22+ people with the demo people, 10 a page)
            await grid.setPageSize(100);
            const byLowerCase = (a: string, b: string) => (a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0);
            for (const direction of ['ascend', 'descend'] as const) {
                await grid.sortBy('name', direction);
                await grid.waitForSpinners();
                // without the avatar's initials the cell draws before the name („Q“ + „qa lowercase …“)
                const names = (await grid.cellLabels('name')).filter(Boolean);
                const lowerNames = names.filter(n => /^\p{Ll}/u.test(n));
                testInfo.annotations.push({type: `Name, ${direction}`, description: `${names.length} имена, ${lowerNames.length} с малка буква`});
                expect(names, `our lower-case name „${lower.name}“ is in the grid`).toContain(lower.name);
                const expected = [...names].sort((a, b) => byLowerCase(a, b) * (direction === 'ascend' ? 1 : -1));
                expect(names, `Name ${direction}: the order a person reads — capital letters do not matter`).toEqual(expected);
            }
        } catch (e) {
            first = e;
        } finally {
            // removed through the grid, found WITHOUT an address search (QA-754)
            await grid.goto('/settings/users');
            await grid.waitLoaded();
            await grid.clearFilters();
            await grid.setPageSize(100);
            const row = grid.row(lower.email);
            await expect(row, `${lower.name} is on the page of 100 rows`).toBeVisible({timeout: 30_000});
            const removal = page.waitForResponse(r => r.request().method() === 'DELETE' && /\/api\/user(\?|$)/.test(r.url()), {timeout: 30_000});
            await grid.removeRow(row);
            const body = await (await removal).json().catch(() => ({}));
            const at = new Date().toISOString();
            if (body?.success !== true) {
                const reason = String(body?.reason || body?.data?.reason || '');
                const why = `${String(body?.message || 'refused')} ${reason}`.trim();
                const bug = reason === 'hostify-notification' ? 'QA-579' : reason === 'hostify-address' ? 'QA-754' : `без бъг — нова причина${reason ? ` (${reason})` : ''}, за преглед от QA`;
                testInfo.annotations.push({type: 'СПРИ', description: `изтриването на ${lower.name} (${record.id}) в ${at} е отказано: ${why} — не е повторено, без заобикаляне`});
                await grid.rowAction(grid.row(lower.email), /Edit/);
                const edit = new FormDrawer(page, /Edit user|User/);
                await edit.waitOpen();
                await edit.pickSelect('userStatus', /^\s*Inactive\s*$/);
                await edit.saveAndClose();
                await grid.dismissNotifications();
                const after = await adminApi.read<any>(ENTITY, record.id);
                testInfo.annotations.push({type: 'деактивиран', description: `${lower.name} (${record.id}) — състояние след формата: ${after?.userStatus || '—'}`});
                expect(after?.userStatus, `${lower.name} is no longer active after the form`).not.toBe('active');
                rememberKnownLeftover({entity: ENTITY, id: record.id, name: lower.name, bug, why, spec: SPEC, at});
                testInfo.annotations.push({type: 'известен остатък', description: `${lower.name} (${record.id}) — ${bug}`});
                throw new Error(`STOP: the removal of ${lower.name} (${record.id}) at ${at} was refused: ${why}. Not retried — deactivated through the form and written as a known leftover (${bug}); the QA person is told.`);
            }
            expect(await adminApi.read(ENTITY, record.id), `the API no longer reads ${lower.name}`).toBeNull();
            forgetCreated(ENTITY, SPEC, record.id);
        }
        if (first) throw first;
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
                if (!gone.ok && !gone.unconfirmed) {
                    testInfo.annotations.push({type: 'СПРИ', description: `Приет имейл ${u.email} (id ${u.id}, създаден ${at}); изтриването не мина: ${gone.message || ''}. Не се опитва повторно.`});
                    throw new Error(`STOP: the person ${u.email} (id ${u.id}) was created at ${at} with an e-mail that differs only in capitals, and could not be deleted (${gone.message || 'no message'}). Not retried — remove it by hand.`);
                }
            }
        }
        expect(closed, `the form refuses ${variant}: ${existing} exists already (differs only in capitals)`).toBe(false);
        expect((await adminApi.search<any>(ENTITY, {size: 100})).filter(u => !idsBefore.has(u.id)).length, 'no new person stays').toBe(0);
    });

    test('the account holds our administrator, the six people and the invited one — and nobody of another account', async ({adminApi}, testInfo) => {
        const users = await adminApi.search<any>(ENTITY, {size: 200});
        const emails = users.map(u => u.email);
        const account = activeTenant();
        // a support person of a staff session (Platform Admin, 1.0.29) is the account's own: counted apart, never named
        const staff = emails.filter(e => isSupportStaff(e, account.id));
        if (staff.length) testInfo.annotations.push({type: 'служител на поддръжката', description: `${staff.length} в Settings › Users (staff сесия от Platform Admin) — отчетени отделно`});
        // „another account“ by the ACCOUNT of the record, not by the e-mail's domain (the QA person, 2026-12-21): the demo
        // people of the account (generated by hand by the QA person) are its own; a record that names no account is said apart
        const others = users.filter(u => isOfAccount(u, account.id) === false).length;
        const unnamed = users.filter(u => isOfAccount(u, account.id) === null).length;
        // a person of ours the application refused to remove is a known leftover (deactivated, with its bug) — named apart, not counted
        const leftoverIds = new Set(readKnownLeftovers().map(l => l.id));
        const leftovers = users.filter(u => leftoverIds.has(u.id)).length;
        if (leftovers) testInfo.annotations.push({type: 'известни остатъци', description: `${leftovers} наш(и) човек(а) — не се броят (.qa/known-leftovers.json)`});
        const ours = users.filter(u => String(u.email || '').endsWith('@hostify-qa.test') && !leftoverIds.has(u.id));
        testInfo.annotations.push({type: 'хората на акаунта', description: `общо ${users.length}: нашите (@hostify-qa.test) ${ours.length}, служители ${staff.length}, останалите на акаунта (демо) ${users.length - ours.length - staff.length - others - unnamed}, без акаунт в записа ${unnamed}`});
        expect(unnamed, 'every person names its account (tenant / tid) — their number only').toBe(0);
        expect(others, 'people of another account (their number only)').toBe(0);
        for (const user of [...ROLES, QA_INVITED_USER]) expect(emails, `${account.userEmail(user.email)} is in the account`).toContain(account.userEmail(user.email));
        // the kept property manager (a person of QA_USERS made later, by hand or by a 2xx spec) is one of ours too
        const propertyManager = emails.includes(account.userEmail(QA_USERS.propertyManager.email)) ? 1 : 0;
        expect(ours.length, 'our people of the QA account (@hostify-qa.test)').toBe(ROLES.length + 2 + propertyManager);
    });
});
