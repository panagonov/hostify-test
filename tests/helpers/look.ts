import type {Page, Request} from '@playwright/test';

/**
 * A page that is only LOOKED at (group 5, 2026-11-30 — Automations, Task notification settings): every write is
 * refused in the browser and listed (PUT / PATCH / DELETE, a POST to an entity or to an action); the reads Hydra does
 * through POST, the sign-in and the person's own grid / dashboard settings pass (as in 118). Returns the list of what was refused.
 */
// + the reads of Reporting (group 6, 2026-12-01): the pivot's query and insights, a dashboard's data, the housekeeping view,
//   a reservation's automation runs, the reporting KPIs (the AI usage of the account stays empty while they are read)
// + 1.0.48 sends `POST /listing/airbnbLimitsListing` on every page — a read (118 counts it so since 2026-11-24); missing
//   here, it failed 8 looks of the night of 2026-12-01 (QA-598…608, declined „грешка в теста“, the QA person 2026-12-02)
// + the menu's reads on every Settings page (the look of 2026-12-01, group 7): the mailbox status, the AI's unanswered
//   count and the AI usage summary — `inboxThread/mailboxStatus`, `inboxAiRun/unanswered`, `aiUsage/summary`
// + 1.0.57 the AI credit (look of 2026-12-08, v1.0.62): every page asks `assistant/credit` ({blocked}), Settings › AI usage reads
//   `aiCredit/mine` (the balance) and `aiWork/list` — reads; refused, they failed every look's console
// + Document categories › Schema view reads a category's schema: `document/loadDocumentSchema` (1.0.63)
// + the Unified inbox asks which ways a reply can go: `inboxThread/sendMethods` (the look of 2026-12-09, v1.0.63 — Channel / Email / SMS)
// + Reporting › Reviews reads the listings' Airbnb quality: `review/quality` (1.0.102; the look of 2026-12-22 — refused, it showed
//   „The quality of the listings could not be loaded“ in 404)
// appliance/guideOfPlace (1.0.69): the listing's Guest guide tab reads its guide by POST {"listing":{"id":…}} — captured blocked 2026-12-11
const READS_BY_POST = /^\/(document\/loadDocumentSchema|assistant\/credit|aiCredit\/mine|aiWork\/list|user\/(login|logout|refreshToken)|userEvent|gridDecorator|gridCustomField|dashboardDecorator|sharedGridView|summary|security\/(session|accounts|consolidatedActivity)|inboxThread\/(inbox|mailboxStatus|sendMethods)|inboxAiRun\/unanswered|aiUsage\/summary|listing\/airbnbLimitsListing|review\/(channels|stats|quality)|automationApp\/state|appliance\/guideOfPlace|pivotModel\/(query|insights|fields|meta)|dashboardDefinition\/data|task\/housekeepingView|automationRun\/forReservation|reporting\/\w+)\b|\/(search|select|lookup|export\w*)(\?|$)/i;
/** The menu's counter of a section marked as read when its page opens — exactly `PUT /notification {"index":"<section>"}`. */
const COUNTER_READ = (method: string, path: string, body: string | null) => method === 'PUT' && path === '/notification' && /^\{"index":"\w+"\}$/.test((body || '').replace(/\s/g, ''));

export async function refuseWrites(page: Page): Promise<string[]> {
    const refused: string[] = [];
    await page.route('**/api/**', route => {
        const r: Request = route.request();
        if (r.method() === 'GET' || r.method() === 'HEAD' || r.method() === 'OPTIONS') return route.fallback();
        const p = r.url().split('/api')[1]?.split('?')[0] || '';
        if (r.method() === 'POST' && READS_BY_POST.test(p)) return route.fallback();
        if (COUNTER_READ(r.method(), p, r.postData())) return route.fallback();
        // 1.0.76: the app asks the assistant's attachments by itself at every start — `POST /assistant/attachments` with an EMPTY
        // body `{}` (like /assistant/credit); seen 2026-12-11 (captured blocked: body {}). Only the empty body passes — an
        // attachment sent to the assistant is never a read (the AI: look, never act)
        if (r.method() === 'POST' && p === '/assistant/attachments' && (r.postData() || '').replace(/\s/g, '') === '{}') return route.fallback();
        // 1.0.69: the rental agreement template's form reads its placeholders — `POST /rentalAgreementTemplate/agreementPlaceholders`
        // with an EMPTY body `{}` (captured blocked 2026-12-11); only the empty body passes
        if (r.method() === 'POST' && p === '/rentalAgreementTemplate/agreementPlaceholders' && (r.postData() || '').replace(/\s/g, '') === '{}') return route.fallback();
        // the person's own grid / dashboard / pivot settings (any method) — not the account's data
        if (/^\/(gridDecorator|gridCustomField|sharedGridView|dashboardDecorator|pivotDecorator|userUiState)\b/i.test(p)) return route.fallback();
        refused.push(`${r.method()} ${p}`);
        return route.abort('blockedbyclient');
    });
    return refused;
}
