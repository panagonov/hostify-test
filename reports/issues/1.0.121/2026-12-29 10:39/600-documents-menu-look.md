# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/600-documents-menu-look.spec.ts`
- Казуси: 5 от 6 проверки

## Казус 1: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: rows after filtering "File size" by "13KB" (a value of the first row)

expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 181 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:01:58.502 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549309246,"pageloadId":"ec7b3803-a1dd-4ffb-b20a-77402f8ece23","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4316,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 15:01:58.502 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:01:58.503 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:01:58.509 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.510 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.510 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.511 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.527 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.528 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.641 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.644 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.649 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.654 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549309246,"pageloadId":"ec7b3803-a1dd-4ffb-b20a-77402f8ece23","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:01:58.657 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549318389,"pageloadId":"1edb88af-2144-4fbb-b02d-ae17b1d76370","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:01:58.665 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:01:58.675 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:01:58.679 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:58.832 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BxPMnHE0","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:01:58.382Z","durationMs":9137},{"kind":"signIn","occurredAt":"2026-12-29T13:01:58.382Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:02:24.707 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1457 | — | — |
| 15:02:24.711 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1580 | — | — |
| 15:02:24.715 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1888 | — | — |
| 15:02:24.717 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1773 | — | — |
| 15:02:24.721 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1445 | — | — |
| 15:02:24.725 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1646 | — | — |
| 15:02:24.729 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 2044 | — | — |
| 15:02:24.734 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 2048 | — | — |
| 15:02:24.739 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2135 | — | — |
| 15:02:24.744 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2227 | — | — |
| 15:02:24.752 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 3724 | — | — |
| 15:02:24.756 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3626 | — | — |
| 15:02:24.763 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3924 | — | — |
| 15:02:24.767 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 4371 | — | — |
| 15:02:24.771 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 4206 | — | — |
| 15:02:24.774 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 4138 | — | — |
| 15:02:24.779 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90016.jpg` | 404 | 3814 | — | — |
| 15:02:24.783 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90001.jpg` | 404 | 4418 | — | — |
| 15:02:24.786 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90002.jpg` | 404 | 4503 | — | — |
| 15:02:24.790 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90003.jpg` | 404 | 3993 | — | — |
| 15:02:27.671 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 3402 | — | — |
| 15:02:27.672 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 3030 | — | — |

… и още 141 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:01:58 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:02:26.335 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.335 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.340 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.508 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.574 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.643 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.911 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.914 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:26.925 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:27.122 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.394 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.526 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.612 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.709 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.788 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.932 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:28.985 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:29.164 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:29.229 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:29.311 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:30.767 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.079 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.081 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.104 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.127 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.251 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.359 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.408 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.598 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:31.640 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.036 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.329 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.338 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.354 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.576 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.846 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.859 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.877 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.882 — Failed to load resource: the server responded with a status of 404 ()
- 15:02:33.944 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents/documentUpload
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written“ — стъпките:
4. the menu: Other features › Documents holds the ten pages
5. documents: opens through the menu and is looked at
6. documentExpectations: opens through the menu and is looked at
7. every column has a header and the actions column is the last one
8. documentErrorReports: opens through the menu and is looked at
9. every column has a header and the actions column is the last one
10. filesAndFolders: opens through the menu and is looked at
11. every column has a header and the actions column is the last one
12. sort the column "Name" ascending (click its header)
13. sort the column "Name" descending (click its header)
14. filter the column "Name" by "90005.pdf" (its filter icon), then Clear all
15. sort the column "File size" ascending (click its header)
16. sort the column "File size" descending (click its header)
17. filter the column "File size" by "13KB" (its filter icon), then Clear all
18. sort the column "Date created" ascending (click its header)
19. sort the column "Date created" descending (click its header)
20. filter the column "Date created" by "202609:48" (its filter icon), then Clear all
21. sort the column "Date updated" ascending (click its header)
22. sort the column "Date updated" descending (click its header)
23. filter the column "Date updated" by "202609:48" (its filter icon), then Clear all
24. contracts: opens through the menu and is looked at
25. contractLifecycle: opens through the menu and is looked at
26. contractStatuses: opens through the menu and is looked at
27. every column has a header and the actions column is the last one
28. sort the column "Parent item" ascending (click its header)
29. sort the column "Parent item" descending (click its header)
30. sort the column "Name" ascending (click its header)
31. sort the column "Name" descending (click its header)
32. filter the column "Name" by "Terminated" (its filter icon), then Clear all
33. sort the column "Active" ascending (click its header)
34. sort the column "Active" descending (click its header)
35. sort the column "Required" ascending (click its header)
36. sort the column "Required" descending (click its header)
37. contractStatuses: the filter „active“ offers Yes and No, and Yes leaves only Yes
38. contractStatuses: the filter „required“ offers Yes and No, and Yes leaves only Yes
39. documentCategories: opens through the menu and is looked at
40. every column has a header and the actions column is the last one
41. sort the column "Name" ascending (click its header)
42. sort the column "Name" descending (click its header)
43. filter the column "Name" by "order" (its filter icon), then Clear all
44. filter the column "Parent item" by "Vendor" (its filter icon), then Clear all
45. sort the column "Is contract" ascending (click its header)
46. sort the column "Is contract" descending (click its header)
47. sort the column "Active" ascending (click its header)
48. sort the column "Active" descending (click its header)
49. documentCategories: the filter „isContract“ offers Yes and No, and Yes leaves only Yes
50. documentCategories: the filter „active“ offers Yes and No, and Yes leaves only Yes
51. documentCustomFields: opens through the menu and is looked at
52. every column has a header and the actions column is the last one
53. sort the column "Name" ascending (click its header)
54. sort the column "Name" descending (click its header)
55. filter the column "Name" by "ΑΤΑΚ" (its filter icon), then Clear all
56. sort the column "Field type" ascending (click its header)
57. sort the column "Field type" descending (click its header)
58. sort the column "Index" ascending (click its header)
59. sort the column "Index" descending (click its header)
60. sort the column "Required" ascending (click its header)
61. sort the column "Required" descending (click its header)
62. sort the column "Show as list column" ascending (click its header)
63. sort the column "Show as list column" descending (click its header)
64. sort the column "Inherit to child listings" ascending (click its header)
65. sort the column "Inherit to child listings" descending (click its header)
66. sort the column "Date created" ascending (click its header)
67. sort the column "Date created" descending (click its header)
68. filter the column "Date created" by "2026" (its filter icon), then Clear all
69. documentCustomFields: the filter „required“ offers Yes and No, and Yes leaves only Yes
70. documentRelations: opens through the menu and is looked at
71. every column has a header and the actions column is the last one
72. Add documents: the drop zone is there; Browse files and Upload folder are read, never pressed (the AI credit)
73. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-1-_shot-documents-documents.png](./600-documents-menu-look-1-_shot-documents-documents.png)
![600-documents-menu-look-1-_shot-documents-documentExpectations.png](./600-documents-menu-look-1-_shot-documents-documentExpectations.png)
![600-documents-menu-look-1-_shot-documents-documentErrorReports.png](./600-documents-menu-look-1-_shot-documents-documentErrorReports.png)
![600-documents-menu-look-1-_shot-documents-filesAndFolders.png](./600-documents-menu-look-1-_shot-documents-filesAndFolders.png)
![600-documents-menu-look-1-_shot-documents-contracts.png](./600-documents-menu-look-1-_shot-documents-contracts.png)
![600-documents-menu-look-1-_shot-documents-contractLifecycle.png](./600-documents-menu-look-1-_shot-documents-contractLifecycle.png)
![600-documents-menu-look-1-_shot-documents-contractStatuses.png](./600-documents-menu-look-1-_shot-documents-contractStatuses.png)
![600-documents-menu-look-1-_shot-documents-documentCategories.png](./600-documents-menu-look-1-_shot-documents-documentCategories.png)
![600-documents-menu-look-1-_shot-documents-documentCustomFields.png](./600-documents-menu-look-1-_shot-documents-documentCustomFields.png)
![600-documents-menu-look-1-_shot-documents-documentRelations.png](./600-documents-menu-look-1-_shot-documents-documentRelations.png)
![600-documents-menu-look-1-_shot-documents-upload.png](./600-documents-menu-look-1-_shot-documents-upload.png)
![600-documents-menu-look-1-_screenshot.png](./600-documents-menu-look-1-_screenshot.png)


## Казус 2: manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
```
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_manager_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_ones__trace.zip` · 118 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:05:36.922 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.925 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.929 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:05:36.932 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:05:36.938 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.941 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.946 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.949 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:36.972 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549530230,"pageloadId":"7d42bf75-f348-4d96-a52c-cdfa1378a4bf","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4168,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 15:05:37.222 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:37.226 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:37.230 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:37.233 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549530230,"pageloadId":"7d42bf75-f348-4d96-a52c-cdfa1378a4bf","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:05:37.238 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549536993,"pageloadId":"b840ce8c-b7af-4fb4-b2e1-119ba46e0784","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:05:37.243 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:05:37.246 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:05:37.249 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:05:37.414 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tDhpS9By","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:05:36.986Z","durationMs":6757},{"kind":"signIn","occurredAt":"2026-12-29T13:05:36.986Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:05:50.652 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nPuiMhFf","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:05:50.641Z","durationMs":10455}]}` | — |
| 15:05:50.663 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549540263,"pageloadId":"3b48633b-cce2-4370-a7ea-23279a0ea347","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5088,"path":"/app/dashboards/","elem…` | — |
| 15:06:13.327 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-74fqXid","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:06:13.306Z","durationMs":18921}]}` | — |
| 15:06:13.328 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:06:35.598 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"P9TE-uMa","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:06:35.584Z","durationMs":18740}]}` | — |
| 15:06:35.599 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:06:57.964 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Mx4M9ca-","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:06:57.952Z","durationMs":18734}]}` | — |
| 15:06:57.965 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:07:04.684 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1348 | — | — |
| 15:07:04.687 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1480 | — | — |
| 15:07:04.692 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 4093 | — | — |
| 15:07:04.702 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1523 | — | — |
| 15:07:04.709 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1633 | — | — |
| 15:07:04.714 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1834 | — | — |
| 15:07:04.718 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1721 | — | — |
| 15:07:04.722 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2224 | — | — |
| 15:07:04.727 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1929 | — | — |
| 15:07:04.734 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2213 | — | — |
| 15:07:04.737 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 1996 | — | — |
| 15:07:04.741 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3721 | — | — |
| 15:07:04.745 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3635 | — | — |
| 15:07:04.749 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3796 | — | — |

… и още 78 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:05:37 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:07:06.038 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.174 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.233 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.345 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.443 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.553 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.663 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.738 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.954 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:06.957 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.386 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.466 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.552 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.646 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.794 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.857 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:08.967 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:09.054 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:09.146 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:09.262 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:10.674 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:10.794 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:10.815 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:10.952 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.127 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.143 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.352 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.388 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.458 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:11.573 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.050 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.077 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.190 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.294 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.386 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.491 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.591 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.689 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.782 — Failed to load resource: the server responded with a status of 404 ()
- 15:07:13.884 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-2-screenshot.png](./600-documents-menu-look-2-screenshot.png)


## Казус 3: accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90013.jpg
```
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90013.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_accountant_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_o__trace.zip` · 116 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:10:02.891 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.897 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.901 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.904 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.908 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.919 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:02.924 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549793263,"pageloadId":"e1f60f86-14b8-45d2-8137-6bb41add87f1","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":6284,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 15:10:03.458 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:03.463 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:03.470 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:03.474 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549793263,"pageloadId":"e1f60f86-14b8-45d2-8137-6bb41add87f1","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:10:03.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798549803006,"pageloadId":"e803113c-b34f-4557-b36f-17ed38d8cd89","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:10:03.495 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:10:03.498 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:10:03.502 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:03.856 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"lvae9lPw","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:10:02.993Z","durationMs":9731},{"kind":"signIn","occurredAt":"2026-12-29T13:10:02.994Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:10:27.609 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:10:27.610 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"eVPDJW4C","events":[{"kind":"menuClick","occurredAt":"2026-12-29T13:10:21.324Z","route":"/app/dashboards/","target":"Other features"},{"kind":"menuClick","occurredAt":"2026-12-29T13:10:23.841Z","route":"/app/dashboards/","target":"Documents"},{"kind":"sessionEnd","occurredAt":"2026-12-29T13:10:27.576Z","durationMs":18860}]}` | — |
| 15:10:53.035 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vdpAlsUK","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:10:52.997Z","durationMs":19562}]}` | — |
| 15:10:53.036 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:18.716 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:18.726 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"3vXu5tld","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:11:18.694Z","durationMs":20726}]}` | — |
| 15:11:42.198 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:11:42.198 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vvAamM85","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:11:42.163Z","durationMs":19579}]}` | — |
| 15:11:51.735 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1404 | — | — |
| 15:11:51.741 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1560 | — | — |
| 15:11:51.744 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 3765 | — | — |
| 15:11:51.747 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1401 | — | — |
| 15:11:51.751 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 4475 | — | — |
| 15:11:51.759 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1599 | — | — |
| 15:11:51.765 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1729 | — | — |
| 15:11:51.769 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1833 | — | — |
| 15:11:51.778 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 4014 | — | — |
| 15:11:51.784 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2001 | — | — |
| 15:11:51.792 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 1878 | — | — |
| 15:11:51.796 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 4281 | — | — |
| 15:11:51.802 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 2165 | — | — |
| 15:11:51.813 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 2167 | — | — |
| 15:11:51.818 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3876 | — | — |
| 15:11:51.828 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 3753 | — | — |

… и още 76 заявки (показани са първите 40).

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 15:10:03 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:11:53.164 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.270 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.312 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.365 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.501 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.612 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.680 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.793 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.981 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:53.996 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.516 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.593 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.703 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.802 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.916 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:55.990 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:56.084 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:56.231 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:56.293 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:56.412 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:57.818 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:57.921 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.022 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.094 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.222 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.306 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.427 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.515 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.598 — Failed to load resource: the server responded with a status of 404 ()
- 15:11:58.693 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.130 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.193 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.310 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.410 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.539 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.638 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.730 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.927 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:00.931 — Failed to load resource: the server responded with a status of 404 ()
- 15:12:01.045 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-3-screenshot.png](./600-documents-menu-look-3-screenshot.png)


## Казус 4: revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
```
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_revenueManager_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidde__trace.zip` · 128 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:14:55.450 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.457 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.466 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:14:55.475 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:14:55.480 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.490 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.496 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.504 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.509 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550086958,"pageloadId":"a9c7842c-1b92-4017-b9da-c9e4b62b0ed8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5232,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 15:14:55.830 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.833 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.840 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:55.843 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550086958,"pageloadId":"a9c7842c-1b92-4017-b9da-c9e4b62b0ed8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:14:55.855 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550095549,"pageloadId":"32d0a586-f8f9-4e04-b3c5-b0921f5c2a90","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:14:55.886 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:14:55.895 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:14:55.923 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:14:56.020 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LzrsQYYf","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:14:55.542Z","durationMs":8585},{"kind":"signIn","occurredAt":"2026-12-29T13:14:55.543Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:15:11.641 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"d-3dnV4T","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:15:11.629Z","durationMs":12396}]}` | — |
| 15:15:11.643 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550099302,"pageloadId":"d8e47af2-8f79-4b79-82ed-9ca113a138d3","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6124,"path":"/app/dashboards/","elem…` | — |
| 15:15:33.920 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cLpdT0V9","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:15:33.906Z","durationMs":18745}]}` | — |
| 15:15:33.921 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:15:57.207 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"d_NK0ZLF","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:15:57.191Z","durationMs":19546}]}` | — |
| 15:15:57.208 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:16:19.888 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:16:19.889 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"E8JVVI-6","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:16:19.876Z","durationMs":19418}]}` | — |
| 15:16:26.361 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1423 | — | — |
| 15:16:26.372 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 4547 | — | — |
| 15:16:26.376 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1424 | — | — |
| 15:16:26.383 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1532 | — | — |
| 15:16:26.389 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1622 | — | — |
| 15:16:26.393 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1928 | — | — |
| 15:16:26.399 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1698 | — | — |
| 15:16:26.410 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1998 | — | — |
| 15:16:26.418 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 1797 | — | — |
| 15:16:26.425 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2085 | — | — |
| 15:16:26.433 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2169 | — | — |
| 15:16:26.440 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3707 | — | — |
| 15:16:26.444 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3702 | — | — |
| 15:16:26.450 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3779 | — | — |

… и още 88 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:14:55, 15:14:56 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:16:27.800 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:27.807 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:27.922 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.016 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.108 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.223 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.326 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.414 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.520 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:28.609 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.153 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.156 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.238 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.338 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.458 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.539 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.622 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.728 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.833 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:30.925 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.326 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.508 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.637 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.655 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.761 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.844 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:32.968 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:33.068 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:33.140 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:33.324 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:34.656 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:34.749 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:34.830 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:34.942 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.039 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.144 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.239 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.337 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.440 — Failed to load resource: the server responded with a status of 404 ()
- 15:16:35.516 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-4-screenshot.png](./600-documents-menu-look-4-screenshot.png)


## Казус 5: bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
```
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_bookingAgent_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidden___trace.zip` · 123 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:18:07.580 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.583 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.587 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:18:07.591 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:18:07.595 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.599 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.604 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.610 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.625 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550280346,"pageloadId":"38d78659-704a-4dc4-818a-e2adf05f727a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4172,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 15:18:07.839 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.843 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.846 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:07.850 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550280346,"pageloadId":"38d78659-704a-4dc4-818a-e2adf05f727a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:18:07.856 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550287649,"pageloadId":"ab60547b-3f8d-4d33-a61d-c207bac3ab12","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:18:07.861 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:18:07.864 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:18:07.868 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:18:08.040 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dlga0E2o","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:18:07.646Z","durationMs":7294},{"kind":"signIn","occurredAt":"2026-12-29T13:18:07.646Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:18:20.004 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rXUPiQQA","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:18:10.873Z","durationMs":3243},{"kind":"signIn","occurredAt":"2026-12-29T13:18:10.874Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:18:20.015 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550290878,"pageloadId":"636f4558-b41b-4cfd-a2ea-89898e5ecf77","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":4744,"path":"/app/dashboards/","elem…` | — |
| 15:18:43.115 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cJdvHect","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:18:43.102Z","durationMs":20098}]}` | — |
| 15:18:43.115 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550299889,"pageloadId":"8f34f338-64d8-41de-8a73-2f614e4f3989","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documents","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3396,"path":"/app/ourFeatures/documentManagement/documents","element":…` | — |
| 15:19:05.336 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gK024qg6","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:19:05.322Z","durationMs":19144}]}` | — |
| 15:19:05.337 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:19:27.373 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:19:27.374 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"YV7rCNkb","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T13:19:27.362Z","durationMs":19193}]}` | — |
| 15:19:32.997 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 379 | — | `{"error":-3,"code":404,"message":"Item not found"}` |
| 15:19:33.000 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1359 | — | — |
| 15:19:33.004 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1442 | — | — |
| 15:19:33.007 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1552 | — | — |
| 15:19:33.011 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1778 | — | — |
| 15:19:33.014 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1631 | — | — |
| 15:19:33.018 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1832 | — | — |
| 15:19:33.022 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 2034 | — | — |
| 15:19:33.025 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2223 | — | — |
| 15:19:33.029 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1914 | — | — |
| 15:19:33.033 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2105 | — | — |
| 15:19:33.036 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3591 | — | — |
| 15:19:33.040 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3705 | — | — |
| 15:19:33.044 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3790 | — | — |

… и още 83 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:18:07 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:19:33.217 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.312 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.355 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.440 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.554 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.641 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.783 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.850 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:34.938 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:35.051 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:35.135 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:35.246 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:35.403 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:36.505 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:36.621 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:36.740 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:36.830 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:36.946 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.011 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.124 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.213 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.446 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.453 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.561 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:37.608 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:38.712 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:38.983 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.036 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.176 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.272 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.384 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.473 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.565 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.660 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.745 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:39.903 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:41.245 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:41.350 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:41.543 — Failed to load resource: the server responded with a status of 404 ()
- 15:19:41.582 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-5-_screenshot.png](./600-documents-menu-look-5-_screenshot.png)


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
