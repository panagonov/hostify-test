# 253-operations-calendar-event — Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли)

- Пуск: 2026-12-21_22-26-44 · Приложение: https://next.hostify.com · Версия: 1.0.102
- Спек: `tests/e2e/253-operations-calendar-event.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: an event goes through its form: refused empty, created, read back, shown, renamed, removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the API has „QA Meeting 1221-2227“

expect(received).toBeTruthy()

Received: undefined
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `253_an_event_goes_through_its_form_refused_empty_created_read_back_shown_renamed_rem__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:27:06.919 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_826865_329169&cas=3OQ7aBMer9CtZI5/IOUhm2fCFNAnUeAgjN2ObueQhNI&hl=en` | 400 | 148 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="ZAW8Qjiz4wqnpeNMpYdPpA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 22:27:09.888 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.891 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.895 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:27:09.898 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:27:09.902 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.904 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.908 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.911 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.916 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.919 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:09.925 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884822411,"pageloadId":"fd17fdf2-e20c-4b91-a94f-f997e0770122","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4232,"path":"/app/","element":"#_r_1_","size":7299,"rld":0,"rlt":0,"erd":4013,"fp":null},"cls":{"value":0,"pat…` | — |
| 22:27:10.201 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884822411,"pageloadId":"fd17fdf2-e20c-4b91-a94f-f997e0770122","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 22:27:10.204 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884829943,"pageloadId":"3d02a15c-743b-4057-bef2-3f3b1472d571","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 22:27:10.209 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:27:10.212 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:27:10.216 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:10.305 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"X1uQMBmu","context":{"platform":"desktop","appVersion":"1.0.102","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T20:27:09.881Z","durationMs":7469},{"kind":"signIn","occurredAt":"2026-12-21T20:27:09.881Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:27:15.057 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:27:15.077 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"oIttdwa0","context":{"platform":"desktop","appVersion":"1.0.102","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T20:27:13.378Z","durationMs":3447},{"kind":"signIn","occurredAt":"2026-12-21T20:27:13.379Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:27:15.078 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884833381,"pageloadId":"e22650b6-4a1f-4b0d-9e68-0c55736326b5","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3596,"path":"/app/dashboards/","elem…` | — |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 22:27:10, 22:27:15 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 22:27:07.139 — Failed to load resource: the server responded with a status of 400 ()
- 22:27:08.198 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/calendar
3. Спек `tests/e2e/253-operations-calendar-event.spec.ts`, проверка „an event goes through its form: refused empty, created, read back, shown, renamed, removed“.

**Скрийншоти**

![253-operations-calendar-event-1-shot-operations-calendar.png](./253-operations-calendar-event-1-shot-operations-calendar.png)
![253-operations-calendar-event-1-screenshot.png](./253-operations-calendar-event-1-screenshot.png)


---

Какво проверява спекът: 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
