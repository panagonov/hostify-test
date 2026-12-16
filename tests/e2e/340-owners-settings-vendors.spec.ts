import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {qaName} from '../fixtures/test-data';
import {PrintTemplatesPage} from '../helpers/page-objects/PrintTemplatesPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';

/**
 * 340 — Other features › Owners settings › Vendors: one vendor through its form, from create to remove (group 12, the QA person
 * 2026-12-16: Vendors — the form; Print templates — look only; Vendor contracts and Cost category settings wait for the developer).
 * @qa-description: Owners settings › Vendors — доставчик през формата: отказ на празна (Name, Status), запис, четене през API, редакция, изтриване; Print templates — само гледане: шаблоните като в API, формата се отваря и се затваря с Cancel
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name and Status required); „QA Supplier Linen“ (Active, a legal name, a test e-mail) is saved —
 * the API gives back the same; the row's Edit changes the legal name and the API shows it; the row's Remove deletes it (a vendor
 * without contracts or costs has no relations). A vendor is the account's own record (read 2026-12-15: `tid` = QA Automation).
 * Named „QA Supplier …“ so that the known leftovers of 321 („QA Vendor …“, kept by their cost) are never touched.
 * Print templates (look only): the page opens and is presentable; its cards are the API's templates (the same count and names, each
 * „Active“); „Create a new print template“ opens its form (Name and Type required), closed with Cancel; NOT ONE write leaves the
 * browser; „Drag into the assistant“ (AI) is never touched.
 * Creates: vendor ×1 (removed at the end). Needs: 003 green.
 */
const SPEC = '340';
const ENTITY = 'vendor';
const NAME = qaName('Supplier Linen');
const EMAIL = 'qa.supplier.linen@hostify-qa.test';

test.describe('340 owners settings › vendors', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Supplier'));

    test('a vendor goes through its form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['ourFeatures', 'ownersSettings', 'vendors'], url: /\/ourFeatures\/ownersSettings\/vendors/,
            path: '/ourFeatures/ownersSettings/vendors', createTitle: 'Create vendor', editTitle: /vendor|QA Supplier/i,
            required: ['name', 'status'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickSelect('status', /^\s*Active\s*$/i);
                await form.fill('legalName', `${NAME} Ltd`);
                await form.fill('email', EMAIL);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(r.status, 'Status').toBe('active');
                expect(r.legalName, 'Legal name').toBe(`${NAME} Ltd`);
                expect(r.email, 'Email').toBe(EMAIL);
            },
            edit: async form => form.fill('legalName', `${NAME} Edited Ltd`),
            edited: r => expect(r.legalName, 'Legal name after the edit').toBe(`${NAME} Edited Ltd`)
        });
    });

    test('Print templates, look only: the cards are the API’s templates; the form opens and is closed with Cancel', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const templates = await adminApi.search<any>('printTemplate', {size: 100});
        await signInAs('admin');
        const pt = new PrintTemplatesPage(page);
        await pt.goto(PrintTemplatesPage.PATH);
        await pt.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'print-templates'));
        const heads = await pt.cardHeads();
        expect(heads.length, 'one card per template of the API').toBe(templates.length);
        for (const t of templates) {
            const head = heads.find(h => h.startsWith(String(t.name))) ?? '';
            expect.soft(head, `the card of „${t.name}“`).not.toBe('');
            expect.soft(head, `„${t.name}“ is shown with its status (${t.status})`).toMatch(new RegExp(`${t.status}$`, 'i'));
        }
        testInfo.annotations.push({type: 'Print templates', description: heads.join(' · ')});
        await pt.createButton.click();
        const form = new FormDrawer(page, 'Create print template');
        await form.waitOpen();
        for (const label of ['Name', 'Type'])
            await expect(form.formItem(label).locator('label.ant-form-item-required'), `„${label}“ is marked required`).toHaveCount(1);
        await form.cancel();
        await expect(form.root, 'the form is closed with Cancel').toBeHidden({timeout: 15_000});
        expect(refused, 'nothing was written').toEqual([]);
    });
});
