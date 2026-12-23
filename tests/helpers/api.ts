import {request, type APIRequestContext} from '@playwright/test';
import {CONFIG} from './env';
import {forbiddenAction} from './channel-guard';
import {maskedError} from './secrets';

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

    private constructor(
        private readonly ctx: APIRequestContext,
        readonly token: string,
        readonly user: {id: string; name?: string; email?: string; role?: any; tenant?: any; [key: string]: any}
    ) {}

    static async login(email: string, password: string): Promise<ApiHelper> {
        const ctx = await request.newContext();
        // a network error's call log is masked: no password or token in a report (the QA person, 2026-12-04)
        const res = await ctx.post(`${CONFIG.apiUrl}/user/login`, {data: {email, password}}).catch(e => { throw maskedError(e, [password]); });
        const body = await res.json().catch(() => ({}));
        if (!body?.success || !body?.data?.token) {
            await ctx.dispose();
            throw new Error(`API login failed for ${email}: HTTP ${res.status()} ${body?.message || ''}`.trim());
        }
        const api = new ApiHelper(ctx, body.data.token, body.data.user);
        if (body.version) api.version = String(body.version);
        return api;
    }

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

    /** DELETE /<entity>?id= → true when the server removed it (or it was already gone). */
    /** `reason`: what the server names as the relation that keeps the record (`-7 Can't remove an item with db relations`,
     *  e.g. `hostify-notification`, `hostify-address`) — known leftovers are filed by it (cleanup.ts). */
    async remove(entity: string, id: string): Promise<{ok: boolean; message?: string; reason?: string}> {
        const res: any = await this.delete(`/${entity}`, {id});
        if (res.success || res.status === 404) return {ok: true};
        const reason = res.reason ?? res.data?.reason ?? res.error?.reason;
        return {ok: false, message: res.message || `HTTP ${res.status}`, ...(reason ? {reason: String(reason)} : {})};
    }

    async dispose() {
        await this.ctx.dispose();
    }
}
