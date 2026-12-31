import {test, expect} from '../helpers/fixtures';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 221 — the price of a night: a listing's Rates tab (its standard rate plan) changes the default daily price, and the
 * engine prices the nights by it.
 * @qa-description: Цената на нощувката — табът Rates на обявата: 100 € → 120 €, записът се чете през API, офертата за 3 нощувки 300 € → 360 €
 * @qa-level: regression
 *
 * Proves: on our inactive listing (API, 100 € a night) the quote of 3 nights is a rent of 300 €; on the listing's Rates tab
 * the Default daily price is set to 120 € and saved; the quote is then 360 €; every fee of the quote is named (a „QA …“
 * fee we did not expect is a leftover of another test, not a bug). Nothing is reserved (a quote creates no record and
 * bills nothing); Change currency and Remove of the rate plan are never pressed.
 * Creates: listing ×1 (API, archived — a known leftover). Needs: 003 green.
 */
const SPEC = '221';
const LISTING = `QA G2 Price Listing ${RUN_TAG}`;

test.describe('221 pricing › the price of a night', () => {
    test.setTimeout(300_000);

    test('the Rates tab sets 120 € a night and the quote follows', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const rent = async (listingId: string) => {
            const q = await seed.quote(listingId, isoDateIn(60), isoDateIn(63));
            for (const l of (q.lines || []).filter((x: any) => x.lineType !== 'accommodation' && money(x.total) !== 0))
                testInfo.annotations.push({type: /^QA /.test(l.name) ? 'остатък от друг тест' : 'такса в офертата', description: `${l.name}: ${money(l.total)} €`});
            return money(q.accommodation);
        };
        try {
            const listing = await seed.listing(LISTING, {price: 100});
            expect(await rent(listing.id), '3 nights × 100 €').toBe(300);
            await signInAs('admin');
            const item = new ItemPage(page);
            await item.goto(`/listingsMenu/listings/${listing.id}/rates`);
            await expect(item.tab('rates'), 'the Rates tab').toBeVisible({timeout: 30_000});
            await item.openTab('rates');
            expectPresentable(await probePage(page, testInfo, 'listing-rates'));
            const price = page.getByRole('spinbutton', {name: /Default daily price/});
            await expect(price, 'the Default daily price shows 100').toHaveValue(/^100(\.00)?$/);
            await price.fill('120');
            await page.getByRole('button', {name: /^\s*(save\s+)?Save\s*$/}).first().click();
            await expect.poll(() => rent(listing.id), {message: '3 nights × 120 €', timeout: 60_000}).toBe(360);
            await page.reload();
            await item.openTab('rates');
            await expect(page.getByRole('spinbutton', {name: /Default daily price/}), 'the saved price after a reload').toHaveValue(/^120(\.00)?$/);
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    // Rates to full (the QA person, 2026-12-17): an empty price refused by the form (nothing sent); the default MAX stay 5 → 6 nights
    // are not bookable, 5 are; a weekly discount of 10 % → the quote of 7 nights (RECORDED on the first trial, then understood —
    // CLAUDE.md: a number is understood before it is expected); both put back and read through the API. Change currency and Remove
    // of the rate plan are never pressed.
    test('Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(`QA G2 Rates Listing ${RUN_TAG}`, {price: 100});
            const verdict = async (nights: number) => (await seed.quote(listing.id, isoDateIn(40), isoDateIn(40 + nights))).verdict;
            const week = async () => seed.quote(listing.id, isoDateIn(50), isoDateIn(57));
            const holds = async (k: string) => (await adminApi.read<any>('listing', listing.id))?.[k];
            expect(await verdict(6), '6 nights bookable before').toBe('bookable');
            const before = await week();
            testInfo.annotations.push({type: 'Rates — 7 нощи преди', description: `accommodation ${money(before.accommodation)} €`});
            expect(money(before.accommodation), '7 nights × 100 €').toBe(700);
            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'rates');
            await expect(rec.rateInput('price'), 'the price shows 100').toHaveValue(/^100(\.00)?$/);
            await test.step('an empty price is refused by the form', async () => {
                await rec.rateInput('price').fill('');
                const missing = await rec.saveRefusedByForm(rec.ratesSave);
                testInfo.annotations.push({type: 'Rates — празна цена', description: missing.join('; ')});
                await page.reload();
                await expect(rec.rateInput('price'), 'the price is still 100').toHaveValue(/^100(\.00)?$/);
            });
            await test.step('Default max stay 5: 6 nights are not bookable, 5 are', async () => {
                await rec.rateInput('defaultMaxStay').fill('5');
                expect(await rec.save(rec.ratesSave), 'the max stay is saved').toBe('');
                testInfo.annotations.push({type: 'Rates — записът', description: rec.lastWrite});
                await expect.poll(() => verdict(6), {message: '6 nights are not bookable', timeout: 60_000}).not.toBe('bookable');
                expect(await verdict(5), '5 nights bookable').toBe('bookable');
                testInfo.annotations.push({type: 'Rates — 6 нощи', description: String(await verdict(6))});
            });
            // what the discount does to the quote waits for the developer (feedback/2026-12-17-1-0-87-rates-weekly-discount-not-in-quote.md:
            // saved, the API holds 10, the quote of 7 nights stayed 700 € on 2026-12-17) — recorded, not expected
            await test.step('a weekly discount of 10 %: saved, read back; the quote of 7 nights recorded', async () => {
                await rec.rateInput('weeklyDiscountPercent').fill('10');
                expect(await rec.save(rec.discountsSave), 'the discount is saved').toBe('');
                testInfo.annotations.push({type: 'Rates — записът на отстъпката', description: rec.lastWrite});
                await page.waitForTimeout(5_000);
                const q = await week();
                testInfo.annotations.push({type: 'Rates — 7 нощи с 10 %', description: `accommodation ${money(q.accommodation)} €, lines: ${(q.lines || []).map((l: any) => `${l.name || l.lineType}: ${money(l.total)}`).join('; ')}`});
                await expect.poll(() => holds('weeklyDiscountPercent'), {message: 'the API holds the weekly discount 10', timeout: 30_000}).toBe(10);
            });
            await test.step('both put back: 6 nights bookable, the 7 nights as before', async () => {
                await rec.open(listing.id, 'rates');
                // the saved values are waited for first: a field emptied before its value came is filled again by the form and
                // saved back (the trial of 2026-12-17 14:24 — 6 nights stayed not bookable)
                await expect(rec.rateInput('defaultMaxStay'), 'the max stay shows 5').toHaveValue('5');
                await expect(rec.rateInput('weeklyDiscountPercent'), 'the discount shows 10').toHaveValue(/^10(\.0+)?$/);
                await rec.rateInput('defaultMaxStay').fill('');
                expect(await rec.save(rec.ratesSave), 'the max stay is cleared').toBe('');
                await rec.rateInput('weeklyDiscountPercent').fill('0');
                expect(await rec.save(rec.discountsSave), 'the discount is put back').toBe('');
                await expect.poll(() => verdict(6), {message: '6 nights bookable again', timeout: 60_000}).toBe('bookable');
                await expect.poll(() => holds('weeklyDiscountPercent'), {message: 'the API: the discount is 0 again', timeout: 30_000}).toBe(0);
                await expect.poll(async () => money((await week()).accommodation), {message: 'the 7 nights as before (700 €)', timeout: 60_000}).toBe(700);
            });
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
