# Казуси от пуска 2026-11-30 13:02 — версия 1.0.42

> **⚠ ВЕРСИЯТА СЕ СМЕНИ ПО ВРЕМЕ НА ПУСКА: в началото 1.0.42, в края 1.0.43 (издадена 30.11.26 г., 13:10 според GET /version/changelog). Пускът е СМЕСЕН — спековете преди смяната са минали на 1.0.42, след нея на 1.0.43; казусите са записани под 1.0.42.**

- Версия на приложението: **1.0.42** (същата като пуска 2026-11-30 11:45; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-11-30_13-02-08 (`reports/runs/2026-11-30_13-02-08/summary.md`)
- Спекове в пуска: 103-channels-by-role, 104-apps-by-role, 118-ai-pages, 119-password-rules-unreadable, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 320-finance-invoices, 321-finance-expenses, 323-reservation-record-payment

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 103-channels-by-role | каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма | 1 | 0 | `103-channels-by-role.md` |
| 118-ai-pages | страниците извън inventory — AI страниците и Settings › Dashboards се отварят, гледат се, формите се затварят с Cancel | 1 | 1 | `118-ai-pages.md` |
| 119-password-rules-unreadable | правилото за парола от 1.0.40 в „Change password“ — 7 знака и всяко липсващо изискване се отказват, 8 с всички се приемат; booking agent; паролата никога не се сменя | 1 | 1 | `119-password-rules-unreadable.md` |
| 243-reservation-import | Reservations › внос от наш файл (генериран, бъдещи дати): 2 добри реда и 1 грешен — Validate, внос, резервациите със сумите им, Undo; Run automations и Update existing изключени | 1 | 1 | `243-reservation-import.md` |
| 320-finance-invoices | Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане | 1 | 0 | `320-finance-invoices.md` |

## ⚠ Пуск с толериран QA-507, QA-539

Известните симптоми на тези бъгове се броят, не карат проверката да пада. Бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове (правилото „б“); самите толерирани бъгове не се потвърждават в този пуск.

| Спек | Проверка | Толерирани |
|---|---|---|
| 118-ai-pages | admin: every page opens, is presentable, its form closes with Cancel, nothing is written | 1 |
| 118-ai-pages | manager: the pages of its live menu open without a refusal | 1 |
| 118-ai-pages | revenueManager: the pages of its live menu open without a refusal | 1 |
| 118-ai-pages | bookingAgent: the pages of its live menu open without a refusal | 1 |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.

## Проверки на бъгове, които минаха с толерирани записи на други бъгове

Подписът на бъга го няма, а всички толерирани записи в проверката са на други бъгове (QA-227 — само логата на каналите; QA-450 — точният текст и придружаващите го до 5 s); броят се като пуск.

- QA-482 — 118-ai-pages „admin: every page opens, is presentable, its form closes with Cancel, nothing is written“ — мина с толерирани QA-507 ×1
- QA-477 — 118-ai-pages „revenueManager: the pages of its live menu open without a refusal“ — мина с толерирани QA-507 ×1
