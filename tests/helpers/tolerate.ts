/**
 * Known bugs a run TOLERATES — `node tools/qa.mjs run --tolerate QA-227` (QA_TOLERATE=QA-227): what the bug breaks on
 * every page is recorded as „толерирано“, not as an error, so the rest of the page can still be checked (the QA
 * person, 2026-11-16: QA-227 stops 110, and 111 has no tags without it). Only the exact symptom of the bug is
 * tolerated — any other error of the same kind stays red. Never the default: the runner says it before the run, the
 * run's README and every check's record count what was tolerated. Other bugs are still verified in such a run when every
 * tolerated record of their check belongs to another tolerated bug (variant „б“ — tools/qa.mjs → countsFor); the
 * tolerated bug itself never is. A bug leaves this list when it is fixed (its specs then run WITHOUT its tolerance).
 */
const KNOWN: Record<string, {what: string; stepOnly?: boolean; matches: (kind: string, url: string, text: string) => boolean}> = {
    // the CHANNEL logos (`<site>.tsvetan-54a.workers.dev/logo.png`) blocked by the browser (ERR_BLOCKED_BY_ORB / a broken
    // image): on 2026-11-24 they answer 401 text/html. The PLUGIN logos (hostify-apps.bioseek.eu/plugins/…) were fixed
    // that day (62 logos, 200, image/*) and are no longer tolerated — they must load on their own.
    'QA-227': {
        what: 'блокираните лога на каналите (*.tsvetan-54a.workers.dev/logo.png)',
        matches: (kind, url, text) =>
            /^https:\/\/[\w-]+\.tsvetan-54a\.workers\.dev\/logo\.png$/i.test(url)
            && ((kind === 'request.failed' && /ERR_BLOCKED_BY_ORB/.test(text)) || kind === 'broken-image')
    },
    // 1.0.26: the client logs this console error after the sign-in's own reload and 2–4 s after every page opens (an
    // aborted POST /userEvent/collect before it) — seen on a calm sign-in too (2026-11-23 12:25). ONLY the exact text
    // from the app's own bundle; any other console error stays red.
    'QA-450': {
        what: 'грешката „EventEmitter error whn try to add result in event“ в конзолата',
        matches: (kind, url, text) => kind === 'console.error'
            && text.trim() === 'EventEmitter error whn try to add result in event'
            && /^https:\/\/hostify\.bioseek\.eu\/app\/static\/js\/main\.[0-9a-f]+\.js(\?[\d.]+)?$/.test(url)
    },
    // QA-507 (confirmed, 1.0.29+): every page of Inbox asks POST /api/security/accounts (removed with the master / sub
    // accounts) and gets a 404. ONLY that exact answer; anything else of the page stays red. For the Inbox specs (group 3).
    'QA-507': {
        what: 'POST /api/security/accounts → 404 на страниците на Inbox',
        matches: (kind, url, text) => kind === 'api.status' && /^https:\/\/hostify\.bioseek\.eu\/api\/security\/accounts$/.test(url) && text === 'POST 404'
    },
    // 1.0.47: the sign-in page's „Sign in with Google“ frame — now and then the browser reports that accounts.google.com is
    // framed against Google's report-only `frame-ancestors 'self'`, and its report to csp.withgoogle.com is blocked (ORB).
    // ONLY that exact console text and that report (the QA person, 2026-12-01: tolerated like QA-450); anything else stays red.
    'QA-577': {
        what: 'грешката на рамката на Google на страницата за вход („Framing \'https://accounts.google.com/\' violates … frame-ancestors \'self\'“)',
        // + the same EXACT text with NO source URL (QA-614, 404 rights, 1.0.48 — the QA person 2026-12-02: a duplicate of QA-577)
        matches: (kind, url, text) => (/^https:\/\/csp\.withgoogle\.com\/csp\/frame-ancestors\/[0-9a-f]+$/i.test(url) && (
            (kind === 'console.error' && text.trim() === QA_577_TEXT)
            || (kind === 'request.failed' && /^net::ERR_BLOCKED_BY_ORB$/.test(text.trim()))))
            || (kind === 'console.error' && url === '' && text.trim() === QA_577_TEXT)
    },
    // 1.0.47+: the calendars of December show the raw key „monthShort._11“ (the probe's raw-key finding). ONLY that exact key
    // (the QA person, 2026-12-04: 333 runs with --tolerate QA-580); any other untranslated text stays red.
    'QA-580': {
        what: 'непреведеният ключ „monthShort._11“ в календарите (декември)',
        matches: (kind, url, text) => kind === 'raw-key' && text === 'monthShort._11'
            && /^https:\/\/hostify\.bioseek\.eu\/app\//.test(url)
    },
    // 1.0.47+: the task's record page (`/app/operations/tasks/<id>/info`, an id like „VvNlQaIB05zkctHJe1Wo“) has its tabs ABOVE the title and a grey page —
    // checkRecordLook's two facts, ONLY on that page and only these values (the QA person, 2026-12-04: 332 with
    // --tolerate QA-575,QA-576); the tabs' font, ink bar and frame are still checked.
    'QA-575': {
        what: 'страницата на задачата: табовете над заглавието и сив фон rgb(245, 245, 245)',
        matches: (kind, url, text) => kind === 'record-look'
            && /^https:\/\/hostify\.bioseek\.eu\/app\/operations\/tasks\/[A-Za-z0-9_-]{8,40}\/info(\?.*)?$/i.test(url)
            && (text === 'tabs above the title' || text === 'background rgb(245, 245, 245)')
    },
    // 1.0.47+: the checklist photos of a task (`POST /api/upload/image`, taskPhoto) answer 404 on S3 and the browser blocks
    // them. ONLY the S3 address of a generated file name (<uuid>.png) and the exact ORB failure or its broken image.
    'QA-576': {
        what: 'снимките на чеклиста на задачата (S3 404 → net::ERR_BLOCKED_BY_ORB / счупена снимка)',
        matches: (kind, url, text) =>
            /^https:\/\/aws-hostify-public\.s3\.eu-central-1\.amazonaws\.com\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.png$/i.test(url)
            && ((kind === 'request.failed' && text.trim() === 'net::ERR_BLOCKED_BY_ORB') || kind === 'broken-image')
    },
    // 1.0.63: Settings › Offices › Create office — the address field (`hydraPlugins/hydraLocation/formField`) does not load: the
    // form shows the ant-result „Component not found“ and the client logs that it cannot find the module. ONLY on the offices
    // page, ONLY that exact title and the console line that begins with the exact text below, from the app's own bundle (the
    // stack after it changes with every build). The QA person, 2026-12-09: 701 runs with --tolerate QA-674 so the office's
    // whole journey is checked; anything else of the form stays red.
    'QA-674': {
        what: 'полето за адрес на офиса не се зарежда („Component not found“, hydraLocation/formField)',
        matches: (kind, url, text) => /^https:\/\/hostify\.bioseek\.eu\/app\/ourFeatures\/ourSettings\/offices([/?#].*)?$/.test(url)
            ? kind === 'result-error' && text.trim() === 'Component not found'
            : kind === 'console.error' && text.startsWith(QA_674_TEXT)
                && /^https:\/\/hostify\.bioseek\.eu\/app\/static\/js\/main\.[0-9a-f]+\.js(\?[\d.]+)?$/.test(url)
    },
    // 1.0.31: Guests › Create guest — an e-mail without a domain is refused by the form, and the client logs the refusal
    // as a console error. Tolerated ONLY inside the step that types the wrong e-mail (spec 230, `tolerateDuring`) and only
    // this exact text from the app's own bundle (the QA person, 2026-11-26); anywhere else it stays red.
    'QA-539': {
        what: 'грешката в конзолата при отказ на грешен имейл във формата на гост („Input a valid email address“)',
        stepOnly: true,
        matches: (kind, url, text) => kind === 'console.error'
            && text.trim() === '{message: Input a valid email address, values: Object, errorFields: Array(1), outOfDate: false}'
            && /^https:\/\/hostify\.bioseek\.eu\/app\/static\/js\/main\.[0-9a-f]+\.js(\?[\d.]+)?$/.test(url)
    }
};

/** The bugs tolerated only while a step of a spec runs (`stepOnly`): the step opens and closes them. */
const openSteps = new Set<string>();

/** Runs `fn` as the ONE step where the `stepOnly` bug is tolerated (when the run tolerates it at all). */
export async function tolerateDuring<T>(bug: string, fn: () => Promise<T>): Promise<T> {
    openSteps.add(bug);
    try { return await fn(); } finally { openSteps.delete(bug); }
}

/**
 * Warnings that come WITH a tolerated error (within COMPANION_MS of it, before or after) and are counted with it;
 * alone they stay what they are. QA-450: the menu counters, the demo status and the plugins lose their requests when
 * the sign-in reloads the page.
 */
const COMPANIONS: Record<string, RegExp> = {
    'QA-450': /^\[(InboxMenuCount|AlertsMenuCount|demoData|hydraPartner)\][^\n]*TypeError: Failed to fetch/
};
/** QA-577: the console line of the Google sign-in frame, word for word (1.0.47). */
const QA_577_TEXT = `Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The violation has been logged, but no further action has been taken.`;

/** QA-674: the start of the console line of the offices' address field, word for word (1.0.63). */
const QA_674_TEXT = `{name: Object, path: hydraPlugins/hydraLocation/formField, error: Error: Cannot find module './hydraPlugins/hydraLocation/formField/Object'`;

export const COMPANION_MS = 5_000;

const active = (process.env.QA_TOLERATE || '').split(',').map(s => s.trim()).filter(s => KNOWN[s]);

/** The bug a record is the known symptom of, when the run tolerates that bug; else null. */
export const toleratedBy = (kind: string, url: string, text = ''): string | null =>
    active.find(bug => (!KNOWN[bug].stepOnly || openSteps.has(bug)) && KNOWN[bug].matches(kind, url, text)) || null;

/**
 * The bug an API answer is the known symptom of (--tolerate QA-507: POST /api/security/accounts 404), for the checks
 * that collect the answers of a page THEMSELVES (102, 118: "no 4xx / 5xx on the role's pages") — the same exact match as
 * the console's, so such a check skips only what the run tolerates; the console counts it as „толерирано“. Else null.
 */
export const toleratedAnswer = (res: {url(): string; status(): number; request(): {method(): string}}): string | null =>
    toleratedBy('api.status', res.url(), `${res.request().method()} ${res.status()}`);

/** Whether this run tolerates the bug (`--tolerate`): for a check that is itself the bug's symptom (701: QA-674). */
export const tolerating = (bug: string): boolean => active.includes(bug);

export const TOLERABLE =Object.fromEntries(Object.entries(KNOWN).map(([bug, k]) => [bug, k.what]));

/** The tolerated bug a warning accompanies (the bug's own error must be within COMPANION_MS of it); else null. */
export const companionOf = (text: string): string | null =>
    active.find(bug => COMPANIONS[bug]?.test(text)) || null;
