# 113-settings-roles-clone — Settings › Roles — копие на Manager, правата за каналите и плъгините, двойно име се отказва; копието се трие

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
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
| 22:16:51.785 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.788 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.797 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:16:51.810 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:16:51.813 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.816 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.819 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.826 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.831 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:51.837 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:52.147 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:16:52.150 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:16:52.153 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:16:52.271 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"A14IOHiy","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:16:51.779Z","durationMs":7924},{"kind":"signIn","occurredAt":"2026-12-16T20:16:51.779Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:16:56.751 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8MX-25ss","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:16:55.538Z","durationMs":3691},{"kind":"signIn","occurredAt":"2026-12-16T20:16:55.538Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:17:06.560 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"M7KDn-2M","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:17:00.691Z","durationMs":4104},{"kind":"signIn","occurredAt":"2026-12-16T20:17:00.691Z","route":"/app/settings/securityGr…` | — |
| 22:17:12.598 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ISXWbiJ3","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:17:09.772Z","durationMs":3302},{"kind":"signIn","occurredAt":"2026-12-16T20:17:09.772Z","route":"/app/settings/securityGr…` | — |
| 22:17:44.174 | POST | `/api/securityGroup` | 200 | 165 | `{"name_en":"QA Clone of Manager","portal":"admin","appliesListingScope":true,"defaultRights":"denied"}` | `{"error":-8,"message":"Field should be unique","reason":"name_en - QA Clone of Manager"}` |
| 22:18:09.423 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"62qBENib","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T20:18:09.418Z","durationMs":53711}]}` | — |

Освен тях: 18 файла на приложението (js / css / изображения), прекъснати в 22:16:52, 22:16:56 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 22:17:19.734 — Duplicated form item name: undefined
- 22:17:19.738 — Duplicated form item name: undefined
- 22:17:19.744 — Duplicated form item name: undefined
- 22:17:19.746 — Duplicated form item name: undefined
- 22:17:19.747 — Duplicated form item name: undefined
- 22:17:19.748 — Duplicated form item name: undefined
- 22:17:19.749 — Duplicated form item name: undefined
- 22:17:19.750 — Duplicated form item name: undefined
- 22:17:19.751 — Duplicated form item name: undefined
- 22:17:19.751 — Duplicated form item name: undefined
- 22:17:19.752 — Duplicated form item name: undefined
- 22:17:19.762 — Duplicated form item name: undefined
- 22:17:19.764 — Duplicated form item name: undefined
- 22:17:19.766 — Duplicated form item name: undefined
- 22:17:19.766 — Duplicated form item name: undefined
- 22:17:19.771 — Duplicated form item name: undefined
- 22:17:19.771 — Duplicated form item name: undefined
- 22:17:19.772 — Duplicated form item name: undefined
- 22:17:19.777 — Duplicated form item name: undefined
- 22:17:19.778 — Duplicated form item name: undefined
- 22:17:19.781 — Duplicated form item name: undefined
- 22:17:19.793 — Duplicated form item name: undefined
- 22:17:19.794 — Duplicated form item name: undefined
- 22:17:19.802 — Duplicated form item name: undefined
- 22:17:19.804 — Duplicated form item name: undefined
- 22:17:19.811 — Duplicated form item name: undefined
- 22:17:19.812 — Duplicated form item name: undefined
- 22:17:19.813 — Duplicated form item name: undefined
- 22:17:19.814 — Duplicated form item name: undefined
- 22:17:19.814 — Duplicated form item name: undefined
- 22:17:19.815 — Duplicated form item name: undefined
- 22:17:19.815 — Duplicated form item name: undefined
- 22:17:19.816 — Duplicated form item name: undefined
- 22:17:19.816 — Duplicated form item name: undefined
- 22:17:19.817 — Duplicated form item name: undefined
- 22:17:19.817 — Duplicated form item name: undefined
- 22:17:19.819 — Duplicated form item name: undefined
- 22:17:19.820 — Duplicated form item name: undefined
- 22:17:19.821 — Duplicated form item name: undefined
- 22:17:19.822 — Duplicated form item name: undefined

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
