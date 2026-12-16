import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {BasePage} from '../helpers/page-objects/BasePage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 704 — Other features › Settings › the journals (group 10, the QA person 2026-12-08): READ ONLY — Audit log, Calendar Log,
 * Engine Health, Change announcements. Never pressed: „Rebuild derived views“ (Engine Health), Create on Calendar Log and on
 * Change announcements (they go to the channels).
 * @qa-description: Settings › журналите — само четене: Audit log записва нашето влизане, Calendar Log и Change announcements са като в API, Engine Health показва броя на API; Rebuild и Create никога не се натискат
 * @qa-level: regression
 *
 * Proves: each journal opens and is presentable; Audit log's newest rows hold our administrator's sign-in of this test; the
 * totals of Calendar Log and Change announcements are the API's counts; Engine Health shows the API's pending announcements
 * and open alerts (`GET /engine/health`); „Rebuild derived views“ and the two Create buttons are there and read by state —
 * never pressed. Why 6 488 announcements wait for the channels of an account without channels is asked
 * (feedback/2026-12-08-1-0-63-6488-change-announcements-pending-without-channels.md). NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const S = '/ourFeatures/ourSettings';

test.describe('704 settings › journals, read only', () => {
    test.setTimeout(400_000);

    test('Audit log, Calendar Log, Engine Health, Change announcements: read, as the API has them; nothing pressed', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const base = new BasePage(page);
        await test.step('Audit log: our sign-in of this test is among the newest rows', async () => {
            const grid = new GridPage(page, 'history');
            await grid.goto(`${S}/histories`);
            await grid.waitLoaded();
            await grid.clearFilters();
            expectPresentable(await probePage(page, testInfo, 'audit-log'));
            const rows = await grid.cellTexts('explanation');
            expect(rows.slice(0, 5).some(r => /QA Admin signed in/.test(r)), 'the newest rows hold „QA Admin signed in“').toBe(true);
        });
        for (const [key, entity, path] of [['Calendar Log', 'calUpdateLog', 'calUpdateLogs'], ['Change announcements', 'changeAnnouncement', 'changeAnnouncements']] as const) {
            await test.step(`${key}: its total is the API’s count; no Create for the account (the super administrator’s)`, async () => {
                const count = await adminApi.count(entity);
                const grid = new GridPage(page, entity);
                await grid.goto(`${S}/${path}`);
                await grid.waitLoaded();
                await grid.clearFilters();
                expectPresentable(await probePage(page, testInfo, `journal-${entity}`));
                expect.soft(await grid.total(), `${key}: the total = the API’s count`).toBe(count);
                // a record of these journals is created by the super administrator alone (the model's create): the account's
                // grid offers no Create since 1.0.79 (client 1.5.226, generator 233_superAdminCreate) — QA-722
                await expect(grid.createButton, `${key}: no Create for the account administrator`).toHaveCount(0);
                testInfo.annotations.push({type: key, description: `${count} записа; Create: не се предлага (на супер администратора)`});
            });
        }
        await test.step('Engine Health: the API’s pending announcements and open alerts; Rebuild is there, never pressed', async () => {
            const health = (await adminApi.get<any>('/engine/health')).data || {};
            await base.goto(`${S}/engineHealth`);
            await base.settle(20_000);
            expectPresentable(await probePage(page, testInfo, 'engine-health'));
            const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
            const pending = Number(health.pendingAnnouncements ?? NaN);
            const alerts = Number(health.openAlerts ?? NaN);
            testInfo.annotations.push({type: 'Engine Health', description: `pending ${pending}, oldest ${health.oldestPendingAt}, open alerts ${alerts}, outbox ${health.outboxDepth}`});
            expect.soft(text, 'the page shows the API’s pending announcements').toMatch(new RegExp(`Pending announcements ${pending.toLocaleString('en-US')}|Pending announcements ${pending}\\b`));
            expect.soft(text, 'the page shows the API’s open alerts').toMatch(new RegExp(`Open alerts ${alerts}\\b`));
            await expect(base.locator('engine-rebuild'), 'Rebuild derived views is there (never pressed)').toBeVisible();
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
