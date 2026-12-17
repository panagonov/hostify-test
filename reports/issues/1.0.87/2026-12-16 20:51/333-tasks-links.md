# 333-tasks-links — Tasks — задача на наша обява и резервация (API): вижда се в таба Tasks на резервацията, на Housekeeping (утре), в Operations calendar (утре), в Calendar, в Task dashboard и в My tasks на отговорника (QA Housekeeper); booking agent няма My tasks

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/333-tasks-links.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a task of our reservation on the reservation, the board, the calendars, the dashboard and My tasks

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /^\s*Today\s*$/ })
    - locator resolved to <button disabled type="button" class="ant-btn css-ry7cab css-var-_r_5_ ant-btn-default ant-btn-color-default ant-btn-variant-outlined ant-btn-compact-item">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is not enabled
  - retrying click action
    2 × waiting for element to be visible, enabled and stable
    - element was detached from the DOM, retrying
      - locator resolved to <button disabled type="button" class="ant-btn css-ry7cab css-var-_r_5_ ant-btn-default ant-btn-color-default ant-btn-variant-outlined ant-btn-compact-item">…</button>
    - attempting click action
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `333_a_task_of_our_reservation_on_the_reservation_the_board_the_calendars_the_dashboa__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:01:23.038 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.041 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.046 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:01:23.049 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:01:23.056 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.062 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.066 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.070 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.074 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.078 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.395 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:01:23.398 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:01:23.401 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:01:23.511 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"GuEuwbeW","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:01:23.028Z","durationMs":6777},{"kind":"signIn","occurredAt":"2026-12-16T21:01:23.028Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:01:27.811 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"DhDElgvJ","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:01:26.844Z","durationMs":3747},{"kind":"signIn","occurredAt":"2026-12-16T21:01:26.844Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:01:37.365 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"txdMtN5h","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:01:32.018Z","durationMs":4447},{"kind":"signIn","occurredAt":"2026-12-16T21:01:32.018Z","route":"/app/reservationsMenu/re…` | — |
| 23:01:43.819 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"4W0f1Yv7","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:01:40.572Z","durationMs":3398},{"kind":"signIn","occurredAt":"2026-12-16T21:01:40.572Z","route":"/app/operations/housekee…` | — |
| 23:02:09.375 | DELETE | `/api/guest?id=UBGogKIBUPaxmUxWuvRP` | 200 | 101 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-reservation\",\"doc_count\":1}]"}` |
| 23:02:10.447 | DELETE | `/api/listing?id=0112c446-3d7d-4051-8e5f-4b29c37034ee` | 200 | 145 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-cal_reservation\",\"doc_count\":1},{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-hostify_billing_item\",\"doc_count\":1},{\"key\":\"hostify-reservation_night\",\"doc_count\":381},{\"key\":\"hostify1-monthly_view\",\"doc_count\":…` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:01:23 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/calendar
3. Спек `tests/e2e/333-tasks-links.spec.ts`, проверка „a task of our reservation on the reservation, the board, the calendars, the dashboard and My tasks“ — стъпките:
4. the reservation's Tasks tab lists the task
5. Housekeeping, tomorrow: our listing's departure with the task
6. Operations calendar on tomorrow shows the task

**Скрийншоти**

![333-tasks-links-1-shot-reservation-tasks.png](./333-tasks-links-1-shot-reservation-tasks.png)
![333-tasks-links-1-shot-housekeepingBoard-tomorrow.png](./333-tasks-links-1-shot-housekeepingBoard-tomorrow.png)
![333-tasks-links-1-screenshot.png](./333-tasks-links-1-screenshot.png)


---

Какво проверява спекът: 333 — a task of our listing and reservation, where it should be seen: the reservation's Tasks tab, the Housekeeping
