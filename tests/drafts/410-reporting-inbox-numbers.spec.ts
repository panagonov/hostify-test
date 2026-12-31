import {test, expect} from '../helpers/fixtures';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {refuseWrites} from '../helpers/look';
import {rememberCreated} from '../helpers/state';
import {Seed, reportLeftovers} from '../helpers/seed';
import {seedStay} from '../helpers/reporting';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 410 — Reporting › Inbox reports: our conversation moves „New conversations“ of „This month“ by exactly the conversations of
 * our guest (basic function 11, „Отчети“; the QA person, 2026-12-29: „Inbox reports — да, пиши го“). 404 only looks at the
 * page; this spec checks its number from our own record.
 * DRAFT again (2026-12-30, the QA person: „410 се връща в проекти“). Tried 2026-12-30 — passed 1/1, the message guard saw only
 * POST and DELETE of inboxThread — and moved to tests/e2e/; taken back the same day: the server refuses to delete our
 * conversation for its link `hostify-inbox_cycle` (the trial's „QA Inbox Report Thread 1230-1403“ stayed; 002 recorded it a
 * known leftover), so every run would leave one conversation of ours. Back in tests/e2e/ only when the developer says how a
 * conversation of ours is put away (feedback/2026-12-30-1-0-123-morning-questions.md, question 10).
 * @qa-description: Reporting › Inbox reports — „This month“ преди и след наш разговор (API): New conversations + точно разговорите на нашия гост; съобщенията се записват; страницата не записва нищо
 * @qa-level: regression
 *
 * Proves, for the administrator, with our listing, our guest @hostify-qa.test and a Direct reservation (API — group 6's stay)
 * and ONE conversation of type Reservation, Open, for that guest and reservation (API — the form is 305's): Inbox reports'
 * „This month“ shows New conversations, Incoming messages, Outgoing automatic and Outgoing manual messages; after our
 * conversation New conversations is higher by exactly N — the conversations of our guest the API reads (ours, and one the
 * reservation may have made by itself); the three message cards are written in the report before and after (our conversation
 * carries no message — nothing is sent to the guest), not compared until it is understood what moves them. Not one write
 * leaves the browser („Save as new view“, „Edit“ and „Export“ are not pressed). The figures are cached for minutes (402) —
 * read again up to 7 minutes.
 * Never: a message to the guest, SMS, anything „to all“, Suggest reply or any AI.
 * Cleanup: the reservation cancelled; the conversation removed — kept by the platform for its linked records it is a known
 * leftover (removed by 002), any other refusal a STOP; the guest and the listing known leftovers.
 * Creates: listing, guest, reservation, inboxThread ×1 (API). Needs: 003.
 */
const SPEC = '410';
const NAME = `QA Inbox Report Thread ${RUN_TAG}`;
const CARDS = {
    conversations: /^NEW CONVERSATIONS/i,
    incoming: /^INCOMING MESSAGES/i,
    automatic: /^OUTGOING AUTOMATIC MESSAGES/i,
    manual: /^OUTGOING MANUAL MESSAGES/i
};

/** „NEW CONVERSATIONS 12 this period“ → 12; a card without data this period („No data …“) → 0. */
const figure = (texts: string[], title: RegExp): number | null => {
    const t = texts.find(x => title.test(x));
    if (t && /No data/i.test(t)) return 0;
    const m = t?.replace(title, '').match(/^\s*([\d.,\s]+)/);
    return m ? Number(m[1].replace(/[,\s]/g, '')) : null;
};

test.describe('410 reporting › inbox reports: the numbers of our conversation', () => {
    test.setTimeout(900_000);
    // the cleanup in afterEach: it runs after a failure AND after a test timeout (402, 2026-12-30). The conversations first (a guest
    // with a conversation is kept by its relation), then the stay (Seed: the reservation cancelled, guest and listing)
    let seed: Seed | null = null;
    let extra: {entity: string; id: string; name: string}[] = [];
    let api: import('../helpers/api').ApiHelper | null = null;
    test.afterEach(async ({}, testInfo) => {
        if (!seed || !api) return;
        const [mine, threads, admin] = [seed, extra, api];
        seed = null; extra = []; api = null;
        testInfo.setTimeout(testInfo.timeout + 180_000);
        const leftovers: {entity: string; id: string; name: string; why: string}[] = [];
        for (const e of threads.reverse()) {
            const gone = await admin.remove(e.entity, e.id);
            if (gone.ok) continue;
            if (gone.unconfirmed) { leftovers.push({...e, why: gone.message || ''}); continue; }
            if (/relation/i.test(gone.message || '')) { leftovers.push({...e, why: gone.message || ''}); continue; }
            throw new Error(`STOP — ${e.entity} "${e.name}" (${e.id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
        }
        leftovers.push(...await mine.cleanup());
        reportLeftovers(testInfo, leftovers);
    });

    test('„This month“ before and after our conversation: New conversations + exactly ours; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        seed = new Seed(adminApi, SPEC);
        api = adminApi;
        {
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const report = new ReportPage(page);
            const read = async () => {
                await report.goto('/reporting/inboxReports');
                await report.settle(30_000);
                await report.choosePeriod(/^\s*This month\s*$/);
                await report.settle(30_000);
                await report.waitForWidget(CARDS.conversations);
                const texts = await report.widgetTexts();
                return {
                    conversations: figure(texts, CARDS.conversations), incoming: figure(texts, CARDS.incoming),
                    automatic: figure(texts, CARDS.automatic), manual: figure(texts, CARDS.manual)
                };
            };
            const before = await read();
            testInfo.annotations.push({type: 'преди', description: JSON.stringify(before)});
            for (const [k, v] of Object.entries(before)) expect(v, `Inbox reports shows ${k}`).not.toBeNull();

            const stay = await seedStay(seed, 'Inbox Report');
            const made: any = await adminApi.must('POST', '/inboxThread', {
                name: NAME, threadType: 'reservation', state: 'open', guest: {id: stay.guest.id}, reservation: {id: stay.res.id}
            });
            const threadId = made?.id || (await adminApi.search<any>('inboxThread', {searchTerm: NAME, size: 10})).find(t => t.name === NAME)?.id;
            expect(threadId, 'our conversation is readable').toBeTruthy();
            rememberCreated('inboxThread', {id: threadId, name: NAME}, SPEC);
            extra.push({entity: 'inboxThread', id: threadId, name: NAME});
            const t: any = await adminApi.read('inboxThread', threadId);
            expect(t?.state, 'Open').toBe('open');
            expect(t?.guest?.id ?? t?.guest, 'our guest').toBe(stay.guest.id);

            // N: every conversation of our guest — ours, and one the reservation may have made by itself (read, not assumed)
            // by our guest's name AND the newest 100 — the account holds the demo data's conversations: never „among the first 100“
            // alone (the trials of 2026-12-30: 320, 325)
            const seen = new Map<string, any>();
            for (const x of [...await adminApi.search<any>('inboxThread', {searchTerm: stay.guest.name, size: 50}), ...await adminApi.search<any>('inboxThread', {size: 100})])
                if (String(x.guest?.id ?? x.guest) === stay.guest.id) seen.set(x.id, x);
            const ofGuest = [...seen.values()];
            const n = ofGuest.length;
            testInfo.annotations.push({type: 'разговорите на нашия гост', description: `${n}: ${ofGuest.map(x => x.name || x.id).join(', ')}`});
            for (const x of ofGuest) if (x.id !== threadId) {
                rememberCreated('inboxThread', {id: x.id, name: x.name || 'QA (made by the reservation)'}, SPEC);
                extra.push({entity: 'inboxThread', id: x.id, name: x.name || 'QA (made by the reservation)'});
            }
            expect(n, 'at least our conversation').toBeGreaterThanOrEqual(1);

            await test.step(`after our conversation: New conversations +${n}`, async () => {
                await expect.poll(async () => (await read()).conversations, {message: `New conversations +${n} (the figures are cached for minutes)`, timeout: 420_000, intervals: [30_000]})
                    .toBe((before.conversations ?? 0) + n);
                const after = await read();
                testInfo.annotations.push({type: 'след', description: JSON.stringify(after)});
            });
            expect(refused, 'nothing is written while Inbox reports is read').toEqual([]);
        }
    });
});
