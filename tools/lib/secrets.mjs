/**
 * Tokens and passwords never leave the run in text (the QA person, 2026-12-04): on 2026-12-03 a `socket hang up` of the
 * API helper printed Playwright's call log — with the request's `Authorization: Bearer <token>` — into the run's report,
 * the issue md and the bug file. Every text the runner writes (the issue md, the README, issues.json, the bug files,
 * bugs/index.html) passes `maskSecrets` first: the secret becomes `***`.
 *
 * Masked: `Bearer <token>`, every JWT (`eyJ….….…`), the value of a JSON / header / query key named like a token
 * (token, accessToken, refreshToken, authorization, cookie, set-cookie, password, apiKey), and the literal values of the
 * `.env` keys that hold a secret (…PASSWORD, …TOKEN, …SECRET, …KEY).
 *
 * `scanText` finds what `maskSecrets` would hide — the guard before every commit (`node tools/qa.mjs secrets --staged`,
 * `.githooks/pre-commit`, `qa:publish`): one found → STOP, nothing is committed. Git history is never rewritten.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';

export const MASK = '***';
const SECRET_ENV = /(PASSWORD|TOKEN|SECRET|_KEY)$/i;
// the QA person, 2026-12-17 (a look printed the administrator's password from a login body): every field named password, pass,
// passwd, token, secret, apiKey, authorization … — in requests, answers, the console, reports, traces and the terminal
const SECRET_NAME = '(?:access_?token|refresh_?token|id_?token|auth_?token|token|authorization|set-cookie|cookie|password|passwd|pass|client_?secret|secret|api_?key|x-api-key)';

/** The secret values of `.env` (and of the process's environment) — at least 6 characters, longest first. */
export const envSecrets = (root = process.cwd()) => {
    const values = new Set();
    const add = (k, v) => { if (SECRET_ENV.test(k) && v && String(v).length >= 6) values.add(String(v)); };
    try {
        for (const line of fs.readFileSync(path.join(root, '.env'), 'utf8').split('\n')) {
            const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i);
            if (m) add(m[1], m[2].replace(/^(['"])(.*)\1$/, '$2'));
        }
    } catch { /* no .env: the patterns still work */ }
    for (const [k, v] of Object.entries(process.env)) add(k, v);
    return [...values].sort((a, b) => b.length - a.length);
};

const PATTERNS = [
    [/\bBearer\s+(?!\*\*\*)[\w.~+/=-]{8,}/gi, `Bearer ${MASK}`],
    [/\bBasic\s+(?!\*\*\*)[\w+/=]{6,}/gi, `Basic ${MASK}`],
    [/\beyJ[\w-]{6,}\.[\w-]{6,}\.[\w-]+/g, MASK],
    // "token": "…" · token: … · token=… (a header line of a call log, a JSON key, a query parameter)
    [new RegExp(`(["']?\\b${SECRET_NAME}["']?\\s*[:=]\\s*["']?)(?!\\*\\*\\*|Bearer\\b|Basic\\b)([^\\s"'&,;}\\\\]{1,})`, 'gi'), `$1${MASK}`]
];

let cached = null;
const secretsOf = root => (cached ??= envSecrets(root));

/** The text with every token and password replaced by `***`. */
export const maskSecrets = (text, root = process.cwd()) => {
    if (text === undefined || text === null) return text;
    let out = String(text);
    for (const value of secretsOf(root)) out = out.split(value).join(MASK);
    for (const [re, to] of PATTERNS) out = out.replace(re, to);
    return out;
};

/** What in the text is a secret: [{line, kind}] — the secret itself is never returned (it would be printed). */
export const scanText = (text, root = process.cwd()) => {
    const found = [];
    const lines = String(text).split('\n');
    const env = secretsOf(root);
    lines.forEach((line, i) => {
        if (env.some(v => line.includes(v))) found.push({line: i + 1, kind: 'стойност от .env (парола / токен)'});
        else if (/\bBearer\s+(?!\*\*\*)[\w.~+/=-]{16,}/i.test(line)) found.push({line: i + 1, kind: 'Bearer токен'});
        else if (/\beyJ[\w-]{6,}\.[\w-]{6,}\.[\w-]+/.test(line)) found.push({line: i + 1, kind: 'JWT'});
    });
    return found;
};

/** fs.writeFileSync with the text masked first. */
export const writeMasked = (file, text) => fs.writeFileSync(file, maskSecrets(text));
