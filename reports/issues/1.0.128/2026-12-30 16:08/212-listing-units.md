# 212-listing-units — Listings › Listing units — единица на наша обява през формата: отказ на празна (Listing, Name), запис, четене през API, вижда се в таба Units на обявата, редакция, изтриване; единица и от самия таб Units; колоните; правата

- Пуск: 2026-12-30_16-08-27 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/212-listing-units.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: a unit of our listing goes through its form: refused empty, created, read back, in the listing's Units tab, edited, removed

_Нов в този пуск._

**Какво се обърка**

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('.ant-popover:visible .ant-btn-primary, .ant-modal-confirm:visible .ant-btn-primary, .ant-popconfirm:visible .ant-btn-primary').first()
    - locator resolved to <button type="button" class="ant-btn css-ry7cab css-var-_r_5_ ant-btn-primary ant-btn-color-primary ant-btn-variant-solid ant-btn-sm">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="scrollbar-container ps">…</div> from <div id="root">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `212_a_unit_of_our_listing_goes_through_its_form_refused_empty_created_read_back_in_t__trace.zip` · 22 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:26:57.189 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:26:57.194 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.194 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.194 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:26:57.195 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.195 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.209 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798648009566,"pageloadId":"4e6618f1-a9a2-4ca9-8c29-2fe32c89aac6","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4316,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 18:26:57.213 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.213 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.398 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.403 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.495 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.498 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798648009566,"pageloadId":"4e6618f1-a9a2-4ca9-8c29-2fe32c89aac6","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 18:26:57.503 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798648017060,"pageloadId":"690bd90a-2403-4bfe-b316-127f32d913bf","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 18:26:57.509 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:26:57.511 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:26:57.515 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:26:57.576 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"CP10ecSi","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T16:26:57.052Z","durationMs":7486},{"kind":"signIn","occurredAt":"2026-12-30T16:26:57.052Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:27:42.867 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"4HkOS9Iv","events":[{"kind":"sessionEnd","occurredAt":"2026-12-30T16:27:42.831Z","durationMs":42298}]}` | — |
| 18:27:42.867 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:28:02.099 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"880yQW8Y","events":[{"kind":"sessionEnd","occurredAt":"2026-12-30T16:28:02.078Z","durationMs":15941}]}` | — |
| 18:28:02.100 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798648062741,"pageloadId":"10858d74-908e-4f18-a2b7-f76a96507f57","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/listingsMenu/listingUnits","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5340,"path":"/app/listingsMenu/listingUnits","element":"#_r_1i_","size":63750,"rld":0…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 18:26:57 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/212-listing-units.spec.ts`, проверка „a unit of our listing goes through its form: refused empty, created, read back, in the listing's Units tab, edited, removed“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Unit A1 1230-1826" is created through the form and read back through the API
6. "QA Unit A1 1230-1826" is edited through the row's Edit and read back
7. "QA Unit A1 1230-1826" is removed through the row's Remove

**Скрийншоти**

![212-listing-units-1-shot-listingUnit-grid.png](./212-listing-units-1-shot-listingUnit-grid.png)
![212-listing-units-1-shot-form-listingUnit.png](./212-listing-units-1-shot-form-listingUnit.png)
![212-listing-units-1-shot-listingUnit-edit.png](./212-listing-units-1-shot-listingUnit-edit.png)
![212-listing-units-1-screenshot.png](./212-listing-units-1-screenshot.png)


---

Какво проверява спекът: 212 — Listings › Listing units (group 8; raised to FULL by the QA person 2026-12-16: „with two listings of ours, no channel,
