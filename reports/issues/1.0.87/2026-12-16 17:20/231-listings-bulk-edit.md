# 231-listings-bulk-edit — Listings › групова редакция — само две наши обяви, отметнати една по една (никога „Select all“): „Edit 2 records“ › Pricing › Prices markup % 10 → и двете през API имат 10 %, офертата се вдига; върнато както е било и проверено през API

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/231-listings-bulk-edit.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: Prices markup % 10 on both, read back; put back

_Нов в този пуск._

**Какво се обърка**

```
Error: „QA G1 Bulk A 1216-1926“ in the list

expect(locator).toBeVisible() failed

Locator: locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: 'QA G1 Bulk A 1216-1926' }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - „QA G1 Bulk A 1216-1926“ in the list with timeout 30000ms
  - waiting for locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: 'QA G1 Bulk A 1216-1926' }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `231_Edit_2_records_Prices_markup_10_on_both_read_back_put_back__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:26:25.746 | GET | `/api/demoData/status` | 200 | 106 | — | — |
| 19:26:25.750 | GET | `/api/alert/latest?size=1&page=1` | 200 | 103 | — | — |
| 19:26:25.754 | POST | `/api/inboxThread/inbox` | 200 | 106 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:26:25.759 | POST | `/api/review/channels` | 200 | 70 | `{}` | — |
| 19:26:25.764 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:25.767 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:25.774 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:25.777 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:25.782 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:25.785 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:26.062 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:26:26.065 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:26:26.069 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:26.230 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kRMKD6lb","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:26:25.740Z","durationMs":6844},{"kind":"signIn","occurredAt":"2026-12-16T17:26:25.740Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:26:30.492 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"UNrkjpXb","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:26:29.459Z","durationMs":3673},{"kind":"signIn","occurredAt":"2026-12-16T17:26:29.460Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:27:10.234 | DELETE | `/api/listing?id=f72415d0-f2da-4028-ac33-392b87178a5a` | 200 | 145 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 19:27:10.937 | DELETE | `/api/listing?id=17246230-70c0-4e99-b7d7-2d1e66d0566d` | 200 | 182 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:26:26 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/231-listings-bulk-edit.spec.ts`, проверка „Prices markup % 10 on both, read back; put back“.

**Скрийншоти**

![231-listings-bulk-edit-1-screenshot.png](./231-listings-bulk-edit-1-screenshot.png)


**Предупреждения в конзолата**

- [AlertsMenuCount] Response

---

Какво проверява спекът: 231 — Listings › „Edit selected“: one change to TWO listings of ours at once (the QA person, 2026-12-16: „Bulk edit — ONLY
