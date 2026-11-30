# Казуси от пуска 2026-11-30 11:45 — версия 1.0.42

- Версия на приложението: **1.0.42** (същата като пуска 2026-11-30 10:50; „известен“ = същият казус в някой от предишните пускове на версията)
- Пуск: 2026-11-30_11-45-18 (`reports/runs/2026-11-30_11-45-18/summary.md`) — ПРЕКЪСНАТ
- Спекове в пуска: 102-role-access, 103-channels-by-role, 104-apps-by-role, 118-ai-pages, 119-password-rules-unreadable, 240-reservation-new, 241-reservation-details, 242-reservation-alterations, 243-reservation-import, 250-calendar, 320-finance-invoices, 321-finance-expenses, 323-reservation-record-payment

| Спек | Описание | Казуси | Нови | Файл |
|---|---|---|---|---|
| 102-role-access | права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите | 4 | 0 | `102-role-access.md` |

## ⚠ Пуск с толериран QA-507, QA-539

Известните симптоми на тези бъгове се броят, не карат проверката да пада. Бъг се потвърждава, когато всички толерирани записи в проверката му са на други бъгове (правилото „б“); самите толерирани бъгове не се потвърждават в този пуск.

| Спек | Проверка | Толерирани |
|---|---|---|
| 102-role-access | manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |
| 102-role-access | revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |
| 102-role-access | bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused | 1 |

Всеки файл описва какво се е объркало, как се възпроизвежда и кои скрийншоти да се гледат. Папката се подава на агента в проекта Hostify за анализ и поправка.
