/**
 * Tokens and passwords never reach an error message, a report or a bug (the QA person, 2026-12-04). The same rules as
 * `tools/lib/secrets.mjs` (kept apart: the runner's module is an ES module, this one is loaded by Playwright and its
 * reporters): `Bearer <token>`, JWTs, the value of a key named like a token, and the secret values of the environment
 * (…PASSWORD, …TOKEN, …SECRET, …KEY — `.env` is loaded by playwright.config.ts) become `***`.
 */
export const MASK = '***';
const SECRET_ENV = /(PASSWORD|TOKEN|SECRET|_KEY)$/i;
// the QA person, 2026-12-17 (a look printed the administrator's password from a login body): every field named password, pass,
// passwd, token, secret, apiKey, authorization … — in requests, answers, the console, reports, traces and the terminal
const SECRET_NAME = '(?:access_?token|refresh_?token|id_?token|auth_?token|token|authorization|set-cookie|cookie|password|passwd|pass|client_?secret|secret|api_?key|x-api-key)';
const KEYED = new RegExp(`(["']?\\b${SECRET_NAME}["']?\\s*[:=]\\s*["']?)(?!\\*\\*\\*|Bearer\\b|Basic\\b)([^\\s"'&,;}\\\\]{1,})`, 'gi');

const envSecrets = (): string[] => Object.entries(process.env)
    .filter(([k, v]) => SECRET_ENV.test(k) && !!v && v.length >= 6)
    .map(([, v]) => v as string)
    .sort((a, b) => b.length - a.length);

/** The text with every token and password replaced by `***`; `extra` — secrets known to the caller (a session's token). */
export const maskSecrets = (text: string, extra: string[] = []): string => {
    let out = String(text ?? '');
    for (const value of [...extra.filter(v => v && v.length >= 6), ...envSecrets()]) out = out.split(value).join(MASK);
    return out
        .replace(/\bBearer\s+(?!\*\*\*)[\w.~+/=-]{8,}/gi, `Bearer ${MASK}`)
        .replace(/\bBasic\s+(?!\*\*\*)[\w+/=]{6,}/gi, `Basic ${MASK}`)
        .replace(/\beyJ[\w-]{6,}\.[\w-]{6,}\.[\w-]+/g, MASK)
        .replace(KEYED, `$1${MASK}`);
};

/** The same error, its message and stack masked — rethrown by the API helper instead of the original. */
export const maskedError = (error: unknown, extra: string[] = []): Error => {
    if (!(error instanceof Error)) return new Error(maskSecrets(String(error), extra));
    error.message = maskSecrets(error.message, extra);
    if (error.stack) error.stack = maskSecrets(error.stack, extra);
    return error;
};
