import {test, expect, type Page, type TestInfo} from '@playwright/test';
import type {ApiHelper} from './api';
import {Sidebar} from './page-objects/Sidebar';
import {GridPage} from './page-objects/GridPage';
import {FormDrawer} from './page-objects/FormDrawer';
import {probePage, expectPresentable} from './probe';
import {checkCreateForm, idOfSaved} from './checks';
import {rememberCreated, forgetCreated} from './state';
import {Seed, money, reportLeftovers} from './seed';
import {isoDateIn, qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * Group 8 — Pricing (the QA person, 2026-12-03, widened 2026-12-05): Base price, Taxes, Extras and Costs are not pages of their
 * own — each is the grid of fee templates filtered by its Type (`/pricing/feeTemplates?feeItemType=accommodation|tax|extra|
 * cost`, the look of 2026-12-05). One spec per Type (223–226) runs `templateJourney`: a template „QA …“ of that Type through
 * the form with ONE line and ONLY our listing (API, 100 €); the exact amount of the line in the engine's quote (nothing
 * reserved); the template is seen ONLY in its own view; the row's Edit and the quote follows; the row's Remove; the line the
 * template copied into the listing's fees removed as in 220. Before and after: EVERY fee template of the account — the same
 * set, unchanged, no „QA …“ left — else a STOP.
 */
export const ENTITY = 'feeTemplate';
/** The quote of these specs: 2 nights, 2 adults, in 60 days (a quote creates no record and bills nothing). */
export const NIGHTS = 2, ADULTS = 2;
export const quoteDays = () => [isoDateIn(60), isoDateIn(60 + NIGHTS)] as const;
/** The views of the fee templates grid, one per Type (the tab names of 1.0.52). */
export const VIEWS = ['Accommodation', 'Taxes', 'Extras', 'Costs', 'Fees'] as const;

/** The form's charge type → the code the API keeps (Per stay → perStay, Per guest night → perGuestNight). */
const chargeCode = (label: string) => label.trim().split(/\s+/).map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join('');

export interface TemplateCase {
    spec: string;
    /** the Sidebar item of the Pricing group (inventory id): pricingBasePrice | pricingTaxes | pricingExtras | pricingCosts */
    menuItem: string;
    /** the URL filter of the menu item */
    feeItemType: string;
    /** the option of the form's Type */
    type: RegExp;
    /** the view of this Type */
    view: (typeof VIEWS)[number];
    /** the line: a fee item of the form's „Other…“ list OF THE TEMPLATE'S TYPE (1.0.52 refuses another: −514 „… is not a <type>
     * item“ — the QA person, 2026-12-07), its charge type and amount; the edit's amount */
    feeItem: string;
    chargeType: string;
    amount: number;
    edited: number;
    /** the line's exact total in the quote of 2 nights × 2 adults, for an amount — or null while it is not known WHERE and HOW
     * the line is charged (a question in feedback/; the QA person, 2026-12-07: an expectation is written only once the number is
     * understood). With null the quote is only recorded, and the check is the template's record, its view and the exact copy
     * of the line in our listing's fees (read through the API). */
    expected: ((amount: number) => number) | null;
}

/** Every fee template of the account: id → its last change (read only). */
export async function templatesNow(api: ApiHelper): Promise<Map<string, string>> {
    const all = await api.search<any>(ENTITY, {size: 500});
    return new Map(all.map(t => [String(t.id), `${t.name}|${t.date_updated || ''}`]));
}

/** The set before and after: the same ids, each unchanged, no „QA …“ left — else a STOP (said, nothing retried). */
export function compareTemplates(before: Map<string, string>, after: Map<string, string>, spec: string) {
    const at = new Date().toISOString();
    const gone = [...before.keys()].filter(id => !after.has(id));
    const added = [...after.keys()].filter(id => !before.has(id));
    const changed = [...before.keys()].filter(id => after.has(id) && after.get(id) !== before.get(id));
    const qaLeft = [...after.values()].filter(v => /^QA /.test(v));
    if (gone.length || added.length || changed.length || qaLeft.length)
        throw new Error(`STOP — the fee templates of the account are not as before ${spec} at ${at}: ` +
            `removed ${gone.join(', ') || '—'}; added ${added.map(id => `${id} ${after.get(id)}`).join(', ') || '—'}; ` +
            `changed ${changed.map(id => `${id} ${before.get(id)} → ${after.get(id)}`).join(', ') || '—'}; „QA …“ left ${qaLeft.join(', ') || '—'}. Nothing retried.`);
}

export async function templateJourney(o: TemplateCase, page: Page, adminApi: ApiHelper, signInAs: (who: 'admin') => Promise<void>, testInfo: TestInfo) {
    const NAME = qaName(`${o.view} Template ${RUN_TAG}`);
    const LISTING = `QA G8 ${o.view} Listing ${RUN_TAG}`;
    const seed = new Seed(adminApi, o.spec);
    const before = await templatesNow(adminApi);
    testInfo.annotations.push({type: 'шаблоните преди', description: `${before.size}`});
    let id = '';
    let first: unknown = null;
    const lineOf = async (listingId: string) => {
        const [from, to] = quoteDays();
        const q = await seed.quote(listingId, from, to, ADULTS);
        const lines: any[] = q.lines || [];
        for (const l of lines.filter(x => x.lineType !== 'accommodation' && money(x.total) !== 0))
            testInfo.annotations.push({type: /^QA /.test(l.name) ? 'остатък от друг тест' : 'ред в офертата', description: `${l.name} (${l.lineType}): ${money(l.total)} €`});
        const line = lines.filter(l => l.name === o.feeItem).reduce((s, l) => s + money(l.total), 0);
        // a line of the Type Accommodation may be summed into the quote's accommodation: the rent alone, or the rent and the line
        const rent = money(q.accommodation);
        if (o.feeItemType === 'accommodation' && rent !== 100 * NIGHTS) expect(rent, `the rent of ${NIGHTS} nights × 100 € and the line „${o.feeItem}“ ${line} €`).toBe(100 * NIGHTS + line);
        else expect(rent, `the rent of ${NIGHTS} nights × 100 €`).toBe(100 * NIGHTS);
        return line;
    };
    const copiesOf = async (listingId: string) => {
        const own: any = await adminApi.read('listing', listingId);
        return (own.fees || []).filter((f: any) => (f.feeItem?.name || f.feeItem?.name_en || '') === o.feeItem);
    };
    const quoteCheck = async (listingId: string, amount: number, what: string) => {
        if (o.expected) {
            const want = o.expected(amount);
            await expect.poll(() => lineOf(listingId), {message: `the quote shows „${o.feeItem}“ ${want} € (${what})`, timeout: 60_000}).toBe(want);
        } else {
            testInfo.annotations.push({type: 'офертата (само записана — feedback/)', description: `„${o.feeItem}“ ${what}: ${await lineOf(listingId)} € в офертата за госта`});
        }
    };
    try {
        const listing = await seed.listing(LISTING, {price: 100});
        expect(await lineOf(listing.id), `no „${o.feeItem}“ in the quote before the template`).toBe(0);
        await signInAs('admin');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('pricing');
        await sidebar.openItem([o.menuItem]);
        await expect(page, `Pricing › ${o.view} is the grid of fee templates of the Type`).toHaveURL(new RegExp(`/pricing/feeTemplates\\?.*feeItemType=${o.feeItemType}`), {timeout: 30_000});
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, `pricing-${o.feeItemType}`));
        await checkCreateForm(grid, testInfo, 'Create fee template', {expectRequired: ['name', 'feeItemType', 'currency', 'country', 'status']});

        await test.step(`"${NAME}": Type ${o.view}, the line „${o.feeItem}“ ${o.chargeType} ${o.amount} €, only our listing`, async () => {
            const form = await grid.openCreate('Create fee template');
            await form.fill('name', NAME);
            testInfo.annotations.push({type: 'Type', description: await form.pickFirst('feeItemType', o.type)});
            await form.pickFirst('currency', /€|EUR/i);
            await form.pickFirst('country', /Bulgaria/, 'Bulg');
            await form.pickFirst('status', /Active/i);
            await form.root.getByRole('button', {name: /^Items$/}).click();
            await form.control('fee-quick-other').click();
            await form.pickFirst('0,feeItem', new RegExp(`^${o.feeItem}$`), o.feeItem.split(' ')[0]);
            await form.pickFirst('0,chargeType', new RegExp(`^${o.chargeType}$`));
            await form.fillByLabel('Amount', String(o.amount));
            await form.root.getByRole('button', {name: /^Listings$/}).click();
            await form.pickFirst('listings', new RegExp(LISTING), LISTING);
            await form.saveAndClose();
            id = await idOfSaved(adminApi, ENTITY, NAME);
            rememberCreated(ENTITY, {id, name: NAME}, o.spec);
            const t: any = await adminApi.read(ENTITY, id);
            expect(String(t.feeItemType), `the template's Type is ${o.feeItemType}`).toBe(o.feeItemType);
            expect(JSON.stringify(t), 'the template holds only our listing').toContain(listing.id);
            await expect.poll(async () => (await copiesOf(listing.id)).map((c: any) => `${c.feeItemType} ${c.chargeType} ${money(c.amount?.value ?? c.amount)}`).join('; '),
                {message: `our listing's fees hold the line „${o.feeItem}“ of the template: ${o.feeItemType}, ${o.chargeType}, ${o.amount} €`, timeout: 60_000})
                .toContain(`${o.feeItemType} ${chargeCode(o.chargeType)} ${o.amount}`);
            await quoteCheck(listing.id, o.amount, `${o.chargeType} ${o.amount} €, ${NIGHTS} nights × ${ADULTS} adults`);
        });
        await test.step(`the template is seen only in the view ${o.view}`, async () => {
            for (const view of VIEWS) {
                await grid.openView(new RegExp(`^${view}$`));
                await grid.search(NAME);
                if (view === o.view) await expect(grid.row(NAME), `„${NAME}“ in the view ${view}`).toBeVisible({timeout: 30_000});
                else await expect(grid.row(NAME), `„${NAME}“ not in the view ${view}`).toBeHidden({timeout: 30_000});
            }
            await grid.openView(new RegExp(`^${o.view}$`));
        });
        await test.step(`the row's Edit sets ${o.edited} €; the quote follows`, async () => {
            await grid.search(NAME);
            await grid.rowAction(grid.row(NAME), /^\s*Edit\s*$/);
            const form = new FormDrawer(page, new RegExp(`fee template|${NAME}`, 'i'));
            await form.waitOpen();
            await form.root.getByRole('button', {name: /^Items$/}).click();
            await form.fillByLabel('Amount', String(o.edited));
            await form.saveAndClose();
            testInfo.annotations.push({type: 'копието в обявата след редакцията', description: (await copiesOf(listing.id)).map((c: any) => `${c.chargeType} ${money(c.amount?.value ?? c.amount)} € (syncWithTemplate ${c.syncWithTemplate})`).join('; ') || 'няма'});
            await quoteCheck(listing.id, o.edited, `${o.chargeType} ${o.edited} € after the edit`);
        });
        await test.step('the row\'s Remove deletes the template; the copy in the listing\'s fees is removed; the line leaves the quote', async () => {
            await grid.search(NAME);
            await grid.removeRow(grid.row(NAME));
            await expect(grid.row(NAME)).toBeHidden({timeout: 30_000});
            if (await adminApi.read(ENTITY, id)) throw new Error(`STOP — feeTemplate "${NAME}" (${id}) is still there after Remove (${new Date().toISOString()}). Not retried.`);
            forgetCreated(ENTITY, o.spec);
            id = '';
            // as in 220: the template COPIED its line into the listing's fees, and the copy stays (a question to the developer)
            const own: any = await adminApi.read('listing', listing.id);
            const copies = await copiesOf(listing.id);
            testInfo.annotations.push({type: 'копие в таксите на обявата', description: `${copies.length}: ${copies.map((c: any) => `${c.feeItem?.name} ${c.amount} €`).join('; ') || 'няма'}`});
            const keys = new Set(copies.map((c: any) => c.key));
            if (copies.length) await adminApi.must('PUT', '/listing', {id: listing.id, fees: (own.fees || []).filter((f: any) => !keys.has(f.key))});
            expect(await copiesOf(listing.id), `no „${o.feeItem}“ left in our listing's fees`).toHaveLength(0);
            if (o.expected) await expect.poll(() => lineOf(listing.id), {message: `no „${o.feeItem}“ once the copy is removed`, timeout: 60_000}).toBe(0);
            await grid.clearFilters();
        });
    } catch (e) {
        first = e;
    }
    try {
        if (id) {
            const gone = await adminApi.remove(ENTITY, id);
            if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — feeTemplate "${NAME}" (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
        }
        reportLeftovers(testInfo, await seed.cleanup());
        compareTemplates(before, await templatesNow(adminApi), o.spec);
    } catch (e) {
        if (!first) first = e;
        else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
    }
    if (first) throw first;
}
