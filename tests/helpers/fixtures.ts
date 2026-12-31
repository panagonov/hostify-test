import {test as base, expect} from '@playwright/test';
import {ApiHelper} from './api';
import {forbiddenAction, isGoogleButtonLog} from './channel-guard';
import {ConsoleCollector, assertClean} from './console';
import {activeTenant, adminCredentials, superAdminCredentials, usersPassword} from './env';
import {LoginPage} from './page-objects/LoginPage';
import {GridStateGuard, sharedPages} from './gridState';
import {closeSharedSessions, sharedSession} from './sessions';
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
 * - `superAdminApi` / `adminApi`: API sessions for setup and verification (counts, ids, pinning flags) — ONE per spec, shared by
 *   its tests (sessions.ts; the QA person, 2026-12-31); the spec's end writes how many sign-ins it made.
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
}

/** Worker = spec (the runner starts Playwright per spec): the API sessions live through all its tests. */
interface WorkerFixtures {
    apiSessions: void
    superAdminApi: ApiHelper
    adminApi: ApiHelper
}

/** Sign-ins through the form in this spec — written at its end next to the API ones. */
let formLogins = 0;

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
/** The people the current test signed in as, by their user id (the app's `localStorage.user`) — whose grid state is put back. */
const signedInIds = new Map<string, SignInWho>();
/** The header's update notice handler of each page — one per page, writing into the test that is running. */
const updateNoticeOf = new WeakMap<import('@playwright/test').Page, {testInfo: import('@playwright/test').TestInfo; seen: boolean}>();

export const test = base.extend<Fixtures & {channelGuard: void; gridState: void}, WorkerFixtures>({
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
            testInfo.annotations.push({type: 'СПРИ', description: `опит за забранено действие — канал / плъгин, план / плащане или съобщение до чужд запис (спрян, нищо не е изпратено) в ${new Date().toISOString()}: ${tried.join('; ')}`});
            throw new Error(`STOP — the test tried a forbidden action (aborted, nothing was sent): ${tried.join('; ')}`);
        }
    }, {auto: true}],

    // the person's own grid state (view, search, filters of every grid the test opened — the Operations calendar's view and day
    // too) put back at its end — gridState.ts. Declared BEFORE qaConsole so it is torn down AFTER it (the failure screenshot is
    // of the real page); the page is left (about:blank) before the write: the app saves its state late by itself and wrote the
    // calendar's view over the restore (253, the trial of 2026-12-17: Week before, Day after). QA_NO_GRID_GUARD=1 switches it
    // off (a look that sets a state on purpose).
    gridState: [async ({page}, use, testInfo) => {
        if (process.env.QA_NO_GRID_GUARD || sharedPages.has(page)) { await use(); return; }
        const guard = new GridStateGuard(page);
        signedInIds.clear();
        await use();
        if (!page.isClosed()) {
            await page.goto('about:blank').catch(() => undefined);
            await page.waitForTimeout(500);
        }
        await guard.restore(testInfo, async userId => {
            const who = signedInIds.get(userId);
            // the QA account's people only: never the super administrator (the platform's console, not the QA account)
            if (!who || who === 'superAdmin') return null;
            const {email, password} = credentialsOf(who);
            // the person's session of this spec — no new sign-in for every test (sessions.ts)
            return sharedSession(email, password);
        }).catch(e => testInfo.annotations.push({type: 'личните настройки', description: `НЕ е върнато: ${String(e?.message || e).slice(0, 200)}`}));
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
        // the header's update notice (1.0.89: „the update has started … save your changes“, then „the server is about to
        // restart“): never pressed, only written in the report (the QA person, 2026-12-18). The handler runs only when the
        // notice is up before an action and does not wait for it to go. Closing it with its X when it covers a button needs
        // its element seen first — the first report that records it gives the text to aim at.
        // Registered ONCE per page (a sweep's shared window lives through many tests); it writes into the current test.
        const holder = updateNoticeOf.get(page);
        if (holder) { holder.testInfo = testInfo; holder.seen = false; }
        else {
            const state = {testInfo, seen: false};
            updateNoticeOf.set(page, state);
            await page.addLocatorHandler(page.getByText(/update has started|server is about to restart|about to restart/i).first(), async notice => {
                if (state.seen) return;
                state.seen = true;
                const text = (await notice.innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200);
                state.testInfo.annotations.push({type: 'известие за обновяване', description: `в горната лента в ${new Date().toISOString()}: „${text}“ — не е натиснато`});
            }, {noWaitAfter: true});
        }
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
            formLogins++;
            const login = new LoginPage(page);
            await login.navigate();
            await login.login(email, password);
            const uid = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('user') || '""'); } catch { return ''; } }).catch(() => '');
            if (uid) signedInIds.set(String(uid), who);
        });
    },

    // the spec's end: its shared API sessions closed, and how many sign-ins it made (the QA person, 2026-12-31)
    apiSessions: [async ({}, use) => {
        await use();
        console.log(`[входове] в спека: през API ${ApiHelper.logins}, през формата ${formLogins}`);
        await closeSharedSessions();
    }, {scope: 'worker', auto: true}],

    superAdminApi: [async ({apiSessions}, use) => {
        void apiSessions;
        const {email, password} = superAdminCredentials();
        await use(await sharedSession(email, password));
    }, {scope: 'worker'}],

    adminApi: [async ({apiSessions}, use) => {
        void apiSessions;
        const {email, password} = adminCredentials();
        await use(await sharedSession(email, password));
    }, {scope: 'worker'}]
});

export {expect};
