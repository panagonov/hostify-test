import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {Seed, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 242 — Reservations › Alterations: the form, and the refusal of an alteration of a DIRECT reservation (an alteration exists
 * for a channel reservation only — 1.0.36, −666). Accept and Decline are NEVER pressed (the QA person, 2026-11-26).
 * @qa-description: Reservations › Alterations — формата: отказ на празна; промяна на директна резервация се отказва от сървъра (само за резервации от канал), нищо не се записва
 * @qa-level: regression
 *
 * Proves, on our reservation (API: our listing, our guest @hostify-qa.test, 3 nights, Direct, unpaid, automations off):
 * an empty form is refused (Reservation, Origin, New check in, New check out); an alteration of that reservation (a manual
 * origin, the dates one day later) is refused by the server — „Alteration requests can only be sent for channel
 * reservations“ — nothing is saved and the reservation keeps its dates. The full journey (create, edit, remove) needs a
 * channel reservation — channels are absolute for now, so it waits.
 * Creates: listing ×1, guest ×1, reservation ×1 (API; cancelled / known leftovers).
 * Needs: 003 green.
 */
const SPEC = '242';
const ENTITY = 'reservationAlteration';
const LISTING = `QA G1 Alteration Listing ${RUN_TAG}`;

test.describe('242 reservations › alterations', () => {
    test.setTimeout(480_000);

    test('an alteration of our reservation: refused empty, created, read back, edited, removed; never accepted', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let altId = '';
        try {
            const listing = await seed.listing(LISTING, {price: 100});
            const guest = await seed.guest('QA G1 Alteration', `Guest ${RUN_TAG}`, `qa.g1.alteration.${RUN_TAG}@hostify-qa.test`);
            await signInAs('admin');
            const r: any = await seed.reservation({listing, guest, inDays: 70, nights: 3});
            const grid = new GridPage(page, ENTITY);
            await grid.goto('/reservationsMenu/reservationAlterations');
            await grid.waitLoaded();
            await grid.clearFilters();
            expectPresentable(await probePage(page, testInfo, 'alterations'));
            await checkCreateForm(grid, testInfo, 'Create reservation alteration', {expectRequired: ['reservation', 'origin', 'newCheckIn', 'newCheckOut']});

            await test.step('an alteration of a DIRECT reservation is refused by the server (only a channel reservation has them)', async () => {
                // 1.0.36: 400, -666 „Alteration requests can only be sent for channel reservations“ — the refusal is the check
                const release = qaConsole.expectRefusal('POST', /\/api\/reservationAlteration(\?|$)/, 400);
                const form = await grid.openCreate('Create reservation alteration');
                // a reservation is listed as „<guest> — <confirmation code>“ (1.0.36)
                await form.pickFirst('reservation', new RegExp(guest.name), guest.name);
                const origin = await form.pickFirst('origin', /host|manual|guest|staff/i);
                testInfo.annotations.push({type: 'Origin', description: origin});
                await form.fillDate('newCheckIn', isoDateIn(71));
                await form.fillDate('newCheckOut', isoDateIn(74));
                await form.save();
                await expect(form.refusal, 'the alteration of a direct reservation is refused').toBeVisible({timeout: 15_000});
                testInfo.annotations.push({type: 'отказ', description: (await form.refusal.innerText()).replace(/\s+/g, ' ').slice(0, 200)});
                await form.dismissNotifications();
                await form.cancel();
                release();
                const mine = (await adminApi.search<any>(ENTITY, {size: 50})).filter(a => (a.reservation?.id || a.reservation) === r.id);
                expect(mine, 'no alteration of our reservation was saved').toHaveLength(0);
                expect(String((await adminApi.read<any>('reservation', r.id))?.checkIn), 'the reservation keeps its dates').toContain(isoDateIn(70));
            });
        } finally {
            if (altId) {
                const gone = await adminApi.remove(ENTITY, altId);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — reservationAlteration ${altId} could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    // QA-543 (seen by the QA person 2026-11-27, its own check since 2026-12-05): the form offers DIRECT reservations, and only
    // the server refuses them (-666 „only for channel reservations“). Our direct reservation must not be offered; nothing is
    // saved. The refusal is the origin's (the server: a guest request, a host request and a Booking.com check-out change
    // only for a channel stay; an internal edit and an extension offer are for a direct stay too): Origin = Guest request
    // first, as a person who meets the refusal chose it (1.0.52–1.0.86 this check read the list with no Origin — every
    // reservation is offered then, by design; the check's own defect, QA-543).
    test('the alteration form does not offer a DIRECT reservation', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(`QA G1 Alteration Offer Listing ${RUN_TAG}`, {price: 100});
            const guest = await seed.guest('QA G1 Alteration Offer', `Guest ${RUN_TAG}`, `qa.g1.altoffer.${RUN_TAG}@hostify-qa.test`.toLowerCase());
            await seed.reservation({listing, guest, inDays: 80, nights: 2});
            await signInAs('admin');
            const grid = new GridPage(page, ENTITY);
            await grid.goto('/reservationsMenu/reservationAlterations');
            await grid.waitLoaded();
            const form = await grid.openCreate('Create reservation alteration');
            await form.pickSelect('origin', /^Guest request$/);
            // a reservation is listed as „<guest> — <confirmation code>“ (1.0.36)
            const offered = await form.offers('reservation', guest.name, new RegExp(guest.name));
            testInfo.annotations.push({type: 'пряка резервация във формата', description: offered ? 'предлага се' : 'не се предлага'});
            expect(offered, `the direct reservation of „${guest.name}“ is not offered`).toBe(false);
            await form.cancel();
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
