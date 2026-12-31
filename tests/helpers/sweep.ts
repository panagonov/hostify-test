import {expect, type Browser, type BrowserContext, type Page, type TestInfo} from '@playwright/test';
import {probePage, expectPresentable, type ProbeResult} from './probe';
import {Sidebar, MENU_CHROME} from './page-objects/Sidebar';
import {LoginPage} from './page-objects/LoginPage';
import {credentialsOf, type SignInWho} from './fixtures';
import {clicksFor, type NavPage} from './navigation';
import {waitForPageData} from './settle';
import {checkGridLayout} from './checks';
import {GridPage} from './page-objects/GridPage';
import {ThemeSwitch} from './page-objects/ThemeSwitch';
import {sharedPages} from './gridState';

/**
 * The differences between inventory/navigation.json (generated 2026-11-05) and the live menu that wait for the
 * developers' `npm run inventory` (the QA person, 2026-11-10): reported as „чака inventory“, never red. Delete an
 * entry when the inventory is regenerated — the test then judges it like any other page.
 */
/** Menu points the application hides ON PURPOSE while their feature is off — declined „по замисъл“ by the developer. 010 leaves
 *  them out with this reason (the night of 2026-12-21 failed on both again; the morning review found the declined bugs). */
export const HIDDEN_BY_DESIGN: Record<string, string> = {
    bookingOptimizer: 'Reporting › Booking optimizer — скрита, докато таблото на Booking.com е изключено (QA-55, отхвърлен: по замисъл)',
    pricingPromotions: 'Pricing › Promotions — скрита без сезонни промоции на акаунта (QA-65, отхвърлен: по замисъл)'
};

export const AWAITING_INVENTORY: Record<string, string> = {
    // in the inventory, not on the live menu
    reviewsMenu: 'Reviews', reviews: 'Reviews', airbnbReviewsMenu: 'Reviews', airbnbReviewsDashboard: 'Reviews',
    airbnbReviews: 'Reviews', airbnbReviewListings: 'Reviews', airbnbTripIssues: 'Reviews',
    bookingComReviewsMenu: 'Reviews', bookingComReviewsDashboard: 'Reviews', bookingComReviews: 'Reviews',
    bookingComReviewListings: 'Reviews', vrboReviewsMenu: 'Reviews', vrboReviewsDashboard: 'Reviews', vrboReviews: 'Reviews',
    vrboReviewListings: 'Reviews', internalReviewsMenu: 'Reviews', internalReviewsDashboard: 'Reviews', internalReviews: 'Reviews',
    bookingOptimizer: 'Reporting › Booking optimizer', pricingPromotions: 'Pricing › Promotions',
    // 1.0.25: the first icon of the menu (the home page) is gone — the logo opens /app/dashboards, as before
    dashboards: 'Dashboard (1.0.25: не е в менюто, логото го отваря)',
    // on the live menu, not in the inventory
    supportAgents: 'Platform Admin › Support people', alerts: 'Alerts',
    // 1.0.19: the AI pages of the menu (the inventory of 2026-11-05 predates them)
    checkFindings: 'AI › Check findings (1.0.19)', listingBenchmarks: 'AI › Listing benchmarks (1.0.19)',
    conversationScores: 'AI › Conversation scores (1.0.19)', aiUsages: 'AI › AI usage (1.0.19)',
    // 1.0.25: Settings › Dashboards (the inventory gives dashboardDefinitions to the super administrator only)
    dashboardDefinitions: 'Settings › Dashboards (1.0.25)',
    // 1.0.22: Platform logs › Assistant journal — on the menu only; never opened (navigation.ts → NEVER_OPEN)
    assistantTurnLogs: 'Platform logs › Assistant journal (1.0.22, не се отваря)',
    // 1.0.38: the documents' pages — on the menu of manager, revenue manager, booking agent and accountant (1.0.42), not in
    // the inventory of 2026-11-26 (QA-560–563, declined „чака inventory“ by the QA person 2026-11-30; whether these roles
    // should see them is asked in feedback/2026-11-26-1-0-29-inventory-…)
    documentErrorReports: 'documentErrorReports (1.0.38, не е в inventory)', documentExpectations: 'documentExpectations (1.0.38, не е в inventory)',
    // 1.0.9x (no release note): Platform Settings › Revenue formulas left the console — the API answers 403 „Revenue formulas
    // are the account's own: a Platform Admin session neither sees nor changes them“; the account's Settings › Formulas is 509
    // (read 2026-12-21; the inventory of 2026-12-16 still lists it)
    revenueFormulas: 'Platform Settings › Revenue formulas (1.0.101: на акаунта — Settings › Formulas; не е в конзолата)'
};

/**
 * The live menu of a ROLE holds pages the inventory gives only to the super administrator (102 only — the same pages stay
 * swept for the super administrator by 008): the documents' family seen on 1.0.52 (the night of 2026-12-03) — manager and
 * accountant get all seven, revenue manager and booking agent documentManagement, filesAndFolders and documentRelations.
 * Reported as „чака inventory“, never red — a test fix, no bug (the QA person, 2026-12-04; like QA-560–563). Delete an
 * entry when the inventory is regenerated.
 */
export const AWAITING_INVENTORY_FOR_ROLES: Record<string, string> = {
    documentManagement: 'Documents (група; в inventory само за superAdmin)', filesAndFolders: 'Files and folders (само superAdmin в inventory)',
    contracts: 'Contracts (само superAdmin в inventory)', contractLifecycle: 'Contract lifecycle (само superAdmin в inventory)',
    contractStatuses: 'Contract statuses (само superAdmin в inventory)', documentCategories: 'Document categories (само superAdmin в inventory)',
    documentRelations: 'Document relations (само superAdmin в inventory)',
    // The inventory of 1.0.86 (2026-12-16) gives Recycle bin to the administrator alone — the manager cannot read the bin
    // (QA-704). 1.0.86 still offers it to the manager; the client of the next release does not. 705 checks it; delete the
    // entry once QA-704 is verified.
    recycleBin: 'Recycle bin (QA-704: до клиент 1.5.241 менюто я дава и на мениджъра — проверява го 705)'
};

/** Nodes of the bar that are not pages of the menu — defined by the Sidebar, which never presses them. */
export {MENU_CHROME};

/** The grids 1.0.10 names in its fix "actions sat in an extra column outside the grid's layout" — named in the report. */
export const LAYOUT_FIX_GRIDS = new Set(['securityGroups', 'customFields', 'icalSubscriptions', 'channelListings', 'syncActivities']);

export interface VisitOptions {
    /** the dark theme is on: no part of the page may stay light */
    dark?: boolean
    /** false: no probe screenshot (a one-test sweep photographs only its failing pages) */
    shot?: boolean
}

/**
 * The page sweep: ONE browser window per spec file (signing in before every page would cost more than the pages),
 * every page of the menu opened THROUGH THE MENU — the group in the bar, then the nodes of the submenu — and probed.
 * The spec hands this window to every test as its `page` (`test.use({page, context})`), so the automatic console
 * fixture listens on it per test and no blank window opens per test; a person watches one window the whole time.
 */
export class SweepSession {
    context!: BrowserContext;
    page!: Page;
    sidebar!: Sidebar;
    /** Who is signed in — part of every "how to reproduce". */
    who: SignInWho = 'admin';
    email = '';

    static async open(browser: Browser, who: SignInWho): Promise<SweepSession> {
        const s = new SweepSession();
        s.context = await browser.newContext({viewport: {width: 1600, height: 1000}, locale: 'en-GB'});
        s.page = await s.context.newPage();
        s.sidebar = new Sidebar(s.page);
        const {email, password} = credentialsOf(who);
        s.who = who;
        s.email = email;
        const login = new LoginPage(s.page);
        await login.navigate();
        await login.login(email, password);
        return s;
    }

    async close() {
        await this.context?.close();
    }

    /** The fixtures a sweep spec hands to its tests: the session's window as `page` and `context`. */
    static fixturesOf(get: () => SweepSession) {
        return {
            // a shared window: the grid-state guard must not send it to about:blank at a test's end (gridState.ts → sharedPages)
            page: async ({}: {}, use: (page: Page) => Promise<void>) => { sharedPages.add(get().page); await use(get().page); },
            context: async ({}: {}, use: (context: BrowserContext) => Promise<void>) => { await use(get().context); }
        };
    }

    /** Opens a menu page by clicking, waits for it to settle, probes it; the automatic console fixture judges the console. */
    async visit(nav: NavPage, testInfo: TestInfo, options: VisitOptions = {}): Promise<ProbeResult> {
        const {group, items} = clicksFor(nav);
        // the menu texts a person reads, collected as they are clicked — the "how to reproduce" of a failure
        const labels: string[] = [];
        const labelOf = async (locator: ReturnType<Sidebar['group']>) => ((await locator.first().innerText().catch(() => '')) || '').split('\n')[0].trim();
        await this.sidebar.openGroup(group);
        // the bar shows icons only: the group's text is the title of the submenu it opens (a page without one keeps its link text)
        labels.push(await labelOf(this.sidebar.submenuTitle) || await labelOf(this.sidebar.group(group)) || group);
        for (const id of items) labels.push(await labelOf(this.sidebar.item(id)) || id);
        if (items.length) await this.sidebar.openItem(items);
        await testInfo.attach('repro.json', {body: JSON.stringify({
            role: this.who, email: this.email, menu: labels, menuIds: nav.menuPath, url: `${this.page.url().split('/app/')[0]}${nav.path}`
        }), contentType: 'application/json'});
        // a page that only forwards (Pricing › Taxes → Fee templates filtered on its kind, Hostify M10-1) is judged where
        // it lands — any of the addresses the inventory knows for it
        const escape = (address: string) => address.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const expected = (nav.landsOn?.length ? nav.landsOn : [nav.path]).map(escape).join('|');
        await expect(this.page, `the URL of "${nav.id}"`).toHaveURL(new RegExp(`(${expected})(/|\\?|&|$)`), {timeout: 45_000});
        // the page is loaded when its DATA is on the screen (rows, cards, columns, widgets) or its "No data" indicator —
        // a page that shows neither within the time fails here, with the reason
        const state = await waitForPageData(this.page);
        const result = await probePage(this.page, testInfo, nav.id, {shot: options.shot});
        result.stats.rows = state.rows;
        result.stats.empty = state.empty ? 1 : 0;
        await testInfo.attach('page-data.json', {body: JSON.stringify({page: nav.id, ...state}), contentType: 'application/json'});
        // every grid keeps its columns in its layout (1.0.10): headers on an empty grid, the first row on a full one
        if (state.kind === 'grid') {
            const grid = new GridPage(this.page, nav.entity || nav.id);
            await checkGridLayout(grid);
            if (state.rows > 0) await expect.soft(grid.buttonsOutsideActions(grid.rows.first()), `${nav.id}: no button of the first row outside the actions column`).toHaveCount(0);
            if (LAYOUT_FIX_GRIDS.has(nav.id)) testInfo.annotations.push({type: 'grid-layout', description: `${nav.id}: one of the grids of the 1.0.10 fix — checked (${state.rows} row(s))`});
        }
        if (options.dark) {
            const light = await new ThemeSwitch(this.page).lightParts();
            expect.soft(light, `${nav.id}: no part of the page stays light in the dark theme`).toEqual([]);
        }
        expectPresentable(result);
        return result;
    }
}
