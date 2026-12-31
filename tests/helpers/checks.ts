import {expect, test, type Locator, type Page, type TestInfo} from '@playwright/test';
import {GridPage, type GridColumn} from './page-objects/GridPage';
import {FormDrawer} from './page-objects/FormDrawer';
import {gridViewTabsFor, RECORD_SHEET, tabsStyleOf, uiVariantOf, type ItemPage, type TabsStyle} from './page-objects/ItemPage';
import {probePage, expectPresentable, type Finding} from './probe';
import {ApiHelper} from './api';
import {createdIn} from './state';
import {toleratedBy} from './tolerate';

/**
 * The standard checks every page spec runs — written once, so a 1xx spec is the page's DATA and its own logic,
 * not a copy of the mechanics (docs/conventions.md → What every page gets).
 */

/** Sorts EVERY sortable column ascending and descending and checks the order; filters every filterable column by a
 *  value of the first row and checks the rows left. Returns what could not be checked (no value, an unknown filter). */
export async function checkGridColumns(grid: GridPage, testInfo: TestInfo, options: {skipSort?: string[]; skipFilter?: string[]} = {}): Promise<Finding[]> {
    const notes: Finding[] = [];
    await grid.waitLoaded();
    await grid.clearFilters();
    await checkGridLayout(grid);
    const columns = await grid.columns();
    expect(columns.length, 'the grid has columns').toBeGreaterThan(0);
    const rowsBefore = await grid.rows.count();
    if (rowsBefore < 2) {
        notes.push({severity: 'warn', tag: 'grid-too-small', message: `${rowsBefore} row(s): sorting and filtering cannot be judged`});
        await testInfo.attach('grid-columns.json', {body: JSON.stringify({columns, rows: rowsBefore, notes}, null, 2), contentType: 'application/json'});
        return notes;
    }
    for (const column of columns) {
        const label = column.label || column.key;
        if (column.sortable && !options.skipSort?.includes(column.key)) {
            for (const direction of ['ascend', 'descend'] as const) {
                // soft: one column's defect must not hide the next column's — the test still fails at its end
                await test.step(`sort the column "${label}" ${direction === 'ascend' ? 'ascending' : 'descending'} (click its header)`, async () => {
                    const sort = await grid.sortBy(column.key, direction);
                    expect.soft(sort, `the search request carries the sort of "${column.key}" ${direction}`).toMatch(new RegExp(`${column.key}`));
                    try {
                        GridPage.expectOrdered(await grid.cellTexts(column.key), direction, label);
                    } catch (e: any) {
                        expect.soft(e?.message || String(e), `the column "${label}" sorted ${direction}`).toBe('in order');
                    }
                });
            }
        }
        if (column.filterable && !options.skipFilter?.includes(column.key)) {
            const sample = (await grid.cellTexts(column.key))[0] || '';
            if (!sample) {
                notes.push({severity: 'warn', tag: 'filter-no-sample', message: `column "${label}": the first row has no value to filter by`});
                continue;
            }
            // one WORD of the first row's value (the longest, 4+ letters): what a person types into a column filter —
            // a word as the search index splits it (indexWordsOf), the filter matching the start of a word
            const words = indexWordsOf(sample).filter(w => w.length >= 4);
            // a value with no letters (an amount, a count) is filtered by its whole number („3 000.00 €“ → 3000), not by a word of it
            // (its decimals kept — „100.00“ stays „100.00“, so the bugs filed by the word keep their signature; a date is no amount)
            const decimals = (/[.,](\d{1,2})\D*$/.exec(sample.trim()) || ['', ''])[1].length;
            const value = !/\p{L}/u.test(sample) && !/[\/:]|\d{4}-\d{2}-\d{2}/.test(sample) && Number.isFinite(numberOf(sample))
                ? numberOf(sample).toFixed(decimals)
                : (words.sort((a, b) => b.length - a.length)[0] || sample.split(/\s+/)[0]).slice(0, 40);
            await test.step(`filter the column "${label}" by "${value}" (its filter icon), then Clear all`, async () => {
                const kind = await filterColumn(grid, column, value, sample);
                if (kind === 'date') {
                    await filterColumnByDay(grid, column, sample, notes);
                    return;
                }
                if (kind === 'unknown') {
                    notes.push({severity: 'warn', tag: 'filter-unknown', message: `column "${label}": a filter kind the check does not drive`});
                    return;
                }
                try {
                    const left = await grid.cellTexts(column.key);
                    expect.soft(left.length, `rows after filtering "${label}" by "${value}" (a value of the first row)`).toBeGreaterThan(0);
                    // a number filter: the rows left hold the NUMBER of the first row („3 000.00 €“ = 3000), not its text
                    if (kind === 'number') for (const cell of left) expect.soft(numberOf(cell), `a row left after filtering "${label}" by ${numberOf(sample)}`).toBe(numberOf(sample));
                    else for (const cell of left) expect.soft(cell.toLowerCase(), `a row left after filtering "${label}" by "${value}"`).toContain(value.toLowerCase());
                } finally {
                    // the filter lives in the user's saved view: a failed check must not leave it for the next spec
                    await grid.clearFilters();
                }
            });
        }
    }
    await testInfo.attach('grid-columns.json', {body: JSON.stringify({columns, rows: rowsBefore, notes}, null, 2), contentType: 'application/json'});
    return notes;
}

/**
 * The grid keeps its columns in its layout (1.0.10 fix: "Resend invitation" was a column without a header after the
 * actions; Roles, Custom fields, iCal imports, Channel listings and the Activity log had an extra actions column):
 * every data column has a header, and the actions column — when there is one — is the LAST column (only the scroll
 * bar's placeholder may follow it). Soft: the rest of the grid's checks still run.
 */
export async function checkGridLayout(grid: GridPage): Promise<void> {
    await test.step('every column has a header and the actions column is the last one', async () => {
        const cells = await grid.headerCells();
        const columns = cells.filter(c => c.kind !== 'scrollbar');
        const describe = columns.map(c => c.kind === 'data' ? (c.label || `(no header: ${c.key || 'no key'})`) : `[${c.kind}]`).join(' | ');
        for (const c of columns.filter(c => c.kind === 'data'))
            expect.soft(c.label, `the column "${c.key || '(no key)'}" has a header — the columns: ${describe}`).not.toBe('');
        const actions = columns.findIndex(c => c.kind === 'actions');
        if (actions >= 0)
            expect.soft(columns.slice(actions + 1).map(c => c.label || c.key || '(no header)'), `no column after the actions column — the columns: ${describe}`).toEqual([]);
    });
}

/**
 * A date column's filter is a period: the period of ONE day — the day of the first row — must keep that row and
 * only rows of that day. A cell without a readable date is noted, not guessed.
 */
/**
 * The words of a value as the search index splits them (Elasticsearch's standard tokenizer, UAX#29): letters and
 * digits, joined across "." ":" "'" "’" "·" between two of them and across "_". A column filter matches the START of
 * such a word (the `.search` edge n-grams; Hostify's model DSL keeps an e-mail off inside-word matching, rule 3), so
 * "qa.team.supervisor@hostify-qa.test" is the words "qa.team.supervisor", "hostify", "qa.test" — "supervisor" alone is
 * not the start of any of them (QA-52, 2026-11-10: the check typed it and found nothing, by design).
 */
export function indexWordsOf(value: string): string[] {
    return value.split(/[^\p{L}\p{N}_.:'’·]+/u)
        .flatMap(word => word.split(/[.:'’·]{2,}/u))
        .map(word => word.replace(/^[.:'’·]+|[.:'’·]+$/gu, ''))
        .filter(Boolean);
}

async function filterColumnByDay(grid: GridPage, column: GridColumn, sample: string, notes: Finding[]): Promise<void> {
    const label = column.label || column.key;
    const day = GridPage.dayOf(sample);
    if (day === null) {
        notes.push({severity: 'warn', tag: 'filter-date-unreadable', message: `column "${label}": "${sample}" holds no date the check reads`});
        return;
    }
    const d = new Date(day);
    try {
        await grid.filterByPeriod(column.key, d, d);
        await expect.soft(grid.filterTrigger(column.key), `the filter icon of "${label}" shows the filter is on`).toHaveClass(/active/);
        const left = await grid.cellTexts(column.key);
        expect.soft(left.length, `rows after filtering "${label}" by the day ${GridPage.isoDay(d)} (the first row's)`).toBeGreaterThan(0);
        for (const cell of left) expect.soft(GridPage.dayOf(cell), `a row left after filtering "${label}" by the day ${GridPage.isoDay(d)}: "${cell}"`).toBe(day);
    } finally {
        await grid.clearFilters();
    }
}

/** Drives the column's filter dropdown by what it shows: a text / number input, a list of options, or nothing known. */
/** The number a cell shows — „3 000.00 €“, „€1,250.50“, „-12“ → 3000, 1250.5, -12 (separators of thousands dropped); NaN when none. */
export const numberOf = (text: string): number => {
    const t = String(text || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,-]/g, '');
    if (!/\d/.test(t)) return NaN;
    // the last . or , with 1–2 digits after it is the decimal point; every other separator is a thousands one
    const m = /^(.*?)[.,](\d{1,2})$/.exec(t);
    return Number(m ? `${m[1].replace(/[.,]/g, '')}.${m[2]}` : t.replace(/[.,]/g, ''));
};

async function filterColumn(grid: GridPage, column: GridColumn, value: string, sample = value): Promise<'text' | 'number' | 'option' | 'date' | 'unknown'> {
    const page = grid.page;
    await grid.header(column.key).locator('.ant-table-filter-trigger').click();
    const dropdown = page.locator('.ant-table-filter-dropdown:visible').last();
    await expect(dropdown).toBeVisible({timeout: 15_000});
    // the dropdown's frame shows before its body (since 1.0.10 the filter body renders a moment later): wait for the
    // control the filter offers, or the kind below is judged on an empty body — a date range was then taken for text
    const control = dropdown.locator('.ant-picker, .ant-checkbox-wrapper, .ant-tree-node-content-wrapper, .ant-radio-wrapper, ' +
        '.ant-dropdown-menu-item, .ant-select, .ant-input-number-input, input, textarea').filter({visible: true});
    await expect(control.first()).toBeVisible({timeout: 15_000});
    // a date range is driven by the page spec itself (a period is a question of the page's data), not by a sample value
    if (await dropdown.locator('.ant-picker').count()) {
        await page.keyboard.press('Escape');
        return 'date';
    }
    // what the dropdown offers decides: a list of options (a lookup / relation), a select, numbers, or a text box —
    // in that order, because a select carries a hidden search <input> that no person types into
    const numberInputs = dropdown.locator('.ant-input-number-input');
    const listed = dropdown.locator('.ant-checkbox-wrapper, .ant-tree-node-content-wrapper, .ant-radio-wrapper, .ant-dropdown-menu-item');
    const select = dropdown.locator('.ant-select').first();
    const textInputs = dropdown.locator('input:visible:not([readonly]):not([type="search"]), textarea:visible');
    let kind: 'text' | 'number' | 'option' | 'unknown' = 'unknown';
    if (await listed.count() >= 1) {
        const match = listed.filter({hasText: value}).first();
        if (await match.count()) await match.click();
        else await listed.first().click();
        kind = 'option';
    } else if (await select.count() >= 1) {
        await select.click();
        const options = page.locator('.ant-select-dropdown:visible .ant-select-item-option');
        await expect(options.first()).toBeVisible({timeout: 15_000});
        const match = options.filter({hasText: value}).first();
        if (await match.count()) await match.click();
        else await options.first().click();
        await page.keyboard.press('Escape');
        kind = 'option';
    } else if (await numberInputs.count() >= 1 && Number.isFinite(numberOf(sample))) {
        // the whole number of the first row, not one word of it („3 000.00“ gave „000.00“ — 800, 2026-12-11)
        const n = String(numberOf(sample));
        await numberInputs.first().fill(n);
        if (await numberInputs.count() >= 2) await numberInputs.nth(1).fill(n);
        kind = 'number';
    } else if (await textInputs.count() >= 1) {
        await textInputs.first().fill(value);
        kind = 'text';
    }
    if (kind === 'unknown') {
        await page.keyboard.press('Escape');
        return kind;
    }
    const apply = dropdown.locator('.hydra-filter-container__apply, .ant-btn-primary').first();
    const waiting = grid.waitForSearch();
    if (await apply.isVisible({timeout: 1000}).catch(() => false)) await apply.click();
    else await page.keyboard.press('Enter');
    await waiting;
    // a text filter also searches while typing; the dropdown may still be open after the request of the typing
    if (await dropdown.isVisible().catch(() => false)) {
        await page.keyboard.press('Escape');
        await expect(dropdown).toBeHidden({timeout: 5000});
    }
    await grid.waitForSpinners();
    return kind;
}

/** Opens the Create form, probes EVERY tab, checks the defaults it is given, submits empty (the validation must speak), cancels. */
export async function checkCreateForm(grid: GridPage, testInfo: TestInfo, title: string | RegExp, options: {
    expectOn?: string[]; expectOff?: string[]; expectRequired?: string[]; surface?: string
} = {}): Promise<FormDrawer> {
    const form = await grid.openCreate(title);
    const surface = options.surface || `form-${grid.entity}`;
    expectPresentable(await probePage(grid.page, testInfo, surface));
    // the form's own tabs only: a translated field's language tabs (`tab-agreementText-es`, data-node-key "es") are inside a
    // section and visible only when it is open — they are seen with it (215 / QA-653, analysed 2026-12-11)
    const tabs = await form.root.locator('[data-test^="tab-"]').evaluateAll(els => els
        .filter(e => { const key = e.getAttribute('data-node-key') || ''; return !(/^[a-z]{2}(-[A-Za-z]{2})?$/.test(key) && (e.getAttribute('data-test') || '').endsWith(`-${key}`)); })
        .map(e => e.getAttribute('data-test') || '').map(t => t.slice(4)).filter(Boolean));
    for (const tab of tabs.slice(1)) {
        await form.openTab(tab);
        expectPresentable(await probePage(grid.page, testInfo, `${surface}-${tab}`));
    }
    if (tabs.length > 1) await form.openTab(tabs[0]);
    for (const name of options.expectOn || []) await expect(form.control(name), `"${name}" opens ON`).toHaveAttribute('aria-checked', 'true');
    for (const name of options.expectOff || []) await expect(form.control(name), `"${name}" opens OFF`).toHaveAttribute('aria-checked', 'false');
    // antd marks a required field on its label (`label.ant-form-item-required`) inside the field's `.ant-form-item`
    for (const name of options.expectRequired || [])
        // the `has` locator must be page-relative (a locator chained from the root would be looked for INSIDE the item)
        await expect(form.root.locator('.ant-form-item').filter({has: grid.page.locator(`[data-test="${name}"]`)}).first().locator('label.ant-form-item-required'), `"${name}" is marked required`).toHaveCount(1);
    // an empty form refused: at least one validation message, the drawer still open
    await form.save();
    await expect(form.root.locator('.ant-form-item-explain-error').first(), 'the validation speaks on an empty form').toBeVisible({timeout: 15_000});
    await expect(form.root).toBeVisible();
    await form.cancel();
    return form;
}

/** Opens the item page of `row`, opens EVERY tab and probes it; returns the tab names. */
/** `look: false` leaves the record page's look to a test of its own (the task's page, 2026-12-01: a candidate of its own). */
export async function checkItemTabs(grid: GridPage, row: Locator, testInfo: TestInfo, surface = `item-${grid.entity}`, options: {look?: boolean} = {}): Promise<string[]> {
    // the grid's view tabs, measured before leaving: the record's tabs must look like them (1.0.10); a grid without
    // view tabs (Listing tags) is compared with the view tabs measured on the other grids
    const gridTabs = (await grid.viewTabs.count()) ? await tabsStyleOf(grid.viewTabs) : gridViewTabsFor(await uiVariantOf(grid.page));
    // the way back is the grid's address: every tab opened pushes its own address, so the browser's back would land
    // on the record's previous tab, not on the grid
    const back = grid.page.url();
    const item = await test.step('open the first record of the row (its link) — the item page', async () => grid.openItem(row));
    await expect(item.title, 'the item page has a title').toBeVisible({timeout: 30_000});
    if (options.look !== false) await checkRecordLook(item, gridTabs);
    expectPresentable(await probePage(grid.page, testInfo, surface));
    const tabs = await item.tabNames();
    for (const tab of tabs) {
        await test.step(`open the tab "${tab}" of the item page`, async () => {
            await item.openTab(tab);
            expect.soft(await item.edgeToEdge(), `the tab "${tab}": no card, widget or grid stands edge to edge`).toEqual([]);
            expectPresentable(await probePage(grid.page, testInfo, `${surface}-${tab}`));
        });
    }
    // back to the list, by the address it had
    await grid.page.goto(back);
    await grid.waitLoaded();
    return tabs;
}

/** The look of the record page of `row` (opened through its link), against the grid's view tabs — `checkRecordLook` alone. */
export async function checkItemLook(grid: GridPage, row: Locator): Promise<void> {
    const gridTabs = (await grid.viewTabs.count()) ? await tabsStyleOf(grid.viewTabs) : gridViewTabsFor(await uiVariantOf(grid.page));
    const item = await test.step('open the record of the row (its link) — the item page', async () => grid.openItem(row));
    await expect(item.title, 'the item page has a title').toBeVisible({timeout: 30_000});
    await checkRecordLook(item, gridTabs);
}

/**
 * The look of a record page (1.0.10 fix: "default tabs, a grey background, grids edge to edge → the white page with
 * its head and tabs is back, and its tabs look like the grid's view tabs"), in the light theme: the title stands above
 * the tabs, the page stands on its sheet, the tabs have the font, the ink colour, the frame and the background of the grid's view tabs.
 * The sheet and the reference follow the look of the page (`data-ui-variant`): Default — a white page, line tabs; Glass — the frosted
 * sheet, a white rounded tab (QA-786 / QA-790 / QA-792 declined 2026-12-30: the check expected Default on a page in Glass).
 */
export async function checkRecordLook(item: ItemPage, gridTabs: TabsStyle): Promise<void> {
    await test.step('the record page looks like a record page: head, its sheet, the tabs of the grid', async () => {
        const variant = await uiVariantOf(item.page);
        const sheet = RECORD_SHEET[variant];
        const look = await item.look();
        // a bug the run tolerates (--tolerate QA-575: the task's page) — its exact fact is recorded „толерирано“, not failed
        const tolerated: Finding[] = [];
        const tolerates = (fact: string) => {
            const bug = toleratedBy('record-look', item.page.url(), fact);
            if (bug) tolerated.push({severity: 'tolerated', tag: bug, message: `${fact} (${item.page.url()})`});
            return !!bug;
        };
        if (!(look.titleBottom > look.tabsTop && tolerates('tabs above the title')))
            expect.soft(look.titleBottom, `the title stands above the tabs (title ends at ${look.titleBottom}px, tabs start at ${look.tabsTop}px)`).toBeLessThanOrEqual(look.tabsTop);
        if (!(look.pageBackground !== sheet && tolerates(`background ${look.pageBackground}`)))
            expect.soft(look.pageBackground, variant === 'glass' ? 'the record page stands on the glass sheet (Glass)' : 'the record page is white, not grey').toBe(sheet);
        if (tolerated.length) await test.info().attach('probe-record-look.json', {body: JSON.stringify({surface: 'record-look', findings: tolerated}), contentType: 'application/json'});
        expect.soft(look.tabs.font, 'the record\'s tabs have the font of the grid\'s view tabs').toBe(gridTabs.font);
        expect.soft(look.tabs.ink, 'the record\'s active tab is underlined like the grid\'s').toBe(gridTabs.ink);
        expect.soft(look.tabs.border, 'the record\'s tabs have no frame of their own (not the default card tabs)').toBe('0px');
        // the reference of the look, as before for Default (a grid's measured tab may be its card tab): transparent line tabs in
        // Default, the white rounded tab in Glass
        expect.soft(look.tabs.background, variant === 'glass' ? 'the record\'s tabs have the white tab of Glass' : 'the record\'s tabs have no background of their own').toBe(gridViewTabsFor(variant).background);
    });
}

/** The count at the end of a creating spec: the records registered by `spec` for `entity` all exist, and the entity
 *  holds exactly as many records with the suite's names as the manifest says. */
export async function expectCreatedCount(api: ApiHelper, entity: string, spec: string, searchTerm = 'QA '): Promise<void> {
    const mine = createdIn(entity, spec);
    expect(mine.length, `records of ${entity} registered by ${spec}`).toBeGreaterThan(0);
    for (const record of mine) expect(await api.read(entity, record.id), `${entity} "${record.name}" (${record.id}) exists`).toBeTruthy();
    // by the exact names of the manifest, page by page (the account holds the QA person's demo data since 2026-12-21 —
    // never „among the first 200“ of a search that finds every word); `searchTerm` is kept for the callers, not needed
    void searchTerm;
    const found = new Set<string>();
    for (const name of [...new Set(mine.map(m => m.name))])
        for (const r of await api.findExact<any>(entity, 'name', name)) found.add(String(r.id));
    expect(found.size, `${entity} records named by the suite (by their exact names)`).toBe(mine.length);
}

/** Finds the id of the record just saved through the form (by the name typed into it) — for the manifest. */
export async function idOfSaved(api: ApiHelper, entity: string, name: string, field = 'name'): Promise<string> {
    // by the EXACT name, page by page (2026-12-21: the demo data of the account crowd a search that finds every word)
    // a field that is not a plain string of the record (a nested label) falls back to the old match inside the record
    const hit = (await api.findExact<any>(entity, field, name))[0]
        || (await api.search<any>(entity, {searchTerm: name, size: 100})).find(r => JSON.stringify(r).includes(name));
    expect(hit?.id, `${entity} "${name}" is readable through the API after Save`).toBeTruthy();
    return hit.id;
}

/** The columns whose every shown value is Yes or No (a filterable Yes / No column), from the rows on the page. */
export async function yesNoColumns(grid: GridPage): Promise<string[]> {
    const keys: string[] = [];
    for (const c of await grid.columns()) {
        if (!c.filterable) continue;
        const cells = (await grid.cellTexts(c.key)).filter(Boolean);
        if (cells.length && cells.every(v => v === 'Yes' || v === 'No')) keys.push(c.key);
    }
    return keys;
}

/**
 * A Yes / No column's filter speaks Yes / No (not a translation key) and its Yes leaves only Yes rows; cleared after. The
 * generic filter of checkGridColumns takes the FIRST option when „Yes“ is not offered (1.0.62/63: `yesNo._0` / `yesNo._1`) —
 * its failure then says „No left after Yes“ instead of the cause. Soft. (600 keeps its own copy, written first, until it is
 * re-trialled with this one.)
 */
export async function checkYesNoFilter(grid: GridPage, testInfo: TestInfo, pageId: string, key: string): Promise<void> {
    await test.step(`${pageId}: the filter „${key}“ offers Yes and No, and Yes leaves only Yes`, async () => {
        const options = await grid.filterOptions(key);
        testInfo.annotations.push({type: `${pageId} › ${key} — филтър`, description: options.join('; ') || 'No data'});
        // the filter lists the values the rows hold (the developer's fix of QA-673, 2026-12-16: one value is enough — every daily
        // view „No“ in cta / ctd, the night of 2026-12-16): every value it offers is Yes or No, and it offers one at least
        const labels = options.map(o => o.replace(/\s*\(\d+\)$/, ''));
        expect.soft(labels.length ? labels.filter(l => l !== 'Yes' && l !== 'No') : ['(no value)'], `${pageId}: the filter „${key}“ speaks Yes / No (not a translation key)`).toEqual([]);
        const yes = options.some(o => /^Yes\b/.test(o)) ? /^Yes\b/ : options.some(o => /yesNo\._1/.test(o)) ? /yesNo\._1/ : null;
        if (!yes) {
            testInfo.annotations.push({type: `${pageId} › ${key}`, description: 'филтърът няма стойност „Да“ — филтриране по „Да“ не се проверява'});
            return;
        }
        try {
            const sent = await grid.applyFilterOption(key, yes);
            expect.soft(sent, `${pageId}: the filter „${key} = Yes“ asks the server (a search request)`).toBe(true);
            const left = await grid.cellTexts(key);
            expect.soft(left.length, `${pageId}: rows left after „${key} = Yes“`).toBeGreaterThan(0);
            expect.soft(left.filter(c => c !== 'Yes'), `${pageId}: after „${key} = Yes“ only Yes rows are left`).toEqual([]);
        } finally {
            await grid.clearFilters();
        }
    });
}

export type {Page};
