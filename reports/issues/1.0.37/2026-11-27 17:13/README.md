# Казуси от пуска 2026-11-27 17:13 — версия 1.0.37

- Версия на приложението: **1.0.37** (първи пуск за тази версия)
- Пуск: 2026-11-27_17-13-58 (`reports/runs/2026-11-27_17-13-58/summary.md`)
- Спекове в пуска: 001-super-admin-login, 002-qa-account, 003-admin-login, 004-login-access-check, 005-platform-pages, 006-platform-admin-users, 007-platform-support-pages, 010-account-pages, 100-settings-users, 101-navbar-support-assistant, 102-role-access, 103-channels-by-role, 104-apps-by-role, 105-platform-account-users, 110-settings-listing-tags, 111-user-telemetry, 112-telemetry-own-only, 113-settings-roles-clone, 116-calendar-toolbar, 117-record-tabs-narrow, 118-ai-pages, 119-password-rules-unreadable, 200-settings-vat-rates, 201-settings-vat-settings, 202-settings-fee-items, 203-settings-fee-item-settings, 204-settings-payment-schedules, 205-listing-cancellation-policies, 206-pricing-lodging-taxes, 210-listing-buildings, 211-listing-wizard, 214-listing-faqs, 215-guidebook-templates, 220-pricing-fee-templates, 221-listing-nightly-price, 222-pricing-amounts-by-rules, 230-guests, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 300-inbox-tags, 301-inbox-message-templates, 302-inbox-email-templates, 303-settings-saved-replies, 305-inbox-conversation, 309-inbox-ai-pages, 310-finance-expense-categories, 311-owners-chart-of-accounts, 313-owners-contract-templates, 322-finance-transactions-payments, 323-reservation-record-payment, 011-account-pages-dark

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 007-platform-support-pages | поддръжката в платформената конзола — Support people, Queue и Proposals се отварят и се оглеждат | 2 | 2 | `007-platform-support-pages.md` |
| 010-account-pages | проверка на навбар менютата на акаунта (всяка страница се отваря и се оглежда) | 12 | 12 | `010-account-pages.md` |
| 100-settings-users | Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола | 1 | 1 | `100-settings-users.md` |
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите | 3 | 3 | `102-role-access.md` |
| 103-channels-by-role | каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма | 2 | 2 | `103-channels-by-role.md` |
| 104-apps-by-role | Apps и плъгините по роли — App Center и страниците на Apps се отварят без отказ за ролите, които ги имат (само гледане) | 1 | 1 | `104-apps-by-role.md` |
| 105-platform-account-users | Platform Admin › Accounts › QA Automation — табът Users показва точно хората на акаунта | 1 | 1 | `105-platform-account-users.md` |
| 111-user-telemetry | Telemetry на човек — какво е направил (таговете на 110), часът на устройството му, тъмната тема | 1 | 1 | `111-user-telemetry.md` |
| 118-ai-pages | страниците извън inventory — AI страниците и Settings › Dashboards се отварят, гледат се, формите се затварят с Cancel | 3 | 3 | `118-ai-pages.md` |
| 119-password-rules-unreadable | смяната на паролата се отказва, докато правилата не се четат — booking agent; паролата никога не се сменя | 1 | 1 | `119-password-rules-unreadable.md` |
| 243-reservation-import | Reservations › внос от наш файл (генериран, бъдещи дати): 2 добри реда и 1 грешен — Validate, внос, резервациите със сумите им, Undo; Run automations и Update existing изключени | 1 | 1 | `243-reservation-import.md` |
| 313-owners-contract-templates | Owners › Contract templates — шаблон на договор през формата (20 % комисиона): отказ на празна, запис, четене през API, редакция на 25 %, изтриване | 1 | 1 | `313-owners-contract-templates.md` |

## ⚠ Пуск с толериран QA-539, QA-507

Известните симптоми на тези бъгове се броят, не карат проверката да пада; никой бъг не е потвърден в този пуск.

| Спек | Проверка | Толерирани |
|---|---|---|
| 010-account-pages | unifiedInbox opens (/app/inbox/unifiedInbox) | 1 |
| 010-account-pages | inboxAiRuns opens (/app/inbox/inboxAiRuns) | 1 |
| 010-account-pages | conversationScores opens (/app/inbox/conversationScores) | 1 |
| 010-account-pages | messageTemplates opens (/app/inbox/messageTemplates) | 1 |
| 010-account-pages | emailTemplates opens (/app/inbox/emailTemplates) | 1 |
| 010-account-pages | emailLogs opens (/app/inbox/emailLogs) | 1 |
| 010-account-pages | inboxTags opens (/app/inbox/inboxTags) | 1 |
| 101-navbar-support-assistant | a booking agent: no home icon on the menu; the logo opens the Dashboard (1.0.25) | 1 |
| 102-role-access | manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |
| 102-role-access | revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |
| 102-role-access | bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |
| 112-telemetry-own-only | bookingAgent: the administrator's Telemetry is refused, by its address and through the API | 1 |
| 118-ai-pages | admin: every page opens, is presentable, its form closes with Cancel, nothing is written | 1 |
| 118-ai-pages | manager: the pages of its live menu open without a refusal | 1 |
| 118-ai-pages | revenueManager: the pages of its live menu open without a refusal | 1 |
| 118-ai-pages | bookingAgent: the pages of its live menu open without a refusal | 1 |
| 230-guests | an e-mail without a domain is refused by the form | 1 |
| 300-inbox-tags | a tag goes through its form: refused empty, created, read back, edited, removed | 1 |
| 301-inbox-message-templates | a template goes through its form inactive and not global: refused empty, created, read back, edited, removed | 1 |
| 302-inbox-email-templates | an e-mail template goes through its form, inactive: refused empty, created, read back, edited, removed | 1 |
| 305-inbox-conversation | made through the form, an internal note, the log, tags, star, assignee, snooze, close | 1 |
| 011-account-pages-dark | unifiedInbox in the dark theme (/app/inbox/unifiedInbox) | 1 |
| 011-account-pages-dark | inboxAiRuns in the dark theme (/app/inbox/inboxAiRuns) | 1 |
| 011-account-pages-dark | messageTemplates in the dark theme (/app/inbox/messageTemplates) | 1 |
| 011-account-pages-dark | emailTemplates in the dark theme (/app/inbox/emailTemplates) | 1 |
| 011-account-pages-dark | emailLogs in the dark theme (/app/inbox/emailLogs) | 1 |
| 011-account-pages-dark | inboxTags in the dark theme (/app/inbox/inboxTags) | 1 |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Проверки на бъгове, които минаха с толерирани записи на други бъгове

Подписът на бъга го няма, а всички толерирани записи в проверката са на други бъгове (QA-227 — само логата на каналите; QA-450 — точният текст и придружаващите го до 5 s); броят се като пуск.

- QA-482 — 118-ai-pages „admin: every page opens, is presentable, its form closes with Cancel, nothing is written“ — мина с толерирани QA-507 ×1

## Докъде стигна

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30) · нощен дял A
- Последен завършен спек: 011-account-pages-dark (54 завършени)
- Прекъснат в крайния час: няма
- Непуснати (0): няма
- Край: 27.11.2026 г., 20:15:04 ч.
