import {test, expect} from '../helpers/fixtures';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {seedStay, factsOf, stayStart, PRICE, NIGHTS} from '../helpers/reporting';

/**
 * 402 — Reporting › Overview: our stay moves the figures of „This month“ by exactly its nights and its revenue.
 * @qa-description: Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата
 * @qa-level: regression
 *
 * Proves, for the administrator, with our listing (100 €, no fees), guest and Direct reservation of 3 nights in this month
 * (API): the Overview's „This month“ shows Gross revenue and Booked nights; after our reservation (its facts computed) they
 * are higher by exactly 300 € and 3 nights; every period button switches and the page stays presentable; not one write leaves
 * the browser („Save as new view“ and „Edit“ are not pressed). When the 3 nights do not fit in this month (its last days) the
 * figures are not compared — said in the report. Rights: the accountant reaches the Overview, the housekeeper does not.
 * Creates: listing, guest, reservation (API; cancelled / archived / known leftovers). Needs: 003, 100.
 */
const SPEC = '402';
const PERIODS = [/^\s*Last month\s*$/, /^\s*This year\s*$/, /^\s*Last 30 days\s*$/, /^\s*Year to date\s*$/, /^\s*This week\s*$/, /^\s*This month\s*$/];
/** „GROSS REVENUE€1,234this period“ → 1234 */
const figure = (texts: string[], title: RegExp): number | null => {
    const t = texts.find(x => title.test(x));
    // a widget without data this period reads „No data for this selection yet“ — zero
    if (t && /No data/i.test(t)) return 0;
    const m = t?.replace(title, '').match(/^\s*€?\s*([\d.,\s]+)/);
    return m ? Number(m[1].replace(/[,\s]/g, '')) : null;
};

test.describe('402 reporting › overview', () => {
    test.setTimeout(900_000);

    test('„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const report = new ReportPage(page);
            const read = async () => {
                await report.goto('/reporting/reportingOverview');
                await report.settle(30_000);
                await report.period(/^\s*This month\s*$/).click();
                await report.settle(30_000);
                await report.waitForWidget(/GROSS REVENUE/i);
                await report.waitForWidget(/BOOKED NIGHTS/i);
                const texts = await report.widgetTexts();
                return {gross: figure(texts, /^GROSS REVENUE( \(pro-rated\))?/i), nights: figure(texts, /^BOOKED NIGHTS/i), texts};
            };
            const fits = stayStart().thisMonth;
            const before = await read();
            testInfo.annotations.push({type: 'преди', description: `Gross revenue ${before.gross} €, Booked nights ${before.nights}`});
            expect(before.gross, 'the Overview shows Gross revenue').not.toBeNull();
            expect(before.nights, 'the Overview shows Booked nights').not.toBeNull();
            const stay = await seedStay(seed, 'Overview');
            await factsOf(adminApi, stay.res.id);
            if (!fits) testInfo.annotations.push({type: 'без сравнение', description: 'последните дни на месеца: 3-те нощи не се побират в него — цифрите не се сравняват'});
            else await test.step('after our stay: +300 € and +3 nights', async () => {
                await expect.poll(async () => (await read()).nights, {message: `Booked nights +${NIGHTS} (the Overview's figures are cached ~4 min — the look of 2026-12-01)`, timeout: 420_000, intervals: [30_000]}).toBe((before.nights ?? 0) + NIGHTS);
                const after = await read();
                testInfo.annotations.push({type: 'след', description: `Gross revenue ${after.gross} €, Booked nights ${after.nights}`});
                expect(after.gross, `Gross revenue +${PRICE * NIGHTS} €`).toBe((before.gross ?? 0) + PRICE * NIGHTS);
            });
            await test.step('every period button switches; the page stays presentable', async () => {
                for (const p of PERIODS) {
                    await report.period(p).click();
                    await report.settle(20_000);
                }
                expectPresentable(await probePage(page, testInfo, 'reportingOverview'));
            });
            expect(refused, 'nothing is written while the Overview is read').toEqual([]);
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });

    test('rights: the accountant reaches the Overview, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, '/reporting/reportingOverview'), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
