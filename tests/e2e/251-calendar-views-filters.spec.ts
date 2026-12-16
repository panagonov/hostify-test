import {test, expect} from '../helpers/fixtures';
import {MultiCalendar} from '../helpers/page-objects/MultiCalendar';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 251 — Calendar: the navigation, what the days show, the filters and the legend (the QA person, 2026-12-16: group „Listings and
 * Calendar“ raised to full).
 * @qa-description: Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил
 * @qa-level: regression
 *
 * Proves, on our listing (API, 100 € a night) tagged with a tag of 110 (API) and our reservation of 2 nights in 5 days (API):
 * - the first day column is today; › moves it forward and ‹ back to today; Today brings today back after two ›;
 * - the display menu's „Prices“ off hides „100“ in a free night, on shows it (the person's own view, put back as found);
 * - Filters › Tag = our tag keeps our listing; another tag of 110 (on a second listing of ours — the filter offers only tags some listing
 *   carries) hides it and keeps the second; cleared — it is back; the tag is on the listing through the API
 *   and the calendar's filter finds the listing by it (the link 110 → listing);
 * - the legend names Booked, Blocked, Min. stay …; our reservation's nights are not free and carry the Booked look of the legend.
 * Never: Sync, „Push calendar update“, „Select all listings…“, Find availability (waits for the developer).
 * Creates: listing ×2, guest ×1, reservation ×1 (API; the reservation cancelled, the others known leftovers). Needs: 003, 110.
 */
const SPEC = '251';
const LISTING = `QA G1 CalView Listing ${RUN_TAG}`;

test.describe('251 calendar › navigation, display, filters, legend', () => {
    test.setTimeout(600_000);

    test('navigation, Prices, the tag filter and the legend on our listing', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const tags = (await adminApi.search<any>('listingTag', {searchTerm: 'QA Tag', size: 20})).filter(t => /^QA Tag/.test(t.name) && t.active !== false);
            expect(tags.length, 'two active tags of 110').toBeGreaterThanOrEqual(2);
            const [ours, other] = tags;
            const listing = await seed.listing(LISTING, {price: 100});
            // the tag through the API as the form sends a relation: {id, name} (a bare id is not kept — trial 2026-12-16)
            await adminApi.put('/listing', {id: listing.id, tags: [{id: ours.id, name: ours.name}]});
            const tagged: any = await adminApi.read('listing', listing.id);
            // a second listing of ours carries the other tag: the filter offers only the tags some listing carries (trial 2026-12-16)
            const second = await seed.listing(`QA G1 CalView Other ${RUN_TAG}`, {price: 100});
            await adminApi.put('/listing', {id: second.id, tags: [{id: other.id, name: other.name}]});
            expect(JSON.stringify(tagged?.tags), `the listing carries „${ours.name}“`).toContain(ours.id);
            const guest = await seed.guest('QA G1 CalView', `Guest ${RUN_TAG}`, `qa.g1.calview.${RUN_TAG}@hostify-qa.test`);
            await seed.reservation({listing, guest, inDays: 5, nights: 2});
            await signInAs('admin');
            const cal = new MultiCalendar(page);
            await cal.open();
            await cal.search('QA G1 CalView'); // both listings of ours ("… Listing" and "… Other")
            expectPresentable(await probePage(page, testInfo, 'calendar-views'));
            await test.step('‹ › and Today', async () => {
                expect(await cal.firstDay(), 'the first day is today').toBe(isoDateIn(0));
                await cal.locator('mc-next').click();
                const next = await cal.firstDay();
                testInfo.annotations.push({type: '› премества до', description: next});
                expect(next > isoDateIn(0), '› moves forward').toBe(true);
                await cal.locator('mc-prev').click();
                expect(await cal.firstDay(), '‹ comes back to today').toBe(isoDateIn(0));
                await cal.locator('mc-next').click();
                await cal.locator('mc-next').click();
                await cal.locator('mc-today').click();
                expect(await cal.firstDay(), 'Today brings today back').toBe(isoDateIn(0));
            });
            await test.step('Prices: off hides 100, on shows it; put back as found', async () => {
                const free = cal.cell(listing.id, isoDateIn(9));
                const was = await cal.displayOption('mc-show-prices');
                await cal.setDisplayOption('mc-show-prices', true);
                await expect(free, 'Prices on: the free night shows 100').toContainText(/100/, {timeout: 15_000});
                await cal.setDisplayOption('mc-show-prices', false);
                await expect(free, 'Prices off: no price in the night').not.toContainText(/100/, {timeout: 15_000});
                await cal.setDisplayOption('mc-show-prices', was);
            });
            await test.step('Filters › Tag: ours keeps the listing, another tag hides it, cleared it is back', async () => {
                await cal.filterTag(ours.name);
                await expect(cal.cell(listing.id, isoDateIn(9)), `Tag „${ours.name}“ keeps our listing`).toBeVisible({timeout: 20_000});
                await cal.clearTag();
                // the filter offers only the tags some listing carries: another one of those, if there is one
                expect(await cal.tagOptions(), `the filter offers „${other.name}“ (our second listing carries it)`).toContain(other.name);
                await cal.filterTag(other.name);
                await expect(cal.cell(listing.id, isoDateIn(9)), `Tag „${other.name}“ hides our listing`).toBeHidden({timeout: 20_000});
                await expect(cal.cell(second.id, isoDateIn(9)), `Tag „${other.name}“ keeps our second listing`).toBeVisible({timeout: 20_000});
                await cal.clearTag();
                await expect(cal.cell(listing.id, isoDateIn(9)), 'no tag: our listing is back').toBeVisible({timeout: 20_000});
            });
            await test.step('the legend names the states; our reservation\'s nights are taken', async () => {
                const legend = await cal.legendTexts();
                testInfo.annotations.push({type: 'легенда', description: legend.join(', ')});
                for (const s of ['Booked', 'Blocked', 'Min. stay']) expect.soft(legend, `the legend names „${s}“`).toContain(s);
                for (const n of [5, 6]) await expect(cal.cell(listing.id, isoDateIn(n)), `the night ${isoDateIn(n)} is booked`).toHaveAttribute('data-state', /booked|reserved|taken/i);
                await cal.legendToggle();
            });
        } finally {
            await new MultiCalendar(page).search('').catch(() => undefined); // the person's calendar search put back (empty)
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
