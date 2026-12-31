# 116-calendar-toolbar — Calendar — лентата с бутоните на един ред, групите като един контрол, Legend, тъмната тема (само гледане)

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/116-calendar-toolbar.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: admin: Legend shows and hides the legend and writes nothing

_Нов в този пуск._

**Какво се обърка**

```
Error: Legend writes no data

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "POST /engine/grid",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `116_admin_Legend_shows_and_hides_the_legend_and_writes_nothing__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:29:31.035 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.038 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.042 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:29:31.046 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:29:31.049 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.052 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.056 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.059 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.080 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543762180,"pageloadId":"bd264249-26f3-4994-b509-b1aaea8a6bfc","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":6360,"path":"/app/","element":"div.ant-modal.css-ry7cab>div.ant-modal-container>div.ant-modal-header","size":5…` | — |
| 13:29:31.353 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.356 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.362 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.365 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543762180,"pageloadId":"bd264249-26f3-4994-b509-b1aaea8a6bfc","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 13:29:31.368 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543771115,"pageloadId":"f1375721-ece1-41c3-9ba1-364f897609e8","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:29:31.372 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:29:31.376 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:29:31.380 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:29:31.678 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"KSml_nXR","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T11:29:31.103Z","durationMs":8924},{"kind":"signIn","occurredAt":"2026-12-29T11:29:31.103Z","route":"/app/"},{"kind":"pageOp…` | — |
| 13:29:44.891 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"K9E1Ui9A","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T11:29:34.838Z","durationMs":3752},{"kind":"signIn","occurredAt":"2026-12-29T11:29:34.838Z","route":"/app/"},{"kind":"pageOp…` | — |
| 13:29:45.092 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798543774843,"pageloadId":"6e6f01a3-f68f-4f5e-83b4-bc01da5459cb","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":6908,"path":"/app/dashboards/","elem…` | — |

Освен тях: 14 файла на приложението (js / css / изображения), прекъснати в 13:29:31 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/multiCalendar
3. Спек `tests/e2e/116-calendar-toolbar.spec.ts`, проверка „admin: Legend shows and hides the legend and writes nothing“.

**Скрийншоти**

![116-calendar-toolbar-1-screenshot.png](./116-calendar-toolbar-1-screenshot.png)


---

Какво проверява спекът: 116 — Calendar: the toolbar on one row (1.0.21), and the calendar, the right panel's icons and the logo in the dark
