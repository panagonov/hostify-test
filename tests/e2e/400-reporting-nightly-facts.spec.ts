import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageForRole, signOut} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {seedStay, factsOf, nightFacts, amount, PRICE, NIGHTS} from '../helpers/reporting';

/**
 * 400 — Other features › Reporting › Nightly facts: one fact per night of our reservation, with its exact numbers.
 * @qa-description: Reporting › Nightly facts — нашата резервация от 3 нощи по 100 € дава 3 факта (по 1 нощ и 100 €); след отмяната — изчезват; таблицата без Create (1.0.73); правата
 * @qa-level: regression
 *
 * Proves, on our listing (100 €, no fees), guest and Direct reservation of 3 nights (API — group 6, the QA person
 * 2026-12-01): the nightly facts of the reservation are computed (waited for up to 2 minutes) — exactly 3, one a night on
 * the nights of the stay, each „booked“, 1 booked night, gross revenue 100 € in euro, not cancelled; the grid shows them
 * (searched by our listing); the page offers NO Create (1.0.71 / 1.0.73: the platform super admin's; until 1.0.70 the create
 * form was refused empty and closed with Cancel); the reservation cancelled (its guards) leaves no night fact of it. Rights: the manager
 * opens the page, the booking agent does not.
 * Creates: listing, guest, reservation (API; cancelled / archived / known leftovers). Needs: 003, 100.
 */
const SPEC = '400';

test.describe('400 reporting › nightly facts', () => {
    test.setTimeout(900_000);

    test('our 3 nights at 100 € are 3 facts of 1 booked night and 100 €; cancelled, they are gone', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const stay = await seedStay(seed, 'Facts');
            const facts = await test.step('the facts of our reservation are computed', async () => factsOf(adminApi, stay.res.id));
            testInfo.annotations.push({type: 'факти', description: facts.map(f => `${f.date}: ${f.nightStatus}, нощи ${f.bookedNights}, ${amount(f.grossRevenue)} ${f.currency}`).join('; ')});
            expect(facts.map(f => String(f.date).slice(0, 10)), 'one fact a night, on the nights of the stay').toEqual(stay.nights);
            for (const f of facts) {
                expect.soft(f.nightStatus, `${f.date}: booked`).toBe('booked');
                expect.soft(f.bookedNights, `${f.date}: 1 booked night`).toBe(1);
                expect.soft(amount(f.grossRevenue), `${f.date}: gross revenue ${PRICE} €`).toBe(PRICE);
                expect.soft(String(f.currency).toLowerCase(), `${f.date}: in euro`).toBe('eur');
                expect.soft(!!f.isCancelled, `${f.date}: not cancelled`).toBe(false);
                expect.soft(String(f.listing?.id ?? f.listing), `${f.date}: our listing`).toBe(stay.listing.id);
            }
            await signInAs('admin');
            const grid = new GridPage(page, 'reservationNight');
            await test.step('the grid shows our nights; it offers no Create (1.0.73)', async () => {
                await grid.goto('/ourFeatures/ourReporting/reservationNights');
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'reservationNights'));
                await grid.search(stay.listing.nickname);
                // only the rows of OUR listing count: the search finds every word, and the account holds the demo nights of the
                // QA person since 2026-12-21
                // the BOOKED rows only: since 1.0.102 the facts hold the listing's free nights too („available“, no reservation — read
                // through the API on 2026-12-22: every listing of ours has them), so the listing has more rows than our 3 nights
                // the page says so itself: „One reporting row per booked or free unit-night“. Its view „Booked nights“ holds ours
                // (the person's view is put back by the grid state guard)
                await grid.openView(/^\s*Booked nights\s*$/);
                await grid.waitLoaded();
                await grid.search(stay.listing.nickname); // each view keeps its own search
                await expect.poll(async () => grid.rows.filter({hasText: stay.listing.nickname}).count(), {message: `our ${NIGHTS} nights in the view „Booked nights“ (rows naming our listing)`, timeout: 30_000}).toBe(NIGHTS);
                await grid.openView(/^\s*Default\s*$/);
                // 1.0.71 / 1.0.73: „Reporting › Nightly facts … the page offers no create“ — the platform super admin's (the QA person,
                // 2026-12-11); before, the create form was refused empty and closed with Cancel
                await expect(grid.createButton, 'no Create for the account\'s administrator (1.0.71 / 1.0.73)').toBeHidden();
            });
            await test.step('the reservation cancelled: its night facts are gone', async () => {
                await seed.cancel(stay.res.id);
                // a cancel removes the facts of the reservation (the look of 2026-12-01) — they no longer count in the reports
                await expect.poll(async () => (await nightFacts(adminApi, stay.res.id)).length,
                    {message: 'no night fact of the cancelled reservation is left', timeout: 120_000, intervals: [5_000]}).toBe(0);
            });
            await test.step('rights: the manager opens Nightly facts, the booking agent does not', async () => {
                await signOut(page);
                await signInAs('manager');
                expect.soft((await pageForRole(page, '/ourFeatures/ourReporting/reservationNights', 'reservationNight')).opens, 'the manager opens it').toBe(true);
                await signOut(page);
                await signInAs('bookingAgent');
                expect.soft((await pageForRole(page, '/ourFeatures/ourReporting/reservationNights', 'reservationNight')).opens, 'the booking agent does not').toBe(false);
            });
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
});
