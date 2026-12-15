import {test, expect} from '../helpers/fixtures';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';

/**
 * 217 — Listings › Rental agreements (1.0.69): the rental agreement templates' own page — LOOK ONLY (the QA person,
 * 2026-12-11: the new things of 1.0.64–1.0.76).
 * @qa-description: Listings › Rental agreements (1.0.69) — само гледане: страницата през менюто, колоните, формата се отваря и се затваря с Cancel; нищо не се пише
 * @qa-level: regression
 *
 * The release: „Listings › Rental agreements: the rental agreement templates have their own page, with Preview as PDF and
 * Duplicate. The existing agreements move there.“ Proves: Listings › Rental agreements opens through the menu
 * (`rentalAgreementTemplates`); the grid has its columns (Name, Channels, Active, Date created) and its total is the API count;
 * the screen is presentable; the Create form opens, every tab is looked at, an empty save is refused, the form is closed with
 * Cancel — NOT ONE write leaves the browser. No template is made: the account has none, so whose a template is (its `tid`)
 * cannot be told by reading — the QA person is asked first (CLAUDE.md); Preview as PDF and Duplicate wait for that answer.
 * Creates: nothing. Needs: 003.
 */
const ENTITY = 'rentalAgreementTemplate';
const COLUMNS = [/^NAME$/i, /^CHANNELS$/i, /^ACTIVE$/i, /^DATE CREATED$/i];

test.describe('217 listings › rental agreements, look only', () => {
    test.setTimeout(300_000);

    test('Rental agreements opens through the menu; its columns and total; the Create form is refused empty and closed with Cancel; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('listingsMenu');
        await sidebar.openItem(['rentalAgreementTemplates']);
        await expect(page).toHaveURL(/\/app\/listingsMenu\/rentalAgreementTemplates/);
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        await grid.clearFilters();
        expectPresentable(await probePage(page, testInfo, 'rentalAgreementTemplates'));
        const labels = (await grid.columns()).map(c => c.label);
        for (const c of COLUMNS) expect.soft(labels.some(l => c.test(l)), `the column ${c}`).toBe(true);
        const counted = await adminApi.count(ENTITY);
        testInfo.annotations.push({type: 'шаблони за договор', description: String(counted)});
        expect(await grid.total(), 'the grid\'s total is the API count').toBe(counted);
        await checkCreateForm(grid, testInfo, /rental agreement/i);   // opened, every tab looked at, refused empty, closed with Cancel
        expect(refused, 'nothing was written while the page was looked at').toEqual([]);
    });
});
