# 521-reviews-dashboard — Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.131
- Спек: `tests/e2e/521-reviews-dashboard.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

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
| 23:28:42.530 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.533 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.542 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:28:42.545 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:28:42.555 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.558 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.563 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.566 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.581 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666114756,"pageloadId":"5e246a41-2399-479a-9c08-86044181933e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4520,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 23:28:42.900 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.906 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:42.999 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:43.022 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666114756,"pageloadId":"5e246a41-2399-479a-9c08-86044181933e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 23:28:43.025 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666122635,"pageloadId":"1c680305-9a1b-48b9-9b2b-2080b7a52c51","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 23:28:43.029 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:28:43.032 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:28:43.039 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:28:43.102 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dtyYEcsu","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:28:42.628Z","durationMs":7873},{"kind":"signIn","occurredAt":"2026-12-30T21:28:42.628Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:28:54.702 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"oZm4AWwM","context":{"platform":"desktop","appVersion":"1.0.131","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T21:28:46.411Z","durationMs":3821},{"kind":"signIn","occurredAt":"2026-12-30T21:28:46.411Z","route":"/app/"},{"kind":"pageOp…` | — |
| 23:28:54.706 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666126416,"pageloadId":"5527e2eb-d1d2-4e43-90ef-435cd353edc8","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6856,"path":"/app/dashboards/","elem…` | — |
| 23:29:14.853 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"6LiwL64x","events":[{"kind":"sessionEnd","occurredAt":"2026-12-30T21:29:14.829Z","durationMs":16955}]}` | — |
| 23:29:14.854 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798666134600,"pageloadId":"6e235e13-0021-43b7-b5a4-4afd0ee41a47","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3676,"path":"/app/reviewsMenu/internalReviewsMenu/internalRevie…` | — |
| 23:36:13.708 | DELETE | `/api/guest?id=YyzayKIBwwV1_ahLxWar` | 200 | 177 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":2}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:28:43 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews
3. Спек `tests/e2e/521-reviews-dashboard.spec.ts`, проверка „our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back“ — стъпките:
4. the account’s numbers: +2, one more at 4★ and at 3★

**Скрийншоти**

![521-reviews-dashboard-1-screenshot.png](./521-reviews-dashboard-1-screenshot.png)


---

Какво проверява спекът: 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
