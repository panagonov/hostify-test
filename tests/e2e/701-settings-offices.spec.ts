import {test, expect} from '../helpers/fixtures';
import {tolerating} from '../helpers/tolerate';
import {formJourney, cleanBefore} from '../helpers/journey';
import {activeTenant} from '../helpers/env';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 701 — Other features › Settings › Offices (group 10, approved by the QA person 2026-12-08): one office of our own, from create to
 * remove. „Is head office“ is set on ours ONLY when the account has no head office; an existing one is never touched.
 * @qa-description: Settings › Offices — офис „QA Office …“: отказ на празна форма, полето за адрес се зарежда, запис, API (в нашия акаунт), редакция (главен офис само ако няма друг), изтриване
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name); the form loads every field — on 1.0.63 the address shows „Component not found —
 * Dynamic component loading failed“ (`hydraLocation/formField`: a candidate, medium — the QA person 2026-12-08), checked soft;
 * „QA Office <run>“ (Code QA-<run>, a fictional phone, e-mail `@hostify-qa.test`, Active) is saved and read back, a record of
 * OUR account (`tid`); the edit sets Is head office only when no other office is the head office (else leaves it off) and a
 * new code, read back; Remove deletes it; an office that stays is a STOP.
 * Creates: office ×1 (removed). Needs: 003.
 */
const SPEC = '701';
const ENTITY = 'office';
const NAME = qaName(`Office ${RUN_TAG}`);
const CODE = `QA-${RUN_TAG}`;
const MAIL = `qa.office.${RUN_TAG}@hostify-qa.test`.toLowerCase();

test.describe('701 settings › offices', () => {
    test.setTimeout(600_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Office'));

    test('an office of our own: the form loads, saved in our account, head office only when there is none, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const heads = (await adminApi.search<any>(ENTITY, {size: 100})).filter(o => o.isHeadOffice && !String(o.name || '').startsWith('QA Office'));
        const mayBeHead = heads.length === 0;
        testInfo.annotations.push({type: 'главен офис', description: mayBeHead ? 'акаунтът няма главен офис — нашият става главен' : `има главен офис (${heads.map(h => h.name).join(', ')}) — не се пипа`});
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['ourFeatures', 'ourSettings', 'offices'], url: /\/ourFeatures\/ourSettings\/offices/,
            path: '/ourFeatures/ourSettings/offices', createTitle: 'Create office', editTitle: /office|QA Office/i,
            required: ['name'], name: NAME,
            fill: async form => {
                // the address field: loaded, not „Component not found“ (soft — the record is still tested); a run with
                // --tolerate QA-674 records it instead (the QA person, 2026-12-09) — the symptom IS that bug
                const broken = form.root.getByText(/Component not found|Dynamic component loading failed/);
                if (tolerating('QA-674')) testInfo.annotations.push({type: 'толерирано', description: `QA-674: полето за адрес — ${await broken.count() ? '„Component not found“ (видяно)' : 'зареди се (симптомът не се видя)'}`});
                else await expect.soft(broken, 'the form loads every field (the address: hydraLocation)').toHaveCount(0);
                await form.fill('name', NAME);
                await form.fill('code', CODE);
                await form.fill('phone', '+359 2 000 0001');
                await form.fill('email', MAIL);
                await form.setSwitch('isHeadOffice', false);
                await form.setSwitch('active', true);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.code, 'Code').toBe(CODE);
                expect(r.email, 'E-mail').toBe(MAIL);
                expect(!!r.isHeadOffice, 'not the head office yet').toBe(false);
                expect(!!r.active, 'Active').toBe(true);
                expect(JSON.stringify(r.tid ?? ''), 'an office of OUR account').toContain(String(activeTenant().id));
            },
            edit: async form => {
                await form.fill('code', `${CODE}-E`);
                await form.setSwitch('isHeadOffice', mayBeHead);
            },
            edited: r => {
                expect(r.code, 'the new code').toBe(`${CODE}-E`);
                expect(!!r.isHeadOffice, mayBeHead ? 'the head office (the account had none)' : 'not the head office (the account has one)').toBe(mayBeHead);
            }
        });
        const after = (await adminApi.search<any>(ENTITY, {size: 100})).filter(o => o.isHeadOffice && !String(o.name || '').startsWith('QA Office'));
        expect(after.map(o => o.id), 'the account’s own head office is as it was').toEqual(heads.map(o => o.id));
    });
});
