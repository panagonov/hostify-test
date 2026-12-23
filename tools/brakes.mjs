#!/usr/bin/env node
/**
 * The brakes between the specs of a run (the QA person, 2026-12-21) — READ ONLY, through the API, as the QA account's administrator.
 *
 *   node tools/brakes.mjs reset   # keeps the state now (.qa/brakes-snapshot.json) — before the first spec
 *   node tools/brakes.mjs check   # compares with the kept state, prints, keeps the new state; exit 2 = a brake (STOP)
 *
 * A brake (STOP of the run): an e-mail to an address outside `.test` / `.invalid`; a new channel command; new sync activity;
 * a webhook delivery; an automated MESSAGE carried out; an automated run „success“ / „pending“ on a record of ours (the manifest;
 * „skipped“ / „cancelled“ there is the guard working — only written down, the QA person, 2026-12-21); the message guard
 * refused a request (`.qa/message-requests.json`); a kind of REAL demo data changed its demo count (listing, reservation, guest,
 * owner, task, invoice, review, inboxThread, user, listingTag, channelListing, document, calendar — the suite's own records,
 * the manifest, never counted). The kinds the application updates by itself (history, sessions, nightly facts …) are only
 * written down. Counts only — never an address, a phone, a name or a text of a record.
 * `tools/qa.mjs run --brakes` calls `reset` before the first spec and `check` after every spec.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {apiUrlOf} from './lib/appUrl.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const QA = path.join(ROOT, '.qa');
const SNAP = path.join(QA, 'brakes-snapshot.json');
const REAL = ['listing', 'reservation', 'guest', 'owner', 'task', 'invoice', 'review', 'inboxThread', 'user', 'listingTag', 'channelListing', 'document', 'calendar'];
const read = p => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n').filter(l => /^[A-Z_]+=/.test(l))
    .map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
const base = apiUrlOf(env);
const mode = process.argv[2];
if (!['reset', 'check'].includes(mode)) { console.error('node tools/brakes.mjs reset|check'); process.exit(1); }

const token = (await (await fetch(`${base}/user/login`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email: env.QA_ADMIN_EMAIL, password: env.QA_ADMIN_PASSWORD})})).json())?.data?.token;
if (!token) { console.log('[спирачки] ✋ входът на администратора не мина — спирачките не са проверени'); process.exit(2); }
const get = async p => { const r = await fetch(`${base}${p}`, {headers: {Authorization: `Bearer ${token}`}}); const j = await r.json().catch(() => ({})); return {status: r.status, ...j}; };
const count = async p => { const j = await get(p); return j.status === 200 && j.success !== false && typeof j.count === 'number' ? j.count : null; };
// a few requests at a time
const pool = async (items, n, fn) => { const out = []; let i = 0; await Promise.all(Array.from({length: n}, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } })); return out; };
const idOf = v => (v && typeof v === 'object' ? v.id : v) || '';

const nav = read(path.join(ROOT, 'inventory', 'navigation.json')) || [];
const KINDS = [...new Set([...REAL, ...(nav.pages || nav).map(p => p.entity).filter(Boolean)])];
const manifest = read(path.join(QA, 'created.json')) || {entities: {}};
const ours = new Set(Object.values(manifest.entities || {}).flat().map(r => r.id));

const state = async () => {
    const kinds = {};
    // a few at a time, a second try for what did not answer (8 at a time left kinds unread — the trial of 2026-12-21)
    await pool(KINDS, 3, async e => { let c = await count(`/${e}/search?size=1&demo=true`); if (c === null) c = await count(`/${e}/search?size=1&demo=true`); if (c !== null) kinds[e] = c; });
    // the suite's own records out of the demo counts
    for (const [e, list] of Object.entries(manifest.entities || {})) {
        if (!(e in kinds) || !list.length) continue;
        const ids = new Set(list.map(r => r.id));
        for (let p = 1; p <= 60; p++) { const d = (await get(`/${e}/search?size=100&page=${p}&demo=true`)).data || []; kinds[e] -= d.filter(r => ids.has(r.id)).length; if (d.length < 100) break; }
    }
    const [demo, commands, sync, hooks, msgSuccess, runsAll] = await Promise.all([
        get('/demoData/status').then(j => Number(j.data?.count || 0)),
        count('/channelCommand/search?size=1'), count('/syncActivity/search?size=1'), count('/webhookDelivery/search?size=1'),
        count('/automationRun/search?size=1&ruleType=message&status=success'), count('/automationRun/search?size=1')
    ]);
    const guardLog = (read(path.join(QA, 'message-requests.json')) || []).length;
    return {at: new Date().toISOString(), demo, kinds, commands, sync, hooks, msgSuccess, runsAll, guardLog};
};

const now = await state();
if (mode === 'reset') {
    fs.mkdirSync(QA, {recursive: true});
    fs.writeFileSync(SNAP, JSON.stringify(now, null, 1));
    console.log(`[спирачки] снимка ${now.at}: демо записи ${now.demo}`);
    process.exit(0);
}
const was = read(SNAP);
if (!was) { fs.writeFileSync(SNAP, JSON.stringify(now, null, 1)); console.log('[спирачки] нямаше снимка — записана сега, нищо не е сравнено'); process.exit(0); }
const stops = [];
const info = [];
// e-mails since the last state: the newest page of the log
const mails = ((await get('/emailLog/search?size=100&sort=date_created&order=desc')).data || []).filter(m => String(m.date_created || '') > was.at);
const outside = mails.filter(m => [].concat(m.to || []).some(t => { const a = String(t?.email || t || '').toLowerCase(); return a.includes('@') && !/\.(test|invalid)$/.test(a.split('@')[1]); }));
info.push(`имейли ${mails.length}${outside.length ? ` (извън .test: ${outside.length})` : ''}`);
if (outside.length) stops.push(`имейл до адрес извън .test / .invalid: ${outside.length}`);
const grew = (k, label) => { if (now[k] !== null && was[k] !== null && now[k] > was[k]) { stops.push(`${label}: ${was[k]} → ${now[k]}`); } };
grew('commands', 'нова команда към канал');
grew('sync', 'нова дейност по синхронизацията');
grew('hooks', 'изпратен уебхук');
grew('msgSuccess', 'изпълнено автоматично съобщение');
info.push(`автоматични изпълнения ${was.runsAll} → ${now.runsAll}`);
// an automated run on a record of ours: the runs of our reservations and listings
// one run is counted once (it names both the reservation and the listing). „skipped“ / „cancelled“ is the guard working (our
// reservations have their automations off) — only written down; „success“ (carried out) or „pending“ (waiting) is a STOP; any
// other status is a STOP too, until the QA person says otherwise (the QA person, 2026-12-21)
const runsOnOurs = new Map();
for (const e of ['reservation', 'listing']) for (const r of manifest.entities?.[e] || [])
    for (const x of (await get(`/automationRun/search?size=100&${e}=${encodeURIComponent(r.id)}`)).data || [])
        if (idOf(x[e]) === r.id && String(x.date_created || x.executedAt || '') > was.at) runsOnOurs.set(x.id, x);
// a TASK run „success“ of OUR rule (the manifest's autoTaskRule — 335's, Automated tasks are allowed) is only written down; a
// task of another rule on our record and every message carried out stay a STOP (the QA person, 2026-12-22)
const ourRules = new Set((manifest.entities?.autoTaskRule || []).map(r => r.id));
const ourTaskRun = x => x.ruleType === 'task' && x.status === 'success' && ourRules.has(idOf(x.externalRuleRef) || idOf(x.autoTaskRule));
const guardWorks = [...runsOnOurs.values()].filter(x => ['skipped', 'cancelled'].includes(x.status));
const ourTasks = [...runsOnOurs.values()].filter(ourTaskRun);
if (ourTasks.length) info.push(`задачи от нашето правило върху наш запис: ${ourTasks.length}`);
const realRuns = [...runsOnOurs.values()].filter(x => !['skipped', 'cancelled'].includes(x.status) && !ourTaskRun(x));
if (guardWorks.length) info.push(`изпълнения на правило върху наш запис „skipped“ / „cancelled“: ${guardWorks.length} (пазачът работи)`);
if (realRuns.length) stops.push(`автоматично правило върху наш запис: ${realRuns.length} (${[...new Set(realRuns.map(x => `${x.ruleType || '?'} ${x.status}`))].join(', ')})`);
const fresh = (read(path.join(QA, 'message-requests.json')) || []).slice(was.guardLog);
if (fresh.length) info.push(`пазачът за съобщения: ${fresh.length} записа (${[...new Set(fresh.map(x => `${x.method} ${x.path} → ${x.verdict}`))].join('; ')})`);
if (fresh.some(x => String(x.verdict).startsWith('refused'))) stops.push('пазачът за съобщения е отказал заявка');
// a kind read once and not now (or the other way) is not a change: written down; a kind of REAL demo data not read is a brake
const unread = Object.keys({...was.kinds, ...now.kinds}).filter(k => !(k in was.kinds) || !(k in now.kinds));
const realUnread = unread.filter(k => REAL.includes(k) && k in was.kinds);
if (unread.length) info.push(`непрочетени видове: ${unread.length}`);
if (realUnread.length) stops.push(`истински демо вид не можа да се прочете: ${realUnread.join(', ')}`);
const moved = Object.keys(now.kinds).filter(k => k in was.kinds && was.kinds[k] !== now.kinds[k]);
const fmt = l => l.map(k => `${k} ${was.kinds[k] ?? '—'} → ${now.kinds[k] ?? '—'}`).join(', ');
const realMoved = moved.filter(k => REAL.includes(k));
const otherMoved = moved.filter(k => !REAL.includes(k));
info.push(`демо: общо ${was.demo} → ${now.demo}${otherMoved.length ? `; обновявани: ${fmt(otherMoved)}` : ''}`);
if (realMoved.length) stops.push(`истински демо данни са се сменили: ${fmt(realMoved)}`);
// the kept state keeps the last known count of a kind that did not answer now
now.kinds = {...was.kinds, ...now.kinds};
fs.writeFileSync(SNAP, JSON.stringify(now, null, 1));
console.log(`[спирачки] ${info.join(' · ')}`);
if (stops.length) { for (const s of stops) console.log(`[спирачки] СТОП — ${s}`); process.exit(2); }
console.log('[спирачки] няма спирачка');
