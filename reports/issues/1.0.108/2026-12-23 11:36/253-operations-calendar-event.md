# 253-operations-calendar-event — Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли)

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/253-operations-calendar-event.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: an event goes through its form: refused empty, created, read back, shown, renamed, removed

_Нов в този пуск._

**Какво се обърка**

```
Test timeout of 400000ms exceeded.
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: apiRequestContext.fetch: Target page, context or browser has been closed
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `253_an_event_goes_through_its_form_refused_empty_created_read_back_shown_renamed_rem__trace.zip` · 22 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 14:52:29.330 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_349292_270784&cas=chRjzjcJLHY1XVD8Q3Ju6xYhwUqAzNAuRhmAp/a5YDw&hl=en` | 400 | 134 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="yKWnBWXqJgPbDTQb_Ew8bA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 14:52:31.767 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.773 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.778 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 14:52:31.781 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:52:31.787 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.791 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.796 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.807 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.810 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.814 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:31.821 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798030344594,"pageloadId":"17119e07-982f-4539-9378-d5eab9a0beaa","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4468,"path":"/app/","element":"#_r_1_","size":5778,"rld":0,"rlt":0,"erd":4274,"fp":null},"cls":{"value":0.0000…` | — |
| 14:52:32.146 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798030344594,"pageloadId":"17119e07-982f-4539-9378-d5eab9a0beaa","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 14:52:32.150 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798030351840,"pageloadId":"34bee6f0-53a8-47b9-a8af-f0c38bffaf01","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 14:52:32.156 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:52:32.162 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:52:32.165 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:52:32.185 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BGcNgXcx","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T12:52:31.754Z","durationMs":7161},{"kind":"signIn","occurredAt":"2026-12-23T12:52:31.755Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:52:37.809 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"qcQjcGBV","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T12:52:35.058Z","durationMs":3234},{"kind":"signIn","occurredAt":"2026-12-23T12:52:35.058Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:52:37.810 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798030355063,"pageloadId":"3c0f51d5-3d14-464c-b6b1-7e5683125130","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5272,"path":"/app/dashboards/","elem…` | — |
| 14:53:05.870 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NbSk57ms","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T12:53:05.864Z","durationMs":25086}]}` | — |
| 14:53:05.871 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798030357454,"pageloadId":"73955b19-ed22-4711-bb16-653c4b8aa622","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/operations/calendar","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4916,"path":"/app/operations/calendar","element":"div.ant-modal-container>div.ant-modal-bod…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 14:52:32 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 14:52:29.561 — Failed to load resource: the server responded with a status of 400 ()
- 14:52:29.695 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/calendar
3. Спек `tests/e2e/253-operations-calendar-event.spec.ts`, проверка „an event goes through its form: refused empty, created, read back, shown, renamed, removed“ — стъпките:
4. Week, Work Week and Agenda show the event

**Скрийншоти**

![253-operations-calendar-event-1-shot-operations-calendar.png](./253-operations-calendar-event-1-shot-operations-calendar.png)
![253-operations-calendar-event-1-screenshot.png](./253-operations-calendar-event-1-screenshot.png)


---

Какво проверява спекът: 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
