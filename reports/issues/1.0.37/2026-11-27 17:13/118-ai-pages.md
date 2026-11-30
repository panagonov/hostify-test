# 118-ai-pages — страниците извън inventory — AI страниците и Settings › Dashboards се отварят, гледат се, формите се затварят с Cancel

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/118-ai-pages.spec.ts`
- Казуси: 3 от 5 проверки

## Казус 1: manager: the pages of its live menu open without a refusal

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: checkFindings is answered without a 4xx / 5xx

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `118_manager_the_pages_of_its_live_menu_open_without_a_refusal__trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:19:58.407 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.414 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.420 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:19:58.423 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:19:58.433 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.436 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.440 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.445 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.449 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.452 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.602 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:19:58.704 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"aOki3C0M","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:19:58.393Z","durationMs":6659},{"kind":"signIn","occurredAt":"2026-11-27T17:19:58.394Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:20:06.610 | POST | `/api/security/accounts` | 404 | 80 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:20:28.726 | POST | `/api/security/accounts` | 404 | 108 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:20:34.534 | POST | `/api/security/accounts` | 404 | 89 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:20:47.372 | POST | `/api/security/accounts` | 404 | 79 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:20:49.709 | POST | `/api/security/accounts` | 404 | 110 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:21:19.114 | POST | `/api/security/accounts` | 404 | 125 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:19:58 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:20:06.733 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:20:28.838 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:20:34.627 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:20:47.453 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:20:49.809 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:21:19.209 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/dashboardDefinitions
3. Спек `tests/e2e/118-ai-pages.spec.ts`, проверка „manager: the pages of its live menu open without a refusal“ — стъпките:
4. checkFindings
5. listingBenchmarks
6. conversationScores
7. aiUsages
8. dashboardDefinitions

**Скрийншоти**

![118-ai-pages-1-screenshot.png](./118-ai-pages-1-screenshot.png)


**Предупреждения в конзолата**

- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

## Казус 2: revenueManager: the pages of its live menu open without a refusal

_Нов в този пуск._

**Какво се обърка**

```
Error: revenueManager: checkFindings is answered without a 4xx / 5xx

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `118_revenueManager_the_pages_of_its_live_menu_open_without_a_refusal__trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:22:21.348 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.353 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.364 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:22:21.366 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:22:21.372 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.397 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.402 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.418 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.421 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.428 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.655 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:22:21.769 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"FkWA1eKc","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:22:21.328Z","durationMs":6936},{"kind":"signIn","occurredAt":"2026-11-27T17:22:21.329Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:22:28.502 | POST | `/api/security/accounts` | 404 | 91 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:22:46.734 | POST | `/api/security/accounts` | 404 | 85 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:22:52.503 | POST | `/api/security/accounts` | 404 | 91 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:23:05.535 | POST | `/api/security/accounts` | 404 | 193 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:22:21 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:22:28.581 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:22:46.822 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:22:52.585 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:23:05.615 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/dashboardDefinitions
3. Спек `tests/e2e/118-ai-pages.spec.ts`, проверка „revenueManager: the pages of its live menu open without a refusal“ — стъпките:
4. checkFindings
5. listingBenchmarks
6. dashboardDefinitions

**Скрийншоти**

![118-ai-pages-2-screenshot.png](./118-ai-pages-2-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

## Казус 3: bookingAgent: the pages of its live menu open without a refusal

_Нов в този пуск._

**Какво се обърка**

```
Error: bookingAgent: checkFindings is answered without a 4xx / 5xx

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `118_bookingAgent_the_pages_of_its_live_menu_open_without_a_refusal__trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:23:53.005 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.009 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.014 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:23:53.025 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:23:53.028 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.035 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.038 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.042 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.045 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.050 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.370 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:23:53.376 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"xgwSyfbB","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:23:52.991Z","durationMs":6573},{"kind":"signIn","occurredAt":"2026-11-27T17:23:52.991Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:24:01.139 | POST | `/api/security/accounts` | 404 | 110 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:24:17.813 | POST | `/api/security/accounts` | 404 | 78 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:24:23.831 | POST | `/api/security/accounts` | 404 | 132 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 19:24:26.508 | POST | `/api/security/accounts` | 404 | 140 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:23:53 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:24:01.236 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:24:17.905 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:24:23.931 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 19:24:26.594 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/dashboardDefinitions
3. Спек `tests/e2e/118-ai-pages.spec.ts`, проверка „bookingAgent: the pages of its live menu open without a refusal“ — стъпките:
4. checkFindings
5. conversationScores
6. dashboardDefinitions

**Скрийншоти**

![118-ai-pages-3-screenshot.png](./118-ai-pages-3-screenshot.png)


**Предупреждения в конзолата**

- [ReviewsMenuChannels] TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 118 — the pages the inventory of 2026-11-05 does not know, so 010 / 011 never open them: AI › Check findings,
