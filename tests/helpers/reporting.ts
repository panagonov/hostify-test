import {expect} from '@playwright/test';
import {execFileSync} from 'node:child_process';
import type {ApiHelper} from './api';
import {money, type Seed} from './seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * Group 6 — Reporting (the QA person, 2026-12-01): the numbers come from OUR data. Every spec of the group makes, through the
 * API, our listing at 100 € a night (no fees), our guest `@hostify-qa.test` and a Direct reservation of 3 nights — 300 €,
 * ADR 100 € — and reads what the reports say of it. The nightly facts of a reservation are computed in seconds (the look of
 * 2026-12-01: 5 s), one per night (`rowKind: night`) and one `checkOutAnchor` on the departure day; a cancel removes them. The reservation is cancelled at the end (seed.cleanup, its guards), the listing archived.
 */
export const PRICE = 100;
export const NIGHTS = 3;

export interface Stay {
    listing: any
    guest: any
    res: any
    /** the nights, `YYYY-MM-DD`, in order */
    nights: string[]
    /** the stay lies in the current month (the Overview's „This month“) */
    thisMonth: boolean
}

/** The days from today to the check-in: the 3 nights in the current month when they fit after today, else in the next one.
 *  `fromToday` (402, the QA person 2026-12-29): the stay starts TODAY when its nights fit in the month from today on — the
 *  Overview's „This month“ is compared on more days of the month; when even so they do not fit, `thisMonth` is false and the
 *  spec SKIPS its comparison (never a pass). */
export const stayStart = (today = new Date(), opts: {fromToday?: boolean} = {}): {inDays: number; thisMonth: boolean} => {
    const last = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const left = last - today.getDate(); // days after today in this month
    if (opts.fromToday && left >= NIGHTS - 1) return {inDays: 0, thisMonth: true};
    if (left >= NIGHTS + 1) return {inDays: 1, thisMonth: true};
    return {inDays: left + 2, thisMonth: false};
};

/** Our listing, guest and reservation of 3 nights at 100 € (API), named for the spec. */
export async function seedStay(seed: Seed, label: string, opts: {fromToday?: boolean} = {}): Promise<Stay> {
    const {inDays, thisMonth} = stayStart(new Date(), opts);
    const listing = await seed.listing(`QA G6 ${label} Listing ${RUN_TAG}`, {price: PRICE, activate: true});
    const mark = `${label}${RUN_TAG}`.toLowerCase().replace(/[^a-z0-9]/g, '');
    const guest = await seed.guest(`QA G6 ${label}`, `Guest ${RUN_TAG}`, `qa.g6.${mark}@hostify-qa.test`);
    const res = await seed.reservation({listing, guest, inDays, nights: NIGHTS});
    return {listing, guest, res, nights: Array.from({length: NIGHTS}, (_, i) => isoDateIn(inDays + i)), thisMonth};
}

/**
 * The nightly facts of a reservation that are NIGHTS (`rowKind: night`) — a reservation also has a `checkOutAnchor` row on its
 * departure day (the look of 2026-12-01); a cancelled reservation has none (its facts are removed).
 */
export async function nightFacts(api: ApiHelper, reservationId: string): Promise<any[]> {
    return (await api.search<any>('reservationNight', {reservation: reservationId, size: 50}))
        .filter(f => String(f.reservation?.id ?? f.reservation) === reservationId && f.rowKind === 'night')
        .sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

/** The night facts of a reservation, waited for until there are `nights` of them (computed in seconds; up to 2 minutes). */
export async function factsOf(api: ApiHelper, reservationId: string, nights = NIGHTS, timeout = 120_000): Promise<any[]> {
    await expect.poll(async () => (await nightFacts(api, reservationId)).length, {message: `the night facts of our reservation (${nights})`, timeout, intervals: [3_000]}).toBe(nights);
    return nightFacts(api, reservationId);
}

/** The money of a fact's field (`{value, currency}` or a number). */
export const amount = (v: any): number => money(Array.isArray(v) ? v[0] : v);

/** The strings of an .xlsx a page downloaded (its shared strings): our listing's name must be among them. */
export const xlsxStrings = (file: string): string => {
    try { return execFileSync('unzip', ['-p', file, 'xl/sharedStrings.xml'], {encoding: 'utf8', timeout: 30_000}); } catch { return ''; }
};
