# 402-reporting-overview — Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/402-reporting-overview.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: Booked nights +3 (the Overview's figures are cached ~4 min — the look of 2026-12-01)

expect(received).toBe(expected) // Object.is equality

Expected: 383
Received: 380

Call Log:
- Timeout 420000ms exceeded while waiting on the predicate
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h1UQ/d=1/rs=AF0KOtUc7HWVBB4i0MY3vrMjGCSkwpNcfg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `402__This_month_before_and_after_our_stay_300_and_3_nights_the_periods_switch_nothin__trace.zip` · 47 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:08:38.713 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_718671_907435&cas=s16VoMhVxnzdko8AAAuXZkJ9PJqqw+PXLe6PHtKjbjg&hl=en` | 400 | 132 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="Qqvr2lnoi53top3dub2_Gw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:08:41.099 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.103 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.109 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:08:41.115 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:08:41.121 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.123 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.129 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.137 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.141 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.148 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.166 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798045714048,"pageloadId":"2728e473-e8e5-4d27-a954-8eacdb3c61cd","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4344,"path":"/app/","element":"#_r_1_","size":5778,"rld":0,"rlt":0,"erd":4145,"fp":null},"cls":{"value":0.0000…` | — |
| 19:08:41.472 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798045714048,"pageloadId":"2728e473-e8e5-4d27-a954-8eacdb3c61cd","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:08:41.476 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798045721181,"pageloadId":"7c6dbd0a-1d8a-477c-95db-dfc39bf56fd6","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:08:41.479 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:08:41.483 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:08:41.491 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:41.634 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"OaHlLpO4","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:08:41.089Z","durationMs":7042},{"kind":"signIn","occurredAt":"2026-12-23T17:08:41.089Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:08:47.096 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:08:47.108 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"p_sfgigs","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:08:44.923Z","durationMs":3756},{"kind":"signIn","occurredAt":"2026-12-23T17:08:44.923Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:08:47.109 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:09:00.857 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"o8r12ZLi","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:09:00.830Z","durationMs":10578}]}` | — |
| 19:09:00.858 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:09:37.235 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:09:37.236 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"PTjUYJ7u","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:09:37.218Z","durationMs":33611}]}` | — |
| 19:10:14.458 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"5kL9vlpd","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:10:14.444Z","durationMs":34228}]}` | — |
| 19:10:14.461 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:10:51.910 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:10:51.910 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"h8_muMfF","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:10:51.891Z","durationMs":34403}]}` | — |
| 19:11:28.454 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"sZ5cZ7uj","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:11:28.439Z","durationMs":33658}]}` | — |
| 19:11:28.455 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:05.457 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:05.458 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"HKufcq2n","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:12:05.442Z","durationMs":34032}]}` | — |
| 19:12:43.023 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nHk92FSO","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:12:43.004Z","durationMs":34416}]}` | — |
| 19:12:43.024 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:19.328 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:19.329 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"h3O2vBNI","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:13:19.309Z","durationMs":33443}]}` | — |
| 19:13:56.163 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:56.163 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cu3mQzio","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:13:56.146Z","durationMs":33362}]}` | — |
| 19:14:33.753 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 7 заявки (показани са първите 40).

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:08:41, 19:08:47 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:08:38.996 — Failed to load resource: the server responded with a status of 400 ()
- 19:08:39.120 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reporting/reportingOverview
3. Спек `tests/e2e/402-reporting-overview.spec.ts`, проверка „„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written“ — стъпките:
4. after our stay: +300 € and +3 nights

**Скрийншоти**

![402-reporting-overview-1-screenshot.png](./402-reporting-overview-1-screenshot.png)


---

Какво проверява спекът: 402 — Reporting › Overview: our stay moves the figures of „This month“ by exactly its nights and its revenue.
