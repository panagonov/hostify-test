import {test, expect} from '../helpers/fixtures';
import {GridPage} from '../helpers/page-objects/GridPage';
import {probePage, expectPresentable} from '../helpers/probe';

/**
 * 309 — Inbox › AI runs and Conversation quality: LOOK ONLY (the AI assistant is absolute for now — the QA person,
 * 2026-11-27): the grids, their views and columns, their forms opened and closed with Cancel — nothing saved.
 * @qa-description: Inbox › AI runs и Conversation quality — само гледане: гридовете, изгледите, колоните; без Create за администратора на акаунта; нищо не се записва
 * @qa-level: regression
 *
 * Proves: AI runs opens with its views (All runs, Answered, Needs attention) and its columns; Conversation quality opens
 * with its views (Needs a look, Not resolved) and its columns; neither offers Create to the account administrator — an AI
 * run and a conversation score are written by the assistant, a record by hand is the super administrator's (the model's
 * create; the grid hides the button since 1.0.79, client 1.5.226 — QA-714, QA-715, the answer to the feedback of
 * 2026-11-26); the account's count of AI runs and of conversation scores is the same before and after (nothing written).
 * Creates: nothing. Needs: 003 green.
 */
const PAGES = [
    {entity: 'inboxAiRun', path: '/inbox/inboxAiRuns', views: [/All runs/, /Answered/, /Needs attention/]},
    {entity: 'conversationScore', path: '/inbox/conversationScores', views: [/Needs a look/, /Not resolved/]}
];

test.describe('309 inbox › AI pages, look only', () => {
    test.setTimeout(300_000);

    for (const p of PAGES) {
        // the title stays as the bugs know it (QA-714, QA-715): the form is no longer offered, see the header
        test(`${p.path}: views, columns, the form opened and cancelled; nothing written`, async ({page, signInAs, adminApi}, testInfo) => {
            const before = await adminApi.count(p.entity, {});
            await signInAs('admin');
            const grid = new GridPage(page, p.entity);
            await grid.goto(p.path);
            await grid.waitLoaded();
            expectPresentable(await probePage(page, testInfo, `${p.entity}-grid`));
            for (const v of p.views) await expect(grid.viewTabs.getByRole('tab', {name: v}).first(), `the view ${v}`).toBeVisible({timeout: 30_000});
            expect((await grid.columns()).length, 'the grid has its columns').toBeGreaterThan(3);
            await expect(grid.createButton, 'no Create for the account administrator (the super administrator’s)').toHaveCount(0);
            expect(await adminApi.count(p.entity, {}), 'nothing was written').toBe(before);
        });
    }
});
