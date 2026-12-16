import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Listings › a listing (`/listingsMenu/listings/<id>/<tab>`, 1.0.86): the record page with 24 tabs. Its content tabs (Info,
 * Rooms, Descriptions, Fees, Seasonal policy) are edited IN PLACE: Info's sections are cards (`data-test="section-card-<name>"`)
 * whose „⋮“ menu holds Edit; the other tabs have `listing-content-edit`; both save with `listing-content-save` (look of
 * 2026-12-16); Info's cards save with their own Save. Info carries „Duplicate“ (`listing-duplicate`) and „Clone to channel“ (`listing-clone` — NEVER pressed: channels).
 * GAP (docs/selectors.md): the card's „⋮“ and its „Edit“ item have no data-test of their own — the card's first button, the
 * menu item's name.
 */
export class ListingRecord extends BasePage {
    /** The last write a save sent (method and path) — recorded by the specs. */
    lastWrite = '';
    constructor(page: Page) {
        super(page);
    }

    async open(id: string, tab = 'info') {
        await this.goto(`/listingsMenu/listings/${id}/${tab}`);
        await this.settle(20_000);
    }

    card(name: string): Locator {
        return this.page.locator(`[data-test="section-card-${name}"]`).first();
    }

    get saveButton(): Locator {
        // Info's cards save with their own „Save“ (no data-test — GAP), the content tabs with `listing-content-save`
        return this.page.locator('[data-test="listing-content-save"]:visible')
            .or(this.page.getByRole('button', {name: /^\s*(check\s+)?Save\s*$/}).filter({visible: true})).first();
    }

    get contentEdit(): Locator {
        return this.page.locator('[data-test="listing-content-edit"]:visible').first();
    }

    get duplicateButton(): Locator {
        return this.page.locator('[data-test="listing-duplicate"]');
    }

    /** „Clone to channel“ — only seen, NEVER pressed (it reaches a channel). */
    get cloneToChannel(): Locator {
        return this.page.locator('[data-test="listing-clone"]');
    }

    /** Info: a section card's „⋮“ → Edit; the card turns into its form. */
    async editCard(name: string) {
        const card = this.card(name);
        await expect(card, `the section „${name}“`).toBeVisible({timeout: 30_000});
        await card.locator('button').first().click();
        await this.page.locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({hasText: /^\s*Edit\s*$/}).first().click();
        await expect(this.saveButton, `the section „${name}“ is in edit`).toBeVisible({timeout: 15_000});
    }

    /** A content tab's Edit (Rooms, Descriptions, Fees, Seasonal policy). */
    async editContent() {
        await this.contentEdit.click();
        await expect(this.saveButton, 'the tab is in edit').toBeVisible({timeout: 15_000});
    }

    /** The control of a field in edit by its label (an antd form item). */
    field(label: string | RegExp): Locator {
        const re = typeof label === 'string' ? new RegExp(`^\\s*${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`) : label;
        return this.page.locator('.ant-form-item').filter({has: this.page.locator('.ant-form-item-label').filter({hasText: re})}).first();
    }

    /** A text field in edit by its data-test (the engine's `<index>,<field>`, e.g. `0,name`, `1,title`). */
    input(dataTest: string): Locator {
        const c = this.page.locator(`[data-test="${dataTest}"]`).first();
        return c.locator('input, textarea').or(this.page.locator(`input[data-test="${dataTest}"], textarea[data-test="${dataTest}"]`)).first();
    }

    /** A select in edit by its data-test, an option by its exact text. */
    async pickByTest(dataTest: string, option: string | RegExp) {
        await this.page.locator(`[data-test="${dataTest}"]`).first().click();
        const re = typeof option === 'string' ? new RegExp(`^\\s*${option}\\s*$`) : option;
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: re}).first();
        await expect(o, `the option „${option}“ of ${dataTest}`).toBeVisible({timeout: 15_000});
        await o.click();
    }

    /** Fees in edit: each line is a block of form items starting with „Fee type“; the count of lines. */
    async feeLines(): Promise<number> {
        return this.page.getByRole('combobox', {name: /^\*?\s*Fee type$/}).count();
    }

    /** The n-th of `l`, or the LAST when `i` < 0 (a new fee line is always the last — 1.0.86: line 0 „Accommodation“ names
     *  its controls otherwise, so counting from the top is not safe; look of 2026-12-16). */
    private nth(l: Locator, i: number): Locator {
        return i < 0 ? l.last() : l.nth(i);
    }

    /** The form item `label` of the fee line `i` (0-based: the n-th item with that label; < 0: the last). */
    lineItem(i: number, label: string): Locator {
        // a required field's label carries „*“ (1.0.86: „* Fee type“) — accepted before the name
        const re = new RegExp(`^\\s*\\*?\\s*${label.replace(/[()]/g, m => '\\' + m)}\\s*$`);
        return this.nth(this.page.locator('.ant-form-item').filter({has: this.page.locator('.ant-form-item-label').filter({hasText: re})}), i);
    }

    async pickInLine(i: number, label: string, option: string | RegExp) {
        await this.nth(this.page.getByRole('combobox', {name: new RegExp(`^\\*?\\s*${label}$`)}), i).click();
        const re = typeof option === 'string' ? new RegExp(`^\\s*${option}\\s*$`) : option;
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: re}).first();
        await expect(o, `the option „${option}“ of „${label}“ (line ${i})`).toBeVisible({timeout: 15_000});
        await o.click();
    }

    /** „Fee type“ of a fee line: a search box with its own button (1.0.86) — typed, the option picked from its list. */
    async feeTypeInLine(i: number, name: string) {
        const box = this.nth(this.page.getByRole('combobox', {name: /^\*?\s*Fee type$/}), i);
        await box.click();
        await box.pressSequentially(name, {delay: 30});
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: new RegExp(`^\\s*${name}\\s*$`)}).first();
        await expect(o, `the fee type „${name}“ is offered`).toBeVisible({timeout: 15_000});
        await o.click();
        // the chosen fee type is the search box's VALUE (not its text) — read there (debug of 2026-12-16)
        await expect(box, `„${name}“ is the fee type of the line`).toHaveValue(name, {timeout: 10_000});
    }

    /** The first option of a select of a fee line; its text. */
    async pickFirstInLine(i: number, label: string, prefer?: RegExp): Promise<string> {
        await this.nth(this.page.getByRole('combobox', {name: new RegExp(`^\\*?\\s*${label}$`)}), i).click();
        const all = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option');
        await expect(all.first(), `the options of „${label}“`).toBeVisible({timeout: 15_000});
        const o = prefer && await all.filter({hasText: prefer}).count() ? all.filter({hasText: prefer}).first() : all.first();
        await o.scrollIntoViewIfNeeded();
        await expect(o, `an option of „${label}“ (line ${i})`).toBeVisible({timeout: 15_000});
        const t = (await o.innerText()).trim();
        await o.click();
        return t;
    }

    async fillInLine(i: number, label: string, value: string) {
        await this.lineItem(i, label).locator('input').first().fill(value);
        await expect(this.lineItem(i, label).locator('input').first(), `„${label}“ (line ${i}) = ${value}`).toHaveValue(new RegExp(`^${value}(\\.0+)?$`));
    }

    /** Removes the fee line `i` with its own remove button (GAP: no data-test — the line's delete / minus icon). */
    async removeLine(i: number) {
        // the line's red remove button right of its Status (an icon „minus-circle“)
        await this.nth(this.page.getByRole('button', {name: 'minus-circle'}), i).click();
    }

    async pick(label: string | RegExp, option: string | RegExp) {
        await this.field(label).locator('.ant-select').first().click();
        const re = typeof option === 'string' ? new RegExp(`^\\s*${option}\\s*$`) : option;
        const o = this.page.locator('.ant-select-dropdown:visible .ant-select-item-option').filter({hasText: re}).first();
        await expect(o, `the option „${option}“ of „${label}“`).toBeVisible({timeout: 15_000});
        await o.click();
    }

    /** Saves the edit and waits for the answer of the listing's write; returns the server's message when it refused. */
    async save(): Promise<string> {
        // the content tabs save the listing (`PUT /listing`); Fees may save through their own records — any write of the app's API
        // that is not a read (search, grid, quote, the person's own UI state)
        const answer = this.page.waitForResponse(r => {
            const m = r.request().method();
            if (m === 'GET' || m === 'OPTIONS' || !r.url().includes('/api/')) return false;
            return !/\/(search|engine\/grid|quote|userUiState|gridDecorator|assistant|telemetry)/i.test(r.url().split('/api')[1] || '');
        }, {timeout: 30_000});
        await this.saveButton.click();
        const res = await answer;
        const body: any = await res.json().catch(() => ({}));
        this.lastWrite = `${res.request().method()} ${res.url().split('/api')[1]?.split('?')[0]}`;
        return body?.success === false || res.status() >= 400 ? String(body?.message || body?.error || res.status()) : '';
    }

    /** Info › General › Edit › „PMS Services“ = status; saved; a refusal fails here. */
    async setStatus(status: 'Active' | 'Inactive' | 'Archived') {
        const refusal = await this.trySetStatus(status);
        expect(refusal, `PMS Services → ${status} is saved`).toBe('');
        await expect(this.saveButton, 'the section leaves edit').toBeHidden({timeout: 20_000});
    }

    /** The same, a refusal RETURNED (its message, or the error shown) — for the status changes the application refuses. */
    async trySetStatus(status: string): Promise<string> {
        await this.editCard('general');
        await this.pick('PMS Services', status);
        const refusal = await this.save();
        if (refusal) return refusal;
        const shown = this.page.locator('.ant-message-error, .ant-notification-notice-error, .ant-form-item-explain-error').first();
        return await shown.isVisible().catch(() => false) ? (await shown.innerText()).trim() : '';
    }

    /** „Duplicate“: the copy's id (the page it lands on, or the API's answer). */
    async duplicate(originalId: string): Promise<string> {
        const answer = this.page.waitForResponse(r => /\/api\/listing\//.test(r.url()) && r.request().method() === 'POST' && /duplic|copy|clone/i.test(r.url()), {timeout: 60_000});
        await this.duplicateButton.click();
        const confirm = this.page.locator('.ant-modal:visible, .ant-popover:visible').getByRole('button', {name: /^\s*(OK|Yes|Duplicate|Confirm)\s*$/});
        if (await confirm.first().isVisible({timeout: 3000}).catch(() => false)) await confirm.first().click();
        const res = await answer;
        const body: any = await res.json().catch(() => ({}));
        // 1.0.86: `POST /listing/duplicateListing` → {data: {listing: {…}}}; the page then opens the copy („<name> (copy)“)
        let id = body?.data?.listing?.id || body?.data?.id || '';
        if (!id) {
            await expect(this.page, 'the copy\'s page opens').not.toHaveURL(new RegExp(originalId), {timeout: 30_000});
            id = (this.page.url().match(/listings\/([0-9a-f-]{36})/) || [])[1] || '';
        }
        expect(id, `Duplicate gives the copy (${res.url().split('/api')[1]}: ${JSON.stringify(body).slice(0, 200)})`).toBeTruthy();
        expect(id, 'the copy is a new listing').not.toBe(originalId);
        return id;
    }
}
