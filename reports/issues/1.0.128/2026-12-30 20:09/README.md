# Казуси от пуска 2026-12-30 20:09 — версия 1.0.128

> **⚠ ВЕРСИЯТА СЕ СМЕНИ ПО ВРЕМЕ НА ПУСКА: в началото 1.0.128, в края 1.0.131 (издадена 30.12.26 г., 22:13 според GET /version/changelog). Пускът е СМЕСЕН — спековете преди смяната са минали на 1.0.128, след нея на 1.0.131; казусите са записани под 1.0.128.**

- Версия на приложението: **1.0.128** (същата като пуска 2026-12-30 16:08; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-12-30_20-09-10 (`reports/runs/2026-12-30_20-09-10/summary.md`)
- Спекове в пуска: 001-super-admin-login, 003-admin-login, 005-platform-pages, 010-account-pages, 011-account-pages-dark, 100-settings-users, 102-role-access, 103-channels-by-role, 105-platform-account-users, 110-settings-listing-tags, 116-calendar-toolbar, 210-listing-buildings, 211-listing-wizard, 212-listing-units, 221-listing-nightly-price, 228-listing-content, 230-guests, 231-listings-bulk-edit, 232-listing-places, 233-listing-formulas, 234-listing-activity-log, 235-listing-links-tab, 238-listings-bulk-edit-more, 251-calendar-views-filters, 253-operations-calendar-event, 320-finance-invoices, 332-tasks-journey, 402-reporting-overview, 502-settings-dashboards, 511-settings-demo-data-phones, 521-reviews-dashboard, 600-documents-menu-look, 800-calendar-service-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене | 2 | 0 | `102-role-access.md` |
| 232-listing-places | Listings › Listing places — място към наша обява: празна форма отказана, запис, проверка през API, редакция, изтриване; права (manager и revenue manager нямат страницата) | 1 | 1 | `232-listing-places.md` |
| 235-listing-links-tab | Обявата — таб Parent / Child & Links: връзка, създадена от самия таб на НАША обява-родител — празна отказана (3 задължителни, родителят е попълнен от обявата), запис, четене през API, вижда се в таба на родителя и в „Links pointing at this listing“ на детето, редакция и изтриване от таба | 1 | 1 | `235-listing-links-tab.md` |
| 238-listings-bulk-edit-more | Listings › групова редакция, още полета — само две наши обяви, отметнати една по една (никога „Select all“): Pets allowed (ключ), Instant booking (избор), Bedrooms (число) наведнъж → и двете през API с новите стойности, нищо друго не се мени; върнати през същата форма и проверени през API | 1 | 1 | `238-listings-bulk-edit-more.md` |
| 332-tasks-journey | Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата | 2 | 1 | `332-tasks-journey.md` |
| 521-reviews-dashboard | Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат | 1 | 0 | `521-reviews-dashboard.md` |
| 600-documents-menu-look | Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит) | 5 | 0 | `600-documents-menu-look.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Версия на всеки спек (пускът мина през 1.0.128 → 1.0.129 → 1.0.130 → 1.0.131; спек, по време на който версията се е сменила (⚠), не потвърждава нищо)

| Спек | Преди | След |
|---|---|---|
| 001-super-admin-login | 1.0.128 | 1.0.128 |
| 003-admin-login | 1.0.128 | 1.0.128 |
| 005-platform-pages | 1.0.128 | 1.0.128 |
| 010-account-pages | 1.0.128 | 1.0.129 ⚠ |
| 011-account-pages-dark | 1.0.129 | 1.0.129 |
| 100-settings-users | 1.0.129 | 1.0.129 |
| 102-role-access | 1.0.129 | 1.0.130 ⚠ |
| 103-channels-by-role | 1.0.130 | 1.0.130 |
| 105-platform-account-users | 1.0.130 | 1.0.130 |
| 110-settings-listing-tags | 1.0.130 | 1.0.130 |
| 116-calendar-toolbar | 1.0.130 | 1.0.130 |
| 210-listing-buildings | 1.0.130 | 1.0.130 |
| 211-listing-wizard | 1.0.130 | 1.0.130 |
| 212-listing-units | 1.0.130 | 1.0.130 |
| 221-listing-nightly-price | 1.0.130 | 1.0.130 |
| 228-listing-content | 1.0.130 | 1.0.130 |
| 230-guests | 1.0.130 | 1.0.130 |
| 231-listings-bulk-edit | 1.0.130 | 1.0.130 |
| 232-listing-places | 1.0.130 | 1.0.130 |
| 233-listing-formulas | 1.0.130 | 1.0.130 |
| 234-listing-activity-log | 1.0.130 | 1.0.130 |
| 235-listing-links-tab | 1.0.130 | 1.0.130 |
| 238-listings-bulk-edit-more | 1.0.130 | 1.0.131 ⚠ |
| 251-calendar-views-filters | 1.0.131 | 1.0.131 |
| 253-operations-calendar-event | 1.0.131 | 1.0.131 |
| 320-finance-invoices | 1.0.131 | 1.0.131 |
| 332-tasks-journey | 1.0.131 | 1.0.131 |
| 402-reporting-overview | 1.0.131 | 1.0.131 |
| 502-settings-dashboards | 1.0.131 | 1.0.131 |
| 511-settings-demo-data-phones | 1.0.131 | 1.0.131 |
| 521-reviews-dashboard | 1.0.131 | 1.0.131 |
| 600-documents-menu-look | 1.0.131 | 1.0.131 |
| 800-calendar-service-look | 1.0.131 | 1.0.131 |

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-30T18:09:12.311Z, сравнение 2026-12-30T22:13:56.964Z).

## Проверка на ръка — сутрешният списък (22)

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
- QA-751 · 003-admin-login — the account administrator signs in
- QA-747 · 110-settings-listing-tags — the page opens through the menu and the Create form behaves
- QA-753 · 211-listing-wizard — rights: the manager creates a listing through the wizard
- QA-749 · 214-listing-faqs — a FAQ goes through its form
- QA-752 · 221-listing-nightly-price — Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back
- QA-750 · 504-settings-companies — a Client company goes through its form; its switches stay off
- QA-748 · 506-settings-reservation-sources — a QA source goes through its form and is offered to a new reservation; the system sources by their state
- QA-754 · 002-qa-account — the QA account exists — created through the Accounts form when missing

## Докъде стигна

- Краен час: 04:30 (--until 04:30; нов спек не започва след 04:00)
- Последен завършен спек: 800-calendar-service-look (33 завършени)
- Прекъснат в крайния час: няма
- Непуснати (0): няма
- Край: 31.12.2026 г., 00:13:56 ч.
