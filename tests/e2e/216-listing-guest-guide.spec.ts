import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 216 — Listings › a listing › Guest guide (1.0.69): the tab that gathers what a guest gets — LOOK ONLY (the QA person,
 * 2026-12-11: the new things of 1.0.64–1.0.76).
 * @qa-description: Listings › обява › Guest guide (1.0.69) — само гледане: табът го има, Guidebook вече го няма, секциите по реда на престоя; списъкът с обяви без архивираните (1.0.71); нищо не се пише
 * @qa-level: regression
 *
 * The release: „one tab shows what a guest gets and from when, in the order of a stay (arrival, internet, rooms and
 * appliances, the house and the area, the guest's questions, check-out), one section at a time … The place's former
 * Guidebook tab is gone.“ Proves, with our own listing (API): the record page has the tab „Guest guide“ and no „Guidebook“;
 * the tab (opened by its address) shows „What the guest sees“ and its sections in the order of a stay; Arrival names how
 * the guest gets the door code (no code yet, no rule — nothing is created here); the screen is presentable; NOT ONE write
 * leaves the browser (the guide is read by `POST /appliance/guideOfPlace {listing}` — a read, look.ts).
 * Never: a section edited, an appliance, a step, a mark, a code or a door number added, „Create a rule“, „Read with AI“ /
 * „Search the web“ (the AI), the guest's page opened for a guest.
 * Also 1.0.71 (look only): „Listings › Listings: the list opens without archived listings“ — the Default view's total is the
 * account's listings less the archived ones (the API's counts; the suite's archived leftovers are such listings); a ticked
 * listing's selection menu offers no Delete (the platform super admin's).
 * Creates: listing (API) — removed at the end or a known leftover (removed by 002). Needs: 003.
 */
const SPEC = '216';
/** The sections of the guide in the order of a stay (1.0.69; seen on 1.0.76: „Arrival … Templates“). */
const SECTIONS = ['Arrival', 'Internet', 'Rooms and appliances', 'Steps for guests', 'House manual and area', 'Guest questions', 'Check-out', 'Templates'];

test.describe('216 listings › a listing › guest guide, look only', () => {
    test.setTimeout(300_000);

    test('our listing has the Guest guide tab and no Guidebook; its sections follow a stay; Arrival names the door code; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown;
        try {
            const listing = await seed.listing(`QA Guide Listing ${RUN_TAG}`, {price: 100});
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const base = new BasePage(page);
            const item = new ItemPage(page);
            await test.step('the record page: „Guest guide“ is a tab, „Guidebook“ is gone', async () => {
                await base.goto(`/listingsMenu/listings/${listing.id}`);
                const tabs = await item.waitTabs();
                testInfo.annotations.push({type: 'табове на обявата', description: tabs.join(', ')});
                expect(tabs, 'the tab „Guest guide“').toContain('guestGuide');
                expect(tabs.filter(t => /^guidebook$/i.test(t)), 'no „Guidebook“ tab (1.0.69: gone, everything is in the Guest guide)').toEqual([]);
            });
            await test.step('the Guest guide (by its address): „What the guest sees“ and the sections in the order of a stay', async () => {
                await base.goto(`/listingsMenu/listings/${listing.id}/guestGuide`);
                await base.settle(20_000);
                const panel = item.guestGuide;
                await expect(panel, 'the Guest guide is drawn').toBeVisible({timeout: 30_000});
                await expect(panel, 'the guide is read (not „could not be read“)').not.toContainText(/could not be read/i, {timeout: 30_000});
                await expect(panel, '„What the guest sees“').toContainText('What the guest sees', {timeout: 30_000});
                const text = (await panel.innerText()).replace(/\s+/g, ' ');
                const at = SECTIONS.map(s => text.indexOf(s));
                for (const [i, s] of SECTIONS.entries()) expect.soft(at[i], `the section „${s}“`).toBeGreaterThanOrEqual(0);
                expect.soft(at.filter(n => n >= 0), 'the sections in the order of a stay').toEqual([...at.filter(n => n >= 0)].sort((a, b) => a - b));
                expect.soft(text, 'Arrival names how the guest gets the door code').toContain('How the guest gets the code');
                expectPresentable(await probePage(page, testInfo, 'listing-guest-guide'));
            });
            expect(refused, 'nothing was written while the guide was looked at').toEqual([]);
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

    test('Listings opens without the archived listings and a ticked listing offers no Delete (1.0.71); nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const all = await adminApi.count('listing');
        const archived = await adminApi.count('listing', {status: 'archived'});
        testInfo.annotations.push({type: 'обяви', description: `всички ${all}, архивирани ${archived}`});
        expect(archived, 'the account has archived listings to leave out (the suite\'s leftovers)').toBeGreaterThan(0);
        await signInAs('admin');
        const grid = new GridPage(page, 'listing');
        await grid.goto('/listingsMenu/listings');
        await grid.waitLoaded();
        await grid.clearFilters();
        expect(await grid.total(), 'the Default view: every listing but the archived ones').toBe(all - archived);
        // 1.0.71: „Ticking listings no longer offers the account administrator Delete — removing a listing is the platform super
        // admin's“ — a row ticked (writes nothing), the selection menu read, the row unticked
        const tick = grid.rowTick(grid.rows.first());
        await tick.check();
        const menu = await grid.selectionMenu();
        testInfo.annotations.push({type: 'меню на отметнатите обяви', description: menu.join(', ')});
        expect.soft(menu.filter(m => /delete|remove/i.test(m)), 'no Delete for the account\'s administrator (1.0.71)').toEqual([]);
        await tick.uncheck();
        expect(refused, 'nothing was written').toEqual([]);
    });
});
