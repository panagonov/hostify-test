import {test, expect} from '../helpers/fixtures';
import {BasePage} from '../helpers/page-objects/BasePage';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';

/**
 * 510 — Settings pages that are LOOKED AT only (group 7, the QA person 2026-12-01).
 * @qa-description: Settings — само гледане: Process rules, Security, Messaging, Notifications, Privacy, Activity Log, Booking Sites, Demo data, AI assistant — страницата се отваря и оглежда, бутоните се четат по състояние, нищо не се натиска и не се записва
 * @qa-level: regression
 *
 * Proves, for the administrator: each page opens by its address and is presentable; its buttons and switches are where
 * they were and their state (enabled / disabled, on / off) is written into the report; NOT ONE write leaves the browser.
 * Never pressed (the QA person, 2026-11-17 … 2026-12-01): Process rules › New rule (1.0.76; before: New / Generate with AI); Security › Save, the
 * sign-in code, Sign out all users; Messaging › Save, Translate automatically (the AI), Connect a mailbox (an outside
 * service); Notifications › Save, any switch; Privacy (GDPR) › Save, the retention policy (it anonymises guests for good);
 * Booking Sites › Create (a public site); Demo data › Generate / Delete (the QA person's, generated once by hand; the guard refuses both); AI assistant › anything (the
 * only thing charged). Notifications: the people who get every e-mail copy are ours (`@hostify-qa.test`, our staff) — told
 * otherwise. Rights: the manager reaches Messaging, Notifications is the administrator's.
 * Creates: nothing. Needs: 003, 100.
 */
/** `absent`: controls a release took away — read, they must not be there (1.0.76: Process rules has ONE „New rule“, the old
 *  Generate with AI and Create are gone; the QA person, 2026-12-11). */
const PAGES: {key: string; path: string; buttons: string[]; never: string[]; absent?: string[]}[] = [
    {key: 'processRules', path: '/settings/workflowDefinitions', buttons: ['workflow-new-rule'], never: ['workflow-new-rule', 'workflow-ai-generate', 'grid-create'], absent: ['workflow-ai-generate', 'grid-create']},
    {key: 'security', path: '/settings/securitySettings', buttons: ['security-save', 'account-2fa', 'account-logout-all', 'account-idle-minutes', 'account-session-hours'], never: ['security-save', 'account-2fa', 'account-logout-all']},
    {key: 'messaging', path: '/settings/messagingSettings', buttons: ['messaging-save', 'messaging-auto-translate', 'messaging-mailbox-app-center'], never: ['messaging-save', 'messaging-auto-translate', 'messaging-mailbox-app-center']},
    {key: 'notifications', path: '/settings/notificationSettings', buttons: ['notification-settings-save', 'notification-doubleBooking-inApp', 'notification-doubleBooking-email'], never: ['notification-settings-save']},
    {key: 'privacy', path: '/settings/privacySettings', buttons: ['privacy-save', 'privacy-enabled'], never: ['privacy-save', 'privacy-enabled']},
    {key: 'activityLog', path: '/settings/syncActivities', buttons: [], never: []},
    {key: 'bookingSites', path: '/settings/bookingSites', buttons: ['grid-create'], never: ['grid-create']},
    {key: 'demoData', path: '/settings/demoData', buttons: [], never: []},
    {key: 'aiAssistant', path: '/ourFeatures/ourSettings/inboxAiSettings', buttons: ['inbox-ai-save', 'inbox-ai-active', 'inbox-ai-sandbox-run', 'inbox-ai-score-now'], never: ['inbox-ai-save', 'inbox-ai-active', 'inbox-ai-sandbox-run', 'inbox-ai-score-now']}
];
/** The state of a control, read — never clicked: `enabled|disabled`, and `on|off` for a switch. */
const stateOf = async (page: import('@playwright/test').Page, dataTest: string): Promise<string> => {
    const el = page.locator(`[data-test="${dataTest}"]`).first();
    if (!(await el.count())) return 'няма го';
    return el.evaluate(e => {
        const sw = e.getAttribute('aria-checked') ?? e.querySelector('[aria-checked]')?.getAttribute('aria-checked');
        const off = (e as HTMLButtonElement).disabled || e.classList.contains('ant-switch-disabled') || e.getAttribute('aria-disabled') === 'true';
        return `${off ? 'disabled' : 'enabled'}${sw ? (sw === 'true' ? ', on' : ', off') : ''}`;
    });
};

test.describe('510 settings — look only', () => {
    test.setTimeout(600_000);

    test('the look-only pages open, are presentable, their controls are read by state; nothing is written', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        await signInAs('admin');
        const base = new BasePage(page);
        for (const p of PAGES) {
            await test.step(`${p.key}: opens and is looked at`, async () => {
                await base.goto(p.path);
                await base.settle(20_000);
                expectPresentable(await probePage(page, testInfo, `settings-${p.key}`));
                const states: string[] = [];
                for (const b of p.buttons) {
                    const s = await stateOf(page, b);
                    states.push(`${b}: ${s}`);
                    expect.soft(s, `${p.key}: „${b}“ is on the page`).not.toBe('няма го');
                }
                for (const b of p.absent || []) expect.soft(await stateOf(page, b), `${p.key}: „${b}“ is gone`).toBe('няма го');
                if (states.length) testInfo.annotations.push({type: `${p.key} — състояние`, description: states.join('; ')});
            });
        }
        await test.step('Notifications: every e-mail copy goes to our people only', async () => {
            const settings: any[] = await adminApi.search<any>('notificationSettings', {size: 5}).catch(() => []);
            const copies: string[] = settings.flatMap(s => [...(s.copyRecipients || s.ccUsers || s.emailCopies || [])]).map((u: any) => String(u?.email ?? u?.name ?? u));
            testInfo.annotations.push({type: 'копия на имейлите', description: copies.join(', ') || 'никой'});
            for (const c of copies.filter(c => c.includes('@')))
                expect.soft(/@hostify-qa\.test$|@staff\.invalid$/.test(c), `the copy of every e-mail goes to our people: ${c}`).toBe(true);
        });
        await test.step('Demo data: both buttons are there (read only, never pressed — the demo data are the QA person\'s, generated by hand; the guard refuses remove / generate)', async () => {
            await base.goto('/settings/demoData');
            await base.settle(20_000);
            for (const name of [/Generate demo data/i, /Delete demo data/i])
                await expect(page.getByRole('button', {name}).first(), `${name}`).toBeVisible({timeout: 20_000});
        });
        expect(refused, 'nothing was written while the pages were looked at').toEqual([]);
    });

    test('rights: the manager reaches Messaging; Security, Notifications and Privacy are the administrator’s', async ({page, signInAs}) => {
        await refuseWrites(page);
        await signInAs('manager');
        for (const [path, has] of [['/settings/messagingSettings', true], ['/settings/securitySettings', false], ['/settings/notificationSettings', false], ['/settings/privacySettings', false], ['/settings/workflowDefinitions', false]] as const)
            expect.soft(await pageOpensFor(page, path), `manager: ${path} ${has ? 'opens' : 'is refused'}`).toBe(has);
        await signOut(page);
    });
});
