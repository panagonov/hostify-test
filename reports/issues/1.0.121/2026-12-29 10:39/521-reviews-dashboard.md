# 521-reviews-dashboard — Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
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

Trace: `521_our_two_reviews_give_the_exact_numbers_on_the_dashboard_Reporting_and_the_record__trace.zip` · 24 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 14:53:47.354 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.357 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.362 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 14:53:47.370 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:53:47.380 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.384 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.388 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.391 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.410 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798548819825,"pageloadId":"8568e651-824c-4f83-9732-73ad47c2689a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4464,"path":"/app/","element":"div.ant-modal-container>div.ant-modal-header","size":3708,"url":"https://next.h…` | — |
| 14:53:47.711 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.715 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.718 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.721 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798548819825,"pageloadId":"8568e651-824c-4f83-9732-73ad47c2689a","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 14:53:47.725 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798548827448,"pageloadId":"e84ac0fb-a132-482a-874d-d4b4447393be","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 14:53:47.731 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:53:47.736 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:53:47.740 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:53:47.932 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_RHnVQvL","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T12:53:47.437Z","durationMs":7613},{"kind":"signIn","occurredAt":"2026-12-29T12:53:47.438Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:53:58.882 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"iK8d1iub","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T12:53:51.228Z","durationMs":3810},{"kind":"signIn","occurredAt":"2026-12-29T12:53:51.228Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:53:58.883 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:54:18.981 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BwOx7pb0","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T12:54:18.960Z","durationMs":16955}]}` | — |
| 14:54:18.982 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:01:15.739 | DELETE | `/api/guest?id=XGHcwaIBdjuH7G_t_jhZ` | 200 | 185 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":2}]"}` |
| 15:01:16.573 | DELETE | `/api/listing?id=d008e808-3f02-462d-9c83-b1c6e2160aad` | 200 | 169 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":4},{\"key\":\"hostify-automation_run\",\"doc_count\":2},{\"key\":\"hostify-cal_reservation\",\"doc_count\":2},{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-reservation\",\"doc_count\":2},{\"key\":\"ho…` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 14:53:47 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews
3. Спек `tests/e2e/521-reviews-dashboard.spec.ts`, проверка „our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back“ — стъпките:
4. the account’s numbers: +2, one more at 4★ and at 3★

**Скрийншоти**

![521-reviews-dashboard-1-screenshot.png](./521-reviews-dashboard-1-screenshot.png)


---

Какво проверява спекът: 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
