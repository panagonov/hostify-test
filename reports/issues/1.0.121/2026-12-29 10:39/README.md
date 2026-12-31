# Казуси от пуска 2026-12-29 10:39 — версия 1.0.121

- Версия на приложението: **1.0.121** (първи пуск за тази версия)
- Пуск: 2026-12-29_10-39-08 (`reports/runs/2026-12-29_10-39-08/summary.md`)
- Спекове в пуска: 001-super-admin-login, 002-qa-account, 003-admin-login, 005-platform-pages, 010-account-pages, 011-account-pages-dark, 100-settings-users, 102-role-access, 103-channels-by-role, 105-platform-account-users, 110-settings-listing-tags, 116-calendar-toolbar, 210-listing-buildings, 211-listing-wizard, 212-listing-units, 221-listing-nightly-price, 228-listing-content, 230-guests, 231-listings-bulk-edit, 232-listing-places, 233-listing-formulas, 234-listing-activity-log, 235-listing-links-tab, 238-listings-bulk-edit-more, 251-calendar-views-filters, 253-operations-calendar-event, 332-tasks-journey, 402-reporting-overview, 502-settings-dashboards, 511-settings-demo-data-phones, 521-reviews-dashboard, 600-documents-menu-look, 800-calendar-service-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 005-platform-pages | проверка на навбар менютата на платформената конзола (всяка страница се отваря и се оглежда) | 1 | 1 | `005-platform-pages.md` |
| 100-settings-users | Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола | 1 | 1 | `100-settings-users.md` |
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене | 7 | 7 | `102-role-access.md` |
| 110-settings-listing-tags | Settings › Listing tags: форма, записи през формата, редакция и изтриване, сортиране и филтър по колони, табове, права по роли, броене | 1 | 1 | `110-settings-listing-tags.md` |
| 116-calendar-toolbar | Calendar — лентата с бутоните на един ред, групите като един контрол, Legend, тъмната тема (само гледане) | 1 | 1 | `116-calendar-toolbar.md` |
| 332-tasks-journey | Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата | 1 | 1 | `332-tasks-journey.md` |
| 521-reviews-dashboard | Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат | 1 | 1 | `521-reviews-dashboard.md` |
| 600-documents-menu-look | Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит) | 5 | 5 | `600-documents-menu-look.md` |
| 800-calendar-service-look | Calendar Service — само гледане: 15-те страници през менюто при администратора и ролите, колоните и изгледите, броят в таблицата сверен с API; Create, iCal и Distribution permission никога | 1 | 1 | `800-calendar-service-look.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-29T08:39:09.669Z, сравнение 2026-12-29T14:03:03.380Z).

## Проверка на ръка — сутрешният списък (23)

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
- QA-655 · 402-reporting-overview — „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written — **чака проверка в началото на януари (числата не са сравнени в края на месеца); после — обратно към 402**
- QA-727 · 218-listings-grid — every column sorts and filters (Default view)
- QA-726 · 228-listing-content — rights: housekeeper only reads Rooms
- QA-725 · 229-listing-fees-min-stay — the auto pricing rule form names its listing
- QA-724 · 253-operations-calendar-event — an all-day event is drawn in the Day view
- QA-751 · 003-admin-login — the account administrator signs in
- QA-747 · 110-settings-listing-tags — the page opens through the menu and the Create form behaves
- QA-753 · 211-listing-wizard — rights: the manager creates a listing through the wizard
- QA-749 · 214-listing-faqs — a FAQ goes through its form
- QA-752 · 221-listing-nightly-price — Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back
- QA-750 · 504-settings-companies — a Client company goes through its form; its switches stay off
- QA-748 · 506-settings-reservation-sources — a QA source goes through its form and is offered to a new reservation; the system sources by their state
- QA-754 · 002-qa-account — the QA account exists — created through the Accounts form when missing

## Докъде стигна

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30)
- Последен завършен спек: 800-calendar-service-look (33 завършени)
- Прекъснат в крайния час: няма
- Непуснати (0): няма
- Край: 29.12.2026 г., 16:03:03 ч.
