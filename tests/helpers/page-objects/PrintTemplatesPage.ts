import {type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * Other features › Owners settings › Print templates — a CARD list, not a grid (1.0.86). LOOK ONLY (the QA person, 2026-12-15/16):
 * the templates are the account's defaults (Invoice, Owner statement, Management contract …) — never saved, removed or changed.
 * Each card carries „Drag into the assistant“ (the AI assistant — never dragged, never clicked).
 * GAP (docs/selectors.md, 2026-12-16): the card's name and „Create a new print template“ have no data-test — the card's head
 * (antd class) and the button's name.
 */
export class PrintTemplatesPage extends BasePage {
    static readonly PATH = '/ourFeatures/ownersSettings/printTemplates';

    constructor(page: Page) {
        super(page);
    }

    /** One card per template (`data-test="card-item"`). */
    get cards(): Locator {
        return this.page.locator('[data-test="card-item"]');
    }

    /** The cards' head texts (the name and the status, e.g. „Invoice A4 Active“). */
    async cardHeads(): Promise<string[]> {
        return (await this.cards.locator('.ant-card-head').allInnerTexts()).map(t => t.replace(/\s+/g, ' ').trim());
    }

    /** „Create a new print template“ — opened only to be closed with Cancel. */
    get createButton(): Locator {
        return this.page.getByRole('button', {name: /Create a new print template/i});
    }

    /** The page is loaded when its cards are on the screen. */
    async waitLoaded(timeout = 45_000) {
        await this.cards.first().waitFor({state: 'visible', timeout});
    }
}
