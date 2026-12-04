/**
 * The Playwright traces of old runs (the QA person, 2026-11-23). A trace (`reports/runs/<runId>/*_trace.zip`) holds the
 * whole network of a failed check — sign-in requests WITH THE PASSWORD and every `Authorization` token — so it never
 * goes into git or into what is published; it is only kept, on this Mac or on the archive disk.
 *
 * Right after EVERY spec of a run (`moveRunTraces`, the QA person, 2026-12-03 — before, only at the start of the next run):
 * the traces the spec left in the run's folder are MOVED to `QA_ARCHIVE_DIR/<runId>/` (the external disk,
 * /Volumes/QA-TRACES/hostify-traces): copied as `.part`, the copy's size checked against the original, renamed, and only
 * then the original removed. The screenshots and the summaries stay in the
 * run's folder. The runner reads a trace's failed requests (traceNet) BEFORE it is moved.
 *
 * Before a run (`requireArchive`): the archive disk must be mounted and writable, or the run does NOT start (2026-12-03).
 * At the start (`archiveOldTraces`): whatever an earlier run left on the Mac (a stopped run, a failed move) is moved too —
 * every run but the newest `QA_KEEP_TRACES` (default 0 since 2026-12-03) and those pinned in `.qa/keep-traces.json`.
 * When a move fails (the disk full or pulled out) NOTHING more is moved and NOTHING is deleted — a warning says why.
 *
 * Before a run (`checkFreeSpace`): the Mac must have at least 5 GB free, or the run does not start.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';

const RUN_ID = /^\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}$/;
const GB = 1024 ** 3;
export const MIN_FREE_GB = 5;

const freeBytes = dir => { const s = fs.statfsSync(dir); return s.bavail * s.bsize; };
const gb = bytes => (bytes / GB).toFixed(1);
const isTrace = f => f.endsWith('.zip') || f.endsWith('.trace');

/** The runs whose traces stay on the Mac whatever their age (`.qa/keep-traces.json` → {"keep": [runId, …]}). */
export const pinnedRuns = root => {
    try { return new Set(JSON.parse(fs.readFileSync(path.join(root, '.qa', 'keep-traces.json'), 'utf8')).keep || []); } catch { return new Set(); }
};

/**
 * The archive folder when it can be used, else the reason it cannot. The disk is the first two parts of the path
 * (/Volumes/<name>): it must exist and be ANOTHER device than the repository — an unmounted disk leaves an empty
 * /Volumes/<name> or nothing, and a folder made there would fill the Mac itself. The folder is never inside the repository.
 */
export const archiveTarget = (root, dir) => {
    if (!dir) return {reason: 'QA_ARCHIVE_DIR не е зададен в .env'};
    const abs = path.resolve(dir);
    if (abs === root || abs.startsWith(root + path.sep)) return {reason: `QA_ARCHIVE_DIR (${abs}) е вътре в репото — trace-овете никога не влизат в git`};
    const parts = abs.split(path.sep).filter(Boolean);
    const mount = parts[0] === 'Volumes' && parts[1] ? path.join(path.sep, parts[0], parts[1]) : null;
    if (!mount) return {reason: `QA_ARCHIVE_DIR (${abs}) не е на външен диск (/Volumes/<име>/…)`};
    if (!fs.existsSync(mount)) return {reason: `дискът ${mount} не е включен`};
    if (fs.statSync(mount).dev === fs.statSync(root).dev) return {reason: `дискът ${mount} не е включен (пътят е на диска на Мака)`};
    try {
        fs.mkdirSync(abs, {recursive: true});
        fs.accessSync(abs, fs.constants.W_OK);
    } catch (e) { return {reason: `в ${abs} не може да се пише (${e.code || e.message})`}; }
    return {dir: abs};
};

/** The traces of the runs older than the newest `keep` and not pinned: [{runId, file, src, size}]. */
export const tracesToArchive = (runsDir, keep, pinned) => {
    if (!fs.existsSync(runsDir)) return [];
    const runs = fs.readdirSync(runsDir).filter(r => RUN_ID.test(r)).sort();
    // keep 0 → no run stays (`slice(-0)` would be EVERY run — the bug of 2026-12-03: nothing was ever moved)
    const recent = new Set(keep > 0 ? runs.slice(-keep) : []);
    const out = [];
    for (const runId of runs) {
        if (recent.has(runId) || pinned.has(runId)) continue;
        for (const file of fs.readdirSync(path.join(runsDir, runId)).filter(isTrace)) {
            const src = path.join(runsDir, runId, file);
            out.push({runId, file, src, size: fs.statSync(src).size});
        }
    }
    return out;
};

/** QA_KEEP_TRACES of `.env`: a whole number ≥ 0; missing or wrong → 0 (2026-12-03: the Mac keeps no trace). */
export const keepOf = env => {
    const n = Number(String(env.QA_KEEP_TRACES ?? '').trim() || 0);
    return Number.isInteger(n) && n >= 0 ? n : 0;
};

/**
 * Copies each trace to `<dir>/<runId>/`, checks the copy's size and only then removes the original; records it in the
 * run's `traces-archived.json`. The first failure stops: that file and the next ones stay on the Mac, nothing deleted.
 */
const moveTraces = (todo, targetDir) => {
    let moved = 0, bytes = 0;
    for (const t of todo) {
        const dir = path.join(targetDir, t.runId);
        const dest = path.join(dir, t.file);
        try {
            fs.mkdirSync(dir, {recursive: true});
            fs.copyFileSync(t.src, dest + '.part');
            if (fs.statSync(dest + '.part').size !== t.size) throw new Error('копието е с друг размер');
            fs.renameSync(dest + '.part', dest);
            if (fs.statSync(dest).size !== t.size) throw new Error('копието е с друг размер');
        } catch (e) {
            try { fs.rmSync(dest + '.part', {force: true}); } catch { /* the partial copy only */ }
            return {moved, bytes, warning: `⚠ Местенето спря на ${t.runId}/${t.file}: ${e.message}. Този файл и следващите остават на Мака; нищо от тях не е изтрито.`};
        }
        fs.rmSync(t.src);
        const record = path.join(path.dirname(t.src), 'traces-archived.json');
        let list = [];
        try { list = JSON.parse(fs.readFileSync(record, 'utf8')); } catch { /* the first one */ }
        list.push({file: t.file, size: t.size, to: dest, at: new Date().toISOString()});
        fs.writeFileSync(record, JSON.stringify(list, null, 2));
        moved++; bytes += t.size;
    }
    return {moved, bytes, dir: targetDir};
};

/** The archive disk, or the reason a run cannot start without it (the QA person, 2026-12-03). */
export const requireArchive = (root, env) => archiveTarget(root, env.QA_ARCHIVE_DIR);

/**
 * Moves the traces of earlier runs to the archive (at the start of a run). Returns {moved, bytes, warning}. A file is
 * removed from the Mac only after its copy on the disk has the same size; any failure leaves the original where it is.
 */
export const archiveOldTraces = (root, runsDir, env) => {
    const todo = tracesToArchive(runsDir, keepOf(env), pinnedRuns(root));
    if (!todo.length) return {moved: 0, bytes: 0};
    const total = todo.reduce((n, t) => n + t.size, 0);
    const target = archiveTarget(root, env.QA_ARCHIVE_DIR);
    if (!target.dir) return {moved: 0, bytes: 0, warning: `⚠ Trace-овете на ${new Set(todo.map(t => t.runId)).size} стари пуска (${todo.length} файла, ${gb(total)} GB) остават на Мака: ${target.reason}. Нищо не е преместено и нищо не е изтрито.`};
    const room = freeBytes(target.dir);
    if (room < total + GB) return {moved: 0, bytes: 0, warning: `⚠ Дискът за архива е пълен: свободно ${gb(room)} GB, трябват ${gb(total + GB)} GB. Trace-овете (${todo.length} файла) остават на Мака; нищо не е изтрито.`};
    return moveTraces(todo, target.dir);
};

/**
 * Right after a spec (the QA person, 2026-12-03): the traces now in the run's folder go to the archive disk — copied,
 * the size checked, then removed from the Mac. Playwright's own copy in `test-results/` is left: the next spec's start
 * empties that folder (a copy the reporter failed to make is never lost). Pinned runs (`.qa/keep-traces.json`) stay.
 * Returns {moved, bytes, warning}.
 */
export const moveRunTraces = (root, runsDir, runId, env) => {
    if (pinnedRuns(root).has(runId)) return {moved: 0, bytes: 0};
    const runDir = path.join(runsDir, runId);
    const todo = fs.existsSync(runDir)
        ? fs.readdirSync(runDir).filter(isTrace).map(file => { const src = path.join(runDir, file); return {runId, file, src, size: fs.statSync(src).size}; })
        : [];
    const target = archiveTarget(root, env.QA_ARCHIVE_DIR);
    if (todo.length && !target.dir) return {moved: 0, bytes: 0, warning: `⚠ ${todo.length} trace-а на спека остават на Мака: ${target.reason}. Нищо не е изтрито.`};
    const room = target.dir ? freeBytes(target.dir) : 0;
    const total = todo.reduce((n, t) => n + t.size, 0);
    if (todo.length && room < total + GB) return {moved: 0, bytes: 0, warning: `⚠ Дискът за архива е пълен: свободно ${gb(room)} GB. ${todo.length} trace-а на спека остават на Мака; нищо не е изтрито.`};
    return todo.length ? moveTraces(todo, target.dir) : {moved: 0, bytes: 0};
};

/** At least 5 GB free on the Mac, else the reason the run does not start. */
export const checkFreeSpace = root => {
    const free = freeBytes(root);
    return free >= MIN_FREE_GB * GB ? {ok: true, free: gb(free)} : {ok: false, free: gb(free)};
};
