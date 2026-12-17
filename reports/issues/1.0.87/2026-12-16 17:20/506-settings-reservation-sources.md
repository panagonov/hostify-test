# 506-settings-reservation-sources — Settings › Reservation sources — източник „QA …“ (Direct / Other, никакъв канал): отказ на празна и на комисионна извън 0–100, запис, четене през API, в списъка Source на нова резервация, редакция, изтриване; системните — само по състояние

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/506-settings-reservation-sources.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a QA source goes through its form and is offered to a new reservation; the system sources by their state

_Нов в този пуск._

**Какво се обърка**

```
Error: the form did not close after Save — notice: Bad Request -1157Source names can have at most 25 characters.
```
- конзола: блокирана, очаквана — логът на бутона на Google: net::ERR_BLOCKED_BY_CLIENT.Inspector — `https://accounts.google.com/gsi/log?client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&as=bXDyjPULGna43U8k1Y5cfUUSC0XurvKqpVCfkm7wmOU&bs=UigOXcbkQz8ZT%2BwtyuBFdrcFfSzl%2FBCF7Ed0cLJ3BmY&event=button.rendered.latency.1859.2339.1857&enable_itp_optimization=24`
- сървърът отговори: POST 400 — `/api/reservationSource`
- сървърът отговори: PUT 400 — `/api/reservationSource`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `506_a_QA_source_goes_through_its_form_and_is_offered_to_a_new_reservation_the_system__trace.zip` · 20 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:53:50.087 | POST | `/gsi/log?client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&as=bXDyjPULGna43U8k1Y5cfUUSC0XurvKqpVCfkm7wmOU&bs=UigOXcbkQz8ZT+wtyuBFdrcFfSzl/BCF7Ed0cLJ3BmY&event=button.rendered.latency.1859.2339.1857&enable_itp_optimization=24` | прекъсната (net::ERR_BLOCKED_BY_CLIENT.Inspector) | -1 | — | — |
| 19:53:51.660 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.664 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.666 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:53:51.671 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:53:51.674 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.678 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.683 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.689 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.696 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.699 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:51.978 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:53:51.982 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:53:51.990 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:53:52.103 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"d7V0_3lh","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:53:51.640Z","durationMs":7302},{"kind":"signIn","occurredAt":"2026-12-16T17:53:51.640Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:54:15.690 | POST | `/api/reservationSource` | 400 | 122 | `{"name":"QA Source 1216-1953","sourceType":"direct","defaultCommissionPercent":150,"image":"","active":true}` | `{"error":-394,"message":"The default commission must be between 0 and 100 %."}` |
| 19:54:17.410 | POST | `/api/reservationSource` | 400 | 90 | `{"name":"QA Source 1216-1953","sourceType":"direct","defaultCommissionPercent":-5,"image":"","active":true}` | `{"error":-394,"message":"The default commission must be between 0 and 100 %."}` |
| 19:54:21.901 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"B9o4Dx-Y","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T17:54:21.410Z","route":"/app/settings/reservationSources","index":"reservationSource","query":{"text":"QA Source 1216-1953","page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-16T17:54:21.890Z","durationMs":26028}]}` | — |
| 19:54:29.358 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_xZu4EiC","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:54:26.283Z","durationMs":4472},{"kind":"signIn","occurredAt":"2026-12-16T17:54:26.283Z","route":"/app/settings/reservatio…` | — |
| 19:54:40.084 | PUT | `/api/reservationSource` | 400 | 99 | `{"name":"QA Source 1216-1953 edited","id":"ZRH9f6IBUPaxmUxWpd2Q"}` | `{"error":-1157,"message":"Source names can have at most 25 characters."}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:53:51, 19:53:52 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:53:50.113 — Failed to load resource: net::ERR_BLOCKED_BY_CLIENT.Inspector
- 19:54:15.999 — Failed to load resource: the server responded with a status of 400 (Bad Request)
- 19:54:17.664 — Failed to load resource: the server responded with a status of 400 (Bad Request)
- 19:54:40.266 — Failed to load resource: the server responded with a status of 400 (Bad Request)

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/reservationSources
3. Спек `tests/e2e/506-settings-reservation-sources.spec.ts`, проверка „a QA source goes through its form and is offered to a new reservation; the system sources by their state“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Source 1216-1953" is created through the form and read back through the API
6. "QA Source 1216-1953" is edited through the row's Edit and read back
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![506-settings-reservation-sources-1-shot-reservationSource-grid.png](./506-settings-reservation-sources-1-shot-reservationSource-grid.png)
![506-settings-reservation-sources-1-shot-form-reservationSource.png](./506-settings-reservation-sources-1-shot-form-reservationSource.png)
![506-settings-reservation-sources-1-shot-reservationSource-edit.png](./506-settings-reservation-sources-1-shot-reservationSource-edit.png)
![506-settings-reservation-sources-1-screenshot.png](./506-settings-reservation-sources-1-screenshot.png)


---

Какво проверява спекът: 506 — Settings › Reservation sources (group 7, approved 2026-12-01): one source „QA Source <run>“ of the type Direct /
