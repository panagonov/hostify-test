# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.131
- Спек: `tests/e2e/600-documents-menu-look.spec.ts`
- Казуси: 5 от 6 проверки

## Казус 1: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the pages of Documents for the administrator

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -4,9 +4,10 @@
    "contracts",
    "documentCategories",
    "documentCustomFields",
    "documentErrorReports",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:37:01.958 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:01.961 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:01.966 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:37:01.970 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:37:01.976 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:01.979 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:01.986 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:01.993 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:02.007 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666612632,"pageloadId":"902b82f4-f7e0-45ed-b543-5bfc90738fec","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5036,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":5210,"url":"https://next.h…` | — |
| 23:37:02.409 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:02.412 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:02.415 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:02.419 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666612632,"pageloadId":"902b82f4-f7e0-45ed-b543-5bfc90738fec","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:37:02.424 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666622048,"pageloadId":"4e8684fa-9258-47eb-82a2-35b00950daf0","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:37:02.433 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:37:02.443 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:37:02.449 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:37:02.645 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"hWk3nQSz","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:37:02.033Z","durationMs":9401},{"kind":"signIn","occurredAt":"2026-12-30T21:37:02.033Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 23:37:02 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written“ — стъпките:
4. the menu: Other features › Documents holds the ten pages

**Скрийншоти**

![600-documents-menu-look-1-_screenshot.png](./600-documents-menu-look-1-_screenshot.png)


## Казус 2: manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the pages of Documents for manager

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -4,9 +4,10 @@
    "contracts",
    "documentCategories",
    "documentCustomFields",
    "documentErrorReports",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_manager_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_ones__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:38:07.977 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:07.989 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:07.996 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:38:08.005 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:38:08.008 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.016 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.024 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.035 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666680363,"pageloadId":"5afa1b33-77be-41b8-a2c6-979be9577ce6","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4532,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 23:38:08.369 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.372 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.375 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.381 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666680363,"pageloadId":"5afa1b33-77be-41b8-a2c6-979be9577ce6","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:38:08.385 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666687956,"pageloadId":"412d771e-a33f-4911-92bc-628efe071116","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:38:08.388 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:38:08.392 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:38:08.396 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:08.623 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LKjfrgwq","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:38:07.949Z","durationMs":7586},{"kind":"signIn","occurredAt":"2026-12-30T21:38:07.949Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:38:25.257 | GET | `/api/document/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 17 файла на приложението (js / css / изображения), прекъснати в 23:38:08, 23:38:25 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-2-screenshot.png](./600-documents-menu-look-2-screenshot.png)


## Казус 3: accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the pages of Documents for accountant

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -4,9 +4,10 @@
    "contracts",
    "documentCategories",
    "documentCustomFields",
    "documentErrorReports",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_accountant_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_o__trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:38:40.182 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.190 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.194 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.206 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.210 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.221 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.229 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666711272,"pageloadId":"296cc5c3-95f3-4c66-b50b-a59b200e314e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5932,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 23:38:40.533 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.539 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.550 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.554 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666711272,"pageloadId":"296cc5c3-95f3-4c66-b50b-a59b200e314e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:38:40.558 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666720288,"pageloadId":"4a123ba1-7e77-4e4e-9c22-9f11d3839cd4","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:38:40.594 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:38:40.602 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:38:40.608 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:38:40.843 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LWX0c2px","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:38:40.273Z","durationMs":9002},{"kind":"signIn","occurredAt":"2026-12-30T21:38:40.274Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 28 файла на приложението (js / css / изображения), прекъснати в 23:38:40, 23:38:55 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-3-screenshot.png](./600-documents-menu-look-3-screenshot.png)


## Казус 4: revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the pages of Documents for revenueManager

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

  Array [
    "documentCustomFields",
    "documentErrorReports",
    "documentExpectations",
+   "documentManagement",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_revenueManager_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidde__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:39:09.918 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.922 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.929 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:39:09.933 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:09.942 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.947 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.955 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.960 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:09.975 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666741029,"pageloadId":"97223477-8dc0-4c77-a488-64ee65b8ca07","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5620,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 23:39:10.310 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:10.314 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:10.319 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:10.327 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666741029,"pageloadId":"97223477-8dc0-4c77-a488-64ee65b8ca07","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:39:10.338 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666750032,"pageloadId":"3fffd6bf-8db4-435b-89f6-c6ebfaf81392","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:39:10.345 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:10.356 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:10.362 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:10.565 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"xqLp0Ps1","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:39:10.008Z","durationMs":8980},{"kind":"signIn","occurredAt":"2026-12-30T21:39:10.008Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:39:25.242 | GET | `/api/gridCustomField/search?index=document&size=1000&page=2` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:39:10 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-4-screenshot.png](./600-documents-menu-look-4-screenshot.png)


## Казус 5: bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the pages of Documents for bookingAgent

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

  Array [
    "documentCustomFields",
    "documentErrorReports",
    "documentExpectations",
+   "documentManagement",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `600_bookingAgent_the_Documents_group_holds_the_role_s_6_pages_each_opens_the_hidden___trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:39:40.333 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.341 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.347 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:39:40.350 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:40.358 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.364 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.381 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.401 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666770708,"pageloadId":"ec12b8b7-e656-40ac-997c-5b5dc92c5bc3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5760,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":4…` | — |
| 23:39:40.757 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.762 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.767 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.773 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666770708,"pageloadId":"ec12b8b7-e656-40ac-997c-5b5dc92c5bc3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:39:40.780 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666780452,"pageloadId":"91322911-5375-403d-9ff7-e736db7d8696","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:39:40.786 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:40.794 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:39:40.798 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:39:40.993 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"d-EOi6sd","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:39:40.445Z","durationMs":9737},{"kind":"signIn","occurredAt":"2026-12-30T21:39:40.445Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:39:54.935 | POST | `/api/userEvent/collect` | прекъсната (няма отговор) | -1 | `{"sid":"50C9UPkN","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:39:44.610Z","durationMs":4201},{"kind":"signIn","occurredAt":"2026-12-30T21:39:44.610Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 24 файла на приложението (js / css / изображения), прекъснати в 23:39:40, 23:39:54 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-5-_screenshot.png](./600-documents-menu-look-5-_screenshot.png)


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
