/**
 * The account's settings across a whole run (the QA person, 2026-12-03): at the start of every run a FULL copy of the
 * settings the specs may touch is read through the API — READ ONLY, GET — and kept in `.qa/settings-before.json`
 * (git-ignored); at the end they are read again and compared. A difference is a STOP in the run's report: what, the value
 * now, the value at the start. Nothing is ever written back from here — a setting that did not come back is the QA
 * person's decision (CLAUDE.md → „Settings of the account“).
 *
 * The settings: Settings › Account (the tenant record), Settings › Reporting (`reportingSettings` `rs-<tenant>`) and
 * Settings › Formulas (every `revenueFormula` record — none before 509 saves one, 1.0.48).
 * Not compared: the record's bookkeeping, and what the application itself counts or refreshes while a run works
 * (`activeListingsCount`, Reporting's `backfillStatus` / `settingsVersion`).
 */
import fs from 'node:fs';
import path from 'node:path';

const IGNORED = new Set(['date_updated', 'date_created', 'provenance', 'version', '_score', 'updatedBy', 'tid', 'demo', 'history',
    'lastModified', 'activeListingsCount', 'backfillStatus', 'settingsVersion']);

const fileOf = qaDir => path.join(qaDir, 'settings-before.json');

const signIn = async (base, email, password) => {
    const res = await fetch(`${base}/user/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email, password}), signal: AbortSignal.timeout(30_000)});
    const body = await res.json().catch(() => ({}));
    if (!body?.data?.token) throw new Error(`вход в API: HTTP ${res.status} ${body?.message || ''}`.trim());
    return body.data.token;
};

const reader = (base, token) => async p => {
    const res = await fetch(`${base}${p}`, {headers: {Authorization: `Bearer ${token}`}, signal: AbortSignal.timeout(30_000)});
    const body = await res.json().catch(() => ({}));
    if (!res.ok || body?.success === false) throw new Error(`GET ${p.split('?')[0]}: HTTP ${res.status} ${body?.message || ''}`.trim());
    return body.data;
};

/** Reads the three settings (GET only). `who`: the QA account's administrator; `tenantId`: the account. */
export const readSettings = async ({base, who, tenantId}) => {
    const get = reader(base, await signIn(base, who.email, who.password));
    const tenant = await get(`/tenant?id=${encodeURIComponent(tenantId)}`);
    const reporting = await get(`/reportingSettings?id=${encodeURIComponent(`rs-${tenantId}`)}`);
    const formulas = (await get('/revenueFormula/search?size=500')) || [];
    if (!tenant?.id) throw new Error(`акаунтът ${tenantId} не се чете`);
    return {at: new Date().toISOString(), tenantId, tenant, reporting: reporting || null, formulas: [...formulas].sort((a, b) => String(a.id).localeCompare(String(b.id)))};
};

const flat = (record, prefix) => Object.fromEntries(Object.entries(record || {}).filter(([k]) => !IGNORED.has(k)).map(([k, v]) => [`${prefix}.${k}`, JSON.stringify(v ?? null)]));
const flatAll = s => ({
    ...flat(s.tenant, 'Account'),
    ...flat(s.reporting, 'Reporting'),
    ...Object.fromEntries((s.formulas || []).flatMap(f => Object.entries(flat(f, `Formulas[${f.id}]`)))),
    'Formulas.count': String((s.formulas || []).length)
});

/** The fields that differ: [{field, was, now}] (a field missing on one side counts as null). */
export const compareSettings = (before, after) => {
    const a = flatAll(before), b = flatAll(after);
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].sort()
        .filter(k => (a[k] ?? 'null') !== (b[k] ?? 'null'))
        .map(field => ({field, was: (a[field] ?? 'null').slice(0, 120), now: (b[field] ?? 'null').slice(0, 120)}));
};

export const keepBefore = (qaDir, snapshot) => {
    fs.mkdirSync(qaDir, {recursive: true});
    fs.writeFileSync(fileOf(qaDir), JSON.stringify(snapshot, null, 2) + '\n');
};
export const readBefore = qaDir => { try { return JSON.parse(fs.readFileSync(fileOf(qaDir), 'utf8')); } catch { return null; } };

/** The report's section: a STOP with every field, or the line that all came back. */
export const settingsSection = ({diffs, before, after, error}) => {
    if (error) return ['', '## Настройките на акаунта', '', `- ⚠ Сравнението не е направено: ${error}. Провери ги на ръка (само четене).`, ''].join('\n');
    if (!diffs.length) return ['', '## Настройките на акаунта', '', `- Account, Reporting и Formulas са както в началото на пуска (копие ${before.at}, сравнение ${after.at}).`, ''].join('\n');
    return ['', '## СТОП — настройките на акаунта не са като в началото на пуска', '',
        `Копие в началото: ${before.at} · прочетено в края: ${after.at} · нищо не е върнато автоматично — QA решава.`, '',
        '| Поле | В началото | Сега |', '|---|---|---|',
        ...diffs.map(d => `| ${d.field} | \`${d.was.replace(/\|/g, '\\|')}\` | \`${d.now.replace(/\|/g, '\\|')}\` |`), ''].join('\n');
};
