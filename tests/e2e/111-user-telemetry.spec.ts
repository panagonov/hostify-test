import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import type {ApiHelper} from '../helpers/api';

/**
 * 111 — a person's activity is recorded (1.0.22): what the account's administrator does on Settings › Listing tags (the tags of
 * 110) reaches the server's telemetry, read back THROUGH THE API (`userEvent`, read only).
 * @qa-description: Telemetry на човек — какво е направил (таговете на 110) стига до сървъра, проверено през API
 *
 * Proves: opening a tag from Settings and a search in its grid are both recorded (recordView, gridSearch „Sea“ — 1.0.22: the
 * search after an opening was not); a reload right after a tag is opened does not lose the opening.
 * The Telemetry tab of a person is gone for the account's administrator since 1.0.56 (Usage is the super administrator's, as tabs
 * of an account and a person, no menu — the release notes): the checks of that tab (its Changes, the sessions named with the
 * device's time, the dark theme) and the super administrator's view were REMOVED on 2026-12-09 (the QA person: QA-683–686 declined
 * „тест“; a rewrite for the super administrator is not for now — other accounts' people on the screen).
 * Creates: nothing. Needs: 100, 110 (the three tags, created by the administrator).
 */
const TAG_NAMES = ['QA Tag Sea view', 'QA Tag Pet friendly', 'QA Tag Retired'];
/** How long the server may take to save a person's events (4–9 min seen on 2026-11-24/25; QA-390 / QA-440 were a too short wait). */
const SESSION_WAIT = 600_000;

type UserEvent = {kind: string; occurredAt: string; date_created: string; route?: string; name?: string};
/**
 * The person's events since `since` (GET /userEvent/search by person and kind — read only), waited for: the server saves
 * them minutes after they happen (4–9 min seen on 2026-11-24/25). Returns the first match of each wanted kind.
 */
const recordedSince = async (api: ApiHelper, userId: string, since: string, wanted: {kind: string; what: (e: UserEvent) => boolean}[]) => {
    const t0 = Date.now();
    const found: {kind: string; event: UserEvent | null}[] = wanted.map(w => ({kind: w.kind, event: null}));
    // a socket left idle for the 30 s between polls is sometimes closed by the server ("socket hang up", 2026-11-25,
    // three times; the same query answered in 90–340 ms right after): a dropped poll is counted and asked again next
    // round, never taken as "not recorded"; only polls that ALL drop fail the check
    const drops: string[] = [];
    let answered = 0;
    for (let i = 0; Date.now() - t0 < SESSION_WAIT; i++) {
        for (const [n, w] of wanted.entries()) {
            if (found[n].event) continue;
            const res = await api.call<UserEvent[]>('GET', `/userEvent/search?size=200&sort=occurredAt&sort=desc&user=${encodeURIComponent(userId)}&kind=${w.kind}`)
                .catch((e: Error) => { drops.push(`${new Date().toISOString().slice(11, 19)} ${w.kind}: ${e.message.split('\n')[0]}`); return null; });
            if (!res) continue;
            answered++;
            found[n].event = (Array.isArray(res.data) ? res.data : []).find(e => e.occurredAt >= since && w.what(e)) || null;
        }
        if (found.every(f => f.event)) break;
        await new Promise(r => setTimeout(r, 30_000));
    }
    if (!answered) throw new Error(`the event search never answered in ${SESSION_WAIT / 1000} s: ${drops.join('; ')}`);
    return Object.assign(found, {waitedS: Math.round((Date.now() - t0) / 1000), drops});
};

test.describe('111 user › telemetry', () => {
    test.setTimeout(300_000);
    // not serial: every part is its own verdict


    // scenario 30 (1.0.22): "after someone opened a record from some settings pages, the activity of everyone working at
    // that moment was not recorded" → opening a tag from Settings, then a search in the grid: both are recorded.
    // 1.0.22: after a record is opened from Settings, the person's activity goes on being recorded. Checked THROUGH THE
    // API (`userEvent`, kind + person + time), not through Telemetry › Actions: that table shows only the last 10 rows and
    // every visit of the Telemetry page adds 3–4 rows itself (QA-471 / QA-485 were the test pushing its own rows out; a
    // question to the developers: feedback/2026-11-25-telemetry-actions-10-rows.md). The person moves as a person does —
    // a click on the tag, the browser's Back — never a reload: a reload loses the events the client has not sent yet
    // (look 2026-11-25), which the next test checks on its own.
    test('after a record is opened from Settings, the activity goes on being recorded (1.0.22)', async ({page, signInAs, adminApi}, testInfo) => {
        test.setTimeout(SESSION_WAIT + 300_000);
        await signInAs('admin');
        const started = new Date(Date.now() - 5_000).toISOString();
        const tags = new GridPage(page, 'listingTag');
        await tags.goto('/settings/listingTags');
        await tags.waitLoaded();
        // the grid remembers its view (1.0.25): emptied first, so the search below is a real one
        await tags.clearFilters();
        await tags.searchInput.fill('');
        await tags.searchInput.press('Enter');
        await tags.waitLoaded();
        const tag = TAG_NAMES.find(n => /Sea/.test(n))!;
        await tags.openItem(tags.rowWhere('name', tag));
        await page.goBack();
        await tags.waitLoaded();
        await tags.search('Sea');
        await expect(tags.rowWhere('name', tag), 'the search finds the tag').toBeVisible({timeout: 30_000});
        await tags.clearFilters();

        const found = await recordedSince(adminApi, adminApi.user.id, started, [
            {kind: 'recordView', what: e => /listingTags\/:id/.test(e.route || '') || /listingTag\b/.test(e.name || '')},
            {kind: 'gridSearch', what: e => /listingTags/.test(e.route || '') && /"Sea"/.test(e.name || '')}
        ]);
        testInfo.annotations.push({type: 'recorded after the tag was opened', description: found.map(f => `${f.kind}: ${f.event ? `${f.event.occurredAt} (saved ${f.event.date_created})` : 'NOT recorded'}`).join(' · ') + ` — waited ${found.waitedS} s${found.drops.length ? `; dropped polls: ${found.drops.join('; ')}` : ''}`});
        expect.soft(found[0].event, 'the opening of the tag is recorded (recordView)').toBeTruthy();
        expect.soft(found[1].event, 'the search after it is recorded (gridSearch "Sea"; 1.0.22: it was not)').toBeTruthy();
    });

    // A reload of the page must not lose what the person did just before it (look 2026-11-25: a tag opened and then a
    // reload — its recordView never reached the server). Its own test, so the report names it.
    test('a reload right after a record is opened does not lose the opening (recordView is recorded)', async ({page, signInAs, adminApi}, testInfo) => {
        test.setTimeout(SESSION_WAIT + 300_000);
        await signInAs('admin');
        const tags = new GridPage(page, 'listingTag');
        await tags.goto('/settings/listingTags');
        await tags.waitLoaded();
        const tag = TAG_NAMES.find(n => /Pet/.test(n))!;
        const started = new Date(Date.now() - 5_000).toISOString();
        const sent: string[] = [];
        page.on('request', r => { if (/\/api\/userEvent\/collect/.test(r.url())) sent.push(`${new Date().toISOString()} ${r.method()} /userEvent/collect`); });
        await tags.openItem(tags.rowWhere('name', tag));
        const openedAt = new Date().toISOString();
        await page.reload({waitUntil: 'domcontentloaded'});
        const reloadedAt = new Date().toISOString();
        await tags.waitForSpinners();
        const found = await recordedSince(adminApi, adminApi.user.id, started, [
            {kind: 'recordView', what: e => /listingTags\/:id/.test(e.route || '') || /listingTag\b/.test(e.name || '')}
        ]);
        testInfo.annotations.push({type: 'reload after opening a tag', description: `opened ${openedAt}, reloaded ${reloadedAt}; recordView ${found[0].event ? `${found[0].event.occurredAt} (saved ${found[0].event.date_created})` : 'NOT recorded'} — waited ${found.waitedS} s${found.drops.length ? `; dropped polls: ${found.drops.join('; ')}` : ''}; collect requests: ${sent.join(', ') || 'none'}`});
        expect.soft(found[0].event, 'the opening of the tag survives the reload (recordView is recorded)').toBeTruthy();
    });

});
