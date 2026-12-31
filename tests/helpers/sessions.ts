import {ApiHelper} from './api';

/**
 * One API session per person for the whole spec (the QA person, 2026-12-30/31 — „обща сесия на спек“): before, every test
 * signed in again for `adminApi` / `superAdminApi` and again for each person whose grids it put back — about 350 sign-ins in a
 * pass of 36 specs, and the server's limit (HTTP 429) answered one burst on 2026-12-30. Now a person signs in through the API
 * ONCE per spec (the runner starts Playwright per spec, so the process is the spec); a refused token (401) is renewed once by
 * ApiHelper itself. The sign-in through the FORM stays in every test, as a person does it.
 *
 * `dispose()` of a shared session does nothing; `closeSharedSessions()` closes them at the spec's end (fixtures.ts). A helper
 * that needs a FRESH sign-in answer (ThemeSwitch reads the profile the login returns) keeps `ApiHelper.login`.
 */
const pool = new Map<string, Promise<ApiHelper>>();

export function sharedSession(email: string, password: string): Promise<ApiHelper> {
    const key = email.trim().toLowerCase();
    let session = pool.get(key);
    if (!session) {
        session = ApiHelper.login(email, password).then(api => api.markShared());
        pool.set(key, session);
        // a refused sign-in is not kept: the next request tries again
        session.catch(() => pool.delete(key));
    }
    return session;
}

export async function closeSharedSessions(): Promise<void> {
    const all = [...pool.values()];
    pool.clear();
    for (const s of all) await (await s.catch(() => null))?.disposeShared().catch(() => undefined);
}
