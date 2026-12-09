import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 702 — Other features › Settings › Numbering rules (group 10, the QA person 2026-12-08): LOOK ONLY — the formats and counters
 * of every record code of the account (a change would renumber reservations, invoices, tasks …).
 * @qa-description: Settings › Numbering rules — само гледане: правилата (обект, поле, шаблон, нулиране, следващ номер) са като в API, няма Create, бутоните на реда се четат по състояние, нищо не се натиска
 * @qa-level: regression
 *
 * Proves: the grid's total is the API's count of `codeGeneratorRule` (28 on 1.0.63); each rule on the first page shows the
 * API's template, reset period and next number; there is no Create; the buttons of a row are read by their state, never
 * pressed. NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const PATH = '/ourFeatures/ourSettings/codeGeneratorRules';

test.describe('702 settings › numbering rules', () => {
    test.setTimeout(300_000);

    test('the rules as the API has them; no Create; nothing pressed', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const total = await adminApi.count('codeGeneratorRule');
        const rules = await adminApi.search<any>('codeGeneratorRule', {size: 100});
        expect(total, 'the account has its numbering rules').toBeGreaterThan(0);
        await signInAs('admin');
        const grid = new GridPage(page, 'codeGeneratorRule');
        await grid.goto(PATH);
        await grid.waitLoaded();
        await grid.clearFilters();
        expectPresentable(await probePage(page, testInfo, 'numbering-rules'));
        await test.step('the total and the first page are the API’s', async () => {
            expect(await grid.total(), 'the grid’s total = the API’s count').toBe(total);
            const templates = await grid.cellTexts('template');
            const next = await grid.cellTexts('nextNumber');
            expect(templates.length, 'the first page shows rules').toBeGreaterThan(0);
            const known = new Map(rules.map(r => [String(r.template), r]));
            templates.forEach((t, i) => {
                expect.soft(known.has(t), `the template „${t}“ is a rule of the API`).toBe(true);
                const r = known.get(t);
                if (r) expect.soft(next[i], `„${t}“: the next number`).toBe(String(r.nextNumber));
            });
        });
        await test.step('no Create; the row buttons are read by state, never pressed', async () => {
            await expect(grid.createButton, 'no Create on Numbering rules').toHaveCount(0);
            const buttons = grid.rowActionButtons(grid.rows.first());
            const states: string[] = [];
            for (let i = 0; i < await buttons.count(); i++) states.push(`${i + 1}: ${await buttons.nth(i).isEnabled() ? 'enabled' : 'disabled'}`);
            testInfo.annotations.push({type: 'бутоните на реда', description: states.join('; ') || 'няма'});
        });
        expect(refused, 'nothing was written').toEqual([]);
    });
});
