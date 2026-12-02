import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {pageForRole, signOut} from '../helpers/roles';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 331 — Tasks › Teams: one task team through its form — members and supervisors among the people of 100.
 * @qa-description: Tasks › Teams — екип през формата: отказ на празна и на грешен имейл, членове и супервайзър от хората на 100, четене през API, редакция, изтриване; кои роли имат страницата
 * @qa-level: full
 *
 * Proves: an empty form is refused (First name, Last name, Email, Members); a wrong e-mail is refused; „QA Team <run
 * mark>“ (qa.team.<run mark>@hostify-qa.test, the member QA Housekeeper, the supervisor QA Team Supervisor, Active) is
 * saved — the API has the two people; the row's Edit adds QA Manager as a member — the API shows both members;
 * the row's Remove deletes it. The team is never put on a task here (no notification). Rights: admin and manager.
 * Creates: taskTeam ×1 (removed). Needs: 003, 100 (the people).
 */
const SPEC = '331';
const ENTITY = 'taskTeam';
const LAST = `Team ${RUN_TAG}`;
const EMAIL = `qa.team.${RUN_TAG.replace(/[^\w]/g, '')}@hostify-qa.test`;
const ids = (v: any): string[] => (Array.isArray(v) ? v : []).map(x => String(x?.id ?? x));

test.describe('331 tasks › teams', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA'));

    test('a team goes through its form: refused empty, created with its people, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const people = await adminApi.search<any>('user', {size: 50});
        const idOf = (n: string) => people.find(p => p.name === n)?.id;
        for (const n of ['QA Housekeeper', 'QA Team Supervisor', 'QA Manager']) expect(idOf(n), `${n} is a person of the account (100)`).toBeTruthy();
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['operations', 'taskTeams'], url: /\/app\/operations\/taskTeams/,
            path: '/operations/taskTeams', createTitle: 'Create task team', editTitle: /task team|QA/i,
            required: ['firstName', 'lastName', 'email', 'members'], name: LAST, nameField: 'lastName',
            fill: async form => {
                await form.fill('firstName', 'QA');
                await form.fill('lastName', LAST);
                await form.fill('email', 'qa-team');
                await form.save();
                await expect(form.root.locator('.ant-form-item').filter({has: page.locator('[data-test="email"]')}).locator('.ant-form-item-explain-error'), 'a wrong e-mail is refused').toBeVisible({timeout: 10_000});
                await form.fill('email', EMAIL);
                await form.pickFirst('members', /QA Housekeeper/, 'QA Housekeeper');
                await form.pickFirst('supervisors', /QA Team Supervisor/, 'QA Team Supervisor');
                await form.setSwitch('active', true);
            },
            saved: r => {
                expect(r.lastName, 'Last name').toBe(LAST);
                expect(r.email, 'Email').toBe(EMAIL);
                expect(ids(r.members), 'Members').toEqual([idOf('QA Housekeeper')]);
                expect(ids(r.supervisors), 'Supervisors').toEqual([idOf('QA Team Supervisor')]);
                expect(r.active, 'Active').toBe(true);
            },
            edit: async form => { await form.pickFirst('members', /QA Manager/, 'QA Manager'); },
            edited: r => expect(ids(r.members).sort(), 'Members after the edit').toEqual([idOf('QA Housekeeper'), idOf('QA Manager')].sort())
        });
    });

    test('rights: the administrator and the manager have the page; the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, has] of [['admin', true], ['manager', true], ['housekeeper', false]] as const) {
            await test.step(`${who}: ${has ? 'has' : 'has not'} the page`, async () => {
                await signOut(page);
                await signInAs(who);
                const seen = await pageForRole(page, '/operations/taskTeams', ENTITY);
                expect.soft(seen.opens, `${who}: the page opens`).toBe(has);
            });
        }
    });
});
