# 243-reservation-import — Reservations › внос от наш файл (генериран, бъдещи дати): 2 добри реда и 1 грешен — Validate, внос, резервациите със сумите им, Undo; Run automations и Update existing изключени

- Пуск: 2026-11-30_10-50-17 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/243-reservation-import.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our file: validated, run (2 imported, 1 error), the reservations checked, undone

_Нов в този пуск._

**Какво се обърка**

```
Error: the rows of our file

expect(received).toBe(expected) // Object.is equality

Expected: 3
Received: 0

Call Log:
- Timeout 60000ms exceeded while waiting on the predicate
```
- сървърът отговори: POST 400 — `/api/reservationImport/validate`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `243_our_file_validated_run_2_imported_1_error_the_reservations_checked_undone__trace.zip` · 15 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 11:39:45.162 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.197 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.200 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:39:45.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:39:45.208 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.214 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.216 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.221 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.226 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.229 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.410 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:39:45.513 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"hWlJNywf","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:39:45.144Z","durationMs":7344},{"kind":"signIn","occurredAt":"2026-11-30T09:39:45.144Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:40:03.665 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RVQGGm6N","events":[{"kind":"sessionEnd","occurredAt":"2026-11-30T09:40:03.649Z","durationMs":14140}]}` | — |
| 11:40:14.029 | POST | `/api/reservationImport/validate` | 400 | 159 | `{"id":"cvHTK6IB05zkctHJW-nC"}` | `{"error":-706,"message":"The file could not be read; upload an .xlsx or UTF-8 .csv file.","reason":"ada78ff8-d13d-4372-a75e-61f421b9cb2d.csv"}` |
| 11:41:17.066 | DELETE | `/api/listing?id=72b4848a-d44f-4c1a-b71b-6f805946e884` | 200 | 147 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-reservation_night\",\"doc_count\":790},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 11:39:45 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 11:40:14.169 — Failed to load resource: the server responded with a status of 400 (Bad Request)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/reservationsMenu/reservationImports/cvHTK6IB05zkctHJW-nC/info
3. Спек `tests/e2e/243-reservation-import.spec.ts`, проверка „our file: validated, run (2 imported, 1 error), the reservations checked, undone“ — стъпките:
4. the import is created through its form with our file; automations and updates OFF
5. Validate: 3 rows, 1 with errors
6. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![243-reservation-import-1-shot-reservation-imports.png](./243-reservation-import-1-shot-reservation-imports.png)
![243-reservation-import-1-screenshot.png](./243-reservation-import-1-screenshot.png)


**Предупреждения в конзолата**

- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 243 — Reservations › Excel import: OUR file (generated by the run, future dates) through the import — validated, run,
