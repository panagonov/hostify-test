import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {formJourney, cleanBefore} from '../helpers/journey';
import {qaName} from '../fixtures/test-data';
import {tolerateDuring} from '../helpers/tolerate';

/**
 * 230 — Guests: one guest through its form, from create to remove; a wrong e-mail is refused.
 * @qa-description: Guests — гост през формата: отказ на празна и на грешен имейл, запис, четене през API, редакция, изтриване
 * @qa-level: regression
 *
 * Proves: the page opens through the menu; an empty form is refused (First name required); an e-mail without a domain is
 * refused; „QA Guest Ana“ is saved with her e-mail of @hostify-qa.test, a fictional phone and her last name — the API gives
 * back the same; the row's Edit sets Is verified and the API shows it; the row's Remove deletes her. Nothing is sent to
 * the guest (the address is a .test one; no message is written).
 * Her address carries its country (Bulgaria, 1.0.84) — read back through the API. The list (1.0.81) offers no page over 100 rows
 * and, with more than 100 guests, its pages of 100 reach every guest (the total = the API's count).
 * Creates: guest ×1 (removed at the end). Needs: 003 green.
 */
const SPEC = '230';
const ENTITY = 'guest';
const FIRST = 'QA Guest';
const LAST = 'Ana';
const NAME = qaName('Guest Ana');
const EMAIL = 'qa.guest.ana@hostify-qa.test';
const PHONE = '+359000000001';
const COUNTRY = 'Bulgaria';

test.describe('230 guests', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Guest'));

    test('an e-mail without a domain is refused by the form', async ({page, signInAs}) => {
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/guests');
        await grid.waitLoaded();
        const form = await grid.openCreate('Create guest');
        await form.fill('firstName', FIRST);
        // QA-539: the client logs this refusal as a console error — tolerated ONLY in this step (with --tolerate QA-539)
        await tolerateDuring('QA-539', async () => {
            await form.fill('email', 'qa.guest.ana@');
            await form.save();
            await expect(form.root.locator('.ant-form-item-explain-error').first(), 'the e-mail without a domain is refused').toBeVisible({timeout: 15_000});
            await form.cancel();
        });
    });

    test('a guest goes through her form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['guests'], url: /\/app\/guests/,
            path: '/guests', createTitle: 'Create guest', editTitle: /guest|QA Guest Ana/i,
            required: ['firstName'], name: NAME,
            fill: async form => {
                await form.fill('firstName', FIRST);
                await form.fill('lastName', LAST);
                await form.fill('email', EMAIL);
                await form.fill('phone', PHONE);
                // 1.0.84: the address carries its country (the QA person, 2026-12-15) — picked in the form, read back below
                await form.pickSelect('address,country', COUNTRY);
            },
            saved: r => {
                expect(r.firstName, 'First name').toBe(FIRST);
                expect(r.lastName, 'Last name').toBe(LAST);
                expect(r.email, 'Email').toBe(EMAIL);
                expect(String(r.phone).replace(/\s/g, ''), 'Phone').toBe(PHONE);
                const address = Array.isArray(r.address) ? r.address[0] : r.address;
                expect(address?.country?.name_en ?? address?.country?.name, 'the country of her address').toBe(COUNTRY);
            },
            edit: async form => form.setSwitch('isVerified', true),
            edited: r => expect(r.isVerified, 'Is verified after Edit').toBe(true)
        });
    });

    // 1.0.81: a list never asks the API for more than its page of 100, and every row stays reachable (the QA person, 2026-12-15).
    // Needs more than 100 guests — the account keeps the known leftovers of the runs until 002 wipes them; fewer → said, not checked.
    test('the list offers at most 100 rows a page and reaches every guest', async ({page, signInAs, adminApi}, testInfo) => {
        const count = await adminApi.count(ENTITY);
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/guests');
        await grid.waitLoaded();
        await grid.clearFilters();
        expect(await grid.total(), 'the total = the API’s count').toBe(count);
        const sizes = await grid.pageSizeOptions();
        testInfo.annotations.push({type: 'страници', description: `${count} гости; размери: ${sizes.join(', ')}`});
        expect(sizes.filter(n => n > 100), 'no page size over 100').toEqual([]);
        expect(sizes, 'a page of 100 is offered').toContain(100);
        test.skip(count <= 100, `${count} гости — нужни са над 100, за да се види втора страница от 100 (проверено само предлагането)`);
        await grid.setPageSize(100);
        expect(await grid.rows.count(), 'the first page holds 100 rows').toBe(100);
        const last = await grid.lastPageNumber();
        expect(last, 'the pages of 100').toBe(Math.ceil(count / 100));
        await grid.goToPage(last);
        expect(await grid.rows.count(), 'the last page holds the rest — every guest is reachable').toBe(count - 100 * (last - 1));
    });
});
