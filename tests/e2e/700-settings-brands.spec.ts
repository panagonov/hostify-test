import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {activeTenant} from '../helpers/env';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 700 — Other features › Settings › Brands (group 10, approved by the QA person 2026-12-08): one brand of our own, from create to
 * remove; the account's default brand („QA Automation“) is never touched.
 * @qa-description: Settings › Brands — марка „QA Brand …“ (никога по подразбиране, подател @hostify-qa.test): отказ на празна форма, запис, API (в нашия акаунт), редакция, изтриване; марката по подразбиране остава
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name); „QA Brand <run>“ — Is default OFF, Active ON, Sender name „QA Sender“, Sender e-mail
 * and Support e-mail `@hostify-qa.test` (the sender of the e-mails to guests: never a real address, never the default brand)
 * — is saved and read back through the API, a record of OUR account (`tid`); the default brand stays the only default; the
 * edit gives a website and a support phone (fictional), read back; Remove deletes it; a brand that stays is a STOP.
 * No logo is uploaded. Creates: brand ×1 (removed). Needs: 003.
 */
const SPEC = '700';
const ENTITY = 'brand';
const NAME = qaName(`Brand ${RUN_TAG}`);
const MAIL = `qa.brand.${RUN_TAG}@hostify-qa.test`.toLowerCase();

test.describe('700 settings › brands', () => {
    test.setTimeout(600_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Brand'));

    test('a brand of our own: saved in our account, never the default, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const defaults = async () => (await adminApi.search<any>(ENTITY, {size: 50})).filter(b => b.isDefault).map(b => b.name);
        const before = await defaults();
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['ourFeatures', 'ourSettings', 'brands'], url: /\/ourFeatures\/ourSettings\/brands/,
            path: '/ourFeatures/ourSettings/brands', createTitle: 'Create brand', editTitle: /brand|QA Brand/i,
            required: ['name'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.setSwitch('isDefault', false);
                await form.setSwitch('active', true);
                await form.fill('senderName', 'QA Sender');
                await form.fill('senderEmail', MAIL);
                await form.fill('supportEmail', MAIL);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(!!r.isDefault, 'NEVER the default brand').toBe(false);
                expect(!!r.active, 'Active').toBe(true);
                expect(r.senderName, 'Sender name').toBe('QA Sender');
                expect(r.senderEmail, 'Sender e-mail').toBe(MAIL);
                expect(r.supportEmail, 'Support e-mail').toBe(MAIL);
                expect(JSON.stringify(r.tid ?? ''), 'a brand of OUR account').toContain(String(activeTenant().id));
            },
            created: async () => {
                expect(await defaults(), 'the default brand is still the only default').toEqual(before);
            },
            edit: async form => {
                await form.fill('websiteUrl', 'https://brand.hostify-qa.test');
                await form.fill('supportPhone', '+359 2 000 0000');
            },
            edited: r => {
                expect(r.websiteUrl, 'Website url').toBe('https://brand.hostify-qa.test');
                expect(r.supportPhone, 'Support phone').toBe('+359 2 000 0000');
                expect(!!r.isDefault, 'still not the default').toBe(false);
            }
        });
        expect(await defaults(), 'after the remove: the default brand unchanged').toEqual(before);
    });
});
