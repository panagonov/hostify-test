import {test, expect} from '../helpers/fixtures';
import {ReservationPage} from '../helpers/page-objects/ReservationPage';
import {refuseWrites} from '../helpers/look';
import {signOut} from '../helpers/roles';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';
import type {QaRole} from '../fixtures/users';

/**
 * 325 — Record payment on our reservation: the wrong amounts are refused and the rights per role (basic function 4,
 * „Резервации — плащанията и таксите в самата резервация“; the QA person, 2026-12-29). 323 records the one good payment;
 * this spec records NOTHING: the dialog is filled with wrong amounts only, every write is refused by the page's own guard
 * (`refuseWrites`) and listed, and OK is never pressed with a good amount.
 * DRAFT (2026-12-29, written during the night run, not tried): it lives in tests/drafts/ until its trial after the run —
 * a file in tests/e2e/ would join the night's regression untried. The rights' expectations are filled from the roles'
 * settings read through the API at the trial (null = not read yet: the step fails, it never passes by chance).
 * @qa-description: Record payment на наша резервация — празна, нулева и отрицателна сума се отказват, без нито една заявка; кой вижда бутона по роли; нищо не се записва
 * @qa-level: regression
 *
 * Proves, on our reservation (API: our listing 100 € a night, our guest @hostify-qa.test, 3 nights = 300 €, Direct,
 * unpaid, automations off): the Finance card › Record payment opens „Record a payment“; with the amount empty, 0 and −50
 * OK leaves the dialog open and NO request goes out (the guard lists none); a text in the amount box is not taken;
 * Cancel closes the dialog; the API still reads amount paid 0 and amount due 300 €. Then each role of 100 opens the same
 * reservation by its address: whether the page opens and whether Record payment is there and enabled — by its state, never
 * pressed.
 * Never pressed: OK with a good amount, Request payment, Charge card, Add card.
 * Creates: listing, guest, reservation (API; the reservation cancelled, the guest and the listing known leftovers).
 * Needs: 003, 100 (the people of the roles).
 */
const SPEC = '325';

/** Who sees Record payment on a reservation — from the roles' settings (`securityGroup`, read 2026-12-30 on 1.0.127): reservation
 *  „all“ or „read“ opens it, paymentTransaction „create“ offers Record payment. The housekeeper and the maintenance technician
 *  read reservations but work in the task app — no reservation by its address (102). The property manager's person exists only
 *  after 100a (kept out of the chain): not signed in here (as in 600). */
const RIGHTS: Record<Exclude<QaRole, 'propertyManager'> | 'admin', {opens: boolean | null; records: boolean | null}> = {
    admin: {opens: true, records: true},
    manager: {opens: true, records: true},              // reservation all · paymentTransaction read, create, update
    revenueManager: {opens: true, records: false},      // reservation all · paymentTransaction read
    bookingAgent: {opens: true, records: true},         // reservation all · paymentTransaction read, create, update
    accountant: {opens: true, records: true},           // reservation read · paymentTransaction read, create, update
    teamSupervisor: {opens: true, records: false},      // reservation read · no paymentTransaction
    housekeeper: {opens: false, records: false},        // the task app
    maintenanceTechnician: {opens: false, records: false} // the task app
};

test.describe('325 reservations › record payment: refusals and rights', () => {
    test.setTimeout(900_000);

    test('empty, 0 and −50 are refused without a request; each role by its rights; nothing recorded', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G4 Pay Checks Listing ${RUN_TAG}`, {price: 100});
            const guest = await seed.guest('QA G4 Pay Checks', `Guest ${RUN_TAG}`, `qa.g4.paychecks.${RUN_TAG}@hostify-qa.test`);
            const r: any = await seed.reservation({listing, guest, inDays: 47, nights: 3});
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const rp = new ReservationPage(page);
            const address = `/reservationsMenu/reservations/${r.id}/info`;
            await rp.goto(address);
            await expect(rp.status).toBeVisible({timeout: 30_000});

            await test.step('the wrong amounts: OK leaves the dialog open, no request goes out', async () => {
                await rp.recordPayment.click();
                await expect(rp.paymentDialog, 'the dialog „Record a payment“').toBeVisible({timeout: 15_000});
                // each amount on its own: soft, so one sent request does not hide the next amounts and the rights (the trial of
                // 2026-12-30: „0“ sent POST /paymentTransaction — refused by the guard, nothing recorded; a question to the developer)
                for (const amount of ['', '0', '-50']) {
                    const before = refused.length;
                    await rp.paymentAmount.fill(amount);
                    await rp.paymentOk.click();
                    await expect(rp.paymentDialog, `amount „${amount || 'empty'}“: the dialog stays open`).toBeVisible({timeout: 5_000});
                    expect.soft(refused.slice(before), `amount „${amount || 'empty'}“: no request is sent`).toEqual([]);
                }
                const afterAmounts = refused.length;
                await rp.paymentAmount.fill('');
                await rp.paymentAmount.pressSequentially('abc');
                expect.soft(await rp.paymentAmount.inputValue(), 'a text is not taken as an amount').not.toMatch(/abc/);
                await rp.paymentDialog.getByRole('button', {name: /^\s*Cancel\s*$/}).click();
                await expect(rp.paymentDialog, 'Cancel closes the dialog').toBeHidden({timeout: 15_000});
                expect(refused.slice(afterAmounts), 'nothing more was sent by the text and Cancel').toEqual([]);
            });

            await test.step('the API: nothing recorded — paid 0, due 300 €', async () => {
                const now: any = await adminApi.read('reservation', r.id);
                // the amounts are lists of {value, currency} (1.0.42) — money() reads them
                expect(money(now?.amountPaid), 'amount paid').toBe(0);
                expect(money(now?.amountDue), 'amount due').toBe(300);
                // by the reservation's code — the account holds the demo data's transactions: never „among the first 50“
                const tx = (await adminApi.search<any>('paymentTransaction', {searchTerm: String(r.code), size: 50})).filter(t => (t.reservation?.id || t.reservation) === r.id);
                expect(tx, 'no transaction of our reservation').toHaveLength(0);
            });

            for (const [who, want] of Object.entries(RIGHTS) as [Exclude<QaRole, 'propertyManager'> | 'admin', {opens: boolean | null; records: boolean | null}][]) {
                if (who === 'admin') continue;
                await test.step(`${who}: the reservation page and Record payment (by its state, not pressed)`, async () => {
                    expect(want.opens, `${who}: the expectation is read from the role's settings first`).not.toBeNull();
                    await signOut(page);
                    await signInAs(who);
                    await rp.goto(address);
                    const opens = await rp.status.waitFor({state: 'visible', timeout: 30_000}).then(() => true, () => false);
                    expect.soft(opens, `${who}: our reservation ${want.opens ? 'opens' : 'is refused'}`).toBe(want.opens);
                    if (opens) {
                        const records = await rp.recordPayment.isVisible() && await rp.recordPayment.isEnabled();
                        expect.soft(records, `${who}: Record payment ${want.records ? 'is there and enabled' : 'is not offered'}`).toBe(want.records);
                    }
                });
            }
            expect(refused, 'nothing was written in the whole spec').toEqual([]);
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (cleanupError) {
            if (!first) throw cleanupError;
            testInfo.annotations.push({type: 'почистване', description: String((cleanupError as Error)?.message || cleanupError).slice(0, 400)});
        }
        if (first) throw first;
    });
});
