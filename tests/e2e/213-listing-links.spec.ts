import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {formJourney} from '../helpers/journey';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';
import {pageOpensFor, signOut} from '../helpers/roles';

/**
 * 213 — Listings › Listing links (group 8; raised to FULL by the QA person 2026-12-16: „with two listings of ours, no channel,
 * cleanup at the end“).
 * @qa-description: Listings › Listing links — връзка между две наши обяви през формата: отказ на празна (4 задължителни), запис, четене през API, вижда се в „Parent / Child & Links“ на обявата, редакция, изтриване; колоните; правата; нищо към канал
 * @qa-level: regression
 *
 * Proves: the page opens through the menu and is presentable; the grid has its columns (Name, Link type, Parent / source listing,
 * Child / affected listing, Direction, Link status, Calendar rules warning, Price markup %, Pricing, Existing reservations, Note,
 * Date created); an empty form is refused (Link type, Direction, Parent / source listing, Child / affected listing); a link from
 * our ACTIVE „Parent“ listing (the server: -440 „The parent listing must be active and must not itself be a child listing“) to our
 * „Child“ listing (API, no channel; the first Link type and Direction, recorded), the note „QA Link
 * <run>“, every Synchronize switch left OFF, is saved — the API gives back both listings and the note; it is in the parent's
 * „Parent / Child & Links“ tab; the row's Edit changes the note and the API shows it; the row's Remove deletes it. The link
 * (Parent child / One-way) makes the parent's booked nights not bookable on the child: a reservation of ours on the parent →
 * the child's quote of the same nights is notBookable (seen in the trials of 2026-12-16). Rights (inventory: admin, manager, revenue manager — the housekeeper is refused).
 * Creates: listing ×2 (API; archived — known leftovers), listingLink ×1 (removed). Needs: 003.
 */
const PATH = '/listingsMenu/listingLinks';
const SPEC = '213';
const NOTE = `QA Link ${RUN_TAG}`;
const PARENT = `QA G1 Link Parent ${RUN_TAG}`;
const CHILD = `QA G1 Link Child ${RUN_TAG}`;
const COLUMNS = ['Name', 'Link type', 'Parent / source listing', 'Child / affected listing', 'Direction', 'Link status', 'Calendar rules warning', 'Price markup %', 'Pricing', 'Existing reservations', 'Note', 'Date created'];

test.describe('213 listings › listing links', () => {
    test.setTimeout(300_000);

    test('a link between two listings of ours goes through its form: refused empty, created, read back, on the parent, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const parent = await seed.listing(PARENT, {price: 100, activate: true}); // 1.0.86: -440 „The parent listing must be active“
            const child = await seed.listing(CHILD, {price: 100});
            await formJourney(page, signInAs, adminApi, testInfo, {
                spec: SPEC, entity: 'listingLink', menu: ['listingsMenu', 'listingLinks'], url: /\/app\/listingsMenu\/listingLinks/,
                path: PATH, createTitle: 'Create listing link', editTitle: /listing link|QA Link/i,
                required: ['linkType', 'direction', 'sourceListing', 'targetListing'], name: NOTE, nameField: 'note',
                fill: async form => {
                    const grid = new GridPage(page, 'listingLink');
                    const labels = (await grid.headerCells()).map(h => h.label);
                    for (const c of COLUMNS) expect.soft(labels, `the column „${c}“`).toContain(c);
                    const type = await form.pickFirst('linkType');
                    const direction = await form.pickFirst('direction');
                    testInfo.annotations.push({type: 'Link type / Direction', description: `${type} / ${direction}`});
                    await form.pickSelect('sourceListing', PARENT);
                    await form.pickSelect('targetListing', CHILD);
                    await form.fill('note', NOTE);
                    for (const sw of ['syncPricing', 'syncDescription', 'syncRooms', 'syncAmenities', 'syncPhotos', 'syncSettings', 'syncAddress', 'syncCustomFields', 'syncPromotions'])
                        if (await form.control(sw).count()) await form.setSwitch(sw, false);
                },
                saved: r => {
                    expect(r.note, 'Note').toBe(NOTE);
                    expect(r.sourceListing?.id ?? r.sourceListing, 'Parent / source listing').toBe(parent.id);
                    expect(r.targetListing?.id ?? r.targetListing, 'Child / affected listing').toBe(child.id);
                },
                created: async () => {
                    // the parent's tab in a SECOND tab of the same session (a navigation of the main page aborted its loading —
                    // „Failed to fetch“, trials 2026-12-16)
                    const tab = await page.context().newPage();
                    try {
                        await tab.goto(`${page.url().split('/app/')[0]}/app/listingsMenu/listings/${parent.id}/links`);
                        await expect(tab.locator('tbody tr.ant-table-row').filter({hasText: CHILD}).first(), 'the link in the parent\'s „Parent / Child & Links“').toBeVisible({timeout: 30_000});
                        await tab.waitForLoadState('networkidle', {timeout: 20_000}).catch(() => undefined);
                    } finally {
                        await tab.close();
                    }
                    const guest = await seed.guest('QA G1 Link', `Guest ${RUN_TAG}`, `qa.g1.link.${RUN_TAG}@hostify-qa.test`);
                    expect((await seed.quote(child.id, isoDateIn(30), isoDateIn(32))).verdict, 'the child\'s nights are bookable before').toBe('bookable');
                    await seed.reservation({listing: parent, guest, inDays: 30, nights: 2});
                    const v = (await seed.quote(child.id, isoDateIn(30), isoDateIn(32))).verdict;
                    testInfo.annotations.push({type: 'детето при резервация на родителя', description: `оферта за същите 2 нощи: ${v}`});
                    // Parent child / One-way (the first Link type and Direction, trials 2026-12-16): the parent's booked nights are
                    // not free on the child
                    expect(v, 'the child\'s same nights are not bookable while the parent is booked').toBe('notBookable');
                },
                edit: async form => form.fill('note', `${NOTE} Edited`),
                edited: r => expect(r.note, 'Note after the edit').toBe(`${NOTE} Edited`)
            });
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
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
