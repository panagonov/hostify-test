import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridLayout} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';

/**
 * 405 — Reporting › Market comparison (`listingBenchmarks`): looked at only (the QA person, 2026-12-01 — it may reach an
 * outside service for the market's data).
 * @qa-description: Reporting › Market comparison — само гледане: страницата се отваря, без Create за администратора на акаунта; нищо не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: the page opens through its address, is presentable and keeps its grid in its layout; it
 * offers no Create — a market comparison is created by the super administrator alone (the model's create; the grid hides
 * the button since 1.0.79, client 1.5.226 — QA-719); not one write leaves the browser. Creates: nothing. Needs: 003.
 */
test.describe('405 reporting › market comparison (look)', () => {
    // the title stays as the bug knows it (QA-719): the form is no longer offered, see the header
    test('the page and its form, closed with Cancel; nothing is written', async ({page, signInAs}, testInfo) => {
        test.setTimeout(300_000);
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'listingBenchmark');
        await grid.goto('/reporting/listingBenchmarks');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listingBenchmarks'));
        await checkGridLayout(grid);
        await expect(grid.createButton, 'no Create for the account administrator (the super administrator’s)').toHaveCount(0);
        expect(refused, 'nothing is written while the page is looked at').toEqual([]);
    });
});
