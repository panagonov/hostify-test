# 113-settings-roles-clone — Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/113-settings-roles-clone.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [console.error] Duplicated form item name: undefined @ https://next.hostify.com/app/static/js/main.15075190.js?1.0.87
```
- конзола: Duplicated form item name: undefined — `/app/static/js/main.15075190.js?1.0.87`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `113_Clone_of_Manager_keeps_the_channel_and_plugin_rights_a_second_role_of_the_same_n__trace.zip` · 19 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:56:29.013 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.015 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.023 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:56:29.029 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:56:29.033 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.036 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.043 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.058 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.061 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.063 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.378 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:56:29.381 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:56:29.383 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:56:29.401 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9oSk1Ezx","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T16:56:29.007Z","durationMs":7111},{"kind":"signIn","occurredAt":"2026-12-16T16:56:29.007Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:56:37.027 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_Y63609w","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T16:56:32.945Z","durationMs":3873},{"kind":"signIn","occurredAt":"2026-12-16T16:56:32.946Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:56:48.845 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9Z9LvpqE","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T16:56:41.314Z","durationMs":4379},{"kind":"signIn","occurredAt":"2026-12-16T16:56:41.314Z","route":"/app/settings/securityGr…` | — |
| 18:56:55.244 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2VyrLzGz","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T16:56:52.612Z","durationMs":3866},{"kind":"signIn","occurredAt":"2026-12-16T16:56:52.612Z","route":"/app/settings/securityGr…` | — |
| 18:57:30.478 | POST | `/api/securityGroup` | 200 | 301 | `{"name_en":"QA Clone of Manager","portal":"admin","appliesListingScope":true,"defaultRights":"denied"}` | `{"error":-8,"message":"Field should be unique","reason":"name_en - QA Clone of Manager"}` |
| 18:57:55.252 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"00qU0l2G","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T16:57:55.241Z","durationMs":56671}]}` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 18:56:29 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:57:02.602 — Duplicated form item name: undefined
- 18:57:02.609 — Duplicated form item name: undefined
- 18:57:02.611 — Duplicated form item name: undefined
- 18:57:02.613 — Duplicated form item name: undefined
- 18:57:02.614 — Duplicated form item name: undefined
- 18:57:02.616 — Duplicated form item name: undefined
- 18:57:02.619 — Duplicated form item name: undefined
- 18:57:02.624 — Duplicated form item name: undefined
- 18:57:02.625 — Duplicated form item name: undefined
- 18:57:02.626 — Duplicated form item name: undefined
- 18:57:02.627 — Duplicated form item name: undefined
- 18:57:02.628 — Duplicated form item name: undefined
- 18:57:02.629 — Duplicated form item name: undefined
- 18:57:02.630 — Duplicated form item name: undefined
- 18:57:02.631 — Duplicated form item name: undefined
- 18:57:02.631 — Duplicated form item name: undefined
- 18:57:02.632 — Duplicated form item name: undefined
- 18:57:02.635 — Duplicated form item name: undefined
- 18:57:02.636 — Duplicated form item name: undefined
- 18:57:02.637 — Duplicated form item name: undefined
- 18:57:02.639 — Duplicated form item name: undefined
- 18:57:02.641 — Duplicated form item name: undefined
- 18:57:02.642 — Duplicated form item name: undefined
- 18:57:02.643 — Duplicated form item name: undefined
- 18:57:02.643 — Duplicated form item name: undefined
- 18:57:02.644 — Duplicated form item name: undefined
- 18:57:02.645 — Duplicated form item name: undefined
- 18:57:02.646 — Duplicated form item name: undefined
- 18:57:02.647 — Duplicated form item name: undefined
- 18:57:02.647 — Duplicated form item name: undefined
- 18:57:02.648 — Duplicated form item name: undefined
- 18:57:02.649 — Duplicated form item name: undefined
- 18:57:02.650 — Duplicated form item name: undefined
- 18:57:02.651 — Duplicated form item name: undefined
- 18:57:02.653 — Duplicated form item name: undefined
- 18:57:02.653 — Duplicated form item name: undefined
- 18:57:02.654 — Duplicated form item name: undefined
- 18:57:02.655 — Duplicated form item name: undefined
- 18:57:02.657 — Duplicated form item name: undefined
- 18:57:02.657 — Duplicated form item name: undefined

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/securityGroups
3. Спек `tests/e2e/113-settings-roles-clone.spec.ts`, проверка „Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted“ — стъпките:
4. Clone in the row of Manager makes the copy; it is named „QA Clone of Manager“
5. the copy has the channel and plugin rights of Manager, Booking Agent has not (1.0.11)
6. a second role „QA Clone of Manager“ is refused (role names are unique, 1.0.1)
7. Developer tools › Console показва грешките по-горе.

**Скрийншоти**

![113-settings-roles-clone-1-screenshot.png](./113-settings-roles-clone-1-screenshot.png)


---

Какво проверява спекът: 113 — Settings › Roles: Clone of Manager, its channel and plugin rights, a second role with the same name refused
