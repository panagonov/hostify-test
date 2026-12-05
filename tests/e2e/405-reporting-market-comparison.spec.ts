import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridLayout} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';

/**
 * 405 — Reporting › Market comparison (`listingBenchmarks`): looked at only (the QA person, 2026-12-01 — it may reach an
 * outside service for the market's data).
 * @qa-description: Reporting › Market comparison — само гледане: страницата и формата „Market comparison“ се отварят и формата се затваря с Cancel (без Save); нищо не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: the page opens through its address, is presentable and keeps its grid in its layout; the
 * form „Market comparison“ opens (its fields recorded) and is closed with Cancel — NEVER saved (the map of 1.0.29: an empty
 * Save was not refused in the form); not one write leaves the browser. Creates: nothing. Needs: 003.
 */
test.describe('405 reporting › market comparison (look)', () => {
    test('the page and its form, closed with Cancel; nothing is written', async ({page, signInAs}, testInfo) => {
        test.setTimeout(300_000);
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const grid = new GridPage(page, 'listingBenchmark');
        await grid.goto('/reporting/listingBenchmarks');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'listingBenchmarks'));
        await checkGridLayout(grid);
        const form = await grid.openCreate(/Market comparison/i);
        testInfo.annotations.push({type: 'полетата на формата', description: (await form.controlNames()).join(', ')});
        expectPresentable(await probePage(page, testInfo, 'listingBenchmarks-form'));
        await form.cancel();
        expect(refused, 'nothing is written while the page is looked at').toEqual([]);
    });
});
