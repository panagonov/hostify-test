import {test as base, expect} from '@playwright/test';
import {ApiHelper} from './api';
import {forbiddenAction, isGoogleButtonLog} from './channel-guard';
import {ConsoleCollector, assertClean} from './console';
import {activeTenant, adminCredentials, superAdminCredentials, usersPassword} from './env';
import {LoginPage} from './page-objects/LoginPage';
import {platformMask, PLATFORM_MASK_COLOR} from './probe';
import {QA_USERS, type QaRole} from '../fixtures/users';

/**
 * Shared fixtures — import `test` / `expect` from here, never from @playwright/test.
 *
 * - `qaConsole` (automatic): the browser console, uncaught exceptions and failed / refused API calls of the page are
 *   collected for the whole test, attached as `console.json`, and FAIL the test at its end when something blocking
 *   was said (tests/helpers/console.ts). A journey never ends green over a red console.
 * - `signInAs`: the LOGIN FORM, as a person does it — `superAdmin`, `admin` (the QA account's administrator) or any role
 *   of tests/fixtures/users.ts (`manager`, `housekeeper` …), the people spec 100 creates.
 * - `superAdminApi` / `adminApi`: API sessions for setup and verification (counts, ids, pinning flags).
 */
export type SignInWho = 'superAdmin' | QaRole;

/** The credentials of a role of the suite: the super administrator, the QA account's administrator, or one of its people. */
export const credentialsOf = (who: SignInWho): {email: string; password: string} => {
    if (who === 'superAdmin') return superAdminCredentials();
    if (who === 'admin') return adminCredentials();
    return {email: activeTenant().userEmail(QA_USERS[who].email), password: usersPassword()};
};

interface Fixtures {
    qaConsole: ConsoleCollector
    signInAs: (who: SignInWho) => Promise<void>
    superAdminApi: ApiHelper
    adminApi: ApiHelper
}

/**
 * The screenshot of a failed test (Playwright's own is off in playwright.config.ts): the page as the test left it,
 * with the grid rows, list items and dropdown options of a platform page masked like the probe's screenshot — a
 * report never shows a record of another account (the QA person, 2026-11-10). Attached as `screenshot`, the name the
 * reporter and the runner know.
 */
const failureScreenshot = async (page: import('@playwright/test').Page, testInfo: import('@playwright/test').TestInfo) => {
    if (page.isClosed()) return;
    const file = testInfo.outputPath('test-failed-1.png');
    try {
        await page.screenshot({path: file, animations: 'disabled', mask: platformMask(page), maskColor: PLATFORM_MASK_COLOR, timeout: 15_000});
        await testInfo.attach('screenshot', {path: file, contentType: 'image/png'});
    } catch { /* a page that cannot be photographed: the failure keeps its trace */ }
};

/** Who the current test signed in as (through the form) — part of every failure's "how to reproduce". */
const signedIn: {who: SignInWho | null; email: string} = {who: null, email: ''};

export const test = base.extend<Fixtures & {channelGuard: void}>({
    // channels and plugins: look, never act; the plan and the payment: never (absolute, channel-guard.ts) — such a write
    // is aborted and the test fails
    channelGuard: [async ({context}, use, testInfo) => {
        const tried: string[] = [];
        const silenced: string[] = [];
        await context.route('**/*', route => {
            const r = route.request();
            // the Google button's own log: refused, recorded, not a STOP (nobody pressed anything)
            if (isGoogleButtonLog(r.url(), r.method())) { silenced.push(`${r.method()} ${r.url().split('?')[0]}`); return route.abort('blockedbyclient'); }
            const what = forbiddenAction(r.method(), r.url(), r.postData() ?? undefined);
            if (what) { tried.push(`${what}: ${r.method()} ${r.url().split('?')[0]}`); return route.abort('blockedbyclient'); }
            return route.fallback();
        });
        await use();
        if (silenced.length) testInfo.annotations.push({type: 'Google', description: `блокирана, очаквана — логът на бутона „Sign in with Google“ (нищо не е изпратено): ${[...new Set(silenced)].join('; ')} — ${silenced.length}×`});
        if (tried.length) {
            testInfo.annotations.push({type: 'СПРИ', description: `опит за забранено действие — канал / плъгин или план / плащане (спрян, нищо не е изпратено) в ${new Date().toISOString()}: ${tried.join('; ')}`});
            throw new Error(`STOP — the test tried a forbidden action (aborted, nothing was sent): ${tried.join('; ')}`);
        }
    }, {auto: true}],

    qaConsole: [async ({page}, use, testInfo) => {
        const collector = new ConsoleCollector(page);
        // a new version of the application released DURING the test (1.0.43 at 13:10 on 2026-11-30, QA-566): its modal
        // „New version of the application … you need to reload the page“ covers the page. It is closed with its own
        // Reload, as a person does, recorded in the report, and never counted as an error (the QA person, 2026-11-30).
        const newVersion = page.locator('.ant-modal-wrap:visible').filter({hasText: /New version of the application/});
        await page.addLocatorHandler(newVersion, async modal => {
            const text = (await modal.innerText().catch(() => '')).replace(/\s+/g, ' ');
            const note = (text.match(/new version ([\d.]+)[^(]*\(current version: ([\d.]+)\)/i) || []).slice(1).reverse().join(' → ') || 'нова версия';
            collector.markRelease(note);
            testInfo.annotations.push({type: 'нова версия', description: `по време на теста излезе нова версия (${note}) — прозорецът „New version of the application“ е затворен с Reload в ${new Date().toISOString()}`});
            await modal.getByRole('button', {name: /^\s*Reload\s*$/}).click();
            await page.waitForLoadState('domcontentloaded').catch(() => undefined);
        });
        signedIn.who = null;
        signedIn.email = '';
        await use(collector);
        collector.dispose();
        await collector.attach(testInfo);
        // the reproduction of a failure needs where the test was and as whom — the sweeps attach their own, richer one
        if (!testInfo.attachments.some(a => a.name === 'repro.json'))
            await testInfo.attach('repro.json', {body: JSON.stringify({role: signedIn.who || '', email: signedIn.email, menu: [], menuIds: [], url: page.url()}), contentType: 'application/json'});
        if (testInfo.status !== 'passed' && testInfo.status !== testInfo.expectedStatus) {
            await failureScreenshot(page, testInfo);
            return;
        }
        try {
            assertClean(collector);
        } catch (e) {
            // the test fails here, on its console: the screenshot of the page as it was
            await failureScreenshot(page, testInfo);
            throw e;
        }
    }, {auto: true}],

    signInAs: async ({page}, use) => {
        await use(async who => {
            const {email, password} = credentialsOf(who);
            signedIn.who = who;
            signedIn.email = email;
            const login = new LoginPage(page);
            await login.navigate();
            await login.login(email, password);
        });
    },

    superAdminApi: async ({}, use) => {
        const {email, password} = superAdminCredentials();
        const api = await ApiHelper.login(email, password);
        await use(api);
        await api.dispose();
    },

    adminApi: async ({}, use) => {
        const {email, password} = adminCredentials();
        const api = await ApiHelper.login(email, password);
        await use(api);
        await api.dispose();
    }
});

export {expect};
