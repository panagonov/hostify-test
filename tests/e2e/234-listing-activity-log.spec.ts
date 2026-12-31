import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 234 — Listings › a listing › Activity log, read only (the QA person, 2026-12-22: group „Listings and Calendar“, section 4a of
 * the coverage report). The look of 2026-12-22 (1.0.104): the tab is NOT the log of the listing's edits — it is the grid of the
 * listing's channel SYNC activity (Activity type, Channel accounts, Sync status, Duration, Error guide, Correlation id; views
 * Default / Errors / In progress / Synced / Dismissed). Our listing has no channel (channels: look only), so its activity log is
 * empty while the account has sync activity (the demo data's); our change is seen in the Audit log tab, before → after.
 * „Full“ needs a sync of ours — forbidden (channels, CLAUDE.md): look only, for that reason.
 * @qa-description: Обявата — таб Activity log (само четене): дневникът на синхронизациите на обявата — изгледите и колоните, за нашата обява без канал 0 реда (акаунтът има синхронизации); нашата промяна (името, през API) се вижда в Audit log с „преди → след“
 * @qa-level: regression
 *
 * Proves, on our inactive listing (API, no channel): the nickname changed through the API (our change); the Activity log tab
 * opens and is presentable, shows the views Default, Errors, In progress, Synced, Dismissed and the columns Name, Occurred at,
 * Activity type, Listings, Channel accounts, Actor, Source, Duration ms, Sync status — and 0 rows, while the account's
 * `syncActivity` is not empty (the tab filters by the listing); the Audit log tab names our change: „Listing nickname“ with the
 * old and the new name. Nothing is pressed but the tabs (never Export).
 * Creates: listing ×1 (API; archived — a known leftover). Needs: 003.
 */
const SPEC = '234';
const NAME = `QA G1 Activity Listing ${RUN_TAG}`;

test.describe('234 listings › a listing › activity log', () => {
    test.setTimeout(300_000);

    test('the activity log of our listing (no channel) is empty, the account\'s is not; our change is in the Audit log', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
            const listing = await seed.listing(NAME, {price: 100});
            const put = await adminApi.put('/listing', {id: listing.id, nickname: `${NAME} Edited`});
            expect(put.success, `our change: the nickname through the API (${put.message || ''})`).toBe(true);
            const accountSyncs = await adminApi.count('syncActivity');
            testInfo.annotations.push({type: 'синхронизации в акаунта', description: String(accountSyncs)});
            expect(accountSyncs, 'the account has sync activity (the demo data) — so 0 rows below is the listing\'s filter').toBeGreaterThan(0);

            await signInAs('admin');
            const rec = new ListingRecord(page);
            await rec.open(listing.id, 'activity');
            expectPresentable(await probePage(page, testInfo, 'listing-activity-log'));
            const grid = new GridPage(page, 'syncActivity');
            await grid.waitLoaded();
            expect(await grid.viewNames(), 'the views of the activity log').toEqual(expect.arrayContaining(['Default', 'Errors', 'In progress', 'Synced', 'Dismissed']));
            const labels = (await grid.headerCells()).map(c => c.label.toUpperCase());
            for (const c of ['NAME', 'OCCURRED AT', 'ACTIVITY TYPE', 'LISTINGS', 'CHANNEL ACCOUNTS', 'ACTOR', 'SOURCE', 'DURATION MS', 'SYNC STATUS'])
                expect(labels, `the column ${c}`).toContain(c);
            expect(await grid.total(), 'our listing has no channel: no sync activity').toBe(0);

            await rec.open(listing.id, 'auditLog');
            const entry = (text: string) => page.getByText(text, {exact: true}).filter({visible: true}).first();
            await expect(entry('Listing nickname'), 'the Audit log names the changed field').toBeVisible({timeout: 30_000});
            await expect(entry(`${NAME} Edited`).first(), 'the new name').toBeVisible({timeout: 30_000});
            await expect(entry(NAME).first(), 'the old name').toBeVisible({timeout: 30_000});
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
