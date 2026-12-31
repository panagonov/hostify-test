import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 233 — Listings › a listing › Formulas: the revenue formulas of OUR listing for the source Direct (the QA person, 2026-12-22:
 * group „Listings and Calendar“, section 4a of the coverage report — postponed since 2026-12-17). Nothing on the demo listings,
 * nothing in Settings › Formulas (the account's formulas are 509's, and Direct is never touched there).
 * @qa-description: Обявата — таб Formulas: формула за Direct на НАША обява — грешна отказана, запис, четене през API, ефект върху приходите на нова наша резервация (300 € → нето 270 €, собственик 240 €), връщане накрая и ефектът изчезва
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, 100 € a night) and our guest (API, no phone): a stay of 3 nights from Direct before
 * any formula of the listing — revenue 300 €, net and owner revenue by the default „{{revenue}} - {{channel_commission}}“;
 * the Formulas tab, source Direct: a formula that is not arithmetic („{{revenue}} * abc“) is refused — nothing is written;
 * „{{revenue}} * 0.9“ / „{{revenue}} * 0.8“ saved (Save changes) and read back through the API (`revenueFormula` naming our
 * listing and Direct); a NEW stay of 3 nights: net 270 €, owner 240 €; the formulas emptied through the tab (the page: an
 * empty formula uses the next one — the account's) and the record gone or empty; a third stay: net and owner back to the
 * default. In `finally` every `revenueFormula` of our listing is removed through the API (a refusal = STOP).
 * Creates: listing ×1 (API; archived — a known leftover), guest ×1 (API), reservation ×3 (API, Direct; cancelled),
 * revenueFormula ×1 (the tab; removed). Needs: 003.
 */
const SPEC = '233';
const NAME = `QA G1 Formulas Listing ${RUN_TAG}`;
const ENTITY = 'revenueFormula';
const NET = '{{revenue}} * 0.9';
const OWNER = '{{revenue}} * 0.8';
const WRONG = '{{revenue}} * abc';

test.describe('233 listings › a listing › formulas', () => {
    test.setTimeout(600_000);

    test('Direct on our listing: a wrong formula refused; 0.9 / 0.8 saved, read back, 300 € → 270 € / 240 €; emptied, the default back', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let listingId = '';
        const ours = async () => (await adminApi.search<any>(ENTITY, {size: 200})).filter(f => listingId && JSON.stringify(f).includes(listingId));
        let first: unknown = null;
        try {
            const listing = await seed.listing(NAME, {price: 100});
            listingId = listing.id;
            const direct = await seed.directSource();
            const guest = await seed.guest('QA', `Formulas ${RUN_TAG}`, `qa.formulas.${RUN_TAG}@hostify-qa.test`.toLowerCase());
            // a stay's revenue figures, once the reservation carries them
            const stay = async (inDays: number) => {
                const r = await seed.reservation({listing, guest, inDays, nights: 3});
                let read: any = null;
                await expect.poll(async () => { read = await adminApi.read<any>('reservation', r.id); return money(read?.revenue); },
                    {message: `the revenue of the stay in ${inDays} days`, timeout: 60_000}).toBe(300);
                return {revenue: money(read.revenue), commission: money(read.channelCommission), net: money(read.netRevenue), owner: money(read.ownerRevenue)};
            };
            expect(await ours(), 'no formula of our listing before').toEqual([]);

            const before = await stay(60);
            testInfo.annotations.push({type: 'без формула на обявата', description: JSON.stringify(before)});
            expect(before.net, 'net revenue by the default formula (revenue − channel commission)').toBe(before.revenue - before.commission);
            expect(before.owner, 'owner revenue by the default formula (revenue − channel commission)').toBe(before.revenue - before.commission);

            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'formulas');
            expectPresentable(await probePage(page, testInfo, 'listing-formulas'));
            await rec.formulaSource(direct);

            await test.step('a formula that is not arithmetic is refused — nothing written', async () => {
                // the server's refusal is the check itself (1.0.104: POST /revenueFormula 400 — trial 2026-12-22)
                const release = qaConsole.expectRefusal('POST', /\/api\/revenueFormula(\?|$)/, 400);
                await rec.formulaInput('netRevenueFormula').fill(WRONG);
                const answer = page.waitForResponse(r => r.request().method() === 'POST' && /\/api\/revenueFormula(\?|$)/.test(r.url()), {timeout: 20_000});
                await rec.formulasSave.click();
                expect((await answer).status(), `the server refuses „${WRONG}“`).toBe(400);
                await page.waitForTimeout(1500);
                release();
                const msg = await page.locator('.ant-message-notice:visible, .ant-form-item-explain-error:visible, .ant-notification-notice:visible').allInnerTexts();
                testInfo.annotations.push({type: 'грешна формула', description: msg.join(' | ') || '(без съобщение)'});
                expect((await ours()).filter(f => String(f.netRevenueFormula ?? '').includes('abc')), `„${WRONG}“ is not saved`).toEqual([]);
                await rec.open(listing.id, 'formulas');
                await rec.formulaSource(direct);
            });

            await test.step('0.9 / 0.8 saved through the tab and read back through the API', async () => {
                await rec.formulaInput('netRevenueFormula').fill(NET);
                await rec.formulaInput('ownerRevenueFormula').fill(OWNER);
                await rec.formulasSave.click();
                let saved: any[] = [];
                await expect.poll(async () => (saved = await ours()).length, {message: 'the formula of our listing is written', timeout: 30_000}).toBe(1);
                for (const f of saved) seed.adoptRecord(ENTITY, String(f.id), `${NAME} — Direct`);
                const f = saved[0];
                testInfo.annotations.push({type: 'записът', description: JSON.stringify({scope: f.scope, source: f.reservationSource?.name ?? f.reservationSource, net: f.netRevenueFormula, owner: f.ownerRevenueFormula})});
                expect(String(f.reservationSource?.id ?? f.reservationSource), 'the source of the formula: Direct').toBe(direct);
                expect(f.netRevenueFormula, 'Net revenue').toBe(NET);
                expect(f.ownerRevenueFormula, 'Owner revenue').toBe(OWNER);
                await rec.open(listing.id, 'formulas');
                await rec.formulaSource(direct);
                await expect(rec.formulaInput('netRevenueFormula'), 'the tab shows the saved Net revenue').toHaveValue(NET);
                await expect(rec.formulaInput('ownerRevenueFormula'), 'the tab shows the saved Owner revenue').toHaveValue(OWNER);
            });

            await test.step('a new stay of 3 nights from Direct: net 270 €, owner 240 €', async () => {
                const after = await stay(70);
                testInfo.annotations.push({type: 'с формулата на обявата', description: JSON.stringify(after)});
                expect(after.net, `net revenue = 300 × 0.9`).toBe(270);
                expect(after.owner, `owner revenue = 300 × 0.8`).toBe(240);
            });

            await test.step('the formulas emptied through the tab: the record gone or empty, a third stay back to the default', async () => {
                await rec.formulaInput('netRevenueFormula').fill('');
                await rec.formulaInput('ownerRevenueFormula').fill('');
                await rec.formulasSave.click();
                await expect.poll(async () => (await ours()).filter(f => f.netRevenueFormula || f.ownerRevenueFormula).length,
                    {message: 'no formula of our listing is left', timeout: 30_000}).toBe(0);
                const back = await stay(80);
                testInfo.annotations.push({type: 'след връщането', description: JSON.stringify(back)});
                expect(back.net, 'net revenue back to the default').toBe(back.revenue - back.commission);
                expect(back.owner, 'owner revenue back to the default').toBe(back.revenue - back.commission);
            });
        } catch (e) {
            first = e;
        }
        try {
            // every formula of our listing removed through the API — a refusal is a STOP (said, not retried)
            for (const f of await ours()) {
                const at = new Date().toISOString();
                const gone = await adminApi.remove(ENTITY, String(f.id));
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — ${ENTITY} ${f.id} of our listing „${NAME}“ could not be removed at ${at}: ${gone.message}. Not retried.`);
            }
            expect(await ours(), 'no formula of our listing at the end').toEqual([]);
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
