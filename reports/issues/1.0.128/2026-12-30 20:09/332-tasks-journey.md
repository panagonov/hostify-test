# 332-tasks-journey — Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.131
- Спек: `tests/e2e/332-tasks-journey.spec.ts`
- Казуси: 2 от 4 проверки

## Казус 1: a task of our reservation: refused empty, created, read back, opened, edited, assigned, done; another cancelled; both removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the day 02-02-2027 in the calendar of due_date

expect(locator).toBeVisible() failed

Locator: locator('.ant-picker-dropdown:visible').last().locator('td[title="02-02-2027"], td[title="2027-02-02"]').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - the day 02-02-2027 in the calendar of due_date with timeout 10000ms
  - waiting for locator('.ant-picker-dropdown:visible').last().locator('td[title="02-02-2027"], td[title="2027-02-02"]').first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_our_reservation_refused_empty_created_read_back_opened_edited_assigned__trace.zip` · 25 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:12:48.826 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.829 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.833 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:12:48.837 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:12:48.850 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.853 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.858 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.865 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:48.872 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665161404,"pageloadId":"25ed7eff-2e5b-4139-b928-ad56f9528a7a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4596,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 23:12:49.298 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:49.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:49.304 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:49.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665161404,"pageloadId":"25ed7eff-2e5b-4139-b928-ad56f9528a7a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:12:49.312 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665168919,"pageloadId":"5aa3b272-3f4a-48c9-ac53-fb98b9fdba36","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:12:49.317 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:12:49.319 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:12:49.322 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:12:49.390 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9OGltl7_","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:12:48.904Z","durationMs":7501},{"kind":"signIn","occurredAt":"2026-12-30T21:12:48.904Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:13:00.631 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"aVRwJ_7X","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:12:52.686Z","durationMs":3814},{"kind":"signIn","occurredAt":"2026-12-30T21:12:52.686Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:13:00.633 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665172690,"pageloadId":"bb37f41b-e115-48ed-b5c3-1ad21482f1f4","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":7512,"path":"/app/dashboards/","elem…` | — |
| 23:14:10.510 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:14:10.510 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"FX6eeHX1","events":[{"kind":"recordView","occurredAt":"2026-12-30T21:14:05.486Z","route":"/app/operations/tasks/:id","index":"task","recordId":"oCzNyKIBwwV1_ahLd2Jh","durationMs":61553},{"kind":"tabOpen","occurredAt":"2026-12-30T21:14:05.642Z","route":"/app/operations/tasks/:id/info","index":"task","recordId":"oCzNyKIBwwV1_ahLd2Jh","target":"info"},{"kind":"tabOpen","occurredAt":"2026-12-3…` | — |
| 23:14:19.183 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"5toL9vHn","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:14:13.848Z","durationMs":3462},{"kind":"signIn","occurredAt":"2026-12-30T21:14:13.849Z","route":"/app/operations/tasks"}…` | — |
| 23:14:19.184 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665250388,"pageloadId":"309f7278-c8a8-4628-bc95-825fe4876411","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/operations/tasks","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3772,"path":"/app/operations/tasks","element":"div.navigator-info>span.navigator-description",…` | — |
| 23:15:00.350 | DELETE | `/api/guest?id=USzMyKIBwwV1_ahLP2LX` | 200 | 225 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:12:49 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of our reservation: refused empty, created, read back, opened, edited, assigned, done; another cancelled; both removed“ — стъпките:
4. an empty form is refused; the task is created through the form and read back
5. the task's record page opens with every tab
6. open the first record of the row (its link) — the item page
7. open the tab "info" of the item page
8. open the tab "auditLog" of the item page
9. the edit: critical and a day later

**Скрийншоти**

![332-tasks-journey-1-shot-tasks.png](./332-tasks-journey-1-shot-tasks.png)
![332-tasks-journey-1-shot-form-task.png](./332-tasks-journey-1-shot-form-task.png)
![332-tasks-journey-1-shot-item-task.png](./332-tasks-journey-1-shot-item-task.png)
![332-tasks-journey-1-shot-item-task-info.png](./332-tasks-journey-1-shot-item-task-info.png)
![332-tasks-journey-1-shot-item-task-auditLog.png](./332-tasks-journey-1-shot-item-task-auditLog.png)
![332-tasks-journey-1-screenshot.png](./332-tasks-journey-1-screenshot.png)


## Казус 2: a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/193cb765-dba2-4176-8a52-ecf730b0ea42.png
```
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/193cb765-dba2-4176-8a52-ecf730b0ea42.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_Standard_turnover_started_its_8_steps_done_photos_our_generated_pictur__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:15:27.434 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:15:27.435 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:15:27.446 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665319796,"pageloadId":"a785c29c-dca7-4b42-9cd3-c24e57374a1f","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4456,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":4978,"url":"https://next.h…` | — |
| 23:15:27.448 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.449 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.449 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.450 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.450 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.451 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.797 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.800 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.803 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.809 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665319796,"pageloadId":"a785c29c-dca7-4b42-9cd3-c24e57374a1f","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:15:27.815 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665327350,"pageloadId":"e31a054a-f5cb-4d3a-b63a-024c4ccccf5d","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:15:27.819 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:15:27.822 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:15:27.824 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:15:27.872 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"lrRnPJ_W","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:15:27.343Z","durationMs":7548},{"kind":"signIn","occurredAt":"2026-12-30T21:15:27.344Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:15:39.178 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LBN1aEyZ","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:15:30.998Z","durationMs":3663},{"kind":"signIn","occurredAt":"2026-12-30T21:15:30.998Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:15:39.178 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798665331002,"pageloadId":"08fcb5a7-b2d2-4ec5-b5f9-dc71ba79778b","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6956,"path":"/app/dashboards/","elem…` | — |
| 23:15:52.337 | GET | `/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/193cb765-dba2-4176-8a52-ecf730b0ea42.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:15:27 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks/9CzOyKIBwwV1_ahLrmIT/info#checklist
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed“ — стъпките:
4. Start: the task goes in progress
5. every step done: the photo where one is required, the answer where one is required, the tick
6. Complete: the task is done
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![332-tasks-journey-2-screenshot.png](./332-tasks-journey-2-screenshot.png)


---

Какво проверява спекът: 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
