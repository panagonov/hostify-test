import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {pageOpensFor, signOut} from '../helpers/roles';
import {templateJourney, ENTITY} from '../helpers/feeTemplates';

/**
 * 223 — Pricing › Base price (group 8, the QA person 2026-12-03 / 2026-12-05): the grid of fee templates of the Type Accommodation
 * (`/pricing/feeTemplates?feeItemType=accommodation`).
 * @qa-description: Pricing › Base price — шаблон „QA …“ от вид Accommodation през формата, ред „Extra guest fee“ 10 € на гост на нощ, само наша обява: точно копие на реда в таксите на обявата (офертата — само записана, въпрос във feedback/), само в изгледа Accommodation; табовете на изгледите не се повтарят; редакция, изтриване; шаблоните на акаунта преди и след; правата
 * @qa-level: regression
 *
 * Proves (`tests/helpers/feeTemplates.ts` → templateJourney): the menu item opens the grid filtered by its Type; an empty form is
 * refused (Name, Type, Currency, Country, Status); „QA Accommodation Template <run>“ (Type Accommodation, €, Bulgaria, Active) with ONE line
 * „Extra guest fee“ (a fee item of the Type Accommodation) Per guest night 10 € and Properties = only our listing (API, 100 €) is saved, the API gives the same; our listing's fees
 * hold the template's line exactly (accommodation, perGuestNight, 10 €); the quote of 2 nights × 2 adults is only RECORDED — how many
 * guests the price includes is not readable (feedback/2026-12-07-1-0-52-extra-guest-fee-how-many-guests-the-price-includes.md); the edit to 15 € is recorded; the template is in the view Accommodation and in no other view
 * (Accommodation, Taxes, Extras, Costs, Fees); the row's Edit changes the amount; Remove deletes it; the
 * line the template copied into the listing's fees is removed (as in 220). Every fee template of
 * the account is the same before and after, else a STOP. Rights (inventory: admin, manager, accountant — checked, not assumed):
 * the manager and the accountant reach the page, the housekeeper does not.
 * Creates: listing ×1 (API, archived — a known leftover), feeTemplate ×1 (removed). Needs: 003.
 */
const SPEC = '223';
const PATH = '/pricing/feeTemplates?feeItemType=_or&feeItemType=accommodation';

test.describe('223 pricing › base price', () => {
    test.setTimeout(480_000);

    test('a template of the Type Accommodation with one line and only our listing: the exact amount in the quote, only in its view, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await templateJourney({
            spec: SPEC, menuItem: 'pricingBasePrice', feeItemType: 'accommodation', type: /^Accommodation/i, view: 'Accommodation',
            feeItem: 'Extra guest fee', chargeType: 'Per guest night', amount: 10, edited: 15,
            // how many guests the price includes is not in the API (2026-12-07: 1 and 2 adults → no line; 3 → partyTooLarge): feedback/
            expected: null
        }, page, adminApi, signInAs, testInfo);
    });

    // the view tabs of the fee templates grid (the look of 2026-12-05: Costs ×3, Extras ×2, Fees ×2, Taxes ×2) — a candidate, low
    // (the QA person, 2026-12-05): red while a name repeats
    test('the view tabs of the fee templates are not repeated', async ({page, signInAs}, testInfo) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/pricing/feeTemplates');
        await grid.waitLoaded();
        const names = await grid.viewNames();
        testInfo.annotations.push({type: 'изгледи', description: names.join(', ')});
        const repeated = [...new Set(names.filter((x, i) => names.indexOf(x) !== i))];
        expect(repeated, 'no view tab name repeats').toEqual([]);
    });

    test('rights: the manager and the accountant reach Pricing › Base price, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
