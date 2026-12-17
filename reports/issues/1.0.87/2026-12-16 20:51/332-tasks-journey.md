# 332-tasks-journey — Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/332-tasks-journey.spec.ts`
- Казуси: 1 от 4 проверки

## Казус 1: a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 4 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/031eb583-e32e-433f-b0cd-43a35bddb956.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/d8340062-7bc4-4da5-82d0-3cea2d5c315b.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/2bccfe17-b28a-4ca5-b079-c7fcc2b91bb6.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/74671600-1fc6-4385-8110-18cd6525b6ff.png
```
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/031eb583-e32e-433f-b0cd-43a35bddb956.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/d8340062-7bc4-4da5-82d0-3cea2d5c315b.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/2bccfe17-b28a-4ca5-b079-c7fcc2b91bb6.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://aws-hostify-public.s3.eu-central-1.amazonaws.com/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/74671600-1fc6-4385-8110-18cd6525b6ff.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_Standard_turnover_started_its_8_steps_done_photos_our_generated_pictur__trace.zip` · 24 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:59:01.592 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.597 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.601 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:59:01.603 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:01.606 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.610 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.612 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.648 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.655 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.910 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:01.915 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:01.921 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:02.002 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"c_Ojkhgo","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:59:01.580Z","durationMs":6432},{"kind":"signIn","occurredAt":"2026-12-16T20:59:01.581Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:59:06.405 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:06.431 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"pYv1YP4i","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:59:05.278Z","durationMs":3669},{"kind":"signIn","occurredAt":"2026-12-16T20:59:05.278Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:59:14.304 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/031eb583-e32e-433f-b0cd-43a35bddb956.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:14.999 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/031eb583-e32e-433f-b0cd-43a35bddb956.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:15.512 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/d8340062-7bc4-4da5-82d0-3cea2d5c315b.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:16.210 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/d8340062-7bc4-4da5-82d0-3cea2d5c315b.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:16.705 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/2bccfe17-b28a-4ca5-b079-c7fcc2b91bb6.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:17.341 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/2bccfe17-b28a-4ca5-b079-c7fcc2b91bb6.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:20.830 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/74671600-1fc6-4385-8110-18cd6525b6ff.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 22:59:21.377 | GET | `/public/f2b3ad65-0d9a-4992-929c-3abe4823df98/74671600-1fc6-4385-8110-18cd6525b6ff.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:59:01 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks/HBGmgKIBUPaxmUxWnvQv/info#checklist
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed“ — стъпките:
4. Start: the task goes in progress
5. every step done: the photo where one is required, the answer where one is required, the tick
6. Complete: the task is done
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![332-tasks-journey-1-screenshot.png](./332-tasks-journey-1-screenshot.png)


---

Какво проверява спекът: 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
