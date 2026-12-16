import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 229 — Listings › a listing: the money and the stay — its own fee and its default minimum stay (the QA person,
 * 2026-12-16: group „Listings and Calendar“ raised to full).
 * @qa-description: Обявата — „Fees, taxes & extras“: такса почистване 30 € на престой → офертата 300 + 30 €, редакция 40 €, премахната → 300 €; Rates: мин. престой 3 → офертата за 2 нощи се отказва, за 3 се дава, връща се както е бил
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, 100 € a night, no fee of its own but Accommodation): Fees › Edit › Add fee „Cleaning
 * fee“ per stay, Online, 30 €, Active — saved; the API's `fees` holds it; the quote of 3 nights is 300 € of accommodation and the line
 * „Cleaning fee“ 30 €; the edit to 40 € gives 40 €; the line removed — the quote has no cleaning fee. Rates › Default min stay 3 —
 * saved (`rates-save`): 2 nights are not bookable, 3 are; set back to what it was — 2 nights bookable again. Never: „Discounts
 * send to channel“, Change currency, Remove of the rate plan.
 * Creates: listing ×1 (API; archived — a known leftover). Needs: 003.
 */
const SPEC = '229';
const NAME = `QA G1 Fees Listing ${RUN_TAG}`;

test.describe('229 listings › a listing › fee and minimum stay', () => {
    test.setTimeout(600_000);

    test('Fees: a cleaning fee 30 € per stay → in the quote; 40 €; removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(NAME, {price: 100});
            const cleaning = async () => {
                const q = await seed.quote(listing.id, isoDateIn(60), isoDateIn(63));
                expect(money(q.accommodation), '3 nights × 100 €').toBe(300);
                return (q.lines || []).filter((l: any) => /cleaning/i.test(l.name || l.feeItem?.name || '')).map((l: any) => money(l.total));
            };
            expect(await cleaning(), 'no cleaning fee before').toEqual([]);
            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'fees');
            expectPresentable(await probePage(page, testInfo, 'listing-fees'));
            await rec.editContent();
            await page.locator('[data-test="fees-add-btn"]').click();
            const i = -1; // the new line is the last one
            await rec.feeTypeInLine(i, 'Cleaning fee');
            await rec.pickInLine(i, 'Charge type', /Per (stay|reservation|booking)/i);
            // Condition: Online / Offline / Offline external / Conditional — „Online“ as the listing's own Accommodation line
            await rec.pickInLine(i, 'Condition', 'Online');
            await rec.fillInLine(i, 'Amount', '30');
            expect(await rec.save(), 'the fee is saved').toBe('');
            testInfo.annotations.push({type: 'записът на таксите', description: rec.lastWrite});
            const fees = ((await adminApi.read<any>('listing', listing.id))?.fees || []);
            testInfo.annotations.push({type: 'fees по API', description: JSON.stringify(fees.map((f: any) => ({item: f.feeItem?.name ?? f.feeItem, charge: f.chargeType?.id ?? f.chargeType, amount: f.amount?.value ?? f.amount, status: f.status?.id ?? f.status}))).slice(0, 500)});
            await expect.poll(cleaning, {message: 'the quote has the cleaning fee 30 €', timeout: 60_000}).toEqual([30]);
            await rec.open(listing.id, 'fees');
            await rec.editContent();
            await rec.fillInLine(i, 'Amount', '40');
            expect(await rec.save(), 'the edit is saved').toBe('');
            await expect.poll(cleaning, {message: 'the quote has the cleaning fee 40 €', timeout: 60_000}).toEqual([40]);
            await rec.open(listing.id, 'fees');
            await rec.editContent();
            await rec.removeLine(i);
            expect(await rec.save(), 'the removal is saved').toBe('');
            await expect.poll(cleaning, {message: 'no cleaning fee after the removal', timeout: 60_000}).toEqual([]);
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    test('Rates: Default min stay 3 → 2 nights refused, 3 given; set back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(`QA G1 MinStay Rates ${RUN_TAG}`, {price: 100});
            const verdict = async (nights: number) => (await seed.quote(listing.id, isoDateIn(40), isoDateIn(40 + nights))).verdict;
            expect(await verdict(2), '2 nights bookable before').toBe('bookable');
            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'rates');
            const minStay = page.getByRole('spinbutton', {name: /^Default min stay$/});
            const was = await minStay.inputValue();
            testInfo.annotations.push({type: 'Default min stay преди', description: was || '(празно)'});
            await minStay.fill('3');
            await page.locator('[data-test="rates-save"]').click();
            await expect.poll(() => verdict(2), {message: '2 nights are refused (min stay 3)', timeout: 60_000}).not.toBe('bookable');
            expect(await verdict(3), '3 nights are bookable').toBe('bookable');
            await page.reload();
            await rec.settle(20_000);
            await expect(minStay, 'the saved min stay after a reload').toHaveValue('3');
            await minStay.fill(was);
            await page.locator('[data-test="rates-save"]').click();
            await expect.poll(() => verdict(2), {message: '2 nights bookable again', timeout: 60_000}).toBe('bookable');
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
