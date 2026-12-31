import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {ReportPage} from '../helpers/page-objects/ReportPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {checkCreateForm} from '../helpers/checks';
import {pageForRole, signOut} from '../helpers/roles';
import {rememberCreated} from '../helpers/state';
import {isoDateIn, RUN_TAG} from '../fixtures/test-data';

/**
 * 407 — Other features › Reporting › Reports and Report status: a report run as a DRAFT only (the QA person, 2026-12-01).
 * @qa-description: Reporting › Reports — чернова на отчет през формата (отказ на празна, запис и четене през API, изтриване през API — екранът няма Edit/Remove); никога Approve / Distribute / Generate; Report status се оглежда; правата
 * @qa-level: regression
 *
 * Proves, for the administrator: Report status opens and is presentable; Reports opens, its create form refuses an empty
 * save (Report definition); a run of the system definition „Arrivals & departures“, status Draft, period „QA <run mark>“
 * and its dates is saved — the API gives back the same, still a draft (any other status — queued, running, in review,
 * approved, distributed — is a STOP); it is removed through the API and is gone (the Reports grid has no row actions and the
 * run's page no Edit — 1.0.47; said in the report). NEVER:
 * Approve, Distribute, Generate (the network guard refuses them — tests/helpers/channel-guard.ts, `isReportRunAction`), an
 * approver or the dates of approval / distribution. Rights: the manager opens Reports, the housekeeper does not.
 * Creates: reportRun ×1 (removed). Needs: 003, 100.
 */
const SPEC = '407';
const PERIOD = `QA ${RUN_TAG}`;
const DEFINITION = 'Arrivals & departures';

test.describe('407 reporting › reports (a draft only)', () => {
    test.setTimeout(600_000);

    test('Report status is looked at; a draft report run through the form: saved, read back, removed', async ({page, signInAs, adminApi}, testInfo) => {
        await signInAs('admin');
        await test.step('Report status', async () => {
            const status = new ReportPage(page);
            await status.goto('/ourFeatures/ourReporting/reportsOverview');
            await status.settle();
            expectPresentable(await probePage(page, testInfo, 'reportsOverview'));
        });
        const grid = new GridPage(page, 'reportRun');
        await grid.goto('/ourFeatures/ourReporting/reportRuns');
        await grid.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'reportRuns'));
        await checkCreateForm(grid, testInfo, /report run/i, {expectRequired: ['reportDefinition']});
        let id = '';
        try {
            await test.step('a draft of „Arrivals & departures“ is saved and read back', async () => {
                const form = await grid.openCreate(/report run/i);
                await form.pickFirst('reportDefinition', /Arrivals & departures/, 'Arrivals');
                await form.pickFirst('status', /^\s*Draft\s*$/i);
                await form.fill('period', PERIOD);
                await form.fillDate('periodStart', isoDateIn(1));
                await form.fillDate('periodEnd', isoDateIn(30));
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('reportRun', {size: 100})).find(r => r.period === PERIOD);
                expect(hit?.id, 'our draft is in the API').toBeTruthy();
                id = String(hit.id);
                rememberCreated('reportRun', {id, name: PERIOD}, SPEC);
                const r: any = await adminApi.read('reportRun', id);
                testInfo.annotations.push({type: 'чернова', description: `${r.code || id}: ${r.reportDefinition?.title || r.reportDefinition?.name || ''}, статус ${r.status}, период ${r.period}`});
                if (r.status !== 'draft') throw new Error(`STOP — the report run „${PERIOD}“ (${id}) is „${r.status}“, not a draft, at ${new Date().toISOString()}. Nothing else is done with it.`);
                expect(String(r.reportDefinition?.title || r.reportDefinition?.name || ''), 'the definition').toContain('Arrivals');
                expect(r.approver ?? null, 'no approver').toBeFalsy();
                expect(r.distributedDate ?? null, 'never distributed').toBeFalsy();
            });
            // the Reports grid has no row actions and the run's page no Edit (the look of 2026-12-01, 1.0.47): a draft is neither
            // edited nor removed by a person — removed through the API, the only way (said in the report)
            await test.step('the draft is removed (through the API — the page offers no Edit / Remove)', async () => {
                testInfo.annotations.push({type: 'без Edit / Remove', description: 'таблицата Reports няма действия на реда, страницата на отчета — бутон Edit; черновата се трие през API'});
                const gone = await adminApi.remove('reportRun', id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — reportRun "${PERIOD}" (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
                await expect.poll(async () => !!(await adminApi.read('reportRun', id)), {message: 'our draft is gone', timeout: 30_000}).toBe(false);
                id = '';
            });
        } finally {
            if (id && await adminApi.read('reportRun', id)) {
                const gone = await adminApi.remove('reportRun', id);
                if (!gone.ok && !gone.unconfirmed) throw new Error(`STOP — reportRun "${PERIOD}" (${id}) could not be removed at ${new Date().toISOString()}: ${gone.message}. Not retried.`);
            }
        }
    });

    test('rights: the manager opens Reports, the housekeeper does not', async ({page, signInAs}) => {
        for (const [who, opens] of [['manager', true], ['housekeeper', false]] as const) {
            await test.step(who, async () => {
                await signOut(page);
                await signInAs(who);
                expect.soft((await pageForRole(page, '/ourFeatures/ourReporting/reportRuns', 'reportRun')).opens, `${who}: ${opens ? 'opens' : 'is refused'}`).toBe(opens);
            });
        }
    });
});
