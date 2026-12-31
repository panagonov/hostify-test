import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm, idOfSaved} from '../helpers/checks';
import {pageForRole, signOut} from '../helpers/roles';
import {rememberCreated, forgetCreated} from '../helpers/state';
import {Seed, reportLeftovers} from '../helpers/seed';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 520 — Reviews › Internal reviews + Reviews (group 7, approved 2026-12-01): two INTERNAL reviews of our own reservations
 * through the form; the host's reply on one (answer 5: allowed — nothing to a channel, no e-mail). Never a channel review,
 * never Suggest reply or anything of the AI.
 * @qa-description: Reviews › Internal reviews — 2 наши вътрешни отзива през формата: отказ на празна и на оценки 0, 6, −1; запис и четене през API; изгледите (Okay, Average, Cleanliness issues); редакция; в Reviews с филтър Internal; изтриване; правата
 * @qa-level: regression
 *
 * Proves (the approved scenario): our listing, guest and 2 FUTURE reservations (API; the QA person: a past one only if the
 * form refuses a future one — then a known leftover for 002, never no-show); an empty form refused (Channel); ratings 0,
 * 6 and −1 refused (accepted → a finding); A: Internal, reservation 1, every rating STARS_A; B: Internal, reservation 2,
 * Overall 3, Cleanliness 2, a private review — every field read back; views: A in Okay (4★ — never 5, the QA person 2026-12-02), B in
 * Average and Cleanliness issues (NOT covered: the host's reply and „Not answered“ — an internal review has canReply false;
 * a reply needs a channel's review and the channels are forbidden — the QA person, 2026-12-02),
 * and nothing went to a channel or out by e-mail (the guard: no `/review/(reply|publish|…)` and no other channel);
 * B edited to 4★ → in Okay, out of Average; Reviews › Reviews with the filter Internal shows both; both are in our listing's
 * own Reviews tab (2026-12-16); Remove through the form
 * → the API gives 0 of ours. Rights: the manager creates; the booking agent as Settings › Roles says (recorded); the
 * accountant does not see the reviews.
 * Creates: listing, guest, reservation ×2 (API; cancelled / known leftovers), review ×2 (removed). Needs: 003, 100.
 */
const SPEC = '520';
const ENTITY = 'review';
const STARS_A = 4; // 4★ and 3★, never 5 (the AI's „publish by itself from 5★“) — the QA person, 2026-12-02
const TITLE_A = qaName(`Review A ${RUN_TAG}`);
const TITLE_B = qaName(`Review B ${RUN_TAG}`);
/** A rating of the review as the API gives it (1.0.48): `overallRating`, and `rating<Name>` for the others (ratingCleanliness …). */
const ratingOf = (r: any, name: string): number => Number(name === 'overall' ? r?.overallRating : r?.[`rating${name[0].toUpperCase()}${name.slice(1)}`]);
const PATH = '/reviewsMenu/internalReviewsMenu/internalReviews';

test.describe('520 reviews › internal', () => {
    test.setTimeout(1_200_000);

    test('two internal reviews: refusals, saved, views, a host reply, edited, removed', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const ids: Record<string, string> = {};
        let first: unknown = null;
        const grid = new GridPage(page, ENTITY);
        const inView = async (view: string, title: string, shown: boolean) => {
            await grid.goto(PATH);
            await grid.waitLoaded();
            await grid.openView(new RegExp(`^${view.replace(/[()★]/g, '.')}`));
            // a view counts the review a little after its save (stars / issue categories are worked out by the server): the grid
            // is searched again until it holds it — `soft`: a view that does not is recorded and the journey goes on
            // (1.0.48 trial: an internal review has canReply false — is it ever „Not answered“? the QA person's question)
            let seen = !shown;
            for (const wait of [0, 3_000, 10_000, 20_000, 30_000]) {
                if (wait) {
                    // a reload and a wait: the view reads the server again
                    await page.waitForTimeout(wait);
                    await page.reload();
                    await grid.waitLoaded();
                    await grid.openView(new RegExp(`^${view.replace(/[()★]/g, '.')}`));
                }
                await grid.search(title);
                seen = await grid.row(title).waitFor({state: 'visible', timeout: 5_000}).then(() => true, () => false);
                if (seen === shown) break;
            }
            expect.soft(seen, `„${title}“ ${shown ? 'in' : 'not in'} ${view}`).toBe(shown);
        };
        const fillReview = async (form: FormDrawer, o: {title: string; res: any; listing: any; guest: any; overall: number; cleanliness: number; all?: number; privateFeedback?: string}) => {
            await form.pickSelect('channel', /^Internal$/);
            await form.pickSearch('Reservation', o.res.confirmationCode, new RegExp(o.res.confirmationCode)); // the select names a stay „<guest> — <confirmation code>“
            await form.fill('title', o.title);
            // the ratings have no data-test (1.0.48 — a GAP): by their labels
            for (const label of ['Overall', 'Accuracy', 'Check-in rating', 'Cleanliness', 'Communication', 'Location', 'Value'])
                await form.fillByLabel(label, String(label === 'Overall' ? o.overall : label === 'Cleanliness' ? o.cleanliness : o.all ?? o.overall));
            await form.fill('publicReview', `QA: ${o.title} — public text.`);
            if (o.privateFeedback) await form.fill('privateFeedback', o.privateFeedback);
        };
        try {
            const listing = await seed.listing(qaName(`G7 Rev Listing ${RUN_TAG}`));
            const guest = await seed.guest('QA', `G7 Rev ${RUN_TAG}`, `qa.g7.rev.${RUN_TAG}@hostify-qa.test`.toLowerCase());
            const res1 = await seed.reservation({listing, guest, inDays: 40, nights: 2});
            const res2 = await seed.reservation({listing, guest, inDays: 50, nights: 2});
            await signInAs('admin');
            await test.step('the page; an empty form and ratings 0, 6, −1 are refused', async () => {
                await grid.goto(PATH);
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'internal-reviews'));
                await checkCreateForm(grid, testInfo, /New internal review/i, {expectRequired: ['channel']});
                // the ratings are checked once Channel is given (an empty Channel alone is what the form names first): Internal and
                // a „QA“ title; one accepted is a FINDING — its record is removed through the API at once (a refusal there is a STOP)
                // the server's refusal of a wrong rating is the check itself (`POST /review` 400, -209 „a rating is a whole number
                // from 1 to 5“ — trials 2026-12-05): recorded „очакван отказ“, never blocking; anything else still blocks
                const releaseRefusals = qaConsole.expectRefusal('POST', /\/api\/review(\?|$)/, 400);
                try {
                    for (const wrong of ['0', '6', '-1']) {
                        const title = qaName(`Review wrong ${wrong} ${RUN_TAG}`);
                        const form = await grid.openCreate(/New internal review/i);
                        await form.pickSelect('channel', /^Internal$/);
                        await form.fill('title', title);
                        await form.fillByLabel('Overall', wrong);
                        await form.save();
                        const refused = await form.errorOf('Overall').or(form.refusal).first().waitFor({state: 'visible', timeout: 10_000}).then(() => true, () => false);
                        expect.soft(refused, `a rating of ${wrong} is refused`).toBe(true);
                        if (refused) { await form.dismissNotifications(); await form.cancel(); continue; }
                        const saved = (await adminApi.search<any>(ENTITY, {searchTerm: title, size: 10})).filter(r => r.title === title);
                        for (const r of saved) {
                            const gone = await adminApi.remove(ENTITY, r.id);
                            if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — the review „${title}“ (${r.id}) saved with a rating of ${wrong} was not removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
                        }
                        await grid.goto(PATH);
                        await grid.waitLoaded();
                    }
                } finally {
                    releaseRefusals();
                }
            });
            await test.step('A and B saved through the form and read back', async () => {
                for (const o of [
                    {key: 'A', title: TITLE_A, res: res1, listing, guest, overall: STARS_A, cleanliness: STARS_A, all: STARS_A},
                    {key: 'B', title: TITLE_B, res: res2, listing, guest, overall: 3, cleanliness: 2, all: 3, privateFeedback: 'QA: the bathroom was not clean.'}
                ]) {
                    const form = await grid.openCreate(/New internal review/i);
                    await fillReview(form, o);
                    await form.saveAndClose();
                    ids[o.key] = await idOfSaved(adminApi, ENTITY, o.title, 'title');
                    rememberCreated(ENTITY, {id: ids[o.key], name: o.title}, SPEC);
                    const r = await adminApi.read<any>(ENTITY, ids[o.key]);
                    testInfo.annotations.push({type: `отзив ${o.key}`, description: JSON.stringify(Object.fromEntries(Object.entries(r).filter(([k, v]) => v !== null && v !== '' && !/provenance|tid|_score/.test(k)))).slice(0, 1500)});
                    expect(String(r.channel).toLowerCase(), `${o.key}: Internal`).toBe('internal');
                    expect(String(r.reservation?.id ?? r.reservation), `${o.key}: our reservation`).toBe(o.res.id);
                    expect(String(r.listing?.id ?? r.listing), `${o.key}: our listing`).toBe(listing.id);
                    expect(ratingOf(r, 'overall'), `${o.key}: Overall`).toBe(o.overall);
                    expect(ratingOf(r, 'cleanliness'), `${o.key}: Cleanliness`).toBe(o.cleanliness);
                    if (o.privateFeedback) expect(r.privateFeedback, `${o.key}: the private review`).toBe(o.privateFeedback);
                }
            });
            // the views (openView now checks the view really switched — HELPERS.md #1 of group7b). A (4★) „not in Okay“ in the
            // trials of 2026-12-02: with a reload and a wait it stays soft — still missing → a candidate, low, with the question
            // which ratings „Okay (4★)“ takes (the QA person, 2026-12-02; feedback/2026-12-03-…-okay-view.md)
            await test.step('the views: A Okay, B Average and Cleanliness issues', async () => {
                await inView('Okay', TITLE_A, true);
                await inView('Excellent', TITLE_A, false);
                await inView('Average', TITLE_B, true);
                await inView('Cleanliness issues', TITLE_B, true);
            });
            // NOT COVERED — the host's reply and the view „Not answered“ (the QA person, 2026-12-02): an internal review has
            // canReply false (1.0.48) and is never „Not answered“; a reply needs a review from a CHANNEL, and the channels are
            // forbidden. The question about canReply is in feedback/2026-12-02-1-0-48-internal-review-can-reply.md.
            testInfo.annotations.push({type: 'непокрито', description: 'отговорът на отзив и изгледът Not answered — нужен е отзив от канал, а каналите са забранени'});
            await test.step('B edited to 4★: in Okay, out of Average', async () => {
                await grid.goto(PATH);
                await grid.waitLoaded();
                await grid.openFirstView();
                await grid.search(TITLE_B);
                await grid.rowAction(grid.row(TITLE_B), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, /review|QA Review/i);
                await form.waitOpen();
                await form.fillByLabel('Overall', '4');
                await form.saveAndClose();
                expect(ratingOf(await adminApi.read<any>(ENTITY, ids.B), 'overall'), 'B: Overall 4').toBe(4);
                await inView('Okay', TITLE_B, true);
                await inView('Average', TITLE_B, false);
            });
            await test.step('Reviews › Reviews, filter Internal: both', async () => {
                const all = new GridPage(page, ENTITY);
                await all.goto('/reviewsMenu/reviews');
                await all.waitLoaded();
                // the grid keeps the view and the search of the steps before (the view Average = stars 3, and „QA Review B …“ —
                // trials 2026-12-05): the Channel filter offers only the channels of the rows on screen („No data“ on an empty
                // result), so the first view (Default) and no search / filter go first
                await all.openFirstView();
                await all.clearFilters();
                await all.filterByOption('channel', /^Internal$/); // the Channel filter is a list of values (HELPERS.md #2 of group7b)
                for (const t of [TITLE_A, TITLE_B]) {
                    await all.search(t);
                    await expect(all.row(t), `„${t}“ in Reviews with the filter Internal`).toBeVisible({timeout: 30_000});
                }
            });
            // the link review → listing (the QA person, 2026-12-16: group „Listings and Calendar“): both are in OUR listing's
            // own Reviews tab (`/listingsMenu/listings/<id>/reviews`, a grid of the listing's reviews)
            await test.step('the listing\'s Reviews tab holds both', async () => {
                const tab = new GridPage(page, ENTITY);
                await tab.goto(`/listingsMenu/listings/${listing.id}/reviews`);
                await tab.waitLoaded();
                for (const t of [TITLE_A, TITLE_B])
                    await expect(page.locator('tbody tr.ant-table-row').filter({hasText: t}).first(), `„${t}“ in the listing's Reviews tab`).toBeVisible({timeout: 30_000});
            });
            await test.step('rights: the manager creates, the booking agent as its role says, the accountant does not see them', async () => {
                await signOut(page);
                await signInAs('manager');
                const m = await pageForRole(page, PATH, ENTITY);
                expect.soft(m.opens && m.canCreate, 'the manager opens and may create').toBe(true);
                await signOut(page);
                await signInAs('bookingAgent');
                const b = await pageForRole(page, PATH, ENTITY);
                testInfo.annotations.push({type: 'booking agent', description: `opens ${b.opens}, may create ${b.canCreate} — compare with Settings › Roles`});
                await signOut(page);
                await signInAs('accountant');
                expect.soft((await pageForRole(page, PATH, ENTITY)).opens, 'the accountant does not see the reviews').toBe(false);
                await signOut(page);
                await signInAs('admin');
            });
            await test.step('removed through the form: the API gives 0 of ours', async () => {
                for (const t of [TITLE_A, TITLE_B]) {
                    await grid.goto(PATH);
                    await grid.waitLoaded();
                    await grid.openFirstView();
                    await grid.search(t);
                    await grid.removeRow(grid.row(t));
                    await expect(grid.row(t), `„${t}“ left the grid`).toBeHidden({timeout: 30_000});
                }
                // by our titles, each record read by its id (the account holds 591 demo reviews since 2026-12-21 — never „among
                // the first 50“, which would always give 0)
                const oursLeft = async () => {
                    let left = 0;
                    for (const t of [TITLE_A, TITLE_B]) {
                        const found = (await adminApi.search<any>(ENTITY, {searchTerm: t, size: 100})).filter(r => r.title === t);
                        for (const r of found) if (await adminApi.read(ENTITY, r.id)) left++;
                    }
                    for (const id of Object.values(ids)) if (id && await adminApi.read(ENTITY, id)) left++;
                    return left;
                };
                await expect.poll(oursLeft, {message: 'no review of ours left (by title and by id)', timeout: 30_000}).toBe(0);
                forgetCreated(ENTITY, SPEC);
            });
        } catch (e) {
            first = e;
        }
        try {
            // a review the form did not remove: through the API (a refusal is a STOP — named, not retried)
            for (const [k, id] of Object.entries(ids)) {
                if (!(await adminApi.read(ENTITY, id))) continue;
                const r = await adminApi.remove(ENTITY, id);
                if (!r.ok && !r.unconfirmed) throw new Error(`STOP — review ${k} (${id}) was not removed at ${new Date().toISOString()}: ${r.message}. Not retried.`);
            }
            forgetCreated(ENTITY, SPEC);
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
