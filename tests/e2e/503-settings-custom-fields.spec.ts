import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {Seed, reportLeftovers} from '../helpers/seed';
import {qaName, RUN_TAG} from '../fixtures/test-data';
import {refuseWrites} from '../helpers/look';

/**
 * 503 — Settings › Custom fields + Data shape (group 7, approved 2026-12-01): one text field of the GUESTS, NEVER Required
 * (a required field would break the guest forms of the other specs), from create to remove, with a value on our guest.
 * @qa-description: Settings › Custom fields — поле „QA Guest note …“ за гостите (никога задължително): отказ на празна, запис, API, в Data shape и в изгледа Guests, стойност на наш гост (форма, API, колона), редакция, изтриване — полето изчезва от формата на госта
 * @qa-level: regression
 *
 * Proves (the approved scenario): an empty form is refused (Name (en) — 1.0.48); created from the view Guests (that view ties it to the guests — no Index field on the form); „QA Guest note <run>“ (Guests, text, Show as list
 * column ON, Required OFF) saved, read back; it is in Data shape › Guests and in the view Guests of Custom fields; our guest
 * (API) shows the field on its form — a value typed and saved, the API reads it, the Guests grid shows it in its column;
 * the edit gives a new name and help text (Required stays off); Remove deletes it — it leaves Data shape and the guest's
 * form; a field that stays is a STOP.
 * 1.0.48 (release notes): „a field name stays unique“ → TODO trial: a second field of the same name refused.
 * Creates: guest ×1 (API; removed or a known leftover), the custom field ×1 (removed). Needs: 003.
 */
const SPEC = '503';
const ENTITY = 'gridCustomField'; // the page's own read: GET /gridCustomField/search?…&index=guest (1.0.48)
const NAME = qaName(`Guest note ${RUN_TAG}`);
const RENAMED = `${NAME} edited`;
const VALUE = 'QA: prefers a late check-in.';

test.describe('503 settings › custom fields', () => {
    test.setTimeout(600_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Guest note'));

    test('a guests’ field: Data shape, a value on our guest, its column; removed from the guest form; never required', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        let fieldKey = '';
        const guestForm = async (guest: any): Promise<FormDrawer> => {
            const guests = new GridPage(page, 'guest');
            await guests.goto('/guests');
            await guests.waitLoaded();
            await guests.search(guest.lastName);
            await guests.rowAction(guests.row(guest.lastName), /^\s*Edit\s*$/);
            const form = new FormDrawer(page, /guest|QA/i);
            await form.waitOpen();
            return form;
        };
        const inDataShape = async (label: string) => {
            // 1.0.103 (the look of 2026-12-22): Data shape lists the models with their counts („Guest · 40 fields · 6 links“); a
            // click on a model shows its fields on the right — a field is counted there, once a standard one („Last name“) shows
            await page.goto('/app/settings/dataShape');
            await page.getByText('Guest', {exact: true}).first().click();
            await expect(page.getByText('Last name', {exact: true}).first(), 'Data shape › Guest shows its fields').toBeVisible({timeout: 30_000});
            return page.getByText(label, {exact: true}).count();
        };
        try {
            const guest = await seed.guest('QA', `G7 Note ${RUN_TAG}`, `qa.g7.note.${RUN_TAG}@hostify-qa.test`.toLowerCase());
            await formJourney(page, signInAs, adminApi, testInfo, {
                spec: SPEC, entity: ENTITY, menu: ['settings', 'customFields'], url: /\/app\/settings\/customFields/,
                path: '/settings/customFields', createTitle: 'Create custom field', editTitle: /custom field|QA Guest note/i,
                required: [], name: NAME, // 1.0.48: the one required field is Name (en) — its mark is on the language TAB, not on a field; the empty save is still refused
                nameField: 'name_en', view: 'Guests',
                fill: async form => {
                    await form.fill('name_en', NAME);
                    await form.pickSelect('hostifyType', /^Text$/);
                    await form.pickSelect('type', /^String$/);
                    // a guests' field is always a column of the Guests list: „Show as list column“ is offered only for the
                    // listings' and the reservations' fields, which choose (QA-737, the developer 2026-12-18) — the column is
                    // checked below, in the Guests grid; looked for in its own section „Where it shows“ (1.0.102 sections), where a
                    // listings' field has it (the next test)
                    await form.openSection(/Where it shows/i);
                    await expect(form.control('showAsListColumn'), '„Show as list column“ is not offered for a guests’ field').toBeHidden({timeout: 10_000});
                    await form.setSwitch('required', false);
                },
                saved: r => {
                    expect(r.name_en ?? r.name?.en, 'Name').toBe(NAME);
                    expect(String(r.index ?? ''), 'a field of the guests').toMatch(/guest/i);
                    expect(!!r.required, 'NEVER required').toBe(false);
                    fieldKey = String(r.key ?? r.field ?? r.name ?? '');
                },
                created: async () => {
                    const grid = new GridPage(page, ENTITY);
                    await grid.goto('/settings/customFields');
                    await grid.waitLoaded();
                    await grid.openView(/^Guests$/);
                    await grid.search(NAME);
                    await expect(grid.row(NAME), 'in the view Guests').toBeVisible({timeout: 30_000});
                    expect(await inDataShape(NAME), 'in Data shape › Guest (the model’s fields)').toBeGreaterThan(0);
                    // our guest: the field on its form, a value saved, read back, shown in the Guests grid's column
                    const form = await guestForm(guest);
                    await expect(form.formItem(NAME), 'the guest form shows the field').toBeVisible({timeout: 20_000});
                    await form.formItem(NAME).locator('input, textarea').first().fill(VALUE);
                    await form.saveAndClose();
                    const g = await adminApi.read<any>('guest', guest.id);
                    testInfo.annotations.push({type: 'стойност', description: `field key „${fieldKey}“`});
                    expect(JSON.stringify(g), 'the API gives the guest’s value').toContain(VALUE);
                    const guests = new GridPage(page, 'guest');
                    await guests.goto('/guests');
                    await guests.waitLoaded();
                    await guests.search(guest.lastName);
                    await expect(guests.row(guest.lastName), 'the Guests grid shows the value in its column').toContainText(VALUE, {timeout: 20_000});
                },
                checkEdit: async form => {
                    expect(await form.switchState('required'), 'Required is off on the edit form').toBe('off');
                },
                edit: async form => {
                    await form.fill('name_en', RENAMED);
                    await form.fill('helpText', 'QA: edited help text.');
                },
                edited: r => {
                    expect(r.name_en ?? r.name?.en, 'the new name').toBe(RENAMED);
                    expect(r.helpText, 'the new Help text').toBe('QA: edited help text.');
                    expect(!!r.required, 'still not required').toBe(false);
                }
            });
            await test.step('removed: it leaves Data shape and the guest’s form (else STOP)', async () => {
                const left = await inDataShape(RENAMED);
                const form = await guestForm(guest);
                const onForm = await form.formItem(RENAMED).count();
                await form.cancel();
                if (left || onForm) throw new Error(`STOP — the removed field „${RENAMED}“ stays (Data shape: ${left}, the guest form: ${onForm}) at ${new Date().toISOString()}. Not retried.`);
            });
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });

    // 1.0.71 (the QA person, 2026-12-11): „"Show as list column" decides whether a field of your own is a column of the listings
    // and reservations lists … The field's form opens with its kind, in four sections.“ LOOK ONLY: the Create form of the view
    // „Listings“ is opened, read and closed with Cancel. On 1.0.76 the control is not there (two sections) — red until the
    // developer answers (feedback/2026-12-11-1-0-76-custom-field-show-as-list-column-missing.md).
    test('a listings’ field (1.0.71): the Create form offers „Show as list column“ — looked at, closed with Cancel', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/settings/customFields');
        await grid.waitLoaded();
        await grid.openView(/^Listings$/);
        const form = await grid.openCreate('Create custom field');
        const sections = await form.root.locator('[data-test^="section-"]').evaluateAll(els => els.map(e => (e.getAttribute('data-test') || '').slice(8)));
        testInfo.annotations.push({type: 'секции на формата', description: sections.join(', ')});
        await form.openSection(/Where it shows/i);
        await expect.soft(form.control('showAsListColumn'), '„Show as list column“ on the Create form of a listings’ field (1.0.71)').toBeVisible({timeout: 10_000});
        await form.cancel();
        expect(refused, 'nothing was written').toEqual([]);
    });
});
