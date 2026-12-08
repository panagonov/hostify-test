import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';

/**
 * 212 — Listings › Listing units (group 8, the QA person 2026-12-03: look / refusal only).
 * @qa-description: Listings › Listing units — само гледане: страницата се отваря и се оглежда, колоните, празна форма се отказва (Listing, Name) и се затваря с Cancel; нищо не се записва; правата
 * @qa-level: regression
 *
 * Proves: the page opens by its address and is presentable; the grid has its columns (Name, Listing, Member listing, Door / apartment no., Property status, Status changed at, Status changed by, Building, Sort order, Active, Date created — the forms map of 1.0.29);
 * „Create listing unit“ refuses an empty form (the required fields are named) and is closed with Cancel; not one write leaves the browser
 * (refuseWrites). Rights (inventory: every role — the manager and the housekeeper reach it; checked, not assumed).
 * Creates: nothing. Needs: 003.
 */
const PATH = '/listingsMenu/listingUnits';
const COLUMNS = ['Name', 'Listing', 'Member listing', 'Door / apartment no.', 'Property status', 'Status changed at', 'Status changed by', 'Building', 'Sort order', 'Active', 'Date created'];

test.describe('212 listings › listing units', () => {
    test.setTimeout(300_000);

    test('the page, its columns and the refused empty form; nothing is written', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'listingUnit');
        await grid.goto(PATH);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listing-units'));
        const labels = (await grid.headerCells()).map(h => h.label);
        testInfo.annotations.push({type: 'колони', description: labels.join(', ')});
        for (const c of COLUMNS) expect.soft(labels, `the column „${c}“`).toContain(c);
        const form = await grid.openCreate('Create listing unit');
        const names = await form.controlNames();
        testInfo.annotations.push({type: 'полета', description: names.join(', ')});
        await form.save();
        await expect(form.refusal, 'an empty form is refused').toBeVisible({timeout: 15_000});
        for (const r of ['listing', 'name']) await expect.soft(form.control(r), `the field ${r} is on the form`).toHaveCount(1);
        await form.cancel();
        expect(refused, 'nothing is written').toEqual([]);
    });

    test('rights: inventory: every role — the manager and the housekeeper reach it', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['housekeeper', true]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
