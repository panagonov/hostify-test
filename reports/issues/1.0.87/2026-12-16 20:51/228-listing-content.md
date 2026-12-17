# 228-listing-content — Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/228-listing-content.spec.ts`
- Казуси: 1 от 8 проверки

## Казус 1: Descriptions: English (primary) and Español by hand, read back; the title in the grid; the title edited

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: our listing's row shows the primary title

expect(locator).toContainText(expected) failed

Locator: locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: /QA G1 Content Listing 1216-2240|QA Sunny flat 1216-2240/ }).first()
Expected substring: "QA Sunny flat 1216-2240"
Timeout: 30000ms
Error: element(s) not found

Call log:
  - our listing's row shows the primary title with timeout 30000ms
  - waiting for locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').filter({ hasText: /QA G1 Content Listing 1216-2240|QA Sunny flat 1216-2240/ }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `228_Descriptions_English_primary_and_Espa_ol_by_hand_read_back_the_title_in_the_grid__trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:41:01.902 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:41:01.908 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:41:01.925 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.925 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.925 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.926 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.926 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.926 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.942 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:01.942 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:02.223 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:41:02.226 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:41:02.230 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:02.336 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"KFctLGC5","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:41:01.858Z","durationMs":6478},{"kind":"signIn","occurredAt":"2026-12-16T20:41:01.858Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:41:06.660 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:41:06.786 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8JLhgkuQ","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:41:05.564Z","durationMs":3702},{"kind":"signIn","occurredAt":"2026-12-16T20:41:05.564Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:41:18.408 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2n7UqVCu","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:41:10.645Z","durationMs":3982},{"kind":"signIn","occurredAt":"2026-12-16T20:41:10.645Z","route":"/app/listingsMenu/listin…` | — |
| 22:42:01.076 | DELETE | `/api/listing?id=4c7f7e0b-3750-45a1-86c7-d9541b24c8a8` | 200 | 157 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:41:02 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/228-listing-content.spec.ts`, проверка „Descriptions: English (primary) and Español by hand, read back; the title in the grid; the title edited“.

**Скрийншоти**

![228-listing-content-1-shot-listing-descriptions.png](./228-listing-content-1-shot-listing-descriptions.png)
![228-listing-content-1-screenshot.png](./228-listing-content-1-screenshot.png)


---

Какво проверява спекът: 228 — Listings › a listing: its content edited in place — Rooms and Descriptions (the QA person, 2026-12-16: group „Listings
