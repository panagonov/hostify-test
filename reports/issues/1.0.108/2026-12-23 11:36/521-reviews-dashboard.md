# 521-reviews-dashboard — Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/521-reviews-dashboard.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back

_Нов в този пуск._

**Какво се обърка**

```
Error: the count of internal reviews +2

expect(received).toBe(expected) // Object.is equality

Expected: 2
Received: 0

Call Log:
- Timeout 420000ms exceeded while waiting on the predicate
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `521_our_two_reviews_give_the_exact_numbers_on_the_dashboard_Reporting_and_the_record__trace.zip` · 25 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:17:03.735 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_823675_670006&cas=jRh1jPPPMhTu5S/tt2VkdlgfF/MWMwZvKfiu0girFJw&hl=en` | 400 | 150 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="KJKBpbRwKNDPT1WJ9o72TQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:17:06.138 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:17:06.139 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:17:06.145 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031819196,"pageloadId":"03e9eb23-3519-4456-bb58-cb038d7590ed","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4192,"path":"/app/","element":"#_r_1_","size":6330,"rld":0,"rlt":0,"erd":3995,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:17:06.150 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.150 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.150 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.150 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.151 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.166 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.166 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.166 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.400 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031819196,"pageloadId":"03e9eb23-3519-4456-bb58-cb038d7590ed","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:17:06.408 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031826060,"pageloadId":"d988bb18-2ba3-477f-b0be-e446ba37abd1","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:17:06.416 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:17:06.420 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:17:06.425 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:06.539 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Mo9Jrau6","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:17:06.046Z","durationMs":6851},{"kind":"signIn","occurredAt":"2026-12-23T13:17:06.046Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:17:11.550 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:17:11.589 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"SNmeWtTl","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:17:09.604Z","durationMs":3551},{"kind":"signIn","occurredAt":"2026-12-23T13:17:09.605Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:17:11.597 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031829610,"pageloadId":"40391f0b-f5c0-4792-b184-908334604a32","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3680,"path":"/app/dashboards/","elem…` | — |
| 15:17:29.644 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0qi7b6yL","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:17:29.625Z","durationMs":15159}]}` | — |
| 15:17:29.647 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031830811,"pageloadId":"42904eca-592e-4283-9fae-c46dcb6f8bfb","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":6160,"path":"/app/reviewsMenu/internalReviewsMenu/internalRevie…` | — |
| 15:24:25.071 | DELETE | `/api/guest?id=xVoMo6IBdjuH7G_tLuKO` | 200 | 160 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":2}]"}` |
| 15:24:25.986 | DELETE | `/api/listing?id=3a6210c9-4833-48a7-8ccb-51a4fce92c4b` | 200 | 171 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":4},{\"key\":\"hostify-automation_run\",\"doc_count\":2},{\"key\":\"hostify-cal_reservation\",\"doc_count\":2},{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-reservation\",\"doc_count\":2},{\"key\":\"ho…` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 15:17:06, 15:17:11 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:17:03.975 — Failed to load resource: the server responded with a status of 400 ()
- 15:17:04.130 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews
3. Спек `tests/e2e/521-reviews-dashboard.spec.ts`, проверка „our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back“ — стъпките:
4. the account’s numbers: +2, one more at 4★ and at 3★

**Скрийншоти**

![521-reviews-dashboard-1-screenshot.png](./521-reviews-dashboard-1-screenshot.png)


---

Какво проверява спекът: 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
