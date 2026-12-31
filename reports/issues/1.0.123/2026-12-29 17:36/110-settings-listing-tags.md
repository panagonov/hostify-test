# 110-settings-listing-tags — Settings › Listing tags: форма, записи през формата, редакция и изтриване, сортиране и филтър по колони, табове, права по роли, броене

- Пуск: 2026-12-29_17-36-11 · Приложение: https://next.hostify.com · Версия: 1.0.123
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
| 19:44:12.582 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:44:12.582 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:12.588 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798566245180,"pageloadId":"7e76baf9-b80f-455b-866e-591c43622b76","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4788,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 19:44:12.595 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.596 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.596 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.602 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.603 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.603 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.879 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.884 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.887 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:12.899 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798566245180,"pageloadId":"7e76baf9-b80f-455b-866e-591c43622b76","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:44:12.904 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798566252501,"pageloadId":"a9bcfe79-3fa6-49f9-acd1-96c9441ee663","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:44:12.908 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:12.911 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:44:12.917 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:44:13.142 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"HtpX0pkv","context":{"platform":"desktop","appVersion":"1.0.123","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T17:44:12.490Z","durationMs":7311},{"kind":"signIn","occurredAt":"2026-12-29T17:44:12.490Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:44:25.345 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Uh1PFYyd","context":{"platform":"desktop","appVersion":"1.0.123","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T17:44:16.444Z","durationMs":3965},{"kind":"signIn","occurredAt":"2026-12-29T17:44:16.444Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:44:25.346 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798566256448,"pageloadId":"7ecdf991-8754-4f47-a744-b7e9b315fe8e","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":7648,"path":"/app/dashboards/","elem…` | — |
| 19:45:01.782 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"uJ23BaZO","events":[{"kind":"tabOpen","occurredAt":"2026-12-29T17:44:59.832Z","route":"/app/settings/listingTags/:id/info","index":"listingTag","recordId":"CmHmwqIBdjuH7G_tu4JR","target":"Audit log"},{"kind":"sessionEnd","occurredAt":"2026-12-29T17:45:01.770Z","durationMs":32883}]}` | — |
| 19:45:01.783 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:44:12 — презареждане на страницата.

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
