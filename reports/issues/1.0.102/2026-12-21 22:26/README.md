# Казуси от пуска 2026-12-21 22:26 — версия 1.0.102

- Версия на приложението: **1.0.102** (първи пуск за тази версия)
- Пуск: 2026-12-21_22-26-44 (`reports/runs/2026-12-21_22-26-44/summary.md`)
- Спекове в пуска: 253-operations-calendar-event, 320-finance-invoices, 333-tasks-links, 335-automated-tasks, 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 253-operations-calendar-event | Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли) | 1 | 1 | `253-operations-calendar-event.md` |
| 320-finance-invoices | Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане | 1 | 1 | `320-finance-invoices.md` |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Настройките на акаунта

- Account, Reporting и Formulas са както в началото на пуска (копие 2026-12-21T20:26:45.876Z, сравнение 2026-12-21T20:36:31.579Z).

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
- Последен завършен спек: 335-automated-tasks (4 завършени)
- Прекъснат в крайния час: няма
- Непуснати (9): 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health
- Край: 21.12.2026 г., 22:36:31 ч.

## ✋ СТОП — спирачка

Спирачката спря пуска след 335-automated-tasks (подробно — в конзолата на пуска, редовете „[спирачки]“). Непуснати: 400-reporting-nightly-facts, 402-reporting-overview, 404-reporting-look, 503-settings-custom-fields, 504-settings-companies, 506-settings-reservation-sources, 510-settings-look, 511-settings-demo-data-phones, 512-settings-demo-data-health.
