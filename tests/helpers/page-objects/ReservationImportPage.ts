import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Reservations › Excel import (1.0.36): the form „Create reservation import“ (data-test `file`, `defaultSource`,
 * `dateFormat`, `runAutomations`, `updateExisting`, `form-save`) and the import's record page (CSV template, Validate,
 * then the run and the undo; the result: rows, imported, skipped, errors). Only OUR file with OUR data is ever imported
 * (CLAUDE.md); „Run automations“ and „Update existing“ stay OFF. GAP: the record page's buttons have no data-test.
 */
export class ReservationImportPage extends BasePage {
    constructor(page: Page) { super(page); }
    get form(): Locator { return this.page.getByRole('dialog').filter({hasText: /Create reservation import/}).last().or(this.page.locator('.ant-drawer-open .ant-drawer-section').filter({hasText: /Create reservation import/})).first(); }
    get fileInput(): Locator { return this.form.locator('input[type=file]').first(); }
    control(dt: string): Locator { return this.form.locator(`[data-test="${dt}"]`); }
    get save(): Locator { return this.form.locator('[data-test="form-save"]'); }
    get validate(): Locator { return this.page.getByRole('button', {name: /^\s*(check\s+)?Validate\s*$/}); }
    get run(): Locator { return this.page.getByRole('button', {name: /^\s*(\S+\s+)?(Run|Import|Run import|Start import)\s*$/}).filter({hasNotText: /template/i}).first(); }
    get undo(): Locator { return this.page.getByRole('button', {name: /^\s*(\S+\s+)?Undo(\s+import)?\s*$/}).first(); }
    get confirm(): Locator { return this.page.locator('.ant-popover:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary').first(); }
    async confirmIfAsked() { if (await this.confirm.waitFor({state: 'visible', timeout: 3_000}).then(() => true, () => false)) await this.confirm.click(); }
}
