# 333-tasks-links — Tasks — задача на наша обява и резервация (API): вижда се в таба Tasks на резервацията, на Housekeeping (утре), в Operations calendar (утре), в Calendar, в Task dashboard и в My tasks на отговорника (QA Housekeeper); booking agent няма My tasks

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/333-tasks-links.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a task of our reservation on the reservation, the board, the calendars, the dashboard and My tasks

_Нов в този пуск._

**Какво се обърка**

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /^\s*Today\s*$/ })
    - locator resolved to <button disabled type="button" class="ant-btn css-ry7cab css-var-_r_5_ ant-btn-default ant-btn-color-default ant-btn-variant-outlined ant-btn-compact-item">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying
    - locator resolved to <button disabled type="button" class="ant-btn css-ry7cab css-var-_r_5_ ant-btn-default ant-btn-color-default ant-btn-variant-outlined ant-btn-compact-item">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `333_a_task_of_our_reservation_on_the_reservation_the_board_the_calendars_the_dashboa__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:44:35.937 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.940 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.944 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:44:35.948 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:35.952 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.956 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.962 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.967 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.973 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:35.977 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:36.221 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:36.232 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:36.237 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:36.306 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"v5ZoeM4b","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:44:35.923Z","durationMs":6559},{"kind":"signIn","occurredAt":"2026-12-16T17:44:35.924Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:44:41.245 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:41.252 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Iv_ra0jV","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:44:39.452Z","durationMs":3477},{"kind":"signIn","occurredAt":"2026-12-16T17:44:39.452Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:44:50.598 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0U70hD3K","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:44:45.301Z","durationMs":4841},{"kind":"signIn","occurredAt":"2026-12-16T17:44:45.301Z","route":"/app/reservationsMenu/re…` | — |
| 19:44:56.582 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tE0V-a7L","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:44:53.690Z","durationMs":3183},{"kind":"signIn","occurredAt":"2026-12-16T17:44:53.690Z","route":"/app/operations/housekee…` | — |
| 19:45:22.726 | DELETE | `/api/guest?id=MhH0f6IBUPaxmUxWj9x5` | 200 | 170 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-reservation\",\"doc_count\":1}]"}` |
| 19:45:23.921 | DELETE | `/api/listing?id=a44cb4b5-27ce-4c4a-b633-8cca659875b7` | 200 | 152 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":2},{\"key\":\"hostify-cal_reservation\",\"doc_count\":1},{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-hostify_billing_item\",\"doc_count\":1},{\"key\":\"hostify-reservation_night\",\"doc_count\":381},{\"key\":\"hostify1-monthly_view\",\"doc_count\":…` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:44:36, 19:44:41 — презареждане на страницата.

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
