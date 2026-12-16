import {test, expect} from '../helpers/fixtures';
import {CONFIG} from '../helpers/env';
import {RecycleBinPage} from '../helpers/page-objects/RecycleBinPage';
import {Sidebar} from '../helpers/page-objects/Sidebar';
import {probePage, expectPresentable} from '../helpers/probe';
import {pageOpensFor, signOut} from '../helpers/roles';
import {refuseWrites} from '../helpers/look';
import {forbiddenAction} from '../helpers/channel-guard';

/**
 * 705 — Other features › Settings › Recycle bin (1.0.84; group 12, the QA person 2026-12-15): LOOK ONLY.
 * @qa-description: Settings › Recycle bin — само гледане: страницата се отваря и се оглежда, колоните, броят е като в API, „Empty bin“ се чете по състояние; Restore, Delete permanently и Empty bin никога; правата: менюто и сървърът са съгласни — днес само администраторът, мениджърът и booking agent не
 * @qa-level: regression
 *
 * Proves: the page opens by its address (the inventory of 2026-12-04 does not know it yet —
 * feedback/2026-12-15-1-0-84-recycle-bin-inventory.md) and is presentable; its columns are Name, Type, User, Date created;
 * its total is the API's count of the bin (`/recycleBin/search`); „Empty bin“ is there and only READ by state. Restore and
 * Empty bin are GET requests in the client, so the network guard refuses them whatever the method — checked here on the
 * guard itself, nothing is sent. Rights: the menu and the server agree (QA-704). The bin is the account administrator's
 * alone today — every seeded role is denied on `recycleBin` (Hostify docs/security/recycle-bin.md); the menu lists the
 * page for admin and manager and also asks the role's read right, which since client 1.5.241 it does for this page too
 * (1.0.84–1.0.86: the manager was offered it and its list answered 403). So the manager's menu does not offer it and its
 * address is refused; the booking agent is refused it.
 * NOT ONE write leaves the browser.
 * Creates: nothing. Needs: 003, 100 (the people of the roles).
 */

test.describe('705 settings › recycle bin, look only', () => {
    test.setTimeout(300_000);

    test('the administrator: opens, presentable, the columns, the total = the API, „Empty bin“ read; nothing pressed', async ({page, signInAs, adminApi}, testInfo) => {
        const refused = await refuseWrites(page);
        // the guard refuses the bin's actions whatever their method (they are GET in the client) — nothing is sent
        for (const [method, path] of [['GET', '/recycleBin/emptyRecycleBin'], ['GET', '/recycleBin/restoreFromRecycleBin?id=x'], ['DELETE', '/recycleBin?id=x']])
            expect(forbiddenAction(method, `${CONFIG.apiUrl}${path}`), `the guard refuses ${method} ${path}`).toBeTruthy();
        expect(forbiddenAction('GET', `${CONFIG.apiUrl}/recycleBin/search?page=1&size=10`), 'reading the bin is allowed').toBeNull();
        const count = await adminApi.count('recycleBin');
        await signInAs('admin');
        const bin = new RecycleBinPage(page);
        await bin.goto(RecycleBinPage.PATH);
        await bin.waitLoaded();
        expectPresentable(await probePage(page, testInfo, 'recycle-bin'));
        expect(await bin.headers(), 'the columns').toEqual(['NAME', 'TYPE', 'USER', 'DATE CREATED']);
        expect.soft(await bin.total(), 'the total = the API’s count of the bin').toBe(count);
        await expect(bin.emptyBin, '„Empty bin“ is there (never pressed)').toBeVisible();
        testInfo.annotations.push({type: 'Recycle bin', description: `${count} записа; Empty bin: ${await bin.emptyBin.isEnabled() ? 'enabled' : 'disabled'} (не се натиска)`});
        expect(refused, 'nothing was written').toEqual([]);
    });

    test('rights: the manager opens the Recycle bin; the booking agent is refused it', async ({page, signInAs}) => {
        const refused = await refuseWrites(page);
        // the title stays as the bug knows it (QA-704); what it proves is that the menu and the server agree — see the header
        await signInAs('manager');
        // the manager role is denied on recycleBin (the bin is the administrator's alone): the menu does not offer the
        // page — its sibling, the Audit log, is there — and the page is refused by its address (QA-704; 1.0.84–1.0.86:
        // offered, and its /recycleBin/search answered 403)
        const ids = await new Sidebar(page).menuIds();
        expect(ids, 'the manager’s menu holds Settings › Audit log').toContain('histories');
        expect.soft(ids, 'the manager’s menu does not offer the Recycle bin (the role may not read it)').not.toContain('recycleBin');
        expect.soft(await pageOpensFor(page, RecycleBinPage.PATH), 'the manager is refused the Recycle bin by its address, as its list is').toBe(false);
        await signOut(page);
        await signInAs('bookingAgent');
        expect(await pageOpensFor(page, RecycleBinPage.PATH), 'the booking agent is refused the Recycle bin').toBe(false);
        expect(refused, 'nothing was written').toEqual([]);
    });
});
