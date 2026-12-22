import {expect, type Locator, type Page} from '@playwright/test';
import {BasePage} from './BasePage';
import {CONFIG} from '../env';

/**
 * The login form (an Ant Design modal shown on every app URL while there is no session).
 * Selectors: the Hydra client's `tools/Selectors.ts` → `login.*`.
 */
export class LoginPage extends BasePage {
    readonly modal: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly alert: Locator;
    readonly googleButton: Locator;

    constructor(page: Page) {
        super(page);
        // data-test sits on the modal ROOT (a box-less wrapper); the dialog itself is its .ant-modal
        this.modal = this.locator('login-modal').locator('.ant-modal');
        this.emailInput = this.locator('login-input-email');
        this.passwordInput = this.locator('login-input-password');
        this.submitButton = this.locator('login-button');
        this.alert = this.locator('login-alert');
        // only looked at, NEVER pressed (CLAUDE.md → „Sign in with Google“)
        // Google draws the button in its frame, or (since 2026-12-16) straight in the page — a `div role="button"` 360×40 with a
        // 0×0 frame next to it (the look of 2026-12-16): whichever is VISIBLE is the loaded button
        this.googleButton = this.locator('login-google').locator('iframe, [role="button"]').filter({visible: true}).first();
    }

    /** Whether the application shows „Sign in with Google“ (`GET /user/googleSignInConfig` gives a client id) — asked once. */
    private static googleConfigured: Promise<boolean> | null = null;
    private googleIsConfigured(): Promise<boolean> {
        LoginPage.googleConfigured ??= this.page.request.get(`${CONFIG.apiUrl}/user/googleSignInConfig`)
            .then(async r => !!(await r.json())?.data?.clientId);
        return LoginPage.googleConfigured;
    }

    /**
     * The form is used only after the Google button has finished loading (the QA person, 2026-12-04 — QA-641): a click on
     * „Sign in“ made while Google's script is mounting its button (between `gsi/client` and `gsi/button`, ~0.5 s after the
     * form appears) is lost — no `POST /user/login` leaves, the form stays (100, 103, 202 on 2026-12-03, every time).
     */
    async waitForGoogleButton() {
        if (!(await this.googleIsConfigured())) return;
        await expect(this.googleButton, 'the „Sign in with Google“ button has loaded (it is never pressed)').toBeVisible({timeout: 20_000});
        // the frame (drawn or 0×0) has finished loading too — Google's script is then done mounting
        const frame = await (await this.locator('login-google').locator('iframe').first().elementHandle({timeout: 5_000}).catch(() => null))?.contentFrame();
        if (frame) await frame.waitForLoadState('load', {timeout: 20_000});
    }

    /** Opens an app URL without a session — the login form appears on it. */
    async navigate(path = '/') {
        await this.goto(path);
        await expect(this.emailInput).toBeVisible({timeout: 45_000});
    }

    /**
     * Fills the form and submits. After a successful login the client redirects to the role's default page and
     * reloads the document once — the method waits for that, so the caller starts on a settled page.
     */
    async login(email: string, password: string) {
        await this.waitForGoogleButton();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        const reload = this.page.waitForEvent('load', {timeout: 10_000}).catch(() => undefined);
        await this.submitButton.click();
        await expect(this.modal).toBeHidden({timeout: 30_000});
        await reload;
        await this.page.waitForURL(url => !/^\/app\/?$/.test(url.pathname), {timeout: 30_000});
        await this.page.waitForLoadState('networkidle', {timeout: 15_000}).catch(() => undefined);
        await this.skipDemoWelcome();
        // after the immediate one: a handler registered before would take the dialog from under skipDemoWelcome's click
        await this.watchDemoWelcome();
    }

    /**
     * The demo-data dialogs of the platform, dismissed the way a person dismisses them:
     * - an EMPTY account greets its first visitor with "Welcome" ("Your workspace is currently empty. We can populate
     *   it…", buttons "Skip" / "Generate demo data") — Skip, never the primary one: generating the demo would fill the
     *   QA account with hundreds of records;
     * - an account whose records are demo records (every record the suite creates is one, since the server stamps the
     *   suite's `x-demo-data` header) greets with "Demo data is ready" ("Your workspace was set up with a realistic
     *   sample dataset…", button "OK") — OK.
     * (No data-test on either dialog yet — docs/selectors.md → Gaps.)
     */
    async skipDemoWelcome() {
        const dialog = this.demoWelcome;
        if (await dialog.isVisible({timeout: 3000}).catch(() => false)) {
            if (LoginPage.watched.has(this.page)) {
                // a second sign-in on the same page: its handler (watchDemoWelcome) dismisses the dialog before any action or
                // auto-waiting assertion — a click of our own would race it and wait for a button already gone (520, the
                // manager after the administrator, trials 2026-12-05)
                await expect(dialog).toBeHidden({timeout: 15_000});
                return;
            }
            await dialog.locator('button').filter({hasText: /^\s*(Skip|OK)\s*$/}).first().click();
            await expect(dialog).toBeHidden({timeout: 15_000});
        }
    }

    private get demoWelcome(): Locator {
        return this.page.locator('.ant-modal').filter({hasText: /workspace (is currently empty|was set up with a realistic sample)/i});
    }

    /**
     * The demo dialogs come when the demo status answers — often seconds after the sign-in, after the 3 s of
     * skipDemoWelcome — and then cover the menu the next click needs. Playwright's locator handler dismisses
     * them whenever they appear before an action (once per page).
     */
    private static watched = new WeakSet<Page>();
    async watchDemoWelcome() {
        if (LoginPage.watched.has(this.page)) return;
        LoginPage.watched.add(this.page);
        const dialog = this.demoWelcome;
        await this.page.addLocatorHandler(dialog, async () => {
            const button = dialog.locator('button').filter({hasText: /^\s*(Skip|OK)\s*$/}).first();
            // QA-759: the dialog may be on its way out already (skipDemoWelcome's click, or a person's) — while antd fades it,
            // it is still visible, its wrap takes the pointer and the button never gets the click: 20 s, then the check failed
            // on a dialog that was closing. Each try is short, and a dialog that is gone in the meantime is what we want; one
            // that stays is clicked again, and fails here with its own message.
            await expect(async () => {
                if (await dialog.isVisible()) await button.click({timeout: 2_000});
                await expect(dialog).toBeHidden({timeout: 3_000});
            }, 'the demo-data dialog is closed').toPass({timeout: 20_000});
        });
    }

    /** Submits credentials that are expected to be refused. */
    async submitInvalid(email: string, password: string) {
        await this.waitForGoogleButton();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}
