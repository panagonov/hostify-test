# 111-user-telemetry — Telemetry на човек — какво е направил (таговете на 110), часът на устройството му, тъмната тема

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/111-user-telemetry.spec.ts`
- Казуси: 1 от 7 проверки

## Казус 1: a session whose device time zone is unknown is named with the UTC time and says "UTC"

_Нов в този пуск._

**Какво се обърка**

```
Error: a session signed in at 2026-11-27 16:40 UTC, within 10 min

expect(received).not.toMatch(expected)

Expected pattern: not /^not yet/
Received string:      "not yet — the newest: desktop · 1.0.37 · Windows · 2026-11-28 05:34 / desktop · 1.0.37 · Windows · 2026-11-28 05:34 / desktop · 1.0.37 · Windows · 2026-11-27 18:29"

Call Log:
- Timeout 600000ms exceeded while waiting on the predicate
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `111_a_session_whose_device_time_zone_is_unknown_is_named_with_the_UTC_time_and_says___trace.zip` · 44 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:40:44.956 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.958 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.960 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:40:44.965 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:40:44.969 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.970 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.970 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.974 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.976 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:44.979 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:45.227 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:45.298 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nPpwSdz8","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:40:44.950Z","durationMs":5913},{"kind":"signIn","occurredAt":"2026-11-27T16:40:44.951Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:41:06.890 | GET | `/api/demoData/status` | 200 | 100 | — | — |
| 18:41:06.895 | GET | `/api/alert/latest?size=1&page=1` | 200 | 70 | — | — |
| 18:41:06.959 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:41:06.964 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:41:07.004 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.009 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.012 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.019 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.023 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.037 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.071 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:07.194 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"F_d6E1-5","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:41:06.865Z","durationMs":6571},{"kind":"signIn","occurredAt":"2026-11-27T16:41:06.866Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:41:13.184 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:41:13.275 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rCrWsLfu","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:41:11.342Z","durationMs":4472},{"kind":"signIn","occurredAt":"2026-11-27T16:41:11.342Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:41:25.786 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nfT369Km","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:41:18.130Z","durationMs":4953},{"kind":"signIn","occurredAt":"2026-11-27T16:41:18.130Z","route":"/app/settings/users"},{"…` | — |
| 18:41:38.823 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"J_ZbYzpt","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:41:29.252Z","durationMs":3571},{"kind":"signIn","occurredAt":"2026-11-27T16:41:29.252Z","route":"/app/settings/users/:id/…` | — |
| 18:41:56.290 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vcu51CW1","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:41:56.278Z","durationMs":14180}]}` | — |
| 18:42:18.933 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gI9WU0jM","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:42:18.920Z","durationMs":19147}]}` | — |
| 18:42:56.255 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8fL61lDy","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:42:56.242Z","durationMs":34046}]}` | — |
| 18:43:35.000 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BtbxP02B","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:43:34.985Z","durationMs":35072}]}` | — |
| 18:44:12.453 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"oqRo9kYI","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:44:12.437Z","durationMs":34079}]}` | — |
| 18:44:50.945 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RGeiRJoP","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:44:50.934Z","durationMs":35065}]}` | — |
| 18:45:28.322 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"sw0pPNFS","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:45:28.308Z","durationMs":34099}]}` | — |
| 18:46:05.702 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cOCC_oWF","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:46:05.689Z","durationMs":33918}]}` | — |
| 18:46:42.325 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"wqne6bCQ","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:46:42.314Z","durationMs":33497}]}` | — |
| 18:47:19.597 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"sDvLzAAs","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:47:19.583Z","durationMs":33896}]}` | — |
| 18:47:57.467 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"OKKXaiCt","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:47:57.455Z","durationMs":34568}]}` | — |
| 18:48:34.945 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"I1SPYvlY","events":[{"kind":"sessionEnd","occurredAt":"2026-11-27T16:48:34.932Z","durationMs":34137}]}` | — |

… и още 4 заявки (показани са първите 40).

Освен тях: 30 файла на приложението (js / css / изображения), прекъснати в 18:40:45, 18:41:07 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/settings/users/ef13b470-e43b-482a-ae33-67a80304c660/telemetry
3. Спек `tests/e2e/111-user-telemetry.spec.ts`, проверка „a session whose device time zone is unknown is named with the UTC time and says "UTC"“ — стъпките:
4. the booking agent signs in; the zone of the device does not reach the server

**Скрийншоти**

![111-user-telemetry-1-_screenshot.png](./111-user-telemetry-1-_screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch
- [AlertsMenuCount] Response

---

Какво проверява спекът: 111 — a person's Telemetry: what the person did, the time on the person's own device, the dark theme (1.0.7–1.0.10).
