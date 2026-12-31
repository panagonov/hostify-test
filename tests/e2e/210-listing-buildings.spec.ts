import {test, expect} from '../helpers/fixtures';
import {formJourney, cleanBefore} from '../helpers/journey';
import {qaName, RUN_TAG} from '../fixtures/test-data';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {Seed, reportLeftovers} from '../helpers/seed';

/**
 * 210 — Listings › Buildings: one building through its form, from create to remove.
 * @qa-description: Listings › Buildings — сграда през формата: отказ на празна, запис, четене през API, редакция, изтриване; връзката сграда → единица на наша обява; права по роли
 * @qa-level: regression
 *
 * Proves: the page opens through the menu; an empty form is refused (Building name required); „QA Building 1“ is saved
 * with its street, number and postcode — the API gives back the same; the row's Edit changes the street and the API
 * shows it; the row's Remove deletes it.
 * The link (the QA person, 2026-12-17): our building (API) is given to a unit of our listing (API) through the unit's Edit form
 * (Listings › Units) — the API gives the unit's building back and the Units grid's „Building“ column names it; the unit is removed,
 * then the building (a delete refused is a STOP). Rights (the role settings read on 2026-12-17: listingBuilding „all“ — manager;
 * „read“ — accountant, booking agent, property manager, revenue manager, team supervisor; none — housekeeper, maintenance technician;
 * the inventory: the page — admin, manager): the manager opens Buildings through the menu and has Create; every other role of 100
 * has no Create at the page's address (what is shown is recorded).
 * Creates: listingBuilding ×2, listing ×1 (API; archived), listingUnit ×1 (all but the listing removed in the spec). Needs: 003, 100.
 */
const SPEC = '210';
const ENTITY = 'listingBuilding';
const NAME = qaName('Building 1');

test.describe('210 listings › buildings', () => {
    test.setTimeout(300_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Building'));

    test('a building goes through its form: refused empty, created, read back, edited, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['listingsMenu', 'listingBuildings'], url: /\/app\/listingsMenu\/listingBuildings/,
            path: '/listingsMenu/listingBuildings', createTitle: 'Create listing building', editTitle: /listing building|QA Building 1/i,
            required: ['name'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.fill('address,street', 'QA Street');
                await form.fill('address,streetNumber', '1');
                await form.fill('address,postcode', '1000');
            },
            saved: r => {
                expect(r.name, 'Building name').toBe(NAME);
                expect(r.address?.street, 'Street').toBe('QA Street');
                expect(String(r.address?.streetNumber), 'Street number').toBe('1');
                expect(String(r.address?.postcode), 'Postcode').toBe('1000');
            },
            edit: async form => form.fill('address,street', 'QA Street 2'),
            edited: r => expect(r.address?.street, 'the edited Street').toBe('QA Street 2')
        });
    });

    test('the link: our building given to a unit of our listing through the unit\'s form; removed', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const building = qaName(`Building Link ${RUN_TAG}`);
        const unitName = `QA Unit Building ${RUN_TAG}`;
        let buildingId = '', unitId = '';
        try {
            const listing = await seed.listing(`QA Building Listing ${RUN_TAG}`, {price: 100});
            const b: any = await adminApi.must('POST', '/listingBuilding', {name: building, address: {street: 'QA Street', streetNumber: '2', postcode: '1000'}});
            buildingId = b.id;
            const u: any = await adminApi.must('POST', '/listingUnit', {listing: {id: listing.id}, name: unitName, active: true});
            unitId = u.id;
            await signInAs('admin');
            const sidebar = new Sidebar(page);
            await sidebar.openGroup('listingsMenu');
            await sidebar.openItem(['listingUnits']);
            const grid = new GridPage(page, 'listingUnit');
            await grid.waitLoaded();
            try {
                await grid.search(unitName);
                await grid.rowAction(grid.row(unitName), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, new RegExp(`listing unit|${unitName}`, 'i'));
                await form.waitOpen();
                await form.pickFirst('building', new RegExp(building), building);
                await form.saveAndClose();
                await expect.poll(async () => JSON.stringify((await adminApi.read<any>('listingUnit', unitId))?.building ?? null),
                    {message: 'the unit\'s building is ours (API)', timeout: 30_000}).toContain(buildingId);
                testInfo.annotations.push({type: 'сградата на единицата (API)', description: JSON.stringify((await adminApi.read<any>('listingUnit', unitId))?.building ?? null).slice(0, 300)});
                await page.reload();
                await grid.waitLoaded();
                await grid.search(unitName);
                testInfo.annotations.push({type: 'редът в Units', description: (await grid.row(unitName).innerText()).replace(/\s+/g, ' | ').slice(0, 300)});
                await expect(grid.row(unitName), 'the Units grid names the building').toContainText(building, {timeout: 30_000});
            } finally {
                await grid.clearFilters();
            }
        } finally {
            if (unitId) {
                const gone = await adminApi.remove('listingUnit', unitId);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — listingUnit „${unitName}“ (${unitId}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            if (buildingId) {
                const gone = await adminApi.remove(ENTITY, buildingId);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — listingBuilding „${building}“ (${buildingId}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, await seed.cleanup());
        }
    });

    test('rights: the manager has Buildings and Create', async ({page, signInAs}) => {
        await signInAs('manager');
        const sidebar = new Sidebar(page);
        await sidebar.openGroup('listingsMenu');
        await sidebar.openItem(['listingBuildings']);
        const grid = new GridPage(page, ENTITY);
        await grid.waitLoaded();
        await expect(grid.createButton, 'the manager has Create').toBeEnabled({timeout: 15_000});
    });

    // one test per role, a fresh page each; the address opened after the menu's Listings (an address typed right after the
    // sign-in leaves the page blank — the look of 2026-12-17)
    for (const role of ['revenueManager', 'bookingAgent', 'accountant', 'teamSupervisor', 'housekeeper', 'maintenanceTechnician'] as const) {
        test(`rights: ${role} has no Create on Buildings`, async ({page, signInAs}, testInfo) => {
            await signInAs(role);
            const sidebar = new Sidebar(page);
            await sidebar.openGroup('listingsMenu');
            await sidebar.openItem(['listings']);
            const grid = new GridPage(page, ENTITY);
            await grid.waitLoaded();
            await grid.goto('/listingsMenu/listingBuildings');
            await grid.settle(15_000);
            await expect(grid.createButton, `${role}: no Create`).toBeHidden();
            const shown = (await page.locator('body').innerText()).match(/Error \d{3}|Page not found|Access denied|not allowed|permission/i);
            const rows = await page.locator('.ant-table-row').count();
            testInfo.annotations.push({type: `Buildings — ${role}`, description: `${shown ? `„${shown[0]}“` : 'без съобщение'}; редове в грида: ${rows}`});
        });
    }
});
