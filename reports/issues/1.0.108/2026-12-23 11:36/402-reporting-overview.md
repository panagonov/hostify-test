# 402-reporting-overview — Reporting › Overview — „This month“ преди и след нашата резервация от 3 нощи по 100 €: Gross revenue +300 €, Booked nights +3; бутоните за период; страницата не записва нищо; правата

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/402-reporting-overview.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: „This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: Booked nights +3 (the Overview's figures are cached ~4 min — the look of 2026-12-01)

expect(received).toBe(expected) // Object.is equality

Expected: 383
Received: 380

Call Log:
- Timeout 420000ms exceeded while waiting on the predicate
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `402__This_month_before_and_after_our_stay_300_and_3_nights_the_periods_switch_nothin__trace.zip` · 47 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:07:31.436 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_251398_101797&cas=6PUWCzjK76CbPT71BhasoJ17mgFGczW+dKEEC3OSbrE&hl=en` | 400 | 224 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="_bm1rq86aRDS78ngBlf6MA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:07:33.749 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:07:33.764 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.767 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.767 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:07:33.788 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031253650,"pageloadId":"6377ed7c-2e0e-449a-a897-65663fc1ab1a","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:07:33.789 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.789 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.797 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.798 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.821 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.821 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:33.821 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:07:33.822 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:07:33.888 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031246637,"pageloadId":"f278208c-9ec0-4252-a066-4c0b71e5f130","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4392,"path":"/app/","element":"#_r_1_","size":4182,"rld":0,"rlt":0,"erd":4193,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:07:33.889 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798031246637,"pageloadId":"f278208c-9ec0-4252-a066-4c0b71e5f130","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:07:34.015 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:34.206 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dcrjeL6L","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:07:33.639Z","durationMs":7003},{"kind":"signIn","occurredAt":"2026-12-23T13:07:33.640Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:07:39.519 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:39.522 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:39.526 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"wisJ1GED","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:07:37.466Z","durationMs":3820},{"kind":"signIn","occurredAt":"2026-12-23T13:07:37.466Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:07:56.208 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"6rmpbciq","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:07:56.190Z","durationMs":13903}]}` | — |
| 15:07:56.208 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:08:32.739 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"HpwRVNgd","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:08:32.722Z","durationMs":33576}]}` | — |
| 15:08:32.741 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:09:09.008 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:09:09.009 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"aljhxm9G","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:09:08.991Z","durationMs":33415}]}` | — |
| 15:09:47.012 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_2YO_hUL","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:09:46.998Z","durationMs":35002}]}` | — |
| 15:09:47.012 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:23.027 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"QQM2BIN4","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:10:23.016Z","durationMs":33078}]}` | — |
| 15:10:23.029 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:00.461 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"d6KLWNgz","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:11:00.448Z","durationMs":34433}]}` | — |
| 15:11:00.462 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:37.856 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:37.860 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dczFgoxG","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:11:37.830Z","durationMs":34282}]}` | — |
| 15:12:15.259 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:12:15.260 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"SrCRx43R","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:12:15.246Z","durationMs":34525}]}` | — |
| 15:12:52.807 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:12:52.808 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0YcNF8hQ","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:12:52.796Z","durationMs":34744}]}` | — |
| 15:13:29.784 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 7 заявки (показани са първите 40).

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 15:07:34, 15:07:39 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:07:31.714 — Failed to load resource: the server responded with a status of 400 ()
- 15:07:31.852 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reporting/reportingOverview
3. Спек `tests/e2e/402-reporting-overview.spec.ts`, проверка „„This month“ before and after our stay: +300 € and +3 nights; the periods switch; nothing is written“ — стъпките:
4. after our stay: +300 € and +3 nights

**Скрийншоти**

![402-reporting-overview-1-screenshot.png](./402-reporting-overview-1-screenshot.png)


---

Какво проверява спекът: 402 — Reporting › Overview: our stay moves the figures of „This month“ by exactly its nights and its revenue.
