import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 231 — Listings › the bulk edit (the toolbar’s „Edit“ of the ticked rows; until 2026-12-31 the menu’s „Edit selected“): one change to TWO listings of ours at once (the QA person, 2026-12-16: „Bulk edit — ONLY
 * listings of ours ticked one by one, NEVER Select all; the price is put back and checked through the API“).
 * @qa-description: Listings › групова редакция — само две наши обяви, отметнати една по една (никога „Select all“): „Edit 2 records“ › Pricing › Prices markup % 10 → и двете през API имат 10 %, офертата се вдига; върнато както е било и проверено през API
 * @qa-level: regression
 *
 * Proves, with two inactive listings of ours (API, 100 € a night): in Listings each is ticked BY HAND (its own row's box; the
 * header's „Select all“ / „Invert current page“ are never pressed and exactly 2 rows are ticked); the toolbar’s „Edit“ opens „Edit 2
 * records“; Pricing › Prices markup % = 10 → Save: through the API BOTH listings carry the markup 10 (the drawer edits exactly
 * the 2 ticked records); the quote of 3 nights of each is
 * RECORDED against 300 € (how the markup enters the quote is read, not assumed); then both are ticked again and the markup is
 * put back to what it was — the API reads it back for both.
 * Creates: listing ×2 (API; archived — known leftovers). Needs: 003.
 */
const SPEC = '231';
const A = `QA G1 Bulk A ${RUN_TAG}`;
const B = `QA G1 Bulk B ${RUN_TAG}`;
const MARKUP_KEYS = ['pricesMarkup', 'priceMarkup', 'pricesMarkupPercent', 'markup', 'priceMarkupPercent'];

/** The listing's markup and the key it is under (the first of MARKUP_KEYS the record has, else the one whose value changed). */
const markupOf = (l: any, key?: string): any => key ? l?.[key] ?? null : MARKUP_KEYS.map(k => l?.[k]).find(v => v !== undefined) ?? null;

test.describe('231 listings › bulk edit of two of ours', () => {
    test.setTimeout(600_000);

    test('Edit 2 records › Prices markup % 10 on both, read back; put back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const a = await seed.listing(A, {price: 100});
            const b = await seed.listing(B, {price: 100});
            const before = {a: await adminApi.read<any>('listing', a.id), b: await adminApi.read<any>('listing', b.id)};
            await signInAs('admin');
            const grid = new GridPage(page, 'listing');
            const editBoth = async (value: string) => {
                await grid.goto('/listingsMenu/listings');
                // our two rows by our name in the Default view, which must stay the selected one (1.0.87 brought the person's
                // „Archived“ back — the night of 2026-12-16); the search is cleared again at the end
                await grid.searchInFirstView(`QA G1 Bulk`);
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
                await form.root.getByRole('button', {name: /^\s*Pricing\s*$/}).click();
                const markup = form.formItem('Prices markup %').locator('input').first();
                await markup.fill(value);
                await form.saveButton.last().click();
                await expect(form.root, 'the bulk edit closes after the save').toBeHidden({timeout: 60_000});
            };
            await editBoth('10');
            let key = '';
            await expect.poll(async () => {
                const now: any = await adminApi.read('listing', a.id);
                key = MARKUP_KEYS.find(k => now?.[k] !== undefined && now[k] !== before.a?.[k]) || Object.keys(now || {}).find(k => now[k] === 10 && before.a?.[k] !== 10) || '';
                return key;
            }, {message: 'the API shows a markup on A', timeout: 60_000}).not.toBe('');
            testInfo.annotations.push({type: 'полето на надценката', description: key});
            for (const [n, l] of [[A, a], [B, b]] as const)
                expect(Number(markupOf(await adminApi.read<any>('listing', l.id), key)), `${n}: markup 10 through the API`).toBe(10);
            for (const [n, l] of [[A, a], [B, b]] as const) {
                const q = await seed.quote(l.id, isoDateIn(60), isoDateIn(63));
                testInfo.annotations.push({type: `оферта 3 нощи — ${n.replace(`${RUN_TAG}`, '').trim()}`, description: `accommodation ${money(q.accommodation)} €, total ${money(q.total)} €`});
            }
            // put back: an empty box may mean „no change“ in a bulk edit, so none (the API's null) is put back as 0
            const was = Number(before.a?.[key] ?? 0);
            await editBoth(String(was));
            for (const [n, l] of [[A, a], [B, b]] as const)
                await expect.poll(async () => Number(markupOf(await adminApi.read<any>('listing', l.id), key) ?? 0), {message: `${n}: the markup is back (${was})`, timeout: 60_000}).toBe(was);
        } finally {
            // the person's grid search put back (none) — a test that changes the person's own settings restores them
            try { await new GridPage(page, 'listing').clearFilters(); } catch { /* the page may be gone after a failure */ }
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
