import {test, expect} from '../helpers/fixtures';
import {AccountMenu} from '../helpers/page-objects/AccountMenu';
import {credentialsOf} from '../helpers/fixtures';
import {ApiHelper} from '../helpers/api';
import type {BrowserContext} from '@playwright/test';

/**
 * 119 — the password rule of the Change password dialog — the booking agent of 100 (the QA person, 2026-11-16; reworked
 * 2026-11-30 for 1.0.40).
 * @qa-description: правилото за парола от 1.0.40 в „Change password“ — 7 знака и всяко липсващо изискване се отказват, 8 с всички се приемат; booking agent; паролата никога не се сменя
 *
 * 1.0.40: ONE password rule for everybody — at least 8 characters, a lower-case and an upper-case letter, a digit and a
 * symbol; the account's four old password settings are gone and /security/session no longer carries `passwordPolicy`.
 * The three variants „the rules cannot be read“ (missing / null / broken `passwordPolicy`, 2026-11-25) were removed with
 * it (the QA person, 2026-11-30): there are no rules to read any more.
 * THE PASSWORD IS NEVER CHANGED: every non-GET request carrying a password (but the sign-in itself) is answered in the
 * browser, counted, and never reaches the server; Cancel closes the dialog; the sign-in with the old password still works.
 * The file keeps its name (the numbering and the history of its bugs).
 * Creates: nothing. Needs: 100 (the booking agent).
 */

/** Every request that could change a password is answered in the browser — counted, never sent. Installed first. */
const guardPasswordChange = async (context: BrowserContext) => {
    const caught: string[] = [];
    await context.route(/\/api\//, async route => {
        const req = route.request();
        if (req.method() !== 'GET' && /password/i.test(req.postData() || '') && !/\/user\/login(\?|$)/.test(req.url())) {
            // the telemetry names the menu item („rc-menu-uuid-change-password“), never a typed value (look 2026-11-30):
            // answered here too, but it is not a password change
            if (!/\/userEvent\/collect(\?|$)/.test(req.url())) caught.push(`${req.method()} ${req.url().split('/api')[1]}`);
            return route.fulfill({status: 200, contentType: 'application/json', body: '{"success":true,"injected":true}'});
        }
        return route.fallback();
    });
    return caught;
};

test.describe('119 password › the rule of 1.0.40 (booking agent)', () => {
    // 1.0.40: ONE password rule for everybody — at least 8 characters, a lower-case and an upper-case letter, a digit and
    // a symbol; the account's old settings (minimum length 10 …) are gone (QA-495 declined: 9 characters are valid now)
    test('the rule of 1.0.40: 7 characters and each missing kind refused by name, 8 with every kind accepted; Cancel, the password is unchanged', async ({page, context, signInAs}) => {
        const caught = await guardPasswordChange(context);
        await signInAs('bookingAgent');
        const menu = new AccountMenu(page);
        await menu.openChangePassword();
        const tries: [string, RegExp, string][] = [
            ['Short1!', /at least 8 characters/i, '7 characters'],
            ['short1!a', /upper-case letter/i, 'no upper-case letter'],
            ['SHORT1!A', /lower-case letter/i, 'no lower-case letter'],
            ['Shorter!', /digit/i, 'no digit'],
            ['Shorte1a', /symbol/i, 'no symbol']
        ];
        for (const [value, rule, what] of tries) {
            await menu.field('new').fill(value);
            await menu.field('repeat').click();
            await expect.soft(menu.newFieldMessage, `${what} („${value}“) is refused and the message names the rule`).toContainText(rule, {timeout: 10_000});
        }
        await menu.field('new').fill('Short1!a');
        await menu.field('repeat').click();
        await expect.soft(menu.newFieldMessage, '8 characters with every kind („Short1!a“) are accepted — no message under the new password').toHaveCount(0, {timeout: 10_000});
        await menu.closeWithCancel();
        expect(caught, 'nothing was sent').toEqual([]);
        const {email, password} = credentialsOf('bookingAgent');
        expect(await ApiHelper.canLogin(email, password), 'the booking agent\'s password is unchanged').toBe(true);
    });
});
