import {test, expect} from '../helpers/fixtures';
import {sharedSession} from '../helpers/sessions';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm, checkGridColumns, checkItemTabs, expectCreatedCount, idOfSaved} from '../helpers/checks';
import {rememberCreated} from '../helpers/state';
import {cleanupSpecRecords, untagOurListings, untagOurReservations} from '../helpers/cleanup';
import {adminCredentials} from '../helpers/env';
import {qaName} from '../fixtures/test-data';

/**
 * 110 — Settings › Listing tags: the first master-data page, and the TEMPLATE of a page spec.
 * @qa-description: Settings › Listing tags: форма, записи през формата, редакция и изтриване, сортиране и филтър по колони, табове, права по роли, броене
 *
 * Proves: the page opens through the menu and is presentable; the Create form has the fields the model gives it
 * (Tag required, Colour, Active ON by default, Description), refuses an empty save and cancels; three tags are
 * created through the form (one inactive) and appear in the grid; EVERY column sorts both ways and filters by a
 * value of the first row; a filter of Description by a WHOLE description leaves only its tag (taught by the QA person,
 * 2026-11-06); the Date created filter is a PERIOD picked in its calendar — today keeps the three tags, a period wholly
 * in the past and one that ends yesterday keep none, Clear filters and a reload bring them back (queued by the QA person,
 * 2026-11-09, after QA-70); the item page of a tag opens with its tabs; the account holds exactly the three tags.
 * Edit and delete through the form (the QA person, 2026-12-17): a fourth tag „QA Tag Fourth …“ created through the form; its row's
 * Edit refuses an emptied Tag; renamed, re-described and switched off — read back through the API; its row's Remove deletes it
 * (gone from the grid and the API; a delete refused is a STOP). It is not in the manifest: the count stays three.
 * Rights (the role settings read on 2026-12-17: listingTag „all“ — manager; „read“ — accountant, booking agent, revenue manager,
 * property manager; none — team supervisor, housekeeper, maintenance technician; the inventory: the page — admin, manager): the
 * manager opens the page through the menu, sees Create and the row's Edit and Remove of our tag (read, the menu closed); every
 * other role of 100 has no Create and does not see our tags at the page's address (what is shown is recorded).
 * Creates: listingTag ×3 (+1 removed in the spec). Needs: 003, 100 green.
 */
const SPEC = '110';
const ENTITY = 'listingTag';
const TAGS = [
    {name: qaName('Tag Sea view'), description: 'Listings with a view to the sea', active: true},
    {name: qaName('Tag Pet friendly'), description: 'Pets are welcome', active: true},
    {name: qaName('Tag Retired'), description: 'No longer offered', active: false}
];
const FOURTH = {name: qaName('Tag Fourth'), description: 'A tag edited and removed through the form'};

test.describe('110 settings › listing tags', () => {
    test.describe.configure({mode: 'serial'});
    test.setTimeout(300_000);

    // the spec's own records of an earlier run go first, so it can be run alone (the chain's cleanup is 002)
    test.beforeAll(async () => {
        const {email, password} = adminCredentials();
        const api = await sharedSession(email, password);
        try {
            // a tag on a listing and on the reservations that inherited it blocks the tag's removal (the night of 2026-12-16,
            // QA-747): the order (the QA person, 2026-12-17) — off our listings that are not archived → off our reservations → removed
            for (const t of (await api.search<any>(ENTITY, {searchTerm: 'QA Tag', size: 200})).filter(t => String(t?.name || '').startsWith('QA Tag'))) {
                await untagOurListings(api, t.id, SPEC);
                await untagOurReservations(api, t.id, SPEC);
            }
            await cleanupSpecRecords(api, ENTITY, SPEC, 'QA Tag');
        } finally { await api.dispose(); }
    });

    test('the page opens through the menu and the Create form behaves', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('settings');
        await sidebar.openItem(['listingTags']);
        await expect(page).toHaveURL(/\/app\/settings\/listingTags/);
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listing-tags'));
        await checkCreateForm(grid, testInfo, 'Create listing tag', {expectOn: ['active'], expectRequired: ['name']});
    });

    test('three tags are created through the form and appear in the grid', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/listingTags');
        await grid.waitLoaded();
        // the grid keeps its filters in the user's view across sessions: start from none, or an inactive tag stays hidden
        await grid.clearFilters();
        for (const tag of TAGS) {
            await test.step(`create "${tag.name}"`, async () => {
                const form = await grid.openCreate('Create listing tag');
                await form.fill('name', tag.name);
                await form.fill('description', tag.description);
                await form.setSwitch('active', tag.active);
                await form.saveAndClose();
                await grid.search(tag.name);
                await expect(grid.row(tag.name)).toBeVisible({timeout: 30_000});
                rememberCreated(ENTITY, {id: await idOfSaved(adminApi, ENTITY, tag.name), name: tag.name}, SPEC);
            });
        }
        await grid.clearFilters();
        expectPresentable(await probePage(page, testInfo, 'listing-tags-filled'));
    });

    test('every column sorts and filters; the item page opens with its tabs', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/listingTags');
        await checkGridColumns(grid, testInfo);
        await checkItemTabs(grid, grid.row(TAGS[0].name), testInfo);
    });

    // Taught by the QA person (feedback/2026-11-06-listing-tags-description-filter.md): the column filter of Description
    // with the WHOLE description of one tag shows other tags too — a filter by a phrase must leave only the rows that
    // contain it. Red on 1.0.5 (the search matches any word, "a" / "the" of the phrase hit "Pets are welcome").
    test('filtering the Description column by the whole description of one tag leaves only that tag', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/listingTags');
        await grid.waitLoaded();
        await grid.clearFilters();
        const phrase = TAGS[0].description;
        await test.step(`filter the column "Description" by the phrase "${phrase}" (its filter icon, the text box, Search)`, async () => {
            await grid.filterByText('description', phrase);
        });
        try {
            const left = await grid.cellTexts('description');
            expectPresentable(await probePage(page, testInfo, 'listing-tags-description-phrase-filter'));
            expect(left.length, `rows after filtering by "${phrase}"`).toBeGreaterThan(0);
            for (const cell of left) expect(cell, `a row left after filtering Description by "${phrase}"`).toContain(phrase);
        } finally {
            await grid.clearFilters();
        }
    });

    // Queued by the QA person (2026-11-09, after QA-70): the period filter of Date created was only recognised and
    // closed — never driven. The three tags were created today by this spec: a period of today keeps them, a period
    // wholly in the past and one that ends yesterday keep none of ours (the demo tags keep their own dates), Clear filters
    // and a reload bring them back.
    test('filtering Date created by a period: today keeps the three tags, past periods keep none of ours', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/listingTags');
        await grid.waitLoaded();
        await grid.clearFilters();
        const column = 'date_created';
        const today = new Date();
        const day = (offset: number, from = today) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
        const monthAgo = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const names = TAGS.map(t => t.name);
        try {
            await test.step(`the period ${GridPage.isoDay(today)} → ${GridPage.isoDay(today)} (today) keeps the three tags`, async () => {
                await grid.filterByPeriod(column, today, today);
                await expect(grid.filterTrigger(column), 'the filter icon of Date created shows the filter is on').toHaveClass(/active/);
                for (const name of names) await expect(grid.row(name), `"${name}" (created today) stays`).toBeVisible();
                for (const cell of await grid.cellTexts(column)) expect(GridPage.dayOf(cell), `a Date created left by the period of today: "${cell}"`).toBe(day(0).getTime());
                expectPresentable(await probePage(page, testInfo, 'listing-tags-date-created-today'));
            });
            // the account also holds the QA person's demo tags (2026-12-21) with their own dates: a past period hides OUR three
            // tags, and every row it leaves was created inside it — never „no row at all“
            const keepsOnly = async (from: Date, to: Date, what: string) => {
                for (const name of names) await expect(grid.row(name), `"${name}" (created today) is hidden by ${what}`).toBeHidden();
                const cells = await grid.cellTexts(column);
                for (const cell of cells) {
                    const d = GridPage.dayOf(cell);
                    expect(d !== null && d >= day(0, from).getTime() && d <= day(0, to).getTime(), `a Date created left by ${what} is inside it: "${cell}"`).toBe(true);
                }
                expect(await grid.total(), `the total of ${what} = its rows`).toBe(cells.length);
            };
            await test.step(`the period ${GridPage.isoDay(monthAgo)} → ${GridPage.isoDay(day(9, monthAgo))} (wholly in the past) keeps none of ours`, async () => {
                await grid.filterByPeriod(column, monthAgo, day(9, monthAgo));
                await keepsOnly(monthAgo, day(9, monthAgo), 'the period wholly in the past');
            });
            await test.step(`the period ${GridPage.isoDay(day(-30))} → ${GridPage.isoDay(day(-1))} (ends yesterday) keeps none of ours`, async () => {
                await grid.filterByPeriod(column, day(-30), day(-1));
                await keepsOnly(day(-30), day(-1), 'the period that ends yesterday');
            });
            await test.step('Clear filters of the column brings the three tags back', async () => {
                await grid.clearColumnFilter(column);
                await expect(grid.filterTrigger(column), 'the filter icon of Date created is off').not.toHaveClass(/active/);
                for (const name of names) await expect(grid.row(name), `"${name}" is back`).toBeVisible();
            });
            await test.step('a reload keeps no filter', async () => {
                await page.reload({waitUntil: 'domcontentloaded'});
                await grid.waitLoaded();
                await expect(grid.filterTrigger(column)).not.toHaveClass(/active/);
                for (const name of names) await expect(grid.row(name), `"${name}" after the reload`).toBeVisible();
            });
        } finally {
            // the filter lives in the user's saved view: a failed step must not leave it for the next test
            await grid.clearFilters();
        }
    });

    test('a fourth tag: Edit refuses an empty Tag, then renames it; Remove deletes it', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/listingTags');
        await grid.waitLoaded();
        await grid.clearFilters();
        const edited = `${FOURTH.name} edited`;
        let id = '';
        try {
            await test.step('created through the form', async () => {
                const form = await grid.openCreate('Create listing tag');
                await form.fill('name', FOURTH.name);
                await form.fill('description', FOURTH.description);
                await form.saveAndClose();
                id = await idOfSaved(adminApi, ENTITY, FOURTH.name);
            });
            await test.step('the row\'s Edit: an emptied Tag is refused', async () => {
                await grid.search(FOURTH.name);
                await grid.rowAction(grid.row(FOURTH.name), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, new RegExp(`listing tag|${FOURTH.name}`, 'i'));
                await form.waitOpen();
                expect(await form.valueOf('name'), 'Edit opens with the tag\'s name').toBe(FOURTH.name);
                await form.fill('name', '');
                await form.save();
                await expect(form.refusal, 'an emptied Tag is refused').toBeVisible({timeout: 15_000});
                await expect(form.root, 'the form stays open').toBeVisible();
                expect((await adminApi.read<any>(ENTITY, id))?.name, 'nothing saved: the name is still the old one').toBe(FOURTH.name);
                await form.fill('name', edited);
                await form.fill('description', 'Edited through the form');
                await form.setSwitch('active', false);
                await form.saveAndClose();
            });
            await test.step('the edit is read back through the API', async () => {
                const t: any = await adminApi.read(ENTITY, id);
                expect(t?.name, 'the new name').toBe(edited);
                expect(t?.description, 'the new description').toBe('Edited through the form');
                expect(t?.active, 'switched off').toBe(false);
            });
            await test.step('the row\'s Remove deletes it', async () => {
                await grid.clearFilters();
                await grid.search(edited);
                await grid.removeRow(grid.row(edited));
                await expect(grid.row(edited), 'the removed tag leaves the grid').toBeHidden({timeout: 30_000});
                if (await adminApi.read(ENTITY, id)) throw new Error(`STOP — listingTag "${edited}" (${id}) is still there after Remove (${new Date().toISOString()}). Not retried.`);
                id = '';
            });
        } finally {
            await grid.clearFilters();
            if (id) {
                const gone = await adminApi.remove(ENTITY, id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — listingTag (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
        }
    });

    test('rights: the manager sees Create and the row\'s Edit and Remove', async ({page, signInAs}) => {
        await signInAs('manager');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('settings');
        await sidebar.openItem(['listingTags']);
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        try {
            await expect(grid.createButton, 'the manager has Create').toBeEnabled({timeout: 15_000});
            await grid.search(TAGS[0].name);
            await expect(grid.row(TAGS[0].name), 'the manager sees our tag').toBeVisible({timeout: 30_000});
            const items = await grid.rowMenuItems(grid.row(TAGS[0].name));
            expect(items.join(' | '), 'the row offers Edit').toMatch(/\bEdit\b/);
            expect(items.join(' | '), 'the row offers Remove').toMatch(/\bRemove\b/);
        } finally {
            await grid.clearFilters();
        }
    });

    // one test per role: a fresh page each; the page is not in these roles' menu — its address is opened after the menu's
    // Listings (an address typed right after the sign-in leaves the page blank — the look of 2026-12-17)
    for (const role of ['revenueManager', 'bookingAgent', 'accountant', 'teamSupervisor', 'housekeeper', 'maintenanceTechnician'] as const) {
        test(`rights: ${role} has no Listing tags page`, async ({page, signInAs}, testInfo) => {
            await signInAs(role);
            const sidebar = new Sidebar(page);
            await sidebar.openGroup('listingsMenu');
            await sidebar.openItem(['listings']);
            const grid = new GridPage(page, ENTITY);
            await grid.waitLoaded();
            await grid.goto('/settings/listingTags');
            await grid.settle(15_000);
            await expect(grid.createButton, `${role}: no Create`).toBeHidden();
            await expect(page.getByText(TAGS[0].name), `${role}: our tags are not shown`).toHaveCount(0);
            const shown = (await page.locator('body').innerText()).match(/Error \d{3}|Page not found|Access denied|not allowed|permission/i);
            testInfo.annotations.push({type: `Listing tags — ${role}`, description: shown ? `вместо страницата: „${shown[0]}“` : 'празна страница'});
        });
    }

    test('the account holds exactly the tags this spec created', async ({adminApi}) => {
        await expectCreatedCount(adminApi, ENTITY, SPEC);
        expect(await adminApi.count(ENTITY, {searchTerm: 'QA Tag'}), 'listing tags named by this spec').toBe(TAGS.length);
    });
});
