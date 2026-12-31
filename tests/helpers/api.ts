import {request, type APIRequestContext} from '@playwright/test';
import {CONFIG} from './env';
import {forbiddenAction} from './channel-guard';
import {maskedError} from './secrets';
import {readManifest, rememberKnownLeftover} from './state';

/** The bug of a known leftover whose removal the server answered ok but the read after it did not answer (the QA person,
 *  2026-12-31): the network, never the test's failure nor a STOP; 002 removes it. */
export const NETWORK_LEFTOVER = 'мрежа, не се брои';

export interface ApiAnswer<T = any> {
    success?: boolean
    data?: T
    count?: number
    message?: string
    error?: number
    status: number
    [key: string]: any
}

/**
 * Thin client of the Hydra REST API, signed in as one user (POST /user/login → bearer token). Used for SETUP and
 * VERIFICATION only — the journeys themselves go through the forms. No `x-demo-data` header (removed 2026-12-21, as in
 * playwright.config.ts): a record created here is the suite's, not a demo record.
 */
export class ApiHelper {
    /** The application's version, as the last answer reported it (every Hydra answer carries `version`). */
    version = '';
    /** Sign-ins through the API in this process (one spec — the runner starts Playwright per spec): written at the spec's end. */
    static logins = 0;
    /** Kept in memory only, to sign in again when the server refuses the token (401) — never written anywhere. */
    private credentials: {email: string; password: string} | null = null;
    /** A session shared by the whole spec (sessions.ts): `dispose()` leaves it open; the spec's end closes it. */
    private shared = false;

    private constructor(
        private readonly ctx: APIRequestContext,
        public token: string,
        public user: {id: string; name?: string; email?: string; role?: any; tenant?: any; [key: string]: any}
    ) {}

    static async login(email: string, password: string): Promise<ApiHelper> {
        ApiHelper.logins++;
        const ctx = await request.newContext();
        // a network error's call log is masked: no password or token in a report (the QA person, 2026-12-04)
        const res = await ctx.post(`${CONFIG.apiUrl}/user/login`, {data: {email, password}}).catch(e => { throw maskedError(e, [password]); });
        const body = await res.json().catch(() => ({}));
        if (!body?.success || !body?.data?.token) {
            await ctx.dispose();
            throw new Error(`API login failed for ${email}: HTTP ${res.status()} ${body?.message || ''}`.trim());
        }
        const api = new ApiHelper(ctx, body.data.token, body.data.user);
        api.credentials = {email, password};
        if (body.version) api.version = String(body.version);
        return api;
    }

    /** A new token for the same person, on the same context — only after the server refused the token (401). False when the
     *  sign-in itself is refused (a person deactivated on purpose keeps the refusal the test expects). */
    private async relogin(): Promise<boolean> {
        if (!this.credentials) return false;
        ApiHelper.logins++;
        const {email, password} = this.credentials;
        const res = await this.ctx.post(`${CONFIG.apiUrl}/user/login`, {data: {email, password}}).catch(e => { throw maskedError(e, [password, this.token]); });
        const body = await res.json().catch(() => ({}));
        if (!body?.success || !body?.data?.token) return false;
        this.token = body.data.token;
        this.user = body.data.user;
        return true;
    }

    /** Marks the session as shared by the spec (sessions.ts). */
    markShared(): this { this.shared = true; return this; }

    /** Whether the credentials are accepted — no session is kept. */
    static async canLogin(email: string, password: string): Promise<boolean> {
        try {
            const api = await ApiHelper.login(email, password);
            await api.dispose();
            return true;
        } catch {
            return false;
        }
    }

    async call<T = any>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<ApiAnswer<T>> {
        // channels and plugins: look, never act; the plan and the payment: never — absolute (channel-guard.ts)
        const forbidden = forbiddenAction(method, `${CONFIG.apiUrl}${path}`, body, true);
        if (forbidden)
            throw new Error(`STOP — ${method} ${path} is a ${forbidden}; the suite never sends it (${new Date().toISOString()}).`);
        // one session for the whole spec (the QA person, 2026-12-31): the token lives 24 h, a refused one (401 „Invalid token“)
        // is renewed ONCE by signing in again, and the request sent again
        const first = await this.send<T>(method, path, body);
        if (first.status !== 401 || !this.credentials || !(await this.relogin())) return first;
        return this.send<T>(method, path, body);
    }

    private async send<T = any>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<ApiAnswer<T>> {
        // Playwright's error of a failed request (socket hang up, a timeout) prints the call log WITH the headers — the
        // token is masked before the error goes anywhere (the QA person, 2026-12-04: QA-644 printed it)
        const res = await this.ctx.fetch(`${CONFIG.apiUrl}${path}`, {
            method,
            headers: {Authorization: `Bearer ${this.token}`, 'Content-Type': 'application/json'},
            // creating an account seeds its defaults through the CRUD (tens of seconds)
            timeout: method === 'POST' && path === '/tenant' ? 120_000 : 60_000,
            ...(body !== undefined ? {data: body} : {})
        }).catch(e => { throw maskedError(e, [this.token]); });
        const json = await res.json().catch(() => ({}));
        if (json && typeof json === 'object' && json.version) this.version = String(json.version);
        return {...(json && typeof json === 'object' ? json : {raw: json}), status: res.status()};
    }

    get<T = any>(path: string, query: Record<string, string | number | boolean> = {}) {
        const qs = new URLSearchParams(Object.entries(query).map(([k, v]) => [k, String(v)])).toString();
        return this.call<T>('GET', qs ? `${path}?${qs}` : path);
    }

    post<T = any>(path: string, body: unknown) { return this.call<T>('POST', path, body); }

    put<T = any>(path: string, body: unknown) { return this.call<T>('PUT', path, body); }

    delete<T = any>(path: string, query: Record<string, string> = {}) {
        const qs = new URLSearchParams(query).toString();
        return this.call<T>('DELETE', qs ? `${path}?${qs}` : path);
    }

    /** A write that must succeed — returns `data`, throws with the server's message otherwise. */
    async must<T = any>(method: 'POST' | 'PUT', path: string, body: unknown): Promise<T> {
        const res = await this.call<T>(method, path, body);
        if (!res.success) throw new Error(`${method} ${path} failed (${res.status}): ${res.message || JSON.stringify(res).slice(0, 400)}`);
        return res.data as T;
    }

    /** GET /<entity>/search → the rows (at most `size`, default 50). */
    async search<T = any>(entity: string, query: Record<string, string | number | boolean> = {}): Promise<T[]> {
        const res = await this.get<T[]>(`/${entity}/search`, {size: 50, ...query});
        return Array.isArray(res.data) ? res.data : [];
    }

    /**
     * Every record whose `field` is EXACTLY `value` (the QA person, 2026-12-21): the search goes page by page (100 a page,
     * `page` = 1, 2, …) until the pages end — never „among the first 20 / 50 / 200“, since the account holds the QA person's
     * demo data and a search finds every word of the term. `maxPages` bounds it (20 pages = 2 000 rows).
     */
    async findExact<T = any>(entity: string, field: string, value: string, query: Record<string, string | number | boolean> = {}, maxPages = 20): Promise<T[]> {
        const hits: T[] = [];
        const seen = new Set<string>();
        for (let page = 1; page <= maxPages; page++) {
            const rows = await this.search<any>(entity, {searchTerm: value, ...query, size: 100, page});
            for (const r of rows) if (r?.[field] === value && !seen.has(String(r.id))) { seen.add(String(r.id)); hits.push(r); }
            if (rows.length < 100) break;
        }
        return hits;
    }

    /** GET /<entity>/search → the exact count the server reports for the query. */
    async count(entity: string, query: Record<string, string | number | boolean> = {}): Promise<number> {
        const res = await this.get<any[]>(`/${entity}/search`, {size: 1, ...query});
        if (typeof res.count === 'number') return res.count;
        return Array.isArray(res.data) ? res.data.length : 0;
    }

    /** GET /<entity>?id= → the record, or null when it does not exist (or may not be read). */
    async read<T = any>(entity: string, id: string): Promise<T | null> {
        const res = await this.get<T>(`/${entity}`, {id});
        const data: any = res.success ? res.data : null;
        // a missing record answers success with an empty body (itemNotFound), not an error
        return data && typeof data === 'object' && (data.id || data._id) ? (data as T) : null;
    }

    /**
     * DELETE /<entity>?id= — counted as removed ONLY after a read back (the QA person, 2026-12-30/31; CLAUDE.md → „Deleted /
     * archived / cancelled“ only after a read back):
     * - the server REFUSES (a relation, a right, HTTP …) → returned as it is, `ok: false`; `reason`: what the server names as the
     *   relation that keeps the record (`-7 Can't remove an item with db relations`, e.g. `hostify-notification`) — known
     *   leftovers are filed by it (cleanup.ts), as before;
     * - the server says OK (success, or 404) → the record is read by its id, up to 4 times (0, 1, 2, 4 s): read gone → `ok: true`;
     *   STILL THERE → `ok: false, stillThere: true` and a „STOP — …“ message (the QA person: „СТОП само ако сървърът е казал
     *   „ок“, а записът още е там“); the read itself not answering → `ok: false, unconfirmed: true` („опитано, непотвърдено“):
     *   filed here as a KNOWN LEFTOVER „мрежа, не се брои“ (NETWORK_LEFTOVER) that 002 removes — never the test's failure, never a
     *   STOP (the QA person, 2026-12-31); every caller lets it pass (`!x.ok && !x.unconfirmed`).
     */
    async remove(entity: string, id: string): Promise<{ok: boolean; message?: string; reason?: string; stillThere?: boolean; unconfirmed?: boolean}> {
        const res: any = await this.delete(`/${entity}`, {id});
        if (!(res.success || res.status === 404)) {
            const reason = res.reason ?? res.data?.reason ?? res.error?.reason;
            return {ok: false, message: res.message || `HTTP ${res.status}`, ...(reason ? {reason: String(reason)} : {})};
        }
        let last = '';
        for (const wait of [0, 1_000, 2_000, 4_000]) {
            if (wait) await new Promise(r => setTimeout(r, wait));
            const back: any = await this.get(`/${entity}`, {id}).catch((e: any) => ({success: false, status: 0, message: String(e?.message || e)}));
            const data = back.success ? back.data : null;
            if (data && typeof data === 'object' && (data.id || data._id)) { last = 'still there'; continue; }
            // a missing record answers success with an empty body (itemNotFound) — as read() — or 404
            if (back.success || back.status === 404) return {ok: true};
            last = `the read answered ${back.status}${back.message ? ` ${String(back.message).slice(0, 120)}` : ''}`;
        }
        if (last === 'still there')
            return {ok: false, stillThere: true, message: `STOP — the server answered that ${entity} ${id} was removed, but it is still there (read back 4 times in 7 s)`};
        const message = `опитано, непотвърдено — мрежа, не се брои: the remove of ${entity} ${id} answered ok, the read after it did not (${last}); a known leftover, 002 removes it`;
        const listed = readManifest().entities[entity]?.find(r => r.id === id);
        rememberKnownLeftover({entity, id, name: listed?.name || `${entity}/${id}`, bug: NETWORK_LEFTOVER, why: last, spec: listed?.spec || '', at: new Date().toISOString()});
        return {ok: false, unconfirmed: true, message};
    }

    /** Closes the session — a shared one (sessions.ts) stays open for the rest of the spec. */
    async dispose() {
        if (this.shared) return;
        await this.ctx.dispose();
    }

    /** Closes a shared session at the spec's end (sessions.ts only). */
    async disposeShared() {
        this.shared = false;
        await this.ctx.dispose();
    }
}
