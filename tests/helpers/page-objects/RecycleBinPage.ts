import {type Locator, type Page} from '@playwright/test';
import {GridPage} from './GridPage';

/**
 * Other features › Settings › Recycle bin (1.0.84) — LOOK ONLY (the QA person, 2026-12-15): never Restore, Delete permanently
 * or Empty bin (the network guard refuses them whatever the method — `channel-guard.ts` → `isRecycleBinAction`). Its controls
 * are only READ by state.
 * GAP: no data-test on „Empty bin“, a row's Restore and Delete permanently (docs/selectors.md, 2026-12-15) — their names.
 */
export class RecycleBinPage extends GridPage {
    static readonly PATH = '/ourFeatures/ourSettings/recycleBin';

    constructor(page: Page) {
        super(page, 'recycleBin');
    }

    /** „Empty bin“ in the toolbar — read, never pressed. */
    get emptyBin(): Locator {
        return this.page.getByRole('button', {name: /Empty bin/i}).first();
    }

    /** The menu's entry of the page (Other features › Settings, `data-test="recycleBin"`). */
    get menuEntry(): Locator {
        return this.page.locator('[data-test="recycleBin"]');
    }

    /** The column headers as the grid shows them. */
    async headers(): Promise<string[]> {
        return (await this.page.locator('.ant-table thead th').allInnerTexts()).map(t => t.trim()).filter(Boolean);
    }
}
