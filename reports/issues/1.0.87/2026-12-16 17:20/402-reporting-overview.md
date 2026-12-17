# 402-reporting-overview — Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/402-reporting-overview.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: the period /^\s*This month\s*$/ or the „more“ menu

expect(locator).toBeVisible() failed

Locator: locator('button:visible, .ant-segmented-item:visible').filter({ hasText: /^\s*This month\s*$/ }).first().or(locator('[data-test="dashboard-period-more"], .hydra-dashboard-period-more').filter({ visible: true }).first())
Expected: visible
Error: strict mode violation: locator('button:visible, .ant-segmented-item:visible').filter({ hasText: /^\s*This month\s*$/ }).first().or(locator('[data-test="dashboard-period-more"], .hydra-dashboard-period-more').filter({ visible: true }).first()) resolved to 2 elements:
    1) <button role="tab" type="button" class="active" aria-selected="true" data-test="dashboard-period-thisMonth">This month</button> aka locator('[data-test="dashboard-period-thisMonth"]')
    2) <button type="button" title="Periods" aria-haspopup="menu" aria-label="Periods" data-test="dashboard-period-more" class="ant-dropdown-trigger hydra-dashboard-period-more">…</button> aka locator('[data-test="dashboard-period-more"]')

Call log:
  - the period /^\s*This month\s*$/ or the „more“ menu with timeout 30000ms
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `402__This_month_before_and_after_our_stay_300_and_3_nights_the_periods_switch_nothin__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:45:39.887 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.889 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.899 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:45:39.904 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:45:39.906 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.909 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.914 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.925 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.928 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:39.933 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:40.232 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:45:40.235 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:45:40.239 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:40.357 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bzwqkyBp","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:45:39.876Z","durationMs":6916},{"kind":"signIn","occurredAt":"2026-12-16T17:45:39.876Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:45:44.802 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:45:44.898 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8Apfcg28","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:45:43.656Z","durationMs":3727},{"kind":"signIn","occurredAt":"2026-12-16T17:45:43.656Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:45:51.836 | POST | `/api/dashboardDefinition/data` | прекъсната (няма отговор) | -1 | `{"id":"dash-reporting-default","widgets":["rep_gross","rep_booked","rep_occupancy","rep_adr","rep_revenue_overview","rep_revenue_target","rep_chart_occupancy","rep_chart_revpar","rep_chart_adr","rep_chart_avg_value","rep_chart_avg_stay","rep_chart_lead_days","rep_avg_guests","rep_revenue_by_channel","rep_revenue_by_type"],"filterValues":{"displayCurrency":"eur","period":"thisMonth"},"timeZone":"Eu…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:45:40 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reporting/reportingOverview
3. Спек `tests/e2e/402-reporting-overview.spec.ts`, проверка „„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written“.

**Скрийншоти**

![402-reporting-overview-1-screenshot.png](./402-reporting-overview-1-screenshot.png)


---

Какво проверява спекът: 402 — Reporting › Overview: our stay moves the figures of „This month“ by exactly its nights and its revenue.
