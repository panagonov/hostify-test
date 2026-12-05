import {test, expect} from '../helpers/fixtures';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {refuseWrites} from '../helpers/look';
import {pageOpensFor, signOut} from '../helpers/roles';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 403 — Reporting › Housekeeping: our departure tomorrow with its cleaning task and its cost.
 * @qa-description: Reporting › Housekeeping — нашето заминаване утре с почистващата задача (кодът ѝ) и цената ѝ 40 €; Share никога; правата; страницата не записва нищо
 * @qa-level: regression
 *
 * Proves, on our listing, guest and reservation (API: in today, out tomorrow) and our cleaning task of tomorrow at 40 €
 * (API): Reporting › Housekeeping on „Tomorrow“ shows our listing's departure with the task's code and its cost; the page
 * is presentable and writes nothing (its period buttons only read); „Share“ is NEVER pressed (it publishes a link). Rights:
 * the manager reaches the page, the booking agent does not.
 * Creates: listing, guest, reservation, task (API; removed / cancelled / known leftovers). Needs: 003, 100.
 */
const SPEC = '403';

test.describe('403 reporting › housekeeping', () => {
    test.setTimeout(600_000);

    test('our departure tomorrow with its cleaning task and its cost; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G6 Clean Listing ${RUN_TAG}`, {price: 100, activate: true});
            const guest = await seed.guest('QA G6 Clean', `Guest ${RUN_TAG}`, `qa.g6.clean.${RUN_TAG.replace(/\D/g, '')}@hostify-qa.test`);
            const res: any = await seed.reservation({listing, guest, inDays: 0, nights: 1});
            const task: any = await seed.task({title: `QA G6 Clean Task ${RUN_TAG}`, listing, reservation: res, startIn: 1, dueIn: 1, cost: 40});
            const code = String((await adminApi.read<any>('task', task.id))?.code || '');
            testInfo.annotations.push({type: 'задача', description: `${code} — 40 €, утре`});
            const refused = await refuseWrites(page);
            await signInAs('admin');
            const report = new ReportPage(page);
            await report.goto('/reporting/reportingHousekeeping');
            await report.settle();
            await report.period(/^\s*Tomorrow\s*$/).click();
            await report.settle();
            const row = page.getByRole('row').filter({hasText: listing.nickname}).first();
            await expect(row, 'our departure tomorrow').toBeVisible({timeout: 30_000});
            expectPresentable(await probePage(page, testInfo, 'reportingHousekeeping-tomorrow'));
            const text = (await row.innerText()).replace(/\s+/g, ' ');
            testInfo.annotations.push({type: 'редът', description: text.slice(0, 300)});
            expect.soft(text, 'the cleaning task by its code').toContain(code);
            expect.soft(text, 'its cost, 40 €').toMatch(/40([.,]00)?\s*(€|EUR)|€\s*40/);
            expect(refused, 'nothing is written while the report is read').toEqual([]);
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        if (first) throw first;
    });

    test('rights: the manager reaches Reporting › Housekeeping, the booking agent does not', async ({page, signInAs}) => {
        for (const [who, reaches] of [['manager', true], ['bookingAgent', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft(await pageOpensFor(page, '/reporting/reportingHousekeeping'), `${who}: ${reaches ? 'reaches' : 'is refused'}`).toBe(reaches);
            });
        }
    });
});
