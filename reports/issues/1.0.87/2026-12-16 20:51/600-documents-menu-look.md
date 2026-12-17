# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/600-documents-menu-look.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: documentCustomFields: the column /^HOSTIFY TYPE$/i

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

**Още 2 грешк(и) в същата проверка (меки)**

```
Error: the column "Name" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted descend: \"myDATA document type\" before \"myDATA MARK\" (rows 3, 4)"
```
```
Error: the filter „Index“ offers the index of the fields (document), not „No data“

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 15 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:17:25.485 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.488 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.492 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:17:25.500 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:17:25.503 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.506 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.510 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.513 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.517 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.523 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.777 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:17:25.781 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:17:25.787 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:17:25.883 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RhglWO3v","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:17:25.478Z","durationMs":7075},{"kind":"signIn","occurredAt":"2026-12-16T21:17:25.478Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:19:19.751 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"EfkonW8X","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T21:19:19.735Z","durationMs":110959}]}` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:17:25 — презареждане на страницата.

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
12. contracts: opens through the menu and is looked at
13. contractLifecycle: opens through the menu and is looked at
14. contractStatuses: opens through the menu and is looked at
15. every column has a header and the actions column is the last one
16. sort the column "Parent item" ascending (click its header)
17. sort the column "Parent item" descending (click its header)
18. sort the column "Name" ascending (click its header)
19. sort the column "Name" descending (click its header)
20. filter the column "Name" by "Terminated" (its filter icon), then Clear all
21. sort the column "Active" ascending (click its header)
22. sort the column "Active" descending (click its header)
23. sort the column "Required" ascending (click its header)
24. sort the column "Required" descending (click its header)
25. contractStatuses: the filter „active“ offers Yes and No, and Yes leaves only Yes
26. contractStatuses: the filter „required“ offers Yes and No, and Yes leaves only Yes
27. documentCategories: opens through the menu and is looked at
28. every column has a header and the actions column is the last one
29. sort the column "Name" ascending (click its header)
30. sort the column "Name" descending (click its header)
31. filter the column "Name" by "order" (its filter icon), then Clear all
32. filter the column "Parent item" by "Vendor" (its filter icon), then Clear all
33. sort the column "Is contract" ascending (click its header)
34. sort the column "Is contract" descending (click its header)
35. sort the column "Active" ascending (click its header)
36. sort the column "Active" descending (click its header)
37. documentCategories: the filter „isContract“ offers Yes and No, and Yes leaves only Yes
38. documentCategories: the filter „active“ offers Yes and No, and Yes leaves only Yes
39. documentCustomFields: opens through the menu and is looked at
40. every column has a header and the actions column is the last one
41. sort the column "Name" ascending (click its header)
42. sort the column "Name" descending (click its header)
43. filter the column "Name" by "ΑΤΑΚ" (its filter icon), then Clear all
44. sort the column "Field type" ascending (click its header)
45. sort the column "Field type" descending (click its header)
46. sort the column "Index" ascending (click its header)
47. sort the column "Index" descending (click its header)
48. sort the column "Required" ascending (click its header)
49. sort the column "Required" descending (click its header)
50. sort the column "Show as list column" ascending (click its header)
51. sort the column "Show as list column" descending (click its header)
52. sort the column "Inherit to child listings" ascending (click its header)
53. sort the column "Inherit to child listings" descending (click its header)
54. sort the column "Date created" ascending (click its header)
55. sort the column "Date created" descending (click its header)
56. filter the column "Date created" by "2026" (its filter icon), then Clear all
57. documentCustomFields: the filter „required“ offers Yes and No, and Yes leaves only Yes
58. documentRelations: opens through the menu and is looked at
59. every column has a header and the actions column is the last one
60. Add documents: the drop zone is there; Browse files and Upload folder are read, never pressed (the AI credit)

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


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
