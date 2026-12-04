/**
 * Exact money (the QA person, 2026-12-04). Since 1.0.49 („Money is exact everywhere“) the API keeps an amount as a decimal
 * STRING with its currency — `{"value": "30", "currency": "eur"}` — where it used to be a number. A test compares it EXACTLY:
 * the decimal string as a decimal number (scaled BigInt, never a float), and the currency.
 *
 *   expectMoney(stored.amount, '30', 'eur', 'Cleaning fee')   // "30", "30.0", "30.00" are all 30; "29.999" is not
 *   addDecimal('300', '30', '8') === '338'
 */
import {expect} from '@playwright/test';

/** A decimal as {int: BigInt of the digits, scale: digits after the point}; throws on anything that is not a decimal. */
const parse = (raw: string | number | bigint): {int: bigint; scale: number} => {
    const text = typeof raw === 'number' ? (Number.isFinite(raw) ? String(raw) : '') : String(raw).trim();
    const m = text.match(/^([+-])?(\d+)(?:\.(\d+))?$/);
    if (!m) throw new Error(`not a decimal amount: ${JSON.stringify(raw)}`);
    const frac = m[3] || '';
    const int = BigInt(m[2] + frac) * (m[1] === '-' ? -1n : 1n);
    return {int, scale: frac.length};
};

const scaled = (d: {int: bigint; scale: number}, scale: number) => d.int * 10n ** BigInt(scale - d.scale);

/** The canonical text of a decimal: no sign for zero, no leading zeros, no trailing zeros after the point. */
export const canonical = (raw: string | number | bigint): string => {
    const {int, scale} = parse(raw);
    const neg = int < 0n;
    let digits = (neg ? -int : int).toString().padStart(scale + 1, '0');
    let whole = scale ? digits.slice(0, -scale) : digits;
    let frac = scale ? digits.slice(-scale) : '';
    frac = frac.replace(/0+$/, '');
    whole = whole.replace(/^0+(?=\d)/, '');
    const text = frac ? `${whole}.${frac}` : whole;
    return neg && text !== '0' ? `-${text}` : text;
};

/** The exact sum of decimals, as canonical text. */
export const addDecimal = (...values: (string | number | bigint)[]): string => {
    const all = values.map(parse);
    const scale = Math.max(0, ...all.map(d => d.scale));
    const total = all.reduce((s, d) => s + scaled(d, scale), 0n);
    const neg = total < 0n;
    const digits = (neg ? -total : total).toString().padStart(scale + 1, '0');
    return canonical(`${neg ? '-' : ''}${scale ? `${digits.slice(0, -scale)}.${digits.slice(-scale)}` : digits}`);
};

/** The amount and the currency of an API money field: `{value, currency}`, or a bare decimal (currency then unknown). */
export const moneyOf = (m: any): {value: string; currency: string | null} => {
    if (m && typeof m === 'object' && 'value' in m) return {value: canonical(m.value), currency: m.currency ? String(m.currency).toLowerCase() : null};
    return {value: canonical(m), currency: null};
};

/**
 * The money is EXACTLY `value` in `currency`. A field without its own currency (a bare decimal) is checked against
 * `fallbackCurrency` when the caller knows where it comes from (the quote's currency), otherwise the currency is required.
 */
export const expectMoney = (actual: any, value: string, currency: string, what: string, fallbackCurrency?: string | null) => {
    const got = moneyOf(actual);
    expect(got.value, `${what}: the amount (exact) — received ${JSON.stringify(actual)}`).toBe(canonical(value));
    expect(got.currency ?? fallbackCurrency ?? null, `${what}: the currency — received ${JSON.stringify(actual)}`).toBe(currency.toLowerCase());
};
