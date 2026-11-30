# 118-ai-pages — страниците извън inventory — AI страниците и Settings › Dashboards се отварят, гледат се, формите се затварят с Cancel

- Пуск: 2026-11-30_13-02-08 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/118-ai-pages.spec.ts`
- Казуси: 1 от 5 проверки

## Казус 1: bookingAgent: the pages of its live menu open without a refusal

_Нов в този пуск._

**Какво се обърка**

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('.cc-sidebar').locator('[data-test="apps"]')
    - locator resolved to <div data-test="apps" class="cc-menu-item ">…</div>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="ant-modal-wrap ant-modal-centered">…</div> from <div>…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
```
- конзола: {name: Tag, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 6311 failed. — `/app/static/js/main.bc9f119c.js`
- конзола: {name: Actions, path: hydra/components/gridField, error: ChunkLoadError: Loading CSS chunk 72226 failed. — `/app/static/js/main.bc9f119c.js`
- конзола: Summary cards: load failed Response — `/app/static/js/main.bc9f119c.js`
- сървърът отговори: POST 502 — `/api/summary`
- конзола: ChunkLoadError: Loading CSS chunk 28717 failed. — `/app/static/js/main.bc9f119c.js`
- сървърът отговори: POST 502 — `/api/userEvent/collect`
- конзола: {name: Currency, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 13418 failed. — `/app/static/js/main.bc9f119c.js`
- конзола: {name: LinkHighlight, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 38087 failed. — `/app/static/js/main.bc9f119c.js`
- конзола: {name: Date, path: hydra/components/gridField, error: ChunkLoadError: Loading CSS chunk 89667 failed. — `/app/static/js/main.bc9f119c.js`
- конзола: {name: Number, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 55524 failed. — `/app/static/js/main.bc9f119c.js`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `118_bookingAgent_the_pages_of_its_live_menu_open_without_a_refusal__trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:16:45.557 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.563 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.565 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:16:45.568 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:16:45.571 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.574 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.578 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.581 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.585 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.588 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.828 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:16:45.860 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-rNt0lMJ","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:16:45.531Z","durationMs":6602},{"kind":"signIn","occurredAt":"2026-11-30T11:16:45.531Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 13:16:53.219 | POST | `/api/security/accounts` | 404 | 82 | `{}` | `<!DOCTYPE html>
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
| 13:17:00.912 | POST | `/api/summary` | 502 | 70 | `{"index":"reservation","cards":[{"id":"default_0","labelAuto":true,"measure":{"type":"count","basis":"all"}},{"id":"default_1","labelAuto":true,"measure":{"type":"aggregate","field":"revenue","fn":"sum"},"display":{"subline":"avgPerRow"}},{"id":"default_2","labelAuto":true,"measure":{"type":"breakdown","field":"status"}},{"id":"default_3","labelAuto":true,"measure":{"type":"breakdown","field":"sou…` | `<html>
<head><title>502 Bad Gateway</title></head>
<body>
<center><h1>502 Bad Gateway</h1></center>
<hr><center>nginx</center>
</body>
</html>
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendl…` |
| 13:17:00.928 | POST | `/api/userEvent/collect` | 502 | 70 | `{"sid":"HJhxq0bW","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:16:49.535Z","durationMs":3939},{"kind":"signIn","occurredAt":"2026-11-30T11:16:49.535Z","route":"/app/"},{"kind":"pageOpe…` | `<html>
<head><title>502 Bad Gateway</title></head>
<body>
<center><h1>502 Bad Gateway</h1></center>
<hr><center>nginx</center>
</body>
</html>
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendl…` |
| 13:17:09.548 | POST | `/api/userEvent/collect` | 502 | 77 | `{"sid":"HJhxq0bW","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:16:49.535Z","durationMs":3939},{"kind":"signIn","occurredAt":"2026-11-30T11:16:49.535Z","route":"/app/"},{"kind":"pageOpe…` | `<html>
<head><title>502 Bad Gateway</title></head>
<body>
<center><h1>502 Bad Gateway</h1></center>
<hr><center>nginx</center>
</body>
</html>
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendly error page -->
<!-- a padding to disable MSIE and Chrome friendl…` |

Освен тях: 33 файла на приложението (js / css / изображения), прекъснати в 13:16:45, 13:17:00, 13:17:01 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 13:16:53.333 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 13:17:00.927 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:00.936 — {name: Tag, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 6311 failed.
(error: https://hostify.bioseek.eu/app/static/js/6311.f7…}
- 13:17:00.991 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.001 — {name: Actions, path: hydra/components/gridField, error: ChunkLoadError: Loading CSS chunk 72226 failed.
(error: https://hostify.bioseek.eu/app/static/css/7…}
- 13:17:01.075 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.098 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.154 — Summary cards: load failed Response
- 13:17:01.203 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.496 — ChunkLoadError: Loading CSS chunk 28717 failed.
(error: https://hostify.bioseek.eu/app/static/css/28717.270b6d5f.chunk.css)
    at o.onerror.o.onload (https://hostify.bioseek.eu/app/static/js/main.bc9
- 13:17:01.497 — ChunkLoadError: Loading CSS chunk 28717 failed.
(error: https://hostify.bioseek.eu/app/static/css/28717.270b6d5f.chunk.css)
    at o.onerror.o.onload (https://hostify.bioseek.eu/app/static/js/main.bc9
- 13:17:01.511 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.514 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.520 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.522 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.522 — {name: Currency, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 13418 failed.
(error: https://hostify.bioseek.eu/app/static/js/13418.…}
- 13:17:01.763 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.764 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.768 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.799 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.853 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.854 — {name: LinkHighlight, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 38087 failed.
(error: https://hostify.bioseek.eu/app/static/js/38087.…}
- 13:17:01.927 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.927 — {name: Date, path: hydra/components/gridField, error: ChunkLoadError: Loading CSS chunk 89667 failed.
(error: https://hostify.bioseek.eu/app/static/css/8…}
- 13:17:01.928 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.931 — {name: Number, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 55524 failed.
(error: https://hostify.bioseek.eu/app/static/js/55524.…}
- 13:17:01.940 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.940 — {name: Highlight, path: hydra/components/gridField, error: ChunkLoadError: Loading chunk 65559 failed.
(error: https://hostify.bioseek.eu/app/static/js/65559.…}
- 13:17:01.941 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.943 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:01.943 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:06.143 — WebSocket connection to 'wss://hostify.bioseek.eu/?token=‹скрито›&sid=HJhxq0bW' failed: Error during WebSocket handshake: Unexpected response code: 502
- 13:17:09.623 — Failed to load resource: the server responded with a status of 502 (Bad Gateway)
- 13:17:11.372 — WebSocket connection to 'wss://hostify.bioseek.eu/?token=‹скрито›&sid=HJhxq0bW' failed: Error during WebSocket handshake: Unexpected response code: 502
- 13:17:16.578 — WebSocket connection to 'wss://hostify.bioseek.eu/?token=‹скрито›&sid=HJhxq0bW' failed: Error during WebSocket handshake: Unexpected response code: 502

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/channelManager/channelsHub
3. Спек `tests/e2e/118-ai-pages.spec.ts`, проверка „bookingAgent: the pages of its live menu open without a refusal“.
4. Developer tools › Network: заявките по-горе отговарят така.
5. Developer tools › Console показва грешките по-горе.

**Скрийншоти**

![118-ai-pages-1-screenshot.png](./118-ai-pages-1-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 118 — the pages the inventory of 2026-11-05 does not know, so 010 / 011 never open them: AI › Check findings,
