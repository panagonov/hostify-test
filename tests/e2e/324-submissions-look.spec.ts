import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 324 — what goes to the tax office and the authorities (group 12, the QA person 2026-12-15): LOOK ONLY.
 * @qa-description: Finance › E-invoice submissions и Apps › Compliance submissions — само гледане: страниците се отварят и се оглеждат, колоните, броят е като в API; нищо не се изпраща, Create никога
 * @qa-level: regression
 *
 * Proves: each page opens by its address and is presentable; its grid's columns are there; its total is the API's count
 * (the QA account sends nothing to the authorities: 0 on 1.0.84); Create, when the page has one, is READ by state — never
 * pressed. A submission reaches a tax office or an authority, so nothing here is ever created, sent or retried.
 * NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003.
 */
const PAGES = [
    {key: 'E-invoice submissions', entity: 'eInvoiceSubmission', path: '/finance/eInvoiceSubmissions'},
    {key: 'Compliance submissions', entity: 'complianceSubmission', path: '/apps/complianceSubmissions'}
] as const;

test.describe('324 submissions to the authorities, look only', () => {
    test.setTimeout(300_000);

    test('E-invoice submissions and Compliance submissions: open, presentable, the total = the API; nothing sent', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        for (const p of PAGES) {
            await test.step(`${p.key}: opens, is presentable, its total is the API’s count`, async () => {
                const count = await adminApi.count(p.entity);
                const grid = new GridPage(page, p.entity);
                await grid.goto(p.path);
                await grid.waitLoaded();
                await grid.clearFilters();
                expectPresentable(await probePage(page, testInfo, `submissions-${p.entity}`));
                expect.soft(await grid.total(), `${p.key}: the total = the API’s count`).toBe(count);
                const create = await grid.createButton.isVisible() ? (await grid.createButton.isEnabled() ? 'enabled' : 'disabled') : 'няма';
                testInfo.annotations.push({type: p.key, description: `${count} записа; Create: ${create} (не се натиска)`});
            });
        }
        expect(refused, 'nothing was written').toEqual([]);
    });
});
