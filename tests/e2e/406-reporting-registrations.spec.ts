import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkGridLayout} from '../helpers/checks';
import {refuseWrites} from '../helpers/look';
import {pageForRole, signOut} from '../helpers/roles';

/**
 * 406 — Reporting › Registrations (`guestCheckins`) and Registered guests (`checkinGuests`): looked at only (the QA person,
 * 2026-12-01 — a registration may be sent to the guest and its data to the authorities).
 * @qa-description: Reporting › Registrations и Registered guests — само гледане: страниците и формите се отварят, формите се затварят с Cancel (без Save); правата; нищо не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: both pages open through their address, are presentable and keep their grids in their
 * layout; their create forms („Create guest checkin“, „Create checkin guest“) open (their fields recorded) and are closed
 * with Cancel — NEVER saved, nothing sent; not one write leaves the browser. Rights: the manager opens Registrations, the
 * booking agent does not. Creates: nothing. Needs: 003, 100.
 */
const PAGES = [
    {path: '/reporting/guestCheckins', entity: 'guestCheckin', create: /Create guest checkin/i},
    {path: '/reporting/checkinGuests', entity: 'checkinGuest', create: /Create checkin guest/i}
];

test.describe('406 reporting › registrations (look)', () => {
    test.setTimeout(600_000);

    test('both pages and their forms, closed with Cancel; nothing is written', async ({page, signInAs}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        for (const p of PAGES) {
            await test.step(p.entity, async () => {
                const grid = new GridPage(page, p.entity);
                await grid.goto(p.path);
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, p.entity));
                await checkGridLayout(grid);
                const form = await grid.openCreate(p.create);
                testInfo.annotations.push({type: `${p.entity}: полетата`, description: (await form.controlNames()).join(', ')});
                expectPresentable(await probePage(page, testInfo, `${p.entity}-form`));
                await form.cancel();
            });
        }
        expect(refused, 'nothing is written while the pages are looked at').toEqual([]);
    });

    test('rights: the manager opens Registrations, the booking agent does not', async ({page, signInAs}) => {
        for (const [who, opens] of [['manager', true], ['bookingAgent', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft((await pageForRole(page, '/reporting/guestCheckins', 'guestCheckin')).opens, `${who}: Registrations ${opens ? 'open' : 'are refused'}`).toBe(opens);
            });
        }
    });
});
