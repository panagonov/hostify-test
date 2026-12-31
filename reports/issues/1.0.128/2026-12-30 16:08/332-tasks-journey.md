# 332-tasks-journey — Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата

- Пуск: 2026-12-30_16-08-27 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/332-tasks-journey.spec.ts`
- Казуси: 1 от 4 проверки

## Казус 1: a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/78687979-fdd4-47a1-9c69-4ad8f0f27cae.png
```
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/78687979-fdd4-47a1-9c69-4ad8f0f27cae.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_Standard_turnover_started_its_8_steps_done_photos_our_generated_pictur__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:11:40.679 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.693 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:11:40.698 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.698 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:11:40.699 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.699 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.721 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798650693236,"pageloadId":"262316e5-3df9-4407-8f0b-a2aa2067b242","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4196,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":4977,"url":"https://next.h…` | — |
| 19:11:40.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.726 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.868 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.880 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.884 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:40.890 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798650693236,"pageloadId":"262316e5-3df9-4407-8f0b-a2aa2067b242","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:11:40.905 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798650700568,"pageloadId":"b520fe03-0e9f-40e6-a10a-3b621004350a","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:11:40.907 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:11:40.910 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:11:40.913 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:11:41.050 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"UKBziob0","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:11:40.560Z","durationMs":7324},{"kind":"signIn","occurredAt":"2026-12-30T17:11:40.560Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:11:52.354 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"xXb3k9rA","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:11:44.056Z","durationMs":3504},{"kind":"signIn","occurredAt":"2026-12-30T17:11:44.056Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:11:52.357 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798650704061,"pageloadId":"08992839-5a3c-4865-9ad2-dc47f419bc95","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6476,"path":"/app/dashboards/","elem…` | — |
| 19:12:11.312 | GET | `/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/78687979-fdd4-47a1-9c69-4ad8f0f27cae.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:11:40, 19:11:41 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks/ISzvx6IBwwV1_ahLfSFe/info#checklist
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed“ — стъпките:
4. Start: the task goes in progress
5. every step done: the photo where one is required, the answer where one is required, the tick
6. Complete: the task is done
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![332-tasks-journey-1-screenshot.png](./332-tasks-journey-1-screenshot.png)


---

Какво проверява спекът: 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
