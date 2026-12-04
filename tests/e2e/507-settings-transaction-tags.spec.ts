import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {GridPage} from '../helpers/page-objects/GridPage';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 507 — Settings › Transaction tags (group 7, the QA person 2026-12-01): one tag through its form, from create to remove.
 * @qa-description: Settings › Transaction tags — етикет през формата: отказ на празна, запис, четене през API, редакция, вижда се във формата на транзакция, изтриване; системните не се пипат
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name, Applies to); „QA Tag Deposit <run>“ (Applies to Deposits, sort order 90) is
 * saved and the API gives the same; the edit changes Applies to → Charges and the description; the tag is offered by
 * Finance › Transactions › Create (the form closed with Cancel — a transaction is never saved here); the row's Remove
 * deletes it. The 5 tags of the account (Cash …) are not touched: the same 5 before and after.
 * Creates: transactionTag ×1 (removed). Needs: 003.
 */
const SPEC = '507';
const ENTITY = 'transactionTag';
const NAME = qaName(`Tag Deposit ${RUN_TAG}`);

test.describe('507 settings › transaction tags', () => {
    test.setTimeout(400_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Tag'));

    test('a tag goes through its form and is offered by the transaction form; the account’s own tags stay', async ({page, signInAs, adminApi}, testInfo) => {
        const theirs = (await adminApi.search<any>(ENTITY, {size: 50})).filter(t => !String(t.name).startsWith('QA ')).map(t => `${t.id}:${t.name}:${t.active}`).sort();
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'transactionTags'], url: /\/app\/settings\/transactionTags/,
            path: '/settings/transactionTags', createTitle: 'Create transaction tag', editTitle: /transaction tag|QA Tag/i,
            required: ['name', 'appliesTo'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickSelect('appliesTo', 'Deposits');
                await form.fillByLabel('Sort order', '90');
                await form.fill('description', 'QA: a deposit kept for damages.');
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.appliesTo, 'Applies to').toBe('deposits');
                expect(Number(r.sortOrder), 'Sort order').toBe(90);
                expect(r.active, 'Active by default').toBe(true);
            },
            edit: async form => {
                await form.pickSelect('appliesTo', 'Charges');
                await form.fill('description', 'QA: a charge (edited).');
            },
            edited: r => {
                expect(r.appliesTo, 'the edited Applies to').toBe('charges');
                expect(r.description, 'the edited Description').toBe('QA: a charge (edited).');
            },
            linked: async () => {
                // Finance › Transactions › Create: the tag is among the tags offered (nothing saved — Cancel)
                const grid = new GridPage(page, 'paymentTransaction');
                await grid.goto('/finance/paymentTransactions');
                await grid.waitLoaded();
                const form: FormDrawer = await grid.openCreate(/Create (payment )?transaction/i);
                const tags = form.formItem('Tags').locator('.ant-select').first();
                await tags.click();
                await page.keyboard.type('QA Tag Deposit', {delay: 30});
                await expect(form.option(NAME), `„${NAME}“ is offered by the transaction form`).toBeVisible({timeout: 20_000});
                await page.keyboard.press('Escape');
                await form.cancel();
            }
        });
        const after = (await adminApi.search<any>(ENTITY, {size: 50})).filter(t => !String(t.name).startsWith('QA ')).map(t => `${t.id}:${t.name}:${t.active}`).sort();
        expect(after, 'the account’s own tags are as they were').toEqual(theirs);
    });
});
