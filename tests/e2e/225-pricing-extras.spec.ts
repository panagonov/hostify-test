import {test, expect} from '../helpers/fixtures';
import {pageOpensFor, signOut} from '../helpers/roles';
import {templateJourney} from '../helpers/feeTemplates';

/**
 * 225 — Pricing › Extras (group 8, the QA person 2026-12-03 / 2026-12-05): the grid of fee templates of the Type Extras
 * (`/pricing/feeTemplates?feeItemType=extra`).
 * @qa-description: Pricing › Extras — шаблон „QA …“ от вид Extra през формата, ред „Late check-out“ 15 € на престой, само наша обява: точно 15 € в офертата, само в изгледа Extras; редакция (20 €), изтриване; шаблоните на акаунта преди и след; правата
 * @qa-level: regression
 *
 * Proves (`tests/helpers/feeTemplates.ts` → templateJourney): the menu item opens the grid filtered by its Type; an empty form is
 * refused (Name, Type, Currency, Country, Status); „QA Extras Template <run>“ (Type Extras, €, Bulgaria, Active) with ONE line
 * „Late check-out“ (a fee item of the Type Extra) Per stay 15 € and Properties = only our listing (API, 100 €) is saved, the API gives the same; the engine's quote
 * of 2 nights × 2 adults on our listing shows the line exactly (Late check-out 15 € на престой → 15 €; редакция 20 €); the template is in the view Extras and in no other view
 * (Accommodation, Taxes, Extras, Costs, Fees); the row's Edit changes the amount and the quote follows; Remove deletes it; the
 * line the template copied into the listing's fees is removed (as in 220) and the line leaves the quote. Every fee template of
 * the account is the same before and after, else a STOP. Rights (inventory: admin, manager, accountant — checked, not assumed):
 * the manager and the accountant reach the page, the housekeeper does not.
 * Creates: listing ×1 (API, archived — a known leftover), feeTemplate ×1 (removed). Needs: 003.
 */
const SPEC = '225';
const PATH = '/pricing/feeTemplates?feeItemType=_or&feeItemType=extra';

test.describe('225 pricing › extras', () => {
    test.setTimeout(480_000);

    test('a template of the Type Extras with one line and only our listing: the exact amount in the quote, only in its view, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await templateJourney({
            spec: SPEC, menuItem: 'pricingExtras', feeItemType: 'extra', type: /^Extra/i, view: 'Extras',
            feeItem: 'Late check-out', chargeType: 'Per stay', amount: 15, edited: 20, expected: a => a
        }, page, adminApi, signInAs, testInfo);
    });

    test('rights: the manager and the accountant reach Pricing › Extras, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['accountant', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
