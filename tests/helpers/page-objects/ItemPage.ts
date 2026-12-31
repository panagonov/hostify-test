import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';
import {FormDrawer} from './FormDrawer';

/** How a tab bar looks: the active tab's font, the ink bar under it, the frame of a tab (none for line tabs). */
export interface TabsStyle {
    /** "13.5px 500" */
    font: string
    /** "rgb(22, 127, 252) 2px" */
    ink: string
    /** the top border width of a tab: "0px" for line tabs, a width for the default card tabs */
    border: string
    /** the background of a tab: transparent for line tabs */
    background: string
}

/** The view tabs of the grids (Settings › Users, Platform Admin › Accounts), measured on 2026-11-10 (1.0.10): the
 *  reference for a record page whose grid has no view tabs (Settings › Listing tags). */
export const GRID_VIEW_TABS: TabsStyle = {font: '13.5px 500', ink: 'rgb(22, 127, 252) 2px', border: '0px', background: 'rgba(0, 0, 0, 0)'};

/**
 * The look of the application: `<html data-ui-variant="glass">` (1.0.103+; production shows Glass to everyone who never chose a
 * look since 2026-12-29 — the server's switch, read 2026-12-30, 1.0.125), else Default.
 */
export type UiVariant = 'default' | 'glass';
export const uiVariantOf = async (page: Page): Promise<UiVariant> =>
    (await page.evaluate(() => document.documentElement.getAttribute('data-ui-variant'))) === 'glass' ? 'glass' : 'default';

/** The same reference in Glass — Settings › Users, measured 2026-12-30 (1.0.125): „the saved views of a table and the tabs of a
 *  record are one rounded row with the chosen one in white“ (1.0.107) — a white tab, the Glass blue. */
export const GLASS_GRID_VIEW_TABS: TabsStyle = {font: '13.5px 500', ink: 'rgb(11, 92, 208) 2px', border: '0px', background: 'rgb(255, 255, 255)'};
export const gridViewTabsFor = (variant: UiVariant): TabsStyle => variant === 'glass' ? GLASS_GRID_VIEW_TABS : GRID_VIEW_TABS;

/** The sheet a record page stands on: white in Default (the 1.0.10 fix), the frosted glass sheet in Glass (2026-12-30, 1.0.125). */
export const RECORD_SHEET: Record<UiVariant, string> = {default: 'rgb(255, 255, 255)', glass: 'rgba(255, 255, 255, 0.52)'};

/** The style of the tab bar `bar` (an antd `.ant-tabs`) — compared between a record page and its grid (1.0.10). */
export const tabsStyleOf = async (bar: Locator): Promise<TabsStyle> => bar.evaluate(el => {
    const css = (e: Element | null) => e ? getComputedStyle(e) : null;
    const active = css(el.querySelector('.ant-tabs-tab-active .ant-tabs-tab-btn'));
    const ink = css(el.querySelector('.ant-tabs-ink-bar'));
    const tab = css(el.querySelector('.ant-tabs-tab'));
    return {
        font: active ? `${active.fontSize} ${active.fontWeight}` : '(no active tab)',
        ink: ink ? `${ink.backgroundColor} ${ink.height}` : '(no ink bar)',
        border: tab ? tab.borderTopWidth : '(no tab)',
        background: tab ? tab.backgroundColor : '(no tab)'
    };
});

/** What a record page looks like (1.0.10: "the white page with its head and tabs"). */
export interface RecordLook {
    /** the title's bottom and the tab bar's top, in px from the top of the window */
    titleBottom: number
    tabsTop: number
    /** the background of the page the record sits on: the nearest painted box around the tab bar */
    pageBackground: string
    tabs: TabsStyle
}

/**
 * The item page of a record (ItemController): a title and a tab bar (TabsBuilder renders `data-test="tab-<name>"`).
 */
export class ItemPage extends BasePage {
    readonly title: Locator;

    constructor(page: Page) {
        super(page);
        // ItemTitle renders an antd Typography.Title level 2; a project title component may render its own h1/h2 — and the
        // task's record page (Tasks › <task>, 1.0.43+) an h4 „T-000020 · <title>“ without `item-title` (docs/selectors.md →
        // Gaps, 2026-12-01): the h4 stays a fallback until the page carries the data-test
        this.title = page.locator('[data-test="item-title"], h2.ant-typography, h1.ant-typography, h4.ant-typography').first();
    }

    /** The record's tab bar (TabsBuilder) — no data-test yet (docs/selectors.md → Gaps: `item-tabs`). */
    get tabBar(): Locator {
        return this.page.locator('.ant-tabs.tabBuilder').or(this.page.locator('.ant-tabs').filter({has: this.page.locator('[data-test^="tab-"]')})).first();
    }

    /** The head, the background and the tabs of the record page. */
    async look(): Promise<RecordLook> {
        const tabs = await tabsStyleOf(this.tabBar);
        const titleBottom = await this.title.evaluate(e => Math.round(e.getBoundingClientRect().bottom));
        const box = await this.tabBar.evaluate(bar => {
            let e: HTMLElement | null = bar as HTMLElement;
            while (e && e !== document.body && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(e).backgroundColor)) e = e.parentElement;
            return {top: Math.round(bar.getBoundingClientRect().top), background: e ? getComputedStyle(e).backgroundColor : '(none)'};
        });
        return {titleBottom, tabsTop: box.top, pageBackground: box.background, tabs};
    }

    /**
     * The cards, dashboard widgets and grids of the open tab that stand edge to edge: closer than `margin` px to the
     * left or the right edge of the record page (the painted box around the tab bar). Described, never thrown.
     */
    async edgeToEdge(margin = 8): Promise<string[]> {
        return this.tabBar.evaluate((bar, margin) => {
            let page: HTMLElement | null = bar as HTMLElement;
            while (page && page !== document.body && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(page).backgroundColor)) page = page.parentElement;
            const edge = (page || bar).getBoundingClientRect();
            return Array.from((page || bar).querySelectorAll('.ant-card, .hydra-dashboard-widget, .ant-table-wrapper'))
                .filter(e => (e as HTMLElement).offsetParent !== null)
                .filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.left - edge.left < margin || edge.right - r.right < margin); })
                .slice(0, 5)
                .map(e => { const r = e.getBoundingClientRect(); return `${e.className.toString().split(' ')[0]} at ${Math.round(r.left - edge.left)}px from the left / ${Math.round(edge.right - r.right)}px from the right`; });
        }, margin);
    }

    /** The "Edit" button of the record's Info tab (1.0.31) — it opens the record's form. GAP: no data-test. */
    get editButton(): Locator {
        return this.page.locator('[data-test="item-edit"]').or(this.page.getByRole('button', {name: /^\s*(edit\s+)?Edit\s*$/})).first();
    }

    tab(name: string): Locator {
        return this.locator(`tab-${name}`);
    }

    /** The names of the tabs the page shows, in order. */
    async tabNames(): Promise<string[]> {
        return this.page.locator('[data-test^="tab-"]').evaluateAll(els =>
            els.filter(e => (e as HTMLElement).offsetParent !== null).map(e => (e.getAttribute('data-test') || '').slice(4)));
    }

    /**
     * The record card's ⋮ menu (Settings › Reporting, 1.0.48: `button.menu-trigger` aria-label „Edit“, no data-test — a GAP in
     * docs/selectors.md) → its item. Never the right dock's „Assistant“ (the AI).
     */
    async cardMenu(item: RegExp) {
        await this.page.locator('button.ant-dropdown-trigger.menu-trigger').first().click();
        const choice = this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({hasText: item}).first();
        await expect(choice, `the card menu offers ${item}`).toBeVisible({timeout: 10_000});
        await choice.click();
    }

    /** The record card in its edit mode (after cardMenu(/Edit/)): the form with its own Save and Cancel, edited in place. */
    cardForm(): FormDrawer {
        const root = this.page.locator('form:visible, .ant-card:visible, [class*="card"]:visible')
            .filter({has: this.page.getByRole('button', {name: /Save$/})}).filter({has: this.page.locator('.ant-form-item')}).last();
        return new FormDrawer(this.page, /Edit/, root);
    }

    /** The tabs' keys once the record page has drawn them (group 7: a page reached by its address draws them late). */
    async waitTabs(timeout = 30_000): Promise<string[]> {
        await expect.poll(async () => (await this.tabNames()).length, {message: 'the record page draws its tabs', timeout}).toBeGreaterThan(0);
        return this.tabNames();
    }

    /** A listing's Guest guide tab body (1.0.69; `data-test="guest-guide-tab"`, its „What the guest sees“ card `guest-guide-sees`). */
    get guestGuide(): Locator {
        return this.page.locator('[data-test="guest-guide-tab"]').first();
    }

    get activePanel(): Locator {
        return this.page.locator('.ant-tabs-tabpane-active').first();
    }

    async openTab(name: string) {
        await this.tab(name).click();
        await expect(this.tab(name)).toHaveClass(/ant-tabs-tab-active/, {timeout: 15_000}).catch(async () => {
            // antd v6: the active class sits on the wrapping .ant-tabs-tab
            await expect(this.tab(name).locator('xpath=ancestor-or-self::*[contains(@class,"ant-tabs-tab")]').first()).toHaveClass(/ant-tabs-tab-active/, {timeout: 15_000});
        });
        await this.waitForSpinners().catch(() => undefined);
    }
}
