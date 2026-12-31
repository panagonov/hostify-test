import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {GridPage} from '../helpers/page-objects/GridPage';
import {qaName} from '../fixtures/test-data';

/**
 * 200 — Settings › VATs: one VAT rate through its form, from create to remove; impossible rates refused.
 * @qa-description: Settings › VATs — ДДС ставка през формата: отказ на празна и на невъзможна ставка, запис, четене през API, редакция, изтриване
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name, Rate (%), Rate type, Status required); a rate of −5 % and one of 150 % are
 * refused, by the form or by the server (accepted = a finding); „QA VAT 9“ (9 %, Bulgaria, Active, VAT not included in the price) is saved — the API
 * gives back the same; the row's Edit sets 10 % and the API shows it; the row's Remove deletes it.
 * Creates: vatRate ×1 (removed at the end). Needs: 003 green.
 */
const SPEC = '200';
const ENTITY = 'vatRate';
const NAME = qaName('VAT 9');

test.describe('200 settings › vat rates', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA VAT'));

    test('an impossible rate is refused by the form', async ({page, signInAs, adminApi, qaConsole}) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/vatRates');
        await grid.waitLoaded();
        for (const rate of ['-5', '150']) {
            // the server's refusal is the check itself (1.0.35: 400, -496 „The rate does not match its type“)
            const release = qaConsole.expectRefusal('POST', /\/api\/vatRate(\?|$)/, 400);
            const form = await grid.openCreate(/^Create vat rate$/i);
            await form.fill('name', `${NAME} wrong`);
            await form.fillByLabel('Rate (%)', rate);
            await form.pickFirst('rateType');
            await form.pickFirst('status');
            await form.save();
            // refused by the form or by the server (1.0.35: -496 „The rate does not match its type“)
            await expect(form.refusal, `a rate of ${rate} % is refused`).toBeVisible({timeout: 15_000});
            await form.dismissNotifications();
            await form.cancel();
            release();
        }
        expect((await adminApi.search<any>(ENTITY, {searchTerm: `${NAME} wrong`, size: 10})).filter(r => r.name === `${NAME} wrong`), 'no impossible rate was saved').toHaveLength(0);
    });

    // QA-541 (seen by the QA person 2026-11-27, its own check since 2026-12-05): after the server refused a Save, the form was
    // emptied — everything typed lost. A VAT rate is a setting of the account: one the server SAVES with −5 % is removed at once
    // through the API and said (a refused removal is a STOP).
    test('after the server refuses a Save, the form keeps what was typed', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/vatRates');
        await grid.waitLoaded();
        const name = `${NAME} kept`;
        const release = qaConsole.expectRefusal('POST', /\/api\/vatRate(\?|$)/, 400);
        try {
            const form = await grid.openCreate(/^Create vat rate$/i);
            await form.fill('name', name);
            await form.fillByLabel('Rate (%)', '-5');
            await form.pickFirst('rateType');
            await form.pickFirst('status');
            await form.save();
            const refused = await form.refusal.waitFor({state: 'visible', timeout: 15_000}).then(() => true, () => false);
            if (!refused) {
                const saved = (await adminApi.search<any>(ENTITY, {searchTerm: name, size: 10})).filter(r => r.name === name);
                for (const r of saved) {
                    const gone = await adminApi.remove(ENTITY, r.id);
                    if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — the VAT rate „${name}“ (${r.id}) saved with −5 % was not removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
                }
                testInfo.annotations.push({type: 'записан', description: `VAT „${name}“ с −5 % е записан от сървъра (${saved.map(r => r.id).join(', ') || 'не се намери'}) — изтрит веднага през API`});
                throw new Error(`a VAT rate of −5 % was saved by the server (removed at once through the API)`);
            }
            await form.dismissNotifications();
            expect.soft(await form.valueOf('name'), 'Name keeps what was typed').toBe(name);
            expect.soft(await form.valueByLabel('Rate (%)'), 'Rate (%) keeps what was typed').toMatch(/^-5([.,]0+)?$/);
            await form.cancel();
        } finally {
            release();
        }
    });

    test('a VAT rate goes through its form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'vatRates'], url: /\/app\/settings\/vatRates/,
            path: '/settings/vatRates', createTitle: /^Create vat rate$/i, editTitle: /vat rate|QA VAT 9/i,
            required: ['name', 'rateType', 'status'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.fillByLabel('Rate (%)', '9');
                await form.pickFirst('country', /Bulgaria/, 'Bulgaria');
                testInfo.annotations.push({type: 'Rate type', description: await form.pickFirst('rateType')});
                await form.pickFirst('status', /Active/i);
                await form.setSwitch('priceIncludesVat', false);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(Number(r.ratePercent ?? r.rate), 'Rate (%)').toBe(9);
                expect(Boolean(r.priceIncludesVat), 'VAT not included').toBe(false);
            },
            edit: async form => form.fillByLabel('Rate (%)', '10'),
            edited: r => expect(Number(r.ratePercent ?? r.rate), 'the edited Rate (%)').toBe(10)
        });
    });
});
