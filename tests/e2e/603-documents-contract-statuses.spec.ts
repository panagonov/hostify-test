import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 603 — Other features › Documents › Contract statuses (group 9, the QA person 2026-12-08): the five stages of a contract,
 * LOOKED AT; the Edit form opened, its validation tried, closed with Cancel — nothing is saved.
 * @qa-description: Documents › Contract statuses — петте статуса (Draft … Terminated) и стойностите им, редът предлага само Audit log и Edit, формата Edit: празно име се отказва, Cancel — нищо не се записва (сверено с API)
 * @qa-level: regression
 *
 * Proves: the grid lists exactly Draft, Pending signature, Active, Expired, Terminated (the look of 2026-12-08, 1.0.63), every
 * one Active, none Required, the same as the API (`contractStatus`); there is no Create and a row offers Audit log and Edit
 * only (no Remove — the stages are the account's own set); the Edit form of „Draft“ has Name (en / es / fr / pt) and Active,
 * an emptied Name (en) is refused, Cancel leaves the record as the API had it. The statuses carry no account (`tid`): the
 * platform's shared records (fixed ids draft … terminated) — so NOTHING is edited (the QA person, 2026-12-08), and why a
 * shared record has an Edit form is asked (feedback/2026-12-08-1-0-63-contract-statuses-shared-but-editable.md).
 * NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const PATH = '/ourFeatures/documentManagement/contractStatuses';
/** The platform's shared stages: no `tid` (read 2026-12-08). */
const STAGES = ['Draft', 'Pending signature', 'Active', 'Expired', 'Terminated'];
const nameOf = (r: any): string => String(r?.name_en ?? r?.name?.en ?? r?.name ?? '');

test.describe('603 documents › contract statuses', () => {
    test.setTimeout(300_000);

    test('the five stages, what a row offers, the Edit form refuses an empty name and Cancel saves nothing', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const before = await adminApi.search<any>('contractStatus', {size: 50});
        await test.step('the API: exactly the five stages, all active, none required', async () => {
            expect(before.map(nameOf).sort(), 'the stages of a contract (API)').toEqual([...STAGES].sort());
            expect(before.filter(r => !r.active).map(nameOf), 'every stage is active').toEqual([]);
            expect(before.filter(r => r.required).map(nameOf), 'no stage is required').toEqual([]);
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
        await test.step('the Edit form of „Draft“: its fields, an empty Name (en) refused, Cancel', async () => {
            await grid.rowAction(grid.row('Draft'), /^\s*Edit\s*$/);
            const form = new FormDrawer(page, /Edit contract status/);
            await form.waitOpen();
            expectPresentable(await probePage(page, testInfo, 'contract-status-edit'));
            for (const f of ['name_en', 'active']) await expect(form.control(f), `the field ${f}`).toBeVisible();
            for (const t of ['name-en', 'name-es', 'name-fr', 'name-pt']) await expect(form.tab(t), `the tab ${t}`).toBeVisible();
            expect(await form.switchState('active'), 'Draft is active on the form').toBe('on');
            await form.fill('name_en', '');
            await form.save();
            await expect(form.root.locator('.ant-form-item-explain-error').first(), 'an empty Name (en) is refused').toBeVisible({timeout: 15_000});
            await form.cancel();
        });
        // read after the form: the menu opened twice in a row did not show its items the second time (trial of 2026-12-08)
        await grid.goto(PATH);
        await grid.waitLoaded();
        await test.step('a row offers Audit log and Edit only (no Remove)', async () => {
            const items = await grid.rowMenuItems(grid.row('Draft'));
            expect(items.sort(), 'the row menu of „Draft“').toEqual(['Audit log', 'Edit']);
        });
        await test.step('nothing changed: the API gives the same five records', async () => {
            const after = await adminApi.search<any>('contractStatus', {size: 50});
            const shape = (rows: any[]) => rows.map(r => `${r.id}|${nameOf(r)}|${!!r.active}|${!!r.required}`).sort();
            expect(shape(after), 'the stages after Cancel are as before').toEqual(shape(before));
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
