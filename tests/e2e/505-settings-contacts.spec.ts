import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {GridPage} from '../helpers/page-objects/GridPage';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 505 — Settings › Contacts (group 7, the QA person 2026-12-01): one contact through its form, from create to remove.
 * @qa-description: Settings › Contacts — контакт през формата: отказ на празна, грешен имейл, тихи часове, запис, четене през API, изглед Agents, редакция, изтриване
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name, Contact role, Preferred contact method); a wrong e-mail is refused; „QA Contact
 * Agent <run>“ (Agent, e-mail `@hostify-qa.test`, a fictional phone, E-mail preferred, quiet hours 22:00–07:00) is saved
 * and read back; it is in the view Agents; the edit makes it a Key holder (it leaves Agents) with a title; quiet hours
 * whose end is not a time are refused; the row's Remove deletes it.
 * Creates: contact ×1 (removed). Needs: 003. Nothing is ever sent to a contact here.
 */
const SPEC = '505';
const ENTITY = 'contact';
const NAME = qaName(`Contact Agent ${RUN_TAG}`);
const MAIL = `qa.contact.${RUN_TAG.replace('-', '')}@hostify-qa.test`;

test.describe('505 settings › contacts', () => {
    test.setTimeout(400_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Contact'));

    test('a contact goes through its form: refused empty and with a wrong e-mail, created, in Agents, edited, removed', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'contacts'], url: /\/app\/settings\/contacts/,
            path: '/settings/contacts', createTitle: 'Create contact', editTitle: /contact|QA Contact/i,
            required: ['name', 'contactRole', 'preferredContactMethod'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickSelect('contactRole', 'Agent');
                await form.pickSelect('preferredContactMethod', 'E-mail');
                await form.fill('email', 'not-an-e-mail');
                await form.save();
                await expect(form.errorOf('Email'), 'a wrong e-mail is refused').toBeVisible({timeout: 15_000});
                await form.fill('email', MAIL);
                await form.fill('phone', '+359000000071');
                await form.setSwitch('quietHoursEnabled', true);
                await form.fill('quietHoursFrom', '22:00');
                await form.fill('quietHoursTo', '07:00');
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.contactRole, 'Contact role').toBe('agent');
                expect(r.email, 'E-mail').toBe(MAIL);
                expect(r.preferredContactMethod, 'Preferred contact method').toMatch(/e-?mail/i);
                expect(r.quietHoursEnabled, 'Quiet hours').toBe(true);
                expect([r.quietHoursFrom, r.quietHoursTo], 'Quiet hours from / to').toEqual(['22:00', '07:00']);
            },
            created: async () => {
                const grid = new GridPage(page, ENTITY);
                await grid.openView(/^Agents$/);
                await grid.waitLoaded();
                await grid.search(NAME);
                await expect(grid.row(NAME), 'the agent is in the view Agents').toBeVisible({timeout: 20_000});
            },
            checkEdit: async form => {
                // the server's refusal is the check itself (`PUT /contact` 400) — recorded „очакван отказ“, never blocking
                const release = qaConsole.expectRefusal('PUT', /\/api\/contact(\?|$)/, 400);
                await form.fill('quietHoursTo', 'later');
                await form.save();
                // 1.0.48: the server refuses it — „Bad Request -314 Quiet hours need a start and an end time (HH:MM) that differ.“
                await expect(form.refusal, 'quiet hours that are not a time are refused').toContainText(/Quiet hours need a start and an end time/i, {timeout: 15_000});
                await form.dismissNotifications();
                // the same start and end (the approved „from after to“: the app allows overnight hours, 22:00–07:00; equal ones are its rule)
                await form.fill('quietHoursTo', '22:00');
                await form.save();
                await expect(form.refusal, 'quiet hours that start and end at the same time are refused').toContainText(/differ/i, {timeout: 15_000});
                await form.dismissNotifications();
                release();
                await form.fill('quietHoursTo', '07:00');
            },
            edit: async form => {
                await form.pickSelect('contactRole', 'Key holder');
                await form.fill('title', 'QA key holder');
            },
            edited: r => {
                expect(r.contactRole, 'the edited Contact role').toMatch(/key.?holder/i);
                expect(r.title, 'the edited Title').toBe('QA key holder');
            },
            linked: async () => {
                const grid = new GridPage(page, ENTITY);
                await grid.goto('/settings/contacts');
                await grid.waitLoaded();
                await grid.openView(/^Agents$/);
                await grid.waitLoaded();
                await expect(grid.row(NAME), 'a key holder is not in Agents').toBeHidden({timeout: 20_000});
            }
        });
    });
});
