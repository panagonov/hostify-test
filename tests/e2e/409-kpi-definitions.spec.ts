import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageForRole, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';

/**
 * 409 — Other features › Reporting › KPI definitions: the platform's list, looked at by the account's administrator.
 * @qa-description: Reporting › KPI definitions — администраторът само гледа: няма Create (1.0.73), колоната „Allocation-based“ (1.0.71), системните KPI са там и не се пипат; правата
 * @qa-level: regression
 *
 * Until 1.0.72 the administrator made „QA KPI <run mark>“ through the form (refused empty, saved, renamed, removed). 1.0.73:
 * „Reporting › Nightly facts and 28 other lists of computed or system records (among them the KPI definitions …): an account
 * administrator no longer sees Create where only the platform super admin may create“ — so (the QA person, 2026-12-11: the new
 * things of 1.0.64–1.0.76) the spec only LOOKS: the page opens, is presentable; there is NO Create; the Yes / No column is
 * headed „Allocation-based“ (1.0.71); the system KPIs are there and as many after the look as before; nothing is written.
 * Rights: the manager opens the page, the booking agent does not.
 * Creates: nothing. Needs: 003, 100.
 */

test.describe('409 reporting › KPI definitions', () => {
    test.setTimeout(300_000);

    test('the administrator looks: no Create (1.0.73), the column „Allocation-based“ (1.0.71), the system KPIs untouched; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const system = (await adminApi.search<any>('kpiDefinition', {size: 200})).filter(k => k.system);
        testInfo.annotations.push({type: 'системни KPI', description: String(system.length)});
        expect(system.length, 'the system KPIs are there').toBeGreaterThan(0);
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'kpiDefinition');
        await grid.goto('/ourFeatures/ourReporting/kpiDefinitions');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'kpiDefinitions'));
        await expect(grid.createButton, 'no Create for the account\'s administrator (1.0.73: the platform super admin\'s)').toBeHidden();
        const labels = (await grid.columns()).map(c => c.label || c.key);
        expect.soft(labels, 'the Yes / No column is headed „Allocation-based“ (1.0.71)').toContain('Allocation-based');
        expect(refused, 'nothing was written').toEqual([]);
        const after = (await adminApi.search<any>('kpiDefinition', {size: 200})).filter(k => k.system);
        expect(after.map(k => k.key).sort(), 'the system KPIs are as before').toEqual(system.map(k => k.key).sort());
    });

    test('rights: the manager opens KPI definitions, the booking agent does not', async ({page, signInAs}) => {
        for (const [who, opens] of [['manager', true], ['bookingAgent', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft((await pageForRole(page, '/ourFeatures/ourReporting/kpiDefinitions', 'kpiDefinition')).opens, `${who}: ${opens ? 'opens' : 'is refused'}`).toBe(opens);
            });
        }
    });
});
