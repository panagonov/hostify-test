# Казуси от пуска 2026-12-23 15:43 — версия 1.0.108

- Версия на приложението: **1.0.108** (същата като пуска 2026-12-23 11:36; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-12-23_15-43-47 (`reports/runs/2026-12-23_15-43-47/summary.md`)
- Спекове в пуска: 001-super-admin-login, 003-admin-login, 005-platform-pages, 010-account-pages, 011-account-pages-dark, 100-settings-users, 102-role-access, 103-channels-by-role, 105-platform-account-users, 110-settings-listing-tags, 111-user-telemetry, 113-settings-roles-clone, 116-calendar-toolbar, 210-listing-buildings, 211-listing-wizard, 212-listing-units, 216-listing-guest-guide, 221-listing-nightly-price, 227-pricing-dependencies, 228-listing-content, 230-guests, 231-listings-bulk-edit, 232-listing-places, 233-listing-formulas, 234-listing-activity-log, 235-listing-links-tab, 238-listings-bulk-edit-more, 251-calendar-views-filters, 253-operations-calendar-event, 332-tasks-journey, 402-reporting-overview, 511-settings-demo-data-phones, 521-reviews-dashboard, 600-documents-menu-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене | 2 | 0 | `102-role-access.md` |
| 227-pricing-dependencies | Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата | 1 | 0 | `227-pricing-dependencies.md` |
| 253-operations-calendar-event | Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли) | 1 | 0 | `253-operations-calendar-event.md` |
| 332-tasks-journey | Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата | 1 | 0 | `332-tasks-journey.md` |
| 402-reporting-overview | Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата | 1 | 0 | `402-reporting-overview.md` |
| 521-reviews-dashboard | Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат | 1 | 0 | `521-reviews-dashboard.md` |
| 600-documents-menu-look | Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит) | 5 | 0 | `600-documents-menu-look.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-23T13:43:48.222Z, сравнение 2026-12-23T17:45:28.653Z).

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

- Краен час: 01:00 (--until 01:00; нов спек не започва след 00:30)
- Последен завършен спек: 600-documents-menu-look (34 завършени)
- Прекъснат в крайния час: няма
- Непуснати (0): няма
- Край: 23.12.2026 г., 19:45:28 ч.
