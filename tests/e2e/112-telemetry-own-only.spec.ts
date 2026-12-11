import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';

/**
 * 112 — another person's old Telemetry address is refused: a booking agent who opens the administrator's
 * `/app/settings/users/<id>/telemetry` gets the router's „Error 404 — Page not found“, not titled „Settings / Users“ (QA-505).
 * @qa-description: Telemetry — booking agent на стария адрес на чужда Telemetry вижда „Page not found“ (без заглавие „Settings / Users“); само гледане
 *
 * Since 1.0.56 a person's Telemetry (Usage) is the super administrator's alone (the release notes): the checks of the
 * administrator's own Telemetry tab and of what a booking agent / housekeeper get from its requests were REMOVED on 2026-12-09
 * (the QA person: QA-687 / QA-688 declined „тест“). (Seen 2026-12-09: the administrator on that address gets the person's Info.)
 * Creates: nothing. Needs: 100 (the booking agent).
 */
test.describe('112 telemetry › own only', () => {
    // QA-505 (filed by hand 2026-11-25, its own check since 2026-12-05): the router's 404 of another person's Telemetry kept the
    // title of the page it stands in — „Settings / Users“ — over „Error 404“
    test('the refused Telemetry page (404) is not titled „Settings / Users“', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('bookingAgent');
        await page.goto(`/app/settings/users/${adminApi.user.id}/telemetry`);
        const base = new BasePage(page);
        await expect(base.notFound, 'the administrator\'s Telemetry by its address shows "Page not found"').toBeVisible({timeout: 30_000});
        const title = await base.headerText();
        testInfo.annotations.push({type: 'заглавие', description: title || '(празно)'});
        expect(title, 'the 404 is not titled „Settings / Users“').not.toMatch(/Settings\s*\/\s*Users/);
    });
});
