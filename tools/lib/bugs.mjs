/**
 * The bugs the suite found, ONE FILE PER BUG, in a folder per state — the hand-over between the QA person and the
 * developers (the user, 2026-11-05):
 *
 *   bugs/new/               the runner writes a bug here when a check fails for the first time (per version + signature)
 *   bugs/for-verification/  the developers' agent moves a bug here after fixing it (a "## Fix" section says what and where)
 *   bugs/verified/          the runner moves it here when its check passes again
 *   bugs/needs-new-fix/     the runner moves it here when its check fails again after a fix — the developers take it again
 *   bugs/declined/          the developers' agent moves it here with the reason (not a defect / by design / out of scope);
 *                           the runner still marks it "seen again", never files it anew; the QA person may reopen (move to new)
 *
 * A bug seen again (same version, same signature) is NOT a new file: its file gets a "seen again" line. A bug in
 * for-verification is checked WITH PRIORITY at the next run (tools/qa.mjs: its spec runs first on the account that
 * holds its data). File name: <version>--<NNN-spec>--<check>--<id>.md; the frontmatter carries the facts a program
 * reads, the sections what a person reads (what went wrong, how to reproduce, screenshots).
 *
 * Every bug has a NUMBER, `QA-<n>` (frontmatter `bug`, the title's prefix) — the name people and agents use: the
 * developers' fix commit is `fix(QA-<n>): …`, so the release's change history (GET /version/changelog) names the bugs
 * it fixes and the runner's release notes list them (the user, 2026-11-06). The runner gives the next free number when
 * it files a bug; a number is never changed or reused. A file from before the numbering gets its number from
 * `ensureNumbers` — in the order the bugs were found, so every clone of the repository gives the same numbers.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as crypto from 'node:crypto';
import {writeMasked, maskSecrets} from './secrets.mjs';

export const STATES = ['new', 'for-verification', 'verified', 'needs-new-fix', 'declined'];
export const dirOf = (root, state) => path.join(root, 'bugs', state);

const slug = s => s.toLowerCase().replace(/[^a-z0-9а-я]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 50);
/** Local date and time to the minute — the same clock as the run ids and the issues folders. */
const now = () => { const d = new Date(); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
export const idOf = signature => crypto.createHash('sha1').update(signature).digest('hex').slice(0, 8);
/**
 * A text as the bug file stores it: `fm()` writes every value with ' for " — the signature is hashed, compared and stored in
 * this form, so the id is the hash of what the file holds (2026-12-15: a script that re-hashed the stored signature gave ids
 * the runner's raw hash never matched → QA-697…699 were filed again as new numbers).
 */
export const asStored = s => String(s ?? '').replace(/"/g, "'");

/** Frontmatter + body of a bug file. */
export const parse = text => {
    const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!m) return {meta: {}, body: text};
    const meta = {};
    for (const line of m[1].split('\n')) {
        const i = line.indexOf(':');
        if (i < 0) continue;
        const key = line.slice(0, i).trim();
        let value = line.slice(i + 1).trim();
        if (value.startsWith('[') && value.endsWith(']')) value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^"|"$/g, '')).filter(Boolean);
        else value = value.replace(/^"|"$/g, '');
        meta[key] = value;
    }
    return {meta, body: m[2]};
};

const fm = meta => '---\n' + Object.entries(meta).map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.map(x => `"${x}"`).join(', ')}]` : `"${String(v).replace(/"/g, "'")}"`}`).join('\n') + '\n---\n';

/** Every bug file of every state (or one state), with its parsed meta. */
export const list = (root, states = STATES) => {
    const out = [];
    for (const state of states) {
        const dir = dirOf(root, state);
        if (!fs.existsSync(dir)) continue;
        for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort()) {
            const text = fs.readFileSync(path.join(dir, file), 'utf8');
            out.push({state, file, path: path.join(dir, file), ...parse(text), text});
        }
    }
    return out;
};

/**
 * A declined bug whose cause belonged to ONE run (the QA person, 2026-11-23): a stale mixed run (the sign-in during a
 * deploy), the consequence of something else that run broke (people deleted mid-chain). Its symptom says nothing of
 * the cause of a later failure, so a later failure with the same signature is NOT attached to it ("видян отново") —
 * it is filed as a bug of its own. Marked by `cause: "run"` in the frontmatter, or by the decline reason.
 */
const RUN_BOUND_REASON = /отхвърлен[^\n]*(остарял смесен пуск|последица от)/;
export const isRunBound = b => b.state === 'declined' && (b.meta.cause === 'run' || RUN_BOUND_REASON.test(b.text || ''));

/**
 * The bug with this signature in any state (the id is the signature's hash; a bug filed after a run-bound declined one
 * carries the hash in `sigId`). A run-bound declined bug is never returned.
 */
export const find = (root, signature) => {
    // the id of the stored form; the raw hash too — the bugs filed before 2026-12-15 hold the hash of the raw signature
    const stored = asStored(signature);
    const ids = new Set([idOf(stored), idOf(String(signature ?? ''))]);
    const all = list(root).filter(b => (ids.has(b.meta.id) || ids.has(b.meta.sigId) || b.meta.signature === stored) && !isRunBound(b));
    // a live bug first: a declined duplicate (QA-665 of QA-543) shares the signature of the bug it duplicates
    return all.find(b => b.state !== 'declined') || all[0] || null;
};

// ── the bug numbers ──────────────────────────────────────────────────────────────────────────────────────────────
export const NUMBER_PREFIX = 'QA-';
/** "QA-7" → 7; anything else → null. */
export const numberValue = label => { const m = /^QA-(\d+)$/.exec(String(label || '').trim()); return m ? Number(m[1]) : null; };
/** Every `QA-<n>` named in a text (a commit subject, a release note), in order, once each. */
export const numbersIn = text => [...new Set(String(text || '').match(/\bQA-\d+\b/g) || [])];
/** The bug with this number (`QA-7` or 7) in any state. */
export const byNumber = (root, label) => {
    const n = typeof label === 'number' ? label : numberValue(label);
    return n === null ? null : list(root).find(b => numberValue(b.meta.bug) === n) || null;
};
/** The meta with `bug` right after `id`, so the number is the second line of every file. */
const withNumber = (meta, label) => {
    const {id, bug, ...rest} = meta;
    return {...(id !== undefined ? {id} : {}), bug: label, ...rest};
};

/**
 * Numbers every bug file that has none yet: the next free numbers, in the order the bugs were found (`created`, then
 * `found`, then the file name), and the title gets the number in front. Returns the files it numbered.
 */
export const ensureNumbers = root => {
    const all = list(root);
    let next = Math.max(0, ...all.map(b => numberValue(b.meta.bug) || 0)) + 1;
    const key = b => `${b.meta.created || ''}|${b.meta.found || ''}|${b.file}`;
    const numbered = [];
    for (const b of all.filter(x => numberValue(x.meta.bug) === null).sort((a, z) => key(a).localeCompare(key(z)))) {
        const label = `${NUMBER_PREFIX}${next++}`;
        const body = b.body.replace(/^(\s*)# (?!QA-\d+ · )/, `$1# ${label} · `);
        writeMasked(b.path, fm(withNumber(b.meta, label)) + body);
        numbered.push({file: b.file, state: b.state, bug: label});
    }
    return numbered;
};

const appendHistory = (bugPath, line) => {
    const text = fs.readFileSync(bugPath, 'utf8');
    const marker = '\n## История\n';
    const updated = text.includes(marker) ? text.replace(marker, `${marker}\n- ${line}`) : `${text.trimEnd()}\n${marker}\n- ${line}\n`;
    writeMasked(bugPath, updated);
};

/**
 * A failed check of a run: a new bug file in bugs/new, or a "seen again" line on the file that exists in any state.
 * Returns {state, file, fresh, bug} — `bug` is its number, `QA-<n>`.
 */
export const record = (root, {version, spec, description, test, signature: raw, runId, runFolder, tenant, body, screenshots}) => {
    // the signature is stored masked (writeMasked) — it is compared and hashed masked too, or a token in it splits the bug
    // … and in the form the file stores it (' for "), so its hash is the hash of what the file holds
    const masked = maskSecrets(raw);
    const signature = asStored(masked);
    ensureNumbers(root);
    const check = test.split(' › ').slice(-1)[0];
    // a bug waiting for a new fix that this check fails again is the SAME bug, also when its stored id no longer is the hash
    // of today's signature (a signature rewritten by hand, 2026-12-05): „видян отново“ there, and today's hash kept in
    // `sigId` so the next run finds it directly (the QA person, 2026-12-08 — QA-665 was filed as a duplicate of QA-543)
    const waiting = list(root, ['needs-new-fix']).find(b => b.meta.spec === spec && b.meta.test === check) || null;
    const existing = find(root, masked) || waiting;
    if (existing && existing === waiting && !existing.meta.sigId && existing.meta.id !== idOf(signature)) setMeta(existing.path, {sigId: idOf(signature)});
    const stamp = now();
    if (existing) {
        appendHistory(existing.path, `${stamp} — видян отново в пуска ${runId} (версия ${version}, акаунт „${tenant}“), папка \`${runFolder}\``);
        setMeta(existing.path, {seenIn: [...new Set([...(Array.isArray(existing.meta.seenIn) ? existing.meta.seenIn : []), runId])], lastSeen: runId, lastSeenVersion: version});
        return {state: existing.state, file: existing.file, fresh: false, bug: existing.meta.bug};
    }
    // a run-bound declined bug holds the signature's own id: the new bug's id adds the version, `sigId` keeps the link
    const sigId = idOf(signature);
    const taken = list(root).some(b => b.meta.id === sigId);
    const id = taken ? idOf(`${signature}|${version}|${runId}`) : sigId;
    const label = `${NUMBER_PREFIX}${Math.max(0, ...list(root).map(b => numberValue(b.meta.bug) || 0)) + 1}`;
    const file = `${version}--${spec}--${slug(check)}--${id}.md`;
    const meta = {id, bug: label, status: 'new', version, spec, description, test: check, signature, tenant, found: runId, foundFolder: runFolder, seenIn: [runId], lastSeen: runId, lastSeenVersion: version, created: stamp, ...(taken ? {sigId} : {})};
    // the file lives in bugs/<state>/ — two levels under the root; the screenshots stay in the run's folder
    const rel = p => `../../${encodeURI(p)}`;
    const lines = [
        `# ${label} · ${spec} — ${check}`, '',
        `- Версия на приложението: **${version}** · Акаунт: ${tenant} · Намерен в пуска ${runId}`,
        `- Спек: \`tests/e2e/${spec}.spec.ts\` — ${description}`,
        `- Папка на пуска: [${runFolder}](${rel(runFolder)})`, '',
        body.trim(), ''
    ];
    if (screenshots?.length) lines.push('**Скрийншоти**', '', ...screenshots.map(s => `![${path.basename(s)}](${rel(s)})`), '');
    lines.push('## История', '', `- ${stamp} — намерен в пуска ${runId}`, '');
    fs.mkdirSync(dirOf(root, 'new'), {recursive: true});
    writeMasked(path.join(dirOf(root, 'new'), file), fm(meta) + '\n' + lines.join('\n'));
    return {state: 'new', file, fresh: true, bug: label};
};

export const setMeta = (bugPath, patch) => {
    const text = fs.readFileSync(bugPath, 'utf8');
    const {meta, body} = parse(text);
    writeMasked(bugPath, fm({...meta, ...patch}) + body);
};

/** Moves a bug to another state folder, records why; returns the new path. */
export const move = (root, bug, state, note) => {
    const target = path.join(dirOf(root, state), bug.file);
    fs.mkdirSync(dirOf(root, state), {recursive: true});
    fs.renameSync(bug.path, target);
    setMeta(target, {status: state, moved: now()});
    appendHistory(target, note);
    return target;
};

/** A line in the bug's history without a move (a pass that does not verify it yet). */
export const note = (bug, line) => appendHistory(bug.path, line);

/**
 * The runs in which the bug's check PASSED on `version`, from its history: the runner's lines „проверено в пуска <run>
 * (версия <v>)“ and „минава в пуска <run> (версия <v>)“. A bug is verified only after two such runs of ONE version
 * (the QA person, 2026-11-17).
 */
export const passesOn = (bug, version) => {
    const runs = new Set();
    for (const m of String(bug.text || '').matchAll(/(?:проверено|минава) в пуска (\S+) \(версия ([^)\s]+)\)/g)) if (m[2] === version) runs.add(m[1]);
    return runs;
};

/** The spec numbers of the bugs waiting for verification, with their files. */
export const waitingVerification = root => list(root, ['for-verification']);

/**
 * A bug filed BY HAND — seen by the QA person's eye or in a look, its signature „by QA: …“ / „by eye: …“ (QA-540–545,
 * 558, 559, 565, 505): no check of its spec ever had its `test:` name, so no run can verify it. The runner says
 * „проверява се на ръка“ and lists it with the bugs that have no spec (QA-534…538) for the morning (the QA person,
 * 2026-12-05) — until a red check of its own (/qa-teach) gives it a real `test:` and signature.
 */
export const byHand = bug => /(^|\|)by (QA|eye):/.test(String(bug?.meta?.signature || ''));
