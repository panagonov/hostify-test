import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {InboxPage} from '../helpers/page-objects/InboxPage';
import {BasePage} from '../helpers/page-objects/BasePage';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';
import {Seed, reportLeftovers} from '../helpers/seed';
import {RUN_TAG} from '../fixtures/test-data';
import {activeTenant} from '../helpers/env';

/**
 * 801 — Inbox › Unified inbox: how a reply to OUR guest would go — LOOK ONLY (group 11; the QA person 2026-12-09).
 * @qa-description: Unified inbox — само гледане: как би тръгнал отговор до наш гост — Channel и Email изключени без пощенска кутия, SMS по подразбиране; нищо не се пише и Send никога не се натиска; E-mail log без ред; Undo send 30 s по подразбиране (1.0.74); правата на ролите
 * @qa-level: regression
 *
 * The plan was ONE hand-written e-mail to our guest. The trial of 2026-12-09 (v1.0.63) showed it cannot be sent: the account has
 * no mailbox (`inboxThread/mailboxStatus` → []), so Send via offers Channel and Email DISABLED („Connect a mailbox (Gmail or
 * Microsoft 365) in App Center“) and SMS — chosen by default, the button „Send · SMS“. SMS is never used, a mailbox is never
 * connected by the suite → the QA person's decision: 801 only LOOKS; the question (does an SMS cost the account, why is it the
 * default without a warning) is with the developer (feedback/2026-12-09-1-0-63-inbox-sms-by-default-without-a-mailbox.md).
 * Proves, with our listing, our guest @hostify-qa.test, his Direct reservation and its conversation (API): the AI assistant
 * answers nothing by itself (looked at; ON is a STOP); the conversation opens in the Unified inbox with our guest's contact;
 * the account has no mailbox, and so Channel and Email are disabled with the reason; the way that is chosen is recorded (SMS on
 * 1.0.63 — recorded, not blessed); Send is disabled while the box is empty; NOT ONE write leaves the browser; the E-mail log
 * has no line to our guest. Rights: the booking agent opens the Unified inbox; the accountant is refused it.
 * Never: a text typed, Send, a way picked in Send via, Suggest reply, AI, Translate, Hand back to AI, Templates, Archive.
 * Cleanup: the reservation cancelled (the guards of seed.ts); the conversation, the guest and the listing removed or known
 * leftovers (removed by 002).
 * Creates: listing, guest, reservation, inboxThread (API). Needs: 003, 100 (the roles).
 */
const SPEC = '801';

test.describe('801 inbox › a reply to our guest, look only', () => {
    test.setTimeout(600_000);

    test('without a mailbox Channel and Email are disabled with the reason; nothing is typed, picked or sent; the E-mail log has no line', async ({page, signInAs, adminApi}, testInfo) => {
        const seed = new Seed(adminApi, SPEC);
        let first: unknown = null;
        try {
            const listing = await seed.listing(`QA G11 Listing ${RUN_TAG}`, {price: 100});
            const email = `qa.g11.guest.${RUN_TAG}@hostify-qa.test`;
            const guest = await seed.guest('QA G11', `Guest ${RUN_TAG}`, email);
            const reservation = await seed.reservation({listing, guest, inDays: 45, nights: 3});
            const name = `QA Thread ${SPEC} ${RUN_TAG}`;
            const thread = await adminApi.must<any>('POST', '/inboxThread', {name, threadType: 'reservation', state: 'open', guest: {id: guest.id}, reservation: {id: reservation.id}});
            expect(thread?.id, 'the conversation of our reservation is created').toBeTruthy();
            seed.adoptRecord('inboxThread', thread.id, name);
            // exactly by the address: the search term splits it into words (qa, hostify, test …) and finds every guest's e-mail
            // (199 on the trial of 2026-12-09); the rows are filtered by `to` on our side as well
            const mailsTo = async () => (await adminApi.search<any>('emailLog', {to: email, size: 50})).filter(l => String(l.to || '').toLowerCase() === email);
            const mailbox = await adminApi.post<any>('/inboxThread/mailboxStatus', {});
            const mailboxes = Array.isArray(mailbox.data) ? mailbox.data : [];
            testInfo.annotations.push({type: 'пощенска кутия', description: mailboxes.length ? JSON.stringify(mailboxes).slice(0, 200) : 'няма'});
            // a connected mailbox changes what 801 can do: re-planned with the QA person, never just continued
            expect(mailboxes, 'the QA account has no mailbox (a connected one → 801 is planned again with the QA person)').toEqual([]);

            const refused = await refuseWrites(page);
            await signInAs('admin');

            await test.step('the AI assistant answers nothing by itself (looked at; ON is a STOP)', async () => {
                await new BasePage(page).goto('/ourFeatures/ourSettings/inboxAiSettings');
                const ai = page.locator('[data-test="inbox-ai-active"]');
                await expect(ai, 'the switch of the AI assistant').toBeVisible({timeout: 30_000});
                if ((await ai.getAttribute('aria-checked')) !== 'false') {
                    testInfo.annotations.push({type: 'СПРИ', description: `AI асистентът е включен (${new Date().toISOString()})`});
                    throw new Error('STOP — the AI assistant\'s automatic answers are ON. Tell the QA person.');
                }
            });

            const inbox = new InboxPage(page);
            await test.step('the conversation opens with our guest\'s contact', async () => {
                await inbox.openThread(thread.id);
                expectPresentable(await probePage(page, testInfo, 'unified-inbox-801'));
                await expect(inbox.guestContact, 'our guest\'s contact').toContainText(email);
            });

            await test.step('Send via: Channel and Email disabled for want of a mailbox; the chosen way recorded; Send disabled while empty', async () => {
                await inbox.replyTab.click();
                await expect(inbox.text, 'the reply box is empty (nothing typed)').toHaveText('');
                const ways = await inbox.sendViaOptions();
                testInfo.annotations.push({type: 'Send via', description: ways.map(w => `${w.name}${w.disabled ? ' (изключен)' : ''}${w.chosen ? ' ✓' : ''}`).join(', ')});
                expect(ways.map(w => w.name).sort(), 'Send via offers Channel, Email and SMS').toEqual(['Channel', 'Email', 'SMS']);
                for (const way of ways.filter(w => w.name === 'Channel' || w.name === 'Email')) {
                    expect.soft(way.disabled, `${way.name} is disabled without a mailbox`).toBe(true);
                    expect.soft(way.text, `${way.name} says why: connect a mailbox`).toMatch(/Connect a mailbox/i);
                }
                const chosen = ways.find(w => w.chosen)?.name || '';
                const label = (await inbox.send.innerText()).replace(/\s+/g, ' ').trim();
                testInfo.annotations.push({type: 'избран начин (не е натиснат)', description: `${chosen || 'няма'}; бутонът „${label}“`});
                await expect(inbox.send, 'Send is disabled while the box is empty (never pressed)').toBeDisabled();
            });

            await test.step('the E-mail log has no line to our guest; nothing was written', async () => {
                expect((await mailsTo()).length, 'no e-mail to our guest').toBe(0);
                const log = new GridPage(page, 'emailLog');
                await log.goto('/inbox/emailLogs');
                await log.waitLoaded();
                await log.search(email);
                await expect(log.row(email), 'no line to our guest in the E-mail log').toHaveCount(0);
                await log.clearFilters();
                expect(refused, 'nothing was written while the conversation was looked at').toEqual([]);
            });
        } catch (e) {
            first = e;
        }
        try {
            reportLeftovers(testInfo, await seed.cleanup());
        } catch (cleanupError) {
            if (!first) throw cleanupError;
            testInfo.annotations.push({type: 'почистване', description: String((cleanupError as Error)?.message || cleanupError).slice(0, 400)});
        }
        if (first) throw first;
    });

    // 1.0.74 (the QA person, 2026-12-11 — look only): „an account that never chose a value now waits 30 seconds before a team
    // reply leaves“. The account's record is read (no `undoSendSeconds` = never chosen) and Settings › Messaging is looked at.
    test('Undo send (1.0.74): an account that never chose a value shows 30 seconds in Settings › Messaging; looked at, never changed', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        const id = activeTenant().id;
        expect(id, 'the account\'s id is known (.qa/tenants.json)').toBeTruthy();
        const account: any = await adminApi.read('tenant', id!);
        const stored = account?.undoSendSeconds;
        testInfo.annotations.push({type: 'Undo send в акаунта', description: stored === undefined || stored === null ? 'не е избирана (няма undoSendSeconds)' : `${stored} s`});
        await signInAs('admin');
        const base = new BasePage(page);
        await base.goto('/settings/messagingSettings');
        await base.settle(20_000);
        const inbox = new InboxPage(page);
        await expect(inbox.undoSend, 'Undo send is on the page').toBeVisible({timeout: 30_000});
        if (stored === undefined || stored === null) await expect(inbox.undoSend, 'never chosen → 30 seconds (1.0.74)').toHaveText(/^\s*30 seconds\s*$/);
        else await expect(inbox.undoSend, `the account's own value (${stored} s)`).toContainText(String(stored));
        expectPresentable(await probePage(page, testInfo, 'messaging-settings'));
        expect(refused, 'nothing was written').toEqual([]);
    });

    test('rights: the booking agent opens the Unified inbox (looks only); the accountant is refused it', async ({page, signInAs}) => {
        const refused = await refuseWrites(page);
        await signInAs('bookingAgent');
        expect(await pageOpensFor(page, '/inbox/unifiedInbox'), 'the booking agent opens the Unified inbox').toBe(true);
        await expect(new InboxPage(page).list, 'the list of conversations').toBeVisible({timeout: 30_000});
        await signOut(page);
        await signInAs('accountant');
        expect(await pageOpensFor(page, '/inbox/unifiedInbox'), 'the accountant is refused the Unified inbox').toBe(false);
        expect(refused, 'nothing was written').toEqual([]);
        await signOut(page);
    });
});
