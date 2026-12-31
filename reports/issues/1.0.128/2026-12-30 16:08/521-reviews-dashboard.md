# 521-reviews-dashboard — Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат

- Пуск: 2026-12-30_16-08-27 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/521-reviews-dashboard.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back

_Нов в този пуск._

**Какво се обърка**

```
Error: the count of internal reviews +2

expect(received).toBe(expected) // Object.is equality

Expected: 2
Received: 0

Call Log:
- Timeout 420000ms exceeded while waiting on the predicate
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `521_our_two_reviews_give_the_exact_numbers_on_the_dashboard_Reporting_and_the_record__trace.zip` · 23 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:24:27.666 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:24:27.671 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:24:27.683 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651460052,"pageloadId":"09511d3a-e4d3-48de-9b1e-ddd32ad6a5dd","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4692,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 19:24:27.691 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.692 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.692 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.692 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.693 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.701 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.920 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.923 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.927 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:27.930 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651460052,"pageloadId":"09511d3a-e4d3-48de-9b1e-ddd32ad6a5dd","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:24:27.933 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651467607,"pageloadId":"d528bfe2-2ba0-4244-ae14-00df306635fe","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:24:27.939 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:24:27.948 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:24:27.953 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:24:28.143 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"PuazPLtM","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:24:27.601Z","durationMs":7549},{"kind":"signIn","occurredAt":"2026-12-30T17:24:27.601Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:24:38.322 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"O6XZrX6t","context":{"platform":"desktop","appVersion":"1.0.128","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T17:24:31.031Z","durationMs":3437},{"kind":"signIn","occurredAt":"2026-12-30T17:24:31.031Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:24:38.335 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651471034,"pageloadId":"5931f060-6d84-4e0c-8c7b-04e5b10945c4","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6516,"path":"/app/dashboards/","elem…` | — |
| 19:24:59.017 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RSSNHBTL","events":[{"kind":"sessionEnd","occurredAt":"2026-12-30T17:24:58.997Z","durationMs":17548}]}` | — |
| 19:24:59.018 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798651478199,"pageloadId":"370d9a60-fcd0-4618-87a8-592b5be3dfff","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3640,"path":"/app/reviewsMenu/internalReviewsMenu/internalRevie…` | — |
| 19:31:55.696 | DELETE | `/api/guest?id=kSz7x6IBwwV1_ahLJiQJ` | 200 | 183 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":2}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:24:27, 19:24:28 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews
3. Спек `tests/e2e/521-reviews-dashboard.spec.ts`, проверка „our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back“ — стъпките:
4. the account’s numbers: +2, one more at 4★ and at 3★

**Скрийншоти**

![521-reviews-dashboard-1-screenshot.png](./521-reviews-dashboard-1-screenshot.png)


---

Какво проверява спекът: 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
