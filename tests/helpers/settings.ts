import {expect} from '@playwright/test';
import type {ApiHelper} from './api';

/**
 * An ACCOUNT setting a test changes (Settings › Account, Reporting, Formulas … — the QA person, 2026-12-02, CLAUDE.md):
 * - only the APPROVED field is changed (through the form, as a person does);
 * - BEFORE the change the WHOLE record is kept through the API (`keepSetting`);
 * - in `finally` the record is put back THROUGH THE API — never through the form — and read again (`restoreSetting`): every
 *   field must be as it was (the record's bookkeeping aside); one that is not → a STOP (what, when, not retried).
 * The write back sends only the fields that differ (with the id), as the application's own form does: the record's other
 * fields — a tenant's plan and status among them — are never written.
 */
/** The record's bookkeeping, set by the server on every write — not part of the setting. */
const BOOKKEEPING = new Set(['date_updated', 'date_created', 'provenance', 'version', '_score', 'updatedBy', 'tid', 'demo', 'history', 'lastModified']);

export interface KeptSetting {
    what: string;
    entity: string;
    id: string;
    record: Record<string, unknown>;
}

const comparable = (r: Record<string, unknown> | null): Record<string, string> =>
    Object.fromEntries(Object.entries(r || {}).filter(([k]) => !BOOKKEEPING.has(k)).map(([k, v]) => [k, JSON.stringify(v ?? null)]));

/** The fields of `now` that are not as in `before` (a field missing on one side counts as null). */
export const differences = (before: Record<string, unknown>, now: Record<string, unknown> | null): string[] => {
    const a = comparable(before), b = comparable(now);
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => (a[k] ?? 'null') !== (b[k] ?? 'null')).sort();
};

/** Keeps the whole record through the API before a test changes it. */
export async function keepSetting(api: ApiHelper, what: string, entity: string, id: string): Promise<KeptSetting> {
    const record = await api.read<Record<string, unknown>>(entity, id);
    if (!record) throw new Error(`STOP — ${what}: ${entity} ${id} cannot be read before the change (${new Date().toISOString()}); nothing was changed.`);
    return {what, entity, id, record};
}

/**
 * Puts the kept record back through the API and reads it again: every field as it was → done; else a STOP. Nothing differs
 * → nothing is written. Called in `finally`, whoever the test left signed in (the API helper is the administrator's).
 */
export async function restoreSetting(api: ApiHelper, kept: KeptSetting): Promise<void> {
    const now = await api.read<Record<string, unknown>>(kept.entity, kept.id);
    const changed = differences(kept.record, now);
    if (!changed.length) return;
    const at = new Date().toISOString();
    const body: Record<string, unknown> = {id: kept.id};
    for (const k of changed) body[k] = k in kept.record ? kept.record[k] : null;
    const res = await api.call('PUT', `/${kept.entity}`, body);
    const back = await api.read<Record<string, unknown>>(kept.entity, kept.id);
    const still = differences(kept.record, back);
    if (!res.success || still.length)
        throw new Error(`STOP — ${kept.what} (${kept.entity} ${kept.id}) did not come back at ${at}: ` +
            `${res.success ? '' : `the API refused (${res.status}: ${String(res.message || '').slice(0, 200)}); `}` +
            `still different: ${still.map(k => `${k} = ${JSON.stringify(back?.[k] ?? null).slice(0, 80)} (was ${JSON.stringify(kept.record[k] ?? null).slice(0, 80)})`).join('; ')}. Not retried.`);
}

/** A soft expectation written so that the report names the setting. */
export const expectSetting = (value: unknown, expected: unknown, what: string) => expect.soft(value, what).toEqual(expected);
