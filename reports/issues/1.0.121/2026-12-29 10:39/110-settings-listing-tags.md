# 110-settings-listing-tags — Settings › Listing tags: форма, записи през формата, редакция и изтриване, сортиране и филтър по колони, табове, права по роли, броене

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/110-settings-listing-tags.spec.ts`
- Казуси: 1 от 14 проверки

## Казус 1: every column sorts and filters; the item page opens with its tabs

_Нов в този пуск._

**Какво се обърка**

```
Error: the record page is white, not grey

expect(received).toBe(expected) // Object.is equality

Expected: "rgb(255, 255, 255)"
Received: "rgba(255, 255, 255, 0.52)"
```

**Още 2 грешк(и) в същата проверка (меки)**

```
Error: the record's active tab is underlined like the grid's

expect(received).toBe(expected) // Object.is equality

Expected: "rgb(22, 127, 252) 2px"
Received: "rgb(11, 92, 208) 2px"
```
```
Error: the record's tabs have no background of their own

expect(received).toBe(expected) // Object.is equality

Expected: "rgba(0, 0, 0, 0)"
Received: "rgb(255, 255, 255)"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `110_every_column_sorts_and_filters_the_item_page_opens_with_its_tabs__trace.zip` · 22 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:26:28.508 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.510 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.519 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:26:28.525 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:26:28.528 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.530 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.534 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.538 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.545 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543581979,"pageloadId":"f1b3fbd2-7ff5-491d-ba6a-c33e9986ddc8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3708,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":4675,"url":"https://next.h…` | — |
| 13:26:28.783 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.787 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.792 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.795 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543581979,"pageloadId":"f1b3fbd2-7ff5-491d-ba6a-c33e9986ddc8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 13:26:28.798 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543588579,"pageloadId":"f09101d3-c1a1-4650-89ea-e70e294d1d6f","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:26:28.802 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:26:28.807 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:26:28.810 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:28.981 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"V1dLRo21","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T11:26:28.567Z","durationMs":6589},{"kind":"signIn","occurredAt":"2026-12-29T11:26:28.567Z","route":"/app/"},{"kind":"pageOp…` | — |
| 13:26:38.172 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2Mb9Q1nh","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T11:26:31.724Z","durationMs":3174},{"kind":"signIn","occurredAt":"2026-12-29T11:26:31.724Z","route":"/app/"},{"kind":"pageOp…` | — |
| 13:26:38.174 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543591728,"pageloadId":"776e0d49-de0e-4770-bb7a-d4ee30c59773","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5220,"path":"/app/dashboards/","elem…` | — |
| 13:27:06.352 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"YJvGKB_d","events":[{"kind":"tabOpen","occurredAt":"2026-12-29T11:27:03.760Z","route":"/app/settings/listingTags/:id/info","index":"listingTag","recordId":"pGGMwaIBdjuH7G_t6iAY","target":"Info"},{"kind":"tabOpen","occurredAt":"2026-12-29T11:27:04.643Z","route":"/app/settings/listingTags/:id/info","index":"listingTag","recordId":"pGGMwaIBdjuH7G_t6iAY","target":"Audit log"},{"kind":"sessionE…` | — |
| 13:27:06.353 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 13:26:28 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/listingTags
3. Спек `tests/e2e/110-settings-listing-tags.spec.ts`, проверка „every column sorts and filters; the item page opens with its tabs“ — стъпките:
4. every column has a header and the actions column is the last one
5. sort the column "Tag" ascending (click its header)
6. sort the column "Tag" descending (click its header)
7. filter the column "Tag" by "Workation" (its filter icon), then Clear all
8. sort the column "Active" ascending (click its header)
9. sort the column "Active" descending (click its header)
10. filter the column "Active" by "Yes" (its filter icon), then Clear all
11. sort the column "Date created" ascending (click its header)
12. sort the column "Date created" descending (click its header)
13. filter the column "Date created" by "2026" (its filter icon), then Clear all
14. open the first record of the row (its link) — the item page
15. the record page looks like a record page: head, white page, the tabs of the grid
16. open the tab "info" of the item page
17. open the tab "auditLog" of the item page

**Скрийншоти**

![110-settings-listing-tags-1-shot-item-listingTag.png](./110-settings-listing-tags-1-shot-item-listingTag.png)
![110-settings-listing-tags-1-shot-item-listingTag-info.png](./110-settings-listing-tags-1-shot-item-listingTag-info.png)
![110-settings-listing-tags-1-shot-item-listingTag-auditLog.png](./110-settings-listing-tags-1-shot-item-listingTag-auditLog.png)
![110-settings-listing-tags-1-screenshot.png](./110-settings-listing-tags-1-screenshot.png)


---

Какво проверява спекът: 110 — Settings › Listing tags: the first master-data page, and the TEMPLATE of a page spec.
