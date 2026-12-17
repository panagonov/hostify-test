# 253-operations-calendar-event — Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара, редакция на името, изтриване; без участници и наблюдатели (никакви имейли)

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/253-operations-calendar-event.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: an event goes through its form: refused empty, created, read back, shown, renamed, removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the view Month

expect(locator).toHaveAttribute(expected) failed

Locator:  locator('.ant-select-content[title="Day"], .ant-select-content[title="Week"], .ant-select-content[title="Work Week"], .ant-select-content[title="Month"], .ant-select-content[title="Agenda"]').first()
Expected: "Month"
Received: "Day"
Timeout:  15000ms

Call log:
  - the view Month with timeout 15000ms
  - waiting for locator('.ant-select-content[title="Day"], .ant-select-content[title="Week"], .ant-select-content[title="Work Week"], .ant-select-content[title="Month"], .ant-select-content[title="Agenda"]').first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `253_an_event_goes_through_its_form_refused_empty_created_read_back_shown_renamed_rem__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:32:47.825 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.828 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.832 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:32:47.836 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:47.840 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.842 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.848 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.851 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.853 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:47.857 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:48.161 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:48.165 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:48.169 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:48.274 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"knva-Ufe","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:32:47.816Z","durationMs":7199},{"kind":"signIn","occurredAt":"2026-12-16T17:32:47.816Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:32:52.971 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:52.975 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"EVerkbI_","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:32:51.193Z","durationMs":3352},{"kind":"signIn","occurredAt":"2026-12-16T17:32:51.193Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:33:15.557 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-7c_JgrA","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T17:33:15.552Z","durationMs":18727}]}` | — |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:32:48, 19:32:52 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/calendar
3. Спек `tests/e2e/253-operations-calendar-event.spec.ts`, проверка „an event goes through its form: refused empty, created, read back, shown, renamed, removed“.

**Скрийншоти**

![253-operations-calendar-event-1-shot-operations-calendar.png](./253-operations-calendar-event-1-shot-operations-calendar.png)
![253-operations-calendar-event-1-screenshot.png](./253-operations-calendar-event-1-screenshot.png)


---

Какво проверява спекът: 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
