import {test, expect} from '../helpers/fixtures';
import {MultiCalendar} from '../helpers/page-objects/MultiCalendar';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 251 — Calendar: the navigation, what the days show, the filters and the legend (the QA person, 2026-12-16: group „Listings and
 * Calendar“ raised to full).
 * @qa-description: Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил; изгледът Active / Inactive listings и филтърът City оставят само нашите; View панелът — Minimum stay, Show currency sign, Round prices, цвят по канал, Show the legend: всеки включен показва своето в календара на наша обява и се връща
 * @qa-level: regression
 *
 * Proves, on our listing (API, 100 € a night) tagged with a tag of 110 (API) and our reservation of 2 nights in 5 days (API):
 * (the second tag is this spec's own, API — 2026-12-17)
 * - the first day column is today; › moves it forward and ‹ back to today; Today brings today back after two ›;
 * - the display menu's „Prices“ off hides „100“ in a free night, on shows it (the person's own view, put back as found);
 * - Filters › Tag = our tag keeps our listing; another tag — our own (on a second listing of ours — the filter offers only tags some listing
 *   carries) hides it and keeps the second; cleared — it is back; the tag is on the listing through the API
 *   and the calendar's filter finds the listing by it (the link 110 → listing);
 * - the legend names Booked, Blocked, Min. stay …; our reservation's nights are not free and carry the Booked look of the legend.
 * - the View panel (2026-12-17), each switch put back as found: Minimum stay — 3 (Default min stay of our listing's Rates) shown / not;
 *   Show currency sign off — „100.00“ without „€“; Round prices — „100 €“; Colour by channel — our Direct bar's colour changes and
 *   comes back; Show the legend — the strip shown / hidden. Seasons: not checked (a seasonal policy's removal = STOP, 2026-12-16).
 * - the other filters (2026-12-17): view „Active listings“ keeps our active listing, hides our inactive one, „Inactive“ the opposite
 *   (put back); Filters › City „Sofia“ keeps both, another city (when offered — recorded) hides them; cleared.
 * Never: Sync, „Push calendar update“, „Select all listings…“, Find availability (waits for the developer).
 * Creates: listingTag ×1, listing ×5, guest ×2, reservation ×2 (API; the reservation cancelled and its tags taken off, the listings'
 * tags taken off before they are archived, the tag removed last; the others known leftovers). Needs: 003, 110.
 */
const SPEC = '251';
const LISTING = `QA G1 CalView Listing ${RUN_TAG}`;

test.describe('251 calendar › navigation, display, filters, legend', () => {
    test.setTimeout(600_000);

    test('navigation, Prices, the tag filter and the legend on our listing', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const tags = (await adminApi.search<any>('listingTag', {searchTerm: 'QA Tag', size: 20})).filter(t => /^QA Tag/.test(t.name) && t.active !== false);
            expect(tags.length, 'an active tag of 110').toBeGreaterThanOrEqual(1);
            const ours = tags[0];
            // the second tag is this spec's own (API), made FIRST so the cleanup removes it LAST — after the reservation and the
            // listings have given their tags back (the night of 2026-12-16: 251 counted on a second tag of 110 and failed when
            // 110 could not clean up; the QA person, 2026-12-17: tags off the listing → off the reservations → removed)
            const otherName = `QA CalView Tag ${RUN_TAG}`;
            const made: any = await adminApi.must('POST', '/listingTag', {name: otherName, active: true, description: 'QA 251: the second tag of the filter'});
            expect(made?.id, `the tag „${otherName}“ is created`).toBeTruthy();
            seed.adoptRecord('listingTag', made.id, otherName);
            const other = {id: made.id, name: otherName};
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

    test('the View panel: Minimum stay, currency sign, rounding, colour by channel, legend — each on, looked at, put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const name = `QA G1 ViewPanel Listing ${RUN_TAG}`;
        try {
            const listing = await seed.listing(name, {price: 100});
            const guest = await seed.guest('QA G1 ViewPanel', `Guest ${RUN_TAG}`, `qa.g1.viewpanel.${RUN_TAG}@hostify-qa.test`);
            await seed.reservation({listing, guest, inDays: 5, nights: 2});
            await signInAs('admin');
            await test.step('Default min stay 3 on our listing (its Rates tab)', async () => {
                const rec = new ListingRecord(page);
                await rec.open(listing.id, 'rates');
                const minStay = page.getByRole('spinbutton', {name: /^Default min stay$/});
                // the form fills its saved values late: a value typed before that is overwritten (221, 2026-12-17) — the
                // tab is let settle and the typed value checked before Save; the write itself is awaited
                await rec.settle(15_000);
                await minStay.fill('3');
                await expect(minStay, 'the typed min stay holds').toHaveValue('3');
                const written = page.waitForResponse(r => r.request().method() !== 'GET' && /\/api\/engine\/ratePlan\b/.test(r.url()), {timeout: 30_000});
                await page.locator('[data-test="rates-save"]').click();
                expect((await written).ok(), 'the rate plan is saved').toBe(true);
                await expect.poll(async () => (await seed.quote(listing.id, isoDateIn(40), isoDateIn(42))).verdict,
                    {message: '2 nights are refused (min stay 3)', timeout: 60_000}).not.toBe('bookable');
            });
            const cal = new MultiCalendar(page);
            await cal.open();
            await cal.search(name);
            const free = cal.cell(listing.id, isoDateIn(10));
            const bar = cal.cell(listing.id, isoDateIn(5)).locator('[data-test="mc-bar"]').first();
            await expect(free, 'a free night of our listing').toBeVisible({timeout: 30_000});
            await expect(bar, 'the bar of our reservation').toBeVisible({timeout: 30_000});
            const prices = await cal.displayOption('mc-show-prices');
            try {
                await test.step('Minimum stay: on — the free night shows 3; off — it does not', async () => {
                    const was = await cal.displayOption('mc-show-minstay');
                    await cal.setDisplayOption('mc-show-prices', false);
                    await cal.setDisplayOption('mc-show-minstay', true);
                    await expect(free, 'Minimum stay on: the night shows 3').toContainText(/\b3\b/, {timeout: 15_000});
                    testInfo.annotations.push({type: 'Minimum stay — нощта', description: (await free.innerText()).replace(/\s+/g, ' ')});
                    await cal.setDisplayOption('mc-show-minstay', false);
                    await expect(free, 'Minimum stay off: no 3 in the night').not.toContainText(/\b3\b/, {timeout: 15_000});
                    await cal.setDisplayOption('mc-show-minstay', was);
                });
                await test.step('with Prices on: currency sign off — „100.00“; Round prices on — „100 €“', async () => {
                    await cal.setDisplayOption('mc-show-prices', true);
                    await expect(free, 'Prices on').toContainText('100.00 €', {timeout: 15_000});
                    const cur = await cal.displayOption('mc-show-currency');
                    await cal.setDisplayOption('mc-show-currency', false);
                    await expect(free, 'no currency sign').not.toContainText('€', {timeout: 15_000});
                    await expect(free).toContainText('100.00');
                    await cal.setDisplayOption('mc-show-currency', true);
                    await expect(free, 'the currency sign back').toContainText('100.00 €', {timeout: 15_000});
                    const round = await cal.displayOption('mc-round');
                    await cal.setDisplayOption('mc-round', true);
                    // the night's text joins the min stay and the price („3100 €“ — two blocks, no space): the price is its end
                    await expect(free, 'Round prices: 100 €').toContainText(/100 €$/, {timeout: 15_000});
                    await expect(free).not.toContainText('100.00');
                    await cal.setDisplayOption('mc-round', round);
                    await cal.setDisplayOption('mc-show-currency', cur);
                });
                await test.step('Colour bookings by channel: the bar of our Direct reservation changes colour; back', async () => {
                    const was = await cal.displayOption('mc-color-by-channel');
                    await cal.setDisplayOption('mc-color-by-channel', false);
                    const status = await bar.evaluate(e => getComputedStyle(e).borderLeftColor);
                    await cal.setDisplayOption('mc-color-by-channel', true);
                    await expect.poll(() => bar.evaluate(e => getComputedStyle(e).borderLeftColor), {message: 'by channel: another colour', timeout: 15_000}).not.toBe(status);
                    testInfo.annotations.push({type: 'цвят на лентата', description: `по състояние ${status}; по канал (Direct) ${await bar.evaluate(e => getComputedStyle(e).borderLeftColor)}`});
                    await cal.setDisplayOption('mc-color-by-channel', false);
                    await expect.poll(() => bar.evaluate(e => getComputedStyle(e).borderLeftColor), {message: 'the status colour again', timeout: 15_000}).toBe(status);
                    await cal.setDisplayOption('mc-color-by-channel', was);
                });
                await test.step('Show the legend: on — the strip is shown; off — hidden', async () => {
                    const was = await cal.displayOption('mc-show-legend');
                    await cal.setDisplayOption('mc-show-legend', true);
                    await expect(cal.locator('mc-legend-strip'), 'the legend strip').toBeVisible({timeout: 15_000});
                    await cal.setDisplayOption('mc-show-legend', false);
                    await expect(cal.locator('mc-legend-strip'), 'no legend strip').toBeHidden({timeout: 15_000});
                    await cal.setDisplayOption('mc-show-legend', was);
                });
            } finally {
                await cal.setDisplayOption('mc-show-prices', prices);
            }
        } finally {
            await new MultiCalendar(page).search('').catch(() => undefined);
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    test('the other filters: Active / Inactive listings and City keep only what they name; put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const prefix = `QA G1 CalFilter ${RUN_TAG}`;
        const cal = new MultiCalendar(page);
        let view = '';
        try {
            const active = await seed.listing(`${prefix} Active`, {price: 100, activate: true});
            const inactive = await seed.listing(`${prefix} Inactive`, {price: 100});
            await signInAs('admin');
            await cal.open();
            await cal.search(prefix);
            view = await cal.listingsView();
            const a = cal.cell(active.id, isoDateIn(9)), i = cal.cell(inactive.id, isoDateIn(9));
            await test.step('the listings\' view: Active keeps the active one, Inactive the inactive one', async () => {
                await cal.setListingsView('All listings');
                await expect(a, 'All: our active listing').toBeVisible({timeout: 30_000});
                await expect(i, 'All: our inactive listing').toBeVisible({timeout: 30_000});
                await cal.setListingsView('Active listings');
                await expect(a, 'Active: our active listing stays').toBeVisible({timeout: 30_000});
                await expect(i, 'Active: our inactive listing is hidden').toBeHidden({timeout: 30_000});
                await cal.setListingsView('Inactive listings');
                await expect(i, 'Inactive: our inactive listing stays').toBeVisible({timeout: 30_000});
                await expect(a, 'Inactive: our active listing is hidden').toBeHidden({timeout: 30_000});
                await cal.setListingsView('All listings');
            });
            await test.step('Filters › City: Sofia keeps ours; another city hides them; cleared', async () => {
                const cities = await cal.cityOptions();
                testInfo.annotations.push({type: 'градовете във филтъра', description: cities.join(', ')});
                expect(await cal.offersCity('Sofia'), 'the filter offers Sofia (the city of our listings) — typed into its search').toBe(true);
                await cal.filterCity('Sofia');
                await expect(a, 'Sofia: our active listing').toBeVisible({timeout: 30_000});
                await expect(i, 'Sofia: our inactive listing').toBeVisible({timeout: 30_000});
                await cal.clearCity();
                const other = cities.find(c => c !== 'Sofia');
                if (other) {
                    await cal.filterCity(other);
                    await expect(a, `${other}: our listing is hidden`).toBeHidden({timeout: 30_000});
                    await expect(i, `${other}: our listing is hidden`).toBeHidden({timeout: 30_000});
                    await cal.clearCity();
                } else testInfo.annotations.push({type: 'друг град', description: 'няма — филтърът предлага само Sofia; скриването не е проверено'});
                await expect(a, 'no city: our listing is back').toBeVisible({timeout: 30_000});
            });
        } finally {
            if (view) await cal.setListingsView(view).catch(() => undefined); // the person's view put back (the guard checks it too)
            await cal.search('').catch(() => undefined);
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
