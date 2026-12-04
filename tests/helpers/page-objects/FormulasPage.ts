import {Page, Locator} from '@playwright/test';

/**
 * Settings › Formulas (group 7): one tab per reservation source, two formulas and a Save. Data-tests of the 1.0.47 look;
 * the tabs have none (a GAP for docs/selectors.md — the role „tab“ by the source's name meanwhile).
 */
export class FormulasPage {
    constructor(private page: Page) {}

    tabs(): Locator {
        return this.page.getByRole('tab');
    }

    async openSource(name: string) {
        await this.tabs().first().waitFor({timeout: 45_000}); // after a reload the source tabs come late
        // the name STARTS the tab: a source with a saved formula of its own may carry a mark after it (TODO: read it in the trial)
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        await this.page.getByRole('tab', {name: new RegExp(`^\\s*${escaped}`)}).first().click();
    }

    net(): Locator {
        return this.page.locator('[data-test="revenue-formula-netRevenueFormula"]:visible').first();
    }

    owner(): Locator {
        return this.page.locator('[data-test="revenue-formula-ownerRevenueFormula"]:visible').first();
    }

    async save() {
        await this.page.locator('[data-test="revenue-formulas-save"]:visible').first().click();
    }
}
