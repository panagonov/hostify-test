# Казуси от пуска 2026-12-23 19:45 — версия 1.0.108

- Версия на приложението: **1.0.108** (същата като пуска 2026-12-23 15:43; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-12-23_19-45-30 (`reports/runs/2026-12-23_19-45-30/summary.md`)
- Спекове в пуска: 253-operations-calendar-event, 332-tasks-journey, 011-account-pages-dark, 402-reporting-overview, 102-role-access, 004-login-access-check, 006-platform-admin-users, 007-platform-support-pages, 101-navbar-support-assistant, 104-apps-by-role, 112-telemetry-own-only, 117-record-tabs-narrow, 118-ai-pages, 119-password-rules-unreadable, 200-settings-vat-rates, 201-settings-vat-settings, 202-settings-fee-items, 203-settings-fee-item-settings, 204-settings-payment-schedules, 205-listing-cancellation-policies, 206-pricing-lodging-taxes, 213-listing-links, 214-listing-faqs, 215-guidebook-templates, 217-listing-rental-agreements, 218-listings-grid, 219-listing-status-duplicate, 220-pricing-fee-templates, 222-pricing-amounts-by-rules, 223-pricing-base-price, 224-pricing-taxes, 225-pricing-extras, 226-pricing-costs, 229-listing-fees-min-stay, 236-listing-calendar-tab, 237-listing-performance-tab, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 252-calendar-min-stay-rights, 254-calendar-city-filter, 300-inbox-tags, 301-inbox-message-templates, 302-inbox-email-templates, 303-settings-saved-replies, 305-inbox-conversation, 309-inbox-ai-pages, 310-finance-expense-categories, 311-owners-chart-of-accounts, 313-owners-contract-templates, 321-finance-expenses, 322-finance-transactions-payments, 323-reservation-record-payment, 324-submissions-look, 333-tasks-links, 335-automated-tasks, 340-owners-settings-vendors, 400-reporting-nightly-facts, 401-reporting-listing-performance, 403-reporting-housekeeping, 404-reporting-look, 405-reporting-market-comparison, 406-reporting-registrations, 407-reports, 408-report-definitions, 409-kpi-definitions, 500-settings-account, 501-settings-reporting, 502-settings-dashboards, 503-settings-custom-fields, 504-settings-companies, 505-settings-contacts, 506-settings-reservation-sources, 507-settings-transaction-tags, 508-settings-listing-groups, 509-settings-formulas, 510-settings-look, 512-settings-demo-data-health, 520-reviews-internal, 601-documents-custom-fields, 602-documents-categories, 603-documents-contract-statuses, 606-documents-expected, 700-settings-brands, 701-settings-offices, 702-settings-numbering-rules, 704-settings-journals, 705-settings-recycle-bin, 706-settings-exchange-rates, 800-calendar-service-look, 801-inbox-reply-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 332-tasks-journey | Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата | 1 | 0 | `332-tasks-journey.md` |
| 402-reporting-overview | Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата | 1 | 0 | `402-reporting-overview.md` |
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене | 2 | 0 | `102-role-access.md` |
| 007-platform-support-pages | поддръжката в платформената конзола — Support people, Queue и Proposals се отварят и се оглеждат | 2 | 2 | `007-platform-support-pages.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-23T17:45:31.655Z, сравнение 2026-12-23T19:47:02.744Z).

## Проверка на ръка — сутрешният списък (21)

Чакат проверка, но нито един спек не ги проверява: записани на ръка (без своя проверка) или без спек. Проверяват се на ръка; остават в `bugs/for-verification/`.

- QA-537 · map-step1 — Guests: the guest form still has the switch 'Shared with the master account' on 1.0.29 (master / sub-customer accounts are removed)
- QA-534 · map-step1 — Roles: the role form has no required Name — Save on an empty form sends the request
- QA-535 · map-step1 — Roles: the role form still has the field 'Portal' on 1.0.29 (the Owner Portal is retired)
- QA-536 · map-step1 — Roles: the role form still has the right 'Sub customers' on 1.0.29 (master / sub-customer accounts are removed)
- QA-538 · api-probe — the server accepts EMPTY records the forms refuse: guest, cancellation policy, building, FAQ, guidebook template, unit, link, fee item
- QA-565 · 103-channels-by-role — Overview sends POST /partnerEnabled at once, without a confirmation — **чака програмиста**
- QA-573 · 002-qa-account — after the wipe no nightly fact belongs to a listing that is gone
- QA-579 · 100a-user-removal-trail — the administrator removes the person through the grid — the removal goes through — **чака отговора на програмиста за известията; проверката — 100a**
- QA-574 · 338-tasks-issues-expenses — the refusal to delete a resolved issue advises „dismiss the issue instead“, which a resolved issue cannot do
- QA-578 · 407-reports — a draft report run can be edited and removed by a person
- QA-727 · 218-listings-grid — every column sorts and filters (Default view)
- QA-726 · 228-listing-content — rights: housekeeper only reads Rooms
- QA-725 · 229-listing-fees-min-stay — the auto pricing rule form names its listing
- QA-724 · 253-operations-calendar-event — an all-day event is drawn in the Day view
- QA-747 · 110-settings-listing-tags — the page opens through the menu and the Create form behaves
- QA-753 · 211-listing-wizard — rights: the manager creates a listing through the wizard
- QA-749 · 214-listing-faqs — a FAQ goes through its form
- QA-752 · 221-listing-nightly-price — Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back
- QA-750 · 504-settings-companies — a Client company goes through its form; its switches stay off
- QA-748 · 506-settings-reservation-sources — a QA source goes through its form and is offered to a new reservation; the system sources by their state
- QA-754 · 002-qa-account — the QA account exists — created through the Accounts form when missing

## Докъде стигна

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30) · нощен дял B
- Последен завършен спек: 203-settings-fee-item-settings (18 завършени)
- Прекъснат в крайния час: няма
- Непуснати (75): 204-settings-payment-schedules, 205-listing-cancellation-policies, 206-pricing-lodging-taxes, 213-listing-links, 214-listing-faqs, 215-guidebook-templates, 217-listing-rental-agreements, 218-listings-grid, 219-listing-status-duplicate, 220-pricing-fee-templates, 222-pricing-amounts-by-rules, 223-pricing-base-price, 224-pricing-taxes, 225-pricing-extras, 226-pricing-costs, 229-listing-fees-min-stay, 236-listing-calendar-tab, 237-listing-performance-tab, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 252-calendar-min-stay-rights, 254-calendar-city-filter, 300-inbox-tags, 301-inbox-message-templates, 302-inbox-email-templates, 303-settings-saved-replies, 305-inbox-conversation, 309-inbox-ai-pages, 310-finance-expense-categories, 311-owners-chart-of-accounts, 313-owners-contract-templates, 321-finance-expenses, 322-finance-transactions-payments, 323-reservation-record-payment, 324-submissions-look, 333-tasks-links, 335-automated-tasks, 340-owners-settings-vendors, 400-reporting-nightly-facts, 401-reporting-listing-performance, 403-reporting-housekeeping, 404-reporting-look, 405-reporting-market-comparison, 406-reporting-registrations, 407-reports, 408-report-definitions, 409-kpi-definitions, 500-settings-account, 501-settings-reporting, 502-settings-dashboards, 503-settings-custom-fields, 504-settings-companies, 505-settings-contacts, 506-settings-reservation-sources, 507-settings-transaction-tags, 508-settings-listing-groups, 509-settings-formulas, 510-settings-look, 512-settings-demo-data-health, 520-reviews-internal, 601-documents-custom-fields, 602-documents-categories, 603-documents-contract-statuses, 606-documents-expected, 700-settings-brands, 701-settings-offices, 702-settings-numbering-rules, 704-settings-journals, 705-settings-recycle-bin, 706-settings-exchange-rates, 800-calendar-service-look, 801-inbox-reply-look
- Край: 23.12.2026 г., 21:47:02 ч.

## ✋ СТОП — спирачка

Спирачката спря пуска след 203-settings-fee-item-settings (подробно — в конзолата на пуска, редовете „[спирачки]“). Непуснати: 204-settings-payment-schedules, 205-listing-cancellation-policies, 206-pricing-lodging-taxes, 213-listing-links, 214-listing-faqs, 215-guidebook-templates, 217-listing-rental-agreements, 218-listings-grid, 219-listing-status-duplicate, 220-pricing-fee-templates, 222-pricing-amounts-by-rules, 223-pricing-base-price, 224-pricing-taxes, 225-pricing-extras, 226-pricing-costs, 229-listing-fees-min-stay, 236-listing-calendar-tab, 237-listing-performance-tab, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 252-calendar-min-stay-rights, 254-calendar-city-filter, 300-inbox-tags, 301-inbox-message-templates, 302-inbox-email-templates, 303-settings-saved-replies, 305-inbox-conversation, 309-inbox-ai-pages, 310-finance-expense-categories, 311-owners-chart-of-accounts, 313-owners-contract-templates, 321-finance-expenses, 322-finance-transactions-payments, 323-reservation-record-payment, 324-submissions-look, 333-tasks-links, 335-automated-tasks, 340-owners-settings-vendors, 400-reporting-nightly-facts, 401-reporting-listing-performance, 403-reporting-housekeeping, 404-reporting-look, 405-reporting-market-comparison, 406-reporting-registrations, 407-reports, 408-report-definitions, 409-kpi-definitions, 500-settings-account, 501-settings-reporting, 502-settings-dashboards, 503-settings-custom-fields, 504-settings-companies, 505-settings-contacts, 506-settings-reservation-sources, 507-settings-transaction-tags, 508-settings-listing-groups, 509-settings-formulas, 510-settings-look, 512-settings-demo-data-health, 520-reviews-internal, 601-documents-custom-fields, 602-documents-categories, 603-documents-contract-statuses, 606-documents-expected, 700-settings-brands, 701-settings-offices, 702-settings-numbering-rules, 704-settings-journals, 705-settings-recycle-bin, 706-settings-exchange-rates, 800-calendar-service-look, 801-inbox-reply-look.
