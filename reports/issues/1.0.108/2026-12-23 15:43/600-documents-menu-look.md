# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/600-documents-menu-look.spec.ts`
- Казуси: 5 от 6 проверки

## Казус 1: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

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
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 210 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:26:28.928 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_788910_504191&cas=Bo4HOCP4EDEHFzMY4MwLXGwNjJfKLDtD8NPzHhGi0Qg&hl=en` | 400 | 123 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="aCHVhUAysABzWxNCiRR0zQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:26:31.384 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.388 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.393 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:26:31.398 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:26:31.405 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.411 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.419 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.424 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.427 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.434 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.441 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046783906,"pageloadId":"b4c4ffbc-5bd8-4cfd-bc05-74f09dd0c556","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4664,"path":"/app/","element":"#_r_1_","size":6722,"rld":0,"rlt":0,"erd":4482,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:26:31.738 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046783906,"pageloadId":"b4c4ffbc-5bd8-4cfd-bc05-74f09dd0c556","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:26:31.741 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046791464,"pageloadId":"02e79131-b9ce-4de5-b947-f3eebeb95cc4","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:26:31.745 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:26:31.749 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:26:31.753 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:26:31.885 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Bx702-7-","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:26:31.377Z","durationMs":7471},{"kind":"signIn","occurredAt":"2026-12-23T17:26:31.377Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:27:00.503 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1572 | — | — |
| 19:27:00.561 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1453 | — | — |
| 19:27:00.606 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1423 | — | — |
| 19:27:00.662 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 3861 | — | — |
| 19:27:00.684 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1573 | — | — |
| 19:27:00.691 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1658 | — | — |
| 19:27:00.695 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1717 | — | — |
| 19:27:00.707 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 1816 | — | — |
| 19:27:00.713 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1922 | — | — |
| 19:27:00.716 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2032 | — | — |
| 19:27:00.727 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 4109 | — | — |
| 19:27:00.732 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 2227 | — | — |
| 19:27:00.740 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3479 | — | — |
| 19:27:00.743 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 4211 | — | — |
| 19:27:00.747 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 3577 | — | — |
| 19:27:00.752 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-16-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90016.jpg` | 404 | 3760 | — | — |
| 19:27:00.758 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-17-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90001.jpg` | 404 | 3867 | — | — |
| 19:27:00.762 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-18-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90002.jpg` | 404 | 4296 | — | — |
| 19:27:00.768 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-19-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_VC-90003.jpg` | 404 | 3981 | — | — |
| 19:27:00.931 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 4216 | — | — |
| 19:27:03.252 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 3191 | — | — |
| 19:27:03.253 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 3380 | — | — |

… и още 170 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:26:31 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:26:29.188 — Failed to load resource: the server responded with a status of 400 ()
- 19:26:29.345 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 19:27:02.158 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:02.158 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:02.176 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:02.374 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:02.403 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:02.541 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:03.001 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:03.005 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:03.006 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:03.238 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.274 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.833 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.841 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.846 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.848 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.876 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:04.914 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:05.045 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:05.086 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:05.194 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:06.468 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:06.657 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.272 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.272 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.315 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.315 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.459 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.460 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.488 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:07.507 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:08.837 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.948 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.952 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.956 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.963 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.963 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.977 — Failed to load resource: the server responded with a status of 404 ()
- 19:27:09.977 — Failed to load resource: the server responded with a status of 404 ()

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

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90011.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_manager_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_ones__trace.zip` · 118 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:30:38.162 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_38090_999463&cas=LepLvfJxvgPxcQ3ajewF49BNYt+nRW8a0WnDuu+RObg&hl=en` | 400 | 127 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="44CrWLDq_20dsaqbBeXZRg">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:30:40.328 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.332 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.338 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:30:40.341 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:30:40.350 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.355 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.359 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.362 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.367 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.372 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.380 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047033834,"pageloadId":"9e995eeb-49b1-46a1-a032-f47ca1649b12","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4020,"path":"/app/","element":"#_r_1_","size":6332,"rld":0,"rlt":0,"erd":3837,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:30:40.718 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047033834,"pageloadId":"9e995eeb-49b1-46a1-a032-f47ca1649b12","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:30:40.723 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047040405,"pageloadId":"83b0cbf6-16a9-4989-980c-2360fecf1aa6","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:30:40.731 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:30:40.736 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:30:40.740 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:30:40.910 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"IsZNvU1S","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:30:40.320Z","durationMs":6486},{"kind":"signIn","occurredAt":"2026-12-23T17:30:40.321Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:30:55.729 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nhwQUbMb","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:30:55.719Z","durationMs":11549}]}` | — |
| 19:30:55.737 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047044269,"pageloadId":"e7344c64-5d93-4bd8-b887-710223455753","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5792,"path":"/app/dashboards/","elem…` | — |
| 19:31:17.209 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_uJNo6rg","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:31:17.197Z","durationMs":18429}]}` | — |
| 19:31:17.210 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:31:38.866 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"JLBPyEa_","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:31:38.858Z","durationMs":18640}]}` | — |
| 19:31:38.867 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047077061,"pageloadId":"6ea6ab6c-ee61-4f2c-94e3-6b7da70e5cf0","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documentExpectations","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3856,"path":"/app/ourFeatures/documentManagement/documentEx…` | — |
| 19:32:00.424 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"3x66fAzE","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:32:00.407Z","durationMs":18525}]}` | — |
| 19:32:00.424 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:06.317 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1481 | — | — |
| 19:32:06.320 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1372 | — | — |
| 19:32:06.324 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1581 | — | — |
| 19:32:06.327 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 4378 | — | — |
| 19:32:06.333 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1651 | — | — |
| 19:32:06.339 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1759 | — | — |
| 19:32:06.342 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 2092 | — | — |
| 19:32:06.348 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 4304 | — | — |
| 19:32:06.352 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 1845 | — | — |
| 19:32:06.356 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 1925 | — | — |
| 19:32:06.359 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 2100 | — | — |
| 19:32:06.363 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 2274 | — | — |
| 19:32:06.369 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3702 | — | — |
| 19:32:06.374 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3932 | — | — |

… и още 78 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:30:40 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:30:38.371 — Failed to load resource: the server responded with a status of 400 ()
- 19:30:38.491 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 19:32:07.702 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:07.805 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:07.914 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:07.991 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.106 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.204 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.289 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.445 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.467 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:08.648 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.081 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.116 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.214 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.313 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.419 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.503 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.661 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.715 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.820 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:10.926 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.336 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.426 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.651 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.651 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.748 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.798 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:12.949 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:13.015 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:13.291 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:13.294 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:14.686 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:14.718 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:14.893 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:14.958 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:15.052 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:15.160 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:15.235 — Failed to load resource: the server responded with a status of 404 ()
- 19:32:15.403 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-2-screenshot.png](./600-documents-menu-look-2-screenshot.png)


## Казус 3: accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_accountant_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_o__trace.zip` · 116 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:34:44.040 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_283973_389692&cas=8qjnsk88ThDz/jg8a4wgoRJNgA4f4glK1H5WzjTs6Yo&hl=en` | 400 | 132 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="zbvsBjh2NESGxMBGS5KEYQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:34:46.333 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.336 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.342 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.345 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.351 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.355 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.363 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.372 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.386 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047278947,"pageloadId":"9243a97e-84d1-428b-b8a0-4b94c92a249e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4380,"path":"/app/","element":"#_r_1_","size":6742,"rld":0,"rlt":0,"erd":4177,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:34:46.824 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047278947,"pageloadId":"9243a97e-84d1-428b-b8a0-4b94c92a249e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:34:46.829 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047286406,"pageloadId":"f92c08c1-427f-419a-a85f-2363a36835e7","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:34:46.835 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:46.839 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:46.842 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:46.874 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"20U0NPH_","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:34:46.322Z","durationMs":7376},{"kind":"signIn","occurredAt":"2026-12-23T17:34:46.323Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:35:02.496 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"UrX1TxbN","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:35:02.487Z","durationMs":12337}]}` | — |
| 19:35:02.509 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047290283,"pageloadId":"d2ae5ed3-3844-4645-8073-3df2ee82ce2c","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6396,"path":"/app/dashboards/","elem…` | — |
| 19:35:23.939 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Oz9zPo9X","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:35:23.922Z","durationMs":18214}]}` | — |
| 19:35:23.941 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047302392,"pageloadId":"5d8fe43f-beb3-48ef-9288-ec154de7f980","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documents","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3600,"path":"/app/ourFeatures/documentManagement/documents","element":…` | — |
| 19:35:45.180 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"4LtuD26D","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:35:45.159Z","durationMs":18220}]}` | — |
| 19:35:45.181 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047323830,"pageloadId":"9fcdc1b9-9e3c-4c61-81d8-713d154fc6fa","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documentExpectations","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3616,"path":"/app/ourFeatures/documentManagement/documentEx…` | — |
| 19:36:06.364 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Bc-hef1q","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:36:06.350Z","durationMs":18259}]}` | — |
| 19:36:06.365 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:36:11.760 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1412 | — | — |
| 19:36:11.771 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1489 | — | — |
| 19:36:11.788 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1567 | — | — |
| 19:36:11.803 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1616 | — | — |
| 19:36:11.825 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1725 | — | — |
| 19:36:11.836 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1782 | — | — |
| 19:36:11.857 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1911 | — | — |
| 19:36:11.865 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1966 | — | — |
| 19:36:11.893 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2070 | — | — |
| 19:36:11.901 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2145 | — | — |
| 19:36:11.916 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 3539 | — | — |
| 19:36:11.930 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3683 | — | — |
| 19:36:11.934 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3822 | — | — |
| 19:36:11.940 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3702 | — | — |
| 19:36:11.947 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-14-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90014.jpg` | 404 | 3974 | — | — |
| 19:36:11.952 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-15-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90015.jpg` | 404 | 3991 | — | — |

… и още 76 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:34:46 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:34:44.282 — Failed to load resource: the server responded with a status of 400 ()
- 19:34:44.430 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 19:36:13.179 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.311 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.363 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.435 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.558 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.627 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.778 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.855 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:13.969 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:14.056 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.466 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.623 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.646 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.761 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.925 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:15.954 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:16.061 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:16.161 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:16.263 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:16.378 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:17.769 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:17.875 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.033 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.092 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.183 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.279 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.370 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.484 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.599 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:18.679 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.098 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.214 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.286 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.372 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.534 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.574 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.766 — Failed to load resource: the server responded with a status of 404 ()
- 19:36:20.824 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-3-screenshot.png](./600-documents-menu-look-3-screenshot.png)


## Казус 4: revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90009.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90007.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_revenueManager_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidde__trace.zip` · 118 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:38:47.963 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_527891_514148&cas=acAUlFd+hTNIqhGOkajGZMpYJKNnUcfa3VUs56Eku58&hl=en` | 400 | 172 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="YXX9MmX-_c2VzktbReSVag">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:38:50.407 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.412 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.430 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:38:50.435 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:38:50.479 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.484 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.485 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.485 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.486 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.498 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.511 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047522856,"pageloadId":"8bf5582b-579d-4b88-a8b7-4c19ce95bd50","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4732,"path":"/app/","element":"#_r_1_","size":7298,"rld":0,"rlt":0,"erd":4529,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:38:50.647 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047522856,"pageloadId":"8bf5582b-579d-4b88-a8b7-4c19ce95bd50","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:38:50.727 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047530302,"pageloadId":"52d57e46-25ad-481c-a4a5-d71a2b0441e3","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:38:50.733 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:38:50.746 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:38:50.752 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:38:50.817 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1lDuu-fS","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:38:50.288Z","durationMs":7432},{"kind":"signIn","occurredAt":"2026-12-23T17:38:50.288Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:39:07.094 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VJRD-bOW","events":[{"kind":"menuClick","occurredAt":"2026-12-23T17:39:04.293Z","route":"/app/dashboards/","target":"Documents"},{"kind":"sessionEnd","occurredAt":"2026-12-23T17:39:07.081Z","durationMs":13098}]}` | — |
| 19:39:07.096 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047534063,"pageloadId":"435493b6-a743-4448-9169-d94c4062f475","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5948,"path":"/app/dashboards/","elem…` | — |
| 19:39:28.663 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1bCObL_K","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:39:28.645Z","durationMs":18460}]}` | — |
| 19:39:28.665 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:39:49.928 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047568372,"pageloadId":"a77c6ded-e4bc-48cc-86f6-e496e3d4b2b4","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/documentManagement/documentExpectations","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3648,"path":"/app/ourFeatures/documentManagement/documentEx…` | — |
| 19:39:49.928 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"HAabrsIc","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:39:49.904Z","durationMs":18335}]}` | — |
| 19:40:11.303 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:40:11.304 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"h9X2nNvP","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:40:11.289Z","durationMs":18430}]}` | — |
| 19:40:16.934 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 1468 | — | — |
| 19:40:16.938 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1488 | — | — |
| 19:40:17.016 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1456 | — | — |
| 19:40:17.073 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1652 | — | — |
| 19:40:17.076 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1752 | — | — |
| 19:40:17.086 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1544 | — | — |
| 19:40:17.090 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1841 | — | — |
| 19:40:17.097 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 1935 | — | — |
| 19:40:17.101 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 2029 | — | — |
| 19:40:17.104 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 2115 | — | — |
| 19:40:17.109 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 3549 | — | — |
| 19:40:17.116 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 3625 | — | — |
| 19:40:17.120 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 3816 | — | — |
| 19:40:17.127 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3716 | — | — |

… и още 78 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:38:50 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:38:48.214 — Failed to load resource: the server responded with a status of 400 ()
- 19:38:48.336 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 19:40:18.409 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.434 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.533 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.635 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.731 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.841 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:18.938 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:19.037 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:19.135 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:19.229 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:20.666 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:20.751 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:20.854 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:20.949 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.031 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.149 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.236 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.353 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.452 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:21.541 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.019 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.063 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.220 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.274 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.387 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.500 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.585 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.686 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.765 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:23.893 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.289 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.400 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.476 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.683 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.720 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.820 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.902 — Failed to load resource: the server responded with a status of 404 ()
- 19:40:25.963 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-4-screenshot.png](./600-documents-menu-look-4-screenshot.png)


## Казус 5: bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 20 error(s) — API answers, failed requests, console errors:
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg
- [api.status] GET 404 @ https://next.hostify.com/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90010.jpg
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2Ffinance%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fcontracts%2Fpreview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90001.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90005.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90002.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90003.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90004.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90006.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90008.jpg`
- сървърът отговори: GET 404 — `/api/file/readStreamFile?path=private%2F5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fdemo%2FfilesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7%2Fpreview_OC-90012.jpg`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_bookingAgent_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidden___trace.zip` · 123 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:41:51.499 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_711364_86739&cas=neDelTXdLXALB+9oTxkRWfhf98AlksdRi2qZxxYubRs&hl=en` | 400 | 230 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="cU4gHO_MVlzcFbQFMqea9Q">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:41:53.838 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.842 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.846 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:41:53.851 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:41:53.860 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.866 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.875 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.880 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.884 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.893 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:53.898 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047706269,"pageloadId":"660ac319-009e-4720-9acd-c3aa49d2bfaf","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4880,"path":"/app/","element":"#_r_1_","size":6742,"rld":0,"rlt":0,"erd":4667,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:41:54.312 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047706269,"pageloadId":"660ac319-009e-4720-9acd-c3aa49d2bfaf","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:41:54.315 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047713915,"pageloadId":"a92d88c6-89ca-40f7-8b03-348b257d8f94","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:41:54.323 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:41:54.330 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:41:54.347 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:41:54.491 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"233ofe8g","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:41:53.780Z","durationMs":7511},{"kind":"signIn","occurredAt":"2026-12-23T17:41:53.780Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:42:08.449 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ihVuTEx2","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:42:08.442Z","durationMs":10448}]}` | — |
| 19:42:08.469 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798047718066,"pageloadId":"0814658a-70fc-4207-a4ee-a6929d5d30a1","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6052,"path":"/app/dashboards/","elem…` | — |
| 19:42:29.716 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"mbwWTTtx","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:42:29.701Z","durationMs":18194}]}` | — |
| 19:42:29.718 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:42:50.530 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"emIk1oLN","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:42:50.509Z","durationMs":18126}]}` | — |
| 19:42:50.530 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:43:11.619 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:43:11.619 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-qG9hCwq","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:43:11.605Z","durationMs":18314}]}` | — |
| 19:43:17.423 | GET | `/api/file/readStreamFile?path=private/finance/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/contracts/preview_cd2b0161-d69f-4da2-b54d-97f33b0e9d48.jpg` | 404 | 554 | — | `{"error":-3,"code":404,"message":"Item not found"}` |
| 19:43:17.427 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-1-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90001.jpg` | 404 | 1376 | — | — |
| 19:43:17.433 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-2-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90002.jpg` | 404 | 1602 | — | — |
| 19:43:17.437 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-3-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90003.jpg` | 404 | 1687 | — | — |
| 19:43:17.440 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-4-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90004.jpg` | 404 | 1756 | — | — |
| 19:43:17.447 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-5-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90005.jpg` | 404 | 1443 | — | — |
| 19:43:17.450 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-6-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90006.jpg` | 404 | 1856 | — | — |
| 19:43:17.457 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-7-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90007.jpg` | 404 | 4136 | — | — |
| 19:43:17.466 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-8-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90008.jpg` | 404 | 1927 | — | — |
| 19:43:17.479 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-9-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90009.jpg` | 404 | 4238 | — | — |
| 19:43:17.483 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-10-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90010.jpg` | 404 | 2132 | — | — |
| 19:43:17.487 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-11-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90011.jpg` | 404 | 2225 | — | — |
| 19:43:17.491 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-12-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90012.jpg` | 404 | 1992 | — | — |
| 19:43:17.494 | GET | `/api/file/readStreamFile?path=private/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/demo/filesAndFolders-13-5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/preview_OC-90013.jpg` | 404 | 3612 | — | — |

… и още 83 заявки (показани са първите 40).

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:41:54 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:41:51.697 — Failed to load resource: the server responded with a status of 400 ()
- 19:41:51.864 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 19:43:17.710 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:18.811 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:18.848 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:18.900 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.044 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.133 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.207 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.313 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.410 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.491 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.622 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:19.717 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:20.016 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.114 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.123 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.213 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.326 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.399 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.610 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.650 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.722 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.836 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:21.890 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:22.114 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:22.245 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.357 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.427 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.519 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.651 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.745 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.958 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:23.962 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:24.033 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:24.119 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:24.264 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:24.368 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:25.801 — Failed to load resource: the server responded with a status of 404 ()
- 19:43:25.866 — Failed to load resource: the server responded with a status of 404 ()

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![600-documents-menu-look-5-_screenshot.png](./600-documents-menu-look-5-_screenshot.png)


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
