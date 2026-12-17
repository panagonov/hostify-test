# 332-tasks-journey — Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/332-tasks-journey.spec.ts`
- Казуси: 1 от 4 проверки

## Казус 1: a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 4 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/e756077d-95b9-4237-9178-d35efe010c33.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/a411c2b0-1f39-442c-84da-6a1f25fae1f6.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/38bef2b9-cc28-4cbf-9638-7796df3ad538.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/3234edc2-3846-4fdc-bc25-ae0536bba0fc.png
```
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/e756077d-95b9-4237-9178-d35efe010c33.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/a411c2b0-1f39-442c-84da-6a1f25fae1f6.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/38bef2b9-cc28-4cbf-9638-7796df3ad538.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/3234edc2-3846-4fdc-bc25-ae0536bba0fc.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_Standard_turnover_started_its_8_steps_done_photos_our_generated_pictur__trace.zip` · 23 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:42:19.865 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.871 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.884 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:42:19.889 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:42:19.892 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.895 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.897 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.902 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.905 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:19.908 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:20.229 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:42:20.232 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:42:20.234 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:20.343 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2QjaNGSr","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:42:19.856Z","durationMs":6750},{"kind":"signIn","occurredAt":"2026-12-16T17:42:19.857Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:42:24.533 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | 200 | 96 | — | — |
| 19:42:24.677 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"V5u5CRDR","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:42:23.479Z","durationMs":3563},{"kind":"signIn","occurredAt":"2026-12-16T17:42:23.479Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:42:33.316 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/e756077d-95b9-4237-9178-d35efe010c33.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:34.428 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/a411c2b0-1f39-442c-84da-6a1f25fae1f6.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:35.032 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/a411c2b0-1f39-442c-84da-6a1f25fae1f6.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:35.565 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/38bef2b9-cc28-4cbf-9638-7796df3ad538.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:36.307 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/38bef2b9-cc28-4cbf-9638-7796df3ad538.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:39.988 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/3234edc2-3846-4fdc-bc25-ae0536bba0fc.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:42:40.752 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/3234edc2-3846-4fdc-bc25-ae0536bba0fc.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:42:20 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks/_BHyf6IBUPaxmUxWi9tT/info#checklist
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed“ — стъпките:
4. Start: the task goes in progress
5. every step done: the photo where one is required, the answer where one is required, the tick
6. Complete: the task is done
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![332-tasks-journey-1-screenshot.png](./332-tasks-journey-1-screenshot.png)


---

Какво проверява спекът: 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
