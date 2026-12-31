# 238-listings-bulk-edit-more — Listings › групова редакция, още полета — само две наши обяви, отметнати една по една (никога „Select all“): Pets allowed (ключ), Instant booking (избор), Bedrooms (число) наведнъж → и двете през API с новите стойности, нищо друго не се мени; върнати през същата форма и проверени през API

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.130 → 1.0.131
- Спек: `tests/e2e/238-listings-bulk-edit-more.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: Pets allowed, Instant booking, Bedrooms on both, read back; put back

_Нов в този пуск._

**Какво се обърка**

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.ant-drawer-section, .ant-drawer-content, .ant-modal-content, .form-page').filter({ has: getByText(/Edit 2 records/) }).last()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for locator('.ant-drawer-section, .ant-drawer-content, .ant-modal-content, .form-page').filter({ has: getByText(/Edit 2 records/) }).last()
    - found locator('.ant-modal-wrap:visible').filter({ hasText: /New version of the application/ }), intercepting action to run the handler
    - locator handler has finished, waiting for locator('.ant-modal-wrap:visible').filter({ hasText: /New version of the application/ }) to be hidden
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `238_Edit_2_records_Pets_allowed_Instant_booking_Bedrooms_on_both_read_back_put_back__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:59:01.656 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.660 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.665 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:59:01.673 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:01.677 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.686 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.688 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.697 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:01.704 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664333998,"pageloadId":"32641213-4da2-4efc-8ffc-0caf9fec76e8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4520,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 22:59:02.057 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:02.061 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:02.066 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:02.070 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664333998,"pageloadId":"32641213-4da2-4efc-8ffc-0caf9fec76e8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 22:59:02.074 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664341739,"pageloadId":"cb6c11cc-edd2-4523-9419-0c0688d2cc63","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 22:59:02.078 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:02.088 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:59:02.092 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:59:02.257 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gKfNIkzp","context":{"platform":"desktop","appVersion":"1.0.130","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T20:59:01.733Z","durationMs":7736},{"kind":"signIn","occurredAt":"2026-12-30T20:59:01.734Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:59:13.235 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664345207,"pageloadId":"9c5a443f-8049-4be8-97fe-0bfc1215a44b","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6304,"path":"/app/dashboards/","elem…` | — |
| 22:59:13.235 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"GtisjjhG","context":{"platform":"desktop","appVersion":"1.0.130","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T20:59:05.202Z","durationMs":3497},{"kind":"signIn","occurredAt":"2026-12-30T20:59:05.202Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:59:37.686 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2T2C9Hyx","events":[{"kind":"sessionEnd","occurredAt":"2026-12-30T20:59:37.651Z","durationMs":21325}]}` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:59:02 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/238-listings-bulk-edit-more.spec.ts`, проверка „Pets allowed, Instant booking, Bedrooms on both, read back; put back“ — стъпките:
4. three fields on both

**Скрийншоти**

![238-listings-bulk-edit-more-1-screenshot.png](./238-listings-bulk-edit-more-1-screenshot.png)


---

Какво проверява спекът: 238 — Listings › „Edit selected“ with MORE fields than 231's markup, one of each kind (the QA person, 2026-12-22: „bulk edit —
