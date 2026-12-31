# 100-settings-users — Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола

- Пуск: 2026-12-29_17-36-11 · Приложение: https://next.hostify.com · Версия: 1.0.123
- Спек: `tests/e2e/100-settings-users.spec.ts`
- Казуси: 1 от 8 проверки

## Казус 1: every column sorts and filters; the item page of a user opens with its tabs

_Нов в този пуск._

**Какво се обърка**

```
Error: the record page is white, not grey

expect(received).toBe(expected) // Object.is equality

Expected: "rgb(255, 255, 255)"
Received: "rgba(255, 255, 255, 0.52)"
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: the record's tabs have no background of their own

expect(received).toBe(expected) // Object.is equality

Expected: "rgba(0, 0, 0, 0)"
Received: "rgb(255, 255, 255)"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `100_every_column_sorts_and_filters_the_item_page_of_a_user_opens_with_its_tabs__trace.zip` · 24 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:48:25.449 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.454 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.457 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:48:25.463 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:48:25.467 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.473 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.477 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.481 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798562897797,"pageloadId":"57eb7f04-96c3-40b2-89c5-366f692c8ae3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4548,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 18:48:25.852 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.855 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.859 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:25.862 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798562897797,"pageloadId":"57eb7f04-96c3-40b2-89c5-366f692c8ae3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 18:48:25.865 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798562905543,"pageloadId":"6a86db1c-d4eb-49b9-8718-fc69320af2de","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 18:48:25.869 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:48:25.876 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:48:25.879 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:48:26.101 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Mn5sskH5","context":{"platform":"desktop","appVersion":"1.0.123","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T16:48:25.529Z","durationMs":7733},{"kind":"signIn","occurredAt":"2026-12-29T16:48:25.530Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:48:38.783 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"njJv4Y0V","context":{"platform":"desktop","appVersion":"1.0.123","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T16:48:29.590Z","durationMs":4090},{"kind":"signIn","occurredAt":"2026-12-29T16:48:29.590Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:48:38.785 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798562909594,"pageloadId":"0386fecf-05c1-45ad-a15f-ffa0b1a6d450","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":9868,"path":"/app/dashboards/","elem…` | — |
| 18:49:30.228 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-akWTM4N","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T16:49:23.949Z","route":"/app/settings/users","index":"user","query":{"page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-29T16:49:30.205Z","durationMs":48025}]}` | — |
| 18:49:30.228 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:49:49.029 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:49:49.030 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"yLaTnVq9","events":[{"kind":"tabOpen","occurredAt":"2026-12-29T16:49:44.262Z","route":"/app/settings/users/:id/info","index":"user","recordId":"f817e71a-3f66-4ed9-87b8-9de569591ced","target":"Assistant journal"},{"kind":"tabOpen","occurredAt":"2026-12-29T16:49:46.988Z","route":"/app/settings/users/:id/assistantJournal","index":"user","recordId":"f817e71a-3f66-4ed9-87b8-9de569591ced","targe…` | — |

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 18:48:25 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/users
3. Спек `tests/e2e/100-settings-users.spec.ts`, проверка „every column sorts and filters; the item page of a user opens with its tabs“ — стъпките:
4. every column has a header and the actions column is the last one
5. sort the column "Name" ascending (click its header)
6. sort the column "Name" descending (click its header)
7. filter the column "Name" by "Valentina" (its filter icon), then Clear all
8. filter the column "Email" by "valentina.rojas" (its filter icon), then Clear all
9. filter the column "Role" by "Supervisor" (its filter icon), then Clear all
10. sort the column "Listing scope mode" ascending (click its header)
11. sort the column "Listing scope mode" descending (click its header)
12. filter the column "Listing scope mode" by "All" (its filter icon), then Clear all
13. sort the column "Last login at" ascending (click its header)
14. sort the column "Last login at" descending (click its header)
15. sort the column "User status" ascending (click its header)
16. sort the column "User status" descending (click its header)
17. filter the column "User status" by "Invited" (its filter icon), then Clear all
18. open the first record of the row (its link) — the item page
19. the record page looks like a record page: head, white page, the tabs of the grid
20. open the tab "info" of the item page
21. open the tab "assistantJournal" of the item page
22. open the tab "auditLog" of the item page

**Скрийншоти**

![100-settings-users-1-shot-item-user.png](./100-settings-users-1-shot-item-user.png)
![100-settings-users-1-shot-item-user-info.png](./100-settings-users-1-shot-item-user-info.png)
![100-settings-users-1-shot-item-user-assistantJournal.png](./100-settings-users-1-shot-item-user-assistantJournal.png)
![100-settings-users-1-shot-item-user-auditLog.png](./100-settings-users-1-shot-item-user-auditLog.png)
![100-settings-users-1-screenshot.png](./100-settings-users-1-screenshot.png)


---

Какво проверява спекът: The listing scope field of the user form — "Scope" until 1.0.25, "Listing scope mode" on 1.0.26 (calm look 2026-11-24; QA-462/464).
