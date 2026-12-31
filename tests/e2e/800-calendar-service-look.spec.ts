import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {BasePage} from '../helpers/page-objects/BasePage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridColumns, checkYesNoFilter, yesNoColumns} from '../helpers/checks';
import {pageForRole, pageOpensFor, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';
import type {QaRole} from '../fixtures/users';

/**
 * 800 — Other features › Settings › Calendar Service (group 11, approved by the QA person 2026-12-08): the fifteen pages, LOOK ONLY.
 * @qa-description: Calendar Service — само гледане: 15-те страници през менюто при администратора и ролите, колоните и изгледите, броят в таблицата сверен с API; Create, iCal и Distribution permission никога
 * @qa-level: regression
 *
 * Proves: the group Other features › Settings › Calendar Service holds the fifteen pages of inventory/navigation.json for the
 * administrator, and the role's pages for the manager, the revenue manager and the booking agent (the inventory's `roles` /
 * `refusedRoles`); each page opens through the menu without a refusal and is presentable; its columns and views are there; the
 * total the grid shows is the count the API gives for the account (every record carries our `tid` — read 2026-12-09, v1.0.63);
 * a grid with rows is sorted and filtered per column. The pages a role does not have are refused by their address, and the
 * roles without Calendar Service (accountant, team supervisor, housekeeper) are refused every page.
 * NEVER pressed: Create (the engine derives Daily view, Engine reservations … itself — question to the developer,
 * feedback/2026-12-08-1-0-63-calendar-service-create-on-engine-records.md; its state is only recorded), an iCal subscription
 * or export feed (reaches an outside calendar), a Distribution permission (publishes rates and content to the channels).
 * NOT ONE write leaves the browser (refuseWrites).
 * Creates: nothing. Needs: 003, 100 (the people of the roles); the counts grow with the account's listings and reservations.
 */
const BASE = '/ourFeatures/ourSettings/calendarService';
const GROUP = 'ourFeatures';
const NODES = ['ourSettings', 'calendarService'];

/** The fifteen pages (the look of 2026-12-09, v1.0.63): the API entity the grid reads, its columns and its views. */
const PAGES: {id: string; entity: string; columns: string[]; views?: string[]}[] = [
    {id: 'calWarnings', entity: 'calWarning', columns: ['name', 'kind', 'status', 'listing', 'unit', 'calReservation', 'raisedAt', 'detail', 'handledBy'], views: ['Acknowledged', 'Open', 'Resolved']},
    {id: 'icalSubscriptions', entity: 'icalSubscription', columns: ['name', 'listing', 'unit', 'url', 'syncPeriod', 'status', 'lastFailureReason', 'lastSuccessAt', 'blockCount'], views: ['Failing', 'Healthy', 'Off']},
    {id: 'icalExportFeeds', entity: 'icalExportFeed', columns: ['name', 'listing', 'unit', 'active', 'lastAccessedAt']},
    {id: 'availabilityDependencies', entity: 'availabilityDependency', columns: ['name', 'blockingListing', 'affectedListings', 'createdFrom']},
    {id: 'pricingDependencies', entity: 'pricingDependency', columns: ['name', 'targetListing', 'sourceListing', 'markup', 'createdFrom']},
    {id: 'ratePlans', entity: 'ratePlan', columns: ['name', 'listing', 'price', 'currency', 'pricingModel', 'baseOccupancy', 'maxOccupancy', 'defaultMinStay', 'defaultMaxStay', 'maxAdvancePeriod', 'timezone']},
    {id: 'calStretches', entity: 'calStretch', columns: ['name', 'kind', 'listing', 'unit', 'from', 'till', 'price', 'minNights', 'maxNights', 'closed', 'available', 'note'], views: ['Availability', 'Notes', 'Prices', 'Stay rules']},
    {id: 'calReservations', entity: 'calReservation', columns: ['name', 'reservation', 'confirmationCode', 'listing', 'unit', 'from', 'till', 'nights', 'statusCode', 'occupies', 'channelName'], views: ['Not occupying', 'Occupying']},
    {id: 'deferredWrites', entity: 'deferredWrite', columns: ['reference', 'name', 'kind', 'status', 'attempts', 'origin', 'correlationId', 'acceptedAt', 'appliedAt'], views: ['Applied', 'Failed', 'Waiting']},
    {id: 'engineAlerts', entity: 'engineAlert', columns: ['name', 'kind', 'status', 'subject', 'occurrences', 'firstRaisedAt', 'lastRaisedAt', 'detail'], views: ['Acknowledged', 'Closed', 'Open']},
    {id: 'dailyViews', entity: 'dailyView', columns: ['name', 'listing', 'date', 'state', 'reason', 'stateOverride', 'price', 'currency', 'minStay', 'maxStay', 'cta', 'ctd', 'computedAt']},
    {id: 'monthlyViews', entity: 'monthlyView', columns: ['name', 'listing', 'yearMonth', 'average', 'price', 'currency', 'nights', 'computedAt']},
    {id: 'websiteStatsList', entity: 'websiteStats', columns: ['name', 'listing', 'minPrice', 'minPriceDate', 'monthlyPrice', 'monthlyStayFrom', 'monthlyStayTill', 'firstAvailableDate', 'currency', 'computedAt']},
    {id: 'distributionPermissions', entity: 'distributionPermission', columns: ['name', 'calendarServiceEnabled', 'contentServiceEnabled', 'stoppedByPlatform', 'changedBy', 'changedAt']},
    {id: 'icalBlocks', entity: 'icalBlock', columns: ['name', 'subscription', 'listing', 'unit', 'externalId', 'from', 'till']}
];
const ALL = PAGES.map(p => p.id);
/** inventory/navigation.json: the booking agent is refused these; Distribution permissions is the administrator's alone. */
const NOT_FOR_BOOKING_AGENT = ['icalSubscriptions', 'icalExportFeeds', 'availabilityDependencies', 'pricingDependencies', 'deferredWrites', 'engineAlerts', 'websiteStatsList'];
const ADMIN_ONLY = ['distributionPermissions'];
const ROLES: Partial<Record<QaRole, string[]>> = {
    manager: ALL.filter(id => !ADMIN_ONLY.includes(id)),
    revenueManager: ALL.filter(id => !ADMIN_ONLY.includes(id)),
    bookingAgent: ALL.filter(id => !ADMIN_ONLY.includes(id) && !NOT_FOR_BOOKING_AGENT.includes(id))
};
/** The roles without Calendar Service at all (inventory: not in the group's roles) — made by 100 (the property manager comes with the listings, 2xx, and is not on every account). */
const WITHOUT: QaRole[] = ['accountant', 'teamSupervisor', 'housekeeper'];
/** Sorting and filtering per column: the pages with rows (a sort of Daily view reads 300 000 rows — once per column is enough). */
const GRID_CHECKED = ['ratePlans', 'calStretches', 'calReservations', 'dailyViews', 'monthlyViews', 'websiteStatsList'];

/** The pages of Calendar Service in the live menu (Other features › Settings › Calendar Service unfolded as a person does). */
const calendarServiceMenu = async (page: import('@playwright/test').Page): Promise<string[]> => {
    const sidebar = new Sidebar(page);
    await sidebar.openGroup(GROUP);
    await sidebar.openItem(NODES);
    await expect(sidebar.submenu.locator(`a[href*="${BASE}/"], [data-test] a[href*="${BASE}/"]`).first(), 'Calendar Service unfolds').toBeVisible({timeout: 20_000});
    const ids = await sidebar.submenu.locator('[data-test]').evaluateAll((els, base) => els
        .filter(e => ((e.getAttribute('href') || e.querySelector('a')?.getAttribute('href') || '').includes(`${base}/`)))
        .map(e => e.getAttribute('data-test') || ''), BASE);
    // 1.0.123: „every group opens a page when you click it“ — the nested group's own row („calendarService“) now links to the
    // group's page under BASE: it is the group, not one of its pages (the trial of 2026-12-30)
    return [...new Set(ids.filter(id => id && !NODES.includes(id)))];
};

test.describe('800 calendar service — the fifteen pages, look only', () => {
    test.setTimeout(1_500_000);

    // the sorting and filtering per column are the three tests after this one (point В, 2026-12-11)
    test('administrator: Calendar Service holds the fifteen pages; each opens, is presentable, its columns, views and total (= the API count) are there; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        await test.step('the menu: Other features › Settings › Calendar Service holds the fifteen pages', async () => {
            expect((await calendarServiceMenu(page)).sort(), 'the pages of Calendar Service for the administrator').toEqual([...ALL].sort());
        });
        const creates: string[] = [];
        for (const p of PAGES) {
            await test.step(`${p.id}: opens through the menu, is looked at, its total is the API count`, async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup(GROUP);
                await sidebar.openItem([...NODES, p.id]);
                await expect(page).toHaveURL(new RegExp(`${BASE}/${p.id}(\\?|$)`));
                const base = new BasePage(page);
                await base.settle(20_000);
                await expect(base.notFound, `${p.id}: not refused`).toHaveCount(0);
                const grid = new GridPage(page, p.entity);
                await grid.waitLoaded();
                await grid.clearFilters();
                expectPresentable(await probePage(page, testInfo, `calendar-service-${p.id}`));
                const keys = (await grid.columns()).map(c => c.key);
                for (const c of p.columns) expect.soft(keys, `${p.id}: the column „${c}“`).toContain(c);
                if (p.views) {
                    const views = await grid.viewNames();
                    for (const v of p.views) expect.soft(views.map(n => n.trim()), `${p.id}: the view „${v}“`).toContain(v);
                }
                // the total the grid shows against the API, read right after it (nothing else writes in the account meanwhile)
                const shown = await grid.total();
                const counted = await adminApi.count(p.entity);
                testInfo.annotations.push({type: `${p.id} — брой`, description: `таблица ${shown}, API ${counted}`});
                expect.soft(shown, `${p.id}: the grid's total is the API count of ${p.entity}`).toBe(counted);
                // Create: its state only — never pressed (the question of 2026-12-08)
                if (await grid.createButton.count() && await grid.createButton.isVisible()) creates.push(p.id);
            });
        }
        testInfo.annotations.push({type: 'Create (не е натиснат)', description: `${creates.length} от ${ALL.length}: ${creates.join(', ')}`});
        expect(refused, 'nothing was written while the pages were looked at').toEqual([]);
    });

    // The grid checks of the pages with rows, ONE TEST PER KIND (point В, the QA person, 2026-12-11): each kind is its own bug —
    // the sort by character code (QA-693), the number filter that leaves out its upper bound (QA-690), the Yes / No filters
    // speaking `yesNo._0` / `_1` (seen at QA-673) — so each has its own signature and one never hides another.
    const gridOf = async (page: import('@playwright/test').Page, p: typeof PAGES[number]) => {
        const grid = new GridPage(page, p.entity);
        await grid.goto(`${BASE}/${p.id}`);
        await expect(page).toHaveURL(new RegExp(`${BASE}/${p.id}(\\?|$)`));
        await grid.waitLoaded();
        await grid.clearFilters();
        return grid;
    };
    const KINDS: {kind: 'sort' | 'filter' | 'yesNo'; title: string}[] = [
        {kind: 'sort', title: 'administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written'},
        {kind: 'filter', title: 'administrator: every column filter of the Calendar Service pages with rows keeps the rows of its value (the number ranges included); nothing is written'},
        {kind: 'yesNo', title: 'administrator: the Yes / No filters of the Calendar Service pages speak Yes / No and filter; nothing is written'},
    ];
    for (const {kind, title} of KINDS) {
        test(title, async ({page, signInAs}, testInfo) => {
            const refused = await refuseWrites(page);
            await signInAs('admin');
            for (const p of PAGES.filter(x => GRID_CHECKED.includes(x.id))) {
                await test.step(`${p.id}: ${kind === 'sort' ? 'every column sorts' : kind === 'filter' ? 'every column filters' : 'the Yes / No filters'}`, async () => {
                    const grid = await gridOf(page, p);
                    // the Yes / No columns (Occupies nights, Closed, Available …) by their own check: the generic one picks the
                    // FIRST option when „Yes“ is not offered (trial 2026-12-09: „No“ left after „Yes“)
                    const yesNo = await yesNoColumns(grid);
                    const keys = (await grid.columns()).map(c => c.key);
                    // the Currency column: the server sorts by the code (BRL, CHF …), the screen shows the sign (R$, CHF …) — a
                    // question for the developer (the QA person, 2026-12-30), not a verdict: its sort is recorded, not checked
                    const currency = keys.filter(k => /currency/i.test(k));
                    if (kind === 'sort' && currency.length) testInfo.annotations.push({type: 'чака програмиста', description: `${p.id}: ${currency.join(', ')} — сървърът подрежда по кода (BRL), екранът показва знака (R$); въпрос към програмиста (30.12) — сортирането не се проверява до отговора`});
                    if (kind === 'sort') await checkGridColumns(grid, testInfo, {skipFilter: keys, skipSort: currency});
                    if (kind === 'filter') await checkGridColumns(grid, testInfo, {skipSort: keys, skipFilter: yesNo});
                    if (kind === 'yesNo') for (const key of yesNo) await checkYesNoFilter(grid, testInfo, p.id, key);
                });
            }
            expect(refused, 'nothing was written while the grids were sorted and filtered').toEqual([]);
        });
    }

    test('the records are the account\'s: every page\'s sample carries our tid', async ({adminApi}) => {
        // a derived record of another account would be a leak (the documents' categories, 2026-12-08) — read, never created
        const ours = (await adminApi.search<any>('distributionPermission', {size: 1}))[0];
        expect(ours, 'the account has its Distribution permission (seeded with the account)').toBeTruthy();
        const tid = String(ours.tid?.[0] || '');
        expect(tid, 'the Distribution permission names the account').not.toBe('');
        for (const p of PAGES) {
            for (const r of await adminApi.search<any>(p.entity, {size: 20}))
                expect.soft((r.tid || []).map(String), `${p.entity} ${r.id}: carries the account's tid`).toContain(tid);
        }
    });

    for (const [role, expected] of Object.entries(ROLES) as [QaRole, string[]][]) {
        test(`${role}: Calendar Service holds the role's ${expected.length} pages; each opens; the others are refused by address`, async ({page, signInAs}, testInfo) => {
            const refused = await refuseWrites(page);
            await signInAs(role);
            expect((await calendarServiceMenu(page)).sort(), `the pages of Calendar Service for ${role}`).toEqual([...expected].sort());
            const creates: string[] = [];
            for (const p of PAGES) {
                const seen = await pageForRole(page, `${BASE}/${p.id}`, p.entity);
                expect.soft(seen.opens, `${role}: ${p.id} ${expected.includes(p.id) ? 'opens' : 'is refused'}`).toBe(expected.includes(p.id));
                if (seen.canCreate) creates.push(p.id);
            }
            testInfo.annotations.push({type: `${role} — Create (не е натиснат)`, description: creates.join(', ') || 'няма'});
            expect(refused, 'nothing was written').toEqual([]);
            await signOut(page);
        });
    }

    for (const role of WITHOUT) {
        test(`${role}: no Calendar Service — every page is refused by its address`, async ({page, signInAs}) => {
            const refused = await refuseWrites(page);
            await signInAs(role);
            for (const id of ALL) expect.soft(await pageOpensFor(page, `${BASE}/${id}`), `${role}: ${id} is refused`).toBe(false);
            expect(refused, 'nothing was written').toEqual([]);
            await signOut(page);
        });
    }
});
