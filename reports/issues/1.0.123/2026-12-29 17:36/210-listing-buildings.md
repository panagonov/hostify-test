# 210-listing-buildings — Listings › Buildings — сграда през формата: отказ на празна, запис, четене през API, редакция, изтриване; връзката сграда → единица на наша обява; права по роли

- Пуск: 2026-12-29_17-36-11 · Приложение: https://next.hostify.com · Версия: 1.0.123
- Спек: `tests/e2e/210-listing-buildings.spec.ts`
- Казуси: 1 от 9 проверки

## Казус 1: the link: our building given to a unit of our listing through the unit's form; removed

_Нов в този пуск._

**Какво се обърка**

```
Error: STOP — listing "QA Building Listing 1229-2004" (d1861a59-a4c7-4de8-b98b-61da0326ec72) could not be removed at 2026-12-29T18:06:49.452Z: Access denied. Not retried.
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `210_the_link_our_building_given_to_a_unit_of_our_listing_through_the_unit_s_form_rem__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 20:06:05.942 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.946 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.949 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 20:06:05.963 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:06:05.967 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.970 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.975 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.980 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:05.985 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798567558660,"pageloadId":"955d4466-d42e-449c-beac-2da94e1ead63","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4912,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 20:06:06.001 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:06.018 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:06.035 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:06.046 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798567558660,"pageloadId":"955d4466-d42e-449c-beac-2da94e1ead63","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 20:06:06.061 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798567566033,"pageloadId":"a743df13-de78-4d2a-b7ed-c61bab8fe912","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 20:06:06.072 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:06:06.100 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:06:06.285 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:06.569 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"18ZgGpGP","context":{"platform":"desktop","appVersion":"1.0.123","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T18:06:06.015Z","durationMs":7356},{"kind":"signIn","occurredAt":"2026-12-29T18:06:06.016Z","route":"/app/"},{"kind":"pageOp…` | — |
| 20:06:39.153 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:06:39.153 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"G3EOGSvR","events":[{"kind":"sessionEnd","occurredAt":"2026-12-29T18:06:39.122Z","durationMs":29566}]}` | — |
| 20:06:50.174 | DELETE | `/api/listing?id=d1861a59-a4c7-4de8-b98b-61da0326ec72` | 403 | 93 | — | `{"error":-1,"message":"Access denied","reason":"listing is a platform record — only superAdmin writes it"}` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 20:06:06 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/210-listing-buildings.spec.ts`, проверка „the link: our building given to a unit of our listing through the unit's form; removed“.

**Скрийншоти**

![210-listing-buildings-1-screenshot.png](./210-listing-buildings-1-screenshot.png)


---

Какво проверява спекът: 210 — Listings › Buildings: one building through its form, from create to remove.
