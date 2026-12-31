# 600-documents-menu-look — Documents — само гледане: менюто Other features › Documents при администратора и 4 роли, всяка от 10-те страници се отваря и оглежда, колоните и изгледите; качване на документ никога (AI кредит)

- Пуск: 2026-12-30_16-08-27 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/600-documents-menu-look.spec.ts`
- Казуси: 5 от 6 проверки

## Казус 1: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written

_Нов в този пуск._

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

Trace: `600_administrator_the_Documents_group_holds_the_ten_pages_each_opens_is_presentable___trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:32:37.368 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.371 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.385 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:32:37.390 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:37.394 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.397 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.401 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.406 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.413 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651949790,"pageloadId":"2533ba83-78c0-4250-8ecd-ece633de6383","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4380,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":3705,"url":"https://next.h…` | — |
| 19:32:37.698 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.701 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.704 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.709 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651949790,"pageloadId":"2533ba83-78c0-4250-8ecd-ece633de6383","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:32:37.712 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651957435,"pageloadId":"2f355471-8c9a-4a98-aafa-dc92e397735e","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:32:37.719 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:37.723 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:32:37.726 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:32:37.948 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LlfjezR9","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:32:37.429Z","durationMs":7640},{"kind":"signIn","occurredAt":"2026-12-30T17:32:37.429Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:32:52.833 | GET | `/api/document/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 19:32:37 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written“ — стъпките:
4. the menu: Other features › Documents holds the ten pages

**Скрийншоти**

![600-documents-menu-look-1-_screenshot.png](./600-documents-menu-look-1-_screenshot.png)


## Казус 2: manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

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
| 19:33:41.745 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.756 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.762 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:33:41.768 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:33:41.782 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.790 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.801 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.804 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:41.809 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652013749,"pageloadId":"680c31e5-eb93-4eb6-89d0-e55088e3e83a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4440,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":4…` | — |
| 19:33:42.168 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:42.172 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:42.175 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:42.180 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652013749,"pageloadId":"680c31e5-eb93-4eb6-89d0-e55088e3e83a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:33:42.201 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652021714,"pageloadId":"e5fbd6ce-d216-430d-b85d-1fb448c9af28","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:33:42.208 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:33:42.219 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:33:42.227 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:33:42.453 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"QNSX3FtK","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:33:41.705Z","durationMs":7956},{"kind":"signIn","occurredAt":"2026-12-30T17:33:41.705Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:33:57.398 | GET | `/api/gridCustomField/search?index=document&size=1000&page=2` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:33:42 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „manager: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-2-screenshot.png](./600-documents-menu-look-2-screenshot.png)


## Казус 3: accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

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

Trace: `600_accountant_the_Documents_group_holds_the_role_s_10_pages_each_opens_the_hidden_o__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:34:12.407 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.415 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.418 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.427 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.436 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.441 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.452 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652043250,"pageloadId":"34b5c7ad-4891-4acc-8048-43f8f2cea67a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5772,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 19:34:12.771 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.775 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.778 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:12.786 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652043250,"pageloadId":"34b5c7ad-4891-4acc-8048-43f8f2cea67a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:34:12.791 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652052514,"pageloadId":"7e281b2a-8fbc-4364-9033-3fd6073b99bd","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:34:12.800 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:12.804 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:12.808 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:13.086 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"oYOdxyj4","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:34:12.506Z","durationMs":9257},{"kind":"signIn","occurredAt":"2026-12-30T17:34:12.506Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:34:27.350 | GET | `/api/document/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:34:12, 19:34:27 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „accountant: the Documents group holds the role's 10 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-3-screenshot.png](./600-documents-menu-look-3-screenshot.png)


## Казус 4: revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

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
| 19:34:41.605 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.611 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.618 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:34:41.623 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:41.633 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.637 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.641 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.646 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.655 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652072671,"pageloadId":"a72969de-20a6-4c1a-b8dc-d70faa2135d0","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5436,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 19:34:41.966 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.972 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.978 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:41.983 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652072671,"pageloadId":"a72969de-20a6-4c1a-b8dc-d70faa2135d0","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:34:41.989 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652081680,"pageloadId":"94bf0ce8-dd18-403c-831b-d99b1dc07d4b","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:34:41.998 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:42.007 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:34:42.010 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:34:42.241 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"mBuoCoWB","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:34:41.636Z","durationMs":8965},{"kind":"signIn","occurredAt":"2026-12-30T17:34:41.636Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:34:57.612 | GET | `/api/gridCustomField/search?index=document&size=1000&page=2` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:34:42 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „revenueManager: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-4-screenshot.png](./600-documents-menu-look-4-screenshot.png)


## Казус 5: bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address

_Нов в този пуск._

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
| 19:35:11.784 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.788 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.793 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:35:11.798 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:35:11.802 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.811 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.828 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:11.844 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652103005,"pageloadId":"5ec22352-55e7-4465-a5a2-5c7032462d1f","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5404,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 19:35:12.156 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:12.159 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:12.163 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:12.166 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652103005,"pageloadId":"5ec22352-55e7-4465-a5a2-5c7032462d1f","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:35:12.174 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798652111884,"pageloadId":"93084686-f7b7-4123-8a4a-5ad6db01e313","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:35:12.178 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:35:12.185 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:35:12.189 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:35:12.362 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ZeneS04V","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:35:11.876Z","durationMs":8871},{"kind":"signIn","occurredAt":"2026-12-30T17:35:11.876Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:35:25.793 | POST | `/api/userEvent/collect` | прекъсната (няма отговор) | -1 | `{"sid":"lrLH86Yq","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:35:15.763Z","durationMs":3939},{"kind":"signIn","occurredAt":"2026-12-30T17:35:15.763Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:35:12 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/documentManagement/documents
3. Спек `tests/e2e/600-documents-menu-look.spec.ts`, проверка „bookingAgent: the Documents group holds the role's 6 pages; each opens; the hidden ones are refused by address“.

**Скрийншоти**

![600-documents-menu-look-5-_screenshot.png](./600-documents-menu-look-5-_screenshot.png)


---

Какво проверява спекът: 600 — Other features › Documents (group 9, approved by the QA person 2026-12-08): the menu and its ten pages, LOOK ONLY.
