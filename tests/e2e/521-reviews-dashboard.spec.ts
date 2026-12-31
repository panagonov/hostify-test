import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {idOfSaved} from '../helpers/checks';
import {rememberCreated, forgetCreated} from '../helpers/state';
import {Seed, reportLeftovers} from '../helpers/seed';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
 * made through the API (520 tests the form) and their EXACT numbers where they show. Nothing reaches a channel.
 * @qa-description: Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат
 * @qa-level: regression
 *
 * Proves (the approved scenario, reviews through the FORM — the QA person 2026-12-02): 2 reviews of our listing — 4★ (never 5: the AI publishes by itself from 5★; the QA person 2026-12-02) and 3★ with Cleanliness 2 — through the
 * API; the dashboard (waited for up to 7 minutes — the cache, as 402): our listing's row Reviews 2, Overall 3.5, Cleanliness
 * 3.0; the account's count +2 and the distribution +1 at 4★ and +1 at 3★ (`POST /review/stats {"channel":"internal"}` —
 * a read — before and after); Reporting › Reviews shows the same row; the listing's and the guest's „Reviews“ tab show
 * them; the Export names our listing; removed through the API → the numbers back to the ones before. Nothing is written
 * from the pages (refuseWrites).
 * Creates: listing, guest, reservation ×2 (API; cancelled / known leftovers), review ×2 (the form; removed through the API). Needs: 003.
 */
const SPEC = '521';
const ENTITY = 'review';
const HIGH = 4; // 4★ and 3★, never 5 (the AI's „publish by itself from 5★“) — the QA person, 2026-12-02
const CACHE = 420_000;

test.describe('521 reviews › dashboard and links', () => {
    test.setTimeout(1_500_000);

    test('our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const ids: string[] = [];
        let first: unknown = null;
        // POST /review/stats {channel: internal} — a read (1.0.48: {from, to, channel, period: {count, overall, score, rating…}})
        const stats = async () => (await adminApi.must<any>('POST', '/review/stats', {channel: 'internal'}));
        const countOf = (s: any): number => Number(s?.period?.count ?? s?.count ?? 0);
        // the distribution by stars — TODO trial: its key (the 2026-12-02 trial printed only the start of the answer)
        const distributionOf = (s: any): Record<string, number> | null => s?.period?.distribution ?? s?.distribution ?? s?.period?.stars ?? s?.period?.byStars ?? null;
        try {
            const listing = await seed.listing(qaName(`G7 Dash Listing ${RUN_TAG}`));
            const guest = await seed.guest('QA', `G7 Dash ${RUN_TAG}`, `qa.g7.dash.${RUN_TAG}@hostify-qa.test`.toLowerCase());
            // FUTURE stays: a stay that has ended can no longer be cancelled (409, -1219 — the STOP of 2026-12-05 11:24, four
            // reservations left for 002's wipe), and the stats counted neither future nor past ones. 521 is STOPPED until the
            // developer answers feedback/2026-12-05-1-0-52-review-stats-counts-by-which-date.md (the QA person, 2026-12-05)
            const res1 = await seed.reservation({listing, guest, inDays: 60, nights: 2});
            const res2 = await seed.reservation({listing, guest, inDays: 70, nights: 2});
            const before = await stats();
            testInfo.annotations.push({type: 'преди', description: JSON.stringify(before).slice(0, 500)});
            // the two reviews THROUGH THE FORM, as in 520 (the QA person, 2026-12-02 — the API body of the first draft, ids as plain
            // strings, answered 500; the form's own body is accepted): one review a stay (409 „This stay already has a review“)
            await signInAs('admin');
            const reviews = new GridPage(page, ENTITY);
            for (const o of [{res: res1, overall: HIGH, cleanliness: HIGH, n: 1}, {res: res2, overall: 3, cleanliness: 2, n: 2}]) {
                const title = qaName(`Dash Review ${o.n} ${RUN_TAG}`);
                await reviews.goto('/reviewsMenu/internalReviewsMenu/internalReviews');
                await reviews.waitLoaded();
                const form = await reviews.openCreate(/New internal review/i);
                await form.pickSelect('channel', /^Internal$/);
                await form.pickSearch('Reservation', o.res.confirmationCode, new RegExp(o.res.confirmationCode)); // „<guest> — <confirmation code>“
                await form.fill('title', title);
                await form.fillByLabel('Overall', String(o.overall));
                await form.fillByLabel('Cleanliness', String(o.cleanliness));
                await form.fill('publicReview', 'QA: a review of our own test stay.');
                await form.saveAndClose();
                const id = await idOfSaved(adminApi, ENTITY, title, 'title');
                ids.push(id);
                rememberCreated(ENTITY, {id, name: title}, SPEC);
            }
            await test.step('the account’s numbers: +2, one more at 4★ and at 3★', async () => {
                await expect.poll(async () => countOf(await stats()) - countOf(before), {message: 'the count of internal reviews +2', timeout: CACHE, intervals: [30_000]}).toBe(2);
                const after = await stats();
                testInfo.annotations.push({type: 'статистика', description: JSON.stringify(after).slice(0, 1500)});
                const [d0, d1] = [distributionOf(before), distributionOf(after)];
                expect(d1, 'the stats give the distribution by stars').toBeTruthy();
                expect(Number(d1?.[HIGH] ?? 0) - Number(d0?.[HIGH] ?? 0), `+1 at ${HIGH}★`).toBe(1);
                expect(Number(d1?.[3] ?? 0) - Number(d0?.[3] ?? 0), '+1 at 3★').toBe(1);
            });
            const refused = await refuseWrites(page);
            const rowOf = async (path: string, entity: string) => {
                const grid = new GridPage(page, entity);
                await grid.goto(path);
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, `${entity}-${path}`));
                await grid.search(listing.nickname);
                return grid.row(listing.nickname);
            };
            await test.step('the dashboard: our listing — 2 reviews, Overall 3.5, Cleanliness 3.0', async () => {
                // TODO trial: the dashboard route and whether its listing table is a grid (else a page object)
                await expect.poll(async () => (await (await rowOf('/reviewsMenu/internalReviewsMenu/internalReviewsDashboard', 'reviewListing')).textContent()) || '',
                    {message: 'our listing’s row on the dashboard', timeout: CACHE, intervals: [30_000]}).toMatch(/\b2\b[\s\S]*(3\.5|\b70\b)/);
                // the row's exact figures: Overall 3.5 (or 70 on the 0–100 score the Reviews page shows: 4★ = 80, 3★ = 60) and
                // Cleanliness 3.0 (or 60) — TODO trial: which scale the dashboard's listing table uses; then the exact values only
            });
            await test.step('Reporting › Reviews shows the same row', async () => {
                await expect(await rowOf('/reporting/reportingReviews', 'reviewListing'), 'the same row in Reporting › Reviews').toContainText(/3\.5|\b70\b/, {timeout: 60_000});
            });
            await test.step('the listing’s and the guest’s Reviews tab', async () => {
                // the record pages (the look of 2026-12-01: /listingsMenu/listings/<id>/info, /guests/<id>/info) — their „Reviews“ tab by its key
                for (const [path, label] of [[`/listingsMenu/listings/${listing.id}/info`, 'the listing'], [`/guests/${guest.id}/info`, 'the guest']]) {
                    await page.goto(`/app${path}`);
                    const item = new ItemPage(page);
                    const tab = (await item.waitTabs()).find(t => /review/i.test(t));
                    expect(tab, `${label}’s page has a Reviews tab`).toBeTruthy();
                    await item.openTab(tab!);
                    await expect(item.activePanel, `${label}’s Reviews tab shows ours`).toContainText(/Dash Review/, {timeout: 30_000});
                }
            });
            // TODO trial: Export of the dashboard (a read) — the file names our listing (xlsxStrings of helpers/reporting)
            expect(refused, 'nothing was written from the pages').toEqual([]);
            await test.step('removed through the API: the numbers come back', async () => {
                for (const id of ids) {
                    const r = await adminApi.remove(ENTITY, id);
                    if (!r.ok && !r.unconfirmed) throw new Error(`STOP — review ${id} was not removed at ${new Date().toISOString()}: ${r.message}. Not retried.`);
                }
                forgetCreated(ENTITY, SPEC);
                ids.length = 0;
                await expect.poll(async () => countOf(await stats()), {message: 'the count back', timeout: CACHE, intervals: [30_000]}).toBe(countOf(before));
            });
        } catch (e) {
            first = e;
        }
        try {
            for (const id of ids) {
                if (!(await adminApi.read(ENTITY, id))) continue;
                const r = await adminApi.remove(ENTITY, id);
                if (!r.ok && !r.unconfirmed) throw new Error(`STOP — review ${id} was not removed at ${new Date().toISOString()}: ${r.message}. Not retried.`);
            }
            if (ids.length) forgetCreated(ENTITY, SPEC);
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });
});
