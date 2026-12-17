# Казуси от пуска 2026-12-17 00:08 — версия 1.0.87

- Версия на приложението: **1.0.87** (същата като пуска 2026-12-16 20:51; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-12-17_00-08-18 (`reports/runs/2026-12-17_00-08-18/summary.md`)
- Спекове в пуска: 113-settings-roles-clone, 320-finance-invoices, 112-telemetry-own-only, 010-account-pages, 110-settings-listing-tags, 111-user-telemetry, 333-tasks-links, 503-settings-custom-fields, 506-settings-reservation-sources, 402-reporting-overview, 102-role-access, 600-documents-menu-look, 504-settings-companies, 004-login-access-check, 005-platform-pages, 007-platform-support-pages, 101-navbar-support-assistant, 104-apps-by-role, 105-platform-account-users, 116-calendar-toolbar, 117-record-tabs-narrow, 118-ai-pages, 119-password-rules-unreadable, 200-settings-vat-rates, 201-settings-vat-settings, 203-settings-fee-item-settings, 204-settings-payment-schedules, 210-listing-buildings, 211-listing-wizard, 215-guidebook-templates, 216-listing-guest-guide, 217-listing-rental-agreements, 220-pricing-fee-templates, 221-listing-nightly-price, 222-pricing-amounts-by-rules, 224-pricing-taxes, 225-pricing-extras, 226-pricing-costs, 230-guests, 240-reservation-new, 241-reservation-details, 243-reservation-import, 250-calendar, 300-inbox-tags, 301-inbox-message-templates, 305-inbox-conversation, 311-owners-chart-of-accounts, 313-owners-contract-templates, 321-finance-expenses, 322-finance-transactions-payments, 323-reservation-record-payment, 324-submissions-look, 335-automated-tasks, 340-owners-settings-vendors, 400-reporting-nightly-facts, 401-reporting-listing-performance, 403-reporting-housekeeping, 406-reporting-registrations, 407-reports, 408-report-definitions, 409-kpi-definitions, 500-settings-account, 501-settings-reporting, 502-settings-dashboards, 505-settings-contacts, 507-settings-transaction-tags, 508-settings-listing-groups, 509-settings-formulas, 510-settings-look, 602-documents-categories, 603-documents-contract-statuses, 606-documents-expected, 700-settings-brands, 702-settings-numbering-rules, 706-settings-exchange-rates, 801-inbox-reply-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 113-settings-roles-clone | Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие | 1 | 0 | `113-settings-roles-clone.md` |
| 320-finance-invoices | Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане | 1 | 0 | `320-finance-invoices.md` |
| 010-account-pages | проверка на навбар менютата на акаунта (всяка страница се отваря и се оглежда) | 12 | 0 | `010-account-pages.md` |

## ⚠ Пуск с толериран QA-577, QA-580, QA-576

Известните симптоми на тези бъгове се броят, не карат проверката да пада. Бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове (правилото „б“); самите толерирани бъгове не се потвърждават в този пуск.

| Спек | Проверка | Толерирани |
|---|---|---|

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-16T22:08:20.209Z, сравнение 2026-12-16T22:46:04.986Z).

## Проверка на ръка — сутрешният списък (9)

Чакат проверка, но нито един спек не ги проверява: записани на ръка (без своя проверка) или без спек. Проверяват се на ръка; остават в `bugs/for-verification/`.

- QA-537 · map-step1 — Guests: the guest form still has the switch 'Shared with the master account' on 1.0.29 (master / sub-customer accounts are removed)
- QA-534 · map-step1 — Roles: the role form has no required Name — Save on an empty form sends the request
- QA-535 · map-step1 — Roles: the role form still has the field 'Portal' on 1.0.29 (the Owner Portal is retired)
- QA-536 · map-step1 — Roles: the role form still has the right 'Sub customers' on 1.0.29 (master / sub-customer accounts are removed)
- QA-538 · api-probe — the server accepts EMPTY records the forms refuse: guest, cancellation policy, building, FAQ, guidebook template, unit, link, fee item
- QA-565 · 103-channels-by-role — Overview sends POST /partnerEnabled at once, without a confirmation — **чака програмиста**
- QA-573 · 002-qa-account — after the wipe no nightly fact belongs to a listing that is gone
- QA-574 · 338-tasks-issues-expenses — the refusal to delete a resolved issue advises „dismiss the issue instead“, which a resolved issue cannot do
- QA-578 · 407-reports — a draft report run can be edited and removed by a person

## Докъде стигна

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30) · нощен дял A
- Последен завършен спек: 010-account-pages (4 завършени)
- Прекъснат в крайния час: няма
- Непуснати (72): 110-settings-listing-tags, 111-user-telemetry, 333-tasks-links, 503-settings-custom-fields, 506-settings-reservation-sources, 402-reporting-overview, 102-role-access, 600-documents-menu-look, 504-settings-companies, 004-login-access-check, 005-platform-pages, 007-platform-support-pages, 101-navbar-support-assistant, 104-apps-by-role, 105-platform-account-users, 116-calendar-toolbar, 117-record-tabs-narrow, 118-ai-pages, 119-password-rules-unreadable, 200-settings-vat-rates, 201-settings-vat-settings, 203-settings-fee-item-settings, 204-settings-payment-schedules, 210-listing-buildings, 211-listing-wizard, 215-guidebook-templates, 216-listing-guest-guide, 217-listing-rental-agreements, 220-pricing-fee-templates, 221-listing-nightly-price, 222-pricing-amounts-by-rules, 224-pricing-taxes, 225-pricing-extras, 226-pricing-costs, 230-guests, 240-reservation-new, 241-reservation-details, 243-reservation-import, 250-calendar, 300-inbox-tags, 301-inbox-message-templates, 305-inbox-conversation, 311-owners-chart-of-accounts, 313-owners-contract-templates, 321-finance-expenses, 322-finance-transactions-payments, 323-reservation-record-payment, 324-submissions-look, 335-automated-tasks, 340-owners-settings-vendors, 400-reporting-nightly-facts, 401-reporting-listing-performance, 403-reporting-housekeeping, 406-reporting-registrations, 407-reports, 408-report-definitions, 409-kpi-definitions, 500-settings-account, 501-settings-reporting, 502-settings-dashboards, 505-settings-contacts, 507-settings-transaction-tags, 508-settings-listing-groups, 509-settings-formulas, 510-settings-look, 602-documents-categories, 603-documents-contract-statuses, 606-documents-expected, 700-settings-brands, 702-settings-numbering-rules, 706-settings-exchange-rates, 801-inbox-reply-look
- Край: 17.12.2026 г., 00:46:05 ч.
