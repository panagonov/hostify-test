import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 336 — Automations: everything but Automated tasks is LOOKED AT only.
 * @qa-description: Automations — само гледане: плочките на Overview по състоянието им (без нито един клик), Automated messages / payments / pricing / invoicing, Mass messages, Automation log — страниците; формите (без тези на Automated и Mass messages — четат WhatsApp) се отварят и се затварят с Cancel; активно правило е находка; нищо не се записва
 * @qa-level: full
 *
 * Proves: Automations › Overview shows a tile per automation app, each „Installed“ / „Not installed“ as the server says
 * (`POST /automationApp/state`, a read) — read by its attributes, NEVER clicked (a tile may install an app, like the
 * channels'); every page of the other automations opens and is presentable; its create form opens and is closed with
 * Cancel; the state of every rule of the account is written into the report and an ACTIVE message / payment / invoice
 * rule is a finding (never touched); NOT ONE write leaves the browser. Creates: nothing. Needs: 003.
 */
const OUTSIDE_READS = /^POST \/autoMessageRule\/whatsappTemplates$/;
const PAGES: [path: string, entity: string, create: string | null][] = [
    // the form is NOT opened: on open it reads WhatsApp's templates (an outside service) — 1.0.43, 2026-11-30
    ['/automations/autoMessageRules', 'autoMessageRule', null],
    ['/automations/autoPaymentRules', 'autoPaymentRule', 'Create auto payment rule'],
    ['/automations/autoPricingRules', 'autoPricingRule', 'Create auto pricing rule'],
    ['/automations/autoInvoiceRules', 'autoInvoiceRule', 'Create auto invoice rule'],
    // the same for Mass messages (the QA person, 2026-12-01: without the forms of Automated and Mass messages)
    ['/automations/massMessages', 'massMessage', null],
    ['/automations/automationRuns', 'automationRun', null]
];

test.describe('336 automations (look)', () => {
    test.setTimeout(600_000);

    test('Overview by its tiles\' state, every other automation page and form; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const state: any[] = (await adminApi.post<any>('/automationApp/state', {})).data?.apps || [];
        testInfo.annotations.push({type: 'приложения за автоматизации', description: state.map(a => `${a.appKey}: ${a.installed ? 'Installed' : 'Not installed'}`).join('; ')});
        await signInAs('admin');
        const base = new BasePage(page);
        await test.step('Overview: a tile per app, its state as the server says — never clicked', async () => {
            await base.goto('/automations/automationsHub');
            expectPresentable(await probePage(page, testInfo, 'automationsHub'));
            for (const app of state) {
                const tile = page.locator(`[data-test="automations-hub-${app.appKey}"]`);
                await expect.soft(tile, `the tile of ${app.name}`).toBeVisible({timeout: 20_000});
                await expect.soft(tile, `${app.name}: ${app.installed ? 'Installed' : 'Not installed'}`).toContainText(app.installed ? /^\s*Installed/ : /Not installed/);
            }
        });
        for (const [path, entity, create] of PAGES) {
            await test.step(`${path}: opens, is presentable${create ? ', its form is closed with Cancel' : ''}`, async () => {
                const rules = await adminApi.search<any>(entity, {size: 100});
                const active = rules.filter(r => r.active === true || r.enabled === true || r.status === 'scheduled');
                testInfo.annotations.push({type: entity, description: `${rules.length} записа, активни: ${active.map(r => r.name || r.id).join(', ') || 'няма'}`});
                if (['autoMessageRule', 'autoPaymentRule', 'autoInvoiceRule'].includes(entity))
                    expect.soft(active.map(r => r.name || r.id), `${entity}: no rule of the account is active (an active one is a finding, never touched)`).toEqual([]);
                const grid = new GridPage(page, entity);
                await grid.goto(path);
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, entity));
                if (create && await grid.createButton.isVisible()) {
                    const before = refused.length;
                    const form = await grid.openCreate(create);
                    await page.waitForTimeout(1_500);
                    // a read the form makes of an OUTSIDE service when it opens (1.0.43: Automated messages asks
                    // POST /autoMessageRule/whatsappTemplates — WhatsApp) stays refused: recorded, not a write of ours
                    const got = refused.splice(before);
                    const outside = got.filter(r => OUTSIDE_READS.test(r));
                    for (const r of outside) testInfo.annotations.push({type: 'спряно при отваряне на формата', description: `${entity}: ${r} (четене от външна услуга — не е изпратено)`});
                    refused.push(...got.filter(r => !OUTSIDE_READS.test(r)));
                    // the form whose outside read was refused shows „Failed to fetch“ by our doing — not probed
                    if (!outside.length) expectPresentable(await probePage(page, testInfo, `${entity}-form`));
                    await form.cancel();
                }
            });
        }
        expect(refused, 'nothing was written while the automations were looked at').toEqual([]);
    });
});
