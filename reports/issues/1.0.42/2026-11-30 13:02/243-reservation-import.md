# 243-reservation-import — Reservations › внос от наш файл (генериран, бъдещи дати): 2 добри реда и 1 грешен — Validate, внос, резервациите със сумите им, Undo; Run automations и Update existing изключени

- Пуск: 2026-11-30_13-02-08 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/243-reservation-import.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our file: validated, run (2 imported, 1 error), the reservations checked, undone

_Нов в този пуск._

**Какво се обърка**

```
Error: STOP — reservationImport d_E0LKIB05zkctHJqvS3 could not be removed at 2026-11-30T11:26:42.559Z: An import with created reservations can only be undone, not deleted.. Not retried.
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `243_our_file_validated_run_2_imported_1_error_the_reservations_checked_undone__trace.zip` · 15 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:26:02.699 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.808 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.811 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:26:02.815 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:26:02.820 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.825 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.828 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.830 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.835 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.839 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:02.889 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:26:03.078 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"zI6fn3W9","context":{"platform":"desktop","appVersion":"1.0.43","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:26:02.688Z","durationMs":6929},{"kind":"signIn","occurredAt":"2026-11-30T11:26:02.688Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 13:26:20.865 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rlAgEmFG","events":[{"kind":"sessionEnd","occurredAt":"2026-11-30T11:26:20.859Z","durationMs":13579}]}` | — |
| 13:26:32.078 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RdD-0mkO","context":{"platform":"desktop","appVersion":"1.0.43","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:26:25.446Z","durationMs":4667},{"kind":"signIn","occurredAt":"2026-11-30T11:26:25.446Z","route":"/app/reservationsMenu/re…` | — |
| 13:26:42.444 | DELETE | `/api/reservationImport?id=d_E0LKIB05zkctHJqvS3` | 409 | 111 | — | `{"error":-710,"message":"An import with created reservations can only be undone, not deleted."}` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 13:26:02, 13:26:03 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/reservationsMenu/reservationImports/d_E0LKIB05zkctHJqvS3/info
3. Спек `tests/e2e/243-reservation-import.spec.ts`, проверка „our file: validated, run (2 imported, 1 error), the reservations checked, undone“ — стъпките:
4. the import is created through its form with our file; automations and updates OFF
5. Validate: 3 rows, 1 with errors
6. the run: 2 imported, 1 error; the reservations on our listing with the file's dates and totals

**Скрийншоти**

![243-reservation-import-1-shot-reservation-imports.png](./243-reservation-import-1-shot-reservation-imports.png)
![243-reservation-import-1-screenshot.png](./243-reservation-import-1-screenshot.png)


**Предупреждения в конзолата**

- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 243 — Reservations › Excel import: OUR file (generated by the run, future dates) through the import — validated, run,
