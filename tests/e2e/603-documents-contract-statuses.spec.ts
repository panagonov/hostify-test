import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 603 — Other features › Documents › Contract statuses (group 9, the QA person 2026-12-08): the five stages of a contract,
 * LOOKED AT — nothing is opened for a change and nothing is saved.
 * @qa-description: Documents › Contract statuses — петте статуса (Draft … Terminated) и стойностите им, редът предлага само Audit log (общи за всички акаунти, акаунтът не ги променя), нищо не се записва (сверено с API)
 * @qa-level: regression
 *
 * Proves: the grid lists exactly Draft, Pending signature, Active, Expired, Terminated (the look of 2026-12-08, 1.0.63), every
 * one Active, none Required, the same as the API (`contractStatus`); there is no Create and a row offers Audit log only. The
 * statuses carry no account (`tid`): the platform's shared records (fixed ids draft … terminated). Until 1.0.122 a row offered
 * Edit too, and a save took the stage away from every other account — answered and fixed 2026-12-29 (hydra-documents 1.73.0,
 * feedback/2026-12-08-1-0-63-contract-statuses-shared-but-editable.md): the records say `denyUpdate` and `denyRemove`, the API
 * refuses the change. NOTHING is edited here (the QA person, 2026-12-08) — the refusal itself is not tried.
 * NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const PATH = '/ourFeatures/documentManagement/contractStatuses';
/** The platform's shared stages: no `tid` (read 2026-12-08). */
const STAGES = ['Draft', 'Pending signature', 'Active', 'Expired', 'Terminated'];
const nameOf = (r: any): string => String(r?.name_en ?? r?.name?.en ?? r?.name ?? '');

test.describe('603 documents › contract statuses', () => {
    test.setTimeout(300_000);

    test('the five stages are the platform\'s: a row offers neither Edit nor Remove', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const before = await adminApi.search<any>('contractStatus', {size: 50});
        await test.step('the API: exactly the five stages, all active, none required, none the account\'s to change', async () => {
            expect(before.map(nameOf).sort(), 'the stages of a contract (API)').toEqual([...STAGES].sort());
            expect(before.filter(r => !r.active).map(nameOf), 'every stage is active').toEqual([]);
            expect(before.filter(r => r.required).map(nameOf), 'no stage is required').toEqual([]);
            expect(before.filter(r => !r.denyUpdate || !r.denyRemove).map(nameOf), 'every stage says it is not changed or removed by an account').toEqual([]);
        });
        await signInAs('admin');
        const grid = new GridPage(page, 'contractStatus');
        await test.step('the grid shows the same five, Yes / No as the API; no Create', async () => {
            await grid.goto(PATH);
            await grid.waitLoaded();
            await grid.clearFilters();
            expectPresentable(await probePage(page, testInfo, 'contract-statuses'));
            expect((await grid.cellTexts('name')).sort(), 'the stages in the grid').toEqual([...STAGES].sort());
            expect([...new Set(await grid.cellTexts('active'))], 'Active: Yes for all').toEqual(['Yes']);
            expect([...new Set(await grid.cellTexts('required'))], 'Required: No for all').toEqual(['No']);
            await expect(grid.createButton, 'no Create on Contract statuses').toHaveCount(0);
        });
        await test.step('a row offers Audit log only: no Edit and no Remove', async () => {
            const items = await grid.rowMenuItems(grid.row('Draft'));
            expect(items.sort(), 'the row menu of „Draft“').toEqual(['Audit log']);
        });
        await test.step('nothing changed: the API gives the same five records', async () => {
            const after = await adminApi.search<any>('contractStatus', {size: 50});
            const shape = (rows: any[]) => rows.map(r => `${r.id}|${nameOf(r)}|${!!r.active}|${!!r.required}`).sort();
            expect(shape(after), 'the stages are as before').toEqual(shape(before));
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
