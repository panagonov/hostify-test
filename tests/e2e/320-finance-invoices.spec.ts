import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {InvoicePage} from '../helpers/page-objects/InvoicePage';
import {refuseWrites} from '../helpers/look';
import {probePage, expectPresentable, expectPresentableSoft} from '../helpers/probe';
import {reached} from '../helpers/reached';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {rememberCreated} from '../helpers/state';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 320 — Finance › Invoices: an invoice of our guest through its form, kept a DRAFT from create to remove.
 * @qa-description: Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане
 * @qa-level: regression
 *
 * Proves (the QA person, 2026-11-30 — a DRAFT only): „Create a new invoice“ opens „Create invoice“ with Status „Draft“ and
 * its „Add line“ drawer (1.0.42: two of them, one over the other — recorded); the drawer refuses an empty Item;
 * „QA Invoice Line <run mark>“, 2 × 50 → the drawer computes 100 and the Items show the line; without a client the save is
 * refused; our guest (API) as the client → saved and back in the grid as a Draft of our guest; the API gives the same:
 * a DRAFT of our guest, the line, the final price 100; the row's Edit moves the overdue date — the API shows it; the row's
 * Remove deletes the draft — the API no longer has it.
 * NEVER (CLAUDE.md — Finance): a status but Draft, Issue, send, e-mail, pay, annul — every such request is refused in the
 * browser and is a STOP.
 * The ISSUER (decision A, the QA person 2026-12-29/30): the account's DEMO management company — only picked in our draft, never
 * edited. Its invoice series' „next number“ is read before the draft and after every step (saved, edited, removed): a draft must
 * not take a number of the fiscal series — a change is a STOP: the test stops at once and does NOTHING more (the draft and the
 * guest are left, the QA person is told).
 * Creates: guest ×1 (API; removed or a known leftover), invoice ×1 (a draft; removed). Needs: 003 green.
 */
const SPEC = '320';
const LINE = `QA Invoice Line ${RUN_TAG}`;
// what a draft must never become or do
const NEVER = /\/api\/[^?]*(send|pay|issue|annul|finaliz|email|sms|reversal|charge)/i;
const NEVER_STATUS = /"status"\s*:\s*"(issued|pendingApproval|reversal)"/i;

/** The demo management company (the issuer of decision A) and its invoice series, READ only. */
async function demoIssuer(api: import('../helpers/api').ApiHelper): Promise<{id: string; name: string; seriesId: string}> {
    const issuers = (await api.search<any>('company', {size: 100})).filter(c => c.demo === true && c.companyType === 'managementCompany' && c.active !== false);
    expect(issuers.length, 'exactly one demo management company (the issuer of decision A)').toBe(1);
    const series = (await api.search<any>('fiscalSeries', {size: 200})).filter(x => String(x.company?.id ?? x.company) === issuers[0].id && x.documentType === 'invoice' && x.active !== false);
    expect(series.length, `one active invoice series of the demo issuer`).toBe(1);
    return {id: issuers[0].id, name: String(issuers[0].name), seriesId: series[0].id};
}
/** The series' counters — what an issued document would move. */
const counters = async (api: import('../helpers/api').ApiHelper, seriesId: string): Promise<string> => {
    const x: any = await api.read('fiscalSeries', seriesId);
    return JSON.stringify({nextNumber: x?.nextNumber ?? null, lastIssuedNumber: x?.lastIssuedNumber ?? null, lastIssueDate: x?.lastIssueDate ?? null});
};
class SeriesStop extends Error {}

test.describe('320 finance › invoices', () => {
    test.setTimeout(420_000);

    test('a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const stopped: string[] = [];
        await page.route('**/api/**', route => {
            const q = route.request();
            if (q.method() !== 'GET' && (NEVER.test(q.url()) || NEVER_STATUS.test(q.postData() || ''))) {
                stopped.push(`${q.method()} ${q.url().split('/api')[1]}`);
                return route.abort();
            }
            return route.fallback();
        });
        let invoiceId = '';
        let ourGuest: {id: string; name: string} | null = null;
        let first: unknown = null;
        const issuer = await demoIssuer(adminApi);
        const before = await counters(adminApi, issuer.seriesId);
        testInfo.annotations.push({type: 'серия на издателя преди', description: before});
        // after every step: the series of the demo issuer must not move (decision A) — a change is a STOP, nothing more is done
        const seriesUnmoved = async (step: string) => {
            const now = await counters(adminApi, issuer.seriesId);
            if (now !== before) throw new SeriesStop(`STOP — the invoice series of the demo issuer moved after „${step}“ at ${new Date().toISOString()}: before ${before}, now ${now}. Nothing more is done (the draft ${invoiceId || '?'} and the guest are left) — tell the QA person.`);
        };
        try {
            const guest = await seed.guest('QA G4 Invoice', `Guest ${RUN_TAG}`, `qa.g4.invoice.${RUN_TAG}@hostify-qa.test`);
            ourGuest = {id: guest.id, name: guest.name};
            await signInAs('admin');
            const grid = new GridPage(page, 'invoice');
            const inv = new InvoicePage(page);
            await grid.goto('/finance/invoices');
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'invoices'));

            await test.step('Create invoice: Draft by default; the „Add line“ drawer refuses an empty item, computes 2 × 50 = 100', async () => {
                await grid.createButton.click();
                await expect(inv.title, 'the page „Create invoice“').toHaveText(/Create invoice/, {timeout: 20_000});
                // since the fix of QA-558 the drawer is opened with „Add line“, no longer by itself (QA-596 — the test, 2026-12-05)
                const byItself = await inv.openLine();
                testInfo.annotations.push({type: '„Add line“ при отваряне', description: `${byItself} панел(а) сами; после ${await inv.lineDrawers.count()}`});
                await expect(inv.status, 'Status is Draft by default').toContainText('Draft');
                await inv.lineSave.click();
                await expect(inv.lineError, 'an empty item is refused').toBeVisible({timeout: 10_000});
                await inv.lineName.fill(LINE);
                await inv.lineField(/^Quantity$/).fill('2');
                await inv.lineField(/^Catalogue unit price excl\. VAT$/).fill('50');
                await inv.lineField(/^VAT %$/).click();
                await expect(inv.lineField(/^Amount to pay$/), 'the drawer computes 2 × 50 = 100').toHaveValue(/^100([.,]0+)?$/, {timeout: 10_000});
                await inv.lineSave.click();
                await inv.closeLines();
                await expect(inv.items, 'the line in Items').toContainText(LINE);
                await expect(inv.items, 'its amount').toContainText(/100[.,]00/);
                // soft (point Б, the QA person, 2026-12-11): the screen's findings must not stop the check of QA-564 below
                expectPresentableSoft(await probePage(page, testInfo, 'create-invoice'));
            });

            await test.step('without a client the save is refused; with our guest it is saved as a Draft', async () => {
                await inv.save.click();
                await expect(inv.refusal, 'no client — refused').toBeVisible({timeout: 15_000});
                // the Issuer is required since the fix of QA-564: the permanent company „QA Issuer“ the developer creates (the
                // suite never creates one — the QA person, 2026-12-05); red „чака фирма-издател“ until it exists. Picked BEFORE the
                // client, because a change of one party empties the other (trials 2026-12-05)
                testInfo.annotations.push({type: 'Issuer', description: await inv.pickIssuer(issuer.name)});
                await inv.pickClient(guest.name);
                await inv.save.click();
                await expect(inv.title, 'the form closes after the save').toBeHidden({timeout: 30_000});
                await grid.search(guest.name);
                const row = grid.row(guest.name);
                await expect(row, 'the invoice of our guest in the grid').toBeVisible({timeout: 30_000});
                await expect(row, 'a Draft').toContainText('Draft');
                // by our guest's name — the account holds 200+ demo invoices: never „among the first 50“ (the trial of 2026-12-30)
                const mine = (await adminApi.search<any>('invoice', {searchTerm: guest.name, size: 20})).filter(d => (d.toCompany?.id || d.toCompany) === guest.id);
                expect(mine.length, 'one invoice of our guest in the API').toBe(1);
                invoiceId = mine[0].id;
                rememberCreated('invoice', {id: invoiceId, name: `invoice of ${guest.name}`}, SPEC);
                await seriesUnmoved('the draft saved');
            });

            await test.step('read back through the API: a draft of our guest with the line and 100', async () => {
                const d: any = await adminApi.read('invoice', invoiceId);
                expect(d.status, 'a DRAFT').toBe('draft');
                expect(d.toCompany?.name, 'the client').toBe(guest.name);
                const lines = [...(d.items || []), ...(d.fullItemsList || [])];
                const lineSaved = `the line „${LINE}“ is saved (1.0.42 look: items [] — the line is not sent)`;
                reached(testInfo, lineSaved);   // QA-564's own check (point A)
                expect.soft(lines.some(l => JSON.stringify(l).includes(LINE)), lineSaved).toBe(true);
                // the prices are lists of {value, currency} (1.0.42)
                expect.soft(money(Array.isArray(d.final_price) ? d.final_price[0] : d.final_price), 'the final price 2 × 50 = 100').toBe(100);
            });

            await test.step('Edit: the overdue date moves; the API shows it', async () => {
                const when = isoDateIn(45);
                await grid.rowAction(grid.row(guest.name), /^\s*Edit\s*$/);
                await expect(inv.title, 'the page „Edit invoice“').toHaveText(/Edit invoice/, {timeout: 20_000});
                await expect(inv.status, 'still a Draft').toContainText('Draft');
                await inv.pickDate(inv.overdueDate, when);
                await inv.save.click();
                await expect(inv.title, 'the form closes after the save').toBeHidden({timeout: 30_000});
                // the API keeps the local midnight in UTC (2027-01-14 here → 2027-01-13T22:00Z): compared as the local day
                const localDay = (v: unknown) => v ? new Date(String(v)).toLocaleDateString('sv-SE') : '';
                await expect.poll(async () => localDay((await adminApi.read<any>('invoice', invoiceId))?.overdueDate), {message: 'the overdue date in the API', timeout: 30_000}).toBe(when);
                expect((await adminApi.read<any>('invoice', invoiceId))?.status, 'still a draft after the edit').toBe('draft');
                await seriesUnmoved('the draft edited');
            });

            await test.step('Remove: the draft is deleted; the API no longer has it', async () => {
                await grid.search(guest.name);
                await grid.removeRow(grid.row(guest.name));
                await expect(grid.row(guest.name), 'the draft left the grid').toBeHidden({timeout: 30_000});
                await expect.poll(async () => !!(await adminApi.read('invoice', invoiceId)), {message: 'the draft is gone from the API', timeout: 30_000}).toBe(false);
                invoiceId = '';
                await seriesUnmoved('the draft removed');
                await grid.clearFilters();
            });
            expect(stopped, 'STOP — nothing was issued, sent, paid or annulled').toEqual([]);
        } catch (e) {
            first = e;
        }
        // the series moved: NOTHING more (the QA person, 2026-12-30) — no remove, no cleanup; she decides
        if (first instanceof SeriesStop) throw first;
        try {
            const leftovers = [];
            // a draft saved but not yet found (the test failed between the save and the read): looked up by our guest — a DRAFT
            // of our guest only (the trial of 2026-12-30 left one so)
            if (!invoiceId && ourGuest) {
                const left = (await adminApi.search<any>('invoice', {searchTerm: ourGuest.name, size: 20}))
                    .filter(d => String(d.toCompany?.id ?? d.toCompany) === ourGuest!.id && d.status === 'draft' && !d.number);
                if (left.length === 1) invoiceId = left[0].id;
                else if (left.length > 1) throw new Error(`STOP — ${left.length} drafts of our guest ${ourGuest.name} at ${new Date().toISOString()} — one was expected; nothing removed.`);
            }
            // a draft left by a failure: removed once (a draft can be removed); a refusal is a STOP
            if (invoiceId) {
                const gone = await adminApi.remove('invoice', invoiceId);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — the draft invoice (${invoiceId}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            leftovers.push(...await seed.cleanup());
            reportLeftovers(testInfo, leftovers);
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        // the last read of the series, after the cleanup too: a move is a STOP above any other failure
        const after = await counters(adminApi, issuer.seriesId);
        testInfo.annotations.push({type: 'серия на издателя след', description: after});
        if (after !== before) throw new Error(`STOP — the invoice series of the demo issuer moved during 320 (seen after the cleanup, ${new Date().toISOString()}): before ${before}, now ${after} — tell the QA person.`);
        if (first) throw first;
    });

    // QA-558 and QA-559 (seen by the QA person 2026-11-30, their own check since 2026-12-05): „Create a new invoice“ opened the
    // „Add line“ drawer TWICE, one over the other, and a new invoice was in US dollars ($) in an account in euro. One line of
    // 1 × 50 is added and the page is left with Cancel — nothing is saved (refuseWrites lists any write).
    test('a new invoice opens one „Add line“ drawer and is in euro (€)', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'invoice');
        const inv = new InvoicePage(page);
        await grid.goto('/finance/invoices');
        await grid.waitLoaded();
        await grid.createButton.click();
        await expect(inv.title, 'the page „Create invoice“').toHaveText(/Create invoice/, {timeout: 20_000});
        // never two drawers one over the other: by itself at most one; opened with „Add line“ exactly one
        const byItself = await inv.openLine();
        const drawers = await inv.lineDrawers.count();
        testInfo.annotations.push({type: '„Add line“ при отваряне', description: `${byItself} панел(а) сами; после ${drawers}`});
        expect.soft(byItself, 'at most one „Add line“ drawer opens by itself').toBeLessThanOrEqual(1);
        expect.soft(drawers, 'exactly one „Add line“ drawer').toBe(1);
        await inv.lineName.fill(`${LINE} euro`);
        await inv.lineField(/^Quantity$/).fill('1');
        await inv.lineField(/^Catalogue unit price excl\. VAT$/).fill('50');
        await inv.lineField(/^VAT %$/).click();
        await inv.lineSave.click();
        await inv.closeLines();
        await expect(inv.items, 'the line in Items').toContainText(`${LINE} euro`);
        const items = (await inv.items.innerText()).replace(/\s+/g, ' ');
        testInfo.annotations.push({type: 'Items', description: items.slice(0, 300)});
        expect.soft(items, 'the line is in euro (€)').toContain('€');
        expect.soft(items, 'no US dollar ($)').not.toContain('$');
        await inv.discard();
        expect(refused, 'nothing is written').toEqual([]);
    });
});
