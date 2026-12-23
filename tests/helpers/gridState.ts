import type {Page, TestInfo} from '@playwright/test';
import {ApiHelper} from './api';

/**
 * The person's own grid state, put back at the end of EVERY test (the QA person, 2026-12-16 and 2026-12-17: a test that changes
 * the person's own settings restores them — for all specs).
 *
 * The application keeps, per person and per grid, one record per view (`gridDecorator`, `userId` + `parent`): which view is
 * `active` and each view's own `searchSettings` (search term, filters, sort). It reads them when a grid opens
 * (`GET /api/gridDecorator/search?userId=…&parent=…`) and writes them by itself as the person searches, filters or switches
 * views (`PUT /api/gridDecorator {id, searchSettings}`). On 1.0.87 the leftovers of earlier specs came back in later ones
 * (228 and 231 found the listings grid on „Archived“ with an old search; the read of 2026-12-17 showed 15 grids of QA Admin
 * left with a search or another view).
 *
 * How: the FIRST answer of that read for a grid in a test is the state before the test touched it (the grid cannot be
 * changed before it is shown). At the end, the same read again; every view whose `searchSettings` or `active` differ is
 * written back as the application writes it — as the person whose state it is. A write that does not take is recorded
 * (annotation „личните настройки“), never retried.
 *
 * Whose: ONLY the people of the QA account the test signed in as through the form (fixtures.ts: `signedInIds`, never the
 * super administrator — the platform console is not the QA account), each through a session of its own; a record of another
 * user id is never written. The restore runs in the fixture's teardown — also after a failed or timed-out test.
 */
interface Kept { userId: string; parent: string; rows: Map<string, {active: boolean; searchSettings: any}> }

const READ = /\/api\/gridDecorator\/search\?/;
const same = (a: any, b: any) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/**
 * Pages shared by many tests (a sweep's one window — `SweepSession.fixturesOf`): the guard leaves them alone. Its end of test
 * sends the page to about:blank before the restore, and on a shared window the NEXT test then found a blank page and no menu —
 * every second page of 010 failed (the official run of 2026-12-18 on 1.0.91, stopped). The sweeps only look: they change no
 * grid state of the person.
 */
export const sharedPages = new WeakSet<Page>();

export class GridStateGuard {
    private kept = new Map<string, Kept>();

    constructor(page: Page) {
        page.on('response', async res => {
            if (!READ.test(res.url()) || res.request().method() !== 'GET') return;
            const q = new URL(res.url()).searchParams;
            const userId = q.get('userId') || '', parent = q.get('parent') || '';
            if (!userId || !parent || this.kept.has(`${userId}|${parent}`)) return;
            const rows = new Map<string, {active: boolean; searchSettings: any}>();
            this.kept.set(`${userId}|${parent}`, {userId, parent, rows}); // first answer only, even if its body cannot be read
            try {
                const json: any = await res.json();
                for (const r of (Array.isArray(json?.data) ? json.data : [])) if (r?.id && !r.system) rows.set(r.id, {active: !!r.active, searchSettings: r.searchSettings ?? null});
                // the system views of a grid are the person's too: their active flag and search are kept as well
                for (const r of (Array.isArray(json?.data) ? json.data : [])) if (r?.id && r.system && !rows.has(r.id)) rows.set(r.id, {active: !!r.active, searchSettings: r.searchSettings ?? null});
            } catch { /* a cut answer (the page left): nothing kept for this grid */ }
        });
    }

    /** Puts back what changed, as the person `login` signs in (the person whose `userId` the app read). */
    async restore(testInfo: TestInfo, login: (userId: string) => Promise<ApiHelper | null>) {
        const back: string[] = [], failed: string[] = [];
        const sessions = new Map<string, ApiHelper | null>();
        try {
            for (const k of this.kept.values()) {
                if (!k.rows.size) continue;
                if (!sessions.has(k.userId)) sessions.set(k.userId, await login(k.userId).catch(() => null));
                const api = sessions.get(k.userId);
                if (!api) { failed.push(`${k.parent}: no session of its person`); continue; }
                // every page: a grid can hold hundreds of view records of one person (listingFaq: 231 on 2026-12-17)
                const rowsNow: any[] = [];
                for (let page = 1; page <= 30; page++) {
                    const now = await api.get<any[]>('/gridDecorator/search', {userId: k.userId, parent: k.parent, size: 100, page});
                    const part = Array.isArray(now.data) ? now.data : [];
                    rowsNow.push(...part);
                    if (part.length < 100) break;
                }
                for (const r of rowsNow) {
                    const was = k.rows.get(r.id);
                    if (!was) continue;
                    // only the records of the person whose state was read — never anybody else's
                    if (r.userId && r.userId !== k.userId) continue;
                    const patch: any = {id: r.id};
                    if (!same(r.searchSettings, was.searchSettings) && was.searchSettings) patch.searchSettings = was.searchSettings;
                    if (!!r.active !== was.active) patch.active = was.active;
                    if (Object.keys(patch).length === 1) continue;
                    const res = await api.put('/gridDecorator', patch);
                    if (res.success) back.push(`${k.parent} › ${r.name || 'Default'}`);
                    else failed.push(`${k.parent} › ${r.name || 'Default'}: ${res.message || res.status}`);
                }
            }
        } finally {
            for (const s of sessions.values()) await s?.dispose().catch(() => undefined);
        }
        if (back.length) testInfo.annotations.push({type: 'личните настройки', description: `върнато състоянието на гридовете както е било преди теста: ${back.join('; ')}`});
        if (failed.length) testInfo.annotations.push({type: 'личните настройки', description: `НЕ е върнато (не е опитвано повторно): ${failed.join('; ')}`});
    }
}
