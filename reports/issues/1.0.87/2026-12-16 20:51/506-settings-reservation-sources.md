# 506-settings-reservation-sources — Settings › Reservation sources — източник „QA …“ (Direct / Other, никакъв канал): отказ на празна и на комисионна извън 0–100, запис, четене през API, в списъка Source на нова резервация, редакция, изтриване; системните — само по състояние

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/506-settings-reservation-sources.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a QA source goes through its form and is offered to a new reservation; the system sources by their state

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the form did not close after Save — notice: Bad Request -1157Source names can have at most 25 characters.
```
- сървърът отговори: POST 400 — `/api/reservationSource`
- сървърът отговори: PUT 400 — `/api/reservationSource`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `506_a_QA_source_goes_through_its_form_and_is_offered_to_a_new_reservation_the_system__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:10:41.733 | POST | `/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | `{"csp-report":{"document-uri":"https://accounts.google.com/","referrer":"","violated-directive":"frame-ancestors","effective-directive":"frame-ancestors","original-policy":"frame-ancestors 'self';report-uri https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1","disposition":"report","blocked-uri":"https://accounts.google.com/","status-code":200,"script-sample":""}}` | — |
| 23:10:43.803 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.806 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.810 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:10:43.814 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:10:43.818 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.821 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.829 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.833 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.836 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:43.852 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:44.134 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:10:44.137 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:10:44.141 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:10:44.261 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dUtKsVAy","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:10:43.794Z","durationMs":7156},{"kind":"signIn","occurredAt":"2026-12-16T21:10:43.796Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:11:07.979 | POST | `/api/reservationSource` | 400 | 101 | `{"name":"QA Source 1216-2310","sourceType":"direct","defaultCommissionPercent":150,"image":"","active":true}` | `{"error":-394,"message":"The default commission must be between 0 and 100 %."}` |
| 23:11:09.964 | POST | `/api/reservationSource` | 400 | 170 | `{"name":"QA Source 1216-2310","sourceType":"direct","defaultCommissionPercent":-5,"image":"","active":true}` | `{"error":-394,"message":"The default commission must be between 0 and 100 %."}` |
| 23:11:14.328 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"D7oXhbsl","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:11:13.768Z","route":"/app/settings/reservationSources","index":"reservationSource","query":{"text":"QA Source 1216-2310","page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-16T21:11:14.313Z","durationMs":27147}]}` | — |
| 23:11:21.856 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bab8GlcF","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:11:18.549Z","durationMs":4311},{"kind":"signIn","occurredAt":"2026-12-16T21:11:18.549Z","route":"/app/settings/reservatio…` | — |
| 23:11:32.465 | PUT | `/api/reservationSource` | 400 | 194 | `{"name":"QA Source 1216-2310 edited","id":"txGxgKIBUPaxmUxW5PWQ"}` | `{"error":-1157,"message":"Source names can have at most 25 characters."}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:10:44 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 23:10:41.731 — Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The violation has been logged, but no further action has been tak
- 23:11:08.157 — Failed to load resource: the server responded with a status of 400 (Bad Request)
- 23:11:10.232 — Failed to load resource: the server responded with a status of 400 (Bad Request)
- 23:11:32.562 — Failed to load resource: the server responded with a status of 400 (Bad Request)

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/reservationSources
3. Спек `tests/e2e/506-settings-reservation-sources.spec.ts`, проверка „a QA source goes through its form and is offered to a new reservation; the system sources by their state“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Source 1216-2310" is created through the form and read back through the API
6. "QA Source 1216-2310" is edited through the row's Edit and read back
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![506-settings-reservation-sources-1-shot-reservationSource-grid.png](./506-settings-reservation-sources-1-shot-reservationSource-grid.png)
![506-settings-reservation-sources-1-shot-form-reservationSource.png](./506-settings-reservation-sources-1-shot-form-reservationSource.png)
![506-settings-reservation-sources-1-shot-reservationSource-edit.png](./506-settings-reservation-sources-1-shot-reservationSource-edit.png)
![506-settings-reservation-sources-1-screenshot.png](./506-settings-reservation-sources-1-screenshot.png)


---

Какво проверява спекът: 506 — Settings › Reservation sources (group 7, approved 2026-12-01): one source „QA Source <run>“ of the type Direct /
