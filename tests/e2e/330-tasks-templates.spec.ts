import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {pageForRole, signOut} from '../helpers/roles';
import {money} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 330 — Tasks › Templates: one task template through its form, from create to remove; who has the page.
 * @qa-description: Tasks › Templates — шаблон за задача през формата: отказ на празна (име, тип, приоритет), запис (90 мин, 25 €), четене през API, редакция, изтриване; кои роли имат страницата
 * @qa-level: full
 *
 * Proves: an empty form is refused (Name, Type, Priority); „QA Template <run mark>“ (cleaning, high, 90 min, 25 €,
 * Active) is saved and the API gives back the same; the row's Edit sets 120 min and Active OFF — the API shows it; the
 * row's Remove deletes it. The 6 templates of the account are never touched. Rights: the administrator and the manager
 * have the page (the create button by its state, never pressed); the housekeeper and the booking agent do not.
 * Creates: taskTemplate ×1 (removed). Needs: 003, 100 (the people).
 */
const SPEC = '330';
const ENTITY = 'taskTemplate';
const NAME = `QA Template ${RUN_TAG}`;
const minutes = (r: any): number => Number(r.defaultDurationMinutes ?? r.defaultDuration ?? r.durationMinutes ?? r.duration ?? NaN);

test.describe('330 tasks › templates', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Template'));

    test('a template goes through its form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['operations', 'taskTemplates'], url: /\/app\/operations\/taskTemplates/,
            path: '/operations/taskTemplates', createTitle: 'Create task template', editTitle: /task template|QA Template/i,
            required: ['name', 'type', 'priority'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickFirst('type', /^\s*Cleaning\s*$/i);
                await form.pickFirst('priority', /^\s*High\s*$/i);
                await form.fillByLabel('Default duration (min)', '90');
                await form.fillByLabel('Default cost', '25');
                await form.setSwitch('active', true);
                await form.fill('description', 'QA');
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.type, 'Type').toBe('cleaning');
                expect(r.priority, 'Priority').toBe('high');
                expect.soft(minutes(r), `Default duration (min) — ${JSON.stringify(r).slice(0, 300)}`).toBe(90);
                expect.soft(money(Array.isArray(r.defaultCost) ? r.defaultCost[0] : r.defaultCost), 'Default cost').toBe(25);
                expect(r.active, 'Active').toBe(true);
            },
            edit: async form => {
                await form.fillByLabel('Default duration (min)', '120');
                await form.setSwitch('active', false);
            },
            edited: r => {
                expect.soft(minutes(r), 'Default duration (min) after the edit').toBe(120);
                expect(r.active, 'Active OFF after the edit').toBe(false);
            }
        });
        const left = (await adminApi.search<any>(ENTITY, {size: 50})).filter(t => !String(t.name).startsWith('QA '));
        expect(left.length, 'the account\'s own templates are still there').toBeGreaterThanOrEqual(6);
    });

    test('rights: the administrator and the manager have the page; the housekeeper and the booking agent do not', async ({page, signInAs}) => {
        for (const [who, has] of [['admin', true], ['manager', true], ['housekeeper', false], ['bookingAgent', false]] as const) {
            await test.step(`${who}: ${has ? 'has' : 'has not'} the page`, async () => {
                await signOut(page);
                await signInAs(who);
                const seen = await pageForRole(page, '/operations/taskTemplates', ENTITY);
                expect.soft(seen.opens, `${who}: the page opens`).toBe(has);
                if (has) expect.soft(seen.canCreate, `${who}: the create button is there and enabled (not pressed)`).toBe(true);
            });
        }
    });
});
