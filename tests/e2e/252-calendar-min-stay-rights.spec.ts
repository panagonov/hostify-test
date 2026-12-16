import {test, expect} from '../helpers/fixtures';
import {MultiCalendar} from '../helpers/page-objects/MultiCalendar';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 252 — Calendar: the minimum stay of chosen nights (Update Calendar), and who may change the calendar (the QA person,
 * 2026-12-16: group „Listings and Calendar“ raised to full).
 * @qa-description: Calendar — минимален престой 3 нощи за избрани дни: офертата за 2 нощи там се отказва, за 3 се дава, извън периода 2 нощи се дават; връща се по подразбиране; правата по роли (кой отваря календара, кой променя дни)
 * @qa-level: regression
 *
 * Proves, on our listing (API, 100 € a night, min stay 1): nights 20…26 selected → More → Update Calendar → Min stay › Custom 3 →
 * saved: a quote of 2 nights inside the period is not bookable, of 3 nights is (300 €); 2 nights outside the period stay
 * bookable; the same nights set back (Min stay › Default) — 2 nights bookable again. Rights (inventory: the calendar — admin,
 * manager, property manager, revenue manager, booking agent, team supervisor, accountant; not the housekeeper): each role of
 * 100 opens the Calendar or is refused as the inventory says; for the roles that open it, whether the selection bar offers the
 * changes (Price, Block, More) is RECORDED and judged against the account's role settings once read (no assumption).
 * Sync and „Push calendar update“ are never pressed.
 * Creates: listing ×1 (API; archived — a known leftover). Needs: 003, 100.
 */
const SPEC = '252';
const LISTING = `QA G1 MinStay Listing ${RUN_TAG}`;

test.describe('252 calendar › minimum stay and rights', () => {
    test.setTimeout(600_000);

    test('Minimum stay 3 on chosen nights: 2 nights refused there, 3 given, outside 2 given; set back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const bookable = async (from: number, nights: number) => (await seed.quote(listingId, isoDateIn(from), isoDateIn(from + nights))).verdict;
        let listingId = '';
        try {
            const listing = await seed.listing(LISTING, {price: 100});
            listingId = listing.id;
            expect(await bookable(21, 2), '2 nights are bookable before (min stay 1)').toBe('bookable');
            await signInAs('admin');
            const cal = new MultiCalendar(page);
            const setMinStay = async (value: string | 'Default') => {
                await cal.open();
                await cal.search(LISTING);
                await cal.select(listing.id, isoDateIn(20), isoDateIn(26));
                const uc = await cal.more();
                await uc.ensurePeriod(isoDateIn(20), isoDateIn(26));
                testInfo.annotations.push({type: 'Update Calendar', description: (await uc.root.innerText()).replace(/\s+/g, ' ').slice(0, 600)});
                if (value === 'Default') await uc.minStayChoice('Default').click();
                else {
                    await uc.minStayChoice('Custom').click();
                    await uc.minStay.fill(value);
                }
                await uc.save.click();
                await expect(uc.root, 'Update Calendar closes after the save').toBeHidden({timeout: 30_000});
            };
            await setMinStay('3');
            await expect.poll(() => bookable(21, 2), {message: '2 nights inside the period are refused (min stay 3)', timeout: 60_000}).not.toBe('bookable');
            expect(await bookable(21, 3), '3 nights inside the period are bookable').toBe('bookable');
            expect(await bookable(30, 2), '2 nights outside the period stay bookable').toBe('bookable');
            await setMinStay('Default');
            await expect.poll(() => bookable(21, 2), {message: '2 nights bookable again (min stay 1)', timeout: 60_000}).toBe('bookable');
        } finally {
            await new MultiCalendar(page).search('').catch(() => undefined); // the person's calendar search put back (empty)
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    // one test per role: a fresh page each (switching roles on one page aborted the page's reads — „Failed to fetch“, trials
    // 2026-12-16). Whether the selection bar offers Price / Block / More is RECORDED per role (trials: every role here sees all
    // three — the role settings give accountant and team supervisor „listing: read“ only; question to the QA person)
    for (const role of ['manager', 'revenueManager', 'bookingAgent', 'accountant', 'teamSupervisor'] as const) {
        test(`rights: ${role} opens the Calendar and sees our listing; its selection bar is recorded`, async ({page, signInAs, adminApi}, testInfo) => {
            const seed = new Seed(adminApi, SPEC);
            const name = `QA G1 Rights Listing ${RUN_TAG} ${role}`;
            try {
                const listing = await seed.listing(name, {price: 100});
                await signInAs(role);
                const cal = new MultiCalendar(page);
                await cal.open();
                await cal.search(name);
                await expect(cal.cell(listing.id, isoDateIn(15)), `${role} sees our listing's nights`).toBeVisible({timeout: 30_000});
                await cal.select(listing.id, isoDateIn(15), isoDateIn(16));
                const bar = [];
                for (const b of ['mc-sel-price', 'mc-sel-block', 'mc-sel-more'])
                    bar.push(`${b.replace('mc-sel-', '')}: ${await cal.locator(b).isVisible() ? (await cal.locator(b).isEnabled() ? 'да' : 'изключен') : 'няма'}`);
                testInfo.annotations.push({type: `лентата на избора — ${role}`, description: bar.join(', ')});
                await cal.settle(15_000);
            } finally {
                reportLeftovers(testInfo, await seed.cleanup());
            }
        });
    }

    test('rights: the housekeeper has no Calendar', async ({page, signInAs}) => {
        await signInAs('housekeeper');
        const cal = new MultiCalendar(page);
        await cal.goto('/multiCalendar');
        await expect(cal.root, 'the housekeeper has no Calendar').toBeHidden({timeout: 30_000});
        await cal.settle(15_000);
    });
});
