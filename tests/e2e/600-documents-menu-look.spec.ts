import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {BasePage} from '../helpers/page-objects/BasePage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridColumns} from '../helpers/checks';
import {pageOpensFor, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';
import type {QaRole} from '../fixtures/users';

/**
 * 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
 * @qa-description: Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)
 * @qa-level: regression
 *
 * Proves: the menu group Other features › Documents (since 1.0.48 — the inventory still has the old Settings pages, QA-610/611,
 * 658–661 „чака inventory“, so this spec takes the live menu, not inventory/navigation.json) holds exactly the expected pages
 * for the administrator, and for the manager, the revenue manager, the booking agent and the accountant; each page opens
 * through the menu, without a refusal, is presentable; a grid's columns are there (sorted and filtered where it has rows);
 * the views of Expected documents and Error reports are there; Add documents shows its drop zone — Browse files and Upload
 * folder are READ by state, NEVER pressed: an uploaded document is classified and read by the AI, paid from the AI credit
 * (1.0.57) — no upload until the developer answers (the QA person, 2026-12-08). NOT ONE write leaves the browser.
 * Every Yes / No column (Is contract, Active, Required …): its filter speaks Yes / No and its Yes leaves only Yes rows
 * (1.0.62: `yesNo._0` / `yesNo._1`, and the rows stayed mixed); Document categories: a category counts only our documents — we have none, so
 * every count is 0 (1.0.62: Management agreement „48 documents“, Vendor service contract „12“ — another account's?).
 * The split by role (10 / 6 pages) is the live menu of 1.0.62; whether it is intended is asked
 * (feedback/2026-12-08-1-0-62-inventory-for-the-documents-menu.md). A page hidden from a role's menu is refused by its address.
 * Document categories (its own test, 2026-12-15): every category's Document count = the documents of OUR account by the API, in
 * the grid too.
 * Creates: nothing. Needs: 003, 100 (the people of the roles).
 */
const BASE = '/ourFeatures/documentManagement';
const GROUP = 'ourFeatures';
const NODE = 'documentManagement';
/** The ten pages and what each shows (the look of 2026-12-08, v1.0.62). */
/** `entity`: the API the grid reads (`GET /api/<entity>/search`, the look of 2026-12-08) — the sort waits for it. */
const PAGES: {id: string; entity: string; grid: boolean; columns: RegExp[]; views?: RegExp[]}[] = [
    {id: 'documents', entity: 'document', grid: true, columns: [/^NAME$/i, /^CATEGORY$/i, /^PROCESSING STATUS$/i, /^AI CONFIDENCE$/i, /^SUMMARY$/i, /^DATE CREATED$/i]},
    {id: 'documentExpectations', entity: 'documentExpectation', grid: true, columns: [/^EXPECTED DOCUMENT$/i, /^COUNTERPARTY$/i, /^DOCUMENT TYPE$/i, /^REPORTING PERIOD$/i, /^STATUS$/i, /^RECEIVED DOCUMENT$/i],
        views: [/^Awaiting receipt$/, /^Delayed$/, /^Suspected missing$/, /^Received$/, /^Removed from missing$/]},
    {id: 'documentErrorReports', entity: 'documentErrorReport', grid: true, columns: [/^ERROR REPORT$/i, /^STATUS$/i, /^DOCUMENT$/i, /^FIELD$/i, /^CORRECT VALUE$/i, /^REPORTED BY$/i],
        views: [/^Reported$/, /^Confirmed$/, /^Rejected$/, /^Withdrawn$/]},
    {id: 'filesAndFolders', entity: 'filesAndFolders', grid: true, columns: [/^NAME$/i, /^CATEGORY$/i, /^FILE SIZE$/i, /^DATE CREATED$/i]},
    {id: 'contracts', entity: 'document', grid: true, columns: [/^NAME$/i, /^CATEGORY$/i, /^PROCESSING STATUS$/i]},
    {id: 'contractLifecycle', entity: 'document', grid: false, columns: []},
    {id: 'contractStatuses', entity: 'contractStatus', grid: true, columns: [/^NAME$/i, /^ACTIVE$/i, /^REQUIRED$/i]},
    {id: 'documentCategories', entity: 'documentCategory', grid: true, columns: [/^NAME$/i, /^DOCUMENT COUNT$/i, /^IS CONTRACT$/i, /^ACTIVE$/i]},
    // the type's column is „Field type“ since build-config 1.0.316 (2026-12-09: „Hostify type“ renamed) — QA-740
    {id: 'documentCustomFields', entity: 'gridCustomField', grid: true, columns: [/^NAME$/i, /^FIELD TYPE$/i, /^PLACEHOLDER KEY$/i, /^REQUIRED$/i, /^AI SIGNIFICANT$/i]},
    {id: 'documentRelations', entity: 'documentRelation', grid: true, columns: [/^SOURCE DOCUMENT$/i, /^TARGET DOCUMENT$/i, /^RELATION TYPE$/i, /^STATUS$/i]}
];
const ALL = PAGES.map(p => p.id);
const CONTRACT_PAGES = ['contracts', 'contractLifecycle', 'contractStatuses', 'documentCategories'];
const ROLES: Record<Exclude<QaRole, 'admin' | 'propertyManager' | 'teamSupervisor' | 'housekeeper' | 'maintenanceTechnician'>, string[]> = {
    manager: ALL,
    accountant: ALL,
    revenueManager: ALL.filter(id => !CONTRACT_PAGES.includes(id)),
    bookingAgent: ALL.filter(id => !CONTRACT_PAGES.includes(id))
};

/** The columns whose every shown value is Yes or No (a filterable Yes / No column), from the rows on the page. */
const yesNoColumns = async (grid: GridPage): Promise<string[]> => {
    const keys: string[] = [];
    for (const c of await grid.columns()) {
        if (!c.filterable) continue;
        const cells = (await grid.cellTexts(c.key)).filter(Boolean);
        if (cells.length && cells.every(v => v === 'Yes' || v === 'No')) keys.push(c.key);
    }
    return keys;
};

/** A Yes / No column's filter speaks Yes / No (not a translation key) and its Yes leaves only Yes rows; cleared after. */
const yesNoFilter = async (grid: GridPage, testInfo: import('@playwright/test').TestInfo, pageId: string, key: string) => {
    await test.step(`${pageId}: the filter „${key}“ offers Yes and No, and Yes leaves only Yes`, async () => {
        const options = await grid.filterOptions(key);
        testInfo.annotations.push({type: `${pageId} › ${key} — филтър`, description: options.join('; ') || 'No data'});
        // the filter lists the values the rows hold — Contract statuses › Active: every status is active, „Yes“ alone; Required:
        // „No“ alone (QA-673) — so every value it offers is Yes or No, and it offers one at least
        const labels = options.map(o => o.replace(/\s*\(\d+\)$/, ''));
        expect.soft(labels.length ? labels.filter(l => l !== 'Yes' && l !== 'No') : ['(no value)'], `${pageId}: the filter „${key}“ speaks Yes / No (not a translation key)`).toEqual([]);
        // „Yes“ by its label, or by the key the untranslated list shows for it (yesNo._1 — 10 contracts of 10 „Yes“, the look of 2026-12-08);
        // a list without it (every row No — Contract statuses › Required) has no Yes to filter by
        const yes = options.some(o => /^Yes\b/.test(o)) ? /^Yes\b/ : options.some(o => /yesNo\._1/.test(o)) ? /yesNo\._1/ : null;
        if (!yes) {
            testInfo.annotations.push({type: `${pageId} › ${key}`, description: 'филтърът няма стойност „Да“ (всички редове са „Не“) — филтриране по „Да“ не се проверява'});
            return;
        }
        try {
            const sent = await grid.applyFilterOption(key, yes);
            expect.soft(sent, `${pageId}: the filter „${key} = Yes“ asks the server (a search request)`).toBe(true);
            const left = await grid.cellTexts(key);
            expect.soft(left.length, `${pageId}: rows left after „${key} = Yes“`).toBeGreaterThan(0);
            expect.soft(left.filter(c => c !== 'Yes'), `${pageId}: after „${key} = Yes“ only Yes rows are left`).toEqual([]);
        } finally {
            // the filter lives in the user's saved view: never left for the next spec
            await grid.clearFilters();
        }
    });
};

/** The pages of the Documents group in the live menu (the group unfolded through the bar, as a person does). */
const documentsMenu = async (page: import('@playwright/test').Page): Promise<string[]> => {
    const sidebar = new Sidebar(page);
    await sidebar.openGroup(GROUP);
    await sidebar.openItem([NODE]);
    await expect(sidebar.item('documents'), 'the group Documents unfolds').toBeVisible({timeout: 20_000});
    const ids = await sidebar.submenu.locator('[data-test]').evaluateAll((els, base) => els
        .filter(e => ((e.getAttribute('href') || e.querySelector('a')?.getAttribute('href') || '').includes(`${base}/`)))
        .map(e => e.getAttribute('data-test') || ''), BASE);
    // 1.0.123: „every group opens a page when you click it“ — the group's own row („documentManagement“) now links to the
    // group's page under BASE: it is the group, not one of its pages (the night of 2026-12-30, QA-798–802; the same as 800)
    return [...new Set(ids.filter(id => id && id !== NODE))];
};

test.describe('600 documents — menu and pages, look only', () => {
    test.setTimeout(900_000);

    test('administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        await test.step('the menu: Other features › Documents holds the ten pages', async () => {
            expect((await documentsMenu(page)).sort(), 'the pages of Documents for the administrator').toEqual([...ALL].sort());
        });
        for (const p of PAGES) {
            await test.step(`${p.id}: opens through the menu and is looked at`, async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup(GROUP);
                await sidebar.openItem([NODE, p.id]);
                await expect(page).toHaveURL(new RegExp(`${BASE}/${p.id}(\\?|$)`));
                const base = new BasePage(page);
                await base.settle(20_000);
                await expect(base.notFound, `${p.id}: not refused`).toHaveCount(0);
                expectPresentable(await probePage(page, testInfo, `documents-${p.id}`));
                if (!p.grid) return;
                const grid = new GridPage(page, p.entity);
                await grid.waitLoaded();
                const labels = (await grid.columns()).map(c => c.label || c.key);
                for (const c of p.columns) expect.soft(labels.some(l => c.test(l.trim())), `${p.id}: the column ${c}`).toBe(true);
                if (p.views) {
                    const views = await grid.viewNames();
                    for (const v of p.views) expect.soft(views.some(n => v.test(n.trim())), `${p.id}: the view ${v}`).toBe(true);
                }
                // documents / contracts carry a column per document field: their sorting waits for documents of our own (604)
                if (p.id === 'documents' || p.id === 'contracts') return;
                // the Yes / No columns get their own check (yesNoFilter): the generic filter takes the FIRST option when „Yes“
                // is not offered — on 1.0.62 the options are the untranslated `yesNo._0` / `yesNo._1`
                const yesNo = await yesNoColumns(grid);
                await checkGridColumns(grid, testInfo, {skipFilter: [...yesNo, ...(p.id === 'documentCustomFields' ? ['index'] : [])]});
                for (const key of yesNo) await yesNoFilter(grid, testInfo, p.id, key);
                // Index: its own soft check — the generic filter stops hard on an empty list, and the steps after it would not run
                if (p.id === 'documentCustomFields') {
                    const options = await grid.filterOptions('index');
                    testInfo.annotations.push({type: 'Index — филтър', description: options.join('; ') || 'No data'});
                    expect.soft(options.some(o => /document/i.test(o)), 'the filter „Index“ offers the index of the fields (document), not „No data“').toBe(true);
                }
            });
        }
        await test.step('Add documents: the drop zone is there; Browse files and Upload folder are read, never pressed (the AI credit)', async () => {
            const base = new BasePage(page);
            await base.goto(`${BASE}/documents/documentUpload`);
            await base.settle(20_000);
            expectPresentable(await probePage(page, testInfo, 'documents-upload'));
            await expect(page.getByText(/Drag documents here, or browse/i).first(), 'the drop zone').toBeVisible({timeout: 20_000});
            for (const name of [/Browse files/, /Upload folder/])
                await expect(page.getByRole('button', {name}).first(), `${name} is there (never pressed)`).toBeVisible();
        });
        expect(refused, 'nothing was written while the pages were looked at').toEqual([]);
    });

    // its own test, so its failure is its own bug (the QA person, 2026-12-15 — it was a soft error inside the administrator's test,
    // behind QA-673, and never got a number): HIGH, another account's data (feedback/2026-12-08-1-0-62-document-categories-count-documents-of-other-accounts.md)
    test('Document categories: every category counts exactly the documents of OUR account (API), in the grid too', async ({page, signInAs, adminApi}) => {
        const refused = await refuseWrites(page);
        // our documents by category, read through the API (the account's own — the search is the account's)
        const total = await adminApi.count('document');
        expect(total, 'the documents of the account fit one page of the API (100) — else count per category').toBeLessThanOrEqual(100);
        const ours = new Map<string, number>();
        // a document's `category` is a LIST of categories ([{id: 'management_agreement', …}] — read 2026-12-23 on 1.0.107; the
        // test read `category.id` of the list and counted every document under „[object Object]“: QA-703 looked back, it was not)
        for (const d of await adminApi.search<any>('document', {size: 100})) {
            for (const cat of [d.category ?? []].flat()) {
                const c = String(cat?.id ?? cat ?? '');
                if (c) ours.set(c, (ours.get(c) || 0) + 1);
            }
        }
        const categories = await adminApi.search<any>('documentCategory', {size: 100});
        expect(categories.length, 'the categories are read').toBeGreaterThan(0);
        const wrong = categories.filter(c => Number(c.documentCount || 0) !== (ours.get(String(c.id)) || 0))
            .map(c => `${c.name_en || c.name || c.id}: ${Number(c.documentCount || 0)} (ours ${ours.get(String(c.id)) || 0})`);
        expect.soft(wrong, 'Document count of a category = the documents of OUR account (API) — another account’s documents counted? (feedback/2026-12-08-1-0-62-document-categories-count-documents-of-other-accounts.md)').toEqual([]);
        await signInAs('admin');
        const grid = new GridPage(page, 'documentCategory');
        await grid.goto(`${BASE}/documentCategories`);
        await grid.waitLoaded();
        await grid.clearFilters();
        // each category the API counts wrongly, and one it counts rightly, looked up in the grid by its name (the grid is paged)
        const look = [...categories.filter(c => Number(c.documentCount || 0) !== (ours.get(String(c.id)) || 0)), categories[0]];
        const shown: string[] = [];
        for (const c of look) {
            const name = String(c.name_en || c.name || '');
            await grid.filterByText('name', name);
            const names = await grid.cellTexts('name');
            const counts = await grid.cellTexts('documentCount');
            const i = names.findIndex(n => n.trim() === name);
            expect(i, `the category „${name}“ is in the grid`).toBeGreaterThanOrEqual(0);
            const n = Number((counts[i].match(/\d+/) || ['NaN'])[0]);
            if (n !== (ours.get(String(c.id)) || 0)) shown.push(`${name}: ${n} (ours ${ours.get(String(c.id)) || 0})`);
            await grid.clearColumnFilter('name');
        }
        expect.soft(shown, 'the grid shows for each category the documents of OUR account').toEqual([]);
        expect(refused, 'nothing was written').toEqual([]);
    });

    for (const [role, expected] of Object.entries(ROLES)) {
        test(`${role}: the Documents group holds the role's ${expected.length} pages; each opens; the hidden ones are refused by address`, async ({page, signInAs}) => {
            const refused = await refuseWrites(page);
            await signInAs(role as QaRole);
            expect((await documentsMenu(page)).sort(), `the pages of Documents for ${role}`).toEqual([...expected].sort());
            for (const id of ALL)
                expect.soft(await pageOpensFor(page, `${BASE}/${id}`), `${role}: ${id} ${expected.includes(id) ? 'opens' : 'is refused'}`).toBe(expected.includes(id));
            expect(refused, 'nothing was written').toEqual([]);
            await signOut(page);
        });
    }
});
