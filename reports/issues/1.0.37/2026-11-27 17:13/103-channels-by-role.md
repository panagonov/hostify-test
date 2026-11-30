# 103-channels-by-role — каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/103-channels-by-role.spec.ts`
- Казуси: 2 от 7 проверки

## Казус 1: admin: every page of Channels opens; the sites can be connected; Fetch opportunities is looked at

_Нов в този пуск._

**Какво се обърка**

```
Error: admin-channelsHub: the screen is not presentable (1):
- [error/blank] the content area is empty
```
- на екрана (admin-channelsHub): the content area is empty

### Неуспешни заявки (от trace-а, без тайни)

Trace: `103_admin_every_page_of_Channels_opens_the_sites_can_be_connected_Fetch_opportunitie__trace.zip` · 14 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:23:13.188 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.190 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.197 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:23:13.202 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:23:13.206 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.211 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.214 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.217 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.219 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.224 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.475 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:23:13.525 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"W8Qe5tCj","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:23:13.180Z","durationMs":7427},{"kind":"signIn","occurredAt":"2026-11-27T16:23:13.181Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:23:23.356 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kW-6daFO","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:23:17.650Z","durationMs":4462},{"kind":"signIn","occurredAt":"2026-11-27T16:23:17.650Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:23:26.336 | POST | `/api/security/session` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 18:23:13 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/channelManager/channelsHub
3. Спек `tests/e2e/103-channels-by-role.spec.ts`, проверка „admin: every page of Channels opens; the sites can be connected; Fetch opportunities is looked at“ — стъпките:
4. channelsHub opens and is presentable

**Скрийншоти**

![103-channels-by-role-1-screenshot.png](./103-channels-by-role-1-screenshot.png)


**Предупреждения в конзолата**

- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

## Казус 2: booking agent: the channels are seen, nothing can be started; Inbound events is not his

_Нов в този пуск._

**Какво се обърка**

```
Error: bookingAgent-channelsHub: the screen is not presentable (1):
- [error/blank] the content area is empty
```
- на екрана (bookingAgent-channelsHub): the content area is empty

### Неуспешни заявки (от trace-а, без тайни)

Trace: `103_booking_agent_the_channels_are_seen_nothing_can_be_started_Inbound_events_is_not__trace.zip` · 15 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:24:54.426 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.429 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.435 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:24:54.439 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:24:54.441 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.445 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.448 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.455 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.457 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.460 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.752 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:54.858 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"JEAjE-sn","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:24:54.419Z","durationMs":6073},{"kind":"signIn","occurredAt":"2026-11-27T16:24:54.420Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:24:59.165 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:24:59.234 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"M_JbtwOj","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:24:58.160Z","durationMs":3693},{"kind":"signIn","occurredAt":"2026-11-27T16:24:58.160Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:25:02.304 | POST | `/api/security/session` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 18:24:54 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/channelManager/channelsHub
3. Спек `tests/e2e/103-channels-by-role.spec.ts`, проверка „booking agent: the channels are seen, nothing can be started; Inbound events is not his“ — стъпките:
4. channelsHub opens and is presentable

**Скрийншоти**

![103-channels-by-role-2-screenshot.png](./103-channels-by-role-2-screenshot.png)


**Предупреждения в конзолата**

- [InboxMenuCount] TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 103 — Channels by role (1.0.11–1.0.16): every role sees the channels it may see; only the administrator and the
