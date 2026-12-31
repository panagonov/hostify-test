# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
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

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: the column "Name" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted descend: \"myDATA document type\" before \"myDATA MARK\" (rows 3, 4)"
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIg5h0UQ/d=1/rs=AF0KOtU14JdcdvAv4GuzE_eh-pSPLEFYeA/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 202 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:25:06.331 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_306289_721900&cas=uySzCgYCL57+mEUwSidZIAVgn5ePwYMxOTTLXSNkmoQ&hl=en` | 400 | 163 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="2q7EOzKsUyZSw97F13UHQQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:25:08.840 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.848 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.868 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:25:08.880 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:25:08.893 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.909 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.920 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.937 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.956 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.965 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:08.989 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032301022,"pageloadId":"3acf079d-1b4d-46dd-9b8f-0decdfcb4667","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5408,"path":"/app/","element":"#_r_1_","size":8018,"rld":0,"rlt":0,"erd":5229,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:25:09.014 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032301022,"pageloadId":"3acf079d-1b4d-46dd-9b8f-0decdfcb4667","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:25:09.041 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032309013,"pageloadId":"c2465f2b-a3f2-4579-957d-090c9dad96fd","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:25:09.103 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:25:09.127 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:25:09.229 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:09.494 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"MCo15lxS","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:25:08.954Z","durationMs":7933},{"kind":"signIn","occurredAt":"2026-12-23T13:25:08.954Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:25:37.141 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1506 | — | — |
| 15:25:37.144 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1416 | — | — |
| 15:25:37.149 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 4609 | — | — |
| 15:25:37.157 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1568 | — | — |
| 15:25:37.162 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 4573 | — | — |
| 15:25:37.165 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1647 | — | — |
| 15:25:37.169 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1855 | — | — |
| 15:25:37.174 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1962 | — | — |
| 15:25:37.179 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 1733 | — | — |
| 15:25:37.182 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2043 | — | — |
| 15:25:37.188 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2243 | — | — |
| 15:25:37.193 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 2244 | — | — |
| 15:25:37.197 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3627 | — | — |
| 15:25:37.201 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3743 | — | — |
| 15:25:37.204 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3839 | — | — |
| 15:25:37.208 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 4529 | — | — |
| 15:25:37.211 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90016.jpg` | 404 | 3926 | — | — |
| 15:25:37.224 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90001.jpg` | 404 | 4101 | — | — |
| 15:25:37.227 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90002.jpg` | 404 | 4204 | — | — |
| 15:25:37.232 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90003.jpg` | 404 | 4104 | — | — |
| 15:25:39.877 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 3361 | — | — |
| 15:25:39.883 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 3279 | — | — |

… и още 162 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:25:09 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:25:06.700 — Failed to load resource: the server responded with a status of 400 ()
- 15:25:06.881 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 15:25:38.635 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:38.668 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:38.899 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:38.909 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.179 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.257 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.260 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.472 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.560 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:39.562 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.196 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.201 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.207 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.210 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.375 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.383 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.448 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.780 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.800 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:41.826 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.470 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.471 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.566 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.568 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.593 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.746 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:43.867 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:44.193 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:44.195 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:44.200 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.067 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.076 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.080 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.086 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.090 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.090 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.212 — Failed to load resource: the server responded with a status of 404 ()
- 15:25:46.368 — Failed to load resource: the server responded with a status of 404 ()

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
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90016.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_VC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90016.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_manager_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_ones__trace.zip` · 118 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:28:57.516 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_537494_820373&cas=QTlmkuHaLSJ+diNzmlilopsZGB7DKI8MRkRpDMo8guY&hl=en` | 400 | 77 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="0RXTB3WH0Moe4ZGrEMrnEw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:28:59.933 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:28:59.934 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032533433,"pageloadId":"5da99d70-620e-4460-ac96-3f3c8b7c84f5","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3836,"path":"/app/","element":"#_r_1_","size":4177,"rld":0,"rlt":0,"erd":3718,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:28:59.934 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:28:59.949 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.949 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.949 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.950 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.950 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.950 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.970 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:28:59.971 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:29:00.321 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032533433,"pageloadId":"5da99d70-620e-4460-ac96-3f3c8b7c84f5","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:29:00.327 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032539849,"pageloadId":"05216c2a-6164-4183-94ce-66c0d25c5f85","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:29:00.331 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:29:00.335 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:29:00.338 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:29:00.531 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"5eu_P20O","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:28:59.831Z","durationMs":6399},{"kind":"signIn","occurredAt":"2026-12-23T13:28:59.832Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:29:17.432 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"FGvRts1u","events":[{"kind":"menuClick","occurredAt":"2026-12-23T13:29:14.679Z","route":"/app/dashboards/","target":"Documents"},{"kind":"sessionEnd","occurredAt":"2026-12-23T13:29:17.421Z","durationMs":13815}]}` | — |
| 15:29:17.433 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032543782,"pageloadId":"6febb16f-ee9a-4022-9f4b-9680b7e9ce56","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5992,"path":"/app/dashboards/","elem…` | — |
| 15:29:39.116 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032557315,"pageloadId":"b1252f5b-83ee-48ce-a4e3-179afa517cfe","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documents","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3628,"path":"/app/ourFeatures/documentManagement/documents","element":…` | — |
| 15:29:39.116 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"X9G9ZRKw","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:29:39.095Z","durationMs":18411}]}` | — |
| 15:30:00.558 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"povxakNU","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:30:00.542Z","durationMs":18426}]}` | — |
| 15:30:00.558 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:30:22.039 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Ek9x4PeN","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:30:22.025Z","durationMs":18269}]}` | — |
| 15:30:22.040 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:30:27.766 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90016.jpg` | 404 | 1689 | — | — |
| 15:30:27.771 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90001.jpg` | 404 | 1570 | — | — |
| 15:30:27.775 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90002.jpg` | 404 | 1397 | — | — |
| 15:30:27.778 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90003.jpg` | 404 | 1426 | — | — |
| 15:30:28.177 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1373 | — | — |
| 15:30:28.182 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1464 | — | — |
| 15:30:28.187 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1570 | — | — |
| 15:30:28.191 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 3383 | — | — |
| 15:30:28.194 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1650 | — | — |
| 15:30:28.200 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1743 | — | — |
| 15:30:28.204 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1847 | — | — |
| 15:30:28.207 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 3249 | — | — |
| 15:30:28.222 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 3414 | — | — |
| 15:30:28.240 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 3524 | — | — |

… и още 78 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:29:00 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:28:57.760 — Failed to load resource: the server responded with a status of 400 ()
- 15:28:57.880 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 15:30:29.182 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.213 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.349 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.462 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.558 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.652 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.762 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.851 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:29.953 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:30.059 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.469 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.582 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.658 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.771 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.885 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:31.962 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:32.069 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:32.152 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:32.247 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:32.357 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:33.775 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:33.883 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:33.989 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.075 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.193 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.302 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.505 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.508 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.590 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:34.800 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.140 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.212 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.346 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.444 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.585 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.604 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.703 — Failed to load resource: the server responded with a status of 404 ()
- 15:30:36.854 — Failed to load resource: the server responded with a status of 404 ()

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
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_accountant_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_o__trace.zip` · 116 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:33:05.469 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_785377_424260&cas=gCVfqShQ9U6Nzed/EwVMm1hFRTH5jZN2+z7UbDfn1gs&hl=en` | 400 | 163 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="rGACL6BV01617VWiZCZS1g">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:33:07.613 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.617 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.622 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.625 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.630 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.635 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.640 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.645 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:07.653 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032780421,"pageloadId":"2b3b4af8-a6c2-431a-a39a-316f4747532d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4604,"path":"/app/","element":"#_r_1_","size":6330,"rld":0,"rlt":0,"erd":4421,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:33:07.942 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032780421,"pageloadId":"2b3b4af8-a6c2-431a-a39a-316f4747532d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:33:07.948 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032787642,"pageloadId":"5c41d830-1911-47b8-9577-97e6456f3d88","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:33:07.970 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:33:07.979 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:33:07.985 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:33:08.137 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"KO-xtz8a","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:33:07.602Z","durationMs":7182},{"kind":"signIn","occurredAt":"2026-12-23T13:33:07.603Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:33:21.696 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"lVg3a4dh","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:33:21.687Z","durationMs":10735}]}` | — |
| 15:33:21.697 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798032791069,"pageloadId":"29f80a07-c00c-4c80-a668-6c6c59e725e9","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5312,"path":"/app/dashboards/","elem…` | — |
| 15:33:42.963 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"llPkT-df","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:33:42.948Z","durationMs":18250}]}` | — |
| 15:33:42.964 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:34:04.235 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:34:04.236 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"K3hDgIND","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:34:04.223Z","durationMs":18313}]}` | — |
| 15:34:27.677 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:34:27.678 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8OhessLL","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:34:27.647Z","durationMs":18820}]}` | — |
| 15:34:34.171 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1369 | — | — |
| 15:34:34.180 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1464 | — | — |
| 15:34:34.195 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1474 | — | — |
| 15:34:34.264 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1583 | — | — |
| 15:34:34.268 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 4349 | — | — |
| 15:34:34.272 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1667 | — | — |
| 15:34:34.275 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1766 | — | — |
| 15:34:34.279 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1859 | — | — |
| 15:34:34.295 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 4393 | — | — |
| 15:34:34.299 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1925 | — | — |
| 15:34:34.303 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 4445 | — | — |
| 15:34:34.306 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 2161 | — | — |
| 15:34:34.310 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 2158 | — | — |
| 15:34:34.314 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3588 | — | — |
| 15:34:34.317 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3787 | — | — |
| 15:34:34.323 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 3631 | — | — |

… и още 76 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:33:07, 15:33:08 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:33:05.646 — Failed to load resource: the server responded with a status of 400 ()
- 15:33:05.916 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 15:34:35.554 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:35.660 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:35.742 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:35.855 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:35.945 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:36.047 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:36.148 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:36.227 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:36.477 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:36.479 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:37.905 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:37.962 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.110 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.133 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.291 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.386 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.476 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.622 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.692 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:38.756 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.161 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.300 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.394 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.480 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.602 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.658 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.874 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.899 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:40.998 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:41.095 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:42.393 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:42.616 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:42.709 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:42.813 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:42.925 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:43.015 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:43.111 — Failed to load resource: the server responded with a status of 404 ()
- 15:34:43.179 — Failed to load resource: the server responded with a status of 404 ()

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
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_revenueManager_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidde__trace.zip` · 116 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:37:11.927 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_31882_100820&cas=CKF2HguzSFyoO1Mo9vwUbfgPzXRlZHij3oYnTzYCbzc&hl=en` | 400 | 137 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="ePb7CpAF6e1etmWQyy7hsw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:37:14.673 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.680 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.687 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:37:14.699 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:37:14.705 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.714 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.718 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.726 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.732 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.739 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:14.764 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033026201,"pageloadId":"9e3c7351-6b32-46af-a2a5-8b5395d78cd4","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4376,"path":"/app/","element":"#_r_1_","size":5782,"rld":0,"rlt":0,"erd":4177,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:37:15.046 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033026201,"pageloadId":"9e3c7351-6b32-46af-a2a5-8b5395d78cd4","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:37:15.053 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033034798,"pageloadId":"c26955cb-1198-423c-98d0-1ef2f159a2b5","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:37:15.056 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:37:15.066 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:37:15.077 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:37:15.294 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NxRA3Hwz","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:37:14.662Z","durationMs":8462},{"kind":"signIn","occurredAt":"2026-12-23T13:37:14.663Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:37:29.648 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vSi4CQ26","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:37:29.635Z","durationMs":11550}]}` | — |
| 15:37:29.650 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033038181,"pageloadId":"690ba5fe-37bb-4f3b-a0a8-f4560a3cad82","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5180,"path":"/app/dashboards/","elem…` | — |
| 15:37:51.129 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"EN8aLqn1","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:37:51.108Z","durationMs":18272}]}` | — |
| 15:37:51.130 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033049523,"pageloadId":"6c8fce04-ec7f-4a3e-b2c7-9d66f451ecac","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documents","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3532,"path":"/app/ourFeatures/documentManagement/documents","element":…` | — |
| 15:38:12.452 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"SCLB9EIy","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:38:12.439Z","durationMs":18422}]}` | — |
| 15:38:12.454 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:38:33.523 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Ef1Y1WfQ","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:38:33.502Z","durationMs":18271}]}` | — |
| 15:38:33.523 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:38:40.623 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1899 | — | — |
| 15:38:40.628 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1463 | — | — |
| 15:38:40.633 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1588 | — | — |
| 15:38:40.640 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1469 | — | — |
| 15:38:40.645 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 4108 | — | — |
| 15:38:40.648 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1774 | — | — |
| 15:38:40.654 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1744 | — | — |
| 15:38:40.658 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1955 | — | — |
| 15:38:40.667 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2040 | — | — |
| 15:38:40.675 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2084 | — | — |
| 15:38:40.714 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2197 | — | — |
| 15:38:40.720 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3610 | — | — |
| 15:38:40.739 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3664 | — | — |
| 15:38:40.748 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3747 | — | — |

… и още 76 заявки (показани са първите 40).

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 15:37:15 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:37:12.128 — Failed to load resource: the server responded with a status of 400 ()
- 15:37:12.311 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 15:38:42.030 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.059 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.164 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.335 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.365 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.463 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.552 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.646 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.733 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:42.852 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.282 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.343 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.435 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.553 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.691 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.754 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:44.813 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:45.002 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:45.036 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:45.130 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:46.638 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:46.696 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:46.793 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:46.892 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:46.941 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:47.148 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:47.201 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:47.265 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:47.456 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:47.464 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:48.889 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:48.999 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.068 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.300 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.303 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.398 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.497 — Failed to load resource: the server responded with a status of 404 ()
- 15:38:49.577 — Failed to load resource: the server responded with a status of 404 ()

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
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_bookingAgent_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidden___trace.zip` · 123 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:40:13.207 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_213170_983848&cas=s6xZE/TM5DYLoXVZba3/Tcfvb0BopP3hBUJXUeugqgQ&hl=en` | 400 | 113 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="1B-ml9sRg8l5SJiPpl3Hew">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 15:40:15.346 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:40:15.353 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:40:15.359 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.360 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.364 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.365 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.365 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.365 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.365 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.365 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.383 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033208413,"pageloadId":"66462988-599f-4a7f-b482-57e11d805fe9","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4488,"path":"/app/","element":"#_r_1_","size":7299,"rld":0,"rlt":0,"erd":4282,"fp":null},"cls":{"value":0,"pat…` | — |
| 15:40:15.471 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033208413,"pageloadId":"66462988-599f-4a7f-b482-57e11d805fe9","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:40:15.482 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033215213,"pageloadId":"1e506a9a-c2db-4808-9ac7-66e75e6fc29d","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:40:15.488 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:40:15.492 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:40:15.500 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:15.632 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Y65OJAVR","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:40:15.200Z","durationMs":6788},{"kind":"signIn","occurredAt":"2026-12-23T13:40:15.200Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:40:27.889 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2a37d0wF","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T13:40:18.478Z","durationMs":3271},{"kind":"signIn","occurredAt":"2026-12-23T13:40:18.478Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:40:27.916 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798033218482,"pageloadId":"106624a4-5bf9-4bb4-ae88-bd1d2b13677b","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":4900,"path":"/app/dashboards/","elem…` | — |
| 15:40:48.843 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:40:48.843 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"FiKzcJCu","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:40:48.828Z","durationMs":18119}]}` | — |
| 15:41:10.863 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Vig3pgiP","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:41:10.848Z","durationMs":19097}]}` | — |
| 15:41:10.863 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:41:32.169 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VOJIfW8v","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T13:41:32.150Z","durationMs":18308}]}` | — |
| 15:41:32.178 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:41:37.843 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 288 | — | `{"error":-3,"code":404,"message":"Item not found"}` |
| 15:41:37.846 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1498 | — | — |
| 15:41:37.850 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1494 | — | — |
| 15:41:37.854 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1516 | — | — |
| 15:41:37.906 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1711 | — | — |
| 15:41:37.911 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1608 | — | — |
| 15:41:37.919 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1828 | — | — |
| 15:41:37.926 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1843 | — | — |
| 15:41:37.998 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 1889 | — | — |
| 15:41:38.002 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1990 | — | — |
| 15:41:38.006 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2133 | — | — |
| 15:41:38.012 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3516 | — | — |
| 15:41:38.017 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 4319 | — | — |
| 15:41:38.023 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3592 | — | — |

… и още 83 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:40:15 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 15:40:13.454 — Failed to load resource: the server responded with a status of 400 ()
- 15:40:13.600 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 15:41:38.071 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.121 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.355 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.358 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.421 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.533 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.624 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.768 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.838 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:39.894 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:40.004 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:40.144 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:40.233 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.338 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.533 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.621 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.730 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.808 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:41.922 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.119 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.125 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.321 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.348 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.420 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:42.437 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:43.558 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:43.878 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:43.958 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.057 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.144 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.244 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.355 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.442 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.547 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.646 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:44.735 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:46.139 — Failed to load resource: the server responded with a status of 404 ()
- 15:41:46.231 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-5-_screenshot.png](./600-documents-menu-look-5-_screenshot.png)


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
