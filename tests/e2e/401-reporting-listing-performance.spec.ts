import {test, expect} from '../helpers/fixtures';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {seedStay, factsOf, xlsxStrings, PRICE, NIGHTS} from '../helpers/reporting';

/**
 * 401 — Reporting › Listing performance (the pivot of „Property performance“): our listing's row has our stay's numbers.
 * @qa-description: Reporting › Listing performance — за „Next 12 months“ редът на нашата обява: Gross и Net revenue 300 €, ADR 100 €, Booked nights 3; Excel се сваля и има нашата обява; полето за AI и „Analyses“ никога; страницата не записва нищо; правата
 * @qa-level: regression
 *
 * Proves, for the administrator, with our listing (100 €, no fees), guest and Direct reservation of 3 nights (API): on
 * „Next 12 months (on the books)“ the row of our listing reads Gross revenue 300, Net revenue 300, ADR 100, Booked nights 3
 * (the look of 2026-12-01: exactly so); „Excel“ downloads „Property performance.xlsx“ that names our listing; the page is
 * presentable; nothing of the account is written (the pivot's own state, `pivotDecorator`, is the person's). NEVER: the box
 * „Describe what you want to see“ (the AI — charged) and „Analyses ▾“. Rights: the accountant reaches the page, the
 * housekeeper does not. Creates: listing, guest, reservation (API; cancelled / archived / known leftovers). Needs: 003, 100.
 */
const SPEC = '401';
const num = (s: string | undefined): number => Number(String(s ?? '').replace(/[^\d.,-]/g, '').replace(/,/g, ''));

test.describe('401 reporting › listing performance', () => {
    test.setTimeout(900_000);

    test('our listing\'s row for the next 12 months: 300 €, ADR 100 €, 3 nights; the Excel names it; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const stay = await seedStay(seed, 'Pivot');
            await factsOf(adminApi, stay.res.id);
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const report = new ReportPage(page);
            await report.goto('/reporting/pivotGrid');
            await report.settle(30_000);
            await report.period(/^\s*Next 12 months/).click();
            await report.settle(30_000);
            await expect.poll(async () => (await report.pivotRow(stay.listing.nickname)).cells !== null, {message: 'our listing\'s row in the pivot', timeout: 60_000}).toBe(true);
            const {heads, cells} = await report.pivotRow(stay.listing.nickname);
            const head = heads[heads.length - 1] || [];
            const at = (title: RegExp) => cells?.[head.findIndex(h => title.test(h))];
            testInfo.annotations.push({type: 'редът', description: head.map((h, i) => `${h.replace(/\s+/g, ' ')}: ${cells?.[i] ?? ''}`).join(' · ')});
            expect.soft(num(at(/^Gross revenue/)), `Gross revenue ${PRICE * NIGHTS}`).toBe(PRICE * NIGHTS);
            expect.soft(num(at(/^Net revenue/)), `Net revenue ${PRICE * NIGHTS} (no fees, no commission)`).toBe(PRICE * NIGHTS);
            expect.soft(num(at(/^ADR/)), `ADR ${PRICE}`).toBe(PRICE);
            expect.soft(num(at(/^Booked nights/)), `Booked nights ${NIGHTS}`).toBe(NIGHTS);
            expectPresentable(await probePage(page, testInfo, 'pivotGrid-next12'));
            await test.step('Excel: the download names our listing', async () => {
                const download = page.waitForEvent('download', {timeout: 60_000});
                await report.button(/^\s*Excel\s*$/).click();
                const file = await download;
                const saved = testInfo.outputPath(file.suggestedFilename());
                await file.saveAs(saved);
                testInfo.annotations.push({type: 'Excel', description: file.suggestedFilename()});
                expect(xlsxStrings(saved), 'the Excel names our listing').toContain(stay.listing.nickname);
            });
            expect(refused, 'nothing of the account is written while the report is read').toEqual([]);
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

    test('rights: the accountant reaches Listing performance, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, '/reporting/pivotGrid'), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
