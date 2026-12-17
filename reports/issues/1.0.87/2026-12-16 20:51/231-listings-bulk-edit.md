# 231-listings-bulk-edit — Listings › групова редакция — само две наши обяви, отметнати една по една (никога „Select all“): „Edit 2 records“ › Pricing › Prices markup % 10 → и двете през API имат 10 %, офертата се вдига; върнато както е било и проверено през API

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/231-listings-bulk-edit.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: Prices markup % 10 on both, read back; put back

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: „QA G1 Bulk A 1216-2243“ in the list

expect(locator).toBeVisible() failed

Locator: locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: 'QA G1 Bulk A 1216-2243' }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - „QA G1 Bulk A 1216-2243“ in the list with timeout 30000ms
  - waiting for locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: 'QA G1 Bulk A 1216-2243' }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `231_Edit_2_records_Prices_markup_10_on_both_read_back_put_back__trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:43:40.866 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.877 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.884 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:43:40.892 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:43:40.897 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.901 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.905 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.908 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.912 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:40.921 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:41.204 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:43:41.206 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:43:41.208 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:41.303 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"33kJSgqR","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:43:40.853Z","durationMs":6566},{"kind":"signIn","occurredAt":"2026-12-16T20:43:40.854Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:43:46.680 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:43:46.685 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NT09_A0s","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:43:44.814Z","durationMs":3908},{"kind":"signIn","occurredAt":"2026-12-16T20:43:44.814Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:44:25.853 | DELETE | `/api/listing?id=ae719a3d-2b3a-4b49-86a9-5cccb90c7ba6` | 200 | 151 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 22:44:26.583 | DELETE | `/api/listing?id=e51e776d-6fea-4c0c-bff7-a5db96896420` | 200 | 146 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 22:43:41, 22:43:46 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/231-listings-bulk-edit.spec.ts`, проверка „Prices markup % 10 on both, read back; put back“.

**Скрийншоти**

![231-listings-bulk-edit-1-screenshot.png](./231-listings-bulk-edit-1-screenshot.png)


---

Какво проверява спекът: 231 — Listings › „Edit selected“: one change to TWO listings of ours at once (the QA person, 2026-12-16: „Bulk edit — ONLY
