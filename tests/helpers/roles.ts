import {expect, type Page} from '@playwright/test';
import {BasePage} from './page-objects/BasePage';
import {GridPage} from './page-objects/GridPage';

/** Signs the person out without the menu (the session is the browser's storage): the next `signInAs` meets the login
 *  form — a test that checks several roles one after another (group 5). */
export async function signOut(page: Page): Promise<void> {
    // the storage of the app's origin is cleared from a page of that origin, then the app is left for a blank page (its
    // memory goes with it), then the cookies — the next sign-in loads the app afresh and meets the login form
    // a person leaves a page once it has loaded: a page left while it still loads (Tasks' „Active workflow runs“) logs the
    // cut request as a console error (the trial of 332, 2026-12-01) — the wait is bounded and never fails the sign-out
    if (page.url().startsWith('http')) await page.waitForLoadState('networkidle', {timeout: 15_000}).catch(() => undefined);
    if (page.url().startsWith('http')) await page.evaluate(async () => {
        try { localStorage.clear(); sessionStorage.clear(); } catch { /* a page without storage */ }
        try { for (const db of await (indexedDB as any).databases?.() || []) if (db.name) indexedDB.deleteDatabase(db.name); } catch { /* no IndexedDB */ }
    });
    await page.goto('about:blank');
    await page.context().clearCookies();
}

/**
 * A person leaves a page once it has loaded. After the sign-in the role's home page loads its widgets LATE — the housekeeper's
 * Tasks asks `taskWorkflowRun/search` („Active workflow runs“) after the first network idle; left at once, the cut request is
 * logged as a console error (337, trials of 2026-12-08, 3 of 3). So: the network idle, a short pause for the late widgets,
 * the idle again — bounded, never failing (the page is judged by the next step).
 */
export async function settleBeforeLeaving(page: Page): Promise<void> {
    if (!page.url().startsWith('http')) return;
    await page.waitForLoadState('networkidle', {timeout: 15_000}).catch(() => undefined);
    await page.waitForTimeout(2_000);
    await page.waitForLoadState('networkidle', {timeout: 15_000}).catch(() => undefined);
}

/**
 * Rights by role, by the page's address (group 5, 2026-11-30): a role that has the page sees its grid and the state of
 * its create button (enabled / absent — never clicked); a role without it gets the router's refusal. Returns what was seen.
 */
export async function pageForRole(page: Page, path: string, entity: string): Promise<{opens: boolean; canCreate: boolean}> {
    const base = new BasePage(page);
    await settleBeforeLeaving(page);
    await base.goto(path);
    const grid = new GridPage(page, entity);
    const opens = await grid.table.waitFor({state: 'visible', timeout: 30_000}).then(() => true, () => false);
    if (!opens) {
        await expect(base.notFound.or(page.getByText(/Access denied|not allowed|Page not found|not authorized to access/i)).first(), `${path}: a role without the page is refused`).toBeVisible({timeout: 15_000});
        return {opens, canCreate: false};
    }
    const canCreate = await grid.createButton.isVisible().catch(() => false) && await grid.createButton.isEnabled().catch(() => false);
    return {opens, canCreate};
}

/** A page that is not a grid (a dashboard, a report): does the role reach it by its address, or is it refused? */
export async function pageOpensFor(page: Page, path: string): Promise<boolean> {
    const base = new BasePage(page);
    await settleBeforeLeaving(page);
    await base.goto(path);
    const refused = await base.notFound.or(page.getByText(/Access denied|not allowed|Page not found|not authorized to access/i)).first()
        .waitFor({state: 'visible', timeout: 15_000}).then(() => true, () => false);
    return !refused;
}
