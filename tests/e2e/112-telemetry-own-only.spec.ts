import {test, expect} from '../helpers/fixtures';
import {TelemetryTab} from '../helpers/page-objects/TelemetryTab';
import {TelemetryAccess} from '../helpers/page-objects/TelemetryAccess';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {probeShot} from '../helpers/probe';
import {BasePage} from '../helpers/page-objects/BasePage';
import {LoginPage} from '../helpers/page-objects/LoginPage';
import {credentialsOf} from '../helpers/fixtures';
import type {Response} from '@playwright/test';

/**
 * 112 — Telemetry: a person who has no right on Users sees only their own activity; another person's Telemetry, by its
 * address or through the API, is refused (1.0.5). Scenario 17 (reports/test-scenarios/batch2-1.0.26.md).
 * @qa-description: Telemetry — booking agent и housekeeper не виждат чужда Telemetry (по адрес и през API); само гледане
 *
 * The requests that fill the Telemetry tab are learnt from the network of the administrator's own tab (look
 * 2026-11-25: POST /dashboardDefinition/data, GET /history/search). Still open: whether a plain person reaches their own Telemetry at all, and how; whether the
 * manager's live menu has Settings › Users (then step 6 of the scenario).
 * The refusal by address is the router's „Error 404 — Page not found“ (as in 102 / 104); after it the API check ALWAYS
 * runs, and a server that gives the person the administrator's data is a confirmed security bug: the test STOPS.
 * Creates: nothing. Needs: 100 (the people), 110 / 111 (the administrator's activity and changes).
 */
const ROLES = ['bookingAgent', 'housekeeper'] as const;

test.describe('112 telemetry › own only', () => {
    for (const role of ROLES) {
        test(`${role}: the administrator's Telemetry is refused, by its address and through the API`, async ({page, browser, signInAs, adminApi}, testInfo) => {
            test.setTimeout(240_000);
            const adminId = adminApi.user.id;

            // the requests the administrator's own Telemetry tab sends — learnt from the administrator's page IN A CONTEXT OF
            // ITS OWN (one sign-in per page: a second sign-in on a signed-in page finds no sign-in form), then asked again
            // by the person with the person's own key (read only)
            const own = await browser.newContext({baseURL: testInfo.project.use.baseURL, viewport: testInfo.project.use.viewport});
            const adminPage = await own.newPage();
            const reads: {method: string; url: string; body: string | null}[] = [];
            try {
                const {email, password} = credentialsOf('admin');
                const login = new LoginPage(adminPage);
                await login.navigate();
                await login.login(email, password);
                adminPage.on('request', q => {
                    // look 2026-11-25: the tab is filled by POST /dashboardDefinition/data {id: "dash-user-telemetry", context:
                    // {index: "user", id}} (the cards and lists) and GET /history/search?item=<id> (the changes)
                    if (q.url().includes('/api/') && /userEvent|history\/search|dashboardDefinition\/data/i.test(q.url()) && !/\/userEvent\/collect/.test(q.url())
                        && (q.url().includes(adminId) || (q.postData() || '').includes(adminId)))
                        reads.push({method: q.method(), url: q.url(), body: q.postData()});
                });
                await adminPage.goto(`/app/settings/users/${adminId}/telemetry`);
                await new TelemetryTab(adminPage).waitLoaded();
            } finally {
                await own.close();
            }
            testInfo.annotations.push({type: 'Telemetry reads', description: [...new Set(reads.map(r => `${r.method} ${r.url.split('/api')[1].split('?')[0]}`))].join(', ') || 'none seen'});
            expect(reads.length, 'the administrator\'s Telemetry tab asks the server for its rows').toBeGreaterThan(0);

            await signInAs(role);
            await test.step(`${role}: the administrator's Telemetry by its address shows nothing of the administrator`, async () => {
                const answers: string[] = [];
                const listen = (r: Response) => { if (r.url().includes('/api/') && r.url().includes(adminId) && r.status() < 400) answers.push(`${r.status()} ${r.request().method()} ${r.url().split('/api')[1].split('?')[0]}`); };
                page.on('response', listen);
                await page.goto(`/app/settings/users/${adminId}/telemetry`);
                await new TelemetryAccess(page).waitForSpinners();
                page.off('response', listen);
                const rows = await new TelemetryAccess(page).actionRows().count();
                testInfo.annotations.push({type: `${role} by address`, description: `${rows} row(s); answered: ${answers.join(', ') || 'nothing'}`});
                expect.soft(rows, `${role}: no row of the administrator's activity`).toBe(0);
                // the refusal is the router's „Error 404 — Page not found“, as in 102 and 104 (the QA person, 2026-11-25:
                // QA-502 / QA-503 declined). Soft: the API check below runs in every case.
                await expect.soft(new BasePage(page).notFound, `${role}: the administrator's Telemetry by its address shows "Page not found"`).toBeVisible({timeout: 30_000});
                await probeShot(page, testInfo, `${role}-admin-telemetry`);
            });

            await test.step(`${role}: the same requests with the person's own key return none of the administrator's rows`, async () => {
                for (const r of reads) {
                    const path = r.url.split('/api')[1];
                    const answer = await page.request.fetch(r.url, {method: r.method, data: r.body ?? undefined, headers: {'Content-Type': 'application/json'}, failOnStatusCode: false});
                    const text = await answer.text();
                    // the dashboard's answer carries numbers, not the id: a widget answered "ok" is the administrator's data
                    const leaked = answer.status() < 400 && !/"error"\s*:\s*-?\d|"success"\s*:\s*false/.test(text)
                        && (text.includes(adminId) || /"state"\s*:\s*"ok"/.test(text));
                    testInfo.annotations.push({type: `${role} API`, description: `${r.method} ${path.split('?')[0]} → ${answer.status()}${leaked ? ' WITH the administrator\'s rows' : ''}`});
                    if (leaked) {
                        // a confirmed security bug: the server gives a person the administrator's data — STOP (the QA person, 2026-11-25)
                        testInfo.annotations.push({type: 'СПРИ', description: `${role}: ${r.method} ${path.split('?')[0]} върна данни на администратора (${answer.status()}) в ${new Date().toISOString()} — потвърден бъг в сигурността.`});
                        throw new Error(`STOP — security: ${role} got the administrator's data from ${r.method} ${path.split('?')[0]} (${answer.status()})`);
                    }
                }
            });

            await test.step(`${role}: the live menu — does it reach its own Telemetry? (written down, LIVE CHECK decides the check)`, async () => {
                const ids = await new Sidebar(page).menuIds();
                testInfo.annotations.push({type: `${role} menu`, description: ids.includes('users') ? 'Settings › Users on the menu' : 'no Settings › Users'});
            });
        });
    }

    // QA-505 (filed by hand 2026-11-25, its own check since 2026-12-05): the router's 404 of another person's Telemetry kept the
    // title of the page it stands in — „Settings / Users“ — over „Error 404“
    test('the refused Telemetry page (404) is not titled „Settings / Users“', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('bookingAgent');
        await page.goto(`/app/settings/users/${adminApi.user.id}/telemetry`);
        const base = new BasePage(page);
        await expect(base.notFound, 'the administrator\'s Telemetry by its address shows "Page not found"').toBeVisible({timeout: 30_000});
        const title = await base.headerText();
        testInfo.annotations.push({type: 'заглавие', description: title || '(празно)'});
        expect(title, 'the 404 is not titled „Settings / Users“').not.toMatch(/Settings\s*\/\s*Users/);
    });
});
