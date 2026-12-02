import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {pageForRole, signOut} from '../helpers/roles';
import {rememberCreated} from '../helpers/state';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 409 — Other features › Reporting › KPI definitions: our own KPI through the form; the system ones untouched.
 * @qa-description: Reporting › KPI definitions — „QA KPI“ през формата: отказ на празна, запис и четене през API, редакция, изтриване; системните KPI не се пипат; правата
 * @qa-level: regression
 *
 * Proves, for the administrator: the page opens, is presentable; the create form refuses an empty save (KPI key, Group,
 * Unit); „QA KPI <run mark>“ (its key, a group, a unit, a definition in English, NOT a system KPI, no formula) is saved — the
 * API gives back the same; it is renamed through Edit; it is removed through its row and is gone; the system KPIs (35 on
 * 1.0.47) are as many as before. Rights: the manager opens the page, the booking agent does not.
 * Creates: kpiDefinition ×1 (removed). Needs: 003, 100.
 */
const SPEC = '409';
const NAME = `QA KPI ${RUN_TAG}`;
const KEY = `qaKpi${RUN_TAG.replace(/\D/g, '')}`;

test.describe('409 reporting › KPI definitions', () => {
    test.setTimeout(600_000);

    test('our KPI through the form: refused empty, saved, read back, renamed, removed; the system KPIs untouched', async ({page, signInAs, adminApi}, testInfo) => {
        const system = (await adminApi.search<any>('kpiDefinition', {size: 200})).filter(k => k.system);
        await signInAs('admin');
        const grid = new GridPage(page, 'kpiDefinition');
        await grid.goto('/ourFeatures/ourReporting/kpiDefinitions');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'kpiDefinitions'));
        await checkCreateForm(grid, testInfo, /KPI definition/i, {expectRequired: ['key', 'group', 'unit']});
        let id = '';
        try {
            await test.step('„QA KPI“ is saved and read back', async () => {
                const form = await grid.openCreate(/KPI definition/i);
                await form.fill('name_en', NAME);
                await form.fill('key', KEY);
                const group = await form.pickFirst('group');
                const unit = await form.pickFirst('unit');
                await expect(form.control('system'), 'not a system KPI').toHaveAttribute('aria-checked', 'false');
                await form.openTabByText(/Definition \(en\)/);
                await form.fill('definition_en', 'QA — a KPI of the test suite, removed at the end of its spec');
                testInfo.annotations.push({type: 'KPI', description: `${KEY}: група „${group}“, единица „${unit}“`});
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('kpiDefinition', {size: 200})).find(k => k.key === KEY);
                expect(hit?.id, 'our KPI is in the API').toBeTruthy();
                id = String(hit.id);
                rememberCreated('kpiDefinition', {id, name: NAME}, SPEC);
                const r: any = await adminApi.read('kpiDefinition', id);
                expect(r.name_en, 'the name').toBe(NAME);
                expect(r.key, 'the key').toBe(KEY);
                expect(!!r.system, 'not a system KPI').toBe(false);
                expect(String(r.definition_en || ''), 'the definition').toContain('QA');
            });
            await test.step('renamed through Edit', async () => {
                await grid.goto('/ourFeatures/ourReporting/kpiDefinitions');
                await grid.waitLoaded();
                await grid.search(NAME);
                await grid.rowAction(grid.row(NAME), /^\s*Edit\s*$/);
                const edit = new FormDrawer(page, /KPI definition|QA KPI/i);
                await edit.waitOpen();
                await edit.fill('name_en', `${NAME} edited`);
                await edit.saveAndClose();
                expect((await adminApi.read<any>('kpiDefinition', id))?.name_en, 'the new name').toBe(`${NAME} edited`);
            });
            await test.step('removed through its row', async () => {
                await grid.goto('/ourFeatures/ourReporting/kpiDefinitions');
                await grid.waitLoaded();
                await grid.search(`${NAME} edited`);
                await grid.removeRow(grid.row(`${NAME} edited`));
                await expect.poll(async () => !!(await adminApi.read('kpiDefinition', id)), {message: 'our KPI is gone', timeout: 30_000}).toBe(false);
                id = '';
            });
        } finally {
            // a KPI the steps above did not remove: removed here; a refusal is a STOP
            if (id && await adminApi.read('kpiDefinition', id)) {
                const gone = await adminApi.remove('kpiDefinition', id);
                if (!gone.ok) throw new Error(`STOP — kpiDefinition "${NAME}" (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
        }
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
