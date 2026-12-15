import {test, expect} from '../helpers/fixtures';
import {menuPagesFor, navigation} from '../helpers/navigation';
import {SweepSession, AWAITING_INVENTORY, AWAITING_INVENTORY_FOR_ROLES, MENU_CHROME} from '../helpers/sweep';
import {probeShot} from '../helpers/probe';
import {BasePage} from '../helpers/page-objects/BasePage';
import {GridPage} from '../helpers/page-objects/GridPage';
import type {QaRole} from '../fixtures/users';
import type {Response} from '@playwright/test';
import {toleratedAnswer} from '../helpers/tolerate';
import {reached} from '../helpers/reached';

/**
 * 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
 * @qa-description: права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене
 *
 * Proves, for each person of 100 (manager, revenue manager, booking agent, accountant, team supervisor, housekeeper, and the
 * maintenance technician of 1.0.69 — its menu is the housekeeper's, the inventory of 2026-12-04 does not know the role):
 * the live menu holds exactly the pages the inventory gives the role (a missing or an extra node is a finding; the
 * differences that wait for the developers' `npm run inventory` are reported as „чака inventory“ and are never red —
 * sweep.ts → AWAITING_INVENTORY); every page of the role opens through the menu, settles, is presentable and keeps its
 * grid in its layout (the sweep of 010); no API call of those pages is answered 4xx / 5xx (QA-75: a booking agent got
 * 403); up to five pages of the administrator only, opened by their address, show "Page not found" and no data.
 * ONE test per role: a cause that repeats on every page (a refused call of the navbar) is one finding of the role, not
 * one per page; the table role × page goes to the report (`role-access-<role>.json`); a page is photographed only
 * when it fails. Nothing is clicked but the menu. The property manager (no listings yet — 2xx), the invited person
 * (no password) and the inventory's `user`, `developer` (not created) are not among them (the property owner's
 * `listingOwner` went with the Owner Portal in 1.0.29).
 * Creates: nothing (the sign-ins write sessions of the people's telemetry). Needs: 100 (the people).
 */
const ROLES: QaRole[] = ['manager', 'revenueManager', 'bookingAgent', 'accountant', 'teamSupervisor', 'housekeeper', 'maintenanceTechnician'];
/**
 * The role whose pages the inventory gives: 1.0.69 „Maintenance technician“ is a copy of the housekeeper (`clonedFrom:
 * housekeeper` — „the housekeeper's experience with the task app“) and the inventory of 2026-12-04 does not know it yet, so
 * its menu is the housekeeper's (the QA person, 2026-12-11; seen the same in a look of 2026-12-11).
 */
const INVENTORY_ROLE: Partial<Record<QaRole, QaRole>> = {maintenanceTechnician: 'housekeeper'};
const inventoryRole = (role: QaRole): QaRole => INVENTORY_ROLE[role] || role;
/** Pages of the administrator only (by the inventory), tried by their address — the ones a role must not see. */
const ADMIN_ONLY = ['users', 'accountProfile', 'securityGroups', 'apiKeys', 'userSessions', 'accountBilling', 'workflowDefinitions'];

interface PageRow {
    page: string
    path: string
    kind: 'menu' | 'not the role\'s'
    opens: boolean
    api: string[]
}

const apiPath = (url: string) => (url.split('/api')[1] || url).split('?')[0];

for (const role of ROLES) {
    test.describe(`102 role access › ${role}`, () => {
        let session: SweepSession;
        test.use(SweepSession.fixturesOf(() => session));

        test.beforeAll(async ({browser}) => {
            session = await SweepSession.open(browser, role);
        });

        test.afterAll(async () => {
            await session?.close();
        });

        const pages = menuPagesFor(inventoryRole(role));

        test(`${role}: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused`, async ({}, testInfo) => {
            test.setTimeout(pages.length * 30_000 + 300_000);
            const rows: PageRow[] = [];

            await test.step('the live menu holds exactly the pages the inventory gives the role', async () => {
                const live = new Set(await session.sidebar.menuIds());
                const expected = new Set(navigation().pages.filter(p => !p.noMenu && p.roles.includes(inventoryRole(role))).map(p => p.id));
                const differs = (id: string) => expected.has(id) !== live.has(id);
                const waits = (id: string) => AWAITING_INVENTORY[id] || AWAITING_INVENTORY_FOR_ROLES[id];
                const awaiting = [...new Set([...expected, ...live])].filter(id => waits(id) && differs(id));
                testInfo.annotations.push({type: 'чака inventory', description: awaiting.length ? awaiting.map(id => `${id} (${waits(id)})`).join(', ') : 'няма'});
                const missing = [...expected].filter(id => !live.has(id) && !waits(id));
                const extra = [...live].filter(id => !expected.has(id) && !waits(id) && !MENU_CHROME.has(id));
                expect.soft(missing, `${role}: pages the inventory gives the role, missing from the live menu`).toEqual([]);
                expect.soft(extra, `${role}: nodes of the live menu the inventory does not give the role`).toEqual([]);
            });

            for (const nav of pages.filter(p => !AWAITING_INVENTORY[p.id])) {
                await test.step(`${nav.menuPath.join(' › ')} (${nav.path})`, async () => {
                    const api: string[] = [];
                    // a tolerated bug's exact answer (--tolerate QA-507) is counted by the console, not refused here
                    const listen = (res: Response) => { if (res.url().includes('/api/') && res.status() >= 400 && !toleratedAnswer(res)) api.push(`${res.status()} ${res.request().method()} ${apiPath(res.url())}`); };
                    session.page.on('response', listen);
                    const before = testInfo.errors.length;
                    // point Б (the QA person, 2026-12-11): the page's own message is the FIRST line of its error — each page is its own
                    // check (`expect(...).resolves` put a generic first line, the same for every page — QA-466–468), and the step is
                    // noted as reached (point A)
                    const opensMessage = `${role}: ${nav.id} opens and is presentable`;
                    reached(testInfo, opensMessage);
                    let why = '';
                    try {
                        // a page that fails is a finding of this step and the sweep goes on to the next page
                        if (!await session.visit(nav, testInfo, {shot: false})) why = 'the visit gave nothing';
                    } catch (e) {
                        why = String((e as Error)?.message || e).split('\n').slice(0, 8).join('\n');
                    } finally {
                        session.page.off('response', listen);
                    }
                    expect.soft(why, opensMessage).toBe('');
                    const opens = testInfo.errors.length === before;
                    if (!opens) await probeShot(session.page, testInfo, `${role}-${nav.id}`);
                    rows.push({page: nav.id, path: nav.path, kind: 'menu', opens, api: [...new Set(api)]});
                });
            }

            await test.step('the administrator\'s pages, by their address, show "Page not found" and no data', async () => {
                const base = new BasePage(session.page);
                const grid = new GridPage(session.page, 'page');
                for (const nav of navigation().pages.filter(p => ADMIN_ONLY.includes(p.id) && !p.noMenu && !p.roles.includes(inventoryRole(role))).slice(0, 5)) {
                    const api: string[] = [];
                    const listen = (res: Response) => { if (res.url().includes('/api/') && res.status() >= 400) api.push(`${res.status()} ${res.request().method()} ${apiPath(res.url())}`); };
                    session.page.on('response', listen);
                    try {
                        await base.goto(nav.path.replace(/^\/app/, ''));
                        await expect.soft(base.notFound, `${role}: ${nav.id} by its address shows "Page not found"`).toBeVisible({timeout: 30_000});
                        await expect.soft(grid.rows, `${role}: ${nav.id} shows no rows of data`).toHaveCount(0);
                    } finally {
                        session.page.off('response', listen);
                    }
                    rows.push({page: nav.id, path: nav.path, kind: 'not the role\'s', opens: false, api: [...new Set(api)]});
                }
            });

            // the table role × page, and the refusals of the role's OWN pages, one line per call with its pages
            await testInfo.attach(`role-access-${role}.json`, {body: JSON.stringify({role, rows}, null, 2), contentType: 'application/json'});
            const byCall = new Map<string, string[]>();
            for (const r of rows.filter(r => r.kind === 'menu')) for (const call of r.api) byCall.set(call, [...(byCall.get(call) || []), r.page]);
            const refusals = [...byCall].map(([call, on]) => `${call} — on ${on.length} page(s): ${on.slice(0, 5).join(', ')}${on.length > 5 ? ' …' : ''}`);
            const menuRows = rows.filter(r => r.kind === 'menu');
            testInfo.annotations.push({type: 'role-access', description: `${role}: ${menuRows.filter(r => r.opens).length}/${menuRows.length} pages open; ${refusals.length} refused call(s)`});
            reached(testInfo, `${role}: API answers 4xx / 5xx on the role's own pages`);   // QA-465, 524–526 (point A)
            expect.soft(refusals, `${role}: API answers 4xx / 5xx on the role's own pages`).toEqual([]);
        });
    });
}

/**
 * 1.0.69 — the Maintenance technician (the QA person, 2026-12-11): „its own and its team's tasks, their issues and expenses,
 * no money and no guest contacts; it reads the units' cleaning state but does not change it“. The pages of money, guests,
 * reservations, the inbox, the people and the dashboards say "Page not found" by their address; the role's rights (read by
 * the administrator) give the units READ only — the housekeeper's give them read and update (the cleaning state).
 */
test.describe('102 role access › maintenanceTechnician › what it may not', () => {
    const NOT_ITS = ['/guests', '/reservations', '/inbox/unifiedInbox', '/finance/invoices', '/settings/users', '/dashboards'];
    test('maintenanceTechnician: no money, no guests, no reservations, no inbox by address; the units are read only', async ({page, signInAs, adminApi}) => {
        await signInAs('maintenanceTechnician');
        await expect(page, 'it lands in the task app like the housekeeper').toHaveURL(/\/app\/operations\/tasks/, {timeout: 30_000});
        const base = new BasePage(page);
        const grid = new GridPage(page, 'page');
        for (const path of NOT_ITS) {
            await test.step(`${path} by its address shows "Page not found" and no data`, async () => {
                await base.goto(path);
                await expect.soft(base.notFound, `${path}: "Page not found" for the maintenance technician`).toBeVisible({timeout: 30_000});
                await expect.soft(grid.rows, `${path}: no rows of data`).toHaveCount(0);
            });
        }
        await test.step('the rights: the units read only (the housekeeper may update them)', async () => {
            const roles = await adminApi.search<any>('securityGroup', {size: 50});
            const rightsOf = (key: string) => (roles.find(r => r.roleKey === key)?.rights || []) as any[];
            const unit = (key: string) => rightsOf(key).find(r => r.entity === 'listingUnit')?.permissions || [];
            expect(rightsOf('maintenance').length, 'the role „maintenance“ exists with its rights').toBeGreaterThan(0);
            expect.soft(unit('maintenance'), 'the maintenance technician reads the units, never updates them').toEqual(['read']);
            expect.soft(unit('housekeeper'), 'the housekeeper reads and updates the units (the cleaning state)').toEqual(expect.arrayContaining(['read', 'update']));
            const money = rightsOf('maintenance').filter(r => /^(invoice|payment|paymentTransaction|ownerStatement|ownerPayment|creditCard|guest)$/.test(r.entity));
            expect.soft(money.map(r => r.entity), 'no right on money or on guests').toEqual([]);
        });
    });
});
