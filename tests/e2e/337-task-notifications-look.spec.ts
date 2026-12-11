import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkItemTabs} from '../helpers/checks';
import {pageForRole, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';

/**
 * 337 — Tasks › Notifications (task notification settings): LOOKED AT only.
 * @qa-description: Tasks › Notifications — само гледане: грид (12 настройки), страница на запис, формата се отваря и се затваря с Cancel; таблицата събитие / активна / канали / получатели в отчета; нищо не се записва
 * @qa-level: full
 *
 * Proves: the grid of the 12 settings opens and is presentable; a record page opens with its tabs; „Create a new task
 * notification setting“ opens and is closed with Cancel; the settings as they are (event, active, channels, recipients)
 * are written into the report — a change between versions shows; NOT ONE write leaves the browser (refused and listed).
 * Never: Save, Active switched, Remove, „Send the summary“ (the QA person, 2026-11-30). Rights: admin and manager.
 * Creates: nothing. Needs: 003, 100.
 */
const ENTITY = 'taskNotificationSetting';

test.describe('337 tasks › notification settings (look)', () => {
    test.setTimeout(300_000);

    test('the settings are looked at: grid, record page, the form closed with Cancel; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const settings = await adminApi.search<any>(ENTITY, {size: 50});
        testInfo.annotations.push({type: 'настройки на известията', description: settings.map(s => `${s.event}: ${s.active ? 'активна' : 'изключена'}, ${(s.channels || []).join('+')} → ${(s.recipients || []).join('+')}`).join('; ')});
        expect(settings.length, 'the settings of the account').toBeGreaterThanOrEqual(12);
        await signInAs('admin');
        const grid = new GridPage(page, ENTITY);
        await grid.goto('/operations/taskNotificationSettings');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'taskNotificationSettings'));
        await test.step('a record page opens with its tabs', async () => {
            await checkItemTabs(grid, grid.rows.first(), testInfo);
        });
        await test.step('the create form opens and is closed with Cancel', async () => {
            await grid.goto('/operations/taskNotificationSettings');
            await grid.waitLoaded();
            const form = await grid.openCreate('Create task notification setting');
            expectPresentable(await probePage(page, testInfo, 'taskNotificationSetting-form'));
            await form.cancel();
        });
        const after = await adminApi.search<any>(ENTITY, {size: 50});
        expect(after.map(s => `${s.id}:${s.active}`).sort(), 'the settings are as they were').toEqual(settings.map(s => `${s.id}:${s.active}`).sort());
        expect(refused, 'nothing was written while the settings were looked at').toEqual([]);
    });

    test('rights: the administrator and the manager have the page; the housekeeper does not', async ({page, signInAs}) => {
        await refuseWrites(page);
        for (const [who, has] of [['admin', true], ['manager', true], ['housekeeper', false]] as const) {
            await test.step(`${who}: ${has ? 'has' : 'has not'} the page`, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft((await pageForRole(page, '/operations/taskNotificationSettings', ENTITY)).opens, `${who}: the page opens`).toBe(has);
            });
        }
    });
});
