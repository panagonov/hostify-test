import {test, expect} from '../helpers/fixtures';
import {RolesPage} from '../helpers/page-objects/RolesPage';
import {reached} from '../helpers/reached';
import {rememberCreated, forgetCreated} from '../helpers/state';

/**
 * 113 — Settings › Roles: Clone of Manager, its channel and plugin rights, a second role with the same name refused
 * (1.0.1, 1.0.11, 1.0.14). Scenario 18 (reports/test-scenarios/batch2-1.0.26.md).
 * @qa-description: Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие
 *
 * Creates: one role „QA Clone of Manager“ — given to NOBODY, only looked at, and ALWAYS deleted at the end, even when a
 * check failed: through the Delete of its row (a role one made has one — `role-delete`, run 2026-11-25 14:08; the
 * predefined roles have none, denyRemove, on purpose), else through the API. A second role of that name (the finding, if the server accepts it) is deleted
 * with it. If a delete does not go through: STOP — the role (name, id) and the time are written down, nothing is
 * retried, the agent tells the QA person before anything else runs.
 * Needs: nothing of the people of 100 (it comes after 111 so the administrator's Telemetry that 111 reads is untouched).
 */
const ENTITY = 'securityGroup';
const NAME = 'QA Clone of Manager';
/** The roles' names are per language on 1.0.26 (`name_en`, …): the grid's column is `name`. */
const SPEC = '113-settings-roles-clone';

test.describe('113 settings › roles › clone', () => {
    test('Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted', async ({page, signInAs, adminApi}, testInfo) => {
        test.setTimeout(300_000);
        const before = await adminApi.count(ENTITY);
        const idsBefore = new Set((await adminApi.search<any>(ENTITY, {size: 200})).map(r => r.id));
        let copyId = '';
        let copyName = NAME;
        try {
            await signInAs('admin');
            const roles = new RolesPage(page);
            await roles.navigate();

            await test.step('Clone in the row of Manager makes the copy; it is named „QA Clone of Manager“', async () => {
                await roles.cloneButton(roles.rowWhere('name', 'Manager')).click();
                // 1.0.26 (look 2026-11-25): Clone opens the „Clone role“ dialog with the name „Manager (copy)“ and Clone
                await expect(roles.cloneDialog, 'Clone opens the „Clone role“ dialog').toBeVisible({timeout: 15_000});
                testInfo.annotations.push({type: 'Clone', description: `the name it offers: „${await roles.cloneName.inputValue()}“`});
                await roles.cloneName.fill(NAME);
                await roles.cloneOk.click();
                await expect(roles.cloneDialog, 'the dialog closes after Clone').toBeHidden({timeout: 30_000});
                const created = (await adminApi.search<any>(ENTITY, {size: 200})).filter(r => !idsBefore.has(r.id));
                for (const r of created) rememberCreated(ENTITY, {id: r.id, name: r.name_en ?? r.name}, SPEC);
                reached(testInfo, 'one new role, the copy');   // QA-491's own check (point A)
                expect(created.length, 'one new role, the copy').toBe(1);
                expect.soft(created.map(r => r.name_en ?? r.name), 'the copy carries the name typed in the dialog').toEqual([NAME]);
                expect(await adminApi.count(ENTITY), 'the roles are one more').toBe(before + 1);
                copyId = created[0].id;
                copyName = created[0].name_en ?? created[0].name;
                await roles.navigate();
                const copyRow = roles.rowWhere('name', copyName);
                await expect(copyRow, 'the copy is in the list').toBeVisible({timeout: 30_000});
                testInfo.annotations.push({type: 'the copy\'s row', description: `buttons: ${await roles.rowButtons(copyRow)} (the predefined roles have Clone only — is there a Delete for a role one made?)`});
            });

            await test.step('the copy has the channel and plugin rights of Manager, Booking Agent has not (1.0.11)', async () => {
                // read through the API (verification): the role's channel / App Center rights. Since 1.0.48 a role has no
                // permission matrix (`permissions` — QA-595: read from it, every role had none): its rights on the channels'
                // records (`channel…`) and the App Center's (`partner…`, `automationApp`), and its named permissions
                // `pullReservations` / `appConnect` (the developers' docs/security/roles-and-access.md). Connecting a channel
                // is create / update on `channelAccount`, a mapping the same on `channelListing` / `channelProperty`.
                const all = await adminApi.search<any>(ENTITY, {size: 200});
                const roleOf = (pick: (r: any) => boolean) => all.find(pick);
                const rightsOf = (r: any) => ({
                    ...Object.fromEntries((r?.rights || []).filter((x: any) => /^(channel|partner|automationApp)/.test(x?.entity || ''))
                        .map((x: any) => [x.entity, [...(x.permissions || [])].sort().join('/')])),
                    named: (r?.namedPermissions || []).filter((n: string) => /^(pullReservations|appConnect)$/.test(n)).sort().join('/')
                });
                const managerRole = roleOf(r => r.roleKey === 'manager');
                const agentRole = roleOf(r => r.roleKey === 'bookingAgent');
                const manager = rightsOf(managerRole);
                const copy = rightsOf(roleOf(r => r.id === copyId));
                const agent = rightsOf(agentRole);
                testInfo.annotations.push({type: 'rights', description: `Manager ${JSON.stringify(manager)} · copy ${JSON.stringify(copy)} · Booking Agent ${JSON.stringify(agent)}`});
                expect.soft(Object.keys(manager).filter(k => k !== 'named').length, 'Manager has channel / App Center rights').toBeGreaterThan(0);
                expect.soft(copy, 'the copy has exactly the channel and App Center rights of Manager (1.0.11)').toEqual(manager);
                const writes = (r: any, entity: string) => {
                    const rule = (r?.rights || []).find((x: any) => x?.entity === entity);
                    return (rule ? rule.permissions || [] : [r?.defaultRights || 'denied']).some((p: string) => /^(all|create|update)$/.test(p));
                };
                const agentMay = [...['channelAccount', 'channelListing', 'channelProperty'].filter(e => writes(agentRole, e)).map(e => `${e}: writes`),
                    ...(agentRole?.namedPermissions || []).filter((n: string) => n === 'pullReservations')];
                expect.soft(agentMay, 'Booking Agent cannot connect, map or pull (1.0.11)').toEqual([]);
            });

            await test.step('a second role „QA Clone of Manager“ is refused (role names are unique, 1.0.1)', async () => {
                await roles.navigate();
                const form = await roles.openCreate(/Create|security group/i);
                await form.fill('name_en', NAME); // the role's name is per language (look 2026-11-25: `name_en`)
                await form.save();
                const closed = await expect(form.root).toBeHidden({timeout: 15_000}).then(() => true, () => false);
                if (!closed) {
                    // the refusal comes as an error notification over the form's header („Field should be unique“, run
                    // 2026-11-25 15:14, QA-504): written down, then closed — left open it covers Cancel
                    const notice = (await roles.notification().allInnerTexts()).join(' · ').replace(/\s+/g, ' ').slice(0, 200);
                    testInfo.annotations.push({type: 'the refusal', description: notice || 'no notification'});
                    await roles.dismissNotifications();
                    await expect(roles.notification(), 'the notification closes').toHaveCount(0, {timeout: 10_000});
                    await form.cancel();
                }
                const extra = (await adminApi.search<any>(ENTITY, {size: 200})).filter(r => !idsBefore.has(r.id));
                for (const r of extra) rememberCreated(ENTITY, {id: r.id, name: r.name}, SPEC);
                expect.soft(closed, `the form refuses a second „${NAME}“`).toBe(false);
                expect.soft(extra.length, 'still only the copy').toBe(1);
            });
        } finally {
            // ALWAYS, also after a failed check: every role this test made is deleted — through its row's Delete, else the API.
            // One that stays is a STOP: name, id, time written down, never retried (the QA person, 2026-11-25).
            const made = (await adminApi.search<any>(ENTITY, {size: 200})).filter(r => !idsBefore.has(r.id));
            const roles = new RolesPage(page);
            for (const r of made) {
                const name = r.name_en ?? r.name;
                const at = new Date().toISOString();
                // through the interface when the row of a role one made HAS a Delete (then the predefined roles' missing
                // Delete is on purpose, denyRemove); else through the API (the QA person, 2026-11-25)
                const row = roles.rowWhere('name', name);
                // a list that does not open (a failed check may leave the page anywhere) → the API, never a stuck role
                const viaUi = await roles.navigate().then(() => roles.deleteButton(row).isVisible(), () => false);
                testInfo.annotations.push({type: 'Delete', description: `„${name}“: ${viaUi ? 'a Delete in its row — deleted through the interface' : 'no Delete in its row — deleted through the API'}`});
                let message = '';
                if (viaUi) {
                    await roles.deleteButton(row).click();
                    if (await roles.confirmButton.waitFor({state: 'visible', timeout: 5_000}).then(() => true, () => false)) await roles.confirmButton.click();
                    await expect.poll(async () => (await adminApi.read(ENTITY, r.id)) === null, {timeout: 30_000}).toBe(true).catch(() => { message = 'still there 30 s after Delete'; });
                } else {
                    const answer = await adminApi.remove(ENTITY, r.id);
                    message = answer.ok ? '' : answer.message || 'refused';
                    // the read after the server's ok did not answer → a known leftover „мрежа, не се брои“ (remove() filed it), 002 removes it
                    if (answer.unconfirmed) { testInfo.annotations.push({type: 'известен остатък', description: `„${name}“ (${r.id}) — ${message}`}); continue; }
                }
                const gone = (await adminApi.read(ENTITY, r.id)) === null;
                if (!gone) {
                    testInfo.annotations.push({type: 'СПРИ', description: `Ролята „${name}“ (id ${r.id}) не се изтри в ${at}${message ? ` (${message})` : ''}. Не се опитва повторно — изтрий я на ръка.`});
                    throw new Error(`STOP: the role „${name}“ (id ${r.id}) could not be deleted at ${at}${message ? ` (${message})` : ''}. Not retried — delete it by hand.`);
                }
            }
            forgetCreated(ENTITY, SPEC);
        }
        expect(await adminApi.count(ENTITY), 'the roles are as many as before the test').toBe(before);
    });
});
