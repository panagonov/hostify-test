# 227-pricing-dependencies — Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/227-pricing-dependencies.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the row action "/^\s*Remove\s*$/"

expect(locator).toBeVisible() failed

Locator: locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({ hasText: /^\s*Remove\s*$/ }).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - the row action "/^\s*Remove\s*$/" with timeout 15000ms
  - waiting for locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({ hasText: /^\s*Remove\s*$/ }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `227_our_listing_B_follows_our_listing_A_with_a_markup_of_10_one_night_of_B_is_110_th__trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:20:33.551 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.562 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.567 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:20:33.572 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:20:33.574 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.585 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.588 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.592 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.595 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:33.600 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:34.008 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:20:34.017 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:20:34.020 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:20:34.129 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Qq-t22w4","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:20:33.542Z","durationMs":6987},{"kind":"signIn","occurredAt":"2026-12-16T17:20:33.542Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:20:41.838 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"X6JFxVUt","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:20:37.529Z","durationMs":3941},{"kind":"signIn","occurredAt":"2026-12-16T17:20:37.529Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:21:05.431 | PUT | `/api/pricingDependency` | 400 | 91 | `{"id":"LhHff6IBUPaxmUxWLdmz","markup":20}` | `{"error":-1227,"message":"A dependency cannot be edited; delete it and create a new one."}` |
| 19:21:21.836 | DELETE | `/api/listing?id=9ac8eb30-2a36-49ba-bfaa-d2b6eaa647dc` | 200 | 109 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 19:21:22.475 | DELETE | `/api/listing?id=93ce4fdb-6fec-4d23-817b-88bec072f0f3` | 200 | 177 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:20:34 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/pricingDependencies
3. Спек `tests/e2e/227-pricing-dependencies.spec.ts`, проверка „our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed“ — стъпките:
4. B follows A with Markup 10 %: saved, read back; one night of B is 110 €
5. a dependency is not edited (−1173 „delete it and create a new one“): B stays 110 €
6. the row's Remove deletes the dependency; B's price after it is recorded

**Скрийншоти**

![227-pricing-dependencies-1-shot-pricing-dependencies.png](./227-pricing-dependencies-1-shot-pricing-dependencies.png)
![227-pricing-dependencies-1-shot-form-pricingDependency.png](./227-pricing-dependencies-1-shot-form-pricingDependency.png)
![227-pricing-dependencies-1-screenshot.png](./227-pricing-dependencies-1-screenshot.png)


---

Какво проверява спекът: 227 — Settings › Calendar service › Pricing dependencies (group 8, the QA person 2026-12-05): ONLY our listings — the
