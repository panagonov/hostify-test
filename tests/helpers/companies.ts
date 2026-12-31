import type {ApiHelper} from './api';

/**
 * A company the suite created gets three fiscal series of its own the moment it is saved (1.0.48: invoice INV, credit note
 * CN, receipt REC) — and they keep it from being deleted („Can`t remove an item with db relations“; a candidate, low, like
 * QA-579 — the QA person, 2026-12-02). Before OUR company is removed, its series are removed through the API — by the platform
 * (`superAdmin`: an account does not remove a series; since hostify's build-config 1.0.691 its server refuses it) and only after a
 * read-only check: every series names exactly this company, none was used (its next number is still 1) and no document,
 * statement, transaction or e-invoice names the company or a series. Anything else → a STOP, nothing deleted.
 */
const DOCUMENTS = ['invoice', 'document', 'ownerStatement', 'paymentTransaction', 'eInvoiceSubmission'];

export async function removeSeriesOfOurCompany(api: ApiHelper, superAdmin: ApiHelper, company: {id: string; name: string}): Promise<number> {
    const at = new Date().toISOString();
    const series = (await api.search<any>('fiscalSeries', {size: 200})).filter(s => JSON.stringify(s).includes(company.id));
    if (!series.length) return 0;
    const wrong = series.filter(s => String(s.company?.id) !== company.id || Number(s.nextNumber) !== 1);
    if (wrong.length)
        throw new Error(`STOP — the fiscal series of „${company.name}“ (${company.id}) are not only its own unused ones at ${at}: ` +
            `${wrong.map(s => `${s.id} (${s.documentType}, company ${s.company?.id}, next ${s.nextNumber})`).join('; ')}. Nothing deleted.`);
    const ids = series.map(s => String(s.id));
    for (const entity of DOCUMENTS) {
        const users = (await api.search<any>(entity, {size: 200})).filter(d => { const t = JSON.stringify(d); return t.includes(company.id) || ids.some(i => t.includes(i)); });
        if (users.length)
            throw new Error(`STOP — ${users.length} ${entity} record(s) name „${company.name}“ or its series at ${at} (${users.map(u => u.id).join(', ')}). Nothing deleted.`);
    }
    for (const s of series) {
        const answer = await superAdmin.remove('fiscalSeries', String(s.id));
        if (!answer.ok && !answer.unconfirmed) throw new Error(`STOP — the fiscal series ${s.id} (${s.documentType}) of „${company.name}“ was not removed at ${new Date().toISOString()}: ${answer.message}. Not retried.`);
    }
    return series.length;
}
