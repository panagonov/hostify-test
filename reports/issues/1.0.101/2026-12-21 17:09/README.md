# Казуси от пуска 2026-12-21 17:09 — версия 1.0.101

- Версия на приложението: **1.0.101** (първи пуск за тази версия)
- Пуск: 2026-12-21_17-09-17 (`reports/runs/2026-12-21_17-09-17/summary.md`)
- Спекове в пуска: 001-super-admin-login, 002-qa-account, 003-admin-login, 005-platform-pages, 010-account-pages, 011-account-pages-dark, 100-settings-users, 102-role-access, 103-channels-by-role, 105-platform-account-users, 110-settings-listing-tags, 111-user-telemetry, 113-settings-roles-clone, 116-calendar-toolbar, 210-listing-buildings, 211-listing-wizard, 212-listing-units, 221-listing-nightly-price, 228-listing-content, 230-guests, 231-listings-bulk-edit, 232-listing-places, 251-calendar-views-filters, 253-operations-calendar-event, 320-finance-invoices, 333-tasks-links, 335-automated-tasks, 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health, 520-reviews-internal, 521-reviews-dashboard, 600-documents-menu-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 010-account-pages | проверка на навбар менютата на акаунта (всяка страница се отваря и се оглежда) | 2 | 2 | `010-account-pages.md` |
| 103-channels-by-role | каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма | 1 | 1 | `103-channels-by-role.md` |
| 111-user-telemetry | Telemetry на човек — какво е направил (таговете на 110) стига до сървъра, проверено през API | 1 | 1 | `111-user-telemetry.md` |
| 116-calendar-toolbar | Calendar — лентата с бутоните на един ред, групите като един контрол, Legend, тъмната тема (само гледане) | 1 | 1 | `116-calendar-toolbar.md` |
| 211-listing-wizard | Listings › нова обява през помощника — шестте стъпки, отказ на празни стъпки, Back пази данните, Finish без активиране; права по роли (manager създава, другите нямат бутон и помощник) | 1 | 1 | `211-listing-wizard.md` |
| 221-listing-nightly-price | Цената на нощувката — табът Rates на обявата: 100 € → 120 €, записът се чете през API, офертата за 3 нощувки 300 € → 360 € | 1 | 1 | `221-listing-nightly-price.md` |
| 228-listing-content | Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли | 1 | 1 | `228-listing-content.md` |
| 251-calendar-views-filters | Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил; изгледът Active / Inactive listings и филтърът City оставят само нашите; View панелът — Minimum stay, Show currency sign, Round prices, цвят по канал, Show the legend: всеки включен показва своето в календара на наша обява и се връща | 1 | 1 | `251-calendar-views-filters.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-21T15:09:19.261Z, сравнение 2026-12-21T17:33:23.734Z).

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

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30)
- Последен завършен спек: 251-calendar-views-filters (23 завършени)
- Прекъснат в крайния час: няма
- Непуснати (16): 253-operations-calendar-event, 320-finance-invoices, 333-tasks-links, 335-automated-tasks, 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health, 520-reviews-internal, 521-reviews-dashboard, 600-documents-menu-look
- Край: 21.12.2026 г., 19:33:23 ч.

## ✋ СТОП — спирачка

Спирачката спря пуска след 251-calendar-views-filters (подробно — в конзолата на пуска, редовете „[спирачки]“). Непуснати: 253-operations-calendar-event, 320-finance-invoices, 333-tasks-links, 335-automated-tasks, 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health, 520-reviews-internal, 521-reviews-dashboard, 600-documents-menu-look.
