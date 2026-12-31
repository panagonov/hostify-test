import {test, expect} from '../helpers/fixtures';
import {sharedSession} from '../helpers/sessions';
import {formJourney, cleanBefore} from '../helpers/journey';
import {ItemPage} from '../helpers/page-objects/ItemPage';
import {probePage, expectPresentable} from '../helpers/probe';
import {GridPage} from '../helpers/page-objects/GridPage';
import {removeSeriesOfOurCompany} from '../helpers/companies';
import {adminCredentials, superAdminCredentials} from '../helpers/env';
import {pageForRole, signOut} from '../helpers/roles';
import {qaName, RUN_TAG} from '../fixtures/test-data';

/**
 * 504 — Settings › Companies (group 7, the QA person 2026-12-01): one company of the type CLIENT only, through its form,
 * from create to remove. Never a Management or an Owner company (they issue the account's documents and statements).
 * @qa-description: Settings › Companies — фирма „QA …“ от вид Client през формата: 6 отказа на празна, грешен имейл, запис, четене през API, изглед Clients, редакция (данъчен номер, град), изтриване; превключвателите и е-фактурата остават изключени; правата
 * @qa-level: regression
 *
 * Proves: an empty form is refused (Name, Company type, Country, Documents language, Default currency, Default document
 * type — 6, the 1.0.47 look); „QA Client <run>“ (Client, Bulgaria, English, €, Invoice, an e-mail @hostify-qa.test) is
 * saved and the API gives the same; „Assign new properties“, „Send statement on finalize“ and guest invoicing stay OFF
 * (never switched); the record page opens with its sections Details, Settings, Email content, Bank accounts, E invoicing
 * (each probed, nothing saved); a wrong e-mail is refused (accepted → a finding); the company is in the view Clients;
 * the edit changes the Tax number and the city; Remove deletes it. Rights: the accountant creates (TODO trial: by the
 * create button's state), the booking agent does not see the page.
 * The link: the invoice's Client is picked from the guests; a Client company is offered by Automations › Auto invoice rules
 * („Recipient client“) and Owners › Owner contracts („Recipient“) — both forms opened and closed with Cancel (the QA person,
 * 2026-12-02: find where it is used, else CRUD only and a question in feedback/).
 * Creates: company ×1 and its 3 fiscal series made by the app (the series through the API, the company through the form —
 * removed). Needs: 003.
 */
const SPEC = '504';
const ENTITY = 'company';
const NAME = qaName(`Company ${RUN_TAG}`);
const MAIL = `qa.company.${RUN_TAG}@hostify-qa.test`.toLowerCase();

test.describe('504 settings › companies', () => {
    test.setTimeout(500_000);
    // an earlier run's company of ours: its own fiscal series first (the read-only check, else a STOP), then the company
    test.beforeAll(async () => {
        const {email, password} = adminCredentials();
        const api = await sharedSession(email, password);
        const platform = superAdminCredentials();
        const superAdmin = await sharedSession(platform.email, platform.password);
        try {
            for (const c of (await api.search<any>(ENTITY, {searchTerm: 'QA Company', size: 50})).filter(c => String(c.name).startsWith('QA Company')))
                await removeSeriesOfOurCompany(api, superAdmin, {id: String(c.id), name: String(c.name)});
        } finally { await api.dispose(); await superAdmin.dispose(); }
        await cleanBefore(ENTITY, SPEC, 'QA Company');
    });

    test('a Client company goes through its form; its switches stay off', async ({page, signInAs, adminApi, superAdminApi}, testInfo) => {
        const off = (r: any, when: string) => {
            expect.soft(!!r.assignNewProperties, `${when}: Assign new properties off`).toBe(false);
            expect.soft(!!r.sendStatementOnFinalize, `${when}: Send statement on finalize off`).toBe(false);
            expect.soft(!!r.guestInvoicing?.enabled, `${when}: guest invoicing off`).toBe(false);
        };
        await formJourney(page, signInAs, adminApi, testInfo, {
            spec: SPEC, entity: ENTITY, menu: ['settings', 'companies'], url: /\/app\/settings\/companies/,
            path: '/settings/companies', createTitle: 'Create company', editTitle: /company|QA Company/i,
            // the company's Country is its address' since 1.0.86 (build-config 1.0.496: one address field, its country inside,
            // required on create) — `address,country`, no field `country` of its own (QA-720)
            required: ['name', 'companyType', 'address,country', 'documentsLanguage', 'defaultCurrency', 'defaultDocumentType'], name: NAME,
            fill: async form => {
                await form.fill('name', NAME);
                await form.pickSelect('companyType', /^Client$/);
                await form.pickFirst('address,country', /Bulgaria/, 'Bulgaria'); // the address' Country (QA-720)
                await form.pickSelect('documentsLanguage', 'English');
                await form.pickSelect('defaultCurrency', /€|EUR/);
                await form.pickSelect('defaultDocumentType', /^Invoice$/);
                await form.fill('email', 'qa.company.wrong@'); // TODO trial: the e-mail's data-test on the Details section
                await form.save();
                await expect(form.errorOf('Email'), 'a wrong e-mail is refused').toBeVisible({timeout: 10_000});
                await form.fill('email', MAIL);
            },
            saved: r => {
                expect(r.name, 'Name').toBe(NAME);
                expect(String(r.companyType).toLowerCase(), 'type Client').toBe('client');
                expect(String(r.defaultCurrency).toLowerCase(), 'in euro').toBe('eur');
                off(r, 'created');
            },
            created: async id => {
                const grid = new GridPage(page, ENTITY);
                await grid.goto('/settings/companies');
                await grid.waitLoaded();
                await grid.openView(/^Clients$/); // TODO trial: the view's name
                await grid.search(NAME);
                await expect(grid.row(NAME), 'in the view Clients').toBeVisible({timeout: 20_000});
                const item = new ItemPage(page);
                await page.goto(`/app/settings/companies/${id}`);
const tabs = await item.waitTabs();
                testInfo.annotations.push({type: 'табове', description: tabs.join(', ')});
                for (const tab of tabs) {
                    await item.openTab(tab);
                    expectPresentable(await probePage(page, testInfo, `company-${tab}`));
                }
            },
            edit: async form => {
                await form.fill('taxNumber', 'BG000000071'); // fictional
                // the address' city: its Country, then State, then City (each opens after the one before — 1.0.48)
                await form.pickFirst('address,country', /Bulgaria/, 'Bulgaria');
                await form.pickFirst('address,state', /Samokov/, 'Samokov'); // the states are „Obshtina …“ (1.0.48)
                await form.pickFirst('address,city', /Samokov/, 'Samokov');
            },
            edited: r => {
                expect(r.taxNumber ?? r.vatNumber, 'the edited Tax number').toBe('BG000000071');
                expect(JSON.stringify(r.address?.city ?? r.city ?? null), 'the edited City').toMatch(/Samokov/);
                expect(String(r.companyType).toLowerCase(), 'still a Client').toBe('client');
                off(r, 'edited');
            },
            linked: async id => {
                // where a Client company is used (the read-only look of 2026-12-02, the QA person's answer c): the invoice takes its
                // client from the guests; a Client is offered by Automations › Auto invoice rules („Recipient client“) and by
                // Owners › Owner contracts („Recipient“). Both forms only opened, the list read, closed with Cancel — nothing saved.
                // Not offered by either → recorded, and a question goes to feedback/ (no failure: where it SHOULD appear is the question).
                const offered: string[] = [];
                for (const [entity, path, field] of [['autoInvoiceRule', '/automations/autoInvoiceRules', 'recipientClient'], ['ownerContract', '/ownersMenu/ownerContracts', 'invoicingSettings,recipient']] as const) {
                    const g = new GridPage(page, entity);
                    await g.goto(path);
                    await g.waitLoaded();
                    const form = await g.openCreate(/Create|New/i);
                    // TODO trial: „Recipient mode“ may have to be „Client“ before „Recipient client“ shows (a select — no save)
                    const has = await form.optionsOf(field, NAME);
                    if (has) offered.push(entity);
                    await form.cancel();
                }
                testInfo.annotations.push({type: 'Client', description: offered.length ? `offered by: ${offered.join(', ')}` : 'offered nowhere — a question for feedback/'});
                // before the form's Remove: the three fiscal series the app made for our company keep it from being deleted (a
                // candidate, low — like QA-579); removed through the API after the read-only check (else a STOP, nothing deleted)
                const n = await removeSeriesOfOurCompany(adminApi, superAdminApi, {id, name: NAME});
                testInfo.annotations.push({type: 'серии', description: `${n} fiscal series of our company removed before its Remove`});
            }
        });
        await test.step('rights: the booking agent does not see Companies', async () => {
            await signOut(page);
            await signInAs('bookingAgent');
            expect.soft((await pageForRole(page, '/settings/companies', ENTITY)).opens, 'the booking agent does not').toBe(false);
            await signOut(page);
            await signInAs('accountant');
            const acc = await pageForRole(page, '/settings/companies', ENTITY);
            expect.soft(acc.opens && acc.canCreate, 'the accountant opens Companies and may create').toBe(true);
        });
    });
});
