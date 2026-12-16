import {test, expect} from '../helpers/fixtures';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {GridPage} from '../helpers/page-objects/GridPage';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 219 — Listings › a listing: its status changed from the screen, and Duplicate (the QA person, 2026-12-16: group „Listings
 * and Calendar“ raised to full).
 * @qa-description: Обявата — статусът от екрана (Info › General › Edit › PMS Services): неактивна → активна → неактивна → архивирана, всяка стъпка през API и в изгледите; активна → архивирана се отказва; Duplicate — копието със същите данни през API, архивирано накрая
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, 100 € a night): Info › General › Edit sets „PMS Services“ to Active — the API reads
 * `active` and the listing is in the view Active listings; Active → Archived is REFUSED (1.0.43: „This status change is not
 * allowed.“) and the API still reads `active`; → Inactive → Archived, each read through the API; the archived listing has left
 * the Default view and is in Archived. „Duplicate“ makes a copy: a new listing whose property type, capacity, bedrooms, price and
 * currency are the original's (API); the copy is archived at the end. „Clone to channel“ is never pressed (the channels).
 * Creates: listing ×1 (API) + its copy (Duplicate) — archived, known leftovers removed by 002. Needs: 003.
 */
const SPEC = '219';
const NAME = `QA G1 Status Listing ${RUN_TAG}`;
const PATH = '/listingsMenu/listings';

test.describe('219 listings › status and duplicate', () => {
    test.setTimeout(600_000);

    test('the status from the screen: inactive → active → (archived refused) → inactive → archived, each read back', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(NAME, {price: 100});
            const status = async () => (await adminApi.read<any>('listing', listing.id))?.status;
            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'info');
            expectPresentable(await probePage(page, testInfo, 'listing-info'));
            await rec.setStatus('Active');
            await expect.poll(status, {message: 'the API reads active', timeout: 30_000}).toBe('active');
            const grid = new GridPage(page, 'listing');
            await grid.goto(PATH);
            await grid.openView(/^\s*Active listings\s*$/);
            await grid.search(NAME);
            await expect(grid.row(NAME), 'the listing is in Active listings').toBeVisible({timeout: 30_000});
            await test.step('Active → Archived is refused', async () => {
                await rec.open(listing.id, 'info');
                // the refusal is ASKED for: the server answers PUT /listing 400 („This status change is not allowed.“)
                const release = qaConsole.expectRefusal('PUT', /\/api\/listing(\?|$)/, 400);
                const refusal = await rec.trySetStatus('Archived');
                release();
                testInfo.annotations.push({type: 'отказ active → archived', description: refusal || '(без съобщение)'});
                expect(await status(), 'the API still reads active').toBe('active');
                expect(refusal, 'the refusal is said').toMatch(/not allowed|cannot|not possible/i);
            });
            await rec.open(listing.id, 'info');
            await rec.setStatus('Inactive');
            await expect.poll(status, {message: 'the API reads inactive', timeout: 30_000}).toBe('inactive');
            await rec.open(listing.id, 'info');
            await rec.setStatus('Archived');
            await expect.poll(status, {message: 'the API reads archived', timeout: 30_000}).toBe('archived');
            await grid.goto(PATH);
            await grid.openFirstView();
            await grid.search(NAME);
            await expect(grid.row(NAME), 'the archived listing has left Default').toHaveCount(0);
            await grid.openView(/^\s*Archived\s*$/);
            await grid.search(NAME);
            await expect(grid.row(NAME), 'the archived listing is in Archived').toBeVisible({timeout: 30_000});
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    test('Duplicate makes a copy with the same data; Clone to channel is never pressed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const name = `QA G1 Dup Listing ${RUN_TAG}`;
        try {
            const listing = await seed.listing(name, {price: 100});
            const original: any = await adminApi.read('listing', listing.id);
            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'info');
            await expect(rec.cloneToChannel, '„Clone to channel“ is there (never pressed)').toBeVisible();
            const copyId = await rec.duplicate(listing.id);
            const copy: any = await adminApi.read('listing', copyId);
            seed.adoptListing(copyId, copy?.name || `copy of ${name}`);
            testInfo.annotations.push({type: 'копието', description: `${copy?.name} (${copy?.status})`});
            expect(copy?.name, 'the copy is named „<original> (copy)“').toBe(`${name} (copy)`);
            for (const k of ['propertyType', 'listingType', 'maxGuests', 'bedrooms', 'bathrooms', 'checkInStart', 'checkOutTime', 'ratePrice', 'rateCurrency'])
                expect.soft(JSON.stringify(copy?.[k] ?? null), `the copy's ${k} = the original's`).toBe(JSON.stringify(original?.[k] ?? null));
            expect.soft((copy?.rooms || []).length, 'the copy has the original\'s rooms').toBe((original?.rooms || []).length);
            expect.soft(copy?.status, 'the copy is not active').not.toBe('active');
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
