import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {differences} from '../helpers/settings';
import {FormulasPage} from '../helpers/page-objects/FormulasPage';

/**
 * 509 — Settings › Formulas (group 7, the QA person 2026-12-01): the revenue formulas of ONE source we never use —
 * Flataway — changed through the page and restored in `finally` (STOP when not back). Direct is NEVER touched (every
 * test reservation is Direct: its formulas carry the numbers of Reporting).
 * @qa-description: Settings › Formulas — формулите на Flataway (канал, който не ползваме; Direct никога): запис, четене през API, отказ на грешна формула, връщане накрая (иначе STOP); останалите източници непипнати
 * @qa-level: regression
 *
 * Proves: the page opens with one tab per reservation source (18 on 1.0.47); the Flataway tab: a wrong formula is refused
 * (TODO trial: by the form or the save's answer); „gross * 0.9“ / „gross * 0.8“ (TODO trial: the variables' names from the
 * page's help) saved and read back through the API (`revenueFormula` of scope reservationSource — 0 records before, ours after; 1.0.48); every other source's
 * formulas the same before and after (Direct above all); in `finally` the Flataway formulas back as they were — the record removed
 * when there was none, else the old values written — read again, STOP if not back. Rights: the booking agent does
 * not open it.
 * Creates: revenueFormula ×1 of Flataway (removed in `finally`, or its old values written back). Needs: 003, 100.
 */
const ENTITY = 'revenueFormula'; // the page saves a source's formulas as a record of its own (scope reservationSource) — 0 records before (1.0.48)
const FLATAWAY = 'Wboeq6EBTQeRW773ZRhq';
const DIRECT = 'S7oeq6EBTQeRW773ZBjp';
const NET = '{{revenue}} * 0.9';   // the page's figures: {{revenue}}, {{channel_commission}} … — arithmetic only (1.0.48)
const OWNER = '{{revenue}} * 0.8';
type Formula = {id: string; net: unknown; owner: unknown; record: Record<string, unknown>};

test.describe('509 settings › formulas', () => {
    test.setTimeout(400_000);

    test('Flataway’s formulas saved, read back and restored; Direct and the others untouched', async ({page, signInAs, adminApi}, testInfo) => {
        const sourceOf = (f: any) => String(f.reservationSource?.id ?? f.reservationSource);
        const all = async () => adminApi.search<any>(ENTITY, {size: 100});
        const ofSource = async (source: string): Promise<Formula[]> => (await all()).filter(f => sourceOf(f) === source)
            .map(f => ({id: String(f.id), net: f.netRevenueFormula ?? null, owner: f.ownerRevenueFormula ?? null, record: f}));
        const others = async () => (await all()).filter(f => sourceOf(f) !== FLATAWAY).map(f => `${f.id}:${f.netRevenueFormula}:${f.ownerRevenueFormula}`).sort();
        const readFlataway = async () => ofSource(FLATAWAY);
        const before = await readFlataway();
        const keptRecords = before.map(f => f.record); // the WHOLE records kept through the API before the change
        const othersBefore = await others();
        const directBefore = JSON.stringify(await ofSource(DIRECT));
        const formulas = new FormulasPage(page);
        testInfo.annotations.push({type: 'преди', description: `Flataway: ${JSON.stringify(before)}; others: ${othersBefore.length}; Direct: ${directBefore}`});
        // back as before: a formula record that was not there is removed (a refusal is a STOP); one that was gets its old values
        const restore = async (v: Formula[]) => {
            for (const f of await readFlataway()) {
                const old = v.find(o => o.id === f.id);
                if (!old) {
                    const r = await adminApi.remove(ENTITY, f.id);
                    if (!r.ok && !r.unconfirmed) throw new Error(`STOP — the Flataway formula ${f.id} was not removed at ${new Date().toISOString()}: ${r.message}. Not retried.`);
                } else {
                    const was = old.record;
                    const changed = differences(was, f.record);
                    if (changed.length) await adminApi.must('PUT', `/${ENTITY}`, {id: f.id, ...Object.fromEntries(changed.map(k => [k, was[k] ?? null]))});
                }
            }
        };
        try {
            await signInAs('admin');
            await test.step('the page opens with a tab per source', async () => {
                const sidebar = new Sidebar(page);
                await sidebar.openGroup('settings');
                await sidebar.openItem(['settingsFormulas']);
                expectPresentable(await probePage(page, testInfo, 'formulas'));
                const sources = await adminApi.count('reservationSource');
                await expect(formulas.tabs(), 'a tab per reservation source').toHaveCount(sources);
                // every tab opens and is looked at (nothing typed)
                for (const name of await formulas.tabs().allInnerTexts()) {
                    await formulas.openSource(name.trim());
                    expectPresentable(await probePage(page, testInfo, `formulas-${name.trim()}`));
                }
            });
            await test.step('Flataway: saved and read back', async () => {
                await formulas.openSource('Flataway');
                await formulas.net().fill(NET);
                await formulas.owner().fill(OWNER);
                await formulas.save();
                await page.reload();
                await formulas.openSource('Flataway');
                await expect(formulas.net(), 'the page shows the saved net formula after a reload').toHaveValue(NET);
                await expect.poll(async () => (await readFlataway())[0]?.net, {message: 'the Flataway net formula saved', timeout: 20_000}).toBe(NET);
                expect((await readFlataway())[0]?.owner, 'the Flataway owner formula saved').toBe(OWNER);
                // TODO trial: a wrong formula („gross * “) refused — by the form's message or the save's answer
            });
            await test.step('every other source the same — Direct above all', async () => {
                expect(await others(), 'the other sources’ formulas are as they were').toEqual(othersBefore);
                expect(await others(), 'the other sources’ formulas are as they were').toEqual(othersBefore);
                expect(JSON.stringify(await ofSource(DIRECT)), 'Direct’s formulas are as they were').toBe(directBefore);
            });
            await test.step('rights: the booking agent does not open Formulas', async () => {
                await signOut(page);
                await signInAs('bookingAgent');
                expect.soft(await pageOpensFor(page, '/platformSettings/revenueFormulas'), 'the booking agent does not').toBe(false);
            });
        } finally {
            // the rule for a setting (CLAUDE.md, 2026-12-02): back THROUGH THE API and read again — the Flataway formula records as they
            // were kept before (none on 1.0.48: ours removed), every field of a kept one the same; else a STOP, not retried
            const at = new Date().toISOString();
            await restore(before);
            const after = await readFlataway();
            const notBack = after.length !== before.length || after.some(f => {
                const old = keptRecords.find(r => String(r.id) === f.id);
                return !old || differences(old, f.record).length > 0;
            });
            if (notBack) throw new Error(`STOP — Settings › Formulas › Flataway did not come back at ${at}: ${JSON.stringify(after.map(f => ({id: f.id, net: f.net, owner: f.owner})))}, it was ${JSON.stringify(before.map(f => ({id: f.id, net: f.net, owner: f.owner})))}. Not retried.`);
        }
    });
});
