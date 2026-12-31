import {test, expect} from '../helpers/fixtures';
import {sharedSession} from '../helpers/sessions';
import {GridPage} from '../helpers/page-objects/GridPage';
import {LoginPage} from '../helpers/page-objects/LoginPage';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {usersPassword, CONFIG} from '../helpers/env';
import {rememberCreated, rememberKnownLeftover, forgetCreated, readKnownLeftovers} from '../helpers/state';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {RUN_TAG} from '../fixtures/test-data';
import {Seed} from '../helpers/seed';

/**
 * 100a — a person who has left a notification behind can still be removed (QA-579, hydra-user 1.18.4).
 * @qa-description: Settings › Users — временен човек отваря фактурите (записва известие) и после се изтрива през формата (QA-579)
 *
 * Why its own spec (the QA person, 2026-12-18): since the suite's test people are kept between runs, the cleanup of 002 removes
 * nobody, so the fix of QA-579 (a person's „read“ mark — `hostify-notification` — no longer blocks the person's removal) has no
 * other check.
 *
 * Proves: a throwaway person „QA Throwaway …“ (role Accountant, a `.test` address, the users' known password) is created
 * through Settings › Users › Create user; the person signs in through the form and opens Finance › Invoices through the menu,
 * which writes the person's „read“ mark (`PUT /notification` {index: invoice}, seen and answered success — without it the check
 * would prove nothing and fails); the administrator then removes the person through the grid's Remove and its confirmation,
 * and the API no longer reads the person.
 * Never: an address search (QA-754 — a remembered address search holds the person; another bug, not this check).
 * A removal refused = STOP: the server's answer (message and reason) in the report, nothing retried, no workaround; the person
 * is deactivated through the Edit form (read back: not active) and written as a known leftover of QA-579 (`.qa/known-leftovers.json`,
 * state.ts) so the next wipe of 002 names it instead of stopping on it — and tries its removal once per wipe (the QA person, 2026-12-18).
 * Before the person signs in, a DRAFT invoice of our guest is made through the API (the account's demo invoices are older than the
 * person: without something new the menu has no counter and no „read“ mark is written — the trial of 2026-12-21); the draft and
 * the guest are removed in `afterAll` (refused = a known leftover with the reason). A step before the removal failed: the person
 * is removed through the API in `afterAll` (refused = STOP).
 * Creates: user ×1, guest ×1 (API), invoice ×1 (a draft, API) — all removed by the spec itself. Needs: 003, 100 (the Users grid; QA_USERS_PASSWORD).
 */
const SPEC = '100a';
const ENTITY = 'user';
const PERSON = {
    name: `QA Throwaway ${RUN_TAG}`,
    email: `qa.throwaway.${RUN_TAG}`.toLowerCase().replace(/[^a-z0-9.]+/g, '.').replace(/\.+$/, '') + '@hostify-qa.test',
    roleLabel: 'Accountant'
};

test.describe('100a settings › users › a removed person takes the notification along (QA-579)', () => {
    test.describe.configure({mode: 'serial'});
    test.setTimeout(300_000);
    let personId = '';
    // the draft invoice that gives the person something new on Finance › Invoices, and its client (our guest) — the trial of
    // 2026-12-21: the account's 171 demo invoices are OLDER than the person, the menu shows no counter, the „read“ mark is never
    // written; a draft made AFTER the person is new to them (the QA person, 2026-12-21)
    let draftId = '';
    let guestId = '';
    let guestName = '';

    // a step before the removal failed (the trial of 2026-12-21: no „read“ mark in 45 s, the removal never ran and the person
    // stayed ACTIVE): the person is removed through the API so nothing of ours stays usable. A removal refused here = STOP
    // (said, not retried); a person already written as a known leftover by the removal step is left to it.
    test.afterAll(async () => {
        const api = await sharedSession(CONFIG.admin.email, CONFIG.admin.password);
        try {
            // the draft, then its client: removed through the API; a refusal = a known leftover with the server's reason (the
            // QA person, 2026-12-21), never retried
            for (const [entity, id, name] of [['invoice', draftId, `QA draft of ${guestName}`], ['guest', guestId, guestName]] as const) {
                if (!id || !(await api.read(entity, id))) continue;
                const r = await api.remove(entity, id);
                const at = new Date().toISOString();
                if (r.ok && !(await api.read(entity, id))) { forgetCreated(entity, SPEC, id); continue; }
                if (r.unconfirmed) { console.log(`[100a] ${entity} ${name} (${id}): ${r.message} — a known leftover, 002 removes it`); continue; }
                const why = `${r.message || 'refused'} ${r.reason || ''}`.trim();
                rememberKnownLeftover({entity, id, name, bug: `без бъг — нова причина${r.reason ? ` (${r.reason})` : ''}, за преглед от QA`, why, spec: SPEC, at});
                console.log(`[100a] ${entity} ${name} (${id}) not removed at ${at}: ${why} — a known leftover`);
            }
            if (!personId || readKnownLeftovers().some(l => l.id === personId)) return;
            if (!(await api.read(ENTITY, personId))) return;
            const r = await api.remove(ENTITY, personId);
            if (r.unconfirmed) { console.log(`[100a] ${PERSON.name} (${personId}): ${r.message} — a known leftover, 002 removes it`); return; }
            if (!r.ok || await api.read(ENTITY, personId))
                throw new Error(`STOP: ${PERSON.name} (${personId}) stayed after a failed step and its removal through the API was refused at ${new Date().toISOString()}: ${r.message || ''} ${r.reason || ''}. Not retried — the QA person is told.`);
            forgetCreated(ENTITY, SPEC, personId);
            console.log(`[100a] ${PERSON.name} removed through the API after a failed step`);
        } finally {
            await api.dispose();
        }
    });

    test('the administrator creates the throwaway person through the form', async ({page, signInAs, adminApi}, testInfo) => {
        // a leftover of an earlier try of this spec (the run tag differs per run, so only a refused removal leaves one)
        const leftovers = (await adminApi.search<any>(ENTITY, {searchTerm: 'QA Throwaway', size: 20})).filter(u => /^QA Throwaway /.test(u?.name || ''));
        expect(leftovers.map(u => `${u.name} (${u.id})`), 'no throwaway person of an earlier run is left (a refused removal is a STOP of its own)').toEqual([]);
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.clearFilters();
        const form = await grid.openCreate('Create user');
        await form.fill('name', PERSON.name);
        await form.fill('email', PERSON.email);
        await form.pickSearch('Role', PERSON.roleLabel, new RegExp(`^${PERSON.roleLabel}$`));
        await form.formItem('Password').locator('input').first().fill(usersPassword());
        await form.saveAndClose();
        await grid.dismissNotifications();
        const record = (await adminApi.search<any>(ENTITY, {searchTerm: PERSON.email, size: 20})).find(u => u.email === PERSON.email);
        expect(record?.id, `${PERSON.email} is readable through the API`).toBeTruthy();
        personId = record.id;
        rememberCreated(ENTITY, {id: record.id, name: PERSON.name}, SPEC);
        expect(record?.role?.name_en, 'the role saved').toBe(PERSON.roleLabel);
        testInfo.annotations.push({type: 'временен човек', description: `${PERSON.name} — ${PERSON.email} (${record.id})`});
        await grid.clearFilters();

        // something NEW on Finance › Invoices for the person (made after them): a DRAFT invoice of our guest through the API —
        // never issued, sent or paid; removed at the end (afterAll)
        const guest = await new Seed(adminApi, SPEC).guest('QA G100a Notice', `Guest ${RUN_TAG}`, `qa.g100a.notice.${RUN_TAG}`.toLowerCase().replace(/[^a-z0-9.]+/g, '.') + '@hostify-qa.test');
        guestId = guest.id;
        guestName = guest.name;
        const draft = await adminApi.must<any>('POST', '/invoice', {type: 'invoice', direction: 'outgoing', status: 'draft', toCompany: {id: guest.id, name: guest.name}});
        draftId = draft.id;
        rememberCreated('invoice', {id: draftId, name: `QA draft of ${guest.name}`}, SPEC);
        const saved = await adminApi.read<any>('invoice', draftId);
        expect(saved?.status, 'the invoice is a DRAFT').toBe('draft');
        testInfo.annotations.push({type: 'чернова фактура', description: `QA draft of ${guest.name} (${draftId}) — статус ${saved?.status}, само чернова`});
    });

    test('the person signs in and opens Finance › Invoices — the „read“ mark is written', async ({page}, testInfo) => {
        expect(personId, 'the person of the first step').toBeTruthy();
        const login = new LoginPage(page);
        await login.navigate();
        await login.login(PERSON.email, usersPassword());
        const mark = page.waitForResponse(r => r.request().method() === 'PUT' && /\/api\/notification(\?|$)/.test(r.url()), {timeout: 45_000});
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('finance');
        await sidebar.openItem(['invoices']);
        await expect(page).toHaveURL(/\/app\/finance\/invoices/);
        const answer = await mark;
        const body = await answer.json().catch(() => ({}));
        testInfo.annotations.push({type: 'известието', description: `PUT /notification ${answer.request().postData() || ''} → ${answer.status()} ${body?.success === true ? 'success' : JSON.stringify(body).slice(0, 200)}`});
        expect(body?.success, 'the „read“ mark of the person is saved (PUT /notification)').toBe(true);
    });

    test('the administrator removes the person through the grid — the removal goes through', async ({page, signInAs, adminApi}, testInfo) => {
        expect(personId, 'the person of the first step').toBeTruthy();
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/users');
        await grid.waitLoaded();
        await grid.search(PERSON.email);
        const row = grid.row(PERSON.email);
        await expect(row).toBeVisible({timeout: 30_000});
        const removal = page.waitForResponse(r => r.request().method() === 'DELETE' && /\/api\/user(\?|$)/.test(r.url()), {timeout: 30_000});
        await grid.removeRow(row);
        const answer = await removal;
        const body = await answer.json().catch(() => ({}));
        const at = new Date().toISOString();
        await grid.clearFilters();
        if (body?.success !== true) {
            const why = `${String(body?.message || answer.status())} ${String(body?.reason || '')}`.trim();
            testInfo.annotations.push({type: 'СПРИ', description: `изтриването на ${PERSON.name} (${personId}) в ${at} е отказано: ${why} — не е повторено, без заобикаляне`});
            // the person must not stay usable, nor stop the next wipe (002 no longer removes people — the QA person, 2026-12-18):
            // deactivated THROUGH THE FORM, read back, then written as a known leftover of QA-579 (state.ts; the cleanup names it
            // and tries the removal once per wipe)
            await grid.search(PERSON.email);
            await grid.rowAction(grid.row(PERSON.email), /Edit/);
            const form = new FormDrawer(page, /Edit user|User/);
            await form.waitOpen();
            await form.pickSelect('userStatus', /^\s*Inactive\s*$/);
            await form.saveAndClose();
            await grid.dismissNotifications();
            await grid.clearFilters();
            const after = await adminApi.read<any>(ENTITY, personId);
            testInfo.annotations.push({type: 'деактивиран', description: `${PERSON.name} (${personId}) — състояние след формата: ${after?.userStatus || '—'}`});
            expect(after?.userStatus, `${PERSON.name} is no longer active after the form`).not.toBe('active');
            rememberKnownLeftover({entity: ENTITY, id: personId, name: PERSON.name, bug: 'QA-579', why, spec: SPEC, at});
            testInfo.annotations.push({type: 'известен остатък', description: `${PERSON.name} (${personId}) записан като известен остатък на QA-579 — 002 не спира на него, опитва изтриването веднъж на всяко изчистване`});
            throw new Error(`STOP: the removal of ${PERSON.name} (${personId}) at ${at} was refused: ${why}. Not retried — the person is deactivated through the form and written as a known leftover of QA-579; the QA person is told.`);
        }
        expect(await adminApi.read(ENTITY, personId), 'the API no longer reads the person').toBeNull();
    });
});
