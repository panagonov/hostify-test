import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {GridPage} from '../helpers/page-objects/GridPage';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 601 — Other features › Documents › Document custom fields (group 9, approved by the QA person 2026-12-08): one text field of
 * the DOCUMENTS, never Required, „AI significant“ OFF, from create to remove.
 * @qa-description: Documents › Document custom fields — поле „QA Doc field …“ за документите (никога задължително, AI significant изключено): отказ на празна форма, запис, API, колона в Documents, редакция, изтриване — колоната изчезва
 * @qa-level: regression
 *
 * Proves: an empty form is refused; „QA Doc field <run>“ (Hostify type Text, Type String, Show as list column ON, Required
 * OFF, AI significant OFF — the AI reads a significant field from every uploaded document: never on, the QA person
 * 2026-12-08) is saved from this page and read back through the API — a field of the documents (`index` document); the
 * Documents view offers it as a column (Customize view — the grid draws only the columns in sight); the edit gives a new name and help text (Required and AI significant stay off), read
 * back; Remove deletes it and its column leaves the Documents grid; a field that stays is a STOP.
 * Not here yet: the rights by role (the 10 / 6 split is asked — feedback/2026-12-08-1-0-62-inventory-for-the-documents-menu.md)
 * and a value on a document (no upload until the AI credit is answered — 604).
 * Creates: the document custom field ×1 (removed). Needs: 003.
 */
const SPEC = '601';
const ENTITY = 'gridCustomField'; // the page's own read: GET /gridCustomField/search?…&index=document (1.0.62)
const BASE = '/ourFeatures/documentManagement';
const NAME = qaName(`Doc field ${RUN_TAG}`);
const RENAMED = `${NAME} edited`;

/** The columns of the Documents view, as „Customize view“ lists them (the grid draws only the columns in sight: 1543). */
const documentColumns = async (page: import('@playwright/test').Page): Promise<string> => {
    const grid = new GridPage(page, 'document');
    await grid.goto(`${BASE}/documents`);
    await grid.waitLoaded();
    return grid.customizeViewText();
};

test.describe('601 documents › document custom fields', () => {
    test.setTimeout(600_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Doc field'));

    test('a documents’ field: saved, read back, a column of Documents, edited, removed — never required, never AI significant', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['ourFeatures', 'documentManagement', 'documentCustomFields'],
            url: new RegExp(`${BASE}/documentCustomFields`), path: `${BASE}/documentCustomFields`,
            createTitle: 'Create custom field', editTitle: /custom field|QA Doc field/i,
            required: ['type'], name: NAME, nameField: 'name_en',
            fill: async form => {
                await form.fill('name_en', NAME);
                await form.pickSelect('hostifyType', /^Text$/);
                await form.pickSelect('type', /^String$/);
                await form.setSwitch('showAsListColumn', true);
                await form.setSwitch('required', false);
                await form.setSwitch('aiSignificant', false);
            },
            saved: r => {
                expect(r.name_en ?? r.name?.en, 'Name').toBe(NAME);
                expect(String(r.index ?? ''), 'a field of the documents').toBe('document');
                expect(!!r.showAsListColumn, 'Show as list column').toBe(true);
                expect(!!r.required, 'NEVER required').toBe(false);
                expect(!!r.aiSignificant, 'NEVER AI significant').toBe(false);
            },
            created: async () => {
                expect(await documentColumns(page), 'the Documents view offers the field as a column (Customize view)').toContain(NAME);
            },
            checkEdit: async form => {
                expect(await form.switchState('required'), 'Required is off on the edit form').toBe('off');
                expect(await form.switchState('aiSignificant'), 'AI significant is off on the edit form').toBe('off');
            },
            edit: async form => {
                await form.fill('name_en', RENAMED);
                await form.fill('helpText', 'QA: edited help text.');
            },
            edited: r => {
                expect(r.name_en ?? r.name?.en, 'the new name').toBe(RENAMED);
                expect(r.helpText, 'the new Help text').toBe('QA: edited help text.');
                expect(!!r.required, 'still not required').toBe(false);
                expect(!!r.aiSignificant, 'still not AI significant').toBe(false);
            }
        });
        await test.step('removed: its column left the Documents view (else STOP)', async () => {
            const columns = await documentColumns(page);
            if (columns.includes(NAME))
                throw new Error(`STOP — the removed field „${RENAMED}“ is still a column of Documents at ${new Date().toISOString()}. Not retried.`);
        });
    });
});
