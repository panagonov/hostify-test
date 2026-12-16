import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {formJourney} from '../helpers/journey';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';
import {pageOpensFor, signOut} from '../helpers/roles';

/**
 * 212 — Listings › Listing units (group 8; raised to FULL by the QA person 2026-12-16: „with two listings of ours, no channel,
 * cleanup at the end“).
 * @qa-description: Listings › Listing units — единица на наша обява през формата: отказ на празна (Listing, Name), запис, четене през API, вижда се в таба Units на обявата, редакция, изтриване; колоните; правата
 * @qa-level: regression
 *
 * Proves: the page opens through the menu and is presentable; the grid has its columns (Name, Listing, Member listing, Door /
 * apartment no., Property status, Status changed at, Status changed by, Building, Sort order, Active, Date created); an empty form
 * is refused (Listing, Name); „QA Unit A1 <run>“ of our listing (API, no channel), door „A1“, Active, is saved — the API gives back
 * its name, listing and door; it is in the listing's own Units tab; the row's Edit changes the door to „A2“ and the API shows it;
 * the row's Remove deletes it. Rights (inventory: every role — the manager and the housekeeper reach it; checked, not assumed).
 * Creates: listing ×1 (API; archived — a known leftover), listingUnit ×1 (removed). Needs: 003.
 */
const PATH = '/listingsMenu/listingUnits';
const SPEC = '212';
const UNIT = `QA Unit A1 ${RUN_TAG}`;
const LISTING = `QA G1 Unit Listing ${RUN_TAG}`;
const COLUMNS = ['Name', 'Listing', 'Member listing', 'Door / apartment no.', 'Property status', 'Status changed at', 'Status changed by', 'Building', 'Sort order', 'Active', 'Date created'];

test.describe('212 listings › listing units', () => {
    test.setTimeout(300_000);

    test('a unit of our listing goes through its form: refused empty, created, read back, in the listing\'s Units tab, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(LISTING, {price: 100});
            await formJourney(page, signInAs, adminApi, testInfo, {
                spec: SPEC, entity: 'listingUnit', menu: ['listingsMenu', 'listingUnits'], url: /\/app\/listingsMenu\/listingUnits/,
                path: PATH, createTitle: 'Create listing unit', editTitle: /listing unit|QA Unit/i,
                required: ['listing', 'name'], name: UNIT,
                fill: async form => {
                    const grid = new GridPage(page, 'listingUnit');
                    const labels = (await grid.headerCells()).map(h => h.label);
                    for (const c of COLUMNS) expect.soft(labels, `the column „${c}“`).toContain(c);
                    await form.pickSelect('listing', LISTING);
                    await form.fill('name', UNIT);
                    await form.fill('unitLabel', 'A1');
                },
                saved: r => {
                    expect(r.name, 'Name').toBe(UNIT);
                    expect(r.listing?.id ?? r.listing, 'Listing').toBe(listing.id);
                    expect(r.unitLabel, 'Door / apartment no.').toBe('A1');
                },
                created: async () => {
                    // the listing's Units tab in a SECOND tab of the same session (a navigation of the main page aborted its loading —
                    // „Failed to fetch“, trials 2026-12-16)
                    const tab = await page.context().newPage();
                    try {
                        await tab.goto(`${page.url().split('/app/')[0]}/app/listingsMenu/listings/${listing.id}/units`);
                        await expect(tab.locator('tbody tr.ant-table-row').filter({hasText: UNIT}).first(), 'the unit in the listing\'s Units tab').toBeVisible({timeout: 30_000});
                        await tab.waitForLoadState('networkidle', {timeout: 20_000}).catch(() => undefined);
                    } finally {
                        await tab.close();
                    }
                },
                edit: async form => form.fill('unitLabel', 'A2'),
                edited: r => expect(r.unitLabel, 'Door after the edit').toBe('A2')
            });
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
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
