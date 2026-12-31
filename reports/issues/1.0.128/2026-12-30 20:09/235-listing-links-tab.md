# 235-listing-links-tab — Обявата — таб Parent / Child & Links: връзка, създадена от самия таб на НАША обява-родител — празна отказана (3 задължителни, родителят е попълнен от обявата), запис, четене през API, вижда се в таба на родителя и в „Links pointing at this listing“ на детето, редакция и изтриване от таба

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.130
- Спек: `tests/e2e/235-listing-links-tab.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a link created from the parent's tab: refused empty, the parent prefilled, saved, read back, on both listings, edited, removed

_Нов в този пуск._

**Какво се обърка**

```
Error: Parent / source listing = the listing of the tab

expect(received).toBe(expected) // Object.is equality

Expected: "QA G1 TabLink Parent 1230-2257"
Received: ""

Call Log:
- Timeout 15000ms exceeded while waiting on the predicate
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `235_a_link_created_from_the_parent_s_tab_refused_empty_the_parent_prefilled_saved_re__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:57:40.084 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.089 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.092 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:57:40.097 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:57:40.100 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.104 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.108 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.113 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.135 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664252563,"pageloadId":"0d83e14c-07de-4563-9277-d7206ee9d81e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4684,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 22:57:40.429 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.432 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.436 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.440 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664252563,"pageloadId":"0d83e14c-07de-4563-9277-d7206ee9d81e","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 22:57:40.444 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664260165,"pageloadId":"20b96b4f-56c2-4c44-a9c0-28db61e6249f","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 22:57:40.449 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:57:40.455 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:57:40.458 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:57:40.626 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"msqUprh6","context":{"platform":"desktop","appVersion":"1.0.130","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T20:57:40.157Z","durationMs":7595},{"kind":"signIn","occurredAt":"2026-12-30T20:57:40.158Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:57:53.165 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Vc276Im4","context":{"platform":"desktop","appVersion":"1.0.130","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-30T20:57:43.728Z","durationMs":3603},{"kind":"signIn","occurredAt":"2026-12-30T20:57:43.728Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:57:53.165 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798664263732,"pageloadId":"f827120a-b1f9-4374-858f-29720f080175","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":8228,"path":"/app/dashboards/","elem…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:57:40 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings/87e0bd6d-1585-4048-b32b-02171caa5856/links
3. Спек `tests/e2e/235-listing-links-tab.spec.ts`, проверка „a link created from the parent's tab: refused empty, the parent prefilled, saved, read back, on both listings, edited, removed“ — стъпките:
4. the parent is the listing of the tab; an empty Save is refused on the three others

**Скрийншоти**

![235-listing-links-tab-1-shot-listing-links-tab.png](./235-listing-links-tab-1-shot-listing-links-tab.png)
![235-listing-links-tab-1-screenshot.png](./235-listing-links-tab-1-screenshot.png)


---

Какво проверява спекът: 235 — Listings › a listing › Parent / Child & Links: a link created FROM THE TAB of our parent listing (the QA person,
