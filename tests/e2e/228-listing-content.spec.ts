import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 228 — Listings › a listing: its content edited in place — Rooms and Descriptions (the QA person, 2026-12-16: group „Listings
 * and Calendar“ raised to full).
 * @qa-description: Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, 1 bedroom): Rooms › Edit renames the first room „QA Master bedroom“ and adds „QA Second
 * bedroom“ (Bedroom) — the API's `rooms` holds both names; a second edit renames the second „QA Guest bedroom“ and the API shows
 * it. Descriptions › Edit › Add description: English, Primary, title „QA Sunny flat <run>“ and a summary; a second, Español,
 * title „QA Piso soleado <run>“ — both read back through the API; the grid's Title column shows the primary title; an edit of the
 * English title is read back. Never: Translate or anything of the assistant (AI). The listing's Audit log names QA Admin's edits.
 * Rights, by the account's roles (read through the API: listing — Manager all, Revenue Manager read + update, Booking Agent,
 * Accountant, Housekeeper read): the manager and the revenue manager have Edit on Rooms, the others see the rooms without it.
 * Creates: listing ×1 (API; archived — a known leftover). Needs: 003, 100.
 */
const SPEC = '228';
const NAME = `QA G1 Content Listing ${RUN_TAG}`;
const TITLE_EN = `QA Sunny flat ${RUN_TAG}`;
const TITLE_ES = `QA Piso soleado ${RUN_TAG}`;

/** The descriptions of a listing as the API gives them (on the listing, or as their own records). */
const descriptionsOf = async (api: any, id: string): Promise<any[]> => {
    const l: any = await api.read('listing', id);
    if (Array.isArray(l?.descriptions)) return l.descriptions;
    return (await api.search('listingDescription', {listing: id}).catch(() => [])) as any[];
};

test.describe('228 listings › a listing › rooms and descriptions', () => {
    test.describe.configure({mode: 'serial'});
    test.setTimeout(600_000);
    let seed: Seed;
    let listing: any;
    const made: {id: string; name: string}[] = [];

    test.beforeAll(async ({adminApi}) => {
        seed = new Seed(adminApi, SPEC);
        listing = await seed.listing(NAME, {price: 100});
        made.push({id: listing.id, name: NAME});
    });
    // the cleanup gets its OWN API context: beforeAll's is closed by then (trials 2026-12-16 — „Target page, context or browser
    // has been closed“, the listings stayed unarchived); the listings made are adopted by name
    test.afterAll(async ({adminApi}, testInfo) => {
        if (!seed) return;
        const clean = new Seed(adminApi, SPEC);
        for (const m of made) clean.adoptListing(m.id, m.name);
        reportLeftovers(testInfo, await clean.cleanup());
    });

    test('Rooms: the first renamed, a second added, read back; the second renamed, read back', async ({page, signInAs, adminApi}, testInfo) => {
        const rooms = async () => ((await adminApi.read<any>('listing', listing.id))?.rooms || []).map((r: any) => r.name);
        await signInAs('admin');
        const rec = new ListingRecord(page);
        await rec.open(listing.id, 'rooms');
        expectPresentable(await probePage(page, testInfo, 'listing-rooms'));
        await rec.editContent();
        await rec.input('0,name').fill('QA Master bedroom');
        await page.locator('[data-test="rooms-add-btn"]').click();
        await rec.input('1,name').fill('QA Second bedroom');
        await rec.pickByTest('1,roomType', 'Bedroom');
        expect(await rec.save(), 'Rooms are saved').toBe('');
        await expect.poll(rooms, {message: 'the API holds both rooms', timeout: 30_000}).toEqual(['QA Master bedroom', 'QA Second bedroom']);
        testInfo.annotations.push({type: 'Bedrooms по API', description: String((await adminApi.read<any>('listing', listing.id))?.bedrooms)});
        await rec.open(listing.id, 'rooms');
        await rec.editContent();
        await rec.input('1,name').fill('QA Guest bedroom');
        expect(await rec.save(), 'the edit is saved').toBe('');
        await expect.poll(rooms, {message: 'the API shows the new name', timeout: 30_000}).toEqual(['QA Master bedroom', 'QA Guest bedroom']);
    });

    test('Descriptions: English (primary) and Español by hand, read back; the title in the grid; the title edited', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const rec = new ListingRecord(page);
        await rec.open(listing.id, 'descriptions');
        expectPresentable(await probePage(page, testInfo, 'listing-descriptions'));
        await rec.editContent();
        await page.locator('[data-test="descriptions-add-btn"]').click();
        await rec.pickByTest('0,language', 'English');
        await rec.input('0,title').fill(TITLE_EN);
        await rec.input('0,summary').fill('QA summary: a quiet flat for the tests.');
        const primary = page.locator('[data-test="0,isPrimary"]');
        if ((await primary.getAttribute('aria-checked')) !== 'true') await primary.click();
        await page.locator('[data-test="descriptions-add-btn"]').click();
        await rec.pickByTest('1,language', 'Español');
        await rec.input('1,title').fill(TITLE_ES);
        expect(await rec.save(), 'the descriptions are saved').toBe('');
        await expect.poll(async () => (await descriptionsOf(adminApi, listing.id)).map((d: any) => d.title).sort(), {message: 'the API holds both titles', timeout: 30_000}).toEqual([TITLE_ES, TITLE_EN].sort());
        const ds = await descriptionsOf(adminApi, listing.id);
        testInfo.annotations.push({type: 'описанията по API', description: JSON.stringify(ds.map((d: any) => ({language: d.language?.id ?? d.language, title: d.title, primary: d.isPrimary}))).slice(0, 400)});
        expect.soft(ds.find((d: any) => d.title === TITLE_EN)?.summary, 'the English summary').toBe('QA summary: a quiet flat for the tests.');
        const grid = new GridPage(page, 'listing');
        await grid.goto('/listingsMenu/listings');
        await grid.openFirstView();
        await grid.search(NAME);
        await grid.waitLoaded();
        // the row is found by the nickname or by the title (the primary title names the listing — the Audit log calls it so)
        const row = grid.rows.filter({hasText: new RegExp(`${NAME}|${TITLE_EN}`)}).first();
        await expect(row, 'our listing\'s row shows the primary title').toContainText(TITLE_EN, {timeout: 30_000});
        testInfo.annotations.push({type: 'редът в Listings', description: (await row.innerText()).replace(/\s+/g, ' ').slice(0, 200)});
        await grid.clearFilters(); // the person's saved search put back (none)
        await rec.open(listing.id, 'descriptions');
        await rec.editContent();
        await rec.input('0,title').fill(`${TITLE_EN} Edited`);
        expect(await rec.save(), 'the edit is saved').toBe('');
        await expect.poll(async () => (await descriptionsOf(adminApi, listing.id)).map((d: any) => d.title).sort(), {message: 'the API shows the edited title', timeout: 30_000}).toEqual([TITLE_ES, `${TITLE_EN} Edited`].sort());
    });

    test('the Audit log names QA Admin\'s edits: the rooms and the title, before → after', async ({page, signInAs}) => {
        await signInAs('admin');
        const rec = new ListingRecord(page);
        await rec.open(listing.id, 'auditLog');
        // 1.0.86: one entry per save — „QA Admin edited <the listing's title> · Manual“, its fields with before → after
        const entry = (text: string) => page.getByText(text, {exact: true}).filter({visible: true}).first();
        await expect(page.getByText(/^\s*edited\s/).first(), 'an „edited“ entry').toBeVisible({timeout: 30_000});
        await expect(entry('QA Master bedroom, QA Guest bedroom'), 'the rooms\' rename in the Audit log').toBeVisible({timeout: 30_000});
        await expect(entry(`${TITLE_EN} Edited`), 'the title\'s edit in the Audit log').toBeVisible({timeout: 30_000});
        await expect(entry('Record created'), 'the listing\'s creation in the Audit log').toBeVisible({timeout: 30_000});
    });

    // the account's roles (Settings › Roles, read through the API 2026-12-16): listing — Manager „all“, Property / Revenue Manager
    // read + update, Booking Agent / Accountant / Housekeeper read only
    for (const [role, edits] of [['manager', true], ['bookingAgent', false], ['accountant', false], ['housekeeper', false], ['revenueManager', true]] as const) {
        test(`rights: ${role} ${edits ? 'edits' : 'only reads'} Rooms`, async ({page, signInAs}) => {
            await signInAs(role);
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'rooms');
            await expect(page.getByText('QA Master bedroom').first(), `${role} sees our listing's rooms`).toBeVisible({timeout: 30_000});
            if (edits) await expect(rec.contentEdit, `${role} has Edit (its role: listing update)`).toBeVisible({timeout: 15_000});
            else await expect(page.locator('[data-test="listing-content-edit"]:visible'), `${role} has no Edit (its role: listing read only)`).toHaveCount(0);
            await rec.settle(15_000); // the page closed while it still reads aborts its fetch („Failed to fetch“ — trial 2026-12-16)
        });
    }
});
