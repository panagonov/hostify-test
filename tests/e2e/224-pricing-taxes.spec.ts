import {test, expect} from '../helpers/fixtures';
import {pageOpensFor, signOut} from '../helpers/roles';
import {templateJourney, NIGHTS, ADULTS} from '../helpers/feeTemplates';

/**
 * 224 — Pricing › Taxes (group 8, the QA person 2026-12-03 / 2026-12-05): the grid of fee templates of the Type Taxes
 * (`/pricing/feeTemplates?feeItemType=tax`).
 * @qa-description: Pricing › Taxes — шаблон „QA …“ от вид Tax през формата, ред „City Tax“ 2 € на гост на нощ, само наша обява: точно 8 € в офертата (2 нощи × 2 възрастни), само в изгледа Taxes; редакция (12 €), изтриване; шаблоните на акаунта преди и след; правата
 * @qa-level: regression
 *
 * Proves (`tests/helpers/feeTemplates.ts` → templateJourney): the menu item opens the grid filtered by its Type; an empty form is
 * refused (Name, Type, Currency, Country, Status); „QA Taxes Template <run>“ (Type Taxes, €, Bulgaria, Active) with ONE line
 * „City Tax“ Per guest night 2 € and Properties = only our listing (API, 100 €) is saved, the API gives the same; the engine's quote
 * of 2 nights × 2 adults on our listing shows the line exactly (City Tax 2 € на гост на нощ → 2 нощи × 2 възрастни = 8 €; редакция 3 € → 12 €); the template is in the view Taxes and in no other view
 * (Accommodation, Taxes, Extras, Costs, Fees); the row's Edit changes the amount and the quote follows; Remove deletes it; the
 * line the template copied into the listing's fees is removed (as in 220) and the line leaves the quote. Every fee template of
 * the account is the same before and after, else a STOP. Rights (inventory: admin, manager, accountant — checked, not assumed):
 * the manager and the accountant reach the page, the housekeeper does not.
 * Creates: listing ×1 (API, archived — a known leftover), feeTemplate ×1 (removed). Needs: 003.
 */
const SPEC = '224';
const PATH = '/pricing/feeTemplates?feeItemType=_or&feeItemType=tax';

test.describe('224 pricing › taxes', () => {
    test.setTimeout(480_000);

    test('a template of the Type Taxes with one line and only our listing: the exact amount in the quote, only in its view, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await templateJourney({
            spec: SPEC, menuItem: 'pricingTaxes', feeItemType: 'tax', type: /^Tax/i, view: 'Taxes',
            feeItem: 'City Tax', chargeType: 'Per guest night', amount: 2, edited: 3, expected: a => a * NIGHTS * ADULTS
        }, page, adminApi, signInAs, testInfo);
    });

    test('rights: the manager and the accountant reach Pricing › Taxes, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
