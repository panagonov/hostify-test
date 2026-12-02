import {expect, type Locator, type Page} from '@playwright/test';
import {GridPage} from './GridPage';

/**
 * Settings › Roles (`/app/settings/securityGroups`, entity `securityGroup`): the account's roles. Scenario 18
 * (reports/test-scenarios/batch2-1.0.26.md). Look 2026-11-25: the row has no menu and opens nothing; its only button is
 * Clone (`role-clone`, it opens the „Clone role“ dialog); the predefined roles are `denyRemove` (no Delete); a new role: „Create a new security group“.
 */
export class RolesPage extends GridPage {
    constructor(page: Page) {
        super(page, 'securityGroup');
    }

    async navigate() {
        await this.goto('/settings/securityGroups');
        await this.waitLoaded();
    }

    /** The row's Clone — the copy icon (`role-clone`, 1.0.26: the only button of a predefined role's row). */
    cloneButton(row: Locator): Locator {
        return row.locator('[data-test="role-clone"]').or(row.locator('button:has(.anticon-copy)')).first();
    }

    /** The "Clone role" dialog the row's Clone opens (look 2026-11-25): a name (`role-clone-name`, „<role> (copy)“) and Clone. */
    get cloneDialog(): Locator {
        return this.page.locator('[role=dialog]:visible').filter({has: this.page.locator('[data-test="role-clone-name"]')}).last();
    }

    get cloneName(): Locator {
        return this.page.locator('[data-test="role-clone-name"]');
    }

    get cloneOk(): Locator {
        return this.page.locator('[data-test="role-clone-ok"]');
    }

    /** The row's Delete, if it has one (the predefined roles have none — denyRemove). */
    deleteButton(row: Locator): Locator {
        return row.locator('[data-test="role-delete"], [data-test="grid-row-delete"]').or(row.locator('button:has(.anticon-delete)')).first();
    }

    /** The "Yes / OK" of the confirmation a Delete asks (a popover or a modal; fallback until it has a data-test). */
    get confirmButton(): Locator {
        return this.page.locator('[data-test="confirm-yes"], .ant-popover:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary').first();
    }

    /** The buttons of a row, by data-test or icon — written in the report. */
    async rowButtons(row: Locator): Promise<string> {
        return (await row.locator('button, a').evaluateAll(es => es.map(e => e.getAttribute('data-test') || e.querySelector('.anticon')?.className.match(/anticon-[\w-]+/)?.[0] || (e.textContent || '').trim()))).join(', ') || 'none';
    }

    /**
     * The rights of a role's form that concern the channels and the plugins, as "name: on/off" lines — the visible
     * switches / checkboxes whose row names a channel or plugin right (Sync, Push, Connect, Install, Configure).
     */
    async channelAndPluginRights(root: Locator): Promise<string[]> {
        return root.evaluate(el => Array.from(el.querySelectorAll('.ant-form-item, tr, .ant-checkbox-wrapper, .ant-list-item'))
            .filter(e => (e as HTMLElement).offsetParent !== null && /\b(sync|push|connect|install|configure|channel|plugin|app)\b/i.test(e.textContent || ''))
            .map(e => {
                const on = e.querySelector('.ant-switch-checked, .ant-checkbox-checked, input:checked');
                return `${(e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60)}: ${on ? 'on' : 'off'}`;
            }));
    }
}
