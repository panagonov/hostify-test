import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';

/**
 * 213 — Listings › Listing links (group 8, the QA person 2026-12-03: look / refusal only).
 * @qa-description: Listings › Listing links — само гледане: страницата се отваря и се оглежда, колоните, празна форма се отказва (4 задължителни) и се затваря с Cancel; нищо към канал не се натиска, нищо не се записва; правата
 * @qa-level: regression
 *
 * Proves: the page opens by its address and is presentable; the grid has its columns (Name, Link type, Parent / source listing, Child / affected listing, Direction, Link status, Calendar rules warning, Price markup %, Pricing, Existing reservations, Note, Date created — the forms map of 1.0.29);
 * „Create listing link“ refuses an empty form (the required fields are named) and is closed with Cancel; not one write leaves the browser
 * (refuseWrites). Rights (inventory: admin, manager, revenue manager — the housekeeper is refused; checked, not assumed).
 * Creates: nothing. Needs: 003.
 */
const PATH = '/listingsMenu/listingLinks';
const COLUMNS = ['Name', 'Link type', 'Parent / source listing', 'Child / affected listing', 'Direction', 'Link status', 'Calendar rules warning', 'Price markup %', 'Pricing', 'Existing reservations', 'Note', 'Date created'];

test.describe('213 listings › listing links', () => {
    test.setTimeout(300_000);

    test('the page, its columns and the refused empty form; nothing is written', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'listingLink');
        await grid.goto(PATH);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listing-links'));
        const labels = (await grid.headerCells()).map(h => h.label);
        testInfo.annotations.push({type: 'колони', description: labels.join(', ')});
        for (const c of COLUMNS) expect.soft(labels, `the column „${c}“`).toContain(c);
        const form = await grid.openCreate('Create listing link');
        const names = await form.controlNames();
        testInfo.annotations.push({type: 'полета', description: names.join(', ')});
        await form.save();
        await expect(form.refusal, 'an empty form is refused').toBeVisible({timeout: 15_000});
        for (const r of ['linkType', 'direction', 'sourceListing', 'targetListing']) await expect.soft(form.control(r), `the field ${r} is on the form`).toHaveCount(1);
        await form.cancel();
        expect(refused, 'nothing is written').toEqual([]);
    });

    test('rights: inventory: admin, manager, revenue manager — the housekeeper is refused', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['revenueManager', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
