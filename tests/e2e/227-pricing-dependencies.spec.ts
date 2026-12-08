import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {pageOpensFor, signOut} from '../helpers/roles';
import {Seed, money, reportLeftovers} from '../helpers/seed';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 227 — Settings › Calendar service › Pricing dependencies (group 8, the QA person 2026-12-05): ONLY our listings — the
 * follower B takes the price of the source A with a markup.
 * @qa-description: Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата
 * @qa-level: regression
 *
 * Proves, on two of our listings (API): A at 100 € a night, B at 80 €: an empty form is refused (Follower listing, Source listing,
 * Markup %); a dependency „B follows A, Markup 10 %“ is saved through the form and the API gives the same; the engine's quote of
 * ONE night on B is 110 € (100 € × 1.10; nothing reserved); the row's Edit with 20 % is REFUSED by the server (−1173 „A dependency
 * cannot be edited; delete it and create a new one“ — the rule of 1.0.52) and B stays 110 €; Remove deletes the
 * dependency — what B's price is then is recorded (the developer's rule unknown), not failed; a NEW dependency with 20 % gives
 * 120 € and is removed. A separate check (a candidate, low): the form should not offer an Edit the server always refuses. The dependencies of the account
 * are counted before and after — the same, else a STOP. Markup % has no data-test (docs/selectors.md → Gaps): by its label.
 * Rights (inventory: admin, manager, revenue manager — checked, not assumed): the manager and the revenue manager reach the page,
 * the housekeeper does not.
 * Creates: listing ×2 (API, archived — known leftovers), pricingDependency ×2 (one after the other, removed). Needs: 003.
 */
const SPEC = '227';
const ENTITY = 'pricingDependency';
const PATH = '/ourFeatures/ourSettings/calendarService/pricingDependencies';
const SOURCE = `QA G8 Source Listing ${RUN_TAG}`;
const FOLLOWER = `QA G8 Follower Listing ${RUN_TAG}`;
/** Whether the row's Edit opened a form with an enabled Save (read by the candidate check below); undefined = not reached. */
let editOffered: boolean | undefined;

test.describe('227 pricing › dependencies', () => {
    test.setTimeout(480_000);

    test('our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed', async ({page, signInAs, adminApi, qaConsole}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const before = (await adminApi.search<any>(ENTITY, {size: 500})).map(d => String(d.id));
        let id = '';
        let first: unknown = null;
        const nightOf = async (listingId: string) => money((await seed.quote(listingId, isoDateIn(60), isoDateIn(61))).accommodation);
        try {
            const a = await seed.listing(SOURCE, {price: 100});
            const b = await seed.listing(FOLLOWER, {price: 80});
            expect(await nightOf(b.id), 'B alone: one night 80 €').toBe(80);
            await signInAs('admin');
            const grid = new GridPage(page, ENTITY);
            await grid.goto(PATH);
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, 'pricing-dependencies'));
            await checkCreateForm(grid, testInfo, /pricing dependency/i, {expectRequired: ['targetListing', 'sourceListing']});

            const createDependency = async (markup: string) => {
                const form = await grid.openCreate(/pricing dependency/i);
                await form.pickFirst('targetListing', new RegExp(FOLLOWER), FOLLOWER);
                await form.pickFirst('sourceListing', new RegExp(SOURCE), SOURCE);
                await form.fillByLabel('Markup %', markup);
                await form.saveAndClose();
                const mine = (await adminApi.search<any>(ENTITY, {size: 500})).filter(d => JSON.stringify(d).includes(b.id) && JSON.stringify(d).includes(a.id));
                expect(mine, 'one dependency of our two listings is readable through the API').toHaveLength(1);
                id = String(mine[0].id);
                testInfo.annotations.push({type: `зависимост ${markup} %`, description: JSON.stringify(mine[0]).slice(0, 300)});
            };

            await test.step('B follows A with Markup 10 %: saved, read back; one night of B is 110 €', async () => {
                await createDependency('10');
                await expect.poll(() => nightOf(b.id), {message: 'one night of B: 100 € × 1.10 = 110 €', timeout: 120_000, intervals: [10_000]}).toBe(110);
            });
            await test.step('the row\'s Edit is refused by the server (−1173 „delete it and create a new one“): B stays 110 €', async () => {
                await grid.search(FOLLOWER);
                await grid.rowAction(grid.row(FOLLOWER), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, /pricing dependency|QA G8/i);
                await form.waitOpen();
                editOffered = await form.saveButton.last().isEnabled();
                await form.fillByLabel('Markup %', '20');
                const releases = [400, 409, 422].map(status => qaConsole.expectRefusal('PUT', /\/api\/pricingDependency(\/|\?|$)/, status));
                try {
                    const answer = page.waitForResponse(r => /\/api\/pricingDependency(\/|\?|$)/.test(r.url()) && r.request().method() !== 'GET', {timeout: 30_000});
                    await form.save();
                    const res = await answer;
                    const body = await res.text();
                    testInfo.annotations.push({type: 'отказ на редакцията', description: `${res.request().method()} ${res.status()}: ${body.slice(0, 300)}`});
                    expect(res.ok(), 'the server refuses to edit a dependency').toBe(false);
                    expect(body, 'the refusal is −1173 „delete it and create a new one“').toMatch(/-1173|cannot be edited/i);
                    // the notice of the refusal shows a moment AFTER the answer and covers the drawer's buttons (trial 2026-12-07):
                    // the person sees it — waited for, then closed
                    await expect(form.refusal, 'the refusal is shown to the person').toBeVisible({timeout: 15_000});
                    await form.dismissNotifications();
                    await form.cancel();
                } finally {
                    releases.forEach(r => r());
                }
                expect(await nightOf(b.id), 'one night of B is still 100 € × 1.10 = 110 €').toBe(110);
            });
            await test.step('the row\'s Remove deletes the dependency; B\'s price after it is recorded', async () => {
                await grid.search(FOLLOWER);
                await grid.removeRow(grid.row(FOLLOWER));
                await expect(grid.row(FOLLOWER)).toBeHidden({timeout: 30_000});
                if (await adminApi.read(ENTITY, id)) throw new Error(`STOP — pricingDependency ${id} is still there after Remove (${new Date().toISOString()}). Not retried.`);
                id = '';
                testInfo.annotations.push({type: 'B след изтриването', description: `${await nightOf(b.id)} € за нощ (беше 80 € без зависимост)`});
                await grid.clearFilters();
            });
            await test.step('a NEW dependency „B follows A, Markup 20 %“: one night of B is 120 €; removed', async () => {
                await createDependency('20');
                await expect.poll(() => nightOf(b.id), {message: 'one night of B: 100 € × 1.20 = 120 €', timeout: 120_000, intervals: [10_000]}).toBe(120);
                await grid.search(FOLLOWER);
                await grid.removeRow(grid.row(FOLLOWER));
                await expect(grid.row(FOLLOWER)).toBeHidden({timeout: 30_000});
                if (await adminApi.read(ENTITY, id)) throw new Error(`STOP — pricingDependency ${id} is still there after Remove (${new Date().toISOString()}). Not retried.`);
                id = '';
                await grid.clearFilters();
            });
        } catch (e) {
            first = e;
        }
        try {
            if (id) {
                const gone = await adminApi.remove(ENTITY, id);
                if (!gone.ok) throw new Error(`STOP — pricingDependency ${id} could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
            reportLeftovers(testInfo, await seed.cleanup());
            const after = (await adminApi.search<any>(ENTITY, {size: 500})).map(d => String(d.id));
            if (after.length !== before.length || after.some(x => !before.includes(x)))
                throw new Error(`STOP — the pricing dependencies of the account are not as before 227 at ${new Date().toISOString()}: before ${before.length}, after ${after.length} (${after.filter(x => !before.includes(x)).join(', ') || '—'}). Nothing retried.`);
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });

    // a candidate, low (the QA person, 2026-12-07): the form offers an Edit that the server always refuses (−1173)
    test('a dependency the server refuses to edit is not offered for Edit in the form', async () => {
        test.skip(editOffered === undefined, 'the main check of 227 did not reach the row\'s Edit — nothing to judge');
        expect(editOffered, 'the row\'s Edit of a pricing dependency opens a form whose Save the server refuses (−1173)').toBe(false);
    });

    test('rights: the manager and the revenue manager reach Pricing dependencies, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['revenueManager', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, PATH), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
