# 118-ai-pages — страниците извън inventory — AI страниците и Settings › Dashboards се отварят, гледат се, формите се затварят с Cancel

- Пуск: 2026-11-30_10-50-17 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/118-ai-pages.spec.ts`
- Казуси: 1 от 5 проверки

## Казус 1: admin: every page opens, is presentable, its form closes with Cancel, nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: nothing is written while the pages are looked at

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "PUT /notification",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `118_admin_every_page_opens_is_presentable_its_form_closes_with_Cancel_nothing_is_wri__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 11:25:55.393 | GET | `/api/demoData/status` | 200 | 96 | — | — |
| 11:25:55.403 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.412 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:25:55.428 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:25:55.443 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.447 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.455 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.462 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.470 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.471 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.537 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:25:55.766 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VwKBc9Lx","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:25:55.337Z","durationMs":7705},{"kind":"signIn","occurredAt":"2026-11-30T09:25:55.338Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:26:06.795 | POST | `/api/security/accounts` | 404 | 136 | `{}` | `<!DOCTYPE html>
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
| 11:26:16.167 | POST | `/api/security/accounts` | 404 | 79 | `{}` | `<!DOCTYPE html>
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
| 11:26:31.666 | POST | `/api/security/accounts` | 404 | 115 | `{}` | `<!DOCTYPE html>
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
| 11:26:37.596 | POST | `/api/security/accounts` | 404 | 132 | `{}` | `<!DOCTYPE html>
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
| 11:27:12.513 | POST | `/api/security/accounts` | 404 | 210 | `{}` | `<!DOCTYPE html>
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

Освен тях: 13 файла на приложението (js / css / изображения), прекъснати в 11:25:55 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 11:26:06.965 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:26:16.245 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:26:31.764 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:26:37.683 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:27:12.698 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/dashboardDefinitions
3. Спек `tests/e2e/118-ai-pages.spec.ts`, проверка „admin: every page opens, is presentable, its form closes with Cancel, nothing is written“ — стъпките:
4. checkFindings
5. every column has a header and the actions column is the last one
6. listingBenchmarks
7. conversationScores
8. every column has a header and the actions column is the last one
9. aiUsages
10. every column has a header and the actions column is the last one
11. dashboardDefinitions
12. every column has a header and the actions column is the last one

**Скрийншоти**

![118-ai-pages-1-shot-admin-checkFindings.png](./118-ai-pages-1-shot-admin-checkFindings.png)
![118-ai-pages-1-shot-admin-checkFindings-form.png](./118-ai-pages-1-shot-admin-checkFindings-form.png)
![118-ai-pages-1-shot-admin-listingBenchmarks.png](./118-ai-pages-1-shot-admin-listingBenchmarks.png)
![118-ai-pages-1-shot-admin-conversationScores.png](./118-ai-pages-1-shot-admin-conversationScores.png)
![118-ai-pages-1-shot-admin-conversationScores-form.png](./118-ai-pages-1-shot-admin-conversationScores-form.png)
![118-ai-pages-1-shot-admin-aiUsages.png](./118-ai-pages-1-shot-admin-aiUsages.png)
![118-ai-pages-1-shot-admin-aiUsages-form.png](./118-ai-pages-1-shot-admin-aiUsages-form.png)
![118-ai-pages-1-shot-admin-dashboardDefinitions.png](./118-ai-pages-1-shot-admin-dashboardDefinitions.png)
![118-ai-pages-1-screenshot.png](./118-ai-pages-1-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 118 — the pages the inventory of 2026-11-05 does not know, so 010 / 011 never open them: AI › Check findings,
