# 105-platform-account-users — Platform Admin › Accounts › QA Automation — табът Users показва точно хората на акаунта

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/105-platform-account-users.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: the QA account's record page has a Users tab with exactly its people

_Нов в този пуск._

**Какво се обърка**

```
Error: the tab sorts by name ascend — the order: QAQA Accountant / QAQA Admin / QBQA Booking Agent / QHQA Housekeeper / QIQA Invited / QMQA Manager / QRQA Revenue Manager / QTQA Team Supervisor / Aadmin (staff)

expect(received).not.toThrow()

Error name:    "Error"
Error message: "column \"name\" is not sorted ascend: \"QTQA Team Supervisor\" before \"Aadmin (staff)\" (rows 8, 9)"

      364 |             const c = cmp(keys[i - 1], keys[i]);
      365 |             const ok = direction === 'ascend' ? c <= 0 : c >= 0;
    > 366 |             if (!ok) throw new Error(`column "${column}" is not sorted ${direction}: "${filled[i - 1]}" before "${filled[i]}" (rows ${i}, ${i + 1})`);
          |                            ^
      367 |         }
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `105_the_QA_account_s_record_page_has_a_Users_tab_with_exactly_its_people__trace.zip` · 7 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:30:06.492 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:30:07.306 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:30:07.439 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"u5Z3npGB","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:30:06.487Z","durationMs":6207},{"kind":"signIn","occurredAt":"2026-11-27T16:30:06.487Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:30:22.341 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"LHvog0ZT","events":[{"kind":"tabOpen","occurredAt":"2026-11-27T16:30:20.948Z","route":"/app/platformAdmin/tenants/:id/users","index":"tenant","recordId":"f2b3ad65-0d9a-4992-929c-3abe4823df98","target":"Audit log"},{"kind":"sessionEnd","occurredAt":"2026-11-27T16:30:22.324Z","durationMs":12165}]}` | — |
| 18:30:39.959 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"7BYno_VI","events":[{"kind":"gridSearch","occurredAt":"2026-11-27T16:30:37.217Z","route":"/app/platformAdmin/tenants/:id/users","index":"f2b3ad65-0d9a-4992-929c-3abe4823df98_tenantTab_users_user","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-11-27T16:30:38.450Z","route":"/app/platformAdmin/tenants/:id/users","index":"f2b3ad65-0d9a-4992-929c-3abe4823df98_tenantTab_us…` | — |
| 18:30:46.527 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Cp7fKm1F","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:30:42.837Z","durationMs":2975},{"kind":"signIn","occurredAt":"2026-11-27T16:30:42.837Z","route":"/app/platformAdmin/tenan…` | — |
| 18:30:48.614 | POST | `/api/security/session` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 18:30:07 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като суперадминистратор (alarm@mail.bg).
2. Страница: https://hostify.bioseek.eu/app/platformAdmin/tenants/f2b3ad65-0d9a-4992-929c-3abe4823df98/info
3. Спек `tests/e2e/105-platform-account-users.spec.ts`, проверка „the QA account's record page has a Users tab with exactly its people“ — стъпките:
4. open the first record of the row (its link) — the item page
5. the record page looks like a record page: head, white page, the tabs of the grid
6. open the tab "info" of the item page
7. open the tab "assistantJournal" of the item page
8. open the tab "users" of the item page
9. open the tab "auditLog" of the item page
10. every column has a header and the actions column is the last one
11. sort by name ascend
12. sort by name descend

**Скрийншоти**

![105-platform-account-users-1-shot-item-tenant.png](./105-platform-account-users-1-shot-item-tenant.png)
![105-platform-account-users-1-shot-item-tenant-info.png](./105-platform-account-users-1-shot-item-tenant-info.png)
![105-platform-account-users-1-shot-item-tenant-assistantJournal.png](./105-platform-account-users-1-shot-item-tenant-assistantJournal.png)
![105-platform-account-users-1-shot-item-tenant-users.png](./105-platform-account-users-1-shot-item-tenant-users.png)
![105-platform-account-users-1-shot-item-tenant-auditLog.png](./105-platform-account-users-1-shot-item-tenant-auditLog.png)
![105-platform-account-users-1-shot-tenant-users.png](./105-platform-account-users-1-shot-tenant-users.png)
![105-platform-account-users-1-screenshot.png](./105-platform-account-users-1-screenshot.png)


**Предупреждения в конзолата**

- [AlertsMenuCount] TypeError: Failed to fetch

---

Какво проверява спекът: 105 — Platform Admin › Accounts › QA Automation › Users: the account's people (1.0.7).
