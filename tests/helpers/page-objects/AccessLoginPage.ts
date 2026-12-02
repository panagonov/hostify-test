import {type Locator, type Page} from '@playwright/test';
import {LoginPage} from './LoginPage';

/**
 * The sign-in when the access state cannot be checked (1.0.11, scenario 15): the message and the "try again" button.
 * Seen 2026-11-25: a card „Access check unavailable“ — „We cannot verify your access right now. Please try again shortly.“ —
 * with Try again and Sign out. No data-test yet (GAP, docs/selectors.md): the fallbacks below are by role and text.
 */
export class AccessLoginPage extends LoginPage {
    constructor(page: Page) {
        super(page);
    }

    get accessRetry(): Locator {
        return this.page.locator('[data-test="login-access-retry"]').or(this.page.getByRole('button', {name: /try again|retry/i})).first();
    }

    get accessMessage(): Locator {
        return this.page.locator('[data-test="login-access-message"]').or(this.page.getByText(/cannot verify your access|access.*(cannot|could not|can't) be (checked|verified)/i)).first();
    }
}
