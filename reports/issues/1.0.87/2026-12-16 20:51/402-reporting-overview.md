# 402-reporting-overview — Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/402-reporting-overview.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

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

Trace: `402__This_month_before_and_after_our_stay_300_and_3_nights_the_periods_switch_nothin__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:02:27.825 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.829 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.834 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:02:27.839 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:02:27.852 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.854 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.863 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.866 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.869 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:27.875 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:28.202 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:02:28.206 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:02:28.213 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:28.299 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"mJsGw9iq","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:02:27.814Z","durationMs":6786},{"kind":"signIn","occurredAt":"2026-12-16T21:02:27.814Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:02:33.411 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:02:33.515 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 23:02:33.517 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 23:02:33.521 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 23:02:33.600 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"JrwjYVyq","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:02:31.521Z","durationMs":3634},{"kind":"signIn","occurredAt":"2026-12-16T21:02:31.521Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 23:02:28, 23:02:33 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reporting/reportingOverview
3. Спек `tests/e2e/402-reporting-overview.spec.ts`, проверка „„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written“.

**Скрийншоти**

![402-reporting-overview-1-screenshot.png](./402-reporting-overview-1-screenshot.png)


---

Какво проверява спекът: 402 — Reporting › Overview: our stay moves the figures of „This month“ by exactly its nights and its revenue.
