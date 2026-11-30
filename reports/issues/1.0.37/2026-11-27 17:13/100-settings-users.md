# 100-settings-users — Settings › Users — по един потребител на роля през формата; всеки влиза с известната парола

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/100-settings-users.spec.ts`
- Казуси: 1 от 7 проверки

## Казус 1: every column sorts and filters; the item page of a user opens with its tabs

_Нов в този пуск._

**Какво се обърка**

```
Error: the column "Name" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted ascend: \"QTQA Team Supervisor\" before \"Aadmin (staff)\" (rows 8, 9)"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `100_every_column_sorts_and_filters_the_item_page_of_a_user_opens_with_its_tabs__trace.zip` · 14 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:53:10.670 | GET | `/api/demoData/status` | 200 | 78 | — | — |
| 17:53:10.674 | GET | `/api/alert/latest?size=1&page=1` | 200 | 94 | — | — |
| 17:53:10.696 | POST | `/api/inboxThread/inbox` | 200 | 81 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:53:10.765 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:53:10.771 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.775 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.776 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.782 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.813 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.828 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.891 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:53:10.984 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1pHFg1aW","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:53:10.660Z","durationMs":7047},{"kind":"signIn","occurredAt":"2026-11-27T15:53:10.661Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:53:20.183 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9klCKTPP","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:53:15.101Z","durationMs":4436},{"kind":"signIn","occurredAt":"2026-11-27T15:53:15.101Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:54:07.364 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"XIXbZyh9","events":[{"kind":"tabOpen","occurredAt":"2026-11-27T15:54:06.062Z","route":"/app/settings/users/:id/telemetry","index":"user","recordId":"5021812f-217c-4645-9b18-18e9f7d066f8","target":"Audit log"},{"kind":"sessionEnd","occurredAt":"2026-11-27T15:54:07.351Z","durationMs":42704}]}` | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 17:53:10 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/users
3. Спек `tests/e2e/100-settings-users.spec.ts`, проверка „every column sorts and filters; the item page of a user opens with its tabs“ — стъпките:
4. every column has a header and the actions column is the last one
5. sort the column "Name" ascending (click its header)
6. sort the column "Name" descending (click its header)
7. filter the column "Name" by "Aadmin" (its filter icon), then Clear all
8. filter the column "Email" by "staff.vf5ptngbiinhwadhoo28.f2b3ad65" (its filter icon), then Clear all
9. filter the column "Role" by "Admin" (its filter icon), then Clear all
10. sort the column "Listing scope mode" ascending (click its header)
11. sort the column "Listing scope mode" descending (click its header)
12. filter the column "Listing scope mode" by "All" (its filter icon), then Clear all
13. sort the column "Last login at" ascending (click its header)
14. sort the column "Last login at" descending (click its header)
15. sort the column "User status" ascending (click its header)
16. sort the column "User status" descending (click its header)
17. filter the column "User status" by "Invited" (its filter icon), then Clear all
18. open the first record of the row (its link) — the item page
19. the record page looks like a record page: head, white page, the tabs of the grid
20. open the tab "info" of the item page
21. open the tab "assistantJournal" of the item page
22. open the tab "telemetry" of the item page
23. open the tab "auditLog" of the item page

**Скрийншоти**

![100-settings-users-1-shot-item-user.png](./100-settings-users-1-shot-item-user.png)
![100-settings-users-1-shot-item-user-info.png](./100-settings-users-1-shot-item-user-info.png)
![100-settings-users-1-shot-item-user-assistantJournal.png](./100-settings-users-1-shot-item-user-assistantJournal.png)
![100-settings-users-1-shot-item-user-telemetry.png](./100-settings-users-1-shot-item-user-telemetry.png)
![100-settings-users-1-shot-item-user-auditLog.png](./100-settings-users-1-shot-item-user-auditLog.png)
![100-settings-users-1-screenshot.png](./100-settings-users-1-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch
- [AlertsMenuCount] Response

---

Какво проверява спекът: The listing scope field of the user form — "Scope" until 1.0.25, "Listing scope mode" on 1.0.26 (calm look 2026-11-24; QA-462/464).
