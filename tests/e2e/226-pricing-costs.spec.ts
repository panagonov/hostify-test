import {test, expect} from '../helpers/fixtures';
import {pageOpensFor, signOut} from '../helpers/roles';
import {templateJourney} from '../helpers/feeTemplates';

/**
 * 226 — Pricing › Costs (group 8, the QA person 2026-12-03 / 2026-12-05): the grid of fee templates of the Type Costs
 * (`/pricing/feeTemplates?feeItemType=cost`).
 * @qa-description: Pricing › Costs — шаблон „QA …“ от вид Cost през формата, ред „Booking cost“ 20 € на престой, само наша обява: точно копие на реда в таксите на обявата (къде се вижда разходът — въпрос във feedback/), само в изгледа Costs; редакция (30 €), изтриване; шаблоните на акаунта преди и след; правата
 * @qa-level: regression
 *
 * Proves (`tests/helpers/feeTemplates.ts` → templateJourney): the menu item opens the grid filtered by its Type; an empty form is
 * refused (Name, Type, Currency, Country, Status); „QA Costs Template <run>“ (Type Costs, €, Bulgaria, Active) with ONE line
 * „Booking cost“ (a fee item of the Type Cost) Per stay 20 € and Properties = only our listing (API, 100 €) is saved, the API gives the same; our listing's fees
 * hold the template's line exactly (cost, perStay, 20 €); the guest's quote has no costs section and nothing is claimed about it
 * (only recorded) until the developer says where a cost shows (feedback/2026-12-07-1-0-52-where-a-cost-of-the-company-shows.md); the edit to 30 € is recorded; the template is in the view Costs and in no other view
 * (Accommodation, Taxes, Extras, Costs, Fees); the row's Edit changes the amount; Remove deletes it; the
 * line the template copied into the listing's fees is removed (as in 220). Every fee template of
 * the account is the same before and after, else a STOP. Rights (inventory: admin, manager, accountant — checked, not assumed):
 * the manager and the accountant reach the page, the housekeeper does not.
 * Creates: listing ×1 (API, archived — a known leftover), feeTemplate ×1 (removed). Needs: 003.
 */
const SPEC = '226';
const PATH = '/pricing/feeTemplates?feeItemType=_or&feeItemType=cost';

test.describe('226 pricing › costs', () => {
    test.setTimeout(480_000);

    test('a template of the Type Costs with one line and only our listing: the exact amount in the quote, only in its view, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await templateJourney({
            spec: SPEC, menuItem: 'pricingCosts', feeItemType: 'cost', type: /^Cost/i, view: 'Costs',
            feeItem: 'Booking cost', chargeType: 'Per stay', amount: 20, edited: 30, 
            // where a cost of the company shows (the reservation, the owner) is not readable yet: feedback/ — the quote only recorded
            expected: null
        }, page, adminApi, signInAs, testInfo);
    });

    test('rights: the manager and the accountant reach Pricing › Costs, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
