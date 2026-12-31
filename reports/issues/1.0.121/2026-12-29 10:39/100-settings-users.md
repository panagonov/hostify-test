# 100-settings-users — Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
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
- конзола: блокирана, очаквана — рамката на бутона на Google (QA-577): Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The v
- конзола: блокирана, очаквана — докладът CSP на рамката на Google (QA-577): net::ERR_BLOCKED_BY_ORB — `https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `100_every_column_sorts_and_filters_the_item_page_of_a_user_opens_with_its_tabs__trace.zip` · 26 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:20:53.358 | POST | `/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | `{"csp-report":{"document-uri":"https://accounts.google.com/","referrer":"","violated-directive":"frame-ancestors","effective-directive":"frame-ancestors","original-policy":"frame-ancestors 'self';report-uri https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1","disposition":"report","blocked-uri":"https://accounts.google.com/","status-code":200,"script-sample":""}}` | — |
| 12:20:56.631 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.651 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.663 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:20:56.667 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:20:56.695 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.708 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.721 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.725 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.730 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539646869,"pageloadId":"13331ac7-7df7-44ed-a864-2f7a14dbed39","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":6516,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 12:20:56.761 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.774 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.790 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:56.803 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539646869,"pageloadId":"13331ac7-7df7-44ed-a864-2f7a14dbed39","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 12:20:56.824 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539656800,"pageloadId":"45241917-02ef-49d6-b776-c17940dddfb0","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 12:20:56.840 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:20:56.905 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:20:57.222 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:20:57.542 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"TXG4ptKW","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T10:20:56.770Z","durationMs":9902},{"kind":"signIn","occurredAt":"2026-12-29T10:20:56.770Z","route":"/app/"},{"kind":"pageOp…` | — |
| 12:21:06.759 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 12:21:07.086 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gkQb9LQD","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T10:21:02.976Z","durationMs":6270},{"kind":"signIn","occurredAt":"2026-12-29T10:21:02.976Z","route":"/app/"},{"kind":"pageOp…` | — |
| 12:21:07.086 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539662986,"pageloadId":"bc3985b0-f26f-4146-b8e3-376a4fe89068","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6844,"path":"/app/dashboards/","elem…` | — |
| 12:22:30.153 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"q4tOxpgy","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T10:22:30.141Z","durationMs":77299}]}` | — |
| 12:22:30.167 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539666789,"pageloadId":"962de922-61a2-44f4-b78a-67f6e5308c2b","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/settings/users","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":10040,"path":"/app/settings/users","element":"div.ant-modal-container>div.ant-modal-body>div.ant…` | — |
| 12:22:54.150 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:22:54.151 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"yCmItoBg","events":[{"kind":"tabOpen","occurredAt":"2026-12-29T10:22:47.371Z","route":"/app/settings/users/:id/info","index":"user","recordId":"f817e71a-3f66-4ed9-87b8-9de569591ced","target":"Info"},{"kind":"tabOpen","occurredAt":"2026-12-29T10:22:48.700Z","route":"/app/settings/users/:id/info","index":"user","recordId":"f817e71a-3f66-4ed9-87b8-9de569591ced","target":"Assistant journal"},{…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 12:20:57 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 12:20:53.338 — Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The violation has been logged, but no further action has been tak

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
