# 251-calendar-views-filters — Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил; изгледът Active / Inactive listings и филтърът City оставят само нашите; View панелът — Minimum stay, Show currency sign, Round prices, цвят по канал, Show the legend: всеки включен показва своето в календара на наша обява и се връща

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/251-calendar-views-filters.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: the other filters: Active / Inactive listings and City keep only what they name; put back

_Нов в този пуск._

**Какво се обърка**

```
Error: the filter offers Sofia (the city of our listings)

expect(received).toContain(expected) // indexOf

Expected value: "Sofia"
Received array: ["Austin", "Baiona", "Bansko", "Barcelona", "Buenos Aires", "Burgas", "Cartagena", "Cascais", "Ericeira", "Lagos"]
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `251_the_other_filters_Active_Inactive_listings_and_City_keep_only_what_they_name_put__trace.zip` · 23 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:32:18.407 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_338377_603961&cas=tWOGYVP+cNmSp8HmHFyhR8Nnm1tO5KdxP7UL2X9HhLw&hl=en` | 400 | 143 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="VNWV-WtgR2tPdU488m_zlg">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:32:20.290 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797874334304,"pageloadId":"c53bbd8c-fdc8-415e-9080-f0946cf8923a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3796,"path":"/app/","element":"#_r_1_","size":4174,"rld":0,"rlt":0,"erd":3673,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:32:20.290 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:20.290 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:32:20.309 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.311 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.311 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.312 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.312 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.321 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.587 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797874334304,"pageloadId":"c53bbd8c-fdc8-415e-9080-f0946cf8923a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:32:20.589 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797874340313,"pageloadId":"9f25c5e5-5f65-4aba-8be4-1a51b8a50aec","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:32:20.594 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:20.600 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:20.602 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:20.736 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ih_VLU38","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:32:20.259Z","durationMs":5956},{"kind":"signIn","occurredAt":"2026-12-21T17:32:20.259Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:32:24.679 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | 200 | 133 | — | — |
| 19:32:25.000 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:25.000 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0wB1SqSF","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:32:23.689Z","durationMs":3424},{"kind":"signIn","occurredAt":"2026-12-21T17:32:23.689Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:32:53.723 | DELETE | `/api/listing?id=1faccbf9-e627-46dc-a360-c5379f8d9d24` | 200 | 329 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |
| 19:32:55.111 | DELETE | `/api/listing?id=4711943f-a752-41f4-a25c-c177cc1a1951` | 200 | 300 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:32:20 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:32:18.636 — Failed to load resource: the server responded with a status of 400 ()
- 19:32:18.796 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/multiCalendar
3. Спек `tests/e2e/251-calendar-views-filters.spec.ts`, проверка „the other filters: Active / Inactive listings and City keep only what they name; put back“ — стъпките:
4. the listings' view: Active keeps the active one, Inactive the inactive one
5. Filters › City: Sofia keeps ours; another city hides them; cleared

**Скрийншоти**

![251-calendar-views-filters-1-screenshot.png](./251-calendar-views-filters-1-screenshot.png)


---

Какво проверява спекът: 251 — Calendar: the navigation, what the days show, the filters and the legend (the QA person, 2026-12-16: group „Listings and
