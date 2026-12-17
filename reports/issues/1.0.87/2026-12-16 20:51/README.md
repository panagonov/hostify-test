# Казуси от пуска 2026-12-16 20:51 — версия 1.0.87

- Версия на приложението: **1.0.87** (същата като пуска 2026-12-16 17:20; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-12-16_20-51-12 (`reports/runs/2026-12-16_20-51-12/summary.md`)
- Спекове в пуска: 001-super-admin-login, 003-admin-login, 006-platform-admin-users, 010-account-pages, 100-settings-users, 102-role-access, 103-channels-by-role, 110-settings-listing-tags, 111-user-telemetry, 112-telemetry-own-only, 113-settings-roles-clone, 202-settings-fee-items, 205-listing-cancellation-policies, 206-pricing-lodging-taxes, 212-listing-units, 213-listing-links, 214-listing-faqs, 218-listings-grid, 219-listing-status-duplicate, 223-pricing-base-price, 227-pricing-dependencies, 228-listing-content, 229-listing-fees-min-stay, 231-listings-bulk-edit, 242-reservation-alterations, 251-calendar-views-filters, 252-calendar-min-stay-rights, 253-operations-calendar-event, 302-inbox-email-templates, 303-settings-saved-replies, 309-inbox-ai-pages, 310-finance-expense-categories, 320-finance-invoices, 332-tasks-journey, 333-tasks-links, 402-reporting-overview, 404-reporting-look, 405-reporting-market-comparison, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 520-reviews-internal, 600-documents-menu-look, 601-documents-custom-fields, 701-settings-offices, 704-settings-journals, 705-settings-recycle-bin, 800-calendar-service-look

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 010-account-pages | проверка на навбар менютата на акаунта (всяка страница се отваря и се оглежда) | 12 | 0 | `010-account-pages.md` |
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене | 1 | 1 | `102-role-access.md` |
| 110-settings-listing-tags | Settings › Listing tags: форма, записи през формата, сортиране и филтър по колони, табове, броене | 1 | 1 | `110-settings-listing-tags.md` |
| 111-user-telemetry | Telemetry на човек — какво е направил (таговете на 110) стига до сървъра, проверено през API | 1 | 1 | `111-user-telemetry.md` |
| 113-settings-roles-clone | Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие | 1 | 0 | `113-settings-roles-clone.md` |
| 218-listings-grid | Listings › списъкът — три наши обяви (активна, неактивна, архивирана): всеки изглед показва точно своите, колоните се подреждат и филтрират, Export XLSX съдържа нашите, отметка — менюто без „Select all“; правата | 1 | 1 | `218-listings-grid.md` |
| 227-pricing-dependencies | Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата | 1 | 0 | `227-pricing-dependencies.md` |
| 228-listing-content | Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли | 1 | 0 | `228-listing-content.md` |
| 231-listings-bulk-edit | Listings › групова редакция — само две наши обяви, отметнати една по една (никога „Select all“): „Edit 2 records“ › Pricing › Prices markup % 10 → и двете през API имат 10 %, офертата се вдига; върнато както е било и проверено през API | 1 | 0 | `231-listings-bulk-edit.md` |
| 251-calendar-views-filters | Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил | 1 | 1 | `251-calendar-views-filters.md` |
| 320-finance-invoices | Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане | 1 | 0 | `320-finance-invoices.md` |
| 332-tasks-journey | Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата | 1 | 0 | `332-tasks-journey.md` |
| 333-tasks-links | Tasks — задача на наша обява и резервация (API): вижда се в таба Tasks на резервацията, на Housekeeping (утре), в Operations calendar (утре), в Calendar, в Task dashboard и в My tasks на отговорника (QA Housekeeper); booking agent няма My tasks | 1 | 0 | `333-tasks-links.md` |
| 402-reporting-overview | Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата | 1 | 0 | `402-reporting-overview.md` |
| 503-settings-custom-fields | Settings › Custom fields — поле „QA Guest note …“ за гостите (никога задължително): отказ на празна, запис, API, в Data shape и в изгледа Guests, стойност на наш гост (форма, API, колона), редакция, изтриване — полето изчезва от формата на госта | 1 | 0 | `503-settings-custom-fields.md` |
| 504-settings-companies | Settings › Companies — фирма „QA …“ от вид Client през формата: 6 отказа на празна, грешен имейл, запис, четене през API, изглед Clients, редакция (данъчен номер, град), изтриване; превключвателите и е-фактурата остават изключени; правата | 1 | 0 | `504-settings-companies.md` |
| 506-settings-reservation-sources | Settings › Reservation sources — източник „QA …“ (Direct / Other, никакъв канал): отказ на празна и на комисионна извън 0–100, запис, четене през API, в списъка Source на нова резервация, редакция, изтриване; системните — само по състояние | 1 | 0 | `506-settings-reservation-sources.md` |
| 600-documents-menu-look | Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит) | 1 | 1 | `600-documents-menu-look.md` |
| 800-calendar-service-look | Calendar Service — само гледане: 15-те страници през менюто при администратора и ролите, колоните и изгледите, броят в таблицата сверен с API; Create, iCal и Distribution permission никога | 2 | 0 | `800-calendar-service-look.md` |

## ⚠ Пуск с толериран QA-577, QA-580, QA-576

Известните симптоми на тези бъгове се броят, не карат проверката да пада. Бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове (правилото „б“); самите толерирани бъгове не се потвърждават в този пуск.

| Спек | Проверка | Толерирани |
|---|---|---|
| 006-platform-admin-users | the Create user form opens, every tab is presentable, an empty Save is refused | 2 |
| 103-channels-by-role | manager: every page of Channels opens; the sites can be connected; Fetch opportunities is looked at | 2 |
| 242-reservation-alterations | the alteration form does not offer a DIRECT reservation | 2 |
| 506-settings-reservation-sources | a QA source goes through its form and is offered to a new reservation; the system sources by their state | 2 |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Проверки на бъгове, които минаха с толерирани записи на други бъгове

Подписът на бъга го няма, а всички толерирани записи в проверката са на други бъгове (QA-227 — само логата на каналите; QA-450 — точният текст и придружаващите го до 5 s); броят се като пуск.

- QA-543 — 242-reservation-alterations „the alteration form does not offer a DIRECT reservation“ — мина с толерирани QA-577 ×2

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-16T18:51:14.309Z, сравнение 2026-12-16T22:08:17.392Z).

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
- Последен завършен спек: 800-calendar-service-look (48 завършени)
- Прекъснат в крайния час: няма
- Непуснати (0): няма
- Край: 17.12.2026 г., 00:08:17 ч.
