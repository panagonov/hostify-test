import {test, expect} from '../helpers/fixtures';
import {MultiCalendar} from '../helpers/page-objects/MultiCalendar';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 254 — Calendar › Filters › City with a listing of ours in ANOTHER city (the QA person, 2026-12-22: group „Listings and
 * Calendar“, section 4a of the coverage report — 251 could check only Sofia, the city of every listing of ours).
 * @qa-description: Calendar — филтър City: наша обява в Пловдив и наша в София; Plovdiv оставя пловдивската и скрива софийската, Sofia — обратно; филтърът и изгледът се връщат накрая
 * @qa-level: regression
 *
 * Proves, with two inactive listings of ours (API, 100 € a night) — one in Sofia, one in Plovdiv (the API reads the city back):
 * in the Calendar (view „All listings“, searched by our run's name) both are shown; Filters › City „Plovdiv“ (offered, typed
 * into its search) keeps the Plovdiv one and hides the Sofia one; cleared — both again; „Sofia“ keeps the Sofia one and hides the
 * Plovdiv one; cleared — both again. In `finally` the city filter is cleared, the person's listings' view and search put back.
 * Creates: listing ×2 (API; archived — known leftovers). Needs: 003.
 */
const SPEC = '254';
const PREFIX = `QA G1 CityFilter ${RUN_TAG}`;
// the platform's city record (read through GET /city/search, 2026-12-22): id „Plovdiv_bg_42.15_24.75“ — a city the platform does not
// know is refused („Access denied“: cities are the platform's records, never made by a test)
const PLOVDIV = {name: 'Plovdiv', lat: 42.15, lon: 24.75};

test.describe('254 calendar › city filter', () => {
    test.setTimeout(400_000);

    test('City: Plovdiv keeps our Plovdiv listing and hides the Sofia one, Sofia the other way; put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const cal = new MultiCalendar(page);
        let view = '';
        let cityOn = false;
        try {
            const sofia = await seed.listing(`${PREFIX} Sofia`, {price: 100});
            const plovdiv = await seed.listing(`${PREFIX} Plovdiv`, {price: 100, city: PLOVDIV});
            const cityOf = async (id: string) => { const l: any = await adminApi.read('listing', id); return l?.address?.city?.name_en ?? l?.address?.city?.name ?? l?.address?.city; };
            expect(await cityOf(plovdiv.id), 'our second listing is in Plovdiv (API)').toBe('Plovdiv');
            expect(await cityOf(sofia.id), 'our first listing is in Sofia (API)').toBe('Sofia');

            await signInAs('admin');
            await cal.open();
            await cal.search(PREFIX);
            view = await cal.listingsView();
            await cal.setListingsView('All listings');
            const s = cal.cell(sofia.id, isoDateIn(9)), p = cal.cell(plovdiv.id, isoDateIn(9));
            await expect(s, 'no city: our Sofia listing').toBeVisible({timeout: 30_000});
            await expect(p, 'no city: our Plovdiv listing').toBeVisible({timeout: 30_000});

            await test.step('Plovdiv keeps the Plovdiv listing, hides the Sofia one', async () => {
                expect(await cal.offersCity('Plovdiv'), 'the filter offers Plovdiv').toBe(true);
                await cal.filterCity('Plovdiv');
                cityOn = true;
                await expect(p, 'Plovdiv: our Plovdiv listing stays').toBeVisible({timeout: 30_000});
                await expect(s, 'Plovdiv: our Sofia listing is hidden').toBeHidden({timeout: 30_000});
                await cal.clearCity();
                cityOn = false;
                await expect(s, 'cleared: our Sofia listing is back').toBeVisible({timeout: 30_000});
            });

            await test.step('Sofia keeps the Sofia listing, hides the Plovdiv one', async () => {
                await cal.filterCity('Sofia');
                cityOn = true;
                await expect(s, 'Sofia: our Sofia listing stays').toBeVisible({timeout: 30_000});
                await expect(p, 'Sofia: our Plovdiv listing is hidden').toBeHidden({timeout: 30_000});
                await cal.clearCity();
                cityOn = false;
                await expect(p, 'cleared: our Plovdiv listing is back').toBeVisible({timeout: 30_000});
            });
        } finally {
            // the person's calendar put back: no city, her listings' view, no search
            if (cityOn) await cal.clearCity().catch(() => undefined);
            if (view) await cal.setListingsView(view).catch(() => undefined);
            await cal.search('').catch(() => undefined);
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
