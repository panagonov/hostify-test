import {test, expect} from '../helpers/fixtures';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';

/**
 * 404 — Reporting › Inbox reports, Reviews, Channel Health: looked at only (group 6, the QA person 2026-12-01).
 * @qa-description: Reporting › Inbox reports, Reviews, Channel Health — само гледане: страниците се отварят и се оглеждат, периодите на Inbox reports превключват; в Channel Health нищо не се кликва; правата по роли; нищо не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: Inbox reports opens, is presentable and its period buttons switch (reads only); Reviews
 * opens and is presentable (the account holds the QA person's demo reviews since 2026-12-21 — nothing is expected of them); Channel Health opens and is presentable —
 * NOTHING on it is clicked (the channels: look, never act — CLAUDE.md); not one write leaves the browser. Rights (by the
 * page's address): the manager reaches Inbox reports, the booking agent does not; the revenue manager reaches Channel
 * Health and Reviews, the accountant does not reach Channel Health. Creates: nothing. Needs: 003, 100.
 */
const PAGES = [
    {id: 'inboxReports', path: '/reporting/inboxReports', periods: [/^\s*Last month\s*$/, /^\s*Last 7 days\s*$/, /^\s*This month\s*$/]},
    {id: 'reportingReviews', path: '/reporting/reportingReviews', periods: []},
    // the channels: nothing clicked, not even a period
    {id: 'channelHealth', path: '/reporting/channelHealth', periods: []}
];

test.describe('404 reporting › inbox reports, reviews, channel health (look)', () => {
    test.setTimeout(600_000);

    test('administrator: each page opens, is presentable, the periods switch; nothing is written', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const report = new ReportPage(page);
        for (const p of PAGES) {
            await test.step(p.id, async () => {
                await report.goto(p.path);
                await report.settle(20_000);
                expectPresentable(await probePage(page, testInfo, p.id));
                for (const period of p.periods) {
                    await report.choosePeriod(period);
                    await report.settle(20_000);
                }
                if (p.periods.length) expectPresentable(await probePage(page, testInfo, `${p.id}-periods`, {shot: false}));
                // the dashboard saves its own state (its decorator) a moment after a period changes — a person stays that long;
                // a page left before it logs the cut request as an error (the class of QA-571)
                if (p.periods.length) await page.waitForTimeout(3_000);
            });
        }
        expect(refused, 'nothing is written while the pages are looked at').toEqual([]);
    });

    test('rights: who reaches the pages by their address', async ({page, signInAs}, testInfo) => {
        for (const [who, path, reaches] of [
            ['manager', '/reporting/inboxReports', true], ['bookingAgent', '/reporting/inboxReports', false],
            ['revenueManager', '/reporting/channelHealth', true], ['accountant', '/reporting/channelHealth', false],
            ['revenueManager', '/reporting/reportingReviews', true]
        ] as const) {
            await test.step(`${who}: ${path}`, async () => {
                await signOut(page);
                await signInAs(who);
                const opens = await pageOpensFor(page, path);
                testInfo.annotations.push({type: 'права', description: `${who}: ${path} — ${opens ? 'отваря' : 'отказ'}`});
                expect.soft(opens, `${who}: ${path} ${reaches ? 'opens' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
