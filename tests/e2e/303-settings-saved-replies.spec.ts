import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {qaName, RUN_TAG} from '../fixtures/test-data';
import {Seed, reportLeftovers} from '../helpers/seed';

/**
 * 303 — Settings › Saved replies (group 3, the QA person, 2026-11-27): one reply through its form, from create to remove.
 * @qa-description: Settings › Saved replies — запазен отговор през формата: отказ на празна, запис, четене през API, редакция, изтриване
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name, Text required); „QA Reply Parking“ (English, Active, the text „QA: parking is
 * free in the yard.“) is saved — the API gives back the same; the row's Edit changes the text and the API shows it; the
 * row's Remove deletes it. The reply is bound to our listing (API) and is in that listing's own Saved replies tab (2026-12-16). (305 inserts a saved reply into a message to our guest.)
 * Creates: savedReply ×1 (removed at the end), listing ×1 (API; archived — a known leftover). Needs: 003 green.
 */
const SPEC = '303';
const ENTITY = 'savedReply';
const NAME = qaName('Reply Parking');
const LISTING = `QA G3 Reply Listing ${RUN_TAG}`;

test.describe('303 settings › saved replies', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Reply'));

    test('a saved reply goes through its form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        try {
        const listing = await seed.listing(LISTING, {price: 100});
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'savedReplies'], url: /\/app\/settings\/savedReplies/,
            path: '/settings/savedReplies', createTitle: 'Create saved reply', editTitle: /saved reply|QA Reply/i,
            required: ['name', 'text'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickFirst('language', /English|^en/i);
                await form.setSwitch('active', true);
                await form.fill('text', 'QA: parking is free in the yard.');
                await form.pickSelect('listings', LISTING);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.text, 'Text').toBe('QA: parking is free in the yard.');
                expect(r.active, 'Active').toBe(true);
                expect(JSON.stringify(r.listings), 'Listings: our listing').toContain(listing.id);
            },
            created: async () => {
                // the link reply → listing (2026-12-16): the reply is in our listing's own Saved replies tab — opened in a SECOND tab of
                // the same session (a page.goto of the main page aborted its loading — „Failed to fetch“, trials 2026-12-16)
                const tab = await page.context().newPage();
                try {
                    await tab.goto(`${page.url().split('/app/')[0]}/app/listingsMenu/listings/${listing.id}/savedReplies`);
                    await expect(tab.locator('tbody tr.ant-table-row').filter({hasText: NAME}).first(), 'the reply in the listing\'s Saved replies tab').toBeVisible({timeout: 30_000});
                    await tab.waitForLoadState('networkidle', {timeout: 20_000}).catch(() => undefined);
                } finally {
                    await tab.close();
                }
            },
            edit: async form => form.fill('text', 'QA: parking is free in the yard (edited).'),
            edited: r => expect(r.text, 'the edited Text').toBe('QA: parking is free in the yard (edited).')
        });
        } finally {
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });
});
