# 243-reservation-import — Reservations › внос от наш файл (генериран, бъдещи дати): 2 добри реда и 1 грешен — Validate, внос, резервациите със сумите им, Undo; Run automations и Update existing изключени

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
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

Trace: `243_our_file_validated_run_2_imported_1_error_the_reservations_checked_undone__trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:49:48.363 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.380 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.433 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:49:48.446 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:49:48.453 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.458 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.460 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.464 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.467 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.472 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.575 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:49:48.661 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RF7bZSEp","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:49:48.349Z","durationMs":6940},{"kind":"signIn","occurredAt":"2026-11-27T17:49:48.349Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:49:58.916 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2GjgLZ-L","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:49:53.216Z","durationMs":4863},{"kind":"signIn","occurredAt":"2026-11-27T17:49:53.216Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:50:13.968 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nyPHAxtV","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T17:50:13.956Z","durationMs":10794}]}` | — |
| 19:50:20.949 | POST | `/api/reservationImport/validate` | 400 | 339 | `{"id":"JvEhHqIB05zkctHJDF8z"}` | `{"error":-697,"message":"The file could not be read; upload an .xlsx or UTF-8 .csv file.","reason":"2faa9ceb-5d2e-4efe-92bc-2cfe39e4e468.csv"}` |
| 19:51:24.276 | DELETE | `/api/listing?id=d6364ca5-65f0-4774-8e86-8e624630883e` | 200 | 145 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-reservation_night\",\"doc_count\":787},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:49:48 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:50:21.094 — Failed to load resource: the server responded with a status of 400 (Bad Request)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/reservationsMenu/reservationImports/JvEhHqIB05zkctHJDF8z/info
3. Спек `tests/e2e/243-reservation-import.spec.ts`, проверка „our file: validated, run (2 imported, 1 error), the reservations checked, undone“ — стъпките:
4. Settings › Billing (look only) before the import: recorded
5. the import is created through its form with our file; automations and updates OFF
6. Validate: 3 rows, 1 with errors
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![243-reservation-import-1-shot-billing-before-the-import.png](./243-reservation-import-1-shot-billing-before-the-import.png)
![243-reservation-import-1-shot-reservation-imports.png](./243-reservation-import-1-shot-reservation-imports.png)
![243-reservation-import-1-screenshot.png](./243-reservation-import-1-screenshot.png)


**Предупреждения в конзолата**

- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 243 — Reservations › Excel import: OUR file (generated by the run, future dates) through the import — validated, run,
