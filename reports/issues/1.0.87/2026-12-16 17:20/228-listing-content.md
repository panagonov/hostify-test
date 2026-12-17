# 228-listing-content — Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/228-listing-content.spec.ts`
- Казуси: 1 от 8 проверки

## Казус 1: Descriptions: English (primary) and Español by hand, read back; the title in the grid; the title edited

_Нов в този пуск._

**Какво се обърка**

```
Error: our listing's row shows the primary title

expect(locator).toContainText(expected) failed

Locator: locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: /QA G1 Content Listing 1216-1923|QA Sunny flat 1216-1923/ }).first()
Expected substring: "QA Sunny flat 1216-1923"
Timeout: 30000ms
Error: element(s) not found

Call log:
  - our listing's row shows the primary title with timeout 30000ms
  - waiting for locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: /QA G1 Content Listing 1216-1923|QA Sunny flat 1216-1923/ }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `228_Descriptions_English_primary_and_Espa_ol_by_hand_read_back_the_title_in_the_grid__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:23:44.346 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.352 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.356 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:23:44.361 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:23:44.364 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.369 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.375 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.377 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.381 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.387 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.676 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:23:44.678 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:23:44.681 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:44.691 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"JejP2WoP","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:23:44.340Z","durationMs":6659},{"kind":"signIn","occurredAt":"2026-12-16T17:23:44.340Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:23:49.816 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:49.888 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 19:23:49.898 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 19:23:49.906 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 19:23:49.966 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"inqfFDzT","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:23:47.892Z","durationMs":3516},{"kind":"signIn","occurredAt":"2026-12-16T17:23:47.892Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:24:01.779 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"QP3b4w8O","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:23:54.088Z","durationMs":5055},{"kind":"signIn","occurredAt":"2026-12-16T17:23:54.089Z","route":"/app/listingsMenu/listin…` | — |
| 19:24:45.612 | DELETE | `/api/listing?id=bfca2f7c-42ab-46b9-8e48-a7496d54339b` | 200 | 115 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:23:44, 19:23:49 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/228-listing-content.spec.ts`, проверка „Descriptions: English (primary) and Español by hand, read back; the title in the grid; the title edited“.

**Скрийншоти**

![228-listing-content-1-shot-listing-descriptions.png](./228-listing-content-1-shot-listing-descriptions.png)
![228-listing-content-1-screenshot.png](./228-listing-content-1-screenshot.png)


---

Какво проверява спекът: 228 — Listings › a listing: its content edited in place — Rooms and Descriptions (the QA person, 2026-12-16: group „Listings
