import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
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
 * English title is read back. To full (2026-12-17): a room without its name and a new empty description are refused by the FORM
 * (nothing sent); the second room and the Spanish description are removed and the API reads them gone. Info: an empty Listing
 * nickname is refused by the form; General (Registration, Licence number), Layout (Virtual tour URL), Policies (Wi-Fi network)
 * are saved and read back; the number edited, the licence emptied (Tax jurisdictions and the Wi-Fi password never touched).
 * Communications: the empty form (no dates, no subject) refused with nothing sent; a Note, Internal, without a recipient — saved, read back (linked to our listing), edited, removed; a guard sees
 * only the note's own POST / PUT / DELETE (`/communication`) — Mail, Message, Outbound, recipients and „Add capabilities“ never. Never: Translate or anything of the assistant (AI). The listing's Audit log names QA Admin's edits.
 * Rights, by the account's roles (read through the API: listing — Manager all, Revenue Manager read + update, Booking Agent,
 * Accountant, Housekeeper read): the manager has Edit on Rooms, the others see the rooms without it — the revenue manager too:
 * by design its „update“ is for the rest of the listing, of the content only Seasonal policies (the developer 2026-12-18, the declined
 * bug 563f75a3; accepted by the QA person 2026-12-22).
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
        // to full (the QA person, 2026-12-17): a room without its name is refused by the form; the second room removed
        await rec.open(listing.id, 'rooms');
        await rec.editContent();
        await rec.input('1,name').fill('');
        const missing = await rec.saveRefusedByForm();
        testInfo.annotations.push({type: 'Rooms — празно име', description: missing.join('; ')});
        await rec.rowRemove('1,name').click();
        await expect(rec.input('1,name'), 'the second room is gone from the form').toHaveCount(0);
        expect(await rec.save(), 'the removal is saved').toBe('');
        await expect.poll(rooms, {message: 'the API holds the first room only', timeout: 30_000}).toEqual(['QA Master bedroom']);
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
        await grid.searchInFirstView(NAME);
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
        // to full (the QA person, 2026-12-17): a new description with nothing in it is refused by the form; the Spanish one removed
        await rec.open(listing.id, 'descriptions');
        await rec.editContent();
        await page.locator('[data-test="descriptions-add-btn"]').click();
        const missing = await rec.saveRefusedByForm();
        testInfo.annotations.push({type: 'Descriptions — празно', description: missing.join('; ')});
        await rec.rowRemove('2,title').click();
        await expect(rec.input('1,title'), 'the second line is the Spanish one').toHaveValue(TITLE_ES);
        await rec.rowRemove('1,title').click();
        await expect(rec.input('1,title'), 'only the English description is left in the form').toHaveCount(0);
        expect(await rec.save(), 'the removal is saved').toBe('');
        await expect.poll(async () => (await descriptionsOf(adminApi, listing.id)).map((d: any) => d.title), {message: 'the API holds the English description only', timeout: 30_000}).toEqual([`${TITLE_EN} Edited`]);
    });

    // Info to full (the QA person, 2026-12-17): its cards are edited in place (⋮ → Edit, `section-card-<key>`); Tax jurisdictions
    // (look only) and the Wi-Fi password are never touched
    test('Info: an empty nickname is refused; General, Layout, Policies saved and read back; edited; a field emptied', async ({page, signInAs, adminApi}, testInfo) => {
        const rec0 = async () => adminApi.read<any>('listing', listing.id);
        const holds = async (value: string) => JSON.stringify(await rec0()).includes(value);
        const keyOf = async (value: string) => Object.entries((await rec0()) || {}).find(([, v]) => v === value)?.[0] || '(not a top-level field)';
        await signInAs('admin');
        const rec = new ListingRecord(page);
        await rec.open(listing.id, 'info');
        await test.step('General: an empty Listing nickname is refused by the form', async () => {
            await rec.editCard('general');
            await rec.input('nickname').fill('');
            const missing = await rec.saveRefusedByForm();
            testInfo.annotations.push({type: 'Info — празно име', description: missing.join('; ')});
            await page.getByRole('button', {name: /^\s*Cancel\s*$/}).first().click();
            expect((await rec0())?.nickname, 'the nickname is unchanged').toBe(NAME);
        });
        const REG = `QA-REG-${RUN_TAG}`, LIC = `QA-LIC-${RUN_TAG}`, TOUR = `https://tour.hostify-qa.test/${RUN_TAG}`, WIFI = `QA WiFi ${RUN_TAG}`;
        await test.step('General: Registration number and Licence number saved, read back', async () => {
            await rec.editCard('general');
            await rec.input('registrationNumber').fill(REG);
            await rec.input('licenseNumber').fill(LIC);
            expect(await rec.save(), 'General is saved').toBe('');
            await expect.poll(async () => (await holds(REG)) && (await holds(LIC)), {message: 'the API holds both numbers', timeout: 30_000}).toBe(true);
            testInfo.annotations.push({type: 'Info › полетата по API', description: `${await keyOf(REG)}, ${await keyOf(LIC)}`});
        });
        await test.step('Layout: Virtual tour URL saved, read back', async () => {
            await rec.editCard('layout');
            await rec.input('virtualTourUrl').fill(TOUR);
            expect(await rec.save(), 'Layout is saved').toBe('');
            await expect.poll(() => holds(TOUR), {message: 'the API holds the tour URL', timeout: 30_000}).toBe(true);
        });
        await test.step('Policies: Wi-Fi network saved, read back', async () => {
            await rec.editCard('policies');
            await rec.input('wifiName').fill(WIFI);
            expect(await rec.save(), 'Policies are saved').toBe('');
            await expect.poll(() => holds(WIFI), {message: 'the API holds the Wi-Fi network', timeout: 30_000}).toBe(true);
        });
        await test.step('General: the Registration number edited, the Licence number emptied — read back', async () => {
            await rec.editCard('general');
            await rec.input('registrationNumber').fill(`${REG}-2`);
            await rec.input('licenseNumber').fill('');
            expect(await rec.save(), 'the edit is saved').toBe('');
            await expect.poll(async () => (await holds(`${REG}-2`)) && !(await holds(LIC)), {message: 'the API: the new number, no licence', timeout: 30_000}).toBe(true);
        });
    });

    // Communications (the QA person, 2026-12-17): ONLY a Note, Internal, without a recipient — Mail, Message, Outbound and recipients
    // wait for the developer (feedback/2026-12-17-1-0-87-communication-record-sends.md); „Add capabilities“ is never pressed. A
    // GUARD watches every request that is not a read while the note is saved, edited and removed: anything but the record's own
    // write (a send, an e-mail, an SMS, a message, a notification — any other write) is a STOP.
    test('Communications: a Note, Internal, no recipient — saved, read back, edited, removed; nothing is sent', async ({page, signInAs, adminApi}, testInfo) => {
        const SUBJECT = `QA Note ${RUN_TAG}`;
        const writes: string[] = [];
        const READS = /^\/(?:[\w]+\/search|search|userEvent\/collect|gridDecorator|userUiState|summary|sharedGridView\/forGrid|review\/channels|inboxThread\/inbox|assistant\/(?:credit|attachments)|security\/session|dashboardDefinition\/data|dashboardDecorator\/search)(?:\/|$)/;
        page.on('request', r => {
            const path = r.url().split('/api')[1]?.split('?')[0] || '';
            if (r.method() !== 'GET' && r.method() !== 'OPTIONS' && r.url().includes('/api/') && !READS.test(path)) writes.push(`${r.method()} ${path}`);
        });
        let entity = '', id = '';
        const guard = (step: string, allowed: (w: string) => boolean) => {
            const other = writes.filter(w => !allowed(w));
            testInfo.annotations.push({type: `Communications — заявки (${step})`, description: writes.join('; ') || 'няма'});
            if (other.length || writes.some(w => /send|e-?mail|sms|message|notif|dispatch|deliver/i.test(w)))
                throw new Error(`STOP — Communications (${step}): a request other than the note's own write: ${writes.join('; ')} (${new Date().toISOString()}). Nothing retried.`);
            writes.length = 0;
        };
        await signInAs('admin');
        const rec = new ListingRecord(page);
        await rec.open(listing.id, 'communications');
        const grid = new GridPage(page, 'communication');
        writes.length = 0;
        await grid.createButton.click();
        const form = new FormDrawer(page, 'Create communication');
        await form.waitOpen();
        await expect(form.control('base_type'), 'Base type is Note').toContainText('Note');
        await expect(form.control('direction'), 'Direction is Internal').toContainText('Internal');
        await expect(form.control('recipients').locator('.ant-select-selection-item'), 'no recipient').toHaveCount(0);
        // the empty form (2026-12-17): its required fields that can be emptied (Occurred at, Recorded at — the others come set and
        // have no ✕), no subject, no body → Save is refused by the form and NOT ONE write leaves the browser (the guard)
        await form.clearPicker('occurred_at');
        await form.clearPicker('recorded_at');
        await form.saveButton.click();
        await expect(form.root.locator('.ant-form-item-explain-error').first(), 'the empty form names what is missing').toBeVisible({timeout: 10_000});
        testInfo.annotations.push({type: 'Communications — празна форма', description: (await form.root.locator('.ant-form-item-explain-error').allInnerTexts()).join('; ')});
        await page.waitForTimeout(2_000);
        guard('празна форма', () => false);
        await form.cancel();
        await grid.createButton.click();
        await form.waitOpen();
        await form.fill('subject', SUBJECT);
        await form.fill('body', 'QA: a note of the test, internal, nobody is told.');
        const created = page.waitForResponse(r => r.request().method() === 'POST' && r.url().includes('/api/') && !READS.test(r.url().split('/api')[1]?.split('?')[0] || ''), {timeout: 30_000});
        await form.saveButton.click();
        const res = await created;
        const body: any = await res.json().catch(() => ({}));
        entity = (res.url().split('/api/')[1] || '').split(/[/?]/)[0];
        id = body?.data?.id || body?.id || '';
        await page.waitForTimeout(3_000);
        if (!/communication/i.test(entity))
            throw new Error(`STOP — Communications (Save): the first write is not the note's record: ${writes.join('; ')} (${new Date().toISOString()}). Nothing retried.`);
        guard('Save', w => w === `POST /${entity}`);
        expect(id, `the note is created (${entity})`).toBeTruthy();
        testInfo.annotations.push({type: 'Communications — записът', description: `${entity} ${id}`});
        try {
            const read: any = await adminApi.read(entity, id);
            expect(read?.subject, 'the API: the subject').toBe(SUBJECT);
            expect(JSON.stringify(read?.base_type ?? read?.baseType), 'the API: a Note').toMatch(/note/i);
            expect(JSON.stringify(read?.direction), 'the API: Internal').toMatch(/internal/i);
            expect((read?.recipients || []).length, 'the API: no recipient').toBe(0);
            expect(JSON.stringify(read?.links || read), 'the API: linked to our listing').toContain(listing.id);
            await expect(grid.row(SUBJECT), 'the note in the listing\'s Communications').toBeVisible({timeout: 30_000});
            await grid.rowAction(grid.row(SUBJECT), /^\s*Edit\s*$/);
            const edit = new FormDrawer(page, /communication/i);
            await edit.waitOpen();
            await edit.fill('subject', `${SUBJECT} edited`);
            await edit.saveButton.click();
            await expect.poll(async () => (await adminApi.read<any>(entity, id))?.subject, {message: 'the API shows the edit', timeout: 30_000}).toBe(`${SUBJECT} edited`);
            await page.waitForTimeout(2_000);
            guard('Edit', w => w === `PUT /${entity}` || w === `PATCH /${entity}`);
            await grid.removeRow(grid.row(`${SUBJECT} edited`));
            await expect.poll(async () => !!(await adminApi.read(entity, id)), {message: 'the note is gone from the API', timeout: 30_000}).toBe(false);
            guard('Remove', w => w === `DELETE /${entity}`);
            id = '';
        } finally {
            if (id) {
                const gone = await adminApi.remove(entity, id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — the note „${SUBJECT}“ (${entity} ${id}) could not be removed: ${gone.message}. Not retried.`);
            }
        }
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
    // read + update, Booking Agent / Accountant / Housekeeper read only; the Revenue Manager only reads Rooms by design (563f75a3)
    for (const [role, edits] of [['manager', true], ['bookingAgent', false], ['accountant', false], ['housekeeper', false], ['revenueManager', false]] as const) {
        test(`rights: ${role} ${edits ? 'edits' : 'only reads'} Rooms`, async ({page, signInAs}) => {
            await signInAs(role);
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'rooms');
            await expect(page.getByText('QA Master bedroom').first(), `${role} sees our listing's rooms`).toBeVisible({timeout: 30_000});
            if (edits) await expect(rec.contentEdit, `${role} has Edit (its role: listing update)`).toBeVisible({timeout: 15_000});
            else await expect(page.locator('[data-test="listing-content-edit"]:visible'), `${role} has no Edit (its role: listing read only; the revenue manager: Rooms read only by design)`).toHaveCount(0);
            await rec.settle(15_000); // the page closed while it still reads aborts its fetch („Failed to fetch“ — trial 2026-12-16)
        });
    }
});
