# 227-pricing-dependencies — Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/227-pricing-dependencies.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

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
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `227_our_listing_B_follows_our_listing_A_with_a_markup_of_10_one_night_of_B_is_110_th__trace.zip` · 24 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:29:12.794 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_352757_926664&cas=3wIOPi+7WUzkZpBxdCoXsi5r8yQdXLKg3gaPbXi7fKU&hl=en` | 400 | 164 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="zIHSgTqfKxYWhKWbLRXeHg">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 18:29:15.227 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.230 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.241 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:29:15.247 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:29:15.265 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.274 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.291 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.295 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.300 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.307 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.338 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798043348417,"pageloadId":"0d3d1c90-cd75-467c-b6d3-03d536ab087b","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4064,"path":"/app/","element":"#_r_1_","size":7056,"rld":0,"rlt":0,"erd":3870,"fp":null},"cls":{"value":0,"pat…` | — |
| 18:29:15.644 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798043348417,"pageloadId":"0d3d1c90-cd75-467c-b6d3-03d536ab087b","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 18:29:15.656 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798043355328,"pageloadId":"46f936a9-0e11-4825-90ec-6d3bd04bc305","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 18:29:15.667 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:29:15.673 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:29:15.675 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:15.688 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"J5cSZxj7","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T16:29:15.219Z","durationMs":6803},{"kind":"signIn","occurredAt":"2026-12-23T16:29:15.220Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:29:20.801 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:29:20.856 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"6qpSOkcH","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T16:29:18.678Z","durationMs":3358},{"kind":"signIn","occurredAt":"2026-12-23T16:29:18.678Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:29:20.857 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798043358682,"pageloadId":"6f0f87aa-8dd1-4845-9754-7cf77673ded0","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3576,"path":"/app/dashboards/","elem…` | — |
| 18:29:45.318 | PUT | `/api/pricingDependency` | 400 | 151 | `{"id":"3lu8o6IBdjuH7G_tsBU4","markup":20}` | `{"error":-1231,"message":"A dependency cannot be edited; delete it and create a new one."}` |
| 18:30:02.071 | DELETE | `/api/listing?id=38f38af1-3b57-4f96-9945-127b9528d413` | 200 | 110 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |
| 18:30:02.816 | DELETE | `/api/listing?id=023bb6cf-9e6e-46ef-91f9-d43f16c7d59a` | 200 | 219 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 18:29:15, 18:29:20 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:29:13.060 — Failed to load resource: the server responded with a status of 400 ()
- 18:29:13.223 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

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
