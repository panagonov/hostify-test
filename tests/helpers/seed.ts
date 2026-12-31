import {expect} from '@playwright/test';
import {ApiHelper} from './api';
import {rememberCreated, rememberKnownLeftover} from './state';
import {isoDateIn} from '../fixtures/test-data';

/**
 * Quick set-up through the API for the groups that do NOT test the form of a record (the QA person, 2026-11-26: a record
 * goes in through its form ONCE, in its own spec; every other group prepares what it needs here, tests, and cleans up).
 *
 * Every record is named „QA …“, registered with `rememberCreated` (the chain's cleanup in 002 knows it) and kept in
 * `this.made`, so the spec removes exactly its own records in `cleanup()` — never anything else of the account.
 *
 * The limits of the QA account (CLAUDE.md, „Full coverage“):
 * - a listing is made INACTIVE (`activate: false` — „Activate now (PMS Services ON)“ off), with no channel — ACTIVE only
 *   when a spec asks for it and checks it (240–250, variant A of the QA person, 2026-11-26);
 * - a guest has an e-mail of `@hostify-qa.test` only and NO phone (the QA person, 2026-12-22: the guest form rightly refuses a
 *   phone with the demo mark „.test“; only the specs that check the phone field write a fictional number through the form —
 *   +359000000…, without „.test“);
 * - a reservation is DIRECT (source Direct), unpaid, and its automations are switched OFF before anything else;
 * - a reservation is never deleted (the application refuses: −649 „cancel it instead“) — it is CANCELLED, and only
 *   when every guard holds: made by this spec, source Direct, guest `@hostify-qa.test`, nothing paid, automations off;
 *   a guard that fails is a STOP (nothing pressed, nothing retried);
 * - a listing is ARCHIVED and NEVER sent to DELETE (the QA person, 2026-12-29/30 — since 1.0.123 the server refuses an
 *   account's DELETE of a listing: „listing is a platform record — only superAdmin writes it“, and the rules forbid deleting a
 *   listing): the archived listing is a KNOWN LEFTOVER („обява не се трие — само супер администраторът“), recorded at once;
 *   002 only checks that it is still archived. A guest is removed; a removal refused because of the records the platform
 *   linked to it („db relations“) is a KNOWN LEFTOVER. Any other refusal is a STOP.
 */
export const QA_GUEST_DOMAIN = '@hostify-qa.test';

export interface Made {entity: string; id: string; name: string}
export interface Leftover {entity: string; id: string; name: string; why: string}

/** Why a listing of ours stays in the account: it is archived, never deleted (the QA person, 2026-12-29/30; 1.0.123 refuses an
 *  account's DELETE of a listing — „listing is a platform record — only superAdmin writes it“). */
export const LISTING_KEPT_BUG = 'без бъг — обява не се трие — само супер администраторът';
export const listingKeptWhy = (r: any): string => `status ${r?.status ?? '?'}${r?.archivedAt ? `, archivedAt ${r.archivedAt}` : ''}`;

/**
 * Archives OUR listing („QA …“) in the order the application allows — active → inactive → archived (1.0.43 refuses active →
 * archived: „This status change is not allowed.“) — every step CHECKED (the QA person, 2026-11-30), its tags taken off first
 * WHILE it is not archived (an archived listing takes no change and would keep a tag of 110 from being removed — the QA person,
 * 2026-12-17). Never a DELETE. A listing that is not ours, or that does not reach a status, is a STOP. Returns the record read
 * back (null when it is gone).
 */
export async function archiveOurListing(api: ApiHelper, id: string, name: string): Promise<any> {
    const at = new Date().toISOString();
    let was: any = await api.read('listing', id);
    if (!was) return null;
    const label = String(was.nickname || was.name || name || '');
    if (!label.startsWith('QA '))
        throw new Error(`STOP — listing ${id} („${label}“) is not ours (not „QA …“) at ${at}; nothing written. Not retried.`);
    if ((was?.tags || []).length && was?.status !== 'archived') {
        const put = await api.put('/listing', {id, tags: []});
        was = await api.read('listing', id);
        if ((was?.tags || []).length)
            throw new Error(`STOP — the tags of listing "${name}" (${id}) were not taken off at ${at}: ${put.message || put.status}. Not retried.`);
    }
    const steps = was?.status === 'archived' ? [] : was?.status === 'inactive' ? ['archived'] : ['inactive', 'archived'];
    let now: any = was;
    for (const to of steps) {
        const put = await api.put('/listing', {id, status: to});
        now = await api.read('listing', id);
        if (now?.status !== to)
            throw new Error(`STOP — listing "${name}" (${id}) did not become ${to} at ${at}: ${put.message || put.status || 'no answer'} (its status: ${now?.status ?? was?.status}). Not retried.`);
    }
    return now;
}

/** Money as the API answers it: `{value, currency}`. */
export const money = (m: any): number => Number(m?.value ?? m ?? 0);

export class Seed {
    readonly made: Made[] = [];
    private directId: string | null = null;
    /** A payment THIS spec recorded on its reservation (323: Record payment, cash) — the cancel guard accepts exactly it. */
    private recorded = new Map<string, number>();
    allowRecordedPayment(reservationId: string, amount: number) { this.recorded.set(reservationId, amount); }

    constructor(readonly api: ApiHelper, readonly spec: string) {}

    private remember(m: Made) {
        this.made.push(m);
        rememberCreated(m.entity, {id: m.id, name: m.name}, this.spec);
    }

    /** An inactive listing through the wizard's own call (`POST /listing/createListingWizard`, as Finish sends it). */
    /** `city`: another Bulgarian city than Sofia (254: the Calendar's City filter, the QA person 2026-12-22) — the address the
     *  wizard sends, the city's id in the form the platform gives Sofia (`<Name>_bg_<lat>_<lon>`) — the EXACT id of the platform's city
     *  record (GET /city/search): an unknown one is refused („Access denied“ — a city is the platform's, never made by a test). */
    async listing(nickname: string, opts: {price?: number; currency?: string; guests?: number; activate?: boolean; city?: {name: string; lat: number; lon: number}} = {}): Promise<any> {
        expect(nickname.startsWith('QA '), `a listing of the suite is named „QA …“: ${nickname}`).toBe(true);
        const res = await this.api.post('/listing/createListingWizard', {
            listing: {
                nickname,
                propertyType: {id: 'apartment', name: 'Apartment', code: 'apartment'},
                placeType: 'entireHome',
                listingType: 'standalone',
                tags: [],
                address: {
                    country: {id: 'bg', name_en: 'Bulgaria'},
                    city: opts.city ? {id: `${opts.city.name}_bg_${opts.city.lat}_${opts.city.lon}`, name_en: opts.city.name} : {id: 'Sofia_bg_42.69751_23.32415', name_en: 'Sofia'},
                    street: 'QA Street',
                    location: opts.city ? {lat: opts.city.lat, lon: opts.city.lon} : {lat: 42.69751, lon: 23.32415}
                },
                maxGuests: opts.guests ?? 2, bedrooms: 1, bathrooms: 1, amenities: [],
                checkInStart: '15:00', checkOutTime: '11:00', instantBookingMode: 'everyone',
                childrenAllowed: false, infantsAllowed: false, petsAllowed: false
            },
            ratePlan: {
                currency: opts.currency ?? 'eur', price: opts.price ?? 100, pricingModel: 'standard', maxOccupancy: opts.guests ?? 2,
                maxAdvancePeriod: 'P365D', prePreparationDays: 0, postPreparationDays: 0, ctaWeekdays: [], ctdWeekdays: []
            },
            rooms: [{name: 'Bedroom 1', roomType: 'bedroom', sortOrder: 1, beds: [{bedType: 'double', quantity: 1}]}],
            descriptions: [], photos: [],
            // ACTIVE only for the specs that need it (240–250: the dialog „Add reservation“ lists active listings only)
            activate: opts.activate === true,
            requireRatePlan: true
        });
        expect(res.success, `the listing "${nickname}" is created through the API: ${res.message || ''}`).toBe(true);
        // by the id the creation answered, else by the EXACT nickname page by page (2026-12-21: the account holds the demo
        // listings of the QA person — never „among the first 20“)
        const createdId = (res as any).data?.id;
        const found = (createdId ? await this.api.read<any>('listing', createdId) : null)
            || (await this.api.findExact<any>('listing', 'nickname', nickname))[0];
        expect(found?.id, `the listing "${nickname}" is readable after its creation`).toBeTruthy();
        this.remember({entity: 'listing', id: found.id, name: nickname});
        if (opts.activate) expect(found.status, `the listing "${nickname}" is active (activated on purpose)`).toBe('active');
        else expect(found.status, `the listing "${nickname}" is not active (Activate now is off)`).not.toBe('active');
        return found;
    }

    /** A guest of the suite: `QA …`, e-mail `@hostify-qa.test` only, no phone (the QA person, 2026-12-22). */
    async guest(firstName: string, lastName: string, email: string): Promise<any> {
        expect(email.endsWith(QA_GUEST_DOMAIN), `a guest of the suite has an e-mail of ${QA_GUEST_DOMAIN}: ${email}`).toBe(true);
        const name = `${firstName} ${lastName}`;
        expect(name.startsWith('QA '), `a guest of the suite is named „QA …“: ${name}`).toBe(true);
        const g = await this.api.must<any>('POST', '/guest', {firstName, lastName, name, email});
        expect(g.phone ?? null, `the guest „${name}“ has no phone`).toBeFalsy();
        this.remember({entity: 'guest', id: g.id, name});
        return g;
    }

    async directSource(): Promise<string> {
        if (!this.directId) {
            const direct = (await this.api.search<any>('reservationSource', {size: 50})).find(s => s.code === 'direct');
            expect(direct?.id, 'the reservation source Direct').toBeTruthy();
            this.directId = direct.id;
        }
        return this.directId!;
    }

    /** What the engine would charge (`POST /reservation/quote`) — the lines, the accommodation, the total. */
    async quote(listingId: string, checkIn: string, checkOut: string, adults = 2): Promise<any> {
        const q = await this.api.post('/reservation/quote', {listing: {id: listingId}, checkIn, checkOut, adults, children: 0, source: {id: await this.directSource()}});
        expect(q.success, `the quote of ${checkIn} → ${checkOut}: ${q.message || ''}`).toBe(true);
        return q.data;
    }

    /** A direct, unpaid reservation of our guest on our listing; its automations are switched off at once and checked. */
    async reservation(o: {listing: any; guest: any; inDays: number; nights: number; adults?: number}): Promise<any> {
        const checkIn = isoDateIn(o.inDays), checkOut = isoDateIn(o.inDays + o.nights);
        const res = await this.api.post('/reservation/manual', {
            listing: {id: o.listing.id}, status: 'accepted', checkIn, checkOut,
            adults: o.adults ?? 2, children: 0, infants: 0, pets: 0,
            guestName: o.guest.name, guest: {id: o.guest.id}, source: {id: await this.directSource()},
            automationsEnabled: false
        });
        expect(res.success, `the reservation ${checkIn} → ${checkOut} on "${o.listing.nickname}": ${res.message || ''}`).toBe(true);
        const r: any = res.data;
        this.remember({entity: 'reservation', id: r.id, name: `${r.code || 'reservation'} — ${o.guest.name}`});
        await this.automationsOff(r.id);
        return this.api.read('reservation', r.id);
    }

    /** A reservation THIS spec made through a form: registered as ours, its automations switched off and checked. */
    async adopt(id: string, name: string): Promise<any> {
        this.remember({entity: 'reservation', id, name});
        await this.automationsOff(id);
        return this.api.read('reservation', id);
    }

    /** Any other record THIS spec made (a form, an API call): registered as ours, removed by cleanup, newest first (group
     *  5, 2026-11-30: tasks, templates, teams, rules — a task goes before the reservation it belongs to). */
    adoptRecord(entity: string, id: string, name: string) {
        this.remember({entity, id, name});
    }

    /** A task of OUR listing (and reservation) through the API (group 5): open, in the future, no assignee unless given. */
    async task(o: {title: string; listing: any; reservation?: any; type?: string; priority?: string; startIn?: number; dueIn?: number; assignee?: string; template?: string; showOnCalendar?: boolean; cost?: number}): Promise<any> {
        // the body as the form sends it (look 2026-11-30, 1.0.43): relations {id, name}, the cost {value, currency}, base_type
        const body: any = {
            title: o.title, vertical_category: o.type || 'cleaning', priority: o.priority || 'medium', status: 'open',
            listing: {id: o.listing.id, name: o.listing.nickname || o.listing.name}, currency: 'eur', base_type: 'action', checklistSteps: [],
            calendarProjection: o.showOnCalendar !== false,
            // a full ISO time: a bare day is answered „Internal server error“ (1.0.43, 2026-11-30)
            start_date: `${isoDateIn(o.startIn ?? 20)}T00:00:00.000Z`, due_date: `${isoDateIn(o.dueIn ?? o.startIn ?? 20)}T00:00:00.000Z`
        };
        if (o.reservation) body.reservation = {id: o.reservation.id, name: o.reservation.code};
        if (o.assignee) body.assignee_user_id = {id: o.assignee};
        if (o.template) body.template = {id: o.template};
        if (o.cost !== undefined) body.cost = {value: o.cost, currency: 'eur'};
        const t: any = await this.api.must('POST', '/task', body);
        expect(t?.id, `the task "${o.title}" is created`).toBeTruthy();
        this.remember({entity: 'task', id: t.id, name: o.title});
        return this.api.read('task', t.id);
    }

    /**
     * A record of OURS that an EARLIER run registered (the manifest `.qa/created.json` or the known leftovers) — taken under this
     * Seed's guards so the chain's cleanup (002) can cancel / archive it like the spec that made it would have (the QA person,
     * 2026-12-30: RES-2026-00032 of a 402 trial stayed accepted, its listing active). Not written to the manifest again.
     */
    takeOver(entity: string, id: string, name: string) {
        if (!this.made.some(m => m.entity === entity && m.id === id)) this.made.push({entity, id, name});
    }

    /** A listing THIS spec made through a form (the wizard): registered as ours, so cleanup archives it. */
    adoptListing(id: string, name: string) {
        this.remember({entity: 'listing', id, name});
    }

    /** Switches the automations of OUR reservation off and checks it (a new reservation opens with them on). */
    async automationsOff(id: string): Promise<void> {
        let r: any = await this.api.read('reservation', id);
        if (r?.automationsEnabled !== false) {
            await this.api.put('/reservation', {id, automationsEnabled: false});
            r = await this.api.read('reservation', id);
        }
        if (r?.automationsEnabled !== false)
            throw new Error(`STOP — the automations of reservation ${id} could not be switched off (${new Date().toISOString()}); nothing else is done with it.`);
    }

    /**
     * Cancels OUR reservation — only when every guard holds (the QA person, 2026-11-26); a guard that fails is a STOP.
     * Returns the reservation as it is after the cancel.
     */
    async cancel(id: string, reason = 'QA cleanup'): Promise<any> {
        const r: any = await this.api.read('reservation', id);
        if (!r) return null;
        if (r.status === 'cancelled') return r;
        await this.mayCancel(id);
        const at = new Date().toISOString();
        const c = await this.api.post('/reservation/cancel', {id, cancelledBy: 'host', reason});
        if (!c.success) throw new Error(`STOP — the cancel of reservation ${r.code || ''} (${id}) was refused at ${at}: ${c.message || c.status}. Not retried.`);
        return this.api.read('reservation', id);
    }

    /** The guards before ANY cancel of a reservation — through the API or the page (the QA person, 2026-11-26); a guard
     *  that fails is a STOP (nothing pressed). */
    async mayCancel(id: string): Promise<void> {
        const r: any = await this.api.read('reservation', id);
        const at = new Date().toISOString();
        const guards: [boolean, string][] = [
            [this.made.some(m => m.entity === 'reservation' && m.id === id), 'made by this spec'],
            [(r.source?.id || r.source) === await this.directSource(), 'source Direct'],
            [String(r.guestEmail || '').endsWith(QA_GUEST_DOMAIN), `guest ${QA_GUEST_DOMAIN}`],
            [money(r.amountPaid) === 0 || money(r.amountPaid) === this.recorded.get(id), 'nothing paid (or only the payment this spec recorded)'],
            [r.automationsEnabled === false, 'automations off']
        ];
        const failed = guards.filter(([ok]) => !ok).map(([, what]) => what);
        if (failed.length)
            throw new Error(`STOP — reservation ${r.code || ''} (${id}) is NOT cancelled at ${at}: the guard(s) ${failed.join(', ')} do not hold. Nothing pressed, nothing retried.`);
    }

    /** Cancels / archives / removes what this spec made, newest first. Returns the known leftovers; throws a STOP otherwise. */
    async cleanup(): Promise<Leftover[]> {
        const leftovers: Leftover[] = [];
        for (const m of [...this.made].reverse()) {
            const at = new Date().toISOString();
            if (m.entity === 'reservation') {
                await this.cancel(m.id);
                // a reservation keeps a copy of its listing's tags and then blocks the tag's removal (QA-747): given back
                const r: any = await this.api.read('reservation', m.id);
                if ((r?.listingTags || []).length || (r?.effectiveTags || []).length) {
                    const put = await this.api.put('/reservation', {id: m.id, listingTags: [], effectiveTags: []});
                    const now: any = await this.api.read('reservation', m.id);
                    if ((now?.listingTags || []).length || (now?.effectiveTags || []).length)
                        throw new Error(`STOP — the tags of our reservation ${r.code || ''} (${m.id}) were not taken off at ${at}: ${put.message || put.status}. Not retried.`);
                }
                continue;
            }
            if (!(await this.api.read(m.entity, m.id))) continue;
            // a listing: ARCHIVED (every step checked) and NEVER sent to DELETE — a known leftover at once (the QA person,
            // 2026-12-29/30; 1.0.123 refuses an account's DELETE of a listing)
            if (m.entity === 'listing') {
                const now = await archiveOurListing(this.api, m.id, m.name);
                if (!now) continue;
                rememberKnownLeftover({entity: 'listing', id: m.id, name: m.name, bug: LISTING_KEPT_BUG, why: listingKeptWhy(now), spec: this.spec, at});
                leftovers.push({entity: 'listing', id: m.id, name: m.name, why: `${LISTING_KEPT_BUG} (${listingKeptWhy(now)})`});
                continue;
            }
            // remove() counts a record as removed only when it is read gone (the QA person, 2026-12-30/31): still there after the
            // server's ok → the STOP below; the read not answering → „опитано, непотвърдено“: a known leftover „мрежа, не се брои“
            // (remove() filed it), 002 removes it
            const gone = await this.api.remove(m.entity, m.id);
            if (gone.ok) continue;
            if (gone.unconfirmed) { leftovers.push({entity: m.entity, id: m.id, name: m.name, why: gone.message || 'опитано, непотвърдено — мрежа, не се брои'}); continue; }
            // the server's limit of requests (HTTP 429) is the network, not a refusal (the QA person, 2026-12-30): the record stays in
            // the manifest and 002 removes it — named in the report, never a STOP
            if (/HTTP 429|Too Many Requests/i.test(gone.message || '')) { leftovers.push({entity: m.entity, id: m.id, name: m.name, why: `${gone.message} — мрежа, не се брои; 002 го трие`}); continue; }
            // a tag is given back by the listings and reservations before it (their cleanup above): a relation left is a STOP
            if (/relation/i.test(gone.message || '') && m.entity !== 'listingTag') { leftovers.push({entity: m.entity, id: m.id, name: m.name, why: gone.message || ''}); continue; }
            throw new Error(`STOP — ${m.entity} "${m.name}" (${m.id}) could not be removed at ${at}: ${gone.message}. Not retried.`);
        }
        return leftovers;
    }
}

/** The known leftovers of a spec, named in its report (an annotation per record). */
export const reportLeftovers = (testInfo: {annotations: {type: string; description?: string}[]}, leftovers: Leftover[]) => {
    for (const l of leftovers)
        testInfo.annotations.push({type: 'известен остатък', description: l.entity === 'listing'
            ? `listing „${l.name}“ (${l.id}) — ${l.why}; архивирана, не се трие — 002 само проверява, че е още архивирана`
            : `${l.entity} „${l.name}“ (${l.id}) — ${l.why}; остава в списъка на създадените — 002 го опитва отново (отказ → известен остатък)`});
};
