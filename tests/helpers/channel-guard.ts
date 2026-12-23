import {messageToOthers} from './message-guard';
/**
 * The network guard (the file keeps its first name). Channels and plugins: look, never act — an ABSOLUTE rule (the QA person, 2026-11-12; 2026-11-27 after 1.0.32, where
 * Synchronise, Push update and a new mapping or markup really reach the channel). Every write a channel action makes is
 * refused here, whoever tries it — the browser of a test (fixtures.ts aborts the request and fails the test with a STOP)
 * or the API helper (api.ts refuses to send it). Reads (GET) are never touched.
 *
 * The list is taken from the client's own API (1.0.35): the channel engine, the channel commands (pushUpdate, fullSync,
 * pullListings, publish, unlist, pullReservations, retrySync …), a channel account's Sync now, the mappings (channel
 * listings, properties, rate plans, promotions, availability periods), sync accounts and calendars, a plugin's operations,
 * install and enable, the import of a listing from a channel's link, the hand-over of a listing, and any write to a
 * plugin's own host.
 */
const CHANNEL_WRITES: RegExp[] = [
    /\/api\/channel(\/|\?|$)/i,
    /\/api\/channelAccount(\/|\?|$)/i,
    /\/api\/channelCommand(\/|\?|$)/i,
    /\/api\/channelListing(\/|\?|$)/i,
    /\/api\/channelListingPromotion(\/|\?|$)/i,
    /\/api\/channelProperty(\/|\?|$)/i,
    /\/api\/channelRatePlan(\/|\?|$)/i,
    /\/api\/channelAvailabilityPeriod(\/|\?|$)/i,
    /\/api\/channelClaim(\/|\?|$)/i,
    /\/api\/engine\/pushCalendarUpdate/i,
    /\/api\/syncAccount(\/|\?|$)/i,
    /\/api\/syncActivity\/retrySyncActivity/i,
    /\/api\/syncCalendar\//i,
    /\/api\/reservation\/channel\//i,
    /\/api\/listing\/importListingFromUrl/i,
    /\/api\/listing\/handOverManagementListing/i,
    /\/api\/bookingApiClient\/hostingSync/i,
    /\/api\/amenity\/importChannelCodes/i,
    /\/api\/complianceConnection\/pullListings/i,
    /\/api\/partner\/(executePartnerOperation|installPartnerDriver|uninstallPartnerDriver|publishPartnerApp|registerPartnerApp)/i,
    /\/api\/partnerEnabled(\/|\?|$)/i,
    /\/api\/partnerOperation(\/|\?|$)/i,
    /\/api\/paymentProcessorAccount\/connect/i,
    // a plugin's own host (the channel plugins, the plugin apps) — since 1.0.87 (next.hostify.com) every plugin is
    // `https://next-<plugin>.server-0ec.workers.dev/` (the look of 2026-12-16: 60+ hosts, the pages read only GET /logo.*): writes refused
    /^https:\/\/[\w.-]+\.workers\.dev\//i,
    /^https:\/\/hostify-apps\.bioseek\.eu\//i
];

/**
 * The plan, the payment and the subscription: never (the QA person, 2026-11-18; 2026-11-30 after 1.0.43, whose Settings ›
 * Billing › „Change plan“ picks a plan and PAYS for it). The actions of the account's bill and billing profile, taken from
 * the 1.0.43 client (hostifyBilling 1.9.0): choose a plan, pay, confirm a payment, charge, PayPal, issue / recalculate /
 * set the status of a bill, a credit note, the cards (setup, attach, confirm, primary, remove), auto-charge, cancel, the
 * billing profile's save and every create / change / delete of these records. The page's READS stay allowed
 * (`POST /hostifyBill/mine`, the searches, `offeredPlans`, the PDF).
 */
const BILLING_WRITES: RegExp[] = [
    /\/api\/hostifyBill\/(choosePlan|pay|payAll|confirmPayment|chargePending|paypalOrder|paypalCapture|issueNow|recalc|setStatus|creditNote)\b/i,
    /\/api\/hostifyBillingProfile\/(attachCard|setupCard|confirmCard|primaryCard|removeCard|autoCharge|cancelRequest|saveMine)\b/i,
    /\/api\/hostifyBillingItem\/(build|rebuild)\b/i,
    /\/api\/hostifyBill(ingProfile|ingItem|ingRule|ingSettings)?(\?|$)/i
];

const isWrite = (method: string): boolean => !['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase());

/** True when a request is a channel / plugin ACTION (a write) — never allowed in the QA account. */
export const isChannelAction = (method: string, url: string): boolean => isWrite(method) && CHANNEL_WRITES.some(r => r.test(url));

/** True when a request chooses a plan, pays or changes the account's billing — never allowed in the QA account. */
export const isBillingAction = (method: string, url: string): boolean => isWrite(method) && BILLING_WRITES.some(r => r.test(url));

/**
 * The automation apps of Automations hub (`automationApp`, 1.0.43): only „Automated Tasks“ may be installed and
 * uninstalled, and only by the API helper with `{appKey: 'autoTasks'}` (the QA person, 2026-11-30 — spec 335). Any other
 * app, any other write to `automationApp`, and every install from the browser (a tile is never clicked) is refused.
 */
const AUTOMATION_APP_WRITE = /\/api\/automationApp(\/(install|uninstall))?(\?|$)/i;
const isAutomationAppAction = (method: string, url: string, body?: unknown, fromApi = false): boolean => {
    if (!isWrite(method) || !AUTOMATION_APP_WRITE.test(url)) return false;
    if (!fromApi || !/\/automationApp\/(install|uninstall)/i.test(url)) return true;
    const key = typeof body === 'string' ? (() => { try { return JSON.parse(body)?.appKey; } catch { return undefined; } })() : (body as any)?.appKey;
    return key !== 'autoTasks';
};

/**
 * „Sign in with Google“ (1.0.46/47): the sign-in page loads Google's button — `accounts.google.com/gsi/client`, `/gsi/style`,
 * `/gsi/button` and its font from `fonts.gstatic.com` (the look of 2026-12-01: nothing else), Google Fonts by GET
 * (`fonts.googleapis.com`, `fonts.gstatic.com` — the report pages) and Google Maps by GET (`maps.googleapis.com` with its
 * place / geocode search, `maps.gstatic.com` — the listing pages, the wizard). That is ALL a test lets reach
 * Google (the QA person, 2026-12-01): every other request to a Google host, and any write of the app's own Google sign-in,
 * is refused — the button is never pressed.
 */
const GOOGLE_HOST = /^https?:\/\/([a-z0-9-]+\.)*(google\.com|googleapis\.com|gstatic\.com|googleusercontent\.com)(:\d+)?\//i;
// + Google Fonts, GET only (the QA person, 2026-12-01): the report pages of Reports load their fonts from fonts.googleapis.com
// + Google Maps, GET only (the QA person, 2026-12-01 evening): the listing pages and the wizard (211) load the map, its tiles
//   and search an address — maps.googleapis.com (the script, /maps/api/place, /maps/api/geocode, /maps/vt) and maps.gstatic.com;
//   reads only. Any other request to Google, and any request that is not a GET, stays a STOP.
// + the button's own style and script from `https://ssl.gstatic.com/_/gsi/…`, GET only (the QA person, 2026-12-16: Google moved
//   them there — `…/_/gsi/_/ss/…credential_button_library`, `…/_/gsi/_/js/…credential_button_library`); nothing else of ssl.gstatic.com
const GOOGLE_BUTTON = /^https:\/\/(accounts\.google\.com\/gsi\/(client|style|button)([?#/]|$)|ssl\.gstatic\.com\/_\/gsi\/|fonts\.gstatic\.com\/|fonts\.googleapis\.com\/|maps\.googleapis\.com\/|maps\.gstatic\.com\/)/i;
const APP_GOOGLE_SIGN_IN = /\/api\/[^?]*google/i;
export const isGoogleSignIn = (method: string, url: string): boolean =>
    (GOOGLE_HOST.test(url) && !(method.toUpperCase() === 'GET' && GOOGLE_BUTTON.test(url))) || (isWrite(method) && APP_GOOGLE_SIGN_IN.test(url));

/**
 * Reports (Other features › Reporting › Reports, 1.0.47): a report run is only a DRAFT (the QA person, 2026-12-01) — never
 * approved, distributed to its recipients, nor generated. Refused: `/reportRun/approve|distribute|recordDistributionEvent|generate`
 * and a write of a report run with the status approved / distributed / inReview.
 */
const REPORT_RUN_ACTION = /\/api\/reportRun\/(approve|distribute|recordDistributionEvent|generate)\w*/i;
const REPORT_RUN_WRITE = /\/api\/reportRun\/?(\?|$)/i;
export const isReportRunAction = (method: string, url: string, body?: unknown): boolean => {
    if (!isWrite(method)) return false;
    if (REPORT_RUN_ACTION.test(url)) return true;
    if (!REPORT_RUN_WRITE.test(url)) return false;
    const text = typeof body === 'string' ? body : JSON.stringify(body ?? '');
    return /"status"\s*:\s*"(approved|distributed|inReview)"/i.test(text);
};

/**
 * Reviews (group 7, the QA person 2026-12-01): only INTERNAL reviews are written — nothing reaches a channel and nothing is
 * sent. Refused: any action that sends, publishes or suggests a reply (`/review/(reply|publish|sendReply|suggestReply|…)`,
 * the AI's suggestion included), and a write of a review whose channel is not `internal` (in the browser and the API helper).
 * The host's reply typed into OUR internal review is saved by the review's own write (`PUT /review`, channel internal) — allowed.
 */
const REVIEW_ACTION = /\/api\/review\/(reply|publish|sendReply|suggestReply|postReply|respond|aiReply|generateReply)\w*/i;
const REVIEW_WRITE = /\/api\/review\/?(\?|$)/i;
export const isReviewOut = (method: string, url: string, body?: unknown): boolean => {
    if (!isWrite(method)) return false;
    if (REVIEW_ACTION.test(url)) return true;
    if (!REVIEW_WRITE.test(url) || method.toUpperCase() === 'DELETE') return false;
    const text = typeof body === 'string' ? body : JSON.stringify(body ?? '');
    const m = text.match(/"channel"\s*:\s*"([^"]*)"/i);
    return !!m && m[1].toLowerCase() !== 'internal';
};

/**
 * Settings › Recycle bin (Other features › Settings, 1.0.84; the QA person, 2026-12-15): look only — never Restore, Delete
 * permanently or Empty bin. Restore and Empty are GET requests in the client (`/recycleBin/restoreFromRecycleBin`,
 * `/recycleBin/emptyRecycleBin`), so they are refused whatever the method; a DELETE of a bin entry is refused too. Reading the
 * bin (`/recycleBin/search`, `GET /recycleBin?id=`) is allowed.
 */
const RECYCLE_BIN_ACTION = /\/api\/recycleBin\/(restore|empty)\w*/i;
const RECYCLE_BIN_ENTRY = /\/api\/recycleBin\/?(\?|$)/i;
export const isRecycleBinAction = (method: string, url: string): boolean =>
    RECYCLE_BIN_ACTION.test(url) || (RECYCLE_BIN_ENTRY.test(url) && method.toUpperCase() !== 'GET');

/**
 * The Google button's own logs, sent by Google's button script itself when the sign-in page or the sign-in window loads —
 * nobody pressed anything. Refused like everything of Google, but SILENTLY: recorded in the report as „блокирана, очаквана“,
 * never a STOP and never an error (tests/helpers/fixtures.ts, console.ts):
 * - `accounts.google.com/gsi/log` (the trial of 401, 2026-12-01);
 * - ONLY `POST https://play.google.com/log` (the QA person, 2026-12-03: seen in 103, 111, 206 and 220 when the session's sign-in
 *   window opened). Any other request to play.google.com, and any other non-GET to Google, stays a STOP;
 * - ONLY `POST https://maps.googleapis.com/$rpc/google.internal.maps.mapsjs.v1.MapsJsInternalService/GetViewportInfo` (the QA
 *   person, 2026-12-16: the map of Listings › a listing › Info sends it by itself when it is drawn, 1.0.86) — exactly that address;
 *   any other non-GET to maps.googleapis.com stays a STOP.
 * `method` unknown (a console record of a failed request) → the URL alone decides; the guard has already judged the method.
 */
export const isGoogleButtonLog = (url: string, method?: string): boolean =>
    /^https:\/\/accounts\.google\.com\/gsi\/log([?#]|$)/i.test(url)
    || (/^https:\/\/play\.google\.com\/log([?#]|$)/i.test(url) && (method === undefined || method.toUpperCase() === 'POST'))
    || (url.split(/[?#]/)[0] === MAPS_VIEWPORT_INFO && (method === undefined || method.toUpperCase() === 'POST'));

/** The one map request „блокирана, очаквана“ (the QA person, 2026-12-16) — compared EXACTLY, without its query. */
export const MAPS_VIEWPORT_INFO = 'https://maps.googleapis.com/$rpc/google.internal.maps.mapsjs.v1.MapsJsInternalService/GetViewportInfo';

/** QA-577: the console line of the Google sign-in frame, word for word (1.0.47). A new wording is added HERE, for QA-577 alone. */
export const QA_577_TEXT = `Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The violation has been logged, but no further action has been taken.`;
const GOOGLE_FRAME_REPORT = /^https:\/\/csp\.withgoogle\.com\/csp\/frame-ancestors\/[0-9a-f]+$/i;

/**
 * QA-577, the Google button's frame (the QA person, 2026-12-11: „like the button's logs“): recorded „блокирана, очаквана“,
 * never an error, in every run (not only under --tolerate) — ONLY
 * - `line`: a console error whose text is EXACTLY `QA_577_TEXT` (its source the report's address below, or none — QA-614);
 * - `report`: the browser's own report of it, a failed request to EXACTLY `https://csp.withgoogle.com/csp/frame-ancestors/<hex>`
 *   blocked by the browser (`net::ERR_BLOCKED_BY_ORB`) — and only together with that exact line (console.ts pairs them within
 *   COMPANION_MS). Anything else stays what it is; any other non-GET to Google stays a STOP (`isGoogleSignIn`).
 */
export const googleFrameReport = (kind: string, url: string, text: string): 'line' | 'report' | null =>
    kind === 'console.error' && text.trim() === QA_577_TEXT && (url === '' || GOOGLE_FRAME_REPORT.test(url)) ? 'line'
        : kind === 'request.failed' && GOOGLE_FRAME_REPORT.test(url) && text.trim() === 'net::ERR_BLOCKED_BY_ORB' ? 'report' : null;

/**
 * QA-750 (the QA person, 2026-12-17): the plugins' logos (`next-<plugin>.server-0ec.workers.dev/logo.png`) redirect to the OLD
 * address of the application, `hostify.bioseek.eu`, which no longer resolves. Like QA-577: recorded „известен бъг QA-750“ with
 * the page, counted in the report, never an error — ONLY a request to EXACTLY that host that failed with
 * `net::ERR_NAME_NOT_RESOLVED`, and the browser's console line about EXACTLY such a request. Nothing else.
 */
/**
 * QA-751 (the QA person, 2026-12-17): from ~13:06 on 2026-12-17 every sign-in page of next.hostify.com logs, from the Google button's
 * own script, „[GSI_LOGGER]: The given origin is not allowed for the given client ID.“ — the button's client ID does not allow
 * the new address. The sign-in with e-mail and password still works (003 reaches the Dashboard). Like QA-577: recorded „известен
 * бъг QA-751“ with the page, counted, never an error — ONLY a console error of EXACTLY that text from a script under
 * `https://ssl.gstatic.com/_/gsi/` (or with no source). Any other GSI_LOGGER line stays an error.
 */
export const QA_751_TEXT = '[GSI_LOGGER]: The given origin is not allowed for the given client ID.';
export const googleOriginNotAllowed = (kind: string, url: string, text: string): boolean =>
    kind === 'console.error' && text.trim() === QA_751_TEXT && (url === '' || /^https:\/\/ssl\.gstatic\.com\/_\/gsi\//.test(url));

const QA_750_HOST = /^https:\/\/hostify\.bioseek\.eu\//i;
export const oldHostFailure = (kind: string, url: string, text: string): boolean =>
    QA_750_HOST.test(url) && /net::ERR_NAME_NOT_RESOLVED/.test(text) && (kind === 'request.failed' || kind === 'console.error');

/** What a forbidden request is, or null: a channel / plugin action, a plan / payment / billing action, an automation
 *  app other than „Automated Tasks“ through the API, or anything of Google but its sign-in button (`fromApi`: the API helper; the browser never installs one). */
/**
 * Platform admin › Accounts › Remove (1.0.87: „erases an account with everything it owns: people, records, files and what waits in
 * the background“) — NEVER (the QA person, 2026-12-16: the guard refuses it EXPLICITLY, not only „no test presses it“; a try is a
 * STOP): a DELETE of an account (`/api/tenant?id=` — the generic remove of a record), and any request whose path names a purge /
 * erase / removal of an account (`/api/tenant…/purge…`, `/api/tenantPurge…`, …) whatever its method.
 */
const ACCOUNT_REMOVE_PATH = /\/api\/(tenant|account)[\w-]*\/[\w-]*(purge|erase|remove|delete|destroy)\w*|\/api\/(tenant|account)[\w-]*(purge|erase|destroy)\w*/i;
const ACCOUNT_RECORD = /\/api\/(tenant|account)\/?(\?|$)/i;
export const isAccountRemoval = (method: string, url: string): boolean =>
    ACCOUNT_REMOVE_PATH.test(url) || (method.toUpperCase() === 'DELETE' && ACCOUNT_RECORD.test(url));

/**
 * The demo data (the QA person, 2026-12-21): generated ONCE, by hand, by the QA person — the tests neither remove nor generate
 * them; a try is a STOP. Every request under `/api/demoData` is refused whatever its method (the recycle bin taught that a
 * client may act by GET), except reading the status — `GET /api/demoData/status`, which the app asks by itself at sign-in and
 * 002 reads for its count.
 */
const DEMO_DATA_PATH = /\/api\/demoData(\/|\?|$)/i;
const DEMO_DATA_STATUS = /\/api\/demoData\/status\/?(\?|$)/i;
export const isDemoDataAction = (method: string, url: string): boolean =>
    DEMO_DATA_PATH.test(url) && !(method.toUpperCase() === 'GET' && DEMO_DATA_STATUS.test(url));

export const forbiddenAction = (method: string, url: string, body?: unknown, fromApi = false): string | null =>
    isChannelAction(method, url) ? 'channel / plugin action'
        : isBillingAction(method, url) ? 'plan / payment / billing action'
            : isAutomationAppAction(method, url, body, fromApi) ? 'automation app action (only „Automated Tasks“, only through the API)'
                : isGoogleSignIn(method, url) ? 'Google sign-in (only the button is loaded, never pressed)'
                    : isReportRunAction(method, url, body) ? 'report run: approve / distribute / generate (a draft only)'
                        : isReviewOut(method, url, body) ? 'review: a reply sent / published, or a review of a channel (internal only)'
                            : isRecycleBinAction(method, url) ? 'recycle bin: restore / delete permanently / empty (look only)'
                                : isAccountRemoval(method, url) ? 'Platform admin › Accounts › Remove: an account erased (never)'
                                    : isDemoDataAction(method, url) ? 'demo data: remove / generate (never — generated once by hand by the QA person)'
                                        : messageOut(method, url, body);

/** A message / SMS / e-mail that names a record not of the suite (message-guard.ts; the QA person, 2026-12-21). */
const messageOut = (method: string, url: string, body?: unknown): string | null => {
    const why = messageToOthers(method, url, body);
    return why ? `message to a record not of the suite (${why}) — only our conversations, reservations and guests` : null;
};
