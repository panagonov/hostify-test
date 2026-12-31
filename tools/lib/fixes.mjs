/**
 * Is the developer's fix of a bug in the version under test? (the QA person, 2026-12-23)
 *
 * The developer names the packages of a fix in the bug: the line „Версии: client 1.5.423, build-config 1.0.642 …“ and the
 * history line „<date> — поправен (client 1.5.423 …), за проверка“. Which package versions a deployed version CARRIES is
 * known only from GET /version/changelog: the releases name the packages they bring („… red before client 1.5.418“,
 * „(client 1.5.414)“ in their commits — the application's page names no client version, read 2026-12-23).
 *
 * A fix is NOT in the version when one of its packages is newer than the newest version of that package the changelog
 * names up to that version. A package the changelog never names (demoData, build-engine …) decides nothing. A failed check
 * of such a bug is „не се брои — поправката не е в <версията>“: the bug stays in bugs/for-verification/ (on 2026-12-22 the
 * fixes of QA-762, QA-765, QA-767 … came with client 1.5.423 while 1.0.107 carried client 1.5.418).
 */

/** „client 1.5.423“, „build-config 1.0.642“, „client/main 1.5.253“ — a Latin name and an x.y.z version. */
const PACKAGE = /(?<![\p{L}\d./-])([A-Za-z][\w-]*(?:\/[A-Za-z][\w-]*)?)\s+v?(\d+\.\d+\.\d+)\b/gu;

export const cmpVersion = (a, b) => {
    const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
        const d = (x[i] || 0) - (y[i] || 0);
        if (d) return d;
    }
    return 0;
};

/** Every package named in a text with its highest version: {client: '1.5.423', …}. */
export const packagesIn = (text, into = {}) => {
    for (const [, name, version] of String(text || '').matchAll(PACKAGE))
        if (!into[name] || cmpVersion(version, into[name]) > 0) into[name] = version;
    return into;
};

/** The packages of the bug's newest fix: its „Версии:“ line and its newest „поправен (…)“ history line (the history is newest first). */
export const fixPackagesOf = (text) => {
    const lines = String(text || '').split('\n');
    const versions = lines.filter(l => /^Версии:/.test(l.trim())).pop() || '';
    const fixed = lines.find(l => /^- .*— поправен \(/.test(l.trim())) || '';
    const inFixed = (fixed.match(/поправен \(([^)]*)\)/) || ['', ''])[1];
    return packagesIn(inFixed, packagesIn(versions));
};

/** The newest version of every package the changelog names in the releases up to `version` (title, note, commit subjects). */
export const carriedBy = (releases, version) => {
    const out = {};
    for (const r of releases || []) {
        if (!r?.version || cmpVersion(r.version, version) > 0) continue;
        packagesIn([r.title, r.note, ...(r.commits || []).map(c => c?.subject)].join('\n'), out);
    }
    return out;
};

/**
 * The packages of the bug's fix that `version` does not carry yet — [] when the fix is in it or nothing can be told.
 * Each entry: „client 1.5.423 (1.0.107 носи client 1.5.418)“.
 */
export const fixNotIn = (bugText, releases, version) => {
    // only a version the changelog lists can be told: one released after the changelog was read decides nothing
    if (!version || version === 'unknown' || !(releases || []).some(r => String(r?.version) === String(version))) return [];
    const fix = fixPackagesOf(bugText);
    const carried = carriedBy(releases, version);
    return Object.entries(fix)
        .filter(([name, v]) => carried[name] && cmpVersion(v, carried[name]) > 0)
        .map(([name, v]) => `${name} ${v} (${version} носи ${name} ${carried[name]})`);
};
