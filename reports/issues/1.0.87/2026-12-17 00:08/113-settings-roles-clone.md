# 113-settings-roles-clone — Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие

- Пуск: 2026-12-17_00-08-18 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/113-settings-roles-clone.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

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
| 00:08:31.874 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.882 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.886 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 00:08:31.907 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:08:31.910 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.918 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.925 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.930 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.933 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:31.936 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:32.228 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:08:32.230 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:08:32.234 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:08:32.355 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"3WRDjH_S","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:08:31.868Z","durationMs":6899},{"kind":"signIn","occurredAt":"2026-12-16T22:08:31.869Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 00:08:36.906 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"OcNOTUfo","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:08:35.522Z","durationMs":3628},{"kind":"signIn","occurredAt":"2026-12-16T22:08:35.522Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 00:08:47.282 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Hn4aMtm4","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:08:41.415Z","durationMs":4627},{"kind":"signIn","occurredAt":"2026-12-16T22:08:41.415Z","route":"/app/settings/securityGr…` | — |
| 00:08:53.102 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ZG-n2KeW","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:08:50.674Z","durationMs":3476},{"kind":"signIn","occurredAt":"2026-12-16T22:08:50.674Z","route":"/app/settings/securityGr…` | — |
| 00:09:23.697 | POST | `/api/securityGroup` | 200 | 134 | `{"name_en":"QA Clone of Manager","portal":"admin","appliesListingScope":true,"defaultRights":"denied"}` | `{"error":-8,"message":"Field should be unique","reason":"name_en - QA Clone of Manager"}` |
| 00:09:48.338 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-FZsSooB","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T22:09:48.323Z","durationMs":51966}]}` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 00:08:32 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 00:08:59.995 — Duplicated form item name: undefined
- 00:08:59.998 — Duplicated form item name: undefined
- 00:09:00.000 — Duplicated form item name: undefined
- 00:09:00.001 — Duplicated form item name: undefined
- 00:09:00.001 — Duplicated form item name: undefined
- 00:09:00.002 — Duplicated form item name: undefined
- 00:09:00.003 — Duplicated form item name: undefined
- 00:09:00.015 — Duplicated form item name: undefined
- 00:09:00.016 — Duplicated form item name: undefined
- 00:09:00.017 — Duplicated form item name: undefined
- 00:09:00.018 — Duplicated form item name: undefined
- 00:09:00.018 — Duplicated form item name: undefined
- 00:09:00.034 — Duplicated form item name: undefined
- 00:09:00.035 — Duplicated form item name: undefined
- 00:09:00.037 — Duplicated form item name: undefined
- 00:09:00.038 — Duplicated form item name: undefined
- 00:09:00.052 — Duplicated form item name: undefined
- 00:09:00.054 — Duplicated form item name: undefined
- 00:09:00.055 — Duplicated form item name: undefined
- 00:09:00.059 — Duplicated form item name: undefined
- 00:09:00.071 — Duplicated form item name: undefined
- 00:09:00.072 — Duplicated form item name: undefined
- 00:09:00.073 — Duplicated form item name: undefined
- 00:09:00.085 — Duplicated form item name: undefined
- 00:09:00.162 — Duplicated form item name: undefined
- 00:09:00.166 — Duplicated form item name: undefined
- 00:09:00.169 — Duplicated form item name: undefined
- 00:09:00.171 — Duplicated form item name: undefined
- 00:09:00.175 — Duplicated form item name: undefined
- 00:09:00.181 — Duplicated form item name: undefined
- 00:09:00.185 — Duplicated form item name: undefined
- 00:09:00.186 — Duplicated form item name: undefined
- 00:09:00.187 — Duplicated form item name: undefined
- 00:09:00.188 — Duplicated form item name: undefined
- 00:09:00.196 — Duplicated form item name: undefined
- 00:09:00.199 — Duplicated form item name: undefined
- 00:09:00.206 — Duplicated form item name: undefined
- 00:09:00.228 — Duplicated form item name: undefined
- 00:09:00.229 — Duplicated form item name: undefined
- 00:09:00.230 — Duplicated form item name: undefined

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
