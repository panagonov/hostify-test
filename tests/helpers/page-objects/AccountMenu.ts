import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';

/**
 * The person's own menu (top right, `person-menu`): Profile, Dark theme, Change password, Logout, Sign out everywhere —
 * and its Change password dialog (scenario 16; look 2026-11-24/25: a modal titled "Change password" with the fields
 * `change-password-current`, `-new`, `-repeat` and the buttons Cancel and "Save and sign in again"; the rules are not
 * written in it).
 */
export class AccountMenu extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    get trigger(): Locator {
        return this.page.locator('[data-test="person-menu"]');
    }

    get changePasswordItem(): Locator {
        return this.page.locator('[data-test="person-menu-change-password"]');
    }

    /** The Change password dialog. */
    get dialog(): Locator {
        return this.page.locator('[role=dialog]:visible').filter({has: this.page.locator('[data-test="change-password-new"]')}).last();
    }

    field(which: 'current' | 'new' | 'repeat'): Locator {
        return this.page.locator(`[data-test="change-password-${which}"]`);
    }

    /** The messages under the new password (1.0.40: „The password needs …“, one line per rule missed — the box that
     *  holds them); none when the value is accepted. */
    get newFieldMessage(): Locator {
        return this.dialog.locator('.ant-form-item').filter({has: this.field('new')}).locator('.ant-form-item-explain');
    }

    get saveButton(): Locator {
        return this.dialog.getByRole('button', {name: /Save and sign in again/});
    }

    get cancelButton(): Locator {
        return this.dialog.getByRole('button', {name: /^Cancel$/});
    }

    /** The messages of the dialog: field errors, alerts. */
    async messages(): Promise<string> {
        return (await this.dialog.locator('.ant-form-item-explain, .ant-alert, .ant-form-item-extra').allInnerTexts()).join(' · ');
    }

    async openChangePassword() {
        await this.trigger.click();
        await expect(this.changePasswordItem, 'the person\'s menu offers Change password').toBeVisible({timeout: 10_000});
        await this.changePasswordItem.click();
        await expect(this.dialog, 'the Change password dialog').toBeVisible({timeout: 15_000});
    }

    async closeWithCancel() {
        await this.cancelButton.click();
        // a changed form asks "discard?" — confirm (the popover comes a moment after the click)
        const confirm = this.page.locator('.ant-popover:visible .ant-btn-primary').first();
        if (await confirm.waitFor({state: 'visible', timeout: 2_000}).then(() => true, () => false)) await confirm.click();
        await expect(this.dialog).toBeHidden({timeout: 15_000});
    }
}
