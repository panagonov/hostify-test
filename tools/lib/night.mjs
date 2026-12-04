// The night and the hour a run must end by (the QA person, 2026-11-26/27; the order of 2026-12-01 — CLAUDE.md → „Day and
// night“).
//
// --until <HH:MM>   the run ends by that hour: no new spec in the last 30 minutes before it; at the hour the spec that
//                   runs is stopped, and the run's README says how far it got and what was not run. A run started inside
//                   the last 30 minutes does not start. 01:00 is the DEFAULT of --night, not an absolute limit: another
//                   hour is given with --until, `--until none` runs to the end (the person decides before such a run).
// --night           the official runs of the night, in the order of 2026-12-01 — each of the first two TWICE, as two
//                   separate runs (a bug is verified by a second RUN of the same version):
//                     1) the specs of the bugs in bugs/for-verification/ (the developer's fixes);
//                     2) the new and changed specs of the day (`git status` of tests/e2e, and --also <list>);
//                   with the base they stand on (001, 002 on a wipe, 003, 100), in number order; pass 1 with the account
//                   mode given (--tenant), pass 2 `continue`; then, with the time left, 3) the regression and the night's
//                   share A / B / C in turn (.qa/night-rotation.json), without what already ran. When 1) + 2) do not fit
//                   twice before the hour (by the durations of the earlier runs) the night does not start and says so —
//                   the person decides first. --plan prints the night and its estimate and runs nothing.
//                   --passes 1: ONE pass instead of two (the QA person, 2026-12-03 — when the day already ran the first
//                   pass of the version). The estimate: the real time of each spec's last run or trial (timeOf).
//                   111 is never planned without 110 (NIGHT_WITH).
// --level <l>       smoke | regression | full — the `@qa-level:` line of a spec's header (no line = regression).
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

export const SOFT_MINUTES = 30;
export const NIGHT_DEFAULT_UNTIL = '01:00';

/** The moment `HH:MM` comes next after `from` (01:00 at 18:30 is tomorrow's). Null for `none` / nothing. */
export const deadlineOf = (until, from = new Date()) => {
    if (!until || String(until).toLowerCase() === 'none') return null;
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(until).trim());
    if (!m) throw new Error(`--until wants HH:MM (or none), not "${until}"`);
    const d = new Date(from);
    d.setHours(Number(m[1]), Number(m[2]), 0, 0);
    if (d <= from) d.setDate(d.getDate() + 1);
    return d;
};
export const softOf = deadline => deadline ? new Date(deadline.getTime() - SOFT_MINUTES * 60_000) : null;
export const hhmm = d => d ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '—';

/** The `@qa-level:` of a spec (smoke | regression | full); a spec without the line is regression. */
export const levelOf = (e2eDir, file) =>
    ((fs.readFileSync(path.join(e2eDir, file), 'utf8').match(/@qa-level:\s*(smoke|regression|full)/) || [])[1]) || 'regression';

export const LEVELS = {smoke: ['smoke'], regression: ['smoke', 'regression'], full: ['smoke', 'regression', 'full']};

/**
 * The full chain's shares, one a night in turn (the plan of 2026-11-26): the heavy checks — the roles, the dark theme,
 * every column — of a group run only here. A share is the `full` specs of its blocks plus the heavy sweeps named in it;
 * the heavy sweeps leave the regression.
 */
export const SHARES = {
    A: {blocks: [[200, 299]], extra: ['011'], what: 'група 1 и 2 (Listings, Reservations, Calendar, Guests, Pricing) — пълни; 011 тъмната тема'},
    B: {blocks: [[300, 329]], extra: [], what: 'група 3 и 4 (Inbox, Owners, Finance) — пълни'},
    C: {blocks: [[330, 499]], extra: ['008'], what: 'групи 5–7 (Tasks, Reporting, Settings, Reviews) — пълни; 008 тъмната тема на платформата'}
};
export const HEAVY_SWEEPS = Object.values(SHARES).flatMap(s => s.extra);
const ORDER = ['A', 'B', 'C'];

const rotationFile = qaDir => path.join(qaDir, 'night-rotation.json');
export const readRotation = qaDir => {
    try { return JSON.parse(fs.readFileSync(rotationFile(qaDir), 'utf8')); } catch { return {next: 'A', pending: null}; }
};
export const writeRotation = (qaDir, state) => fs.writeFileSync(rotationFile(qaDir), JSON.stringify(state, null, 2) + '\n');

/** The specs of a share among `files` (by number), in number order. */
export const shareFiles = (e2eDir, files, share) => {
    const s = SHARES[share];
    const no = f => Number((f.match(/^(\d{3})/) || [])[1]);
    return files.filter(f => s.extra.some(x => f.startsWith(x)) || (levelOf(e2eDir, f) === 'full' && s.blocks.some(([a, b]) => no(f) >= a && no(f) <= b)));
};

/** The night's list: the regression chain, then tonight's share (or what the last night left of it). */
export const nightPlan = (e2eDir, files, qaDir) => {
    const regression = files.filter(f => LEVELS.regression.includes(levelOf(e2eDir, f)) && !HEAVY_SWEEPS.some(x => f.startsWith(x)));
    const rot = readRotation(qaDir);
    const share = rot.pending?.share || rot.next || 'A';
    const all = shareFiles(e2eDir, files, share);
    const left = rot.pending?.share === share ? all.filter(f => rot.pending.files.includes(f)) : all;
    return {regression, share, shareFiles: left.filter(f => !regression.includes(f))};
};

/** After the night: a share that ran to its end hands over to the next; one that did not keeps what is left. */
export const advanceRotation = (qaDir, share, notRun) => {
    const next = ORDER[(ORDER.indexOf(share) + 1) % ORDER.length];
    writeRotation(qaDir, notRun.length ? {next: share, pending: {share, files: notRun}} : {next, pending: null});
    return notRun.length ? share : next;
};

/** The README section of a run with an hour: how far it got, what was stopped, what was not run. */
export const reachedSection = ({until, deadline, finished, interrupted, notRun, endedAt, share}) => [
    '', '## Докъде стигна', '',
    `- Краен час: ${until ? `${hhmm(deadline)} (--until ${until}; нов спек не започва след ${hhmm(softOf(deadline))})` : 'без (--until none)'}${share ? ` · нощен дял ${share}` : ''}`,
    `- Последен завършен спек: ${finished.length ? finished[finished.length - 1] : '—'} (${finished.length} завършени)`,
    `- Прекъснат в крайния час: ${interrupted || 'няма'}${interrupted ? ' — почистването в края му може да не е минало; остатъците му (по списъка на създадените записи) изтрива 002 при следващия пуск' : ''}`,
    `- Непуснати (${notRun.length}): ${notRun.length ? notRun.join(', ') : 'няма'}`,
    `- Край: ${endedAt.toLocaleString('bg-BG')}`, ''
].join('\n');

/**
 * Specs that never run without another one (the QA person, 2026-12-03): 111 reads the three tags 110 makes — whenever the
 * night plans 111, it plans 110 too (in number order, so 110 runs first).
 */
export const NIGHT_WITH = {'111-': ['110-']};
export const withCompanions = (list, files) => {
    const out = new Set(list);
    for (const f of list) for (const [spec, needs] of Object.entries(NIGHT_WITH))
        if (f.startsWith(spec)) for (const n of needs) files.filter(x => x.startsWith(n)).forEach(x => out.add(x));
    return [...out].sort();
};

/**
 * The same rule for ANY run's final list (the QA person, 2026-12-04 — in the regression of 2026-12-03 the runner put 111
 * first to verify its bugs, without 110, and 111 failed on 110's tags: QA-646, 647): the companion goes right BEFORE the
 * spec that needs it, unless it is already earlier in the list. Returns {list, added}.
 */
export const placeCompanions = (list, files) => {
    const out = [...list];
    const added = [];
    for (const [spec, needs] of Object.entries(NIGHT_WITH)) {
        const at = out.findIndex(f => f.startsWith(spec));
        if (at < 0) continue;
        for (const n of needs) {
            const file = files.find(x => x.startsWith(n));
            if (!file) continue;
            const was = out.indexOf(file);
            if (was >= 0 && was < at) continue;
            if (was >= 0) out.splice(was, 1);
            out.splice(out.findIndex(f => f.startsWith(spec)), 0, file);
            added.push(file);
        }
    }
    return {list: out, added};
};

/** The base every spec of the night stands on: the console, the account (002 only on a wipe), its administrator, the people. */
export const NIGHT_BASE = ['001-', '002-', '003-', '100-'];

/** The specs of tests/e2e changed since the last commit — modified, added or new (`git status`): the day's work. */
export const changedSpecs = (root, files) => {
    let out = '';
    try { out = execFileSync('git', ['status', '--porcelain', '--untracked-files=all', '--', 'tests/e2e'], {cwd: root, encoding: 'utf8', timeout: 30_000}); } catch { return []; }
    const names = out.split('\n').filter(Boolean).filter(l => !/^\s*D/.test(l)).map(l => path.basename(l.slice(3).split(' -> ').pop().trim()));
    return files.filter(f => names.includes(f));
};

/**
 * The real times of the specs (the QA person, 2026-12-03 — before, a spec without an official run counted 10 minutes and
 * the night refused to start on an inflated estimate): `.qa/spec-times.json` → {"<file>": [{at, minutes, source}]}, the
 * newest 5 per spec. The runner writes each spec's wall time (`run`); a trial writes it through
 * `reporters/timesReporter.ts` (`trial` — `npx playwright test … --reporter=line,./reporters/timesReporter.ts`).
 */
const timesFile = qaDir => path.join(qaDir, 'spec-times.json');
export const readTimes = qaDir => { try { return JSON.parse(fs.readFileSync(timesFile(qaDir), 'utf8')); } catch { return {}; } };
export const recordTime = (qaDir, file, minutes, source) => {
    const all = readTimes(qaDir);
    all[file] = [...(all[file] || []), {at: new Date().toISOString(), minutes: Math.round(minutes * 100) / 100, source}].slice(-5);
    fs.mkdirSync(qaDir, {recursive: true});
    fs.writeFileSync(timesFile(qaDir), JSON.stringify(all, null, 2) + '\n');
};

/** Minutes a spec took in the newest earlier run that has it (its checks' time + 20 s to start); null when none. */
const minutesOfRuns = (runsDir, file) => {
    const runs = fs.existsSync(runsDir) ? fs.readdirSync(runsDir).filter(d => /^\d{4}-\d{2}-\d{2}_/.test(d)).sort().reverse() : [];
    for (const r of runs) {
        let summary = null;
        try { summary = JSON.parse(fs.readFileSync(path.join(runsDir, r, 'summary.json'), 'utf8')); } catch { continue; }
        const tests = (summary.tests || []).filter(t => String(t.file || '').endsWith(file));
        if (tests.length) return {minutes: (tests.reduce((ms, t) => ms + (t.durationMs || 0), 0) + 20_000) / 60_000, at: summary.startedAt || r};
    }
    return null;
};

/**
 * A spec's minutes and where they come from: the NEWER of its last recorded time (a run or a trial, `.qa/spec-times.json`)
 * and its last official run's summary; `fallback` (10) only for a spec that never ran at all — `source: 'none'`.
 */
export const timeOf = (runsDir, file, qaDir, fallback = 10) => {
    const own = qaDir ? (readTimes(qaDir)[file] || []).slice(-1)[0] : null;
    const run = minutesOfRuns(runsDir, file);
    if (own && (!run || (Date.parse(own.at) || 0) >= (Date.parse(run.at) || 0))) return {minutes: own.minutes, source: own.source};
    if (run) return {minutes: run.minutes, source: 'run'};
    return {minutes: fallback, source: 'none'};
};
export const minutesOf = (runsDir, file, fallback = 10, qaDir = null) => timeOf(runsDir, file, qaDir, fallback).minutes;

/** „1 ч 25 мин“ */
export const duration = minutes => {
    const m = Math.round(minutes);
    return m >= 60 ? `${Math.floor(m / 60)} ч ${m % 60} мин` : `${m} мин`;
};
