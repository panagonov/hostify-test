import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {UpdateCalendar} from '../helpers/page-objects/MultiCalendar';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 236 — Listings › a listing › Calendar: two nights of OUR listing blocked FROM THE TAB, checked through the API, unblocked at the
 * end (the QA person, 2026-12-22: group „Listings and Calendar“, section 4a of the coverage report; the Calendar page is 250's).
 * @qa-description: Обявата — таб Calendar: две нощи на НАША обява блокирани от самия таб (щракване на ден → Update Calendar → Blocked), през API не се продават, в таба са X; отблокирани накрая — пак F и се продават
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, 100 € a night): the tab opens and is presentable, its nights are free (F, 100.00) and
 * the quote of the two nights is bookable; a click on the first night opens „Update Calendar“ of that night (the look of
 * 2026-12-22), its End date set to the second night, Availability „Blocked“ with the first block reason (recorded) — saved; the
 * quote of the two nights is not bookable (API) and the tab shows X on both; the same way back with „Available (Default)“ —
 * bookable again, F on both. Nothing else of the dialog is touched (Sync children never).
 * Creates: listing ×1 (API; archived — a known leftover). Needs: 003.
 */
const SPEC = '236';
const NAME = `QA G1 CalTab Listing ${RUN_TAG}`;
// two nights a few days ahead — inside the month the tab opens on, or in the days of the next one it shows
const FROM = 2;

test.describe('236 listings › a listing › calendar tab', () => {
    test.setTimeout(400_000);

    test('two nights blocked from the tab: not bookable (API), X in the tab; unblocked: bookable, F', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const d1 = isoDateIn(FROM), d2 = isoDateIn(FROM + 1), out = isoDateIn(FROM + 2);
        let blocked = false;
        let listingId = '';
        let first: unknown = null;
        try {
            const listing = await seed.listing(NAME, {price: 100});
            listingId = listing.id;
            const verdict = async () => (await seed.quote(listing.id, d1, out)).verdict;
            expect(await verdict(), 'the two nights are bookable before').toBe('bookable');

            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'listingCalendar');
            expectPresentable(await probePage(page, testInfo, 'listing-calendar-tab'));
            for (const d of [d1, d2]) await expect(rec.calendarLetter(d), `${d} is free in the tab`).toHaveText('F', {timeout: 30_000});

            const update = async (choice: string) => {
                await rec.calendarDay(d1).click();
                const uc = new UpdateCalendar(page);
                await expect(uc.root, 'a click on a night opens „Update Calendar“').toBeVisible({timeout: 20_000});
                await expect(uc.periodStart, 'the period starts on the clicked night').toHaveValue(d1);
                await uc.setPeriodEnd(d2);
                await uc.choice(choice).click();
                if (choice === 'Blocked') testInfo.annotations.push({type: 'Block reason', description: await uc.pickBlockReason()});
                await uc.save.click();
                await expect(uc.root, 'Update Calendar closes after the save').toBeHidden({timeout: 30_000});
            };

            await test.step('blocked from the tab: not bookable through the API, X in the tab', async () => {
                await update('Blocked');
                blocked = true;
                await expect.poll(verdict, {message: 'the blocked nights are not bookable (API)', timeout: 60_000}).not.toBe('bookable');
                await rec.open(listing.id, 'listingCalendar');
                for (const d of [d1, d2]) await expect(rec.calendarLetter(d), `${d} is blocked in the tab`).toHaveText('X', {timeout: 30_000});
            });

            await test.step('unblocked from the tab: bookable again, F in the tab', async () => {
                await update('Available (Default)');
                await expect.poll(verdict, {message: 'the nights are bookable again (API)', timeout: 60_000}).toBe('bookable');
                blocked = false;
                await rec.open(listing.id, 'listingCalendar');
                for (const d of [d1, d2]) await expect(rec.calendarLetter(d), `${d} is free again in the tab`).toHaveText('F', {timeout: 30_000});
            });
        } catch (e) {
            first = e;
        }
        try {
            // the nights not given back by the form: said (the listing is archived by the cleanup and never sold — no channel)
            if (blocked && listingId) testInfo.annotations.push({type: 'остана блокирано', description: `${NAME}: ${d1} → ${d2} (обявата се архивира)`});
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
