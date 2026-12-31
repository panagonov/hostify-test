import {test, expect} from '../helpers/fixtures';
import type {Page} from '@playwright/test';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 232 — Listings › Listing places (by its address, not in the menu): a place near OUR listing through the form (the QA person,
 * 2026-12-17: section 4a of the coverage report raised to full).
 * @qa-description: Listings › Listing places — място към наша обява: празна форма отказана, запис, проверка през API, редакция, изтриване; права (manager и revenue manager нямат страницата)
 * @qa-level: regression
 *
 * Proves, on our listing (API, 100 € a night): the page opens (grid Name, Listing, Category, Distance); an empty „Create listing
 * place“ is refused by the form (Listing and Name „Required field“) and nothing is written; „QA Place <run mark>“ for our listing,
 * Distance 250, URL https://example.test/qa-place, a Description — saved, in the grid, read back through the API (the listing, the
 * name, the distance, the URL); the row's Edit refuses an emptied Name, then renames it and sets Distance 300 — read back; the row's
 * Remove deletes it (gone from the grid and the API; a delete refused is a STOP). Category is left as the form gives it (its
 * options are not looked at yet). The address and the map of the form are not touched (Google Maps: GET only). Rights (the
 * inventory: the page — admin; refused — manager, property manager): the manager and the revenue manager have no Create there
 * (what is shown is recorded).
 * Creates: listing ×1 (API; archived — a known leftover), listingPlace ×1 (removed in the spec). Needs: 003, 100.
 */
const SPEC = '232';
const LISTING = `QA Places Listing ${RUN_TAG}`;
const PLACE = `QA Place ${RUN_TAG}`;
const EDITED = `${PLACE} edited`;
const ENTITY = 'listingPlace';

/** Listing places by its address, after the menu's Listings (an address typed right after the sign-in leaves the page blank —
 *  the look of 2026-12-17). */
async function openPlaces(page: Page): Promise<GridPage> {
    const sidebar = new Sidebar(page);
    await sidebar.openGroup('listingsMenu');
    await sidebar.openItem(['listings']);
    const grid = new GridPage(page, ENTITY);
    await grid.waitLoaded();
    await grid.goto('/listingsMenu/listingPlaces');
    return grid;
}

/** The writes of listing places the page sends (none may leave on a refused form). */
function watchWrites(page: Page): string[] {
    const seen: string[] = [];
    page.on('request', r => { if (r.method() !== 'GET' && /\/api\/listingPlace\b/i.test(r.url())) seen.push(`${r.method()} ${r.url().split('/api')[1]?.split('?')[0]}`); });
    return seen;
}

test.describe('232 listings › listing places', () => {
    test.setTimeout(420_000);

    test('a place of our listing: empty refused, saved, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let id = '';
        let grid: GridPage | undefined;
        try {
            const listing = await seed.listing(LISTING, {price: 100});
            await signInAs('admin');
            grid = await openPlaces(page);
            await grid.waitLoaded();
            await grid.clearFilters();
            expectPresentable(await probePage(page, testInfo, 'listing-places'));
            const writes = watchWrites(page);

            await test.step('an empty form is refused (Listing, Name) and nothing is written', async () => {
                const form = await grid!.openCreate('Create listing place');
                await form.save();
                await expect(form.refusal, 'the empty form is refused').toBeVisible({timeout: 15_000});
                await expect(form.root.locator('.ant-form-item-explain-error'), 'Listing and Name are required').toHaveCount(2);
                await page.waitForTimeout(2_000);
                expect(writes, 'nothing is written by the refused form').toEqual([]);
                await form.cancel();
            });
            await test.step('saved for our listing; in the grid; read back through the API', async () => {
                const form = await grid!.openCreate('Create listing place');
                await form.pickFirst('listing', new RegExp(LISTING), LISTING);
                await form.fill('name', PLACE);
                await form.fill('distance', '250');
                await form.fill('url', 'https://example.test/qa-place');
                await form.fill('description', 'A bakery round the corner');
                await form.saveAndClose();
                const rows = (await adminApi.search<any>(ENTITY, {searchTerm: PLACE, size: 20})).filter(p => p.name === PLACE);
                expect(rows.length, 'one place of that name').toBe(1);
                id = rows[0].id;
                const p: any = await adminApi.read(ENTITY, id);
                expect(JSON.stringify(p?.listing ?? ''), 'the place belongs to our listing').toContain(listing.id);
                expect(String(p?.distance), 'the distance').toBe('250');
                expect(p?.url, 'the URL').toBe('https://example.test/qa-place');
                expect(p?.description, 'the description').toBe('A bakery round the corner');
                await grid!.search(PLACE);
                await expect(grid!.row(PLACE), 'the place is in the grid').toBeVisible({timeout: 30_000});
                await expect(grid!.row(PLACE), 'the grid names our listing').toContainText(LISTING);
            });
            await test.step('the row\'s Edit: an emptied Name is refused; renamed, Distance 300 — read back', async () => {
                await grid!.rowAction(grid!.row(PLACE), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, new RegExp(`listing place|${PLACE}`, 'i'));
                await form.waitOpen();
                expect(await form.valueOf('name'), 'Edit opens with the name').toBe(PLACE);
                const before = writes.length;
                await form.fill('name', '');
                await form.save();
                await expect(form.refusal, 'an emptied Name is refused').toBeVisible({timeout: 15_000});
                await page.waitForTimeout(2_000);
                expect(writes.length, 'nothing is written by the refused edit').toBe(before);
                await form.fill('name', EDITED);
                await form.fill('distance', '300');
                await form.saveAndClose();
                const p: any = await adminApi.read(ENTITY, id);
                expect(p?.name, 'the new name').toBe(EDITED);
                expect(String(p?.distance), 'the new distance').toBe('300');
            });
            await test.step('the row\'s Remove deletes it', async () => {
                await grid!.clearFilters();
                await grid!.search(EDITED);
                await grid!.removeRow(grid!.row(EDITED));
                await expect(grid!.row(EDITED), 'the removed place leaves the grid').toBeHidden({timeout: 30_000});
                if (await adminApi.read(ENTITY, id)) throw new Error(`STOP — listingPlace "${EDITED}" (${id}) is still there after Remove (${new Date().toISOString()}). Not retried.`);
                id = '';
            });
        } finally {
            if (grid) await grid.clearFilters();
            if (id) {
                const gone = await adminApi.remove(ENTITY, id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — listingPlace (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    // no right on listingPlace in either role (read 2026-12-17) → the refusal is expected
    for (const role of ['manager', 'revenueManager'] as const) {
        test(`rights: ${role} has no Listing places (no right on listingPlace — an expected refusal)`, async ({page, signInAs}, testInfo) => {
            await signInAs(role);
            const grid = await openPlaces(page);
            await grid.settle(15_000);
            await expect(grid.createButton, `${role}: no „Create a new listing place“`).toBeHidden();
            await expect(page.locator('.ant-table-row'), `${role}: no place is shown`).toHaveCount(0);
            const shown = (await page.locator('body').innerText()).match(/Error \d{3}|Page not found|Access denied|not allowed|permission/i);
            testInfo.annotations.push({type: `Listing places — ${role}`, description: `очакван отказ (ролята няма права за listingPlace): ${shown ? `„${shown[0]}“` : 'празна страница'}`});
        });
    }
});
