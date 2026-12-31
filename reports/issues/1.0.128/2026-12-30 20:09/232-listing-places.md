# 232-listing-places — Listings › Listing places — място към наша обява: празна форма отказана, запис, проверка през API, редакция, изтриване; права (manager и revenue manager нямат страницата)

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.130
- Спек: `tests/e2e/232-listing-places.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: rights: manager has no Listing places (no right on listingPlace — an expected refusal)

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: no „Create a new listing place“

expect(locator).toBeHidden() failed

Locator:  locator('[data-test="grid-create"]').or(locator('.cc-grid-toolbar button').filter({ has: locator('.anticon-plus-circle') })).or(getByRole('button', { name: /^Create\b/ })).first()
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - manager: no „Create a new listing place“ with timeout 15000ms
  - waiting for locator('[data-test="grid-create"]').or(locator('.cc-grid-toolbar button').filter({ has: locator('.anticon-plus-circle') })).or(getByRole('button', { name: /^Create\b/ })).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `232_rights_manager_has_no_Listing_places_no_right_on_listingPlace_an_expected_refusa__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:53:04.062 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.066 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.068 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:53:04.072 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:53:04.079 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.082 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.088 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.091 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.101 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798663976629,"pageloadId":"07fde520-40db-447c-810a-1f0385750f3b","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4296,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 22:53:04.437 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.440 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.445 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.448 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798663976629,"pageloadId":"07fde520-40db-447c-810a-1f0385750f3b","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 22:53:04.451 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798663984156,"pageloadId":"4010130c-0b15-4b6f-8eaf-8e57b8e7ab89","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 22:53:04.456 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:53:04.459 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:53:04.463 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:53:04.735 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"l-2xxAq3","context":{"platform":"desktop","appVersion":"1.0.130","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T20:53:04.149Z","durationMs":7520},{"kind":"signIn","occurredAt":"2026-12-30T20:53:04.149Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:53:24.221 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"n4CfDpfW","events":[{"kind":"menuClick","occurredAt":"2026-12-30T20:53:20.928Z","route":"/app/listingsMenu/listings","target":"Listings"},{"kind":"sessionEnd","occurredAt":"2026-12-30T20:53:24.213Z","durationMs":16669}]}` | — |
| 22:53:24.222 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798663995850,"pageloadId":"af37f86f-b62b-43b0-b340-700ac030b9d4","n":3,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/listingsMenu/listings","referrer":"https://next.hostify.com/app/dashboards/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","inp":{"value":920,"path":"/ap…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:53:04 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listingPlaces
3. Спек `tests/e2e/232-listing-places.spec.ts`, проверка „rights: manager has no Listing places (no right on listingPlace — an expected refusal)“.

**Скрийншоти**

![232-listing-places-1-screenshot.png](./232-listing-places-1-screenshot.png)


---

Какво проверява спекът: 232 — Listings › Listing places (by its address, not in the menu): a place near OUR listing through the form (the QA person,
