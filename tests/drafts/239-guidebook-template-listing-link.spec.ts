import {test, expect} from '../helpers/fixtures';
import type {Page} from '@playwright/test';
import {BasePage} from '../helpers/page-objects/BasePage';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {cleanBefore} from '../helpers/journey';
import {pageForRole, signOut} from '../helpers/roles';
import {rememberCreated} from '../helpers/state';
import {Seed, reportLeftovers} from '../helpers/seed';
import type {ApiHelper} from '../helpers/api';
import {RUN_TAG} from '../fixtures/test-data';
import type {QaRole} from '../fixtures/users';

/**
 * 239 — Listings › Guidebook templates: a template reaches the Guest guide of the listing it names, and only that one (basic
 * function 1, „Обяви“; the QA person, 2026-12-29: „Guidebook — връзката на шаблон с НАША обява … само гледане там,
 * редакцията на Guest guide е забранена; и правата по роли“). 215 takes a template through its form with All listings OFF
 * (it reaches no listing); this spec names OUR listing in it. The release (1.0.69, hydra-guest-guide 1.19.1): „a guidebook
 * template saves with its places and tags; the guest hears only the templates of the place“; the place's Guest guide tab has
 * a section „Templates“ (216).
 * DRAFT (2026-12-29, written during the night run, not tried): it lives in tests/drafts/ until its trial after the run —
 * a file in tests/e2e/ would join the night's regression untried. At the trial: the data-test of the template's listings
 * (places) field — `LISTINGS_FIELD`, the form's control names are written in the report — and what the Templates section
 * shows of a template (its name is looked for); the rights' expectations from the roles' settings (null = not read yet:
 * the step fails, it never passes by chance).
 * @qa-description: Listings › Guidebook templates — шаблон, насочен към НАША обява: стига до таба Guest guide на нея (само гледане), не и до друга наша обява, изчезва след изтриването; правата по роли
 * @qa-level: regression
 *
 * Proves, with two inactive listings of ours, A and B (API): „QA Guidebook Link …“ is made through the form with All listings
 * OFF, no listing, English, Active — the Guest guide of A does not show it (the guide's read through the API and the tab);
 * the row's Edit names listing A in the template — the API reads A in the template; A's Guest guide shows it (the API's
 * guide and the tab's Templates section), B's does not; the row's Remove deletes it — the API no longer reads it and A's
 * Guest guide no longer shows it. Every look at a Guest guide is guarded: NOT ONE write leaves the browser (the guide is
 * read by `POST /appliance/guideOfPlace` — a read); in the tab nothing is clicked. Rights: each role of 100 — whether
 * Guidebook templates opens and whether its Create is there and enabled (by its state, never pressed).
 * Never: a section of the Guest guide edited, an appliance, a step, a mark, a code or a door number added, „Create a rule“,
 * „Read with AI“ / „Search the web“ (the AI), the guest's page opened for a guest.
 * Creates: listing ×2 (API; archived — known leftovers), guidebookTemplate ×1 (the form; removed through the form).
 * Needs: 003, 100 (the people of the roles).
 */
const SPEC = '239';
const ENTITY = 'guidebookTemplate';
const NAME = `QA Guidebook Link ${RUN_TAG}`;
/** The data-test of the template's listings (places) field — read from the form's control names at the trial. */
const LISTINGS_FIELD = 'listings';

/** Who has Guidebook templates and its Create — from the roles' settings (`securityGroup` rights on guidebookTemplate, read
 *  2026-12-30, 1.0.127): the manager „all“, the property manager „read“, every other role none. The property manager's person
 *  exists only after 100a (kept out of the chain), so the role is not signed in here (as in 600). */
const RIGHTS: Record<Exclude<QaRole, 'admin' | 'propertyManager'>, {opens: boolean | null; creates: boolean | null}> = {
    manager: {opens: true, creates: true},
    revenueManager: {opens: false, creates: false},
    bookingAgent: {opens: false, creates: false},
    accountant: {opens: false, creates: false},
    teamSupervisor: {opens: false, creates: false},
    housekeeper: {opens: false, creates: false},
    maintenanceTechnician: {opens: false, creates: false}
};

/** The guide of a listing as the tab reads it (`POST /appliance/guideOfPlace` — a read): does it name the template? */
async function guideNames(api: ApiHelper, listingId: string, template: {id: string; name: string}): Promise<boolean> {
    const res = await api.post('/appliance/guideOfPlace', {listing: {id: listingId}});
    expect(res.status, 'the guide of the listing is read').toBeLessThan(400);
    const text = JSON.stringify(res.data ?? res);
    return text.includes(template.id) || text.includes(template.name);
}

/** The listing's Guest guide tab, LOOKED at only: every write refused and listed; nothing clicked. The text of the tab. */
async function lookAtGuide(page: Page, listingId: string): Promise<{text: string; refused: string[]}> {
    const refused = await refuseWrites(page);
    try {
        const base = new BasePage(page);
        await base.goto(`/listingsMenu/listings/${listingId}/guestGuide`);
        await base.settle(20_000);
        const panel = new ItemPage(page).guestGuide;
        await expect(panel, 'the Guest guide is drawn').toBeVisible({timeout: 30_000});
        await expect(panel, 'the guide is read (not „could not be read“)').not.toContainText(/could not be read/i, {timeout: 30_000});
        await expect(panel, 'the section „Templates“').toContainText('Templates', {timeout: 30_000});
        return {text: (await panel.innerText()).replace(/\s+/g, ' '), refused: [...refused]};
    } finally {
        // only the page's own guard of this look goes away — the network guard of the fixtures is the context's
        await page.unroute('**/api/**');
    }
}

test.describe('239 listings › guidebook template › our listing', () => {
    test.setTimeout(900_000);
    test.beforeAll(async () => cleanBefore(ENTITY, SPEC, 'QA Guidebook Link'));

    test('the template reaches the Guest guide of the listing it names, not another; gone after Remove; nothing written in the guide', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let template = null as {id: string; name: string} | null;
        let removed = false;
        let first: unknown = null;
        try {
            const a = await seed.listing(`QA Guide Link A ${RUN_TAG}`, {price: 100});
            const b = await seed.listing(`QA Guide Link B ${RUN_TAG}`, {price: 100});
            await signInAs('admin');
            const grid = new GridPage(page, ENTITY);
            const row = () => grid.row(NAME);

            await test.step('the template through the form: All listings OFF, no listing, English, Active', async () => {
                await grid.goto('/listingsMenu/guidebookTemplates');
                await grid.waitLoaded();
                const form = await grid.openCreate('Create guidebook template');
                testInfo.annotations.push({type: 'полетата на формата', description: (await form.controlNames()).join(', ')});
                await form.fill('name', NAME);
                testInfo.annotations.push({type: 'Template type', description: await form.pickFirst('templateType')});
                await form.setSwitch('allListings', false);
                await form.setSwitch('active', true);
                await form.pickSelect('language', 'English');
                await form.saveAndClose();
                const found = (await adminApi.search<any>(ENTITY, {searchTerm: NAME, size: 10})).find(t => t.name === NAME);
                expect(found?.id, 'the template is readable').toBeTruthy();
                template = {id: found.id, name: NAME};
                rememberCreated(ENTITY, template, SPEC);
                expect(Boolean(found.allListings), 'All listings OFF').toBe(false);
                expect(JSON.stringify(found), 'no listing of ours in it yet').not.toContain(a.id);
            });

            await test.step('before: the Guest guide of A does not show it', async () => {
                expect(await guideNames(adminApi, a.id, template!), 'the guide of A (API) without the template').toBe(false);
                const look = await lookAtGuide(page, a.id);
                expect(look.text, 'the tab of A without the template').not.toContain(NAME);
                expect(look.refused, 'nothing written while the guide was looked at').toEqual([]);
            });

            await test.step('Edit names listing A in the template; the API reads it', async () => {
                await grid.goto('/listingsMenu/guidebookTemplates');
                await grid.waitLoaded();
                await grid.search(NAME);
                await expect(row(), `„${NAME}“ in the grid`).toBeVisible({timeout: 30_000});
                await grid.rowAction(row(), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, /guidebook template|QA Guidebook/i);
                await form.waitOpen();
                await form.pickFirst(LISTINGS_FIELD, new RegExp(`QA Guide Link A ${RUN_TAG}`), `QA Guide Link A ${RUN_TAG}`);
                await form.saveAndClose();
                await expect.poll(async () => JSON.stringify(await adminApi.read<any>(ENTITY, template!.id)), {message: 'listing A in the template (API)', timeout: 30_000}).toContain(a.id);
                const now: any = await adminApi.read(ENTITY, template!.id);
                expect(JSON.stringify(now), 'listing B is not in it').not.toContain(b.id);
                expect(Boolean(now.allListings), 'All listings still OFF').toBe(false);
            });

            await test.step('after: the Guest guide of A shows it, the guide of B does not', async () => {
                await expect.poll(async () => guideNames(adminApi, a.id, template!), {message: 'the guide of A (API) names the template', timeout: 60_000}).toBe(true);
                const lookA = await lookAtGuide(page, a.id);
                expect(lookA.text, 'the Templates section of A shows the template').toContain(NAME);
                expect(lookA.refused, 'nothing written while the guide of A was looked at').toEqual([]);
                expectPresentable(await probePage(page, testInfo, 'guest-guide-with-template'));
                expect(await guideNames(adminApi, b.id, template!), 'the guide of B (API) without the template').toBe(false);
                const lookB = await lookAtGuide(page, b.id);
                expect(lookB.text, 'the tab of B without the template').not.toContain(NAME);
                expect(lookB.refused, 'nothing written while the guide of B was looked at').toEqual([]);
            });

            await test.step('the row\'s Remove deletes it; the Guest guide of A no longer shows it', async () => {
                await grid.goto('/listingsMenu/guidebookTemplates');
                await grid.waitLoaded();
                await grid.search(NAME);
                await expect(row()).toBeVisible({timeout: 30_000});
                await grid.removeRow(row());
                await expect.poll(async () => adminApi.read(ENTITY, template!.id), {message: 'the template is gone (API)', timeout: 30_000}).toBeNull();
                removed = true;
                await grid.clearFilters();
                await expect.poll(async () => guideNames(adminApi, a.id, template!), {message: 'the guide of A (API) without the template', timeout: 60_000}).toBe(false);
                const look = await lookAtGuide(page, a.id);
                expect(look.text, 'the tab of A without the template').not.toContain(NAME);
                expect(look.refused, 'nothing written while the guide was looked at').toEqual([]);
            });
        } catch (e) {
            first = e;
        }
        // the person's grid search put back (none) — a test that changes the person's own settings restores them
        try {
            const g = new GridPage(page, ENTITY);
            await g.goto('/listingsMenu/guidebookTemplates');
            await g.clearFilters();
        } catch { /* the page may be gone after a failure — cleanup */ }
        try {
            const leftovers = [];
            if (template && !removed) {
                const gone = await adminApi.remove(ENTITY, template.id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — ${ENTITY} "${template.name}" (${template.id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            leftovers.push(...await seed.cleanup());
            reportLeftovers(testInfo, leftovers);
        } catch (cleanupError) {
            if (!first) throw cleanupError;
            testInfo.annotations.push({type: 'почистване', description: String((cleanupError as Error)?.message || cleanupError).slice(0, 400)});
        }
        if (first) throw first;
    });

    test('rights: who has Guidebook templates and its Create (by its state, not pressed)', async ({page, signInAs}) => {
        for (const [who, want] of Object.entries(RIGHTS) as [Exclude<QaRole, 'admin' | 'propertyManager'>, {opens: boolean | null; creates: boolean | null}][]) {
            await test.step(`${who}`, async () => {
                expect(want.opens, `${who}: the expectation is read from the role's settings first`).not.toBeNull();
                await signOut(page);
                await signInAs(who);
                const seen = await pageForRole(page, '/listingsMenu/guidebookTemplates', ENTITY);
                expect.soft(seen.opens, `${who}: Guidebook templates ${want.opens ? 'opens' : 'is refused'}`).toBe(want.opens);
                if (seen.opens) expect.soft(seen.canCreate, `${who}: Create ${want.creates ? 'is there and enabled' : 'is not offered'}`).toBe(want.creates);
            });
        }
    });
});
