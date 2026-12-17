# Версия 1.0.87 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.85
- Прочетено от GET /version/changelog на 2026-12-16T15:20:13.913Z

## 1.0.87 — City nights limits, erasing an account, the new address next.hostify.com and 27 QA fixes (2026-12-16)

This release brings nights limits per city, the Platform admin's erasure of a whole account, revenue formulas that are each account's own, and Hostify's new address, next.hostify.com. It also closes 27 bugs found by the QA suite: lists, filters, forms, rights, reporting and sign-in.

New and changed:
- App settings › City nights limits: a city of the reference data gets two limits, short-let nights a year and long let from a number of nights. A reservation that breaks them is refused in words, with no "Create anyway". The channels get the capped stay, and the calendar's night says that the city's limit set it.
- Documents: an approved planning permit reaches its listing, and a city's planning decision names its listing by the address.
- Calendar › Go to a date follows its year and month. A new city's nights limit opens switched on.
- Calendar › Add reservation: a row of fields wraps, so no field stands outside the dialog.
- Platform admin › Accounts › Remove erases an account with everything it owns: people, records, files and what waits in the background. It asks twice, the second time with the account's name typed, and its progress shows in a notification.
- New uploads go into their account's folder, so an erased account leaves no files behind. The guest guide reads such files.
- Revenue formulas are each account's own: App settings › Revenue formulas is gone, and a Platform Admin session neither reads nor writes them. Secondary formulas and the recalculation work as in the original Hostify.
- Demo data: three demo listings charge City Tax per guest per night, and the document pack holds a Paris change-of-use decision.
- Hostify's address is next.hostify.com: the app connects to it for live updates and private files, and the links Hostify sends (e-mails, payments, check-in, owner sign-in) point there.

Fixed (found by the QA suite):
- QA-704 — Settings › Recycle bin: offered to the manager, whose list was then refused → offered only to a role that may open it. Check: 705 „rights: the manager opens the Recycle bin; the booking agent is refused it“.
- QA-690 — every list's number column filter: From–To left out the To value, so From = To found nothing → both bounds are included. Check: 800 „administrator: every column filter of the Calendar Service pages with rows keeps the rows of its value (the number ranges included); nothing is written“.
- QA-696 — Settings › Custom fields › Listings › Create: a field of no record kind, its switches hidden → it starts as a listings field with „Show as list column“. Check: 503 „a listings’ field (1.0.71): the Create form offers „Show as list column“ — looked at, closed with Cancel“.
- QA-673 — Documents › Contract statuses, Document categories: a Yes / No filter offered „yesNo._1“ → it offers Yes and No. Check: 600 „administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written“.
- QA-703 — Documents › Document categories: a category counted the documents of every account → every count shows only what the reader may find. Check: 600 „Document categories: every category counts exactly the documents of OUR account (API), in the grid too“.
- QA-639 — Settings › Reservation sources: a Direct source could not be saved, its Channel code marked required → a field is marked required only while its conditions hold. Check: 506 „a QA source goes through its form and is offered to a new reservation; the system sources by their state“.
- QA-664 — Pricing › Dependencies and availability dependencies: Edit was offered and every save refused → they offer no Edit (remove and create a new one). Check: 227 „a dependency the server refuses to edit is not offered for Edit in the form“.
- QA-581, QA-583 — Settings › Brands (light and dark): the „3 listings“ link read as a button outside the actions → the count link names itself. Check: 010 „brands opens (/app/ourFeatures/ourSettings/brands)“, 011 „brands in the dark theme (/app/ourFeatures/ourSettings/brands)“.
- QA-571, QA-706 — every page: leaving a page reported its cut requests as errors and notices → a request cut by leaving is not a failure. Check: 112 „housekeeper: the administrator's Telemetry is refused, by its address and through the API“, 102 „maintenanceTechnician: no money, no guests, no reservations, no inbox by address; the units are read only“.
- QA-663 — Pricing › Base price, fee templates: view tabs repeated (Costs ×3, Extras ×2) → each view shows once. Check: 223 „the view tabs of the fee templates are not repeated“.
- QA-672 — Finance › Invoices: the country fields showed keys such as „placeholder.esInvoiceType“ → they show words. Check: 320 „a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed“.
- QA-578 — Reports: a draft report run could be neither edited nor removed → its drawer offers Edit and Remove. Check: 407 „a draft report run can be edited and removed by a person“.
- QA-717, QA-718 — Reporting: the period a test pressed was an out-of-sight copy → the periods on screen are named. Check: 402 „„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written“, 404 „administrator: each page opens, is presentable, the periods switch; nothing is written“.
- QA-609, QA-641, QA-642, QA-645, QA-651 — sign-in: the dialog moved while Google's button loaded, and a Sign in click landed below it → the dialog keeps its place. Check: 006 „the grid keeps every action inside its actions column“, 206 „a rule goes through its form: refused empty, created, read back, edited, removed“, 100 „the grid keeps every action inside its actions column“, 103 „the connect wizard opens for the administrator, offers the sites and creates nothing (Next never pressed)“, 202 „settingsTaxes: 'QA Tax City' goes through the fee item form“.
- QA-579 — Settings › Users: a person the app had sent alerts to could not be removed → the alerts, alert choices and read markers go with the person. Check: 002 „the QA account exists — created through the Accounts form when missing“.
- QA-574 — Tasks › Issues: deleting a resolved issue advised „dismiss the issue instead“, which it cannot do → it is refused as the history of the work. Check: 338 „the refusal to delete a resolved issue advises „dismiss the issue instead“, which a resolved issue cannot do“.
- QA-573 — Reporting › Nightly facts, Listing performance: a removed listing kept its nights → they go with the listing. Check: 002 „after the wipe no nightly fact belongs to a listing that is gone“.
- QA-575 — Tasks › a task: the title stood below the tabs on a grey page → the title is above the tabs, like every record page. Check: 332 „the task's record page looks like every record page: the title above the tabs, a white page“.
- QA-605, QA-656 — Reporting › Reviews: it forwarded to Airbnb before the channels were known, then showed „Page not found“ or a refusal → it waits for the channels with reviews. Check: 404 „administrator: each page opens, is presentable, the periods switch; nothing is written“, „rights: who reaches the pages by their address“.

- **fix(QA-605,QA-656):** Reporting › Reviews forwards only once the channels with reviews are known
- **fix(QA-575):** a task's page has its title above the tabs, like every record page
- **fix(QA-664):** pricing and availability dependencies offer no Edit the server refuses
- **fix(QA-690):** a number column's From–To filter includes both bounds
- **docs(qa-fix):** the 2026-12-16 QA fix round's plan and the knowledge index
- **fix(QA-605,QA-656):** Reporting › Reviews forwards only once the channels with reviews are known
- **fix(QA-575):** a task's page has its title above the tabs, like every record page
- **fix(QA-573):** a removed listing takes its report nights with it
- **fix(QA-574):** deleting a resolved issue is refused with advice that can be followed
- **fix(QA-579):** a person the app sent alerts to can be removed
- **fix(QA-609,QA-641,QA-642,QA-645,QA-651):** the sign-in dialog no longer moves while Google's button loads
- **fix(QA-717,QA-718):** the reporting period a person presses is the one on screen
- **fix(QA-578):** a draft report run is edited and removed from its drawer
- **fix(QA-672):** the invoice's country fields show words, not keys
- **fix(QA-663):** a list's view tabs are never repeated — the fee templates show each view once
- **fix(QA-571,QA-706):** leaving a page no longer reports its cut requests as errors
- **fix(QA-581,QA-583):** a grid's count link names itself — Brands has no button outside its actions
- **fix(QA-664):** pricing and availability dependencies offer no Edit the server refuses
- **fix(QA-639):** a reservation source saves as Direct — a field required under conditions is marked only while they hold
- **fix(QA-703):** a count shows only what the reader may find — a document category no longer counts other accounts' documents
- **fix(QA-673):** a Yes / No column's filter offers Yes and No
- **fix(QA-696):** Create from Settings › Custom fields › Listings starts as a listings field
- **fix(QA-690):** a number column's From–To filter includes both bounds
- **fix(QA-704):** Settings › Recycle bin is offered only to a role that may open it
- **docs(channel-workers plan 15):** the Airbnb partner portal — address and access (invitation accepted twice)
- **docs(airbnb):** getting into the partner portal — the invitation is accepted twice
- **build(documents):** the listing's document target names a city's planning decision (build-config 1.0.526)
- **fix(documents):** a city's planning decision names its listing by the address, read into its parts (build-config 1.0.526)
- **feat(tenant purge Phase B, hostifyListings 1.68.2):** every upload goes into the account's folder — tests, docs, plan
- **feat(client 1.5.353, hostifyListings 1.68.2):** every upload goes into the account's folder — tenant purge Phase B
- **docs(aero-keys):** the plan opens with where we stand, linked to its sections
- **docs(next.hostify.com):** the client's and the API's addresses moved; the proxy callbacks stay
- **feat(next.hostify.com, build-config 1.0.525, hostify 1.0.208):** the client's production addresses and the move's docs
- **docs(aero-keys):** AWS set up in hostify-keychain
- **docs(aero-keys):** the AWS keys the local copy made are removed
- **docs(aero-keys):** the local copy stopped, the machine back on hostify-keychain
- **feat(tenant purge, Phase B):** the guest guide reads an upload's whole key (hydra-guest-guide 1.30.1)
- **test(calendar, city nights limits):** Go to a date follows its year and month; a new city's limit opens in use (client 1.5.352); clip 22 shows the switch instead of turning it
- **fix(client 1.5.352):** Go to a date follows its year and month; a new city's nights limit opens in use
- **docs(tenant purge):** plan point 10 done — the commits
- **feat(platform admin):** Remove erases an account — hydra-tenant 1.5.0 purge, file_manager 1.9.0 (generated)
- **feat(platform admin):** Remove erases an account with everything it owns (1.0.521)
- **test(calendar):** a row of form fields wraps — the Add reservation dialog and every calendar screen (client 1.5.351)
- **fix(client 1.5.351):** no field of the Add reservation dialog stands outside it — the rows of fields wrap
- demo(clip 22): City nights limits — the clip, its stage and narration; the en take recorded (238.6 s, 10 chapters)
- **fix(city nights limits):** an approved permit reaches its listing (hostifyListings 1.68.1)
- **fix(city nights limits):** an approved permit reaches its listing — the document's category path is read whole (hostifyListings 1.68.1)
- **docs(super admin plan):** point 3 done — translations in
- i18n(revenue formulas): es / fr / pt for the formula errors (-1128, -1346 … -1349) and "In progress"
- **docs(super admin plan):** point 3d checked live — staff refusals, gate menu14 69/69
- **docs(aero-keys):** hydra-keys 1.21.1 deployed to hostify-keychain
- **docs(aero-keys):** AWS setup run again, 1.21.0 deployed, 1.21.1 and panagonov's development back locally
- **docs(aero-keys):** hydra-keys 1.20.6 and 1.21.0 — deactivate, activate, delete as in Google
- **test(gate menu14):** a search is a GET — the Platform Admin's formula search refused
- **feat(revenue formulas):** no staff session reaches them — the editor closed, reads and writes refused (client 1.5.347, hostifyListings 1.68.0)
- **feat(revenue formulas):** no staff session reaches them — the Platform Admin neither reads nor writes a formula (build-config 1.0.520)
- **docs(aero-keys):** hydra-keys 1.20.5 deployed to hostify-keychain; panagonov's 41 back in the local copy
- **docs(aero-keys):** the start that stops with the reason, Reinvite (1.20.5); deactivate/activate/delete planned as 1.21.0
- **feat(revenue formulas):** an account's only — the console page gone, the editor as the original's screens (client 1.5.346, hostifyListings 1.67.0, hostifyReservations 1.67.0)
- **feat(revenue formulas):** an account's only — out of the super admin's console, secondary formulas and recalculation as the original (build-config 1.0.518)
- **docs(aero-keys):** panagonov invited again; deactivate, then delete — planned
- **docs(aero-keys):** the AWS setup run against the local store
- **test(demo data):** dbUpdate 219 sorts its pages on fields the indices map
- **fix(demo data):** dbUpdate 219 pages the demo listings by date_created — the listing index does not map id
- **fix(demo data):** dbUpdate 219 — the demo listings' City Tax per guest per night; 218 says why one page holds its rows
- **fix(demo data):** City Tax per guest per night on three demo listings; a Paris change-of-use decision in the document pack (build-config 1.0.517)
- **docs(aero-keys):** the setup's key made; IAM users named by the e-mail before the @ (hydra-keys 1.20.4)
- **fix(city nights limits):** a refusal in words, no override of the city's law; gate F25 follows the guest guide module
- **fix(client 1.5.345):** a refusal in words, no override of the city's nights limit (rentalEngine 1.25.1, hostifyReservations 1.66.1)
- **feat(super admin):** city nights limits — two limits per city that refuse what breaks them (client 1.5.344, build-config 1.0.515)
- **feat(super admin):** city nights limits — a city of the reference data, two limits that refuse what breaks them
- **docs(aero-keys):** the AWS setup's own key, no sign-in (hydra-keys 1.20.2)
- **docs(aero-keys):** the live store copied into the local one; Hostify points at it (hydra-keys 1.20.1)
- **docs(aero-keys):** keys ready before the invitation, tools as builders, the vault built (hydra-keys 1.20.0)
- **docs(aero-keys):** keys ready before the invitation, tools as builders, the tools vault (plan, 1.19.0)
- **docs(aero-keys):** the AWS part in one command built (hydra-keys 1.18.0)
- **docs(aero-keys):** where a key comes from (hydra-keys 1.17.0) deployed to hostify-keychain
- **docs(aero-keys):** the S3 section approved; where a key comes from built (hydra-keys 1.17.0)

## 1.0.86 — An account's own exchange rates, and a global search that finds by meaning (2026-12-15)

This release lets an account set its own exchange rates, which every conversion of the account then uses - invoices, payments, reservations, prices and reports - and makes the global search find guests, listings, owners and pages by meaning. Behind the scenes, the key store that holds the platform's keys signs in through the platform's own sign-in relay, and the server's start no longer reports older invoicing data as needing a rebuild.

New and changed:
- Settings › Exchange rates (administrators): set the rate for a pair of currencies; it applies in both directions, and a pair without a rate of its own converts at the market rate. The list shows each pair, its rate and today's deviation from the market rate - green within the accepted deviation, red beyond it. The form refuses the same currency twice, a rate of zero or less, and a pair that already has a rate.
- Finance › Invoices and Payments: a new or changed document, and the rate a payment in another currency proposes, use the account's own exchange rates.
- Reservations, listings, apps, automations, finance, the inbox assistant and compliance reports: an amount converted between currencies uses the account's own exchange rates.
- Every list: sorting and filtering by price compare prices converted at the account's own exchange rates.
- Global search: guests, listings and owners are found by meaning too - a misspelt name, or one typed in Cyrillic, finds the record - and the menu's pages are found by plain words, by what they are for, or in another language. A record saved before this release, or brought in by a channel import or the sample data, is found by its exact name as before until its name changes.
- Behind the scenes: the key store signs in through the platform's own sign-in relay, also when it runs on a computer of the team.

Fixed:
- Global search: a result whose name is kept in several languages (a report category) was drawn empty - it now shows its name in the person's language.
- Compliance reports: the exchange rate fixed for a night's figures could be read from another account's records - it is now read from the account's own only.
- Server start: older invoicing data was reported as "must reindex" after amounts moved to exact decimals - only the current data is checked now, and nothing needs a rebuild.

- **fix(exchange-rates):** the server passes the release's type check (hydra-exchange-rates 1.0.1)
- **docs(aero-keys):** the console by project (hydra-keys 1.16.0) deployed to hostify-keychain
- **docs(analysis):** the work summary of 2026-10-16 ... 2026-12-10 as an e-mail
- **docs(intercom-assistant):** the opening slide - the real support requests, numbers as of 2026-12-15
- plans(assistant): the decision eval's UI run journals of 2026-12-13 20:33 ... 2026-12-15 09:29
- **docs(demo-video):** clip 11's chapters are outdated - the inbox assistant is split into 11-a, 11-b and 11-c (plan-11-inbox-ai.md)
- **docs:** the Bulgarian model documentation caught up with its English source
- **docs(aero-keys):** the console by project and the tree of groups (hydra-keys 1.16.0) built
- **test(es_db):** the older-version rule is checked on the adapter the server loads
- **fix(es_db):** the loaded adapter carries the older-version rule too (es_db 1.1.48)
- **test(es_db):** an older model version's index is not asked to reindex (es_db 1.1.48)
- **fix(es_db):** an older model version's index is not "MUST TO REINDEX" (es_db 1.1.48)
- **docs(aero-keys):** Machines' project dropdown and shared/personal (hydra-keys 1.15.1) deployed to hostify-keychain
- **docs(exchange-rates):** plan — hydra-invoicing's proposed rate checked live
- **docs(aero-keys):** the Keys tab (hydra-keys 1.15.0) deployed to hostify-keychain
- **feat(exchange-rates):** ApiUtils prices a record for its account (server core 1.0.204)
- **docs(aero-keys):** the console's Keys tab (hydra-keys 1.15.0), planned and built
- **feat(exchange-rates):** hydra-invoicing 3.3.0 sends the account — its documents and payments use the account's rates
- **docs(exchange-rates):** plan 4.3 — the commits
- **docs(aero-keys):** the console's addresses (hydra-keys 1.14.2) deployed to hostify-keychain
- **feat(services):** Hostify's conversions pass the account, so its own exchange rates apply
- **feat(exchange-rates):** the account's own exchange rates — project module hydra-exchange-rates 1.0.0
- **docs(aero-keys):** the S3 plan (each holder's own key, made and changed by the store) and the owner's decisions
- **chore(aero-keys):** keychain:local and ngrok:keychain, the owner's names (1.0.207)
- **feat(aero-keys):** npm run keys:local starts Hostify's key store on this computer (1.0.206)
- **feat(callback-relay):** 1.2.3, a local key store reached through its ngrok tunnel signs in through the relay
- **docs(aero-keys):** root's sign-in through the callback relay works on the live store
- **docs(aero-keys):** the live store signs in through the callback relay (relay 1.2.2, store 1.13.0 deployed)
- **docs(aero-keys):** every key store signs in through the callback relay (hydra-keys 1.13.0, relay 1.2.2)
- **feat(callback-relay):** 1.2.2, Hostify's key store signs in through the relay
- **docs(aero-keys):** 1.12.1 and the real process check in the progress log
- **test(aero-keys):** the switch test reads hydraKeys as general.ts writes it (quoted keys)
- **docs(aero-keys):** the store on any host (hydra-keys 1.12.0); Hostify's live store stays on Cloudflare for now
- **docs(plan-21):** clip 19 delivered to hostify-next-demo (b1948dc)
- **feat(build-config 1.0.513):** global search finds by meaning; demo clip 19-global-search
- **feat(client 1.5.343, client/main 1.5.240, build-config 1.0.513):** global search finds by meaning
- **docs(aero-keys):** the owner keeps production's api.env for now; the store's value wins at each start
- **docs(aero-keys):** phase 8 step 5 done: production 1.0.85 takes its 35 secrets with its machine key

## Поправени бъгове според версията

- **QA-704** — 705-settings-recycle-bin: rights: the manager opens the Recycle bin; the booking agent is refused it — сега в `bugs/for-verification/1.0.85--705-settings-recycle-bin--rights-the-manager-opens-the-recycle-bin-the-booki--e3f5a6dc.md`
- **QA-690** — 800-calendar-service-look: administrator: every column filter of the Calendar Service pages with rows keeps the rows of its value (the number ranges included); nothing is written — сега в `bugs/for-verification/1.0.63--800-calendar-service-look--the-number-filter-from-to-leaves-out-its-upper-bound--666898d0.md`
- **QA-696** — 503-settings-custom-fields: a listings’ field (1.0.71): the Create form offers „Show as list column“ — looked at, closed with Cancel — сега в `bugs/for-verification/1.0.76--503-settings-custom-fields--a-listings-field-1-0-71-the-create-form-offers-sho--062be8b3.md`
- **QA-673** — 600-documents-menu-look: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written — сега в `bugs/for-verification/1.0.63--600-documents-menu-look--administrator-the-documents-group-holds-the-ten-pa--96bcf7a2.md`
- **QA-703** — 600-documents-menu-look: Document categories: every category counts exactly the documents of OUR account (API), in the grid too — сега в `bugs/for-verification/1.0.85--600-documents-menu-look--document-categories-every-category-counts-exactly---5f3f6c59.md`
- **QA-639** — 506-settings-reservation-sources: a QA source goes through its form and is offered to a new reservation; the system sources by their state — сега в `bugs/for-verification/1.0.49--506-settings-reservation-sources--a-qa-source-goes-through-its-form-and-is-offered-t--2395a052.md`
- **QA-664** — 227-pricing-dependencies: a dependency the server refuses to edit is not offered for Edit in the form — сега в `bugs/for-verification/1.0.52--227-pricing-dependencies--a-dependency-the-server-refuses-to-edit-is-not-off--c1556b50.md`
- **QA-581** — 010-account-pages: brands opens (/app/ourFeatures/ourSettings/brands) — сега в `bugs/for-verification/1.0.47--010-account-pages--brands-opens-app-ourfeatures-oursettings-brands--bb395050.md`
- **QA-583** — 011-account-pages-dark: brands in the dark theme (/app/ourFeatures/ourSettings/brands) — сега в `bugs/for-verification/1.0.47--011-account-pages-dark--brands-in-the-dark-theme-app-ourfeatures-oursettin--faeefb1b.md`
- **QA-571** — 112-telemetry-own-only: housekeeper: the administrator's Telemetry is refused, by its address and through the API — сега в `bugs/for-verification/1.0.46--112-telemetry-own-only--housekeeper-the-administrator-s-telemetry-is-refus--62d080a9.md`
- **QA-706** — 102-role-access: maintenanceTechnician: no money, no guests, no reservations, no inbox by address; the units are read only — сега в `bugs/for-verification/1.0.85--102-role-access--maintenancetechnician-no-money-no-guests-no-reserv--8d95c5b4.md`
- **QA-663** — 223-pricing-base-price: the view tabs of the fee templates are not repeated — сега в `bugs/for-verification/1.0.52--223-pricing-base-price--the-view-tabs-of-the-fee-templates-are-not-repeate--44ad8e5c.md`
- **QA-672** — 320-finance-invoices: a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed — сега в `bugs/for-verification/1.0.63--320-finance-invoices--a-draft-invoice-of-our-guest-refusals-a-line-of-2---04073879.md`
- **QA-578** — 407-reports: a draft report run can be edited and removed by a person — сега в `bugs/for-verification/1.0.47--407-reports--a-draft-report-run-can-be-edited-and-removed-by-a---85202711.md`
- **QA-717** — 402-reporting-overview: „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written — сега в `bugs/for-verification/1.0.86--402-reporting-overview--this-month-before-and-after-our-stay-300-and-3-nig--3d4974af.md`
- **QA-718** — 404-reporting-look: administrator: each page opens, is presentable, the periods switch; nothing is written — сега в `bugs/for-verification/1.0.86--404-reporting-look--administrator-each-page-opens-is-presentable-the-p--5453e209.md`
- **QA-609** — 006-platform-admin-users: the grid keeps every action inside its actions column — сега в `bugs/for-verification/1.0.48--006-platform-admin-users--the-grid-keeps-every-action-inside-its-actions-col--47d2011d.md`
- **QA-641** — 206-pricing-lodging-taxes: a rule goes through its form: refused empty, created, read back, edited, removed — сега в `bugs/for-verification/1.0.51--206-pricing-lodging-taxes--a-rule-goes-through-its-form-refused-empty-created--54d35b41.md`
- **QA-642** — 100-settings-users: the grid keeps every action inside its actions column — сега в `bugs/for-verification/1.0.52--100-settings-users--the-grid-keeps-every-action-inside-its-actions-col--8a411309.md`
- **QA-645** — 103-channels-by-role: the connect wizard opens for the administrator, offers the sites and creates nothing (Next never pressed) — сега в `bugs/for-verification/1.0.52--103-channels-by-role--the-connect-wizard-opens-for-the-administrator-off--42f01cc4.md`
- **QA-651** — 202-settings-fee-items: settingsTaxes: 'QA Tax City' goes through the fee item form — сега в `bugs/for-verification/1.0.52--202-settings-fee-items--settingstaxes-qa-tax-city-goes-through-the-fee-ite--c8d8f7bd.md`
- **QA-579** — 002-qa-account: the QA account exists — created through the Accounts form when missing — сега в `bugs/for-verification/1.0.47--002-qa-account--the-qa-account-exists-created-through-the-accounts--2ec0a6e1.md`
- **QA-574** — 338-tasks-issues-expenses: the refusal to delete a resolved issue advises „dismiss the issue instead“, which a resolved issue cannot do — сега в `bugs/for-verification/1.0.47--338-tasks-issues-expenses--the-refusal-to-delete-a-resolved-issue-advises-dis--4235ea63.md`
- **QA-573** — 002-qa-account: after the wipe no nightly fact belongs to a listing that is gone — сега в `bugs/for-verification/1.0.47--002-qa-account--after-the-wipe-no-nightly-fact-belongs-to-a-listin--f96f3682.md`
- **QA-575** — 332-tasks-journey: the task's record page looks like every record page: the title above the tabs, a white page — сега в `bugs/for-verification/1.0.47--332-tasks-journey--the-task-s-record-page-looks-like-every-record-pag--21a45e20.md`
- **QA-605** — 404-reporting-look: administrator: each page opens, is presentable, the periods switch; nothing is written — сега в `bugs/for-verification/1.0.48--404-reporting-look--administrator-each-page-opens-is-presentable-the-p--611f2c22.md`
- **QA-656** — 404-reporting-look: rights: who reaches the pages by their address — сега в `bugs/for-verification/1.0.52--404-reporting-look--rights-who-reaches-the-pages-by-their-address--dd91acb4.md`

Спековете на тези бъгове се пускат първи; бъг в `for-verification` се проверява с приоритет, бъг в друго състояние — казва се на човека.

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
