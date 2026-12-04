import {test, expect} from '../helpers/fixtures';
import {AccessLoginPage} from '../helpers/page-objects/AccessLoginPage';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {credentialsOf} from '../helpers/fixtures';
import type {Route} from '@playwright/test';

/**
 * 004 — sign-in when the access state cannot be checked (1.0.11): the app says so and offers to try again, it does not
 * let the person in. Scenario 15 (reports/test-scenarios/batch2-1.0.26.md). Scenario 16 (the password) is 119: it
 * needs the booking agent of 100.
 * @qa-description: входът, когато достъпът не може да се провери — съобщение и „опитай пак“, без табло и без данни
 *
 * Failures are made IN THE TEST'S BROWSER (`context.route` — the whole context, because 1.0.26 reloads the page after
 * the sign-in): a 500, an aborted request, a 200 with a Hydra error in the body. Nothing different reaches the server.
 * Needs `qaConsole.inject` (drafts/batch2/tests/helpers/console-injected.md) — the injected answers are not failures
 * of the page.
 * LIVE CHECK before the move to tests/ (headless, read only, AFTER a run): which request checks the access after the
 * sign-in (`ACCESS_CHECK` — candidates seen 2026-11-24: POST /security/session, POST /security/accounts); the text and
 * the button "try again" (LoginPage.accessRetry / accessMessage).
 * Creates: nothing (the sign-ins write sessions in the administrator's Telemetry — 004 runs before 110 / 111). Needs: 003.
 */
// the access check right after the sign-in (look 2026-11-24/25): POST /security/session (2FA, password expiry, policy,
// suspension); /security/accounts comes later, from the account switcher
const ACCESS_CHECK = /\/api\/security\/session(\?|$)/;
type Failure = '500' | 'abort' | 'hydra-error';
const fail = (kind: Failure) => async (route: Route) => {
    if (kind === 'abort') return route.abort('failed');
    if (kind === '500') return route.fulfill({status: 500, contentType: 'application/json', body: JSON.stringify({error: -1, message: 'Injected by the QA test'})});
    return route.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({error: -1, message: 'Injected by the QA test'})});
};

test.describe('004 sign-in › access check', () => {
    for (const kind of ['500', 'abort', 'hydra-error'] as Failure[]) {
        test(`the access check fails (${kind}): the app does not let the administrator in and offers to try again`, async ({page, context, qaConsole}, testInfo) => {
            const {email, password} = credentialsOf('admin');
            const release = qaConsole.inject(ACCESS_CHECK);
            await context.route(ACCESS_CHECK, fail(kind));
            const login = new AccessLoginPage(page);
            await login.navigate();
            await login.waitForGoogleButton();   // QA-641: a click while the Google button loads is lost
            await login.emailInput.fill(email);
            await login.passwordInput.fill(password);
            await login.submitButton.click();

            const sidebar = new Sidebar(page);
            await expect(login.accessRetry, `${kind}: the app says the access cannot be checked and offers to try again`).toBeVisible({timeout: 30_000});
            await expect(sidebar.bar, `${kind}: no menu — the person is not let in`).toBeHidden();
            testInfo.annotations.push({type: kind, description: (await login.accessMessage.innerText().catch(() => '')).slice(0, 200)});

            await test.step(`${kind}: an account page by its address shows no data and no blank page`, async () => {
                await page.goto('/app/settings/listingTags');
                await expect(page.locator('tbody tr.ant-table-row'), 'no record of the account').toHaveCount(0);
                await expect(login.accessRetry.or(login.modal), 'the page says something — not blank').toBeVisible({timeout: 30_000});
            });

            await test.step('without the failure, "try again" lets the person in', async () => {
                await context.unroute(ACCESS_CHECK);
                release();
                await login.accessRetry.click();
                await expect(sidebar.bar, 'the menu after "try again"').toBeVisible({timeout: 45_000});
            });
        });
    }
});
