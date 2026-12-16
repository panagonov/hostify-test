import * as fs from 'fs';
import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridColumns} from '../helpers/checks';
import {Seed, reportLeftovers} from '../helpers/seed';
import {xlsxStrings} from '../helpers/reporting';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 218 — Listings › Listings: the list itself (the QA person, 2026-12-16: group „Listings and Calendar“ raised to full).
 * @qa-description: Listings › списъкът — три наши обяви (активна, неактивна, архивирана): всеки изглед показва точно своите, колоните се подреждат и филтрират, Export XLSX съдържа нашите, отметка — менюто без „Select all“; правата
 * @qa-level: regression
 *
 * Proves, with three listings of ours (API — the wizard's own call; 211 tests the wizard): „… Active“ (activated), „… Inactive“
 * and „… Archived“ (inactive → archived, the order the application allows), all named `QA G1 List … <run>`:
 * - every view of the grid shows exactly ours of its kind — Default and Inactive listings: no archived one (1.0.71); Active
 *   listings: only the active one; Archived: only the archived one; All listings: the three (what each other view shows of ours
 *   — Listed, Unlisted, Child listings — is recorded);
 * - each view's total (no search — the grid's search matches any word) is the API's count of the listings of its status;
 * - every column sorts both ways and filters (the template's checkGridColumns, on the Default view);
 * - Export › XLSX › Generate gives a file that names our active and inactive listings;
 * - a ticked row's selection menu offers „Edit selected“ and „Export selected“; „Select all“ is only READ, never pressed (the
 *   QA person, 2026-12-16 — bulk actions only on listings ticked one by one);
 * - rights (inventory: the list — every role; „Create a new listing“ — admin and manager): the manager sees Create, the booking
 *   agent and the housekeeper see the list without it.
 * Creates: listing ×3 (API; archived at the end — known leftovers removed by 002). Needs: 003, 100.
 */
const SPEC = '218';
const PATH = '/listingsMenu/listings';
const MARK = `QA G1 List ${RUN_TAG}`;
const NAMES = {active: `${MARK} Active`, inactive: `${MARK} Inactive`, archived: `${MARK} Archived`};

/** The names of OUR listings (this run's mark) in the current view, after a search by the mark. */
const oursInView = async (grid: GridPage): Promise<string[]> => {
    await grid.search(MARK);
    await grid.waitLoaded();
    return (await grid.rows.allInnerTexts()).map(t => Object.values(NAMES).find(n => t.includes(n))).filter((n): n is string => !!n).sort();
};

test.describe('218 listings › the list', () => {
    test.describe.configure({mode: 'serial'});
    test.setTimeout(900_000);
    let seed: Seed;
    const made: {id: string; name: string}[] = [];

    test.beforeAll(async ({adminApi}) => {
        seed = new Seed(adminApi, SPEC);
        for (const [n, o] of [[NAMES.active, {price: 100, activate: true}], [NAMES.inactive, {price: 100}]] as const)
            made.push({id: (await seed.listing(n, o)).id, name: n});
        const x = await seed.listing(NAMES.archived, {price: 100});
        made.push({id: x.id, name: NAMES.archived});
        const put = await adminApi.put('/listing', {id: x.id, status: 'archived'});
        expect((await adminApi.read<any>('listing', x.id))?.status, `„${NAMES.archived}“ is archived (${put.message || ''})`).toBe('archived');
    });

    // the cleanup gets its OWN API context: beforeAll's is closed by then (trials 2026-12-16 — „Target page, context or browser
    // has been closed“, the listings stayed unarchived); the listings made are adopted by name
    test.afterAll(async ({adminApi}, testInfo) => {
        if (!seed) return;
        const clean = new Seed(adminApi, SPEC);
        for (const m of made) clean.adoptListing(m.id, m.name);
        reportLeftovers(testInfo, await clean.cleanup());
    });

    test('each view shows exactly our listings of its kind; the total follows', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, 'listing');
        await grid.goto(PATH);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listings'));
        const views = await grid.viewNames();
        testInfo.annotations.push({type: 'изгледи', description: views.join(', ')});
        // the grid's search matches ANY word of the term (index words — checks.ts), so a view's TOTAL is compared without a
        // search, with the API's count of the listings of that status (216 does the same for Default)
        const counts: Record<string, number> = {};
        for (const s of ['active', 'inactive', 'archived']) counts[s] = await adminApi.count('listing', {status: s});
        const all = await adminApi.count('listing');
        const totals: Record<string, number> = {'Default': all - counts.archived, 'Active listings': counts.active, 'Inactive listings': counts.inactive, 'Archived': counts.archived, 'All listings': all};
        testInfo.annotations.push({type: 'обяви по API', description: `всички ${all}; active ${counts.active}, inactive ${counts.inactive}, archived ${counts.archived}`});
        const expected: Record<string, string[]> = {
            'Default': [NAMES.active, NAMES.inactive],
            'Active listings': [NAMES.active],
            'Inactive listings': [NAMES.inactive],
            'Archived': [NAMES.archived],
            'All listings': [NAMES.active, NAMES.archived, NAMES.inactive]
        };
        for (const view of views) {
            await test.step(`the view „${view}“`, async () => {
                await grid.openView(new RegExp(`^\\s*${view}\\s*$`));
                await grid.clearFilters();
                const total = await grid.total();
                if (totals[view] !== undefined) expect.soft(total, `„${view}“: its total = the API's count`).toBe(totals[view]);
                else testInfo.annotations.push({type: `общо ${view}`, description: String(total)});
                const ours = await oursInView(grid);
                testInfo.annotations.push({type: `изглед ${view}`, description: ours.map(n => n.replace(`${MARK} `, '')).join(', ') || '— нито една наша'});
                if (expected[view]) expect.soft(ours, `„${view}“ shows exactly our ${expected[view].length}`).toEqual([...expected[view]].sort());
            });
        }
        await grid.openFirstView();
        await grid.clearFilters(); // the person's saved search / filters put back (none)
    });

    test('Export › XLSX names our listings; a ticked row offers Edit and Export selected, „Select all“ is never pressed', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, 'listing');
        await grid.goto(PATH);
        await grid.openFirstView();
        await grid.clearFilters();
        // no search: Default holds only the few listings that are not archived (ours among them) — the grid's search box was
        // not always ready for typing (trials 2026-12-16), and it is the person's saved search
        await expect(grid.row(NAMES.inactive), 'our inactive listing in Default').toBeVisible({timeout: 30_000});
        await grid.openExport(/^\s*XLSX\s*$/);
        await grid.exportFileName.fill(`qa-listings-${RUN_TAG}`);
        const download = page.waitForEvent('download', {timeout: 90_000});
        await grid.exportGenerate.click();
        const file = await download;
        const saved = testInfo.outputPath(file.suggestedFilename());
        await file.saveAs(saved);
        expect(file.suggestedFilename(), 'an .xlsx file').toMatch(/\.xlsx$/i);
        const strings = xlsxStrings(saved);
        for (const n of [NAMES.active, NAMES.inactive]) expect.soft(strings, `the file names „${n}“`).toContain(n);
        fs.rmSync(saved, {force: true});
        await grid.row(NAMES.inactive).locator('.ant-checkbox-input').check();
        const menu = await grid.selectionMenu();
        testInfo.annotations.push({type: 'меню на отметнатите', description: menu.join(', ')});
        expect.soft(menu, 'the selection menu offers „Edit selected“').toContain('Edit selected');
        expect.soft(menu, 'the selection menu offers „Export selected“').toContain('Export selected');
        await grid.row(NAMES.inactive).locator('.ant-checkbox-input').uncheck();
        await grid.clearFilters();
    });

    for (const [role, create] of [['manager', true], ['bookingAgent', false], ['housekeeper', false]] as const) {
        test(`rights: ${role} sees the list${create ? ' and „Create a new listing“' : ', without „Create a new listing“'}`, async ({page, signInAs}) => {
            await signInAs(role);
            const grid = new GridPage(page, 'listing');
            await grid.goto(PATH);
            await grid.waitLoaded();
            await grid.openFirstView();
            await expect(grid.row(NAMES.inactive), `${role} sees our listing`).toBeVisible({timeout: 30_000});
            await expect(page.locator('[data-test="grid-create"]'), `„Create a new listing“ for ${role}`).toHaveCount(create ? 1 : 0);
            await grid.clearFilters();
        });
    }
    // last: its known red (QA-690 — the number filters) must not keep the other checks of this serial group from running
    test('every column sorts and filters (Default view)', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, 'listing');
        await grid.goto(PATH);
        await grid.openFirstView();
        await checkGridColumns(grid, testInfo);
    });
});
