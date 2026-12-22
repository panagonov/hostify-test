# 228-listing-content — Обявата — съдържанието: Rooms (втора стая, имената) и Descriptions (английско и испанско описание на ръка, основното дава заглавието) — запис, четене през API, редакция; заглавието в колоната Title; редакцията в Audit log; правата по роли

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/228-listing-content.spec.ts`
- Казуси: 1 от 10 проверки

## Казус 1: rights: revenueManager edits Rooms

_Нов в този пуск._

**Какво се обърка**

```
Error: revenueManager has Edit (its role: listing update)

expect(locator).toBeVisible() failed

Locator: locator('[data-test="listing-content-edit"]:visible').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - revenueManager has Edit (its role: listing update) with timeout 15000ms
  - waiting for locator('[data-test="listing-content-edit"]:visible').first()
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `228_rights_revenueManager_edits_Rooms__trace.zip` · 22 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:22:51.849 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_771825_66500&cas=eqycH0MbXrBPcfr6J+q1LnSiBtJGU3FRdGpNuhFfdD0&hl=en` | 400 | 117 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="FgpUOt0yUvmhUt1gjOYM5w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:22:53.915 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.917 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.922 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:22:53.924 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:22:53.932 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.935 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.938 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.942 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.946 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.951 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:53.964 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873767925,"pageloadId":"cef5ce69-11e4-42d5-8af5-23a0dd681ab1","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3796,"path":"/app/","element":"#_r_1_","size":7633,"rld":0,"rlt":0,"erd":3676,"fp":null},"cls":{"value":0.0000…` | — |
| 19:22:54.236 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873767925,"pageloadId":"cef5ce69-11e4-42d5-8af5-23a0dd681ab1","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:22:54.238 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873773977,"pageloadId":"06de8091-3f31-48b1-8e5c-df0d0eae7496","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:22:54.242 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:22:54.245 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:22:54.248 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:54.333 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"z34EOA3V","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:22:53.903Z","durationMs":5978},{"kind":"signIn","occurredAt":"2026-12-21T17:22:53.903Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:22:58.767 | GET | `/api/dashboardDecorator/search?userId=ae915db3-9bdf-4e64-a3fb-e27a01f70a7d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:58.805 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:58.806 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VtC34UbF","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:22:57.119Z","durationMs":3154},{"kind":"signIn","occurredAt":"2026-12-21T17:22:57.119Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:23:20.738 | DELETE | `/api/listing?id=47d4e6fa-fd79-46a3-a5db-eae71fd3a397` | 200 | 265 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:22:54, 19:22:58 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:22:52.080 — Failed to load resource: the server responded with a status of 400 ()
- 19:22:52.200 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings/47d4e6fa-fd79-46a3-a5db-eae71fd3a397/rooms
3. Спек `tests/e2e/228-listing-content.spec.ts`, проверка „rights: revenueManager edits Rooms“.

**Скрийншоти**

![228-listing-content-1-screenshot.png](./228-listing-content-1-screenshot.png)


---

Какво проверява спекът: 228 — Listings › a listing: its content edited in place — Rooms and Descriptions (the QA person, 2026-12-16: group „Listings
