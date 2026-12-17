# 227-pricing-dependencies — Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/227-pricing-dependencies.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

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

Trace: `227_our_listing_B_follows_our_listing_A_with_a_markup_of_10_one_night_of_B_is_110_th__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:37:57.591 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.615 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.620 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:37:57.623 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:37:57.627 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.633 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.637 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.640 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.642 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.647 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.933 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:37:57.940 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:37:57.943 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:37:57.958 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8lc4n3q7","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:37:57.578Z","durationMs":6642},{"kind":"signIn","occurredAt":"2026-12-16T20:37:57.579Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:38:02.237 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"C55w78Ms","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:38:01.022Z","durationMs":3397},{"kind":"signIn","occurredAt":"2026-12-16T20:38:01.022Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:38:02.237 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:38:27.502 | PUT | `/api/pricingDependency` | 400 | 85 | `{"id":"ShGTgKIBUPaxmUxW3PE2","markup":20}` | `{"error":-1227,"message":"A dependency cannot be edited; delete it and create a new one."}` |
| 22:38:43.846 | DELETE | `/api/listing?id=33349789-d39d-4eaf-a46d-cc3eed5e6dde` | 200 | 160 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 22:38:44.540 | DELETE | `/api/listing?id=664cb090-08a8-429f-aa61-e412e949d70c` | 200 | 152 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:37:57 — презареждане на страницата.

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
