import * as fs from 'fs';
import * as path from 'path';
import {ROOT} from './env';
import {readManifest} from './state';

/**
 * The message guard (the QA person, 2026-12-21): a message, an SMS, an e-mail or a mass message goes ONLY to a record of the
 * suite — a conversation, a reservation or a guest of our manifest (`.qa/created.json`), an address `@hostify-qa.test`.
 * The account now holds the QA person's demo data (216 guests, 991 conversations, 68 phones without the „.test“ mark —
 * QA-762), so a send that names anything else is refused — in the browser (fixtures.ts aborts it, a STOP) and in the API
 * helper (api.ts never sends it). A try = STOP.
 *
 * The application's send endpoints are not known yet (the client is not in this repository): EVERY write that looks like
 * messaging is RECORDED (`.qa/message-requests.json` — the method, the path with its ids as `:id`, the verdict and counts;
 * never an id, an address, a phone or a text), so the first trials show the real endpoints. Such a write is refused when
 * it names a guest / reservation / conversation / recipient that is not ours, or an address outside `@hostify-qa.test`
 * (and the support person's `@staff.invalid`); on a KNOWN send endpoint (`SEND_ENDPOINTS`, filled from the records) it is
 * refused also when it names nothing of ours at all.
 */

// writes that look like messaging: the inbox's records, messages, SMS / WhatsApp, mass messages, and any `…/send…` action
const MESSAGE_PATH = /\/api\/(inboxMessage|inboxThread|inboxNote|message|messages|sms|whatsapp|massMessage|guestMessage|conversation|chat|email|mail)\w*(\/|\?|$)/i;
const MESSAGE_ACTION = /\/api\/[\w-]+\/(send|reply|sms|whatsapp|email|mail|notify|compose|forward|resend|broadcast)\w*/i;
// templates and settings, not messages (their forms are tested by 301 / 302 / 303), and reads sent as a POST (`/inboxThread/inbox`:
// the unified inbox's list, read by the Dashboard — trial of 003, 2026-12-21)
const NOT_A_MESSAGE = /\/api\/(messageTemplate|emailTemplate|savedReply|inboxTag|messagingSettings|emailLog)\w*(\/|\?|$)|\/(search|count|aggregate|mailboxStatus|mine|status|inbox)\/?(\?|$)/i;
/** The send endpoints met in the trials (method + path pattern) — a write there must name a record of ours. Empty until then. */
export const SEND_ENDPOINTS: RegExp[] = [];

const OUR_ADDRESS = /@(hostify-qa\.test|staff\.invalid)$/i;
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const ID_KEYS = /^(id|_id|ids|guest|guests|guestId|guestIds|reservation|reservations|reservationId|reservationIds|thread|threads|threadId|threadIds|inboxThread|inboxThreads|conversation|conversationId|recipient|recipients|recipientIds|to|cc|bcc|target|targets)$/i;
const ID_SHAPE = /^[A-Za-z0-9_-]{16,64}$/;
const LOG = path.join(ROOT, '.qa', 'message-requests.json');

const isWrite = (method: string): boolean => !['GET', 'HEAD', 'OPTIONS'].includes(method.toUpperCase());

export const looksLikeMessage = (method: string, url: string): boolean =>
    isWrite(method) && (MESSAGE_PATH.test(url) || MESSAGE_ACTION.test(url)) && !NOT_A_MESSAGE.test(url);

/** The ids and the addresses a request names: its path segments and query, and the body's id-like keys (nested too). */
export const namedIn = (url: string, body?: unknown): {ids: string[]; emails: string[]} => {
    const ids = new Set<string>();
    const emails = new Set<string>();
    let u: URL | null = null;
    try { u = new URL(url); } catch { /* a relative path */ }
    const pathPart = u ? u.pathname : url.split('?')[0];
    for (const seg of pathPart.split('/')) if (ID_SHAPE.test(seg) && /\d/.test(seg)) ids.add(seg);
    const query = u ? [...u.searchParams.entries()] : [];
    for (const [k, v] of query) { if (ID_KEYS.test(k)) v.split(',').filter(x => ID_SHAPE.test(x)).forEach(x => ids.add(x)); }
    let data: unknown = body;
    if (typeof body === 'string') { try { data = JSON.parse(body); } catch { data = body; } }
    const walk = (v: unknown, key: string, depth: number): void => {
        if (depth > 8 || v === null || v === undefined) return;
        if (typeof v === 'string') {
            for (const m of v.match(EMAIL) || []) emails.add(m.toLowerCase());
            if (ID_KEYS.test(key) && ID_SHAPE.test(v)) ids.add(v);
            return;
        }
        if (Array.isArray(v)) { v.forEach(x => walk(x, key, depth + 1)); return; }
        if (typeof v === 'object') for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
            // an object under an id key ({guest: {id, name}}) carries its id as `id`
            walk(x, ID_KEYS.test(key) && k === 'id' ? key : k, depth + 1);
        }
    };
    if (typeof data === 'string') for (const m of data.match(EMAIL) || []) emails.add(m.toLowerCase());
    else walk(data, '', 0);
    return {ids: [...ids], emails: [...emails]};
};

/** Every id of the manifest — the records the suite made (any entity), the account's people of the suite included. */
const ourIds = (): Set<string> => {
    const m = readManifest();
    return new Set(Object.values(m.entities).flat().map(r => r.id));
};

const record = (entry: Record<string, unknown>): void => {
    try {
        const list: unknown[] = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : [];
        list.push(entry);
        fs.mkdirSync(path.dirname(LOG), {recursive: true});
        fs.writeFileSync(LOG, JSON.stringify(list.slice(-2000), null, 2));
    } catch { /* the record never breaks a test */ }
};

/**
 * Null when the request is not messaging or names only our records; else the reason it is refused. Every messaging write is
 * recorded (counts only). `ours` is for the tests of the guard itself.
 */
export const messageToOthers = (method: string, url: string, body?: unknown, ours: Set<string> = ourIds()): string | null => {
    if (!looksLikeMessage(method, url)) return null;
    const {ids, emails} = namedIn(url, body);
    const otherIds = ids.filter(i => !ours.has(i));
    const otherEmails = emails.filter(e => !OUR_ADDRESS.test(e));
    const known = SEND_ENDPOINTS.some(r => r.test(url));
    const reason = otherIds.length ? `names ${otherIds.length} record(s) not of the suite`
        : otherEmails.length ? `names ${otherEmails.length} address(es) outside @hostify-qa.test`
            : known && !ids.length && !emails.length ? 'a send endpoint that names no record of ours' : null;
    let p = url.split('?')[0];
    try { p = new URL(url).pathname; } catch { /* relative */ }
    record({at: new Date().toISOString(), method: method.toUpperCase(), path: p.replace(/\/[A-Za-z0-9_-]{16,64}(?=\/|$)/g, '/:id'),
        known, ours: ids.length - otherIds.length, others: otherIds.length, addressesOurs: emails.length - otherEmails.length,
        addressesOthers: otherEmails.length, verdict: reason ? `refused: ${reason}` : 'allowed'});
    return reason;
};
