import {ApiHelper} from './api';
import {activeTenant, adminCredentials, CONFIG, superAdminCredentials} from './env';
import {forgetCreated, forgetKnownLeftover, readKnownLeftovers, readManifest, readState, rememberKnownLeftover, resetManifest, writeState} from './state';
import {isQaPersona} from '../fixtures/users';
import {archiveOurListing, LISTING_KEPT_BUG, listingKeptWhy, Seed} from './seed';

/**
 * Before a run: everything the PREVIOUS run created in the QA account is removed, and the removal is verified — a
 * spec that finds yesterday's records counts them as its own and lies.
 *
 * The DEMO DATA are never touched (the QA person, 2026-12-21): since the account of 1.0.92 the demo data are generated ONCE,
 * by hand, by the QA person, and the suite neither removes nor generates them — `/demoData/status` is only read and its
 * count recorded. What goes is only the suite's own:
 *  1. the manifest `.qa/created.json`: every record a spec registered („QA …“) is deleted by id (as the administrator, then
 *     as the super administrator), newest entity first — the suite's test people excepted (kept, reused by 100);
 *  2. the known leftovers (`.qa/known-leftovers.json`): each tried once more, named with its bug when still refused.
 * A LISTING is never sent to DELETE (the QA person, 2026-12-29/30 — 1.0.123 refuses an account's DELETE of a listing, and the
 * rules forbid deleting one, also as the super administrator): one of the manifest is archived when it is not yet (as the
 * administrator, every step checked — else a STOP) and becomes a known leftover; a known leftover listing is only checked to be
 * still archived — one that is not is a STOP (nothing written).
 * (Until 2026-12-21 every request of the suite carried `x-demo-data` and the server stamped our records `demo: true`; the
 * header is gone — our records are apart from the demo data.)
 * The QA account and its administrator SURVIVE; only the suite's records go.
 * A support person of a staff session (Platform Admin, 1.0.29: `isStaffUser`, `staff.….<account id>@staff.invalid`) is
 * NOT a record of the suite: never deleted here, and checked to be still there after the cleanup — one gone is a STOP.
 *
 * Throws when something stays — the chain must not start on dirty data.
 */
export interface CleanupReport {
    tenantId: string | null
    demoCountBefore: number
    manifestDeleted: number
    manifestFailed: {entity: string; id: string; message: string}[]
    notes: string[]
}

export const findTenantByName = async (superAdmin: ApiHelper, name: string): Promise<{id: string; name: string; [k: string]: any} | null> => {
    const rows = await superAdmin.search<any>('tenant', {name, size: 20});
    return rows.find(t => t?.name === name) || null;
};

/** The bug a refused removal of ours is filed under: by the server's reason, else by what the rules say of the entity. A
 *  reason with no bug yet is said so — the QA person reads the list in the report. */
const LEFTOVER_BUGS: Record<string, string> = {'hostify-notification': 'QA-579', 'hostify-address': 'QA-754'};
const leftoverBug = (entity: string, record: any, reason?: string): string =>
    (reason && LEFTOVER_BUGS[reason])
    || (entity === 'reservation' ? 'без бъг — резервация не се изтрива по правилата (отменя се)' : '')
    || `без бъг — нова причина${reason ? ` (${reason})` : ''}, за преглед от QA`;

/** A reservation of ours that is not cancelled, the stay already ended: the application refuses its cancel („This stay ended on …
 *  and can no longer be cancelled … marked as a no-show“) — recorded, NEVER marked no-show (the QA person, 2026-12-30). */
export const ENDED_STAY_BUG = 'свършил престой не се отменя (приложението предлага no-show); чака програмиста';
const stayEnded = (r: any): boolean => !!r?.checkOut && new Date(String(r.checkOut)).getTime() <= Date.now();

/**
 * The safety net for OUR reservation that a spec left NOT cancelled (a test cut by its timeout, a stopped trial — RES-2026-00032 of
 * 2026-12-22): cancelled here under the very guards of `Seed` (registered by the suite, Direct, guest `@hostify-qa.test`, nothing
 * paid, automations off — a guard that fails is a STOP, nothing pressed); a stay that already ended is not cancelled (the app
 * refuses it) but recorded as a known leftover. Returns the record read back, or null when nothing was done (already cancelled).
 */
async function cancelOurReservation(admin: ApiHelper | null, entity: string, id: string, name: string, spec: string, log: (line: string) => void): Promise<'cancelled' | 'ended' | null> {
    if (entity !== 'reservation') return null;
    if (!admin) throw new Error(`STOP [cleanup] our reservation ${id} („${name}“) needs its state read and there is no administrator session — nothing done, tell the QA person.`);
    const r: any = await admin.read('reservation', id);
    if (!r || r.status === 'cancelled') return null;
    const at = new Date().toISOString();
    if (stayEnded(r)) {
        rememberKnownLeftover({entity, id, name, bug: ENDED_STAY_BUG, why: `status ${r.status}, check-out ${String(r.checkOut).slice(0, 10)}, paid ${Number(r.amountPaid?.value ?? r.amountPaid ?? 0)} — not cancelled, no no-show`, spec, at});
        log(`[cleanup] наша резервация ${r.code || id} („${name}“) — неотменена, престоят е свършил (${String(r.checkOut).slice(0, 10)}) → известен остатък, ${ENDED_STAY_BUG}`);
        return 'ended';
    }
    const seed = new Seed(admin, spec || '002');
    seed.takeOver('reservation', id, name);
    const after = await seed.cancel(id, 'QA cleanup — left not cancelled by an earlier run');   // the guards of Seed.mayCancel → STOP when one fails
    if (after?.status !== 'cancelled')
        throw new Error(`STOP [cleanup] our reservation ${r.code || id} („${name}“) is not cancelled after its cancel at ${at} (status ${after?.status}) — not retried, tell the QA person.`);
    log(`[cleanup] наша резервация ${r.code || id} („${name}“) — беше ${r.status}, отменена сега при проверките на Seed`);
    return 'cancelled';
}

export async function cleanupPreviousRun(log: (line: string) => void = console.log): Promise<CleanupReport> {
    const report: CleanupReport = {tenantId: null, demoCountBefore: 0, manifestDeleted: 0, manifestFailed: [], notes: []};
    const sa = superAdminCredentials();
    const superAdmin = await ApiHelper.login(sa.email, sa.password);
    try {
        const tenant = await findTenantByName(superAdmin, activeTenant().name);
        if (!tenant) {
            log(`[cleanup] no account "${activeTenant().name}" yet — nothing to remove`);
            resetManifest();
            writeState({tenantId: undefined, adminUserId: undefined});
            return report;
        }
        report.tenantId = tenant.id;
        const state = readState();
        if (state.tenantId && state.tenantId !== tenant.id)
            report.notes.push(`the account "${activeTenant().name}" has id ${tenant.id}, the state remembered ${state.tenantId} — the account was re-created outside the suite`);
        writeState({tenantId: tenant.id, tenantName: tenant.name});

        // the account administrator's session (the demo data are NOT removed — the QA person, 2026-12-21; only read)
        const admin = CONFIG.admin.password ? await ApiHelper.login(adminCredentials().email, adminCredentials().password).catch(() => null) : null;
        // the support staff of the account before the cleanup — not the suite's, they must survive it
        const isStaff = (u: any) => u?.isStaffUser === true || (/@staff\.invalid$/i.test(String(u?.email || '')) && String(u?.email || '').includes(tenant.id));
        const staffBefore: {id: string}[] = admin ? (await admin.search<any>('user', {size: 200})).filter(isStaff).map(u => ({id: u.id})) : [];
        if (staffBefore.length) log(`[cleanup] ${staffBefore.length} служител(и) на поддръжката в акаунта — не се трият`);
        if (!admin) {
            report.notes.push(`the administrator ${adminCredentials().email} cannot sign in — only the super administrator cleans the manifest; spec 002 re-creates the administrator when it is missing`);
        } else {
            try {
                const status = await admin.get('/demoData/status');
                report.demoCountBefore = Number(status?.data?.count || 0);
                log(`[cleanup] демо данните на акаунта: ${report.demoCountBefore} записа — не се трият (генерирани на ръка от QA)`);
            } catch (e: any) {
                report.notes.push(`demo-data status could not be read: ${e?.message || e}`);
            }
        }

        // 2. the manifest: delete by id what is still there, newest entity first — but never the suite's own test people
        // (the QA person, 2026-12-18): they are kept between runs and reused by 100 (`isQaPersona`, exact addresses only)
        const manifest = readManifest();
        const persona = (entity: string, record: any) => entity === 'user' && isQaPersona(record?.email, activeTenant().userEmail);
        const personasKept: string[] = [];
        const filedNow = new Set<string>();   // known leftovers filed in this cleanup — not tried a second time below
        for (const entity of [...manifest.order].reverse()) {
            for (const record of [...(manifest.entities[entity] || [])].reverse()) {
                const still = await superAdmin.read(entity, record.id);
                if (!still) continue;
                if (persona(entity, still)) { personasKept.push(record.name); continue; }
                // a listing: archived (when not yet) and kept — NEVER a DELETE, neither as the administrator nor as the super
                // administrator (the QA person, 2026-12-29/30)
                if (entity === 'listing') {
                    const at = new Date().toISOString();
                    let now: any = still;
                    if (still?.status !== 'archived') {
                        if (!admin) throw new Error(`STOP [cleanup] our listing/${record.id} („${record.name}“) is not archived (status ${still?.status}) and there is no administrator session to archive it at ${at} — nothing written, tell the QA person.`);
                        now = await archiveOurListing(admin, record.id, record.name);
                        log(`[cleanup] наша обява listing/${record.id} („${record.name}“) — архивирана сега (беше ${still?.status})`);
                    }
                    rememberKnownLeftover({entity, id: record.id, name: record.name, bug: LISTING_KEPT_BUG, why: listingKeptWhy(now), spec: (record as any).spec || '', at});
                    filedNow.add(`${entity}/${record.id}`);
                    log(`[cleanup] наша обява listing/${record.id} („${record.name}“) — архивирана, не се трие → известен остатък, ${LISTING_KEPT_BUG}`);
                    continue;
                }
                // a reservation of ours left NOT cancelled → cancelled under the guards of Seed, or recorded when its stay ended
                if (entity === 'reservation' && (await cancelOurReservation(admin, entity, record.id, record.name, (record as any).spec || '', log)) === 'ended') {
                    filedNow.add(`${entity}/${record.id}`);
                    continue;
                }
                // remove() reads the record back (the QA person, 2026-12-30/31): the server's ok with the record still there is a
                // STOP — not retried as the super administrator; a read that does not answer is „опитано, непотвърдено“ — a known
                // leftover „мрежа, не се брои“ (remove() filed it), tried again by the next cleanup (the QA person, 2026-12-31)
                let answer: {ok: boolean; message?: string; reason?: string; stillThere?: boolean; unconfirmed?: boolean} = admin ? await admin.remove(entity, record.id) : {ok: false, message: 'no administrator session'};
                if (!answer.ok && !answer.stillThere && !answer.unconfirmed) answer = await superAdmin.remove(entity, record.id);
                if (answer.ok) { report.manifestDeleted++; continue; }
                if (answer.stillThere) throw new Error(`STOP [cleanup] our ${entity}/${record.id} („${record.name}“): ${answer.message} at ${new Date().toISOString()} — nothing retried, tell the QA person.`);
                if (answer.unconfirmed) { filedNow.add(`${entity}/${record.id}`); log(`[cleanup] ${entity}/${record.id} („${record.name}“) — ${answer.message}`); continue; }
                report.manifestFailed.push({entity, id: record.id, message: answer.message || 'refused'});
                // a record of ours the application refuses to remove → a KNOWN LEFTOVER with its reason and bug; 002 goes on
                // (the QA person, 2026-12-21: no demo-data wipe takes them away any more). A person still ACTIVE is a STOP.
                const at = new Date().toISOString();
                if (entity === 'user' && still?.userStatus === 'active')
                    throw new Error(`STOP [cleanup] our user/${record.id} (${record.name}) could not be removed at ${at} (${answer.message}${answer.reason ? `, ${answer.reason}` : ''}) and is still ACTIVE — nothing retried, tell the QA person.`);
                const bug = leftoverBug(entity, still, answer.reason);
                const why = [answer.reason || answer.message || 'refused', entity === 'reservation' && still?.status ? `status ${still.status}` : '', entity === 'listing' && still?.status ? `status ${still.status}` : ''].filter(Boolean).join('; ');
                rememberKnownLeftover({entity, id: record.id, name: record.name, bug, why, spec: (record as any).spec || '', at});
                filedNow.add(`${entity}/${record.id}`);
                log(`[cleanup] наш запис ${entity}/${record.id} („${record.name}“) — приложението не го изтрива (${why}) → известен остатък, ${bug}`);
            }
        }
        // 3. the known leftovers (a removal refused because of a known bug — state.ts): tried ONCE more, gone → off the list;
        // still there → named with its bug, never a STOP — but a person must still be inactive (a spec deactivated it)
        const known = new Set<string>();
        for (const l of readKnownLeftovers()) {
            if (filedNow.has(`${l.entity}/${l.id}`)) { known.add(`${l.entity}/${l.id}`); report.notes.push(`known leftover ${l.entity}/${l.id} (${l.name}) — ${l.bug} (new)`); continue; }
            const still = await superAdmin.read(l.entity, l.id);
            if (!still) { forgetKnownLeftover(l.entity, l.id); log(`[cleanup] известен остатък ${l.entity}/${l.id} (${l.name}) вече го няма — махнат от списъка`); continue; }
            // a known leftover LISTING: no DELETE tried any more (the server refuses it — the QA person, 2026-12-30); only checked
            // to be still archived — one that is not is a STOP, nothing written
            if (l.entity === 'listing') {
                if (still?.status !== 'archived')
                    throw new Error(`STOP [cleanup] the known leftover listing/${l.id} (${l.name}) is not archived (status ${still?.status}) — filed by spec ${l.spec} on ${l.at}. Nothing written, nothing deleted — tell the QA person.`);
                if (l.bug !== LISTING_KEPT_BUG) rememberKnownLeftover({...l, bug: LISTING_KEPT_BUG, why: listingKeptWhy(still)});
                known.add(`${l.entity}/${l.id}`);
                report.notes.push(`known leftover listing/${l.id} (${l.name}) — ${LISTING_KEPT_BUG}; still archived`);
                continue;
            }
            // a known leftover CONVERSATION: no DELETE tried any more — only read, still there (the QA person, 2026-12-30: the server
            // keeps it for its `hostify-inbox_cycle` link, and the message guard, which knows only the manifest, refused 002's
            // DELETE of it — a brake; the guard is not changed)
            if (l.entity === 'inboxThread') {
                known.add(`${l.entity}/${l.id}`);
                log(`[cleanup] известен остатък inboxThread/${l.id} (${l.name}) — още е там (прочетен); не се трие — ${l.bug}`);
                report.notes.push(`known leftover inboxThread/${l.id} (${l.name}) — ${l.bug}; still there, no DELETE`);
                continue;
            }
            // a known leftover reservation still NOT cancelled → cancelled under the guards of Seed, or kept when its stay ended
            if (l.entity === 'reservation' && (await cancelOurReservation(admin, l.entity, l.id, l.name, l.spec, log)) === 'ended') {
                known.add(`${l.entity}/${l.id}`);
                report.notes.push(`known leftover reservation/${l.id} (${l.name}) — ${ENDED_STAY_BUG}`);
                continue;
            }
            const answer: {ok: boolean; message?: string; stillThere?: boolean; unconfirmed?: boolean} = admin ? await admin.remove(l.entity, l.id) : {ok: false, message: 'no administrator session'};
            // „мина“ only when read gone (remove() reads it back — the QA person, 2026-12-30/31)
            if (answer.ok) { forgetKnownLeftover(l.entity, l.id); log(`[cleanup] известен остатък ${l.entity}/${l.id} (${l.name}) — изтрит сега, прочетено (${l.bug}); махнат от списъка`); continue; }
            if (answer.stillThere) throw new Error(`STOP [cleanup] the known leftover ${l.entity}/${l.id} (${l.name}): ${answer.message} at ${new Date().toISOString()} — nothing retried, tell the QA person.`);
            if (l.entity === 'user' && still?.userStatus === 'active')
                throw new Error(`STOP [cleanup] the known leftover user/${l.id} (${l.name}, ${l.bug}) is ACTIVE again — it was deactivated by spec ${l.spec} on ${l.at}. Nothing changed — tell the QA person.`);
            known.add(`${l.entity}/${l.id}`);
            log(`[cleanup] известен остатък ${l.entity}/${l.id} (${l.name}) — ${l.bug}: ${answer.message || 'отказано'}; оставен (${l.why})`);
            report.notes.push(`known leftover ${l.entity}/${l.id} (${l.name}) — ${l.bug}`);
        }
        // verification: nothing of the manifest may remain
        const leftovers: string[] = [];
        for (const entity of manifest.order)
            for (const record of manifest.entities[entity] || []) {
                const still = await superAdmin.read(entity, record.id);
                if (still && !persona(entity, still) && !known.has(`${entity}/${record.id}`)) leftovers.push(`${entity}/${record.id} (${record.name})`);
            }
        if (personasKept.length) log(`[cleanup] ${personasKept.length} тестов(и) потребител(и) на сюитата — пазят се, 100 ги преизползва: ${personasKept.join(', ')}`);
        // the test people of the suite still in the account (100 creates the missing)
        if (admin) {
            const left = (await admin.search<any>('user', {size: 200})).filter(u => isQaPersona(u?.email, activeTenant().userEmail)).length;
            report.notes.push(`test people of the suite in the account after the cleanup: ${left} (100 creates the missing)`);
        }
        if (leftovers.length)
            throw new Error(`[cleanup] ${leftovers.length} record(s) of the previous run are still there — remove them by hand before the run:\n${leftovers.slice(0, 20).join('\n')}`);
        // the support staff are still there: one gone is a STOP — said, never retried
        const at = new Date().toISOString();
        for (const person of staffBefore)
            if (!(await superAdmin.read('user', person.id)))
                throw new Error(`STOP — after the cleanup of ${at} a support staff person of the account (user ${person.id}) is gone. Not a record of the suite; nothing retried — tell the QA person before anything else runs.`);
        resetManifest();
        log(`[cleanup] account ${tenant.id}: demo data kept (${report.demoCountBefore}), manifest deleted ${report.manifestDeleted}, failed ${report.manifestFailed.length}`);
        for (const note of report.notes) log(`[cleanup] note: ${note}`);
        if (admin) await admin.dispose();
        return report;
    } finally {
        await superAdmin.dispose();
    }
}

/**
 * A spec's OWN records from an earlier run of the same spec — deleted before it creates them again, so a spec can be run
 * alone (`--only NNN`) without the whole chain's cleanup (002). By the manifest first, then by the suite's names in the
 * entity (`searchTerm`), as the account's administrator. Nothing else of the account is touched.
 */
export async function cleanupSpecRecords(api: ApiHelper, entity: string, spec: string, searchTerm: string, log: (line: string) => void = console.log): Promise<number> {
    let deleted = 0;
    const seen = new Set<string>();
    const byManifest = readManifest().entities[entity]?.filter(r => r.spec === spec) || [];
    const byName = (await api.search<any>(entity, {searchTerm, size: 200})).filter(r => typeof r?.name === 'string' && r.name.startsWith(searchTerm));
    for (const record of [...byManifest, ...byName]) {
        if (!record?.id || seen.has(record.id)) continue;
        seen.add(record.id);
        if (!(await api.read(entity, record.id))) continue;
        const answer = await api.remove(entity, record.id);
        if (!answer.ok && !answer.unconfirmed) throw new Error(`[cleanup ${spec}] ${entity} "${record.name}" (${record.id}) could not be removed: ${answer.message}`);
        if (answer.unconfirmed) { log(`[cleanup ${spec}] ${entity} "${record.name}" (${record.id}) — ${answer.message}`); continue; }
        deleted++;
    }
    forgetCreated(entity, spec);
    if (deleted) log(`[cleanup ${spec}] removed ${deleted} ${entity} record(s) of an earlier run`);
    return deleted;
}

const QA_GUEST_DOMAIN = '@hostify-qa.test';
const tagIdOf = (t: any): string => typeof t === 'string' ? t : String(t?.id ?? '');

/**
 * A listing tag that a reservation inherited from its listing cannot be removed („Can't remove an item with db relations“,
 * reason `hostify2-reservation`; the night of 2026-12-16, 110 in pass 2). Before a spec removes ITS tag, the tag is taken
 * off OUR reservations that hold it (the QA person, 2026-12-17) — through the API, only when every guard holds: guest
 * „QA …“ with an e-mail `@hostify-qa.test`, source Direct, nothing paid. A holder that is not ours, or a write that does not
 * take the tag off, is a STOP (nothing retried). Returns the number of reservations changed.
 */
/**
 * Before a spec removes ITS listing tag (the QA person, 2026-12-17 — the order: the tag off our listings while they are not
 * archived → off our reservations → the tag removed): our „QA …“ listings that are not archived give the tag back; an
 * ARCHIVED listing takes no change — when one still holds the tag, the tag is a known leftover of the next wipe and the
 * removal is NOT tried (a STOP that says so, nothing written).
 */
export async function untagOurListings(api: ApiHelper, tagId: string, spec: string, log: (line: string) => void = console.log): Promise<void> {
    const holds = (l: any) => (l?.tags || []).some((t: any) => tagIdOf(t) === tagId);
    const rows = (await api.search<any>('listing', {searchTerm: 'QA', size: 200})).filter(holds);
    const archived: string[] = [];
    for (const found of rows) {
        const l: any = await api.read('listing', found.id);
        if (!l || !holds(l)) continue;
        const at = new Date().toISOString();
        if (!/^QA /.test(String(l.name || '')))
            throw new Error(`STOP [cleanup ${spec}] listing ${l.id} holds the tag ${tagId} but is NOT ours at ${at}; nothing written.`);
        if (l.status === 'archived') { archived.push(`„${l.name}“ (${l.id})`); continue; }
        const res = await api.put('/listing', {id: l.id, tags: (l.tags || []).filter((t: any) => tagIdOf(t) !== tagId)});
        if (holds(await api.read('listing', l.id)))
            throw new Error(`STOP [cleanup ${spec}] the tag ${tagId} could not be taken off our listing „${l.name}“ (${l.id}) at ${at}: ${res.message || res.status}. Not retried.`);
        log(`[cleanup ${spec}] the tag ${tagId} taken off our listing „${l.name}“ (${l.id})`);
    }
    if (archived.length)
        throw new Error(`STOP [cleanup ${spec}] the tag ${tagId} is held by our ARCHIVED listing(s) ${archived.join(', ')} — an archived listing takes no change; a known leftover for the next wipe. The removal is not tried.`);
}

export async function untagOurReservations(api: ApiHelper, tagId: string, spec: string, log: (line: string) => void = console.log): Promise<number> {
    const direct = (await api.search<any>('reservationSource', {size: 50})).find(s => s.code === 'direct')?.id;
    const holds = (r: any) => [...(r?.listingTags || []), ...(r?.effectiveTags || [])].some(t => tagIdOf(t) === tagId);
    const holders: any[] = [];
    for (let page = 1; page <= 20; page++) {
        const rows = await api.search<any>('reservation', {searchTerm: 'QA', size: 200, page});
        holders.push(...rows.filter(holds));
        if (rows.length < 200) break;
    }
    let changed = 0;
    for (const found of holders) {
        const r: any = await api.read('reservation', found.id);
        if (!r || !holds(r)) continue;
        const at = new Date().toISOString();
        const failed = ([
            [/^QA /.test(String(r.guestName || r.guest?.name || '')), 'guest „QA …“'],
            [String(r.guestEmail || '').endsWith(QA_GUEST_DOMAIN), `guest ${QA_GUEST_DOMAIN}`],
            [!!direct && (r.source?.id || r.source) === direct, 'source Direct'],
            [Number(r.amountPaid?.value ?? r.amountPaid ?? 0) === 0, 'nothing paid']
        ] as [boolean, string][]).filter(([ok]) => !ok).map(([, what]) => what);
        if (failed.length)
            throw new Error(`STOP [cleanup ${spec}] reservation ${r.code || ''} (${r.id}) holds the tag ${tagId} but is NOT ours (${failed.join(', ')}) at ${at}; nothing written, nothing retried.`);
        const without = (list: any[] | undefined) => (list || []).filter(t => tagIdOf(t) !== tagId);
        const res = await api.put('/reservation', {id: r.id, listingTags: without(r.listingTags), effectiveTags: without(r.effectiveTags)});
        const after: any = await api.read('reservation', r.id);
        if (!res.success || holds(after))
            throw new Error(`STOP [cleanup ${spec}] the tag ${tagId} could not be taken off our reservation ${r.code || ''} (${r.id}) at ${at}: ${res.message || (res.success ? 'still held after the write' : `HTTP ${res.status}`)}. Not retried.`);
        log(`[cleanup ${spec}] the tag ${tagId} taken off our reservation ${r.code || ''} (${r.id}, inherited from its listing)`);
        changed++;
    }
    return changed;
}
