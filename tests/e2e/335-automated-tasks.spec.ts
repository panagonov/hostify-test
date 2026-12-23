import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {probePage, expectPresentable} from '../helpers/probe';
import {Seed, reportLeftovers} from '../helpers/seed';
import type {ApiHelper} from '../helpers/api';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 335 — Automations › Automated tasks: OUR rule makes a task for OUR reservation; switched off it makes none; at the end
 * the rule is removed and the „Automated Tasks“ app uninstalled — always.
 * @qa-description: Automated tasks — инсталиране само на „Automated Tasks“ през API (без клик по плочка) и проверка, че нищо друго не е включено; наше правило за наша обява създава задача при наша резервация; изключено не създава; накрая правилото се трие и приложението се деинсталира винаги
 * @qa-level: regression
 *
 * The QA person, 2026-11-30 (CLAUDE.md): „Automated Tasks“ is installed ONLY through the API (`POST /automationApp/install`
 * {appKey: autoTasks}), never by a tile; right after it, read only — the apps' state, the auto task rules, the task
 * notification settings, `partnerEnabled`: anything new switched on or created is a STOP; at the end, ALWAYS (finally,
 * also on a failure) `POST /automationApp/uninstall` and `installed: false` read back — an uninstall that does not go
 * through is a STOP. No other app, no tile. The account's two rules are never touched; „Apply to existing reservations“
 * stays OFF. If the rule makes no task, that is recorded — nothing else is installed.
 * Creates: listing, guest, reservation ×2 (API; cancelled / archived / known leftovers), taskTemplate ×1, autoTaskRule
 * ×1, task ×1 (made by the rule) — all removed. Needs: 003, 100.
 */
const SPEC = '335';
const RULE = `QA Auto Task ${RUN_TAG}`;
const TEMPLATE = `QA Auto Template ${RUN_TAG}`;

interface Snapshot {apps: string; rules: string; notifications: string; partners: number}
const snapshot = async (api: ApiHelper): Promise<Snapshot> => {
    const apps = ((await api.post<any>('/automationApp/state', {})).data?.apps || []).map((a: any) => `${a.appKey}:${a.installed}`).sort().join(',');
    const rules = (await api.search<any>('autoTaskRule', {size: 100})).filter(r => !String(r.name).startsWith('QA ')).map(r => `${r.id}:${r.active}`).sort().join(',');
    const notifications = (await api.search<any>('taskNotificationSetting', {size: 100})).map(s => `${s.id}:${s.active}:${(s.channels || []).join('+')}`).sort().join(',');
    const partners = await api.count('partnerEnabled');
    return {apps, rules, notifications, partners};
};
const installed = async (api: ApiHelper): Promise<boolean> =>
    !!((await api.post<any>('/automationApp/state', {})).data?.apps || []).find((a: any) => a.appKey === 'autoTasks')?.installed;

test.describe('335 automations › automated tasks', () => {
    test.setTimeout(1_200_000);

    test('our rule makes a task for our reservation; off, it makes none; the app is uninstalled at the end', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        let didInstall = false;
        try {
            const listing = await seed.listing(`QA G5 Auto Listing ${RUN_TAG}`, {price: 100, activate: true});
            const guest = await seed.guest('QA G5 Auto', `Guest ${RUN_TAG}`, `qa.g5.auto.${RUN_TAG}@hostify-qa.test`);
            const tpl: any = await adminApi.must('POST', '/taskTemplate', {name: TEMPLATE, type: 'cleaning', priority: 'medium', active: true});
            seed.adoptRecord('taskTemplate', tpl.id, TEMPLATE);
            await test.step('„Automated Tasks“ is installed through the API — and nothing else is switched on or created', async () => {
                expect(await installed(adminApi), '„Automated Tasks“ is not installed before the test').toBe(false);
                const before = await snapshot(adminApi);
                const at = new Date().toISOString();
                const r = await adminApi.post('/automationApp/install', {appKey: 'autoTasks'});
                didInstall = true;
                if (!r.success) throw new Error(`STOP — „Automated Tasks“ could not be installed at ${at}: ${r.message || r.status}. Not retried.`);
                const after = await snapshot(adminApi);
                expect(await installed(adminApi), '„Automated Tasks“ is installed').toBe(true);
                const changed = [
                    after.apps !== before.apps.replace('autoTasks:false', 'autoTasks:true') ? `apps ${before.apps} → ${after.apps}` : '',
                    after.rules !== before.rules ? `rules ${before.rules} → ${after.rules}` : '',
                    after.notifications !== before.notifications ? 'task notification settings changed' : '',
                    after.partners !== before.partners ? `partnerEnabled ${before.partners} → ${after.partners}` : ''
                ].filter(Boolean);
                if (changed.length) throw new Error(`STOP — installing „Automated Tasks“ switched on or created something else at ${at}: ${changed.join('; ')}. Nothing touched.`);
            });
            let ruleId = '';
            await signInAs('admin');
            await test.step('our rule through its form: refused empty, saved for our listing only', async () => {
                const grid = new GridPage(page, 'autoTaskRule');
                await grid.goto('/automations/autoTaskRules');
                await grid.waitLoaded();
                expectPresentable(await probePage(page, testInfo, 'autoTaskRules'));
                const form = await grid.openCreate('Create auto task rule');
                testInfo.annotations.push({type: 'полетата на правилото', description: (await form.controlNames()).join(', ')});
                await form.save();
                await expect(form.root.locator('.ant-form-item-explain-error').first(), 'an empty rule is refused').toBeVisible({timeout: 15_000});
                await form.fill('name', RULE);
                await form.pickFirst('template', new RegExp(TEMPLATE), TEMPLATE);
                await form.pickFirst('mode', /reservation/i);
                await form.pickFirst('anchor', /^\s*After check[- ]?out\s*$/i);
                // a reservation rule needs an anchor, a time offset and its unit (−831, 1.0.43): 2 hours after check-out. The
                // number box of the offset has no data-test (GAP) — the number box of the unit's form item, else by its label
                const offset = form.root.locator('.ant-form-item').filter({has: page.locator('[data-test="offsetUnit"]')}).locator('.ant-input-number input')
                    .or(form.formItem('Time offset').locator('input')).or(form.formItem('Time').locator('input')).first();
                await expect(offset, 'the box of the time offset').toBeVisible({timeout: 15_000});
                await offset.fill('2');
                await form.pickFirst('offsetUnit', /^\s*Hours\s*$/i);
                // Associated properties and Apply to existing reservations: by their labels (no data-test found — GAP)
                const props = form.formItem('Associated properties').locator('.ant-select').first();
                await props.click();
                await page.keyboard.type(listing.nickname, {delay: 40});
                const opt = page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: listing.nickname}).first();
                await expect(opt, 'our listing among the properties').toBeVisible({timeout: 20_000});
                await opt.click();
                await page.keyboard.press('Escape');
                const existing = form.formItem('Apply to existing reservations').locator('.ant-switch').first();
                if ((await existing.getAttribute('aria-checked')) === 'true') await existing.click();
                await expect(existing, 'Apply to existing reservations stays OFF').toHaveAttribute('aria-checked', 'false');
                await form.setSwitch('active', true);
                await form.saveAndClose();
                const hit = (await adminApi.search<any>('autoTaskRule', {searchTerm: RULE, size: 20})).find(r => r.name === RULE);
                expect(hit?.id, 'the rule is in the API').toBeTruthy();
                ruleId = hit.id;
                seed.adoptRecord('autoTaskRule', ruleId, RULE);
                const r: any = await adminApi.read('autoTaskRule', ruleId);
                expect(r.active, 'Active').toBe(true);
                expect(r.anchor, 'After check-out').toBe('afterCheckOut');
                expect(Number(r.offsetValue), 'the offset').toBe(2);
                expect(r.offsetUnit, 'in hours').toBe('hours');
                // the field „Associated properties“ is `listings` on the record (its data-test, 1.0.47)
                testInfo.annotations.push({type: 'обявите на правилото', description: JSON.stringify(r.listings ?? r.associatedProperties ?? null).slice(0, 300)});
                expect((r.listings ?? r.associatedProperties ?? []).map((p: any) => String(p?.id ?? p)), 'only our listing').toEqual([listing.id]);
            });
            await test.step('a reservation of our listing gets a task from our rule', async () => {
                const res: any = await seed.reservation({listing, guest, inDays: 60, nights: 2});
                // by our reservation (the account holds 1218 demo tasks since 2026-12-21 — never „among the first 100“)
                const made = async () => (await adminApi.search<any>('task', {reservation: res.id, size: 100})).filter(t => String(t.reservation?.id ?? t.reservation) === res.id);
                const tasks = await expect.poll(async () => (await made()).length, {message: 'a task from our rule', timeout: 240_000, intervals: [10_000]}).toBeGreaterThan(0).then(() => made(), () => made());
                for (const t of tasks) seed.adoptRecord('task', t.id, t.title || 'a task of the rule');
                // the filter by reservation must really filter — else „no task while the rule is off“ below proves nothing
                const byReservation = await adminApi.search<any>('task', {reservation: res.id, size: 100});
                expect(byReservation.every(t => String(t.reservation?.id ?? t.reservation) === res.id), 'the API filters the tasks by our reservation (only ours come back)').toBe(true);
                testInfo.annotations.push({type: 'задача от правилото', description: tasks.length ? tasks.map(t => `${t.title} (${t.origin || ''}, ${String(t.due_date || '').slice(0, 10)})`).join('; ') : 'НЯМА задача — записва се'});
                expect.soft(tasks.length, 'our rule made a task for our reservation').toBeGreaterThan(0);
                if (tasks.length) expect.soft(String(tasks[0].template?.id ?? tasks[0].template), 'from our template').toBe(tpl.id);
            });
            await test.step('switched off, the rule makes no task', async () => {
                const grid = new GridPage(page, 'autoTaskRule');
                await grid.goto('/automations/autoTaskRules');
                await grid.waitLoaded();
                await grid.search(RULE);
                await grid.rowAction(grid.row(RULE), /^\s*Edit\s*$/);
                const form = new FormDrawer(page, /auto task rule|QA Auto/i);
                await form.waitOpen();
                await form.setSwitch('active', false);
                await form.saveAndClose();
                expect((await adminApi.read<any>('autoTaskRule', ruleId))?.active, 'Active OFF').toBe(false);
                const res2: any = await seed.reservation({listing, guest, inDays: 70, nights: 2});
                await page.waitForTimeout(90_000);
                const tasks = (await adminApi.search<any>('task', {reservation: res2.id, size: 100})).filter(t => String(t.reservation?.id ?? t.reservation) === res2.id);
                for (const t of tasks) seed.adoptRecord('task', t.id, t.title || 'a task of the rule');
                expect(tasks.length, 'no task from the rule while it is off').toBe(0);
            });
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (e) {
            if (!first) first = e;
            else testInfo.annotations.push({type: 'почистване', description: String((e as Error)?.message || e).slice(0, 500)});
        }
        // ALWAYS: the app uninstalled and read back (the QA person, 2026-11-30)
        if (didInstall) {
            const at = new Date().toISOString();
            const u = await adminApi.post('/automationApp/uninstall', {appKey: 'autoTasks'}).catch(e => ({success: false, message: String(e)} as any));
            const still = await installed(adminApi).catch(() => true);
            if (!u.success || still) {
                const stop = new Error(`STOP — „Automated Tasks“ could not be uninstalled at ${at}: ${u.message || u.status || ''} (installed: ${still}). Not retried.`);
                if (!first) first = stop; else testInfo.annotations.push({type: 'СПРИ', description: stop.message});
            } else testInfo.annotations.push({type: 'Automated Tasks', description: `деинсталирано в ${at}; installed: false`});
        }
        if (first) throw first;
    });
});
