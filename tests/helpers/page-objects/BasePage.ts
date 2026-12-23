import {expect, type Locator, type Page} from '@playwright/test';
import {CONFIG} from '../env';

/**
 * Base of every page object: navigation under the app path, `data-test` locators, toasts, spinners.
 * Selectors live HERE (and in the other page objects), never in a spec — docs/selectors.md lists them.
 */
export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /** `/x/y` → `/app/x/y`; an absolute app path is kept. */
    static appPath(path: string): string {
        if (path.startsWith(CONFIG.appPath + '/') || path === CONFIG.appPath) return path;
        return `${CONFIG.appPath}${path.startsWith('/') ? '' : '/'}${path}`;
    }

    /** Navigate and let the page settle (the app keeps a socket open: "network idle" is best effort). */
    async goto(path: string) {
        await this.page.goto(BasePage.appPath(path), {waitUntil: 'domcontentloaded'});
        // the application's shell (the menu, `.cc-sidebar` — no data-test, docs/selectors.md → Gaps) or the login form,
        // up to 30 s: a page probed before the app rendered is white (QA-549–551 on 1.0.37 — a test defect, the QA person
        // 2026-11-30). Not an assertion: a page that never shows either is what the probe after it reports (blank).
        await this.page.locator('.cc-sidebar, [data-test="login-input-email"]').first().waitFor({state: 'attached', timeout: 30_000}).catch(() => undefined);
        await this.page.waitForLoadState('networkidle', {timeout: 15_000}).catch(() => undefined);
    }

    /** The router's "Page not found" (no data-test — docs/selectors.md → Gaps: `page-not-found`). */
    get notFound(): Locator {
        return this.page.locator('[data-test="page-not-found"], .ant-result-404').first();
    }

    /**
     * The title of the page in the top bar („Reservations / Reservations“ and its subtitle — no data-test: the visible text
     * at the top of the content, right of the menus; QA-505: the 404 of another person's Telemetry was titled
     * „Settings / Users“). The texts are joined in their order on screen.
     */
    async headerText(): Promise<string> {
        return this.page.evaluate(() => {
            const side = Math.max(0, ...Array.from(document.querySelectorAll('.ant-layout-sider, nav, aside')).map(e => e.getBoundingClientRect()).filter(r => r.height > 300 && r.left < 400).map(r => r.right));
            const texts: {x: number; y: number; t: string}[] = [];
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                const t = (n.textContent || '').trim();
                const el = n.parentElement;
                if (!t || !el) continue;
                const r = el.getBoundingClientRect();
                if (r.width && r.height && r.top >= 0 && r.bottom <= 70 && r.left >= side && r.left < side + 600) texts.push({x: r.left, y: r.top, t});
            }
            return texts.sort((a, b) => a.y - b.y || a.x - b.x).map(x => x.t).join(' ');
        });
    }

    locator(dataTest: string): Locator {
        return this.page.locator(`[data-test="${dataTest}"]`);
    }

    /** Waits, at most `timeout`, for the page's requests to calm down (a person waits for a page to load before the next
     *  step). Never fails: a page that polls never reaches „networkidle“ — what is checked after it decides. */
    async settle(timeout = 15_000) {
        await this.page.waitForLoadState('networkidle', {timeout}).catch(() => undefined);
    }

    /** The optional „Demo data is ready“ dialog (the account's demo data, 2026-12-21) comes again with a page load and covers
     *  the page (the sign-in's locator handler dismisses it once per page): closed with its OK when it is there — CLAUDE.md
     *  allows dismissing an optional dialog (236, trial of 2026-12-22). */
    async dismissDemoReady(wait = 3_000) {
        const ready = this.page.locator('.ant-modal').filter({hasText: /Demo data is ready/i});
        if (await ready.waitFor({state: 'visible', timeout: wait}).then(() => true, () => false)) {
            await ready.getByRole('button', {name: /^\s*OK\s*$/}).click({timeout: 5_000}).catch(() => undefined);
            await ready.waitFor({state: 'hidden', timeout: 10_000}).catch(() => undefined);
        }
    }

    /** Waits until no antd spinner turns on the page (the grid's load, a drawer's init); a spinner that stays names its place. */
    async waitForSpinners(timeout = 30_000) {
        // VISIBLE spinners only: a closed filter dropdown keeps its option list's spinner in a hidden 0×0 box
        try {
            await expect(this.page.locator('.ant-spin-spinning:visible')).toHaveCount(0, {timeout});
        } catch (e) {
            const where = await this.page.locator('.ant-spin-spinning:visible').evaluateAll(els => els.map(el => {
                const host = el.closest('[data-test], .hydra-dashboard-widget, .ant-card, .ant-drawer, .ant-modal, .ant-table, .ant-select-dropdown, .ant-dropdown') as HTMLElement | null;
                const label = host ? (host.getAttribute('data-test') || (host.querySelector('.ant-card-head-title, .hydra-dashboard-widget-title, .hydra-kpi-eyebrow') as HTMLElement | null)?.innerText || host.className.split(' ').slice(0, 2).join('.')) : el.className;
                return `${label} (${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)} px)`;
            })).catch(() => []);
            throw new Error(`a spinner keeps turning after ${timeout / 1000} s: ${where.join('; ') || 'unknown place'}`);
        }
    }

    /** An Ant Design message toast (success / error / warning) with the given text. */
    toast(text: string | RegExp): Locator {
        return this.page.locator('.ant-message-notice').filter({hasText: text});
    }

    /** An Ant Design notification (e.g. the server-error notice). */
    notification(text?: string | RegExp): Locator {
        const all = this.page.locator('.ant-notification-notice');
        return text ? all.filter({hasText: text}) : all;
    }

    /** Closes every open notification — one left open covers the top-right tools of the next step. */
    async dismissNotifications() {
        const closers = this.page.locator('.ant-notification-notice-close');
        const n = await closers.count();
        for (let i = n - 1; i >= 0; i--) await closers.nth(i).click({timeout: 2000}).catch(() => undefined);
    }

    /** The signed-in user's badge in the header. */
    headerUser(name: string): Locator {
        return this.page.locator('.userIndicator, .ant-card-meta-title').filter({hasText: name}).first();
    }
}
