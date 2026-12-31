#!/usr/bin/env node
/**
 * The QA commands (no dependencies). The AGENT runs them when the QA person asks (CLAUDE.md → The run rule):
 *   node tools/qa.mjs run [--tenant wipe|keep|continue] [--account <n>] [--headless] [--only 002 | --only 003,006,010] [--skip 010,100] [--tolerate QA-227] [--from 010] [--to 199] [-- <playwright args>]
 *       spec files ONE BY ONE, in number order, a VISIBLE browser by default; before each: "пускам тест …",
 *       after each: the verdict; the run's record → reports/issues/<version>/<YYYY-MM-DD HH:mm>/; every failed
 *       check → a bug file in bugs/new/ (or "seen again" on the one that exists); the bugs in bugs/for-verification/
 *       are checked FIRST and moved to bugs/verified/ or bugs/needs-new-fix/.
 *       --skip: the listed specs do not run at all — neither chosen nor added to verify a bug; their bugs keep waiting.
 *       --until HH:MM: the run ends by that hour (no new spec in its last 30 minutes; at the hour the running spec is
 *       stopped; the README says how far it got) — `--until none` runs to the end; caffeinate -i -w <pid> keeps the Mac
 *       awake for exactly the run. --night (the QA person, 2026-12-01; tools/lib/night.mjs): the official runs, each of
 *       the first two parts TWICE as two separate runs — 1) the specs of the bugs in bugs/for-verification/, 2) the new
 *       and changed specs of the day (`git status` of tests/e2e, --also <list>), with their base 001/002/003/100, in
 *       number order: pass 1 with --tenant, pass 2 `continue`; then 3) with the time left, the regression and the night's
 *       share A / B / C (.qa/night-rotation.json) without what already ran. --until 01:00 by default; when 1) + 2) do
 *       not fit twice (estimated from the earlier runs) the night does not start — the QA person decides. --plan: the
 *       night and its estimate, nothing run; --no-rest: the two passes only, no part 3. --level smoke|regression|full: the
 *       specs of that level (`@qa-level:` in the header; none = regression).
 *       --tolerate QA-227: the known symptom of that bug (tests/helpers/tolerate.ts) is counted, not failed; the console,
 *       the run's README and every check's record say what was tolerated. Bugs are still verified in such a run (variant
 *       „б“ of 2026-11-24, the QA person 2026-11-27): a check counts for a bug when every tolerated record in it belongs
 *       to ANOTHER tolerated bug; the tolerated bugs themselves are never verified while tolerated.
 *       The version is asked before and after EVERY spec (the QA person, 2026-11-30 — 1.0.43 came out in the middle of a
 *       run): each spec's version is in the console, its md and its bugs. A check of a bug waiting for verification counts
 *       only when ITS spec saw one version before and after itself; a spec during which the version changed confirms
 *       nothing — neither a pass nor a failure of a waiting bug is counted (the QA person, 2026-11-30).
 *       --pin-version <v> (the QA person, 2026-12-31 — the night of 2026-12-30 ran its pass 2 on 1.0.129, 1.0.130 and
 *       1.0.131): the run belongs to version v. A spec that would start on another version does not start — the run stops
 *       before it (exit 5, the rest named „непуснати“); a spec during which the version left v confirms nothing (as above),
 *       its report is written, then the run stops (exit 5). An unknown version (the network) never stops it. The night
 *       gives pass 2 the version of pass 1.
 *       Every spec's traces move to QA_ARCHIVE_DIR right after the spec (tools/lib/traces.mjs; the QA person, 2026-12-03);
 *       the run does not start without that disk, nor with less than 5 GB free on the Mac. What earlier runs left on the Mac
 *       (but the newest QA_KEEP_TRACES, default 0, and those pinned in .qa/keep-traces.json) moves at the start.
 *       --tenant: what to do with the ACTIVE account — wipe it and start the chain over, keep it (for verifications)
 *       and start a new account, or continue on it without wiping (002 left out); asked on a terminal when absent.
 *   node tools/qa.mjs tenants [--activate <n>] [--retire <n>]   # the suite's accounts and what each reached
 *   node tools/qa.mjs bugs [--html] [--open]                     # the bugs per state; --html rewrites bugs/index.html (one page, for a person), --open opens it
 *   node tools/qa.mjs stop            # stops the run started with `run` (and the night around it)
 *   node tools/qa.mjs status          # the live status of the newest run
 *   node tools/qa.mjs summary [--run <id>]
 *   node tools/qa.mjs publish [--run <id>] [--no-push] [--github]   # reports + bugs + feedback → git commit + push; --github opens an issue per new bug (QA_GITHUB_TOKEN)
 *   node tools/qa.mjs feedback "<title>"                  # a new note in feedback/ for the developers / the agent
 *   node tools/qa.mjs lint            # the numbering, header and description rules of tests/e2e
 *   node tools/qa.mjs secrets [--staged | <file…>]   # tokens / passwords in what goes into a commit (the staged files, by
 *                                     default) or in the files named — one found → STOP, exit 2 (.githooks/pre-commit)
 */
import {spawn, execSync} from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as readline from 'node:readline/promises';
import {fileURLToPath} from 'node:url';
import * as tenants from './lib/tenants.mjs';
import * as bugs from './lib/bugs.mjs';
import * as fixes from './lib/fixes.mjs';
import * as bugsHtml from './lib/bugsHtml.mjs';
import * as night from './lib/night.mjs';
import * as traces from './lib/traces.mjs';
import * as traceNet from './lib/traceNet.mjs';
import * as settingsGuard from './lib/settingsGuard.mjs';
import {apiUrlOf} from './lib/appUrl.mjs';
import * as secrets from './lib/secrets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const QA_DIR = path.join(ROOT, '.qa');
const PID_FILE = path.join(QA_DIR, 'run.pid');
/** The night's own process (`run --night`): it starts the night's runs one after another (2026-12-01). */
const NIGHT_PID_FILE = path.join(QA_DIR, 'night.pid');
const RUNS = path.join(ROOT, 'reports', 'runs');
const ISSUES = path.join(ROOT, 'reports', 'issues');
const E2E = path.join(ROOT, 'tests', 'e2e');

const args = process.argv.slice(2);
const command = args.shift() || 'help';
const flag = name => {
    const i = args.indexOf(name);
    if (i < 0) return undefined;
    const value = args[i + 1];
    args.splice(i, value && !value.startsWith('--') ? 2 : 1);
    return value && !value.startsWith('--') ? value : true;
};

const readJson = (file, fallback = null) => {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
};
const pad = n => String(n).padStart(2, '0');
const runStamp = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
/** The issues folder of a run: the local date and time to the minute, so the folders sort by name into time order. */
const issuesStamp = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

const latestRun = () => {
    const explicit = flag('--run');
    if (explicit) return path.join(RUNS, explicit);
    const latest = readJson(path.join(RUNS, 'latest.json'));
    return latest?.dir || null;
};

const specFiles = () => fs.existsSync(E2E) ? fs.readdirSync(E2E).filter(f => f.endsWith('.spec.ts')).sort() : [];

/** `.env` of the project (never committed) — the runner needs the base URL and a sign-in to ask the version. */
const readEnv = () => {
    const env = {...process.env};
    try {
        for (const raw of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n')) {
            const line = raw.trim();
            if (!line || line.startsWith('#') || !line.includes('=')) continue;
            const [key, ...rest] = line.split('=');
            if (env[key.trim()] === undefined) env[key.trim()] = rest.join('=').trim().replace(/^["']|["']$/g, '');
        }
    } catch { /* no .env */ }
    return env;
};

/** How long one question about the version may take: a dropped connection is 'unknown', never a run that waits forever. */
const ASK_MS = 30_000;
/**
 * The version of the application under test, and its change history — every API answer carries `version`, the
 * navbar footer shows it, and GET /version/changelog lists the releases (version, date, title, note, commits).
 * Asked at the start of a run (written to .qa/version.json for the specs and the reporter) and again at its end
 * (`{save: false}`: only compared — a release deployed during the run makes it a mixed run, `versionChangeNote`).
 */
/**
 * A check that failed on the NETWORK, not on a value (the QA person, 2026-12-02): a Playwright timeout, a cut / refused / reset
 * connection, a DNS failure, a socket hang up, a gateway answer 502 / 503 / 504. Returns the matching words, or '' when the
 * failure is anything else (a wrong value, a missing element that is not a timeout, a console error of the page …).
 */
// + HTTP 429 „Too Many Requests“ — the server's limit of sign-ins (the trial of 2026-12-30): not a verdict either (the QA person, 2026-12-30)
const NETWORK_FAILURE = /HTTP 429|Too Many Requests|TimeoutError|Timeout \d+ms exceeded|Test timeout of \d+ms exceeded|net::ERR_(INTERNET_DISCONNECTED|NAME_NOT_RESOLVED|CONNECTION_(RESET|REFUSED|CLOSED|TIMED_OUT|ABORTED)|NETWORK_CHANGED|TIMED_OUT|ADDRESS_UNREACHABLE)|socket hang up|ECONNRESET|ECONNREFUSED|ETIMEDOUT|EAI_AGAIN|ENOTFOUND| (502|503|504) @ /;
const networkFailure = (check) => {
    const m = NETWORK_FAILURE.exec(String(check?.error || ''));
    return m ? m[0].trim() : '';
};

/**
 * A question to the server is asked up to 3 times, 10 s and 30 s apart, before the runner gives up — the version before it
 * says 'unknown', the settings before the comparison is skipped (the QA person, 2026-12-05: at 19:20 on 2026-12-04 one
 * dropped connection sent the whole third part of the night to `reports/issues/unknown/`, marked every known issue „нов“
 * and left 7 waiting bugs of 102 unchecked). `answered(result)` says whether a try answered; a throw is a failed try, and
 * the last throw is rethrown after the third.
 */
const RETRY_PAUSES_MS = [10_000, 30_000];
const withRetries = async (what, ask, answered = () => true) => {
    for (let i = 0; ; i++) {
        let result, error;
        try { result = await ask(); } catch (e) { error = e; }
        if (!error && answered(result)) return result;
        if (i >= RETRY_PAUSES_MS.length) { if (error) throw error; return result; }
        console.log(`   … ${what}: опит ${i + 1} от ${RETRY_PAUSES_MS.length + 1} не мина${error ? ` (${error?.message || error})` : ''} — нов опит след ${RETRY_PAUSES_MS[i] / 1000} s`);
        await new Promise(r => setTimeout(r, RETRY_PAUSES_MS[i]));
    }
};

const fetchVersion = async ({save = true} = {}) => {
    const result = await withRetries('версията на приложението', askVersionOnce, r => r.version !== 'unknown');
    if (!save) return result;
    fs.mkdirSync(QA_DIR, {recursive: true});
    fs.writeFileSync(path.join(QA_DIR, 'version.json'), JSON.stringify(result, null, 2));
    return result;
};

/** One try of fetchVersion: 'unknown' (with `error`) when the server does not answer. */
const askVersionOnce = async () => {
    const env = readEnv();
    const base = apiUrlOf(env);
    const result = {version: 'unknown', releases: [], checkedAt: new Date().toISOString(), baseUrl: base};
    const who = env.QA_SUPERADMIN_EMAIL ? {email: env.QA_SUPERADMIN_EMAIL, password: env.QA_SUPERADMIN_PASSWORD} : {email: env.QA_ADMIN_EMAIL, password: env.QA_ADMIN_PASSWORD};
    try {
        const login = await fetch(`${base}/user/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(who), signal: AbortSignal.timeout(ASK_MS)});
        const body = await login.json();
        if (body?.version) result.version = String(body.version);
        const token = body?.data?.token;
        if (token) {
            const res = await fetch(`${base}/version/changelog`, {headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(ASK_MS)});
            const log = await res.json();
            if (log?.data?.version) result.version = String(log.data.version);
            result.releases = Array.isArray(log?.data?.releases) ? log.data.releases : [];
        }
    } catch (e) {
        result.error = e?.message || String(e);
    }
    return result;
};

/**
 * The version asked again at the end of the run: when it is not the one of the start, a release was deployed during
 * the run — the specs before it ran on the old version, the ones after on the new, and the run is MIXED (its issues
 * stay under the start's version). Returns the note for the console, the README and the report, or '' when the same.
 */
/**
 * The application's version asked during a run, before and after every spec (the QA person, 2026-11-30): ONE sign-in for
 * the run, then GET /version/changelog with its token (signed in again only when the token is refused). 'unknown' when
 * the server cannot be asked (or does not answer in ASK_MS — the night of 2026-11-30) — never counted as a change.
 */
const versionProbe = () => {
    const env = readEnv();
    const base = apiUrlOf(env);
    const who = env.QA_SUPERADMIN_EMAIL ? {email: env.QA_SUPERADMIN_EMAIL, password: env.QA_SUPERADMIN_PASSWORD} : {email: env.QA_ADMIN_EMAIL, password: env.QA_ADMIN_PASSWORD};
    let token = null;
    const signIn = async () => {
        const body = await (await fetch(`${base}/user/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(who), signal: AbortSignal.timeout(ASK_MS)})).json();
        token = body?.data?.token || null;
        return body?.version ? String(body.version) : 'unknown';
    };
    const ask = () => fetch(`${base}/version/changelog`, {headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(ASK_MS)});
    const once = async () => {
        try {
            if (!token) { const v = await signIn(); if (!token) return v; }
            let res = await ask();
            if (res.status === 401 || res.status === 403) { await signIn(); res = await ask(); }
            const log = await res.json();
            return log?.data?.version ? String(log.data.version) : 'unknown';
        } catch { token = null; return 'unknown'; }
    };
    // 3 tries, 10 s and 30 s apart, before 'unknown' (withRetries; the QA person, 2026-12-05)
    return () => withRetries('версията преди / след спека', once, v => v !== 'unknown');
};

/** The versions a run saw (its start, every spec before and after, its end) — two or more: a mixed run. */
const versionsOf = (start, specVersions, end) =>
    [...new Set([start?.version, ...specVersions.flatMap(v => [v.before, v.after]), end?.version].filter(v => v && v !== 'unknown'))];

const versionChangeNote = (start, end) => {
    if (!end?.version || end.version === 'unknown' || end.version === start.version) return '';
    const release = (end.releases || []).find(r => r.version === end.version);
    const at = release?.date ? new Date(release.date).toLocaleString('bg-BG', {dateStyle: 'short', timeStyle: 'short'}) : 'неизвестен час';
    return `⚠ ВЕРСИЯТА СЕ СМЕНИ ПО ВРЕМЕ НА ПУСКА: в началото ${start.version}, в края ${end.version} (издадена ${at} според GET /version/changelog). ` +
        `Пускът е СМЕСЕН — спековете преди смяната са минали на ${start.version}, след нея на ${end.version}; казусите са записани под ${start.version}.`;
};

/** The note of a changed version at the top of the run's report (`reports/runs/<runId>/summary.md|json`). */
const markReportVersionChange = (runDir, note, end) => {
    const md = path.join(runDir, 'summary.md');
    if (fs.existsSync(md)) {
        const lines = fs.readFileSync(md, 'utf8').split('\n');
        lines.splice(1, 0, '', `> ${note}`);
        secrets.writeMasked(md, lines.join('\n'));
    }
    const json = path.join(runDir, 'summary.json');
    const data = readJson(json, null);
    if (data) secrets.writeMasked(json, JSON.stringify({...data, versionAtEnd: end.version, versionChanged: note}, null, 2));
};

/** The newest issues folder of a version before `current` (folders sort by name into time order). */
const previousIssuesFolder = (versionDir, current) => {
    if (!fs.existsSync(versionDir)) return null;
    const folders = fs.readdirSync(versionDir).filter(f => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(f) && f !== path.basename(current)).sort();
    for (const f of folders.reverse()) if (fs.existsSync(path.join(versionDir, f, 'issues.json'))) return path.join(versionDir, f);
    return null;
};

/**
 * Every issue of the EARLIER runs of this version, by signature — not only of the last folder: a run of one spec
 * (100) must not make the issues of another spec (010), seen two runs ago, look new again. The first folder that
 * recorded a signature names it ("известен от <папка>").
 */
const knownIssues = (versionDir, current) => {
    const known = new Map();
    if (!fs.existsSync(versionDir)) return known;
    const folders = fs.readdirSync(versionDir).filter(f => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(f) && f !== path.basename(current)).sort();
    for (const f of folders) {
        for (const issue of readJson(path.join(versionDir, f, 'issues.json'), []) || []) {
            if (!known.has(issue.signature)) known.set(issue.signature, {...issue, since: issue.since || f});
        }
    }
    return known;
};

/** The versions that have an issues folder, oldest first (by the folder's time). */
const knownVersions = () => {
    if (!fs.existsSync(ISSUES)) return [];
    return fs.readdirSync(ISSUES).filter(v => fs.statSync(path.join(ISSUES, v)).isDirectory()).map(v => {
        const runs = fs.readdirSync(path.join(ISSUES, v)).filter(f => /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(f)).sort();
        return {version: v, last: runs[runs.length - 1] || ''};
    }).sort((a, b) => a.last.localeCompare(b.last));
};

/** What makes two issues "the same" between runs of ONE version: the spec, the check, the first line of the error, the API answers. */
/** The cause line of a signature: „Rejected to value: [Error: …“ trimmed, digits → #, at most 160 characters. */
const causeOf = line => line.trim().replace(/\d{2,}/g, '#').slice(0, 160);
const signatureOf = (file, t) => {
    const first = (t.error || '').split('\n').find(l => l.trim()) || '';
    // + the line that NAMES the cause when the first one is generic — `expect(…).resolves`: every role of 102 failed with the
    // same first line, so a new cause („submenu node "documents"“, „monthShort._11“) was attached to old bugs of another cause
    // (QA-405 declined, QA-584–586; the QA person, 2026-12-05)
    const cause = (t.error || '').split('\n').find(l => /^\s*Rejected to value:/.test(l)) || '';
    const api = (t.console || []).filter(c => c.kind === 'api.status' || c.kind === 'api.failure').map(c => `${c.text.split('\n')[0]} ${(c.url || '').replace(/https?:\/\/[^/]+/, '')}`).sort().join(';');
    return `${file}|${t.title}|${first.replace(/\d{2,}/g, '#').slice(0, 160)}${cause ? ` ⟂ ${causeOf(cause)}` : ''}|${api}`;
};

/**
 * Point A (the QA person, 2026-12-11): a waiting bug judged by ITS OWN check when the test failed for another reason. The
 * own check is `bug.meta.ownCheck` (set when the signature's first line is generic — QA-466–468) or the first line of the
 * signature without „Error: “. The spec notes „стигната проверка: <message>“ right before that assertion
 * (`tests/helpers/reached.ts`). Returns null (not reached — proves nothing), 'passed' (reached, its error is not among
 * the test's errors) or 'failed' (reached, its error is there — first or soft).
 */
const REACHED = 'стигната проверка';
const normalised = s => String(s ?? '').replace(/"/g, "'").replace(/\d{2,}/g, '#').trim().slice(0, 160);
const ownCheckOf = bug => {
    if (bug.meta.ownCheck) return String(bug.meta.ownCheck);
    const first = String(bug.meta.signature || '').split('|')[2] || '';
    return first.split(' ⟂ ')[0].replace(/^Error:\s*/, '');
};
const ownVerdict = (check, bug) => {
    const own = normalised(ownCheckOf(bug));
    if (!check || !own) return null;
    if (!(check.notes || []).some(n => n.type === REACHED && normalised(n.description) === own)) return null;
    const lines = [check.error, ...(check.softErrors || [])].map(e => normalised(String(e || '').split('\n').find(l => l.trim()) || '').replace(/^Error:\s*/, ''));
    return lines.includes(own) ? 'failed' : 'passed';
};

/** release-notes.md of a version, written once: its release and every release after the previous known version. */
const writeReleaseNotes = (versionDir, info, previousVersion) => {
    const file = path.join(versionDir, 'release-notes.md');
    if (fs.existsSync(file)) return false;
    const releases = info.releases || [];
    const index = releases.findIndex(r => r.version === info.version);
    const prevIndex = previousVersion ? releases.findIndex(r => r.version === previousVersion) : -1;
    // releases are newest first: everything from this version down to (not including) the previous known one
    const span = index >= 0 ? releases.slice(index, prevIndex > index ? prevIndex : index + 1) : [];
    const lines = [`# Версия ${info.version} — какво е ново`, '', `- Предишна версия с пуск на тестовете: ${previousVersion || 'няма (първи пуск)'}`, `- Прочетено от GET /version/changelog на ${info.checkedAt}`, ''];
    if (!span.length) lines.push('_Няма запис за тази версия в историята на промените._', '');
    for (const r of span) {
        lines.push(`## ${r.version} — ${r.title || '(без заглавие)'} (${(r.date || '').slice(0, 10)})`, '');
        if (r.note) lines.push(r.note, '');
        for (const c of r.commits || []) lines.push(`- ${c.type ? `**${c.type}${c.scope ? `(${c.scope})` : ''}:** ` : ''}${c.breaking ? '⚠ ' : ''}${(c.subject || '').slice(0, 300)}`);
        lines.push('');
    }
    // the bugs the releases say they fix: `fix(QA-7): …` commits and `QA-7 — …` lines of the note (the deploy skill of
    // the Hostify project writes both) — the map of what to verify first
    const named = bugs.numbersIn(span.map(r => [r.title, r.note, ...(r.commits || []).map(c => `${c.scope || ''} ${c.subject || ''}`)].join('\n')).join('\n'));
    if (named.length) {
        lines.push('## Поправени бъгове според версията', '');
        for (const label of named) {
            const bug = bugs.byNumber(ROOT, label);
            lines.push(bug ? `- **${label}** — ${bug.meta.spec}: ${bug.meta.test} — сега в \`bugs/${bug.state}/${bug.file}\`` : `- **${label}** — няма такъв бъг в bugs/ (провери номера)`);
        }
        lines.push('', 'Спековете на тези бъгове се пускат първи; бъг в `for-verification` се проверява с приоритет, бъг в друго състояние — казва се на човека.', '');
    }
    lines.push('---', '', 'Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.', '');
    fs.mkdirSync(versionDir, {recursive: true});
    fs.writeFileSync(file, lines.join('\n'));
    return true;
};
const numberOf = file => (file.match(/^(\d{3})[a-z]?-/) || [])[1];
const specName = file => file.replace(/\.spec\.ts$/, '');
/** The short description of a spec: the `@qa-description:` line of its header comment (Bulgarian, for the person). */
const descriptionOf = file => ((fs.readFileSync(path.join(E2E, file), 'utf8').match(/@qa-description:\s*(.+)/) || [])[1] || '').trim();

// ── run ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/**
 * The night (the QA person, 2026-12-01 — CLAUDE.md → „Day and night“): the official runs, in this order —
 *   1) the specs of the bugs in bugs/for-verification/ (the developer's fixes), 2) the new and changed specs of the day,
 *   with the base they stand on (001, 002 on a wipe, 003, 100), in number order, TWICE: pass 1 and pass 2 are two
 *   separate runs (a bug is verified by a second RUN on the same version) — pass 1 with the account mode given, pass 2
 *   `continue`; 3) with the time left, the regression and the night's share without what already ran (`--night-rest`).
 * The estimate comes from the earlier runs (night.minutesOf); when 1) + 2) do not fit twice before the hour the night
 * does not start and says so — the QA person decides first (another --until, --until none, or --skip). --plan prints the
 * night and runs nothing. `qa.mjs stop` stops the night and the run it is in.
 */
const nightRun = async ({files, skipList, headless, tolerate, rest, brakes = false}) => {
    const untilFlag = flag('--until');
    const until = untilFlag !== undefined && untilFlag !== true ? String(untilFlag) : night.NIGHT_DEFAULT_UNTIL;
    const deadline = night.deadlineOf(until);
    const mode = flag('--tenant');
    const also = flag('--also');
    const planOnly = !!flag('--plan');
    // --no-rest: the two passes only, no part 3 (the QA person, 2026-12-30: „Регресията не е нужна тази нощ“)
    const noRest = !!flag('--no-rest');
    // --passes 1: ONE pass instead of two (the QA person, 2026-12-03 — the night is the SECOND pass of a version the day
    // already ran once); the default stays two
    const passesFlag = flag('--passes');
    const passes = passesFlag === undefined || passesFlag === true ? 2 : Number(passesFlag);
    if (![1, 2].includes(passes)) { console.error('--passes иска 1 или 2.'); process.exit(2); }
    if (!planOnly && !['wipe', 'keep', 'continue'].includes(mode)) {
        console.error('Нощта иска режим на акаунта: --tenant wipe (изтрий и започни отначало) | keep (запази го и започни нов) | continue (продължи без изтриване).');
        process.exit(2);
    }
    const pick = prefixes => files.filter(f => prefixes.some(p => f.startsWith(p)));
    const waiting = bugs.waitingVerification(ROOT);
    const specOf = b => files.find(f => f.startsWith(`${b.meta.spec}.spec`));
    // a bug filed by hand has no check of its own: it is checked by hand, never by a spec of the night (2026-12-05)
    const auto = waiting.filter(b => !bugs.byHand(b));
    const verify = [...new Set(auto.map(specOf).filter(Boolean))];
    const noSpec = waiting.filter(b => bugs.byHand(b) || !specOf(b));
    const day = [...new Set([...night.changedSpecs(ROOT, files), ...pick(also && also !== true ? String(also).split(',').map(x => x.trim()).filter(Boolean) : [])])];
    const base = pick(night.NIGHT_BASE.filter(b => b !== '002-' || mode !== 'continue'));
    // 110 always with 111 (night.NIGHT_WITH; the QA person, 2026-12-03)
    const pass1 = night.withCompanions([...new Set([...base, ...verify, ...day])], files);
    const pass2 = pass1.filter(f => !f.startsWith('002-'));
    const restPlan = night.nightPlan(E2E, files, QA_DIR);
    const restFiles = [...restPlan.regression, ...restPlan.shareFiles].filter(f => !pass1.includes(f));
    const minutes = list => list.reduce((m, f) => m + night.minutesOf(RUNS, f, 10, QA_DIR), 0);
    const untimed = list => list.filter(f => night.timeOf(RUNS, f, QA_DIR).source === 'none');
    const m1 = minutes(pass1), m2 = minutes(pass2), m3 = minutes(restFiles);
    const left = deadline ? (deadline.getTime() - Date.now()) / 60_000 : Infinity;
    const need = passes === 2 ? m1 + m2 : m1;
    const fits = need <= left;
    const names = list => list.map(numberOf).join(', ') || 'няма';
    console.log(`Нощта (редът от 2026-12-01)${deadline ? `, до ${night.hhmm(deadline)} (--until ${until})` : ', без краен час (--until none)'}:`);
    console.log(`  1) бъговете за проверка: ${waiting.length - noSpec.length} бъг(а) в ${verify.length} спек(а) — ${names(verify)}`);
    if (noSpec.length) console.log(`     проверяват се на ръка (записани на ръка или без спек): ${noSpec.map(b => `${b.meta.bug || b.file}${b.meta.waitsFor ? ` (чака ${b.meta.waitsFor})` : ''}`).join(', ')}`);
    console.log(`  2) новите и променените спекове от деня: ${names(day)}`);
    console.log(`     основата им: ${names(base)}`);
    if (passes === 2) console.log(`  проход 1: ${pass1.length} спек(а), ~${night.duration(m1)} · проход 2 (continue, само на версията на проход 1 — --pin-version): ${pass2.length} спек(а), ~${night.duration(m2)} — общо ~${night.duration(m1 + m2)}${deadline ? `; до ${night.hhmm(deadline)} остават ${night.duration(left)}` : ''}`);
    else console.log(`  ЕДНО минаване (--passes 1): ${pass1.length} спек(а), ~${night.duration(m1)}${deadline ? `; до ${night.hhmm(deadline)} остават ${night.duration(left)}` : ''}`);
    if (noRest) console.log(`  3) регресията: не се пуска (--no-rest)`);
    else console.log(`  3) с останалото време: регресията и дял ${restPlan.share} — ${night.SHARES[restPlan.share].what}, без пуснатото: ${restFiles.length} спек(а), ~${night.duration(m3)} — колкото стигне`);
    const noTime = [...new Set(untimed(noRest ? pass1 : [...pass1, ...restFiles]))];
    console.log(`  (времената — от последния пуск или проба на всеки спек; без никакво време, по 10 мин: ${noTime.length ? names(noTime) : 'няма'})`);
    console.log(`  акаунт: --tenant ${mode || '(не е казан)'}; толерирано: ${tolerate && tolerate !== true ? String(tolerate) : 'нищо'}`);
    if (!fits) {
        console.error(`\n✋ 1) и 2) не се побират ${passes === 2 ? 'два пъти' : 'веднъж'} до ${night.hhmm(deadline)}: трябват ~${night.duration(need)}, остават ${night.duration(left)}. ${planOnly ? '' : 'Нощта не започва — '}QA решава: друг краен час (--until HH:MM или --until none) или по-малко спекове (--skip …).`);
        process.exit(planOnly ? 0 : 2);
    }
    const archive = traces.requireArchive(ROOT, readEnv());
    console.log(`  trace-овете: ${archive.dir ? `след всеки спек → ${archive.dir}` : `✋ ${archive.reason} — без флашката нощта не започва`}`);
    if (planOnly) return;
    if (!archive.dir) {
        console.error(`Нощта не започва: ${archive.reason}. Включи флашката (QA_ARCHIVE_DIR) и пусни отново.`);
        process.exit(2);
    }
    for (const file of [PID_FILE, NIGHT_PID_FILE]) {
        if (!fs.existsSync(file)) continue;
        const pid = Number(fs.readFileSync(file, 'utf8'));
        try { process.kill(pid, 0); console.error(`Вече върви пуск (pid ${pid}). Спри го първо: npm run qa:stop`); process.exit(3); } catch { fs.rmSync(file); }
    }
    fs.mkdirSync(QA_DIR, {recursive: true});
    fs.writeFileSync(NIGHT_PID_FILE, String(process.pid));
    if (process.platform === 'darwin') {
        try { spawn('caffeinate', ['-i', '-w', String(process.pid)], {stdio: 'ignore', detached: true}).unref(); } catch { /* no caffeinate */ }
    }
    let child = null;
    let stopped = false;
    const onSignal = () => { stopped = true; if (child) { try { process.kill(child.pid, 'SIGTERM'); } catch { /* gone */ } } };
    process.on('SIGTERM', onSignal);
    process.on('SIGINT', onSignal);
    const common = ['--until', until, ...(brakes ? ['--brakes'] : []), ...(headless ? ['--headless'] : []), ...(tolerate ? ['--tolerate', String(tolerate)] : []), ...(skipList.length ? ['--skip', skipList.join(',')] : [])];
    const tail = rest.length ? ['--', ...rest] : [];
    const part = (label, more) => new Promise(resolve => {
        console.log(`\n══════ ${label} ══════`);
        child = spawn(process.execPath, [path.join(ROOT, 'tools', 'qa.mjs'), 'run', ...more, ...common, ...tail], {cwd: ROOT, stdio: 'inherit', env: process.env});
        child.on('exit', (code, signal) => { child = null; resolve(signal ? -1 : code); });
    });
    const done = [];
    const ended = code => code === 0 || code === 1; // 1: the run ended with issues
    // a version released between the passes stops the night (the QA person, 2026-12-21): the second pass must see the version
    // of the first
    const versionNow = async () => (await withRetries('версията на приложението', askVersionOnce, r => r.version !== 'unknown')).version;
    const v1 = await versionNow();
    let code = await part(`Нощта — проход 1 от ${passes}: ${pass1.length} спек(а)`, ['--only', pass1.map(specName).join(','), '--tenant', mode]);
    done.push(`проход 1: ${ended(code) ? 'завърши' : code === 4 ? 'СТОП — спирачка' : `спря (код ${code})`}`);
    const v2 = passes === 2 && !stopped && ended(code) ? await versionNow() : v1;
    if (v2 !== v1) {
        console.log(`\n✋ Версията се смени между проходите (${v1} → ${v2}) — нощта спира, проход 2 не започва.`);
        done.push(`проход 2: не е пуснат — версията се смени (${v1} → ${v2})`);
        code = 5;
    } else if (passes === 1) done.push('проход 2: не е поискан (--passes 1)');
    else if (!stopped && ended(code)) {
        // pass 2 belongs to the version of pass 1 (the QA person, 2026-12-31): a release during it stops it (exit 5) — what
        // ran before the release counts, the rest is named „непуснати“; an unknown v1 (the network) pins nothing
        const pin = v1 && v1 !== 'unknown' ? ['--pin-version', v1] : [];
        code = await part(`Нощта — проход 2 от 2: ${pass2.length} спек(а)${pin.length ? `, само на ${v1}` : ''}`, ['--only', pass2.map(specName).join(','), '--tenant', 'continue', ...pin]);
        const vNow = code === 5 ? await versionNow() : null;
        done.push(`проход 2: ${ended(code) ? 'завърши' : code === 4 ? 'СТОП — спирачка' : code === 5 ? `спря — версията се смени (${v1} → ${vNow})` : `спря (код ${code})`}`);
    } else done.push('проход 2: не е пуснат');
    if (noRest) done.push('3): не е поискано (--no-rest)');
    else if (!stopped && ended(code) && restFiles.length) {
        code = await part(`Нощта — 3) с останалото време: ${restFiles.length} спек(а)`, ['--night-rest', pass1.map(specName).join(','), '--tenant', 'continue']);
        done.push(`3): ${ended(code) ? 'завърши' : `спря (код ${code}) — крайният час или спиране`}`);
    } else if (!restFiles.length) {
        night.advanceRotation(QA_DIR, restPlan.share, []);
        done.push('3): нищо не остана — дялът е минат в двата прохода');
    } else done.push('3): не е пуснато');
    try { fs.rmSync(NIGHT_PID_FILE); } catch { /* gone */ }
    console.log(`\n${stopped ? 'Нощта беше спряна. ' : ''}Нощта: ${done.join(' · ')}.`);
    process.exit(0);
};

const run = async () => {
    const headless = !!flag('--headless') || process.env.QA_HEADED === '0';
    flag('--headed'); // accepted for compatibility: it is the default
    const headed = !headless;
    const only = flag('--only');
    const from = flag('--from');
    const to = flag('--to');
    const skip = flag('--skip');
    const brakesFlag = flag('--brakes');
    const tolerate = flag('--tolerate');
    // --pin-version <v>: the run belongs to version v (the QA person, 2026-12-31; the header above)
    const pinFlag = flag('--pin-version');
    if (pinFlag === true) { console.error('--pin-version иска версия, напр. --pin-version 1.0.131'); process.exit(2); }
    const pinned = pinFlag !== undefined ? String(pinFlag) : null;
    const rest = args.includes('--') ? args.slice(args.indexOf('--') + 1) : [];
    let files = specFiles();
    // --only takes one spec or a list (--only 003,006,010): the list is ONE run, so a spec added to verify a bug is
    // never run twice (the QA person, 2026-11-12)
    const onlyList = only ? String(only).split(',').map(s => s.trim()).filter(Boolean) : [];
    if (onlyList.length) files = files.filter(f => onlyList.some(o => f.startsWith(o)));
    if (from) files = files.filter(f => Number(numberOf(f)) >= Number(from));
    if (to) files = files.filter(f => Number(numberOf(f)) <= Number(to));
    // --skip takes one spec or a list (--skip 010,100): they never run in this run — not chosen, not added to verify a
    // bug either (the QA person, 2026-11-16: the verifications of 010 and 100 made every run an hour longer)
    const skipList = skip ? String(skip).split(',').map(s => s.trim()).filter(Boolean) : [];
    const skipped = (f) => skipList.some(s => f.startsWith(s));
    if (skipList.length) files = files.filter(f => !skipped(f));
    // ── the level, the night and the hour the run ends by (CLAUDE.md → Day and night) ──────────────────────────────
    const level = flag('--level');
    if (level) {
        if (!night.LEVELS[level]) { console.error(`Непознато ниво "${level}" — smoke | regression | full`); process.exit(2); }
        files = files.filter(f => night.LEVELS[level].includes(night.levelOf(E2E, f)));
    }
    // --night is the night's own process: it starts the night's runs one after another (nightRun, 2026-12-01)
    if (flag('--night')) return nightRun({files, skipList, headless, tolerate, rest, brakes: !!brakesFlag});
    // --night-rest <specs that already ran>: part 3) of the night — the regression and the night's share, without them
    const nightRest = flag('--night-rest');
    const isNight = nightRest !== undefined;
    let plan = null;
    if (isNight) {
        const done = nightRest === true ? [] : String(nightRest).split(',').map(x => x.trim()).filter(Boolean);
        plan = night.nightPlan(E2E, files, QA_DIR);
        files = [...plan.regression, ...plan.shareFiles].filter(f => !done.some(d => f.startsWith(d)));
        console.log(`Нощта, 3) с останалото време: регресията и дял ${plan.share} — ${night.SHARES[plan.share].what}, без пуснатото в двата прохода (${files.length} спек(а))`);
    }
    const untilFlag = flag('--until');
    const until = untilFlag !== undefined && untilFlag !== true ? String(untilFlag) : (isNight ? night.NIGHT_DEFAULT_UNTIL : null);
    const deadline = night.deadlineOf(until);
    const soft = night.softOf(deadline);
    if (deadline && new Date() >= soft) {
        console.error(`Не стартирам: до ${night.hhmm(deadline)} (--until ${until}) остават по-малко от ${night.SOFT_MINUTES} минути. Друг час: --until HH:MM, или --until none — само след решение на QA.`);
        process.exit(2);
    }
    if (!files.length) {
        console.error('Няма спек, който да отговаря на избора.');
        process.exit(2);
    }
    if (fs.existsSync(PID_FILE)) {
        const pid = Number(fs.readFileSync(PID_FILE, 'utf8'));
        try { process.kill(pid, 0); console.error(`Вече върви пуск (pid ${pid}). Спри го първо: npm run qa:stop`); process.exit(3); } catch { fs.rmSync(PID_FILE); }
    }
    fs.mkdirSync(QA_DIR, {recursive: true});
    const envFile = readEnv();
    // ── the archive disk must be there: every spec's traces go to it right after the spec (the QA person, 2026-12-03) ──
    const archive = traces.requireArchive(ROOT, envFile);
    if (!archive.dir) {
        console.error(`Пускът не започва: ${archive.reason}. Trace-овете на всеки спек отиват на диска за архива веднага след спека (QA_ARCHIVE_DIR) — включи флашката и пусни отново.`);
        process.exit(2);
    }
    // ── what earlier runs left on the Mac goes to the archive too; then at least 5 GB free on the Mac (2026-11-23) ──
    const archived = traces.archiveOldTraces(ROOT, RUNS, envFile);
    if (archived.moved) console.log(`Архив: ${archived.moved} trace-а (${(archived.bytes / 1024 ** 3).toFixed(1)} GB) от старите пускове → ${archived.dir}`);
    if (archived.warning) console.log(archived.warning);
    const space = traces.checkFreeSpace(ROOT);
    if (!space.ok) {
        console.error(`Свободно място на Мака: ${space.free} GB — под ${traces.MIN_FREE_GB} GB. Пускът не започва. Включи диска за архива (QA_ARCHIVE_DIR) или освободи място и пусни отново.`);
        process.exit(2);
    }
    // ── the account: wipe it, keep it and start a new one, or continue on it ──────────────────────────────────────
    const accountFlag = flag('--account');
    if (accountFlag) tenants.activate(ROOT, Number(accountFlag));
    let account = tenants.ensureActive(ROOT, envFile);
    let mode = flag('--tenant');
    const renumbered = bugs.ensureNumbers(ROOT);
    if (renumbered.length) console.log(`Номерирани бъгове (файлове отпреди номерацията): ${renumbered.map(b => `${b.bug} ${b.file}`).join(', ')}`);
    const waiting = bugs.waitingVerification(ROOT);
    if (!mode) {
        if (!account.id && !account.reached) mode = 'wipe'; // a brand-new account: nothing to keep
        else if (process.stdin.isTTY) {
            console.log(`Активен акаунт: ${tenants.describe(account)}${waiting.length ? `\n${waiting.length} бъг(а) чакат проверка (bugs/for-verification/)` : ''}`);
            const rl = readline.createInterface({input: process.stdin, output: process.stdout});
            const answer = (await rl.question('Какво да направя с него? [w] изтрий данните и започни веригата отначало · [k] запази го за проверки и започни нов акаунт · [c] продължи в него без изтриване (002 отпада): ')).trim().toLowerCase();
            rl.close();
            mode = answer.startsWith('k') ? 'keep' : answer.startsWith('c') ? 'continue' : 'wipe';
        } else {
            console.error(`Активен акаунт: ${tenants.describe(account)}. Кажи какво да стане с него: --tenant wipe (изтрий и започни отначало) | keep (запази го и започни нов) | continue (продължи без изтриване).`);
            process.exit(2);
        }
    }
    if (!['wipe', 'keep', 'continue'].includes(mode)) { console.error(`Непознат режим "${mode}" — wipe | keep | continue`); process.exit(2); }
    if (mode === 'keep') {
        account = tenants.keepAndStartNew(ROOT, envFile);
        console.log(`Предишният акаунт е запазен; новият е „${account.name}“ (администратор ${account.adminEmail}).`);
        mode = 'wipe'; // a new account starts the chain the ordinary way (002 creates it)
    }
    if (mode === 'continue') {
        if (onlyList.some(o => o.startsWith('002'))) { console.error('002 изтрива акаунта — в режим continue не се пуска. Избери wipe.'); process.exit(2); }
        const before = files.length;
        files = files.filter(f => !f.startsWith('002-'));
        if (files.length < before) console.log('Режим continue: 002 (почистването) отпада; акаунтът продължава с данните си.');
    } else if (mode === 'wipe') {
        tenants.resetProgress(ROOT, account.number);
    }
    // ── the bugs waiting for verification come first, on the account that holds their data ──────────────────────
    const verifyFirst = [];
    // a run that tolerates a bug verifies the others too (variant „б“, countsFor): the specs to verify are added as in
    // any run (the QA person, 2026-11-27 — the rule of 2026-11-26 that added none under --tolerate is gone)
    // --only runs ONLY what was asked (the QA person, 2026-12-03 — a trial of 001 on a new version became 18 specs): the
    // waiting bugs' specs are named, never added
    const onlyAsked = onlyList.length > 0;
    const notAdded = [];
    for (const bug of waiting) {
        if (bugs.byHand(bug)) continue; // checked by hand — its spec is not run for it (2026-12-05)
        const specFile = specFiles().find(f => f.startsWith(bug.meta.spec + '.spec'));
        if (!specFile) continue;
        if (onlyAsked) { if (!files.includes(specFile) && !notAdded.includes(specFile)) notAdded.push(specFile); continue; }
        if (skipped(specFile)) {
            console.log(`⚠ бъгът ${bug.meta.bug || ''} ${bug.file} чака проверка в ${bug.meta.spec}, но ${numberOf(specFile)} е в --skip — не се пуска; бъгът остава за проверка.`);
            continue;
        }
        const n = Number(numberOf(specFile));
        // 002 wipes the account: in continue mode it never runs, not even to verify a fix of its own (the QA person,
        // 2026-11-12 — a QA-14 waiting in 002 put it before every spec and each run wiped the chain's records)
        if (mode === 'continue' && specFile.startsWith('002-')) {
            console.log(`⚠ бъгът ${bug.meta.bug || ''} ${bug.file} чака проверка в 002, а 002 изтрива акаунта — в режим continue не се пуска; проверката ще стане при пуск с --tenant wipe.`);
            continue;
        }
        const hasData = mode === 'continue' && account.reached && Number(account.reached) >= n;
        // a spec already in the run (chosen, or added for another bug) is never added a second time
        if (hasData && !verifyFirst.includes(specFile) && !files.includes(specFile)) verifyFirst.push(specFile);
        else if (!hasData && !files.includes(specFile)) console.log(`⚠ бъгът ${bug.meta.bug || ''} ${bug.file} чака проверка в ${bug.meta.spec}, но акаунтът няма данните дотам (стигнал е до ${account.reached || 'нищо'}) — проверката ще стане, когато веригата мине през ${bug.meta.spec}.`);
    }
    if (notAdded.length) console.log(`--only: спековете на бъговете, които чакат проверка, НЕ се добавят (${notAdded.map(numberOf).join(', ')}) — пуска се само поисканото.`);
    if (verifyFirst.length) {
        console.log(`С приоритет — проверка на поправени бъгове: ${verifyFirst.map(specName).join(', ')}`);
        files = [...verifyFirst, ...files];
    }
    // 110 always before 111, in every run but --only (night.NIGHT_WITH; the QA person, 2026-12-04)
    {
        const placed = night.placeCompanions(files, specFiles());
        const blocked = placed.added.filter(f => skipped(f));
        if (onlyAsked) {
            if (placed.added.length) console.log(`⚠ --only: ${placed.added.map(numberOf).join(', ')} не е в списъка, а спек в него го иска преди себе си (111 чете таговете на 110) — пуска се само поисканото; провалите от това са на теста, не на приложението.`);
        } else if (blocked.length) {
            console.log(`⚠ ${blocked.map(numberOf).join(', ')} е в --skip, а 111 го иска преди себе си — 111 се пуска без него; провалите от това са на теста.`);
        } else if (placed.added.length) {
            console.log(`Заедно: ${placed.added.map(specName).join(', ')} — преди спека, който чете данните му (111 с 110).`);
            files = placed.list;
        }
    }
    const started = new Date();
    const runId = process.env.QA_RUN_ID || runStamp(started);
    const runDir = path.join(RUNS, runId);
    // the version of the application decides where the issues go and what counts as known
    const info = await fetchVersion();
    const askVersion = versionProbe();
    // ── a full copy of the account's settings (Account, Reporting, Formulas) — READ ONLY; compared at the end (2026-12-03) ──
    const apiBase = apiUrlOf(envFile);
    const settingsWho = {email: account.adminEmail || envFile.QA_ADMIN_EMAIL, password: envFile.QA_ADMIN_PASSWORD};
    const settingsTenant = tenants.active(ROOT)?.id || readJson(path.join(QA_DIR, 'state.json'), {})?.tenantId || null;
    let settingsBefore = null, settingsError = null;
    if (!settingsTenant) settingsError = 'акаунтът още няма id (нов акаунт) — копие в началото не е направено';
    else {
        try {
            settingsBefore = await withRetries('настройките на акаунта (копие в началото)', () => settingsGuard.readSettings({base: apiBase, who: settingsWho, tenantId: settingsTenant}));
            settingsGuard.keepBefore(QA_DIR, settingsBefore);
            console.log(`Настройките на акаунта (Account, Reporting, Formulas: ${settingsBefore.formulas.length}) — копие в .qa/settings-before.json; сравняват се в края.`);
        } catch (e) {
            settingsError = `копието в началото не можа да се прочете и след 3 опита (${e?.message || e}) — сравнението пропуснато`;
            console.log(`⚠ Настройките на акаунта: ${settingsError} — в края няма да бъдат сравнени.`);
        }
    }
    const specVersions = []; // {name, before, after} — every spec's version (2026-11-30)
    const versions = knownVersions();
    const previousVersion = versions.filter(v => v.version !== info.version).pop()?.version || null;
    const versionDir = path.join(ISSUES, info.version);
    const issuesDir = path.join(versionDir, issuesStamp(started));
    const previousDir = previousIssuesFolder(versionDir, issuesDir);
    const known = knownIssues(versionDir, issuesDir);
    const tolerated = tolerate ? String(tolerate).split(',').map(s => s.trim()).filter(Boolean) : [];
    const env = {...process.env, QA_TOLERATE: tolerated.join(','), QA_RUN_ID: runId, QA_HEADED: headed ? '1' : '0', QA_APP_VERSION: info.version, QA_TENANT_NUMBER: String(account.number), QA_RUN_MODE: mode, FORCE_COLOR: '0'};
    const cli = path.join(ROOT, 'node_modules', '.bin', 'playwright');
    fs.writeFileSync(PID_FILE, String(process.pid));
    // the Mac stays awake for exactly this run (a run with an hour, or the night)
    if ((deadline || isNight) && process.platform === 'darwin') {
        try { spawn('caffeinate', ['-i', '-w', String(process.pid)], {stdio: 'ignore', detached: true}).unref(); } catch { /* no caffeinate */ }
    }
    if (deadline) console.log(`Краен час: ${night.hhmm(deadline)} (--until ${until}); нов спек не започва след ${night.hhmm(soft)}.`);
    console.log(`Пуск ${runId}: ${files.length} спек(а), ${headed ? 'видим браузър' : 'без прозорец'}, акаунт „${account.name}“ (${mode}) — pid ${process.pid}`);
    if (tolerated.length) console.log(`⚠ пуск с толериран ${tolerated.join(', ')}: известните им симптоми се броят, не падат; бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове — самите ${tolerated.join(', ')} не се потвърждават, докато се толерират.`);
    if (info.error) console.log(`⚠ версията на приложението не можа да се прочете (${info.error}) — казусите отиват в reports/issues/unknown/`);
    else if (!previousVersion && !previousDir) console.log(`Версия на приложението: ${info.version} — първи пуск на тестовете за нея.`);
    else if (previousDir) console.log(`Версия на приложението: ${info.version} — същата като предишния пуск (${path.basename(previousDir)}): казусите, видени в който и да е от предишните пускове на версията, ще бъдат отбелязани като известни.`);
    else console.log(`Версия на приложението: ${info.version} — НОВА спрямо предишния пуск (${previousVersion}).`);
    if (writeReleaseNotes(versionDir, info, previousVersion))
        console.log(`   новостите на версията са записани в reports/issues/${info.version}/release-notes.md — прегледай ги: те казват на кои тестове да се обърне внимание.`);

    let current = null;
    let stopped = false;
    const onSignal = () => {
        stopped = true;
        if (current) { try { process.kill(-current.pid, 'SIGTERM'); } catch { /* gone */ } }
    };
    process.on('SIGTERM', onSignal);
    process.on('SIGINT', onSignal);
    const finished = [];
    let notRun = [];
    let interrupted = null;
    let timeUp = false;
    let currentName = null;
    const hardStop = deadline ? setTimeout(() => {
        timeUp = true;
        interrupted = currentName;
        console.log(`\n⏰ ${night.hhmm(deadline)} — крайният час: спирам ${currentName || 'пуска'}.`);
        if (current) { try { process.kill(-current.pid, 'SIGTERM'); } catch { /* gone */ } }
    }, Math.max(0, deadline.getTime() - Date.now())) : null;

    const totals = {specs: 0, passed: 0, issues: 0, fresh: 0, warnings: 0};
    const index = [];
    const allIssues = [];
    const toleratedIndex = [];
    const passedTolerated = []; // bugs whose check passed with only other bugs' tolerated records (2026-11-24)
    // the brakes (the QA person, 2026-12-21): a read-only check of the account after EVERY spec (tools/brakes.mjs) — an e-mail
    // outside .test, a channel command, sync activity, an automated message carried out, an automation on our record, a refusal
    // of the message guard, a change of a kind of real demo data — a brake is a STOP of the run (and of the night)
    const useBrakes = !!brakesFlag;
    let braked = null;
    const brakes = (what) => new Promise(resolve => {
        const child = spawn(process.execPath, [path.join(ROOT, 'tools', 'brakes.mjs'), what], {cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe']});
        let out = '';
        child.stdout.on('data', c => { out += c; });
        child.stderr.on('data', c => { out += c; });
        child.on('close', code => { for (const l of secrets.maskSecrets(out).split('\n').filter(Boolean)) console.log(`   ${l}`); resolve(code); });
    });
    if (useBrakes && await brakes('reset') !== 0) { console.log('✋ СТОП — спирачките не можаха да запишат началната снимка; пускът не започва.'); process.exit(4); }
    const asked = v => v && v !== 'unknown';
    // --pin-version: why the run stopped when the version left the pinned one (exit 5 at the end)
    let pinStop = null;
    if (pinned) console.log(`Пускът е само на ${pinned} (--pin-version): спира, ако версията се смени преди спек или по време на спек.`);
    for (const [fileIndex, file] of files.entries()) {
        if (stopped) break;
        if (braked) {
            notRun = files.slice(fileIndex).map(specName);
            console.log(`\n✋ СТОП на пуска — спирачка след ${braked}; непуснати: ${notRun.join(', ')}`);
            break;
        }
        if (timeUp || (soft && new Date() >= soft)) {
            notRun = files.slice(fileIndex).map(specName);
            console.log(`\n⏰ след ${night.hhmm(soft)} не започва нов спек; непуснати: ${notRun.join(', ')}`);
            break;
        }
        const name = specName(file);
        // the version BEFORE the spec is announced (the QA person, 2026-12-31): a pinned run does not start a spec on another one
        const vBefore = await askVersion();
        if (pinned && asked(vBefore) && vBefore !== pinned) {
            notRun = files.slice(fileIndex).map(specName);
            pinStop = `✋ Версията се смени (${pinned} → ${vBefore}) преди ${name} — пускът спира; непуснати: ${notRun.join(', ')}`;
            console.log(`\n${pinStop}`);
            break;
        }
        currentName = name;
        const description = descriptionOf(file) || '(без описание)';
        console.log(`\n▶ пускам тест ${name} — ${description}`);
        const specStart = Date.now();
        await new Promise(resolve => {
            // the terminal and the night's log never show a secret (the QA person, 2026-12-17): Playwright's output, line by line,
            // through maskSecrets
            current = spawn(cli, ['test', `tests/e2e/${file}`, ...rest], {cwd: ROOT, env, stdio: ['inherit', 'pipe', 'pipe'], detached: true});
            for (const [from, to] of [[current.stdout, process.stdout], [current.stderr, process.stderr]]) {
                let partial = '';
                from.setEncoding('utf8');
                from.on('data', chunk => { const lines = (partial + chunk).split('\n'); partial = lines.pop(); for (const l of lines) to.write(secrets.maskSecrets(l) + '\n'); });
                from.on('end', () => { if (partial) to.write(secrets.maskSecrets(partial)); });
            }
            current.on('close', () => resolve());
        });
        current = null;
        currentName = null;
        if (useBrakes && !stopped && await brakes('check') !== 0) braked = name;
        // the spec's real time, for the next estimates (night.timeOf; the QA person, 2026-12-03) — a stopped spec is not one
        if (!stopped && !(timeUp && interrupted === name)) night.recordTime(QA_DIR, file, (Date.now() - specStart) / 60_000, 'run');
        const vAfter = await askVersion();
        specVersions.push({name, before: vBefore, after: vAfter});
        const specVersion = vBefore === vAfter ? vAfter : `${vBefore} → ${vAfter}`;
        const ownVersion = asked(vAfter) ? vAfter : info.version;
        if ((asked(vBefore) && vBefore !== info.version) || (asked(vAfter) && vAfter !== info.version) || (asked(vBefore) && asked(vAfter) && vBefore !== vAfter))
            console.log(`   ⚠ версия на спека: ${specVersion} (пускът започна на ${info.version})${vBefore !== vAfter ? ' — версията се смени по време на спека: той не потвърждава нищо' : ''}`);
        // a check of a waiting bug counts only when this spec saw ONE known version before and after itself (2026-11-30)
        const oneVersion = asked(vBefore) && asked(vAfter) && vBefore === vAfter;
        const notOneVersion = asked(vBefore) && asked(vAfter) ? `версията се смени по време на спека (${vBefore} → ${vAfter})` : `версията на спека не е известна (${vBefore} → ${vAfter})`;
        if (!(timeUp && interrupted === name)) finished.push(name);
        const verdict = verdictOf(runDir, file);
        totals.specs++;
        const specNo = numberOf(file);
        tenants.recordProgress(ROOT, account.number, {specNumber: specNo, passed: verdict.tests.length > 0 && !verdict.failed.length, runId, version: ownVersion, id: tenants.active(ROOT)?.id || readJson(path.join(QA_DIR, 'state.json'), {})?.tenantId || null});
        // the verdict on the bugs waiting for verification in this spec (the bug files themselves come after the run's md)
        const runFolder = `reports/issues/${info.version}/${issuesStamp(started)}`;
        // a bug file keeps its title and signature with ' for " (bugs.mjs → fm): compared the same way, or a check whose
        // title holds a quote (QA-393 'Page not found', QA-390 'UTC') is never found and never moved
        const asStored = s => String(s ?? '').replace(/"/g, "'");
        const failedSignatures = new Set(verdict.failed.map(t => asStored(signatureOf(file, t))));
        if (verdict.tests.length) {
            for (const bug of bugs.waitingVerification(ROOT).filter(b => b.meta.spec === name)) {
                if (bugs.byHand(bug)) {
                    // filed by hand: no check of the spec bears its name — not „липсва в пуска“, a check by hand (2026-12-05)
                    console.log(`   … ${bug.meta.bug || ''}: ${bug.meta.waitsFor ? `чака ${bug.meta.waitsFor}` : 'проверява се на ръка'} (записан на ръка, без своя проверка); остава в bugs/for-verification/`);
                    continue;
                }
                const stamp = issuesStamp(new Date());
                // the bug's own check decides: it must have RUN and passed; skipped, missing or failed for another reason proves nothing
                const check = verdict.tests.find(t => asStored(t.title.split(' › ').slice(-1)[0]) === asStored(bug.meta.test));
                if (!oneVersion && check) {
                    bugs.note(bug, `${stamp} — проверката ${check.status === check.expectedStatus ? 'минава' : 'пада'} в пуска ${runId}, но ${notOneVersion} — спекът не потвърждава нищо, не се брои`);
                    console.log(`   … ${bug.meta.bug || ''}: не е проверен — ${notOneVersion}; остава в bugs/for-verification/`);
                } else if (check && check.status !== check.expectedStatus && networkFailure(check)) {
                    // the QA person, 2026-12-02: a check that failed on a timeout or a network error (not on a wrong value) is
                    // „мрежа, не се брои“ — it neither confirms nor refutes the bug and NEVER moves it to needs-new-fix
                    bugs.note(bug, `${stamp} — проверката пада в пуска ${runId} с мрежова грешка или изтичане на времето — мрежа, не се брои (${networkFailure(check)})`);
                    console.log(`   … ${bug.meta.bug || ''}: не е проверен — мрежа, не се брои (${networkFailure(check)}); остава в bugs/for-verification/`);
                } else if ((failedSignatures.has(asStored(bug.meta.signature)) || (check && check.status !== check.expectedStatus && check.status !== 'skipped' && ownVerdict(check, bug) === 'failed'))
                    && fixes.fixNotIn(bug.text, info.releases, vAfter).length) {
                    // the QA person, 2026-12-23: the bug says „поправен (client X)“ and this version carries an older client (the
                    // changelog names what each release brings, tools/lib/fixes.mjs) — the fix is not deployed yet: the failure
                    // neither confirms nor refutes it, the bug is NOT moved to needs-new-fix
                    const why = fixes.fixNotIn(bug.text, info.releases, vAfter).join(', ');
                    bugs.note(bug, `${stamp} — проверката пада в пуска ${runId} (версия ${vAfter}), но поправката не е в ${vAfter}: ${why} — не се брои`);
                    console.log(`   … ${bug.meta.bug || ''}: не е проверен — не се брои, поправката не е в ${vAfter} (${why}); остава в bugs/for-verification/`);
                } else if (failedSignatures.has(asStored(bug.meta.signature))) {
                    bugs.move(ROOT, bug, 'needs-new-fix', `${stamp} — проверката в пуска ${runId} (версия ${vAfter}) пада отново → за нов фикс`);
                    console.log(`   ✖ ${bug.meta.bug || ''}: поправката НЕ е потвърдена → bugs/needs-new-fix/${bug.file}`);
                } else if (tolerated.length && check && (tolerated.includes(bug.meta.bug) || (toleratedCount(check) && !countsFor(check, bug.meta.bug, tolerated)))) {
                    console.log(`   … ${bug.meta.bug || ''}: не е проверен — ${tolerated.includes(bug.meta.bug) ? 'самият бъг е толериран в този пуск' : `в проверката има толерирани записи на самия бъг или на непознат: ${toleratedSummary(check)}`}; остава в bugs/for-verification/`);
                } else if (check && check.status !== check.expectedStatus && check.status !== 'skipped' && ownVerdict(check, bug) === 'failed') {
                    // point A: its own step was reached and failed again (first or soft error) — the test's other failures do not matter
                    bugs.move(ROOT, bug, 'needs-new-fix', `${stamp} — своята проверка („${ownCheckOf(bug)}“) е достигната в пуска ${runId} (версия ${vAfter}) и пада отново → за нов фикс`);
                    console.log(`   ✖ ${bug.meta.bug || ''}: своята проверка е достигната и пада → bugs/needs-new-fix/${bug.file}`);
                } else if (!check || check.status === 'skipped' || check.status !== check.expectedStatus && ownVerdict(check, bug) !== 'passed') {
                    // a SKIPPED check never counts — also one that skipped itself on purpose (status = expectedStatus = skipped:
                    // 402 at the month's end, „без сравнение“) — the QA person, 2026-12-29: a check that was not reached never verifies
                    console.log(`   … ${bug.meta.bug || ''}: не е проверен — проверката ${check ? (check.status === 'skipped' ? 'не се изпълни' : 'падна по друга причина') : 'липсва в пуска'}; остава в bugs/for-verification/`);
                } else {
                    // passed — the whole check, or (point A) its own step reached and clean while the test failed for another reason
                    const ownOnly = check.status !== check.expectedStatus ? ` — своята проверка („${ownCheckOf(bug)}“) е достигната и минава; тестът падна по друга причина` : '';
                    // verified only after TWO runs of one version (the QA person, 2026-11-17) — the version THIS spec saw
                    // (2026-11-30): the first pass is a line
                    const earlier = [...bugs.passesOn(bug, vAfter)].filter(r => r !== runId);
                    // a pass whose tolerated records all belong to other bugs counts, and says which (2026-11-24)
                    const with450 = check && toleratedCount(check) ? ` — мина с толерирани ${toleratedSummary(check)}` : '';
                    if (with450) passedTolerated.push(`${bug.meta.bug || bug.file} — ${name} „${bug.meta.test}“${with450}`);
                    if (earlier.length) {
                        bugs.move(ROOT, bug, 'verified', `${stamp} — проверено в пуска ${runId} (версия ${vAfter}): проверката минава — втори пуск на версията (преди: ${earlier.join(', ')})${with450}${ownOnly}`);
                        console.log(`   ✔ ${bug.meta.bug || ''}: поправката е потвърдена (втори пуск на ${vAfter})${with450}${ownOnly} → bugs/verified/${bug.file}`);
                    } else {
                        bugs.note(bug, `${stamp} — минава в пуска ${runId} (версия ${vAfter}) — първи път на тази версия; verified след втори пуск на ${vAfter}${with450}${ownOnly}`);
                        console.log(`   ◐ ${bug.meta.bug || ''}: проверката минава — първи път на ${vAfter}${with450}${ownOnly}; остава в bugs/for-verification/ до втори пуск`);
                    }
                }
            }
        }
        if (verdict.failed.length) {
            totals.issues += verdict.failed.length;
            for (const t of verdict.failed) {
                t.signature = signatureOf(file, t);
                t.knownSince = known.get(t.signature)?.since || null;
            }
            const fresh = verdict.failed.filter(t => !t.knownSince).length;
            totals.fresh += fresh;
            console.log(`✖ ${name}: ${verdict.failed.length} казус(а) за решаване (${fresh} нови, ${verdict.failed.length - fresh} известни)${verdict.warnings ? `, ${verdict.warnings} предупреждения в конзолата` : ''}:`);
            for (const t of verdict.failed) console.log(`   - ${t.knownSince ? `[известен от ${t.knownSince}] ` : '[нов] '}${t.title.split(' › ').slice(-1)[0]}`);
            // the failed requests of each failed check's trace, for the developer — without the secrets (2026-11-23)
            const passwords = ['QA_ADMIN_PASSWORD', 'QA_SUPERADMIN_PASSWORD', 'QA_USERS_PASSWORD'].map(k => envFile[k]).filter(Boolean);
            for (const t of verdict.failed) {
                const zip = (t.attachments || []).find(a => a.endsWith('_trace.zip') || a.endsWith('trace.zip'));
                if (!zip || !fs.existsSync(path.join(runDir, zip))) continue;
                const r = await traceNet.sectionOfZip(path.join(runDir, zip), {passwords});
                if (r.stopped) { console.error(`   ${r.stopped} (${zip})`); t.traceNet = `_Заявките от trace-а не са записани: ${r.stopped}._`; }
                else t.traceNet = r.text || '';
            }
            const written = writeIssues(issuesDir, runDir, runId, file, name, description, verdict, specVersion);
            // the bug files: new ones, or "seen again" — with the screenshots the run's md just copied next to it
            verdict.failed.forEach((t, i) => {
                const r = bugs.record(ROOT, {version: ownVersion, spec: name, description, test: t.title, signature: signatureOf(file, t), runId, runFolder, tenant: account.name,
                    body: bugBody(t, verdict.baseUrl, file), screenshots: (t.attachments || []).filter(a => a.endsWith('.png')).map(a => `${runFolder}/${name}-${i + 1}-${safeName(a.split('__').pop())}`).filter(f => fs.existsSync(path.join(ROOT, f)))});
                console.log(`   ${r.fresh ? '🆕 нов бъг' : `↻ видян отново (${r.state})`} ${r.bug || ''}: bugs/${r.state}/${r.file}`);
            });
            index.push({file, name, description, failed: verdict.failed.length, fresh, md: written});
            allIssues.push(...verdict.failed.map(t => ({signature: t.signature, spec: name, title: t.title, since: t.knownSince || path.basename(issuesDir)})));
            secrets.writeMasked(path.join(issuesDir, 'issues.json'), JSON.stringify(allIssues, null, 2));
            console.log(`   записани в reports/issues/${info.version}/${path.basename(issuesDir)}/${written}`);
        } else if (!verdict.tests.length) {
            console.log(`? ${name}: няма резултат (пускът беше прекъснат?)`);
        } else {
            totals.passed++;
            console.log(`✔ ${name}: завърши без грешка (${verdict.tests.length} проверки${verdict.warnings ? `, ${verdict.warnings} предупреждения в конзолата` : ''})`);
        }
        totals.warnings += verdict.warnings;
        // the spec's traces leave the Mac now — AFTER their failed requests were read above (the QA person, 2026-12-03)
        const movedTraces = traces.moveRunTraces(ROOT, RUNS, runId, envFile);
        if (movedTraces.moved) console.log(`   trace-ове → флашката: ${movedTraces.moved} (${(movedTraces.bytes / 1024 ** 2).toFixed(0)} MB) → ${movedTraces.dir}/${runId}/`);
        if (movedTraces.warning) console.log(`   ${movedTraces.warning}`);
        const tol = verdict.tests.map(t => ({title: t.title.split(' › ').slice(-1)[0], n: toleratedCount(t)})).filter(t => t.n);
        if (tol.length) {
            console.log(`   толерирано ${tolerated.join(', ')}: ${tol.reduce((s, t) => s + t.n, 0)} в ${tol.length} проверк(и)`);
            toleratedIndex.push(...tol.map(t => ({spec: name, ...t})));
        }
        // a pinned run: the version left the pinned one DURING this spec — its report is written above (it confirms nothing),
        // the run stops here (the QA person, 2026-12-31)
        if (pinned && asked(vAfter) && vAfter !== pinned && !stopped) {
            notRun = files.slice(fileIndex + 1).map(specName);
            pinStop = `✋ Версията се смени по време на ${name} (${pinned} → ${vAfter}) — спекът не потвърждава нищо; пускът спира; непуснати: ${notRun.join(', ') || '—'}`;
            console.log(`\n${pinStop}`);
            break;
        }
    }
    try { fs.rmSync(PID_FILE); } catch { /* gone */ }
    // the version asked again: a release deployed during the run is said in the console, the README and the report
    const endInfo = await fetchVersion({save: false});
    const versionChanged = versionChangeNote(info, endInfo);
    if (versionChanged) {
        console.log(`\n${versionChanged}`);
        markReportVersionChange(runDir, versionChanged, endInfo);
    }
    // the versions the run saw — two or more: the README lists every spec's version (2026-11-30)
    const seen = versionsOf(info, specVersions, endInfo);
    const mixed = seen.length > 1;
    if (index.length || toleratedIndex.length || versionChanged) writeIssuesIndex(issuesDir, runId, started, files, index, stopped, info, previousDir, tolerated, toleratedIndex, versionChanged);
    if (mixed) {
        fs.mkdirSync(issuesDir, {recursive: true});
        fs.appendFileSync(path.join(issuesDir, 'README.md'), ['', `## Версия на всеки спек (пускът мина през ${seen.join(' → ')}; спек, по време на който версията се е сменила (⚠), не потвърждава нищо)`, '', '| Спек | Преди | След |', '|---|---|---|',
            ...specVersions.map(v => `| ${v.name} | ${v.before} | ${v.after}${v.before !== v.after ? ' ⚠' : ''} |`), ''].join('\n'));
    }
    if (passedTolerated.length) {
        fs.mkdirSync(issuesDir, {recursive: true});
        fs.appendFileSync(path.join(issuesDir, 'README.md'), ['', '## Проверки на бъгове, които минаха с толерирани записи на други бъгове', '', 'Подписът на бъга го няма, а всички толерирани записи в проверката са на други бъгове (QA-227 — само логата на каналите; QA-450 — точният текст и придружаващите го до 5 s); броят се като пуск.', '', ...passedTolerated.map(l => `- ${l}`), ''].join('\n'));
    }
    // the account's settings against the copy of the start: a difference is a STOP in the report (2026-12-03)
    {
        let section;
        if (!settingsBefore) section = settingsGuard.settingsSection({error: settingsError});
        else {
            try {
                const after = await withRetries('настройките на акаунта (четене в края)', () => settingsGuard.readSettings({base: apiBase, who: settingsWho, tenantId: settingsBefore.tenantId}));
                const diffs = settingsGuard.compareSettings(settingsBefore, after);
                section = settingsGuard.settingsSection({diffs, before: settingsBefore, after});
                if (diffs.length) {
                    totals.issues++;
                    console.log(`\n✋ СТОП — настройките на акаунта не са като в началото на пуска (${diffs.length} поле/полета): ${diffs.map(d => `${d.field}: ${d.was} → ${d.now}`).join('; ')}. Нищо не е върнато — QA решава.`);
                } else console.log('\nНастройките на акаунта (Account, Reporting, Formulas) са както в началото на пуска.');
            } catch (e) {
                section = settingsGuard.settingsSection({error: `четенето в края не мина и след 3 опита (${e?.message || e}) — сравнението пропуснато`});
                console.log(`\n⚠ Настройките на акаунта не можаха да се прочетат в края: ${e?.message || e} — провери ги на ръка.`);
            }
        }
        fs.mkdirSync(runDir, {recursive: true});
        fs.appendFileSync(path.join(runDir, 'README.md'), section);
        if (fs.existsSync(issuesDir) || /СТОП/.test(section)) { fs.mkdirSync(issuesDir, {recursive: true}); fs.appendFileSync(path.join(issuesDir, 'README.md'), section); }
    }
    // the morning's list: the bugs waiting for verification that only a person can check — filed by hand (no check of their
    // own) or without a spec (QA-534…538) (the QA person, 2026-12-05)
    {
        const byHand = bugs.waitingVerification(ROOT).filter(b => bugs.byHand(b) || !specFiles().some(f => f.startsWith(`${b.meta.spec}.spec`)));
        if (byHand.length) {
            const section = ['', `## Проверка на ръка — сутрешният списък (${byHand.length})`, '',
                'Чакат проверка, но нито един спек не ги проверява: записани на ръка (без своя проверка) или без спек. Проверяват се на ръка; остават в `bugs/for-verification/`.', '',
                ...byHand.map(b => `- ${b.meta.bug || b.file} · ${b.meta.spec || '—'} — ${String(b.meta.test || '').slice(0, 160)}${b.meta.waitsFor ? ` — **чака ${b.meta.waitsFor}**` : ''}`), ''].join('\n');
            fs.mkdirSync(runDir, {recursive: true});
            fs.appendFileSync(path.join(runDir, 'README.md'), section);
            if (fs.existsSync(issuesDir)) fs.appendFileSync(path.join(issuesDir, 'README.md'), section);
            console.log(`\nПроверка на ръка (сутрешният списък): ${byHand.map(b => `${b.meta.bug || b.file}${b.meta.waitsFor ? ` (чака ${b.meta.waitsFor})` : ''}`).join(', ')}`);
        }
    }
    if (hardStop) clearTimeout(hardStop);
    if (deadline || isNight) {
        const section = night.reachedSection({until, deadline, finished, interrupted, notRun, endedAt: new Date(), share: plan?.share});
        fs.mkdirSync(runDir, {recursive: true});
        fs.appendFileSync(path.join(runDir, 'README.md'), section);
        if (fs.existsSync(issuesDir)) fs.appendFileSync(path.join(issuesDir, 'README.md'), section);
        console.log(section);
        if (plan) {
            const left = plan.shareFiles.map(specName).filter(n => notRun.includes(n) || n === interrupted);
            const next = night.advanceRotation(QA_DIR, plan.share, plan.shareFiles.filter(f => left.includes(specName(f))));
            console.log(left.length ? `Дял ${plan.share} не е довършен (${left.length} спек(а)) — продължава следващата нощ.` : `Дял ${plan.share} е минат; следващата нощ — дял ${next}.`);
        }
    }
    try { bugsHtml.render(ROOT); } catch (e) { console.log(`bugs/index.html не можа да се обнови: ${e?.message || e}`); }
    console.log(`\n${stopped ? 'Пускът беше спрян. ' : ''}Версия ${info.version}, ${totals.specs} спек(а): ${totals.passed} без грешка, ${totals.issues} казус(а) за решаване (${totals.fresh} нови)${totals.warnings ? `, ${totals.warnings} предупреждения` : ''}.`);
    if (index.length) console.log(`Казусите: reports/issues/${info.version}/${path.basename(issuesDir)}/ (README.md е списъкът); бъговете по състояние: bugs/new, bugs/for-verification, bugs/verified, bugs/needs-new-fix. Отчетът: reports/runs/${runId}/summary.md`);
    // a run that stopped before its first spec (--pin-version) has no summary.md — only the README says why
    else console.log(`Отчетът: reports/runs/${runId}/${fs.existsSync(path.join(runDir, 'summary.md')) ? 'summary.md' : 'README.md'}`);
    console.log(`Акаунт: ${tenants.describe(tenants.active(ROOT))}`);
    if (pinStop) {
        const section = `\n## ✋ Версията се смени — пускът спря (--pin-version ${pinned})\n\n${pinStop.replace(/^✋ /, '')}.\n`;
        fs.mkdirSync(runDir, {recursive: true});
        fs.appendFileSync(path.join(runDir, 'README.md'), section);
        if (fs.existsSync(issuesDir)) fs.appendFileSync(path.join(issuesDir, 'README.md'), section);
    }
    if (braked) {
        const section = `\n## ✋ СТОП — спирачка\n\nСпирачката спря пуска след ${braked} (подробно — в конзолата на пуска, редовете „[спирачки]“). Непуснати: ${notRun.join(', ') || '—'}.\n`;
        fs.mkdirSync(runDir, {recursive: true});
        fs.appendFileSync(path.join(runDir, 'README.md'), section);
        if (fs.existsSync(issuesDir)) fs.appendFileSync(path.join(issuesDir, 'README.md'), section);
        console.log(`\n✋ СТОП — спирачка след ${braked}. Нищо не е пускано след него.`);
        process.exit(4);
    }
    if (pinStop) {
        console.log(`\n${pinStop}`);
        process.exit(5);
    }
    process.exit(totals.issues ? 1 : 0);
};

/** The tests of one spec file in the run's summary: failed ones, console warnings, all. */
/**
 * The bug each tolerated record of a check belongs to: a console record carries it as its first word („QA-227 …“,
 * „QA-450 …“ — console.ts writes the companions within COMPANION_MS under their bug too), a probe finding as its tag.
 */
const toleratedBugs = t => [
    ...(t.console || []).filter(c => c.kind === 'tolerated').map(c => (c.text.match(/^(QA-\d+)\b/) || [])[1] || '?'),
    ...(t.findings || []).filter(f => f.severity === 'tolerated').map(f => f.tag || '?')
];
/**
 * A passed check counts for bug X when every tolerated record in it belongs to ANOTHER tolerated bug — never to X,
 * never to an unknown one (the QA person, 2026-11-24, generalising variant „б“). What QA-227 and QA-450 tolerate is
 * narrow by tolerate.ts: QA-227 only the channel logos, QA-450 only its exact error and its companions within 5 s.
 * QA-227 and QA-450 themselves are never counted while tolerated.
 */
const countsFor = (t, bugId, tolerated) => !tolerated.includes(bugId)
    && toleratedBugs(t).every(b => b !== bugId && tolerated.includes(b));
/** „QA-227 ×16, QA-450 ×3“ — the tolerated records of a check by bug. */
const toleratedSummary = t => Object.entries(toleratedBugs(t).reduce((a, b) => ({...a, [b]: (a[b] || 0) + 1}), {})).map(([b, n]) => `${b} ×${n}`).join(', ');

/** How many records of a check are the tolerated symptom of a known bug (--tolerate). */
const toleratedCount = t => (t.console || []).filter(c => c.kind === 'tolerated').length + (t.findings || []).filter(f => f.severity === 'tolerated').length;

const verdictOf = (runDir, file) => {
    const summary = readJson(path.join(runDir, 'summary.json'), {tests: []});
    const tests = (summary.tests || []).filter(t => t.file.endsWith(file));
    const failed = tests.filter(t => t.status !== 'skipped' && t.status !== t.expectedStatus);
    const warnings = tests.reduce((n, t) => n + t.console.filter(c => c.kind === 'console.warning').length, 0);
    return {tests, failed, warnings, baseUrl: summary.baseUrl || ''};
};

const safeName = s => s.replace(/[^\w.-]+/g, '_').slice(0, 60);

/** The sections of one failed check, as the run's md has them — the body of its bug file. */
const bugBody = (t, baseUrl, file) => {
    const lines = ['**Какво се обърка**', ''];
    if (t.error) lines.push('```', t.error, '```');
    if (t.softErrors?.length) lines.push('', `**Още ${t.softErrors.length} грешк(и) в същата проверка (меки)**`, '', ...t.softErrors.flatMap(e => ['```', e, '```']));
    const reported = (t.console || []).filter(c => c.kind !== 'console.warning' && c.kind !== 'tolerated' && c.kind !== 'injected');
    for (const c of reported.slice(0, 10))
        lines.push(`- ${c.kind === 'api.status' ? 'сървърът отговори' : c.kind === 'api.failure' ? 'сървърът отказа' : c.kind === 'pageerror' ? 'грешка в страницата' : c.kind === 'request.failed' ? 'неуспешна заявка' : 'конзола'}: ${c.text.split('\n')[0].slice(0, 200)}${c.url ? ` — \`${c.url.replace(baseUrl, '')}\`` : ''}`);
    for (const f of (t.findings || []).filter(f => f.severity === 'blocker' || f.severity === 'error').slice(0, 10))
        lines.push(`- на екрана (${f.surface}): ${f.message}${f.at ? ` @ ${f.at}` : ''}`);
    // a new bug carries the trace's failed requests; a bug seen again gets them only in the run's md
    if (t.traceNet) lines.push('', t.traceNet);
    lines.push('', '**Как да се възпроизведе**', '');
    let k = 1;
    const roleText = r => r === 'superAdmin' ? 'суперадминистратор' : r === 'admin' ? 'администратор на акаунта' : r ? `${r} на акаунта` : 'потребител';
    if (t.repro?.role) lines.push(`${k++}. Влез в ${baseUrl}/app/ като ${roleText(t.repro.role)}${t.repro.email ? ` (${t.repro.email})` : ''}.`);
    if (t.repro?.menu?.length) lines.push(`${k++}. Меню: ${t.repro.menu.join(' › ')} — ${t.repro.url}`);
    else if (t.repro?.url && t.repro.url.includes('/app/')) lines.push(`${k++}. Страница: ${t.repro.url}`);
    lines.push(`${k++}. Спек \`tests/e2e/${file}\`, проверка „${t.title.split(' › ').slice(-1)[0]}“${(t.steps || []).length ? ' — стъпките:' : '.'}`);
    for (const step of t.steps || []) lines.push(`${k++}. ${step.trim()}`);
    if (reported.some(c => c.kind === 'api.status' || c.kind === 'api.failure' || c.kind === 'request.failed')) lines.push(`${k++}. Developer tools › Network: заявките по-горе отговарят така.`);
    if (reported.some(c => c.kind === 'console.error' || c.kind === 'pageerror')) lines.push(`${k++}. Developer tools › Console показва грешките по-горе.`);
    const warnings = (t.console || []).filter(c => c.kind === 'console.warning');
    if (warnings.length) lines.push('', '**Предупреждения в конзолата**', '', ...warnings.slice(0, 10).map(c => `- ${c.text.split('\n')[0].slice(0, 200)}`));
    return lines.join('\n');
};

/** One md per spec with issues, in the run's issues folder: what went wrong, how to reproduce, screenshots (copied). */
const writeIssues = (issuesDir, runDir, runId, file, name, description, verdict, specVersion = '') => {
    fs.mkdirSync(issuesDir, {recursive: true});
    // the spec's OWN version, asked before and after it (2026-11-30); the run's start version when it was not asked
    const version = specVersion || readJson(path.join(QA_DIR, 'version.json'), {})?.version || 'unknown';
    const lines = [`# ${name} — ${description}`, '', `- Пуск: ${runId} · Приложение: ${verdict.baseUrl} · Версия: ${version}`, `- Спек: \`tests/e2e/${file}\``, `- Казуси: ${verdict.failed.length} от ${verdict.tests.length} проверки`, ''];
    verdict.failed.forEach((t, i) => {
        const n = i + 1;
        lines.push(`## Казус ${n}: ${t.title.split(' › ').slice(-1)[0]}`, '', t.knownSince ? `_Известен от пуска ${t.knownSince} (същата версия) — не е отстранен._` : '_Нов в този пуск._', '');
        lines.push('**Какво се обърка**', '');
        if (t.error) lines.push('```', t.error, '```');
        if (t.softErrors?.length) lines.push('', `**Още ${t.softErrors.length} грешк(и) в същата проверка (меки)**`, '', ...t.softErrors.flatMap(e => ['```', e, '```']));
        const reported = (t.console || []).filter(c => c.kind !== 'console.warning' && c.kind !== 'tolerated' && c.kind !== 'injected');
        for (const c of reported.slice(0, 10))
            lines.push(`- ${c.kind === 'api.status' ? 'сървърът отговори' : c.kind === 'api.failure' ? 'сървърът отказа' : c.kind === 'pageerror' ? 'грешка в страницата' : c.kind === 'request.failed' ? 'неуспешна заявка' : 'конзола'}: ${c.text.split('\n')[0].slice(0, 200)}${c.url ? ` — \`${c.url.replace(verdict.baseUrl, '')}\`` : ''}`);
        for (const f of (t.findings || []).filter(f => f.severity === 'blocker' || f.severity === 'error').slice(0, 10))
            lines.push(`- на екрана (${f.surface}): ${f.message}${f.at ? ` @ ${f.at}` : ''}`);
        if (t.traceNet) lines.push('', t.traceNet);
        lines.push('', '**Как да се възпроизведе**', '');
        let k = 1;
        const roleText = r => r === 'superAdmin' ? 'суперадминистратор' : r === 'admin' ? 'администратор на акаунта' : r ? `${r} на акаунта` : 'потребител';
        if (t.repro?.role) lines.push(`${k++}. Влез в ${verdict.baseUrl}/app/ като ${roleText(t.repro.role)}${t.repro.email ? ` (${t.repro.email})` : ''}.`);
        if (t.repro?.menu?.length) lines.push(`${k++}. Меню: ${t.repro.menu.join(' › ')} — ${t.repro.url}`);
        else if (t.repro?.url && t.repro.url.includes('/app/')) lines.push(`${k++}. Страница: ${t.repro.url}`);
        lines.push(`${k++}. Спек \`tests/e2e/${file}\`, проверка „${t.title.split(' › ').slice(-1)[0]}“${(t.steps || []).length ? ' — стъпките:' : '.'}`);
        for (const step of t.steps || []) lines.push(`${k++}. ${step.trim()}`);
        if (reported.some(c => c.kind === 'api.status' || c.kind === 'api.failure' || c.kind === 'request.failed'))
            lines.push(`${k++}. Developer tools › Network: заявките по-горе отговарят така.`);
        if (reported.some(c => c.kind === 'console.error' || c.kind === 'pageerror'))
            lines.push(`${k++}. Developer tools › Console показва грешките по-горе.`);
        const shots = (t.attachments || []).filter(a => a.endsWith('.png'));
        const copied = [];
        for (const a of shots) {
            const src = path.join(runDir, a);
            if (!fs.existsSync(src)) continue;
            const target = `${name}-${n}-${safeName(a.split('__').pop())}`;
            try { fs.copyFileSync(src, path.join(issuesDir, target)); copied.push(target); } catch { /* skip */ }
        }
        if (copied.length) lines.push('', '**Скрийншоти**', '', ...copied.map(c => `![${c}](./${encodeURI(c)})`), '');
        const warnings = (t.console || []).filter(c => c.kind === 'console.warning');
        if (warnings.length) lines.push('', '**Предупреждения в конзолата**', '', ...warnings.slice(0, 10).map(c => `- ${c.text.split('\n')[0].slice(0, 200)}`));
        lines.push('');
    });
    if (verdict.tests[0]?.spec) lines.push('---', '', `Какво проверява спекът: ${verdict.tests[0].spec.split('\n')[0]}`, '');
    const md = `${name}.md`;
    secrets.writeMasked(path.join(issuesDir, md), lines.join('\n'));
    return md;
};

const writeIssuesIndex = (issuesDir, runId, started, files, index, stopped, info, previousDir, tolerated = [], toleratedIndex = [], versionChanged = '') => {
    fs.mkdirSync(issuesDir, {recursive: true});
    const lines = [`# Казуси от пуска ${issuesStamp(started)} — версия ${info.version}`, '', ...(versionChanged ? [`> **${versionChanged}**`, ''] : []),
        `- Версия на приложението: **${info.version}**${previousDir ? ` (същата като пуска ${path.basename(previousDir)}; „известен“ = същият казус в някой от предишните пускове на версията)` : ' (първи пуск за тази версия)'}`,
        `- Пуск: ${runId} (\`reports/runs/${runId}/summary.md\`)${stopped ? ' — ПРЕКЪСНАТ' : ''}`, `- Спекове в пуска: ${files.map(specName).join(', ')}`, '', '| Спек | Описание | Казуси | Нови | Файл |', '|---|---|---|---|---|'];
    for (const i of index) lines.push(`| ${i.name} | ${i.description} | ${i.failed} | ${i.fresh} | \`${i.md}\` |`);
    if (tolerated.length) {
        lines.push('', `## ⚠ Пуск с толериран ${tolerated.join(', ')}`, '', 'Известните симптоми на тези бъгове се броят, не карат проверката да пада. Бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове (правилото „б“); самите толерирани бъгове не се потвърждават в този пуск.', '', '| Спек | Проверка | Толерирани |', '|---|---|---|');
        for (const t of toleratedIndex) lines.push(`| ${t.spec} | ${t.title} | ${t.n} |`);
    }
    lines.push('', 'Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.', '');
    secrets.writeMasked(path.join(issuesDir, 'README.md'), lines.join('\n'));
};

// ── the rest ──────────────────────────────────────────────────────────────────────────────────────────────────────
const stop = () => {
    // the night first (it would start its next run), then the run it is in (2026-12-01)
    const nightPid = fs.existsSync(NIGHT_PID_FILE) ? Number(fs.readFileSync(NIGHT_PID_FILE, 'utf8')) : null;
    if (nightPid) { try { process.kill(nightPid, 'SIGTERM'); } catch { /* gone */ } }
    if (!fs.existsSync(PID_FILE) && !nightPid) { console.log('Не върви пуск.'); return; }
    const pid = fs.existsSync(PID_FILE) ? Number(fs.readFileSync(PID_FILE, 'utf8')) : null;
    if (pid) { try { process.kill(pid, 'SIGTERM'); } catch { /* gone */ } }
    setTimeout(() => {
        for (const [p, file] of [[pid, PID_FILE], [nightPid, NIGHT_PID_FILE]]) {
            if (!p) continue;
            try { process.kill(p, 0); process.kill(p, 'SIGKILL'); } catch { /* ended */ }
            try { fs.rmSync(file); } catch { /* gone */ }
        }
        console.log(`${pid ? `Пускът (pid ${pid}) е спрян.` : ''}${nightPid ? ` Нощта (pid ${nightPid}) е спряна.` : ''}`.trim());
    }, 3000);
};

const status = () => {
    const dir = latestRun();
    if (!dir) { console.log('Още няма пуск.'); return; }
    const s = readJson(path.join(dir, 'status.json'));
    if (!s) { console.log(`Няма статус в ${dir}`); return; }
    const alive = fs.existsSync(PID_FILE);
    console.log(`Пуск ${s.runId} — ${s.state}${alive ? ' (процесът е жив)' : ''}`);
    console.log(`  ${s.baseUrl}`);
    console.log(`  готови ${s.done}/${s.counts.total}: ${s.counts.passed} без грешка, ${s.counts.failed} с казуси, ${s.counts.skipped} пропуснати`);
    if (s.current) console.log(`  сега: ${s.current}`);
    console.log(`  папка: ${path.relative(ROOT, dir)}`);
    console.log(`  акаунт: ${tenants.describe(tenants.active(ROOT))}`);
};

const summary = () => {
    const dir = latestRun();
    const file = dir && path.join(dir, 'summary.md');
    if (!file || !fs.existsSync(file)) { console.log('Няма завършен пуск (summary.md).'); return; }
    process.stdout.write(fs.readFileSync(file, 'utf8'));
};

const publish = async () => {
    const noPush = !!flag('--no-push');
    if (flag('--github')) await publishGithub();
    const dir = latestRun();
    if (!dir || !fs.existsSync(path.join(dir, 'summary.json'))) { console.error('Няма завършен пуск за публикуване.'); process.exit(2); }
    const runId = path.basename(dir);
    const target = path.join(ROOT, 'reports', 'published', runId);
    fs.mkdirSync(target, {recursive: true});
    const s = readJson(path.join(dir, 'summary.json'));
    for (const f of ['summary.md', 'summary.json', 'status.json']) if (fs.existsSync(path.join(dir, f))) fs.copyFileSync(path.join(dir, f), path.join(target, f));
    const failed = new Set(s.tests.filter(t => t.status !== 'skipped' && t.status !== t.expectedStatus).flatMap(t => t.attachments));
    let copied = 0;
    for (const name of failed) {
        // only pictures: a trace (.zip) holds the passwords and tokens of the run — never published (2026-11-23)
        if (!name.endsWith('.png')) continue;
        const src = path.join(dir, name);
        if (fs.existsSync(src) && fs.statSync(src).size < 3_000_000) { fs.copyFileSync(src, path.join(target, name)); copied++; }
    }
    const message = `QA run ${runId}: ${s.counts.passed} passed, ${s.counts.failed} failed, ${s.counts.skipped} skipped`;
    execSync(`git add "${path.relative(ROOT, target)}" reports/issues bugs feedback`, {cwd: ROOT, stdio: 'inherit'});
    // the last guard: no trace in what is committed — the commit does not happen
    const staged = execSync('git diff --cached --name-only', {cwd: ROOT, encoding: 'utf8'}).split('\n').filter(f => /\.(zip|trace)$/i.test(f));
    if (staged.length) {
        execSync(`git reset -q -- ${staged.map(f => `"${f}"`).join(' ')}`, {cwd: ROOT});
        console.error(`Публикуването спря: в commit-а щяха да влязат trace-ове (пароли и токени): ${staged.join(', ')}. Махнати са от списъка; нищо не е commit-нато.`);
        process.exit(2);
    }
    // and no token or password in it (the QA person, 2026-12-04) — the commit does not happen
    const leaks = secretsIn([]).found;
    if (leaks.length) {
        console.error(`✋ СТОП — публикуването спря: в commit-а има токени или пароли (стойностите не се показват):\n  ${leaks.join('\n  ')}\nНищо не е commit-нато.`);
        process.exit(2);
    }
    execSync(`git commit -m "${message}"`, {cwd: ROOT, stdio: 'inherit'});
    if (!noPush) execSync('git push', {cwd: ROOT, stdio: 'inherit'});
    console.log(`Публикуван ${runId} (${copied} скрийншота) → reports/published/${runId}${noPush ? ' (без push)' : ''}`);
};

const feedback = () => {
    const title = args.join(' ').trim();
    if (!title) { console.error('Употреба: node tools/qa.mjs feedback "<какво не е наред, с няколко думи>"'); process.exit(2); }
    const date = new Date().toISOString().slice(0, 10);
    const slug = title.toLowerCase().replace(/[^a-z0-9а-я]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 50);
    const file = path.join(ROOT, 'feedback', `${date}-${slug}.md`);
    const template = fs.readFileSync(path.join(ROOT, 'feedback', '_template.md'), 'utf8').replace('<title>', title).replace('<date>', date);
    fs.writeFileSync(file, template);
    console.log(`Създаден ${path.relative(ROOT, file)} — попълни го, добави скрийншота, после \`/qa-teach\` или \`npm run qa:publish\`.`);
};

const lint = () => {
    const files = specFiles();
    const problems = [];
    const numbers = new Map();
    for (const f of files) {
        const m = f.match(/^(\d{3})([a-z]?)-([a-z0-9]+(?:-[a-z0-9]+)*)\.spec\.ts$/);
        if (!m) { problems.push(`${f}: the name must be NNN[a]-kebab-name.spec.ts`); continue; }
        const key = m[1] + m[2];
        if (numbers.has(key)) problems.push(`${f}: the number ${key} is taken by ${numbers.get(key)}`);
        numbers.set(key, f);
        const src = fs.readFileSync(path.join(E2E, f), 'utf8');
        if (!/^\/\*\*[\s\S]*?\*\//m.test(src.slice(0, 3000))) problems.push(`${f}: no header comment (what the spec proves, what it creates, what it needs)`);
        if (!descriptionOf(f)) problems.push(`${f}: no "@qa-description: <кратко описание на български>" line in the header comment`);
        if (!src.includes("from '../helpers/fixtures'")) problems.push(`${f}: import test/expect from ../helpers/fixtures`);
        if (/\.catch\(\s*\(\)\s*=>\s*(undefined|null|false|\{\})\s*\)/.test(src) && !/cleanup|dismiss|optional/i.test(src)) problems.push(`${f}: a swallowed failure (.catch(() => …)) — a missing element must fail the test`);
    }
    if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
    console.log(`${files.length} spec file(s) follow the rules.`);
};

const help = () => console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].split('\n').slice(2).map(l => l.replace(/^ \* ?/, '')).join('\n'));

const tenantsCmd = () => {
    const activateN = flag('--activate');
    const retireN = flag('--retire');
    if (activateN) { const t = tenants.activate(ROOT, Number(activateN)); console.log(`Активен акаунт: ${tenants.describe(t)}`); return; }
    if (retireN) {
        const r = tenants.read(ROOT); const t = r.tenants.find(x => x.number === Number(retireN));
        if (!t) { console.error(`Няма акаунт ${retireN}`); process.exit(2); }
        t.status = 'retired'; tenants.write(ROOT, r);
        console.log(`Акаунт „${t.name}“ е отбелязан като изоставен — данните му остават на платформата, докато суперадминистратор не го скрие (Platform Admin ▸ Accounts) или пуск с --account ${t.number} --tenant wipe не ги изтрие.`);
        return;
    }
    const r = tenants.read(ROOT);
    if (!r.tenants.length) { console.log('Още няма акаунти (първият пуск ги създава).'); return; }
    for (const t of r.tenants) console.log(`${t.number === r.active ? '▶' : ' '} ${t.number}. ${tenants.describe(t)}`);
};

const bugsCmd = () => {
    const html = flag('--html') || flag('--open');
    const openIt = flag('--open');
    const renumbered = bugs.ensureNumbers(ROOT);
    if (renumbered.length) console.log(`Номерирани (файлове отпреди номерацията): ${renumbered.map(b => `${b.bug} ${b.file}`).join(', ')}`);
    if (html) {
        const r = bugsHtml.render(ROOT);
        console.log(`bugs/index.html: ${r.total} казус(а) (${Object.entries(r.counts).filter(([, n]) => n).map(([s, n]) => `${s} ${n}`).join(', ') || 'няма'})`);
        if (openIt) { try { execSync(`${process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start ""' : 'xdg-open'} "${r.file}"`); } catch { console.log(`Отвори го сам: ${r.file}`); } }
        return;
    }
    const all = bugs.list(ROOT);
    if (!all.length) { console.log('Няма бъгове.'); return; }
    for (const state of bugs.STATES) {
        const items = all.filter(b => b.state === state);
        console.log(`${state} (${items.length})`);
        for (const b of items) console.log(`  - ${b.meta.bug || '(без номер)'} ${b.file}${b.meta.lastSeen ? ` — последно в ${b.meta.lastSeen}` : ''}`);
    }
};

/** GitHub Issues from the bug files (QA_GITHUB_TOKEN in .env, the repo from `git remote`): one issue per new bug, a comment per state change, closed when verified. */
const publishGithub = async () => {
    const env = readEnv();
    const token = env.QA_GITHUB_TOKEN;
    if (!token) { console.log('Без QA_GITHUB_TOKEN в .env няма GitHub issues — само git.'); return; }
    const remote = execSync('git remote get-url origin', {cwd: ROOT, encoding: 'utf8'}).trim();
    const m = remote.match(/github\.com[/:]([^/]+)\/([^/.]+)/);
    if (!m) { console.log(`Отдалеченото хранилище не е GitHub (${remote}).`); return; }
    const api = `https://api.github.com/repos/${m[1]}/${m[2]}`;
    const headers = {Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json', 'User-Agent': 'hostify-qa'};
    let created = 0, commented = 0;
    for (const bug of bugs.list(ROOT)) {
        if (!bug.meta.github) {
            const res = await fetch(`${api}/issues`, {method: 'POST', headers, body: JSON.stringify({title: `${bug.meta.bug ? `${bug.meta.bug} ` : ''}[${bug.meta.version}] ${bug.meta.spec}: ${bug.meta.test}`, body: bug.body, labels: ['qa', bug.state]})});
            const issue = await res.json();
            if (issue?.number) { bugs.setMeta(bug.path, {github: String(issue.number), githubState: bug.state}); created++; }
            else console.log(`  issue не е създадена за ${bug.file}: ${issue?.message || res.status}`);
        } else if (bug.meta.githubState !== bug.state) {
            const res = await fetch(`${api}/issues/${bug.meta.github}/comments`, {method: 'POST', headers, body: JSON.stringify({body: `Състояние: **${bug.state}** (${bug.meta.moved || ''})\n\n${(bug.body.split('## История')[1] || '').trim()}`})});
            if (res.ok) { bugs.setMeta(bug.path, {githubState: bug.state}); commented++; }
            if (bug.state === 'verified') await fetch(`${api}/issues/${bug.meta.github}`, {method: 'PATCH', headers, body: JSON.stringify({state: 'closed'})});
        }
    }
    console.log(`GitHub: ${created} нови issue(s), ${commented} коментар(а).`);
};

/** The staged text files (their STAGED content) or the files named, searched for tokens and passwords; the secret is never printed. */
const secretsIn = files => {
    const staged = !files.length;
    const list = staged ? execSync('git diff --cached --name-only -z --diff-filter=ACMR', {cwd: ROOT, encoding: 'utf8'}).split('\0').filter(Boolean) : files;
    const found = [];
    for (const f of list) {
        if (/\.(png|jpe?g|gif|webp|ico|zip|trace|woff2?|pdf|xlsx)$/i.test(f)) continue;
        let text;
        try { text = staged ? execSync(`git show ":${f.replace(/"/g, '\\"')}"`, {cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024}) : fs.readFileSync(path.resolve(ROOT, f), 'utf8'); }
        catch { continue; }
        for (const hit of secrets.scanText(text, ROOT)) found.push(`${f}:${hit.line} — ${hit.kind}`);
    }
    return {checked: list.length, found};
};

const secretsCmd = () => {
    const files = process.argv.slice(3).filter(a => !a.startsWith('--'));
    const {checked, found} = secretsIn(files);
    if (found.length) {
        console.error(`✋ СТОП — в ${files.length ? 'файловете' : 'това, което влиза в commit-а,'} има токени или пароли (стойностите не се показват):`);
        for (const line of found) console.error(`  ${line}`);
        console.error('Нищо не е commit-нато. Замаскирай ги (***) и провери отново; историята на git не се пипа.');
        process.exit(2);
    }
    console.log(`Токени и пароли: няма (${checked} файла проверени).`);
};

const commands = {run, stop, status, summary, publish, feedback, lint, help, secrets: secretsCmd, tenants: tenantsCmd, bugs: bugsCmd};
if (!commands[command]) { console.error(`Unknown command "${command}"`); help(); process.exit(2); }
await commands[command]();
