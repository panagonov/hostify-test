import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 238 — Listings › the bulk edit (the toolbar’s „Edit“; until 2026-12-31 „Edit selected“) with MORE fields than 231's markup, one of each kind (the QA person, 2026-12-22: „bulk edit —
 * more fields, ONLY our two listings, NEVER Select all; everything is put back“).
 * @qa-description: Listings › групова редакция, още полета — само две наши обяви, отметнати една по една (никога „Select all“): Pets allowed (ключ), Instant booking (избор), Bedrooms (число) наведнъж → и двете през API с новите стойности, нищо друго не се мени; върнати през същата форма и проверени през API
 * @qa-level: regression
 *
 * Proves, with two inactive listings of ours (API, 100 € a night; created with Pets allowed off, Instant booking „Everyone“, 1 bedroom):
 * each is ticked BY HAND (exactly 2 rows; „Select all“ / „Invert current page“ never pressed); „Edit 2 records“ changes three
 * fields of three kinds at once — the switch Pets allowed on, the select Instant booking „Guests with good reviews“
 * (`experiencedGuests`), the number Bedrooms 2 → Save: through the API BOTH listings carry the three new values, and the fields
 * not touched (the name, Check-in start, Check-out, Children / Infants allowed, max guests, bathrooms, the timezone) stay as they
 * were; then both are ticked again and the three are put back through the same form (off, „Everyone“, 1) — the API reads every
 * one back for both. (Check-in start is not used: in „Edit 2 records“ its list shows „No data“ — trial 2026-12-22, asked.)
 * Creates: listing ×2 (API; archived — known leftovers). Needs: 003.
 */
const SPEC = '238';
const A = `QA G1 BulkMore A ${RUN_TAG}`;
const B = `QA G1 BulkMore B ${RUN_TAG}`;
/** The fields the bulk edit must NOT touch (read before and after). */
const UNTOUCHED = ['nickname', 'checkInStart', 'checkOutTime', 'childrenAllowed', 'infantsAllowed', 'maxGuests', 'bathrooms', 'timezone'];
const pick = (l: any) => ({petsAllowed: l?.petsAllowed, instantBookingMode: l?.instantBookingMode, bedrooms: l?.bedrooms});
const rest = (l: any) => Object.fromEntries(UNTOUCHED.map(k => [k, l?.[k]]));

test.describe('238 listings › bulk edit, more fields', () => {
    test.setTimeout(600_000);

    test('Edit 2 records › Pets allowed, Instant booking, Bedrooms on both, read back; put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const grid = new GridPage(page, 'listing');
        try {
            const a = await seed.listing(A, {price: 100});
            const b = await seed.listing(B, {price: 100});
            const before = {a: await adminApi.read<any>('listing', a.id), b: await adminApi.read<any>('listing', b.id)};
            for (const l of [before.a, before.b])
                expect(pick(l), `${l.nickname}: created with Pets off, Instant booking „Everyone“, 1 bedroom (API)`).toEqual({petsAllowed: false, instantBookingMode: 'everyone', bedrooms: 1});
            await signInAs('admin');

            const editBoth = async (v: {pets: boolean; booking: RegExp; bedrooms: string}) => {
                await grid.goto('/listingsMenu/listings');
                await grid.searchInFirstView('QA G1 BulkMore');
                for (const n of [A, B]) {
                    await expect(grid.row(n), `„${n}“ in the list`).toBeVisible({timeout: 30_000});
                    await grid.rowTick(grid.row(n)).check();
                }
                await expect(page.locator('tbody tr.ant-table-row-selected'), 'exactly our 2 rows are ticked').toHaveCount(2);
                // the toolbar's „Edit“ (data-test grid-mass-edit-open), not the selection menu's „Edit selected“ — the menu did not
                // always open the form (the look of 2026-12-31 on 1.0.133, QA-805; the QA person, 2026-12-31)
                await grid.openMassEdit();
                const form = new FormDrawer(page, /Edit 2 records/);
                await form.waitOpen();
                await form.setSwitch('petsAllowed', v.pets);
                // Instant booking, not Check-in start: in „Edit 2 records“ Check-in start offers „No data“ (trial 2026-12-22 — asked)
                await form.pickFirst('instantBookingMode', v.booking);
                await form.fillByLabel('Bedrooms', v.bedrooms);
                await form.saveButton.last().click();
                await expect(form.root, 'the bulk edit closes after the save').toBeHidden({timeout: 60_000});
            };

            await test.step('three fields on both', async () => {
                await editBoth({pets: true, booking: /^\s*Guests with good reviews\s*$/, bedrooms: '2'});
                for (const [n, l, was] of [[A, a, before.a], [B, b, before.b]] as const) {
                    await expect.poll(async () => pick(await adminApi.read<any>('listing', l.id)), {message: `${n}: the three new values (API)`, timeout: 60_000})
                        .toEqual({petsAllowed: true, instantBookingMode: 'experiencedGuests', bedrooms: 2});
                    expect(rest(await adminApi.read<any>('listing', l.id)), `${n}: the fields not touched stay`).toEqual(rest(was));
                }
            });

            await test.step('put back through the same form', async () => {
                await editBoth({pets: false, booking: /^\s*Everyone\s*$/, bedrooms: '1'});
                for (const [n, l, was] of [[A, a, before.a], [B, b, before.b]] as const) {
                    await expect.poll(async () => pick(await adminApi.read<any>('listing', l.id)), {message: `${n}: back as it was (API)`, timeout: 60_000})
                        .toEqual(pick(was));
                    expect(rest(await adminApi.read<any>('listing', l.id)), `${n}: the fields not touched stay`).toEqual(rest(was));
                }
            });
        } finally {
            // the person's grid search put back (none) — a test that changes the person's own settings restores them
            try { await grid.clearFilters(); } catch { /* the page may be gone after a failure */ }
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
