import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Other features › Documents (group 9, the look of 2026-12-08, 1.0.63) — what the grids do not cover:
 * - Document categories › „Schema view“: a toggle above the grid that shows the panel „Document schema“ (the relations of the
 *   categories: owner, property, vendor …; its read is `POST /document/loadDocumentSchema`);
 * - Expected documents › „Matrix“ (`data-test="expectation-matrix-open"`): the panel „Expected documents by month“ with its year.
 * GAPS (docs/selectors.md): no data-test on the Schema view toggle, the schema panel, or the matrix panel — their texts.
 */
export class DocumentsPages extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    get schemaViewToggle(): Locator {
        return this.page.getByText(/^\s*Schema view\s*$/).first();
    }

    /** The panel the toggle shows: from its title „Document schema“ on (the text of the page after it). */
    async schemaText(): Promise<string> {
        await expect(this.page.getByText(/^\s*Document schema\s*$/).first(), 'the panel „Document schema“').toBeVisible({timeout: 20_000});
        const body = (await this.page.locator('body').innerText()).replace(/\s+/g, ' ');
        return body.slice(body.indexOf('Document schema'));
    }

    get matrixButton(): Locator {
        return this.page.locator('[data-test="expectation-matrix-open"]');
    }

    /** The matrix panel „Expected documents by month“, its text read. */
    async matrixText(): Promise<string> {
        const title = this.page.getByText(/Expected documents by month/).first();
        await expect(title, 'the panel „Expected documents by month“').toBeVisible({timeout: 20_000});
        const body = (await this.page.locator('body').innerText()).replace(/\s+/g, ' ');
        return body.slice(body.indexOf('Expected documents by month'));
    }
}
