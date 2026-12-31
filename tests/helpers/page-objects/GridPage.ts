import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';
import {FormDrawer} from './FormDrawer';
import {ItemPage} from './ItemPage';
import {waitForPageData} from '../settle';

export interface GridColumn {
    key: string
    label: string
    sortable: boolean
    filterable: boolean
}

export type SortDirection = 'ascend' | 'descend';

/**
 * A name with a number or a date in it is TEXT (800 on 1.0.121, QA-793: „Cap Cana Oceanfront Villa · USD 650“ was read as 650,
 * „Availability · Casa do Mar Cascais · 2026-11-26–2026-11-29“ as a date, and names in A→Z order looked unsorted): a number or a
 * date carries at most ONE word — a unit or a currency („EUR 110“, „3 nights“, „Unit 12“); two words or more make it a name.
 */
const wordy = (s: string): boolean => (s.match(/\p{L}{2,}/gu) || []).length > 1;

const num = (s: string): number | null => {
    if (wordy(s)) return null;
    if (/\p{L}\d+\p{L}/u.test(s)) return null; // digits between letters: a code („wfRVVaIB05zkctHJTl0f“), not a number
    // a code or a name with digits — a letter right before the number („OC-90001.pdf“, „VC-90005“, „Unit 12“ is kept: a space) —
    // is text, not a number: stripping the letters read „OC-90001.pdf“ as −90001 and the names sorted A→Z looked reversed
    // (600 on 1.0.107, the demo files; 2026-12-23)
    if (/\p{L}[-#]?\d/u.test(s)) return null;
    const t = s.replace(/[\s,]/g, '').replace(/[^\d.+-]/g, '');
    if (!t || !/\d/.test(t)) return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
};

const date = (s: string): number | null => {
    if (wordy(s)) return null;
    const m = s.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})/);
    if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime();
    const iso = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])).getTime();
    return null;
};

/**
 * A Hydra grid page: the table, its toolbar (search, create, clear filters), the column headers (sort, filter), the
 * rows and the pagination. Column cells carry the column's name as class (`td.<name>`, `th[columnkey="<name>"]`).
 *
 * Toolbar selectors prefer `data-test` (`grid-search`, `grid-create`, `grid-clear-filters`, `row-actions`) and keep
 * a structural fallback until the client that ships them is deployed — docs/selectors.md.
 */
export class GridPage extends BasePage {
    readonly entity: string;
    readonly table: Locator;
    readonly rows: Locator;
    /** The app path the page was last opened with (`goto`) — the way back from an item page. */
    lastPath: string | null = null;

    constructor(page: Page, entity: string) {
        super(page);
        this.entity = entity;
        this.table = page.locator('.ant-table').filter({hasNot: page.locator('.hydra-dashboard-widget')}).first();
        this.rows = this.table.locator('tbody tr.ant-table-row');
    }

    get searchInput(): Locator {
        // `grid-search` sits on the input of most grids and on its wrapper on some (Reports, 1.0.47: the compact search box) — the input either way
        return this.page.locator('input[data-test="grid-search"], [data-test="grid-search"] input').or(this.page.locator('.filterTags input')).or(this.page.getByPlaceholder(/search/i)).first();
    }

    /** The names of the grid's view tabs, in order — every tab, also those antd keeps in its overflow menu (group 8: the
     *  fee templates repeat Costs ×3, Extras ×2, Fees ×2, Taxes ×2 — the look of 2026-12-05). */
    async viewNames(): Promise<string[]> {
        await expect(this.viewTabs, 'the view tabs').toBeVisible({timeout: 30_000});
        return this.viewTabs.getByRole('tab').evaluateAll(ts => ts.map(t => (t.textContent || '').trim()).filter(Boolean));
    }

    /** The toolbar's „Export ▾“ (no data-test — Gaps: `grid-export`) and one of its formats (CSV | PDF | XLSX; QA-544). */
    async openExport(format: RegExp) {
        await this.page.getByRole('button', {name: /^\s*(export\s+)?Export(\s+down)?\s*$/i}).first().click(); // „export Export down“: the icons' names
        const item = this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({hasText: format}).first();
        await expect(item, `Export offers ${format}`).toBeVisible({timeout: 10_000});
        await item.click();
        await expect(this.exportDialog, 'the dialog „Export settings“').toBeVisible({timeout: 15_000});
    }
    /** „Export settings“: File name, Create hyperlinks, Cancel / Generate (look 2026-12-05). */
    get exportDialog(): Locator { return this.page.locator('.ant-modal').filter({hasText: /Export settings/}).last(); }
    get exportFileName(): Locator { return this.exportDialog.locator('input[type="text"], input:not([type])').first(); }
    get exportGenerate(): Locator { return this.exportDialog.getByRole('button', {name: /^\s*Generate\s*$/}); }

    get createButton(): Locator {
        return this.page.locator('[data-test="grid-create"]').or(this.page.locator('.cc-grid-toolbar button').filter({has: this.page.locator('.anticon-plus-circle')})).or(this.page.getByRole('button', {name: /^Create\b/})).first();
    }

    get clearFiltersButton(): Locator {
        return this.page.locator('[data-test="grid-clear-filters"]').or(this.page.getByRole('button', {name: /Clear all/})).first();
    }

    get totalText(): Locator {
        return this.page.locator('.ant-pagination-total-text').first();
    }

    async goto(path: string) {
        this.lastPath = path;
        await super.goto(path);
    }

    /** The grid is loaded when its rows or its "No data" indicator are on the screen — never on the spinner alone. */
    async waitLoaded(timeout = 45_000) {
        await expect(this.table).toBeVisible({timeout});
        await waitForPageData(this.page, timeout);
    }

    /** The grid starts from no filter: a saved view may keep yesterday's. */
    async clearFilters() {
        if (await this.clearFiltersButton.isVisible({timeout: 1000}).catch(() => false) && await this.clearFiltersButton.isEnabled().catch(() => false)) {
            // the answer is awaited from BEFORE the click: a fast answer (or slowMo after the click) would be missed
            const search = this.waitForSearch();
            await this.clearFiltersButton.click();
            await search;
        }
    }

    /** The next answer of the entity's search endpoint. */
    waitForSearch(timeout = 45_000) {
        return this.page.waitForResponse(res => res.url().includes(`/api/${this.entity}/search`) || res.url().includes(`/api/${this.entity}?`), {timeout}).then(async res => {
            await this.waitForSpinners().catch(() => undefined);
            return res;
        });
    }

    /** The number the paginator reports ("Total: N"), or the row count when there is no paginator. */
    async total(): Promise<number> {
        if (await this.totalText.isVisible({timeout: 2000}).catch(() => false)) {
            const text = (await this.totalText.textContent()) || '';
            const m = text.replace(/\s/g, '').match(/\d+/);
            if (m) return Number(m[0]);
        }
        return this.rows.count();
    }

    /** Header cells with a column key — what the grid shows, in order. */
    async columns(): Promise<GridColumn[]> {
        return this.table.locator('thead th[columnkey]').evaluateAll(ths => ths.map(th => ({
            key: th.getAttribute('columnkey') || '',
            label: (th.textContent || '').replace(/\s+/g, ' ').trim(),
            sortable: !!th.querySelector('.ant-table-column-sorters'),
            filterable: !!th.querySelector('.ant-table-filter-trigger')
        })).filter(c => c.key && c.key !== 'actions'));
    }

    header(key: string): Locator {
        return this.table.locator(`thead th[columnkey="${key}"]`);
    }

    /** The visible texts of one column, row by row. */
    async cellTexts(key: string): Promise<string[]> {
        // 1.0.86: a value set by a person carries its provenance — the person's avatar („QA“) inside `.cc-prov-cell` (Listings ›
        // PMS Services: „Inactive“ + „QA“) — not part of the value: left out (look of 2026-12-16). Likewise the initials of a
        // person's avatar before the name (Settings › Users: „LM“ + „Laura Martínez“ read „LMLaura Martínez“ and sorted by the
        // initials — hidden while every name was „QA …“, seen with the demo people on 2026-12-21)
        return this.rows.locator(`td.${key}`).evaluateAll(tds => tds.map(td => {
            const copy = td.cloneNode(true) as HTMLElement;
            copy.querySelectorAll('.ant-avatar').forEach(a => a.remove());
            return (copy.textContent || '').replace(/\s+/g, ' ').trim();
        }));
    }

    /** One cell of a row, by its column's key (`td.<key>`). */
    cellOf(row: Locator, key: string): Locator {
        return row.locator(`td.${key}`).first();
    }

    // ── paging (1.0.81: a list never shows more than the API's page of 100; every row stays reachable) ─────────────────
    /** antd's page-size select under the grid. GAP: no data-test — antd's classes. */
    private get pageSizeSelect(): Locator {
        return this.page.locator('.ant-pagination-options .ant-select').first();
    }

    /** The page sizes the grid offers, as numbers („10 / page“ → 10). The dropdown is opened and closed, nothing picked. */
    async pageSizeOptions(): Promise<number[]> {
        await this.pageSizeSelect.click();
        const list = this.page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option');
        await expect(list.first(), 'the page sizes are listed').toBeVisible({timeout: 15_000});
        const sizes = (await list.allInnerTexts()).map(t => Number((t.match(/\d+/) || ['NaN'])[0]));
        await this.page.keyboard.press('Escape');
        return sizes;
    }

    /** Picks a page size („100 / page“) and waits for the rows. */
    async setPageSize(size: number) {
        await this.pageSizeSelect.click();
        await this.page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: new RegExp(`^\\s*${size}\\s*/`)}).first().click();
        await this.waitLoaded();
    }

    /** The number of the last page the pager offers. */
    async lastPageNumber(): Promise<number> {
        const items = await this.page.locator('.ant-pagination .ant-pagination-item').allInnerTexts();
        return Math.max(1, ...items.map(t => Number(t.trim())).filter(n => Number.isFinite(n)));
    }

    /** Opens page `n` of the pager and waits for the rows. */
    async goToPage(n: number) {
        await this.page.locator(`.ant-pagination .ant-pagination-item-${n}`).first().click();
        await this.waitLoaded();
        await expect(this.page.locator(`.ant-pagination .ant-pagination-item-${n}`).first(), `page ${n} is the active one`).toHaveClass(/ant-pagination-item-active/, {timeout: 20_000});
    }

    /** The texts of a column without the avatar a cell draws before them (a person's initials: „A“ + „admin (staff)“). */
    async cellLabels(key: string): Promise<string[]> {
        return this.rows.locator(`td.${key}`).evaluateAll(tds => tds.map(td => {
            const copy = td.cloneNode(true) as HTMLElement;
            copy.querySelectorAll('.ant-avatar').forEach(a => a.remove());
            return (copy.textContent || '').replace(/\s+/g, ' ').trim();
        }));
    }

    /** Clicks the header until the column sorts in `direction`; returns the search request's sort parameter. */
    async sortBy(key: string, direction: SortDirection): Promise<string> {
        const sorter = this.header(key).locator('.ant-table-column-sorters');
        let lastSort = '';
        for (let i = 0; i < 3; i++) {
            const waiting = this.page.waitForRequest(req => req.url().includes(`/api/${this.entity}/search`) || req.url().includes(`/api/${this.entity}?`), {timeout: 30_000});
            await sorter.click();
            const req = await waiting;
            lastSort = GridPage.sortOf(req.url(), req.postData());
            await this.waitForSpinners().catch(() => undefined);
            const state = await this.header(key).getAttribute('aria-sort');
            if ((direction === 'ascend' && state === 'ascending') || (direction === 'descend' && state === 'descending')) return lastSort;
            if (lastSort.includes(direction)) return lastSort;
        }
        return lastSort;
    }

    /** The sort a search request carries (query string or JSON body), as "field^direction" or "". */
    static sortOf(url: string, body: string | null): string {
        try {
            const u = new URL(url);
            const sort = u.searchParams.get('sort') || u.searchParams.getAll('sort[]').join(',');
            if (sort) return sort;
        } catch { /* keep looking */ }
        if (body) {
            try {
                const json = JSON.parse(body);
                const sort = json?.sort ?? json?.data?.sort;
                if (Array.isArray(sort)) return sort.join('^');
                if (typeof sort === 'string') return sort;
                if (sort && typeof sort === 'object') return JSON.stringify(sort);
            } catch { /* not JSON */ }
        }
        return '';
    }

    /** Opens the column's filter dropdown, types `value` into its text search and applies it. */
    async filterByText(key: string, value: string) {
        await this.header(key).locator('.ant-table-filter-trigger').click();
        const dropdown = this.page.locator('.ant-table-filter-dropdown:visible, .ant-dropdown:visible .hydra-filter-container').last();
        await expect(dropdown).toBeVisible({timeout: 15_000});
        const input = dropdown.locator('input').first();
        await input.fill(value);
        const waiting = this.waitForSearch();
        const apply = dropdown.locator('.hydra-filter-container__apply');
        if (await apply.isVisible({timeout: 1000}).catch(() => false)) await apply.click();
        else await input.press('Enter');
        await waiting;
    }

    /** The filter icon of a column; antd marks it `active` while the column is filtered. */
    filterTrigger(key: string): Locator {
        return this.header(key).locator('.ant-table-filter-trigger');
    }

    /** The open filter dropdown of a column (Hydra's filter container: title, Clear filters, body, Cancel / Search). */
    get filterDropdown(): Locator {
        return this.page.locator('.ant-table-filter-dropdown:visible').last();
    }

    /** The calendar of an open date picker (two months side by side, the presets on the left). */
    get calendar(): Locator {
        return this.page.locator('.ant-picker-dropdown:visible').last();
    }

    /**
     * Filters a date column by a period through its calendar, as a person does: the filter icon, the start date, the
     * day in the calendar (paging back or forward month by month), the end date, then Search. The calendar closes
     * after the second day — it covered the Search button while open (QA-70).
     */
    async filterByPeriod(key: string, from: Date, to: Date) {
        await this.filterTrigger(key).click();
        const dropdown = this.filterDropdown;
        await expect(dropdown.locator('.ant-picker-range'), `the filter of "${key}" is a period (start → end date)`).toBeVisible({timeout: 15_000});
        await dropdown.locator('.ant-picker-input-start input').click();
        await expect(this.calendar).toBeVisible({timeout: 10_000});
        await this.pickDay(from);
        await this.pickDay(to);
        await expect(this.calendar, 'the calendar closes once the end date is picked').toBeHidden({timeout: 10_000});
        const waiting = this.waitForSearch();
        await dropdown.locator('.hydra-filter-container__apply').click();
        await waiting;
        await expect(dropdown).toBeHidden({timeout: 10_000});
        await this.waitForSpinners();
    }

    /**
     * Clicks a day of the open calendar; pages the months until the day is in view — by the year (« ») while it is a year
     * or more away, then by the month. The range calendar shows two months: the left one hides its „next“ buttons and the
     * right one its „prev“ (visibility: hidden) — the VISIBLE button is pressed (800, trial of 2026-12-09: the hidden
     * „Next month“ of the left month waited out its time on a Daily view date months ahead).
     */
    async pickDay(day: Date) {
        const title = GridPage.isoDay(day);
        const cell = this.calendar.locator(`td.ant-picker-cell-in-view[title="${title}"]`).first();
        const monthOf = (iso: string) => Number(iso.slice(0, 4)) * 12 + Number(iso.slice(5, 7)) - 1;
        for (let i = 0; i < 40 && !(await cell.isVisible()); i++) {
            const shown = (await this.calendar.locator('td.ant-picker-cell-in-view[title]').first().getAttribute('title')) || title;
            const away = monthOf(title) - monthOf(shown);
            const button = away < 0
                ? (away <= -12 ? '.ant-picker-header-super-prev-btn' : '.ant-picker-header-prev-btn')
                : (away >= 13 ? '.ant-picker-header-super-next-btn' : '.ant-picker-header-next-btn');
            await this.calendar.locator(button).filter({visible: true}).first().click();
        }
        await expect(cell, `the day ${title} in the calendar`).toBeVisible({timeout: 5000});
        await cell.click();
    }

    /** Removes the filter of one column through its own dropdown: the filter icon, Clear filters (then Search, when the dropdown stays). */
    async clearColumnFilter(key: string) {
        await this.filterTrigger(key).click();
        const dropdown = this.filterDropdown;
        await expect(dropdown).toBeVisible({timeout: 15_000});
        const waiting = this.waitForSearch();
        await dropdown.locator('.hydra-filter-container__clear').click();
        if (await dropdown.isVisible()) await dropdown.locator('.hydra-filter-container__apply').click();
        await waiting;
        await expect(dropdown).toBeHidden({timeout: 10_000});
        await this.waitForSpinners();
    }

    /**
     * Every header cell of the table, in order, with what it is: the row selection, the row expander (antd's expand
     * column has no header by design, as the selection — QA-274 / QA-284), the actions column, the scroll bar's
     * placeholder, or a data column (its key and label). The layout check reads this (tests/helpers/checks.ts).
     */
    async headerCells(): Promise<{key: string; label: string; kind: 'selection' | 'expand' | 'actions' | 'scrollbar' | 'data'}[]> {
        return this.table.locator('thead tr').last().locator('th').evaluateAll(ths => ths.map(th => {
            const key = th.getAttribute('columnkey') || '';
            const cls = th.className || '';
            const kind = cls.includes('ant-table-selection-column') ? 'selection' as const
                : cls.includes('ant-table-row-expand-icon-cell') ? 'expand' as const
                : key === 'actions' || cls.split(/\s+/).includes('actions') ? 'actions' as const
                : cls.includes('ant-table-cell-scrollbar') ? 'scrollbar' as const : 'data' as const;
            return {key, label: (th.textContent || '').replace(/\s+/g, ' ').trim(), kind};
        }));
    }

    /** The buttons of the row's actions cell (`td.actions`), each with its icon name — what the person sees there. */
    rowActionButtons(row: Locator): Locator {
        return row.locator('td.actions').locator('button, a[role="button"]');
    }

    /** The "Resend invitation" button of a row (an invited person): `data-test` sits on its icon. */
    resendInvitationButton(row: Locator): Locator {
        return row.locator('td.actions button').filter({has: this.page.locator('[data-test="user-resend-invitation"]')});
    }

    /**
     * Buttons of a row that stand OUTSIDE its actions cell — none may (1.0.10: actions belong to the actions column).
     * A switch is a value of the row, not an action (antd builds it from `<button role="switch">` — Settings ›
     * Notifications, QA-257), and the row expander is antd's own `<button>`: neither is counted.
     */
    buttonsOutsideActions(row: Locator): Locator {
        // a tree toggle is not an action: antd's expand icon, and any button that opens / closes its row (`aria-expanded` —
        // the ▸ of Reporting › Listing performance's pivot rows, QA-569 on 1.0.46: a test defect)
        // the count link of Document categories („N documents“, a folder icon, 1.0.76) opens the category's documents — a value
        // of the row, not an action (QA-694 declined „тест“, the QA person 2026-12-15). Every count field is such a link
        // (Brands' „3 listings“ — QA-581 / QA-583): `data-test="count-field"` since client 1.5.247; before it, icon + text.
        return row.locator('td:not(.actions):not(.ant-table-selection-column):not(.ant-table-row-expand-icon-cell) button:not([role="switch"]):not(.ant-table-row-expand-icon):not([aria-expanded]):not([data-test="count-field"])')
            .filter({hasNot: this.page.locator('.anticon-folder-open')})
            .or(row.locator('td:not(.actions) button:has(.anticon-folder-open)').filter({hasNotText: /^\s*\d+\s+documents?\s*$/i}));
    }

    /** `2026-11-09` — the calendar names its days so (`td[title]`). */
    static isoDay(d: Date): string {
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    /** The day (local midnight, ms) a grid cell's date names, or null when the text holds no date. */
    static dayOf(text: string): number | null {
        return date(text);
    }

    /** Types into the grid's search box and submits. */
    async search(term: string) {
        // the box already holds the term (a saved view, a step back): the grid is searched, a second Enter asks nothing
        if ((await this.searchInput.inputValue().catch(() => '')) === term) return;
        const waiting = this.waitForSearch();
        await this.searchInput.fill(term);
        await this.searchInput.press('Enter');
        await waiting;
    }

    /** The checkbox that ticks a row (the grid's selection column) — ticking writes nothing. */
    rowTick(row: Locator): Locator {
        return row.locator('.ant-table-selection-column input[type="checkbox"], .ant-checkbox-input').first();
    }

    /** The toolbar's „Edit“ of the ticked rows — the bulk edit „Edit N records“ (the look of 2026-12-31, v1.0.133: shown while two
     *  or more rows are ticked, beside „Create“; the selection menu's „Edit selected“ did not always open the form — QA-805). */
    get massEditButton(): Locator { return this.page.locator('[data-test="grid-mass-edit-open"]').first(); }

    /** Opens the bulk edit of the ticked rows through the toolbar's „Edit“ (never „Select all“ — the rows are ticked one by one). */
    async openMassEdit(): Promise<void> {
        await expect(this.massEditButton, 'the toolbar shows „Edit“ for the ticked rows').toBeVisible({timeout: 15_000});
        await this.massEditButton.click();
    }

    /** The selection menu of the header (antd `.ant-table-selection-extra`): its items, read and closed again (1.0.71: what a
     *  ticked selection offers — Edit selected, Export selected …). A GAP: no data-test (docs/selectors.md). */
    async selectionMenu(): Promise<string[]> {
        await this.page.locator('.ant-table-thead .ant-table-selection-extra').first().click();
        const items = this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item');
        await expect(items.first(), 'the selection menu opens').toBeVisible({timeout: 10_000});
        // read once its items have settled: the night of 2026-12-16 (218, pass 2) read [] while the menu was drawn again
        let texts: string[] = [];
        await expect.poll(async () => (texts = (await items.allInnerTexts()).map(t => t.trim()).filter(Boolean)).length, {message: 'the selection menu holds its items', timeout: 10_000}).toBeGreaterThan(0);
        await this.page.keyboard.press('Escape');
        return texts;
    }

    row(text: string | RegExp): Locator {
        return this.rows.filter({hasText: text}).first();
    }

    /** The row whose cell of column `key` reads exactly `value` ("QA Automation", not "QA Automation 2"). */
    rowWhere(key: string, value: string): Locator {
        const exact = new RegExp(`^\\s*${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);
        return this.rows.filter({has: this.page.locator(`td.${key}`, {hasText: exact})}).first();
    }

    /** Back to the FIRST view (Default) when the grid has views — a page remembers the last one opened (group 7, 505). */
    async openFirstView() {
        const tabs = this.viewTabs.getByRole('tab');
        if (await tabs.count() === 0) return;
        const name = ((await tabs.first().innerText()) || '').trim();
        await this.pickView(tabs.first(), name);
    }

    /**
     * The first view (Default), searched for `term`, and STILL the first view a moment later: 1.0.87 brought back the person's
     * earlier view („Archived“, kept from an earlier spec) after the grid was opened from a record page — in 228 and 231 the
     * rows were looked for in Archived (the night of 2026-12-16 and the trials of 2026-12-17). Up to three tries; then it fails.
     */
    async searchInFirstView(term: string) {
        const first = this.viewTabs.getByRole('tab').first();
        for (let k = 0; k < 3; k++) {
            await this.openFirstView();
            await this.search(term);
            await this.waitLoaded();
            await this.page.waitForTimeout(2000);
            if ((await first.count()) === 0 || (await first.getAttribute('aria-selected')) === 'true') return;
        }
        await expect(first, 'the first view stays the selected one').toHaveAttribute('aria-selected', 'true');
    }

    /**
     * Opens a view of the grid by its tab's name (group 7) and waits for its rows. A grid with many views (Reviews: 14)
     * keeps the tabs that do not fit in antd's overflow menu („…“) and moves the bar with a transform — such a tab is in the
     * DOM but not on screen (520, 2026-12-02): it is picked from the menu. Then it MUST be the selected tab — a click that did
     * not switch the view fails here, not as a wrong view read later.
     */
    async openView(name: string | RegExp) {
        await this.pickView(this.viewTabs.getByRole('tab', {name}).first(), name);
    }

    private async pickView(tab: Locator, name: string | RegExp) {
        const onBar = await tab.evaluate(el => {
            const wrap = el.closest('.ant-tabs-nav-wrap');
            if (!wrap) return true;
            const r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
            return r.width > 0 && r.left >= w.left - 1 && r.right <= w.right + 1;
        });
        const pick = async () => {
            if (onBar) await tab.click();
            else {
                await this.viewTabs.locator('.ant-tabs-nav-more').first().click();
                await this.page.locator('.ant-tabs-dropdown:visible .ant-tabs-dropdown-menu-item').filter({hasText: name}).first().click();
            }
            await expect(tab, `the view „${name}“ is the selected one`).toHaveAttribute('aria-selected', 'true', {timeout: 10_000});
            await this.waitLoaded();
        };
        await pick();
        // the person's saved grid state (view, search) can arrive AFTER the first answer and switch the view back (1.0.87,
        // the night of 2026-12-16: 228 and 231 found „Archived“ with an old search after Default was picked) — looked at again
        await this.page.waitForTimeout(1500);
        if ((await tab.getAttribute('aria-selected')) !== 'true') await pick();
    }

    /** Filters a column whose filter is a LIST of values (Reviews › Channel: no text input) by one of them, then Search. */
    async filterByOption(key: string, option: string | RegExp) {
        await this.filterTrigger(key).click();
        const dropdown = this.filterDropdown;
        await expect(dropdown).toBeVisible({timeout: 15_000});
        // the values are read from the server after the dropdown opens: a `.hydra-filter-list` inside an antd spin („No data“
        // when the account has none — the look of 2026-12-04); the list is read only once the spin has stopped
        await expect(dropdown.locator('.ant-spin-spinning'), `the filter of "${key}" has loaded its values`).toHaveCount(0, {timeout: 30_000});
        const item = dropdown.locator('.ant-dropdown-menu-item, .ant-checkbox-wrapper, .ant-radio-wrapper, .ant-select-item-option').filter({hasText: option})
            .or(dropdown.locator('.hydra-filter-list').getByText(option)).first();
        await expect(item, `the filter of "${key}" offers „${option}“`).toBeVisible({timeout: 10_000});
        await item.click();
        const waiting = this.waitForSearch();
        await dropdown.locator('.hydra-filter-container__apply').click();
        await waiting;
        await expect(dropdown).toBeHidden({timeout: 10_000});
        await this.waitForSpinners();
    }

    /** The values a column's LIST filter offers (radio / checkbox / menu items), read with their counts ([] for „No data“); the dropdown closed again. */
    async filterOptions(key: string): Promise<string[]> {
        await this.filterTrigger(key).click();
        const dropdown = this.filterDropdown;
        await expect(dropdown).toBeVisible({timeout: 15_000});
        const items = dropdown.locator('.ant-dropdown-menu-item, .ant-checkbox-wrapper, .ant-radio-wrapper, .ant-select-item-option');
        // the values or „No data“ — not the spin: on an empty list (Index, 1.0.62) the spin never stops
        // an empty list („No data“) is an answer too: [] (Document custom fields › Index on 1.0.62)
        await expect(items.first().or(dropdown.locator('.ant-empty')).first(), `the filter of "${key}" lists values or „No data“`).toBeVisible({timeout: 15_000});
        const texts = (await items.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim());
        await this.page.keyboard.press('Escape');
        await expect(dropdown).toBeHidden({timeout: 10_000});
        return texts;
    }

    /**
     * Picks one value of a LIST filter and presses its Search; returns whether the grid asked the server again (a search
     * request within 15 s) — the caller judges it (Document categories › Is contract on 1.0.62/63: sometimes no request).
     * The dropdown is closed with Escape when it stays open.
     */
    async applyFilterOption(key: string, option: string | RegExp): Promise<boolean> {
        await this.filterTrigger(key).click();
        const dropdown = this.filterDropdown;
        await expect(dropdown).toBeVisible({timeout: 15_000});
        const item = dropdown.locator('.ant-dropdown-menu-item, .ant-checkbox-wrapper, .ant-radio-wrapper, .ant-select-item-option').filter({hasText: option}).first();
        await expect(item, `the filter of "${key}" offers „${option}“`).toBeVisible({timeout: 15_000});
        await item.click();
        const asked = this.page.waitForRequest(req => req.url().includes(`/api/${this.entity}/search`), {timeout: 15_000}).then(() => true, () => false);
        await dropdown.locator('.hydra-filter-container__apply').click();
        const sent = await asked;
        if (await dropdown.isVisible()) await this.page.keyboard.press('Escape');
        await this.waitForSpinners();
        return sent;
    }

    /**
     * „Customize view“ — the panel „Configure your data view“ listing EVERY column of the view (the grid itself draws only
     * the columns in sight: Documents has 1543 — the look of 2026-12-08). Read, closed with Escape, nothing saved.
     * GAP: no data-test on the button or the panel (docs/selectors.md → Gaps: `grid-customize-view`).
     */
    async customizeViewText(): Promise<string> {
        await this.page.getByRole('button', {name: /Customize view/}).first().click();
        const panel = this.page.locator('.ant-drawer-content-wrapper:visible, .ant-drawer-section:visible, .ant-modal-content:visible')
            .filter({hasText: /Configure your data view/}).last();
        await expect(panel, 'the panel „Customize view“').toBeVisible({timeout: 20_000});
        const text = await panel.innerText();
        await this.page.keyboard.press('Escape');
        await expect(panel, 'the panel „Customize view“ closed (nothing saved)').toBeHidden({timeout: 10_000});
        return text;
    }

    /** The grid's view tabs (Default, Active … — an editable antd tab bar), no data-test yet (Gaps: `grid-views`). */
    get viewTabs(): Locator {
        return this.page.locator('.ant-tabs.ant-tabs-editable:visible').first();
    }

    /** The row's actions menu (the "menu" icon button at the end of the row). */
    rowMenu(row: Locator): Locator {
        return row.locator('[data-test="row-actions"]').or(row.locator('button').filter({has: this.page.locator('.anticon-menu')})).first();
    }

    /** An item of the row's actions menu ("Edit", "Remove" …, 1.0.31: the "menu" button at the end of the row). */
    /** The items of a row's menu (read, the menu closed again with Escape). */
    async rowMenuItems(row: Locator): Promise<string[]> {
        await this.rowMenu(row).click();
        const items = this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item');
        await expect(items.first(), 'the row menu opens').toBeVisible({timeout: 15_000});
        const texts = (await items.allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
        await this.page.keyboard.press('Escape');
        await expect(items.first()).toBeHidden({timeout: 10_000});
        return texts;
    }

    async rowAction(row: Locator, action: string | RegExp) {
        // some grids (Inbox › E-mail templates, 1.0.36) show „edit“ / „delete“ as buttons on the row instead of a menu
        const direct = typeof action !== 'string' && /Edit/.test(action.source) ? /^\s*edit\s*$/i : typeof action !== 'string' && /Remove/.test(action.source) ? /^\s*delete\s*$/i : null;
        if (direct && await row.getByRole('button', {name: direct}).count()) { await row.getByRole('button', {name: direct}).first().click(); return; }
        await this.rowMenu(row).click();
        const item = this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({hasText: action}).first();
        await expect(item, `the row action "${action}"`).toBeVisible({timeout: 15_000});
        await item.click();
    }

    /** Removes the record of the row through its "Remove" action and the confirmation a person answers. */
    async removeRow(row: Locator) {
        await this.rowAction(row, /^\s*Remove\s*$/);
        const confirm = this.page.locator('.ant-popover:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary, .ant-popconfirm:visible .ant-btn-primary').first();
        await expect(confirm, 'the confirmation of Remove').toBeVisible({timeout: 15_000});
        await confirm.click();
    }

    /** Opens the Create form of the page. */
    async openCreate(title: string | RegExp): Promise<FormDrawer> {
        await expect(this.createButton).toBeVisible({timeout: 30_000});
        await this.createButton.click();
        const form = new FormDrawer(this.page, title);
        await form.waitOpen();
        return form;
    }

    /** Clicks the first link of a row — the item page of that record. */
    async openItem(row: Locator): Promise<ItemPage> {
        const link = row.locator('a[href]').first();
        await expect(link).toBeVisible({timeout: 15_000});
        await link.click();
        await this.page.waitForURL(/\/app\/.+\/[^/]+$/, {timeout: 45_000});
        await this.waitForSpinners().catch(() => undefined);
        return new ItemPage(this.page);
    }

    /**
     * Fails unless the visible values are in `direction` order (numbers, dates and strings each their own way).
     * A text is in order when a person reads it so: the case and the accents do not matter. Where the signs („·“, „_“,
     * „-“) and the digits of a number stand is a convention — the browser's dictionary and the server's alphabet
     * (Hostify's `alphabeticalSort`, QA-693) differ — so the column must follow ONE of the two from top to bottom.
     */
    static expectOrdered(values: string[], direction: SortDirection, column: string) {
        const filled = values.filter(v => v !== '');
        if (filled.length < 2) return;
        const asNum = filled.map(num);
        const asDate = filled.map(date);
        let keys: (number | string)[];
        if (asNum.every(n => n !== null)) keys = asNum as number[];
        else if (asDate.every(d => d !== null)) keys = asDate as number[];
        else keys = filled.map(v => v.toLocaleLowerCase());
        const dictionary = (a: number | string, b: number | string) => typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), undefined, {numeric: true, sensitivity: 'base'});
        const alphabet = (a: string, b: string) => Buffer.compare(Buffer.from(a.normalize('NFD')), Buffer.from(b.normalize('NFD')));
        const inOrder = (c: number) => direction === 'ascend' ? c <= 0 : c >= 0;
        if (keys.every(k => typeof k === 'string') && keys.every((k, i) => !i || inOrder(alphabet(keys[i - 1] as string, k as string)))) return;
        for (let i = 1; i < keys.length; i++) {
            if (!inOrder(dictionary(keys[i - 1], keys[i]))) throw new Error(`column "${column}" is not sorted ${direction}: "${filled[i - 1]}" before "${filled[i]}" (rows ${i}, ${i + 1})`);
        }
    }
}
