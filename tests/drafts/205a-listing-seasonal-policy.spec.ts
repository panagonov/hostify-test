import {test, expect} from '../helpers/fixtures';
import {ListingRecord} from '../helpers/page-objects/ListingRecord';
import {FormDrawer} from '../helpers/page-objects/FormDrawer';
import {Seed, reportLeftovers} from '../helpers/seed';
import {rememberKnownLeftover, readKnownLeftovers} from '../helpers/state';
import {RUN_TAG} from '../fixtures/test-data';

/**
 * 205a — DRAFT, ONE trial by day, never in the night (the QA person, 2026-12-30 variant 2; 2026-12-31: the system „Strict“): a
 * seasonal period on OUR listing that only PICKS an existing cancellation policy — never one of ours (16.12: our „QA Policy Flex“
 * could not be deleted any more, its period stayed „removalRequested“ — feedback/2026-12-30-1-0-123-morning-questions.md, 9).
 * @qa-description: Обявата — таб Seasonal policy: сезонен период на НАША обява със системната политика „Strict“, само канал Direct; запис, четене през API, махане на периода; политиката прочетена преди и след — промяна = СТОП
 * @qa-level: regression
 *
 * The first trial of 2026-12-31 (1.0.133) showed the period's list holds the account's 24 SYSTEM policies only (none of the 4 demo
 * ones); the QA person then chose the system „Strict“ (`<account>_policy_strict`, isSystem, denyRemove). The save leaves the browser
 * ONLY when its body names that id and not the demo „Strict“ (`listingPolicy-3-<account>`) — any other is aborted, nothing written.
 * Both policies are read whole through the API before, after the save and after the removal — any difference is a STOP (nothing
 * more is written, the listing is left as it is and named). The period: 01–31.03.2027, Channels Direct only (it opens with Airbnb +
 * Direct — Airbnb taken off). Removed through the tab's edit: what the API shows then is recorded — gone, or still there
 * („removalRequested“, question 9: written into the listing's known leftover).
 * Creates: listing ×1 (API; archived — a known leftover), the seasonal period on it. Needs: 003.
 */
const SPEC = '205a';
const NAME = `QA G1 Seasonal Listing ${RUN_TAG}`;
const ACCOUNT = '5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7';
const SYSTEM = `${ACCOUNT}_policy_strict`;
const DEMO = `listingPolicy-3-${ACCOUNT}`;
const strip = (r: any) => { const {_score, ...rest} = r || {}; return rest; };
const diff = (a: any, b: any) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].filter(k => JSON.stringify(a?.[k]) !== JSON.stringify(b?.[k]));
/** Every object of a record that holds a `fromDate` (a seasonal period), with its path. */
const periodsOf = (x: any, p = ''): {path: string; v: any}[] => !x || typeof x !== 'object' ? [] : [
    ...(!Array.isArray(x) && 'fromDate' in x ? [{path: p, v: x}] : []),
    ...Object.entries(x).flatMap(([k, v]) => periodsOf(v, p ? `${p}.${k}` : k))];
const brief = (v: any) => ({policy: v.policy?.id ?? v.policy, from: v.fromDate, till: v.tillDate, channels: v.channels, status: v.seasonalStatus, removal: Object.fromEntries(Object.entries(v).filter(([k]) => /remov|delet|state|sync/i.test(k))), id: v.id});

test.describe('205a listings › seasonal policy with the system „Strict“ (draft, one trial)', () => {
    test.setTimeout(600_000);

    test('a seasonal period of our listing picks the system „Strict“, Direct only; read back; removed; the policies unchanged', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        const note = (type: string, description: string) => { testInfo.annotations.push({type, description}); console.log(`[205a] ${type}: ${description}`); };
        let stop = '';
        const before = {system: strip(await adminApi.read<any>('listingPolicy', SYSTEM)), demo: strip(await adminApi.read<any>('listingPolicy', DEMO))};
        expect(before.system?.id, 'the system „Strict“ is there (API)').toBe(SYSTEM);
        expect(before.system?.name, 'its name').toBe('Strict');
        expect(before.demo?.id, 'the demo „Strict“ is there (API)').toBe(DEMO);
        const checkPolicies = async (when: string) => {
            for (const [k, id] of [['system', SYSTEM], ['demo', DEMO]] as const) {
                const now = strip(await adminApi.read<any>('listingPolicy', id));
                const d = diff(before[k], now);
                note(`${k === 'system' ? 'системната' : 'демо'} „Strict“ ${when}`, d.length ? `ПРОМЕНЕНА: ${d.join(', ')}` : 'същата (всички полета)');
                if (d.length && !stop) stop = `СТОП — ${k === 'system' ? 'системната' : 'демо'} „Strict“ (${id}) се промени ${when}: ${d.map(f => `${f}: ${JSON.stringify(before[k][f])} → ${JSON.stringify(now[f])}`).join('; ').slice(0, 600)}`;
            }
        };
        // the save of the tab leaves only when it names the system „Strict“ and not the demo one
        let aborted = 0;
        const saves: string[] = [];
        await page.route('**/api/**', route => {
            const r = route.request();
            const body = r.postData() || '';
            if (r.method() === 'GET' || !/fromDate/.test(body)) return route.fallback();
            const what = `${r.method()} ${r.url().split('/api')[1]?.split('?')[0]}`;
            let periods = '';
            try { periods = JSON.stringify(periodsOf(JSON.parse(body)).map(p => ({path: p.path, keys: Object.keys(p.v), ...brief(p.v)}))).slice(0, 900); } catch { periods = '(not JSON)'; }
            saves.push(`${what} ${periods}`);
            if (body.includes(SYSTEM) && !body.includes(DEMO)) return route.fallback();
            aborted++;
            note('запис спрян в браузъра', `${what} не назовава системната „Strict“ (или назовава демо) — не е излязъл; периоди: ${periods}`);
            return route.abort('blockedbyclient');
        });
        let listingId = '';
        let left: {path: string; v: any}[] = [];
        try {
            const l = await seed.listing(NAME, {price: 100});
            listingId = l.id;
            await signInAs('admin');
            const rec = new ListingRecord(page);
            const form = new FormDrawer(page, 'Seasonal policies', page.locator('body'));
            await rec.open(l.id, 'seasonalPolicy');
            await rec.editContent();
            await rec.addSeasonalPeriod.click();
            await expect(rec.seasonalField(0, 'policy'), 'a new period').toBeVisible({timeout: 15_000});
            await form.fillDate('0,fromDate', '2027-03-01');
            await form.fillDate('0,tillDate', '2027-03-31');
            // Channels: Direct only — Airbnb taken off
            const channels = rec.seasonalField(0, 'channels');
            const tags = async () => (await channels.locator('.ant-select-selection-item').allInnerTexts()).map(t => t.trim()).filter(t => t && !/^\+/.test(t));
            note('каналите при отваряне', JSON.stringify(await tags()));
            await channels.locator('.ant-select-selection-item').filter({hasText: /^\s*Airbnb\s*$/}).locator('.ant-select-selection-item-remove').click();
            await expect.poll(tags, {message: 'Channels: Direct only'}).toEqual(['Direct']);
            // the policy: the one option named exactly „Strict“ (the first trial: once in the list — the system one)
            const policy = rec.seasonalField(0, 'policy');
            await policy.click();
            const strict = page.locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({hasText: /^\s*Strict\s*$/});
            await expect(strict, '„Strict“ exactly once in the list').toHaveCount(1, {timeout: 15_000});
            await strict.click();
            const answer = page.waitForResponse(r => r.request().method() !== 'GET' && /fromDate/.test(r.request().postData() || ''), {timeout: 30_000}).catch(() => null);
            await rec.saveButton.click();
            const res = await answer;
            note('записът (тяло)', saves.at(-1) || '—');
            expect(aborted, 'no save stopped by the guard').toBe(0);
            expect(res, 'the save of the tab answered').not.toBeNull();
            note('записът (отговор)', `${res!.request().method()} ${res!.url().split('/api')[1]?.split('?')[0]} → ${res!.status()}`);
            expect(res!.status(), 'the save is accepted').toBeLessThan(400);
            // read back
            await expect.poll(async () => periodsOf(await adminApi.read<any>('listing', l.id)).length, {message: 'the period on our listing (API)', timeout: 30_000}).toBeGreaterThan(0);
            const after = periodsOf(await adminApi.read<any>('listing', l.id));
            note('периодът през API', JSON.stringify(after.map(p => ({path: p.path, ...brief(p.v)}))).slice(0, 900));
            expect(after.length, 'one period').toBe(1);
            expect(after[0].v.policy?.id ?? after[0].v.policy, 'its policy is the system „Strict“').toBe(SYSTEM);
            expect(String(after[0].v.fromDate), 'from 01.03.2027').toMatch(/^2027-03-01/);
            expect(String(after[0].v.tillDate), 'till 31.03.2027').toMatch(/^2027-03-31/);
            expect(JSON.stringify(after[0].v.channels), 'Direct').toMatch(/direct/i);
            expect(JSON.stringify(after[0].v.channels), 'not Airbnb').not.toMatch(/airbnb/i);
            await checkPolicies('след записа');
            if (stop) throw new Error(stop);
            // removed through the tab's edit: the period's own remove (GAP: no data-test — the icon button of the period)
            await rec.editContent();
            const removers = page.locator('button:visible').filter({has: page.locator('.anticon-delete, .anticon-minus-circle')});
            note('бутони за махане', `${await removers.count()}`);
            expect(await removers.count(), 'exactly one remove — the period\'s own').toBe(1);
            await removers.first().click();
            const confirm = page.locator('.ant-popover:visible .ant-btn-primary, .ant-popconfirm:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary').first();
            if (await confirm.isVisible()) await confirm.click();
            await expect(rec.seasonalField(0, 'policy'), 'the period is off the edit').toHaveCount(0, {timeout: 10_000});
            const removal = page.waitForResponse(r => r.request().method() !== 'GET' && /\/api\/listing/.test(r.url()), {timeout: 30_000}).catch(() => null);
            await rec.saveButton.click();
            const rr = await removal;
            note('махането', `${rr ? `${rr.request().method()} ${rr.url().split('/api')[1]?.split('?')[0]} → ${rr.status()}` : 'без отговор'}`);
            await page.waitForTimeout(3000);
            left = periodsOf(await adminApi.read<any>('listing', l.id));
            note('след махането през API', left.length ? `още е там: ${JSON.stringify(left.map(p => ({path: p.path, ...brief(p.v)}))).slice(0, 900)}` : 'няма период (прочетено)');
            await checkPolicies('след махането');
            if (stop) throw new Error(stop);
        } finally {
            if (stop) note('СТОП', `${stop} — нищо повече не е записано; обявата „${NAME}“ (${listingId}) остава както е`);
            else {
                reportLeftovers(testInfo, await seed.cleanup());
                // a period that stayed after its removal: written into the listing's known leftover (question 9)
                const kept = readKnownLeftovers().find(k => k.entity === 'listing' && k.id === listingId);
                if (left.length && kept) {
                    rememberKnownLeftover({...kept, why: `${kept.why}; сезонен период 01–31.03.2027 (системната „Strict“) остана след махането — ${JSON.stringify(brief(left[0].v)).slice(0, 200)} (feedback/2026-12-30-1-0-123-morning-questions.md, 9)`});
                    note('известен остатък', `обявата ${listingId}: периодът остана след махането — записан към остатъка ѝ`);
                }
            }
        }
    });
});
