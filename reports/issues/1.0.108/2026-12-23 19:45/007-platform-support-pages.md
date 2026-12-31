# 007-platform-support-pages — поддръжката в платформената конзола — Support people, Queue и Proposals се отварят и се оглеждат

- Пуск: 2026-12-23_19-45-30 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/007-platform-support-pages.spec.ts`
- Казуси: 2 от 3 проверки

## Казус 1: Queue opens (/app/platformAdmin/supportQueue)

_Нов в този пуск._

**Какво се обърка**

```
Error: Queue shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them

expect(locator).toBeHidden() failed

Locator:  locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - Queue shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them with timeout 15000ms
  - waiting for locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h3UQ/d=1/rs=AF0KOtUlBO5fcFtHtVCCdIN3_UUey3izjw/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `007_Support_Queue_opens_app_platformAdmin_supportQueue___trace.zip` · 10 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 21:12:30.537 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_150457_285991&cas=aLyuD8yn4ge6cYh2OPy5K1GGR0hSV8M4VqzjKxdcUwo&hl=en` | 400 | 191 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="DwBJHmJGFWO7n928HOYDiQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 21:12:32.279 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:12:32.288 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053145899,"pageloadId":"fea5b7f0-2199-4ab6-82ae-46f08eafe667","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4560,"path":"/app/","element":"#_r_1_","size":8018,"rld":0,"rlt":0,"erd":4420,"fp":null},"cls":{"value":0,"pat…` | — |
| 21:12:32.549 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053145899,"pageloadId":"fea5b7f0-2199-4ab6-82ae-46f08eafe667","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 21:12:32.554 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053152299,"pageloadId":"8cd809ac-beb7-4de2-80d4-6acdb93c8c05","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 21:12:32.559 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:12:32.763 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"q57WEAEk","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T19:12:32.275Z","durationMs":6377},{"kind":"signIn","occurredAt":"2026-12-23T19:12:32.275Z","route":"/app/"},{"kind":"pageOp…` | — |
| 21:12:36.385 | GET | `/api/dashboardDecorator/search?userId=VF5PtngBiiNhWaDHoO28&parent=dash-platform-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:12:36.423 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053155365,"pageloadId":"42880a32-a7b1-4a03-88a7-ccb3b22aabad","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3176,"path":"/app/platformDas…` | — |
| 21:12:36.423 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"fSG83AzJ","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T19:12:35.362Z","durationMs":3073},{"kind":"signIn","occurredAt":"2026-12-23T19:12:35.362Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 21:12:32, 21:12:36 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 21:12:30.781 — Failed to load resource: the server responded with a status of 400 ()
- 21:12:30.910 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като суперадминистратор (alarm@mail.bg).
2. Страница: https://next.hostify.com/app/platformAdmin/supportQueue
3. Спек `tests/e2e/007-platform-support-pages.spec.ts`, проверка „Queue opens (/app/platformAdmin/supportQueue)“.

**Скрийншоти**

![007-platform-support-pages-1-_screenshot.png](./007-platform-support-pages-1-_screenshot.png)


## Казус 2: Proposals opens (/app/platformAdmin/supportProposals)

_Нов в този пуск._

**Какво се обърка**

```
Error: Proposals shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them

expect(locator).toBeHidden() failed

Locator:  locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - Proposals shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them with timeout 15000ms
  - waiting for locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `007_Support_Proposals_opens_app_platformAdmin_supportProposals___trace.zip` · 10 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 21:13:03.170 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_183115_223655&cas=k0amej+xPr0TfOyWDNSfAMVoDWH5ZcaOH9NrLNIPJvE&hl=en` | 400 | 155 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="C-L53BNdz-5Kswl7EmqwVw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 21:13:04.897 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:13:04.916 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053178557,"pageloadId":"e6362d89-3486-4fba-a259-99cb7952480d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4280,"path":"/app/","element":"#_r_1_","size":3935,"rld":0,"rlt":0,"erd":4093,"fp":null},"cls":{"value":0,"pat…` | — |
| 21:13:04.975 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053178557,"pageloadId":"e6362d89-3486-4fba-a259-99cb7952480d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 21:13:04.991 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053184939,"pageloadId":"a9d474c3-465d-4071-b786-e08a19fe1202","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 21:13:05.104 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:13:05.404 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Y7DGloA3","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T19:13:04.893Z","durationMs":6338},{"kind":"signIn","occurredAt":"2026-12-23T19:13:04.894Z","route":"/app/"},{"kind":"pageOp…` | — |
| 21:13:09.133 | GET | `/api/dashboardDecorator/search?userId=VF5PtngBiiNhWaDHoO28&parent=dash-platform-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:13:09.190 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"k3lIaRtS","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T19:13:07.963Z","durationMs":3047},{"kind":"signIn","occurredAt":"2026-12-23T19:13:07.964Z","route":"/app/"},{"kind":"pageOp…` | — |
| 21:13:09.191 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798053187967,"pageloadId":"89715dd0-9753-4903-aaa2-5b9386c1c648","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3316,"path":"/app/platformDas…` | — |

Освен тях: 18 файла на приложението (js / css / изображения), прекъснати в 21:13:05, 21:13:09 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 21:13:03.407 — Failed to load resource: the server responded with a status of 400 ()
- 21:13:03.542 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като суперадминистратор (alarm@mail.bg).
2. Страница: https://next.hostify.com/app/platformAdmin/supportProposals
3. Спек `tests/e2e/007-platform-support-pages.spec.ts`, проверка „Proposals opens (/app/platformAdmin/supportProposals)“.

**Скрийншоти**

![007-platform-support-pages-2-_screenshot.png](./007-platform-support-pages-2-_screenshot.png)


---

Какво проверява спекът: 007 — the support pages of the platform console open for the super administrator (1.0.7 – 1.0.10).
