import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Finance › Invoices — the invoice's page form, „Create invoice“ / „Edit invoice“ (look 2026-11-30, 1.0.42): Info
 * (`period,from`, `period,to`, `overdueDate`, `toCompany` = the client, picked from the guests; `status`, Draft by default —
 * Draft | Pending approval | Issued | Reversal), Documents, Items (`section-itemsList`; an item made by hand goes through
 * an „Add line“ drawer: `name` = Item (required), Quantity, VAT %, the prices it computes), the footer `form-cancel` /
 * `form-save-close`. „Create a new invoice“ opens the „Add line“ drawer by itself — TWICE, one over the other (a candidate).
 * GAP: no data-test on the drawer's number fields — by their labels (docs/selectors.md → Gaps).
 */
export class InvoicePage extends BasePage {
    constructor(page: Page) { super(page); }

    get title(): Locator { return this.page.getByText(/^(Create|Edit) invoice$/).first(); }
    get client(): Locator { return this.locator('toCompany'); }
    get status(): Locator { return this.locator('status'); }
    get overdueDate(): Locator { return this.page.locator('input[data-test="overdueDate"]'); }
    get items(): Locator { return this.locator('section-itemsList'); }

    /** The page's own Save / Cancel — not the ones of an „Add line“ drawer. */
    get save(): Locator { return this.page.locator('[data-test="form-save-close"]:not(.ant-drawer *)').first(); }
    get cancel(): Locator { return this.page.locator('[data-test="form-cancel"]:not(.ant-drawer *)').first(); }

    /** The open „Add line“ drawers; the one on top is the last. */
    get lineDrawers(): Locator { return this.page.locator('.ant-drawer-open'); }
    get line(): Locator { return this.lineDrawers.last(); }
    get lineName(): Locator { return this.line.locator('input[data-test="name"]'); }
    lineField(label: RegExp): Locator {
        return this.line.locator('.ant-form-item').filter({has: this.page.locator('label', {hasText: label})}).locator('input').first();
    }
    /** Items' „Add line“ (the fix note of QA-564: `[data-test="section-itemsList"] [data-test="grid-create"]`). */
    get addLineButton(): Locator { return this.locator('section-itemsList').locator('[data-test="grid-create"]').first(); }
    /** The Issuer — required since the fix of QA-564 (seen 2026-12-05, 1.0.52); no data-test seen yet: its combobox's name. */
    get issuer(): Locator { return this.page.getByRole('combobox', {name: /Issuer/}).first(); }
    /**
     * The Issuer „QA Issuer“ — a permanent company the developer creates in the QA account (feedback/2026-12-05-1-0-52-a-
     * permanent-issuer-company-qa-issuer.md); the suite only PICKS it, never creates, edits or removes an issuer company (the
     * QA person, 2026-12-05). Until it exists the check fails here with „чака фирма-издател“.
     */
    async pickIssuer(name = 'QA Issuer'): Promise<string> {
        // the form fills the Issuer by itself with the account's management company (seen 2026-12-30 on 1.0.127: typing
        // went INTO the shown name → „…AlojamentSunny Stayso Local, Lda.“, no results): already that one → nothing to do
        const shown = (await this.issuer.inputValue()).trim();
        if (shown === name) return `${shown} (already filled by the form)`;
        await this.issuer.click();
        // anything else in the field is replaced, never typed into; the first two words, then the option by its WHOLE name
        await this.page.keyboard.press('ControlOrMeta+A');
        await this.page.keyboard.press('Backspace');
        await this.page.keyboard.type(name.split(/\s+/).slice(0, 2).join(' '), {delay: 40});
        // the name as it is (a demo company's „… Lda.“ holds regex signs — the trial of 2026-12-30)
        const exact = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const option = this.page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: new RegExp(`^\\s*${exact}\\s*$`)}).first();
        await expect(option, `the issuer „${name}“ — чака фирма-издател (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md)`).toBeVisible({timeout: 20_000});
        const text = (await option.innerText()).trim();
        await option.click();
        return text;
    }
    /**
     * The „Add line“ drawer, ready for a line: since the fix of QA-558 (seen 2026-12-05, 1.0.52) „Create a new invoice“ no
     * longer opens it by itself — it is opened with „Add line“; before, it came by itself (twice). Returns how many drawers
     * stood open BEFORE the button was needed (0, 1, or the bug's 2).
     */
    async openLine(): Promise<number> {
        await this.settle();
        const before = await this.lineDrawers.count();
        if (!before) await this.addLineButton.click();
        await expect(this.lineDrawers.first(), 'the „Add line“ drawer').toBeVisible({timeout: 15_000});
        return before;
    }
    get lineSave(): Locator { return this.line.locator('[data-test="form-save-close"]'); }
    get lineError(): Locator { return this.line.locator('.ant-form-item-explain-error').first(); }

    /** A refusal of the page's Save: a message under a field, or the server's error notice. */
    get refusal(): Locator {
        return this.page.locator('.ant-form-item-explain-error:visible').or(this.page.locator('.ant-notification-notice-error:visible, .ant-message-error:visible')).first();
    }

    /** Every open „Add line“ drawer closed with its Cancel (a changed one asks „discard?“ — confirmed). */
    async closeLines() {
        for (let i = 0; i < 5 && await this.lineDrawers.count(); i++) {
            const before = await this.lineDrawers.count();
            await this.line.locator('[data-test="form-cancel"]').click();
            const confirm = this.page.locator('.ant-popover:visible .ant-btn-primary').first();
            if (await confirm.waitFor({state: 'visible', timeout: 2_000}).then(() => true, () => false)) await confirm.click();
            await expect(this.lineDrawers, 'an „Add line“ drawer closes').toHaveCount(before - 1, {timeout: 10_000});
        }
    }

    /** The page left with its Cancel, nothing saved (a changed form asks „discard?“ — confirmed). */
    async discard() {
        await this.cancel.click();
        const confirm = this.page.locator('.ant-popover:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary').first();
        if (await confirm.waitFor({state: 'visible', timeout: 3_000}).then(() => true, () => false)) await confirm.click();
        await expect(this.title, 'the page „Create invoice“ is left').toBeHidden({timeout: 15_000});
    }

    /** The client: typed into `toCompany` and picked from its list (the guests of the account). */
    async pickClient(name: string) {
        await this.client.click();
        await this.page.keyboard.type(name, {delay: 40});
        const option = this.page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: name}).first();
        await expect(option, `the client „${name}“ in the list`).toBeVisible({timeout: 20_000});
        await option.click();
    }

    /** A date box: the day CLICKED in its calendar (DD-MM-YYYY, the cell's title), as a person picks it. */
    async pickDate(input: Locator, isoDay: string) {
        await input.click();
        const calendar = this.page.locator('.ant-picker-dropdown:visible').last();
        await expect(calendar, 'the calendar').toBeVisible({timeout: 10_000});
        const [y, m, d] = isoDay.split('-');
        const cell = calendar.locator(`td[title="${d}-${m}-${y}"], td[title="${isoDay}"]`).first();
        for (let i = 0; i < 36 && !(await cell.isVisible()); i++) await calendar.locator('.ant-picker-header-next-btn').first().click();
        await expect(cell, `the day ${d}-${m}-${y}`).toBeVisible({timeout: 10_000});
        await cell.click();
        await expect(input, `the box shows ${d}-${m}-${y}`).toHaveValue(`${d}-${m}-${y}`, {timeout: 10_000});
    }
}
