import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 235 — Listings › a listing › Parent / Child & Links: a link created FROM THE TAB of our parent listing (the QA person,
 * 2026-12-22: group „Listings and Calendar“, section 4a of the coverage report; the menu page Listing links is 213's).
 * @qa-description: Обявата — таб Parent / Child & Links: връзка, създадена от самия таб на НАША обява-родител — празна отказана (3 задължителни, родителят е попълнен от обявата), запис, четене през API, вижда се в таба на родителя и в „Links pointing at this listing“ на детето, редакция и изтриване от таба
 * @qa-level: regression
 *
 * Proves, with two listings of ours (API, no channel; the parent ACTIVE — the server's rule, 213): the parent's tab opens and is
 * presentable, its grid has no link; „Create a new listing link“ opens „Create listing link“ with Parent / source listing =
 * the parent already; Save empty is refused on Link type, Direction and Child / affected listing (the look of 2026-12-22: „3
 * fields are required“); the first Link type and Direction (recorded), the child, the note „QA TabLink <run>“, every
 * Synchronize switch OFF — saved; the API gives the parent, the child and the note; the tab's grid shows the link (1 row); the
 * child's tab lists the parent under „Links pointing at this listing“; the row's Edit changes the note (API); the row's Remove
 * deletes it (API: none left). In `finally` a link of ours that is left is removed through the API (a refusal = STOP).
 * Creates: listing ×2 (API; archived — known leftovers), listingLink ×1 (the tab; removed). Needs: 003.
 */
const SPEC = '235';
const PARENT = `QA G1 TabLink Parent ${RUN_TAG}`;
const CHILD = `QA G1 TabLink Child ${RUN_TAG}`;
const NOTE = `QA TabLink ${RUN_TAG}`;
const ENTITY = 'listingLink';
const SYNC = ['syncPricing', 'syncDescription', 'syncRooms', 'syncAmenities', 'syncPhotos', 'syncSettings', 'syncAddress', 'syncCustomFields', 'syncPromotions'];

test.describe('235 listings › a listing › parent / child & links tab', () => {
    test.setTimeout(400_000);

    test('a link created from the parent\'s tab: refused empty, the parent prefilled, saved, read back, on both listings, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let parentId = '';
        const idOf = (x: any) => String(x?.id ?? x ?? '');
        const ours = async () => (await adminApi.search<any>(ENTITY, {size: 200})).filter(l => parentId && [idOf(l.sourceListing), idOf(l.targetListing)].includes(parentId));
        let first: unknown = null;
        try {
            const parent = await seed.listing(PARENT, {price: 100, activate: true}); // the server: the parent listing must be active (213)
            parentId = parent.id;
            const child = await seed.listing(CHILD, {price: 100});
            expect(await ours(), 'no link of our parent before').toEqual([]);

            await signInAs('admin');
            const rec = new ListingRecord(page);
            const grid = new GridPage(page, ENTITY);
            await rec.open(parent.id, 'links');
            expectPresentable(await probePage(page, testInfo, 'listing-links-tab'));
            await grid.waitLoaded();
            expect(await grid.total(), 'the parent\'s tab: no link before').toBe(0);

            const form = await grid.openCreate('Create listing link');
            await test.step('the parent is the listing of the tab; an empty Save is refused on the three others', async () => {
                // a search box: the chosen listing is its input's VALUE (trial 2026-12-22)
                await expect.poll(async () => form.valueOf('sourceListing'), {message: 'Parent / source listing = the listing of the tab', timeout: 15_000}).toBe(PARENT);
                await form.save();
                for (const f of ['linkType', 'direction', 'targetListing'])
                    await expect(form.root.locator('.ant-form-item').filter({has: page.locator(`[data-test="${f}"]`)}).first().locator('.ant-form-item-explain-error'), `„${f}“ is required`).toBeVisible({timeout: 15_000});
                await expect(form.root, 'the form stays open').toBeVisible();
                expect(await ours(), 'nothing written by the empty Save').toEqual([]);
            });

            await test.step('saved, read back through the API, in the tab', async () => {
                const type = await form.pickFirst('linkType');
                const direction = await form.pickFirst('direction');
                testInfo.annotations.push({type: 'Link type / Direction', description: `${type} / ${direction}`});
                await form.pickSelect('targetListing', CHILD);
                await form.fill('note', NOTE);
                for (const sw of SYNC) if (await form.control(sw).count()) await form.setSwitch(sw, false);
                await form.saveAndClose();
                let saved: any[] = [];
                await expect.poll(async () => (saved = await ours()).length, {message: 'the link of our parent is written', timeout: 30_000}).toBe(1);
                const link = saved[0];
                seed.adoptRecord(ENTITY, String(link.id), NOTE);
                expect(link.note, 'Note').toBe(NOTE);
                expect(idOf(link.sourceListing), 'Parent / source listing').toBe(parent.id);
                expect(idOf(link.targetListing), 'Child / affected listing').toBe(child.id);
                await rec.open(parent.id, 'links');
                await grid.waitLoaded();
                await expect(grid.row(CHILD), 'the link in the parent\'s tab').toBeVisible({timeout: 30_000});
                expect(await grid.total(), 'one link in the parent\'s tab').toBe(1);
            });

            await test.step('the child\'s tab: „Links pointing at this listing“ names the parent', async () => {
                await rec.open(child.id, 'links');
                await expect(rec.incomingLinks, 'the parent under „Links pointing at this listing“').toContainText(PARENT, {timeout: 30_000});
            });

            await test.step('edited and removed from the parent\'s tab', async () => {
                await rec.open(parent.id, 'links');
                await grid.waitLoaded();
                await grid.rowAction(grid.row(CHILD), /^\s*Edit\s*$/);
                const edit = new FormDrawer(page, /listing link|QA TabLink/i);
                await edit.waitOpen();
                await edit.fill('note', `${NOTE} Edited`);
                await edit.saveAndClose();
                await expect.poll(async () => (await ours())[0]?.note, {message: 'the note after the edit', timeout: 30_000}).toBe(`${NOTE} Edited`);
                await rec.open(parent.id, 'links');
                await grid.waitLoaded();
                await grid.removeRow(grid.row(CHILD));
                await expect.poll(async () => (await ours()).length, {message: 'the link is removed', timeout: 30_000}).toBe(0);
            });
        } catch (e) {
            first = e;
        }
        try {
            for (const l of await ours()) {
                const at = new Date().toISOString();
                const gone = await adminApi.remove(ENTITY, String(l.id));
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — ${ENTITY} ${l.id} of our listing „${PARENT}“ could not be removed at ${at}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
