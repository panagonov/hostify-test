# 103-channels-by-role — каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма

- Пуск: 2026-11-30_13-02-08 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/103-channels-by-role.spec.ts`
- Казуси: 1 от 7 проверки

## Казус 1: booking agent: the channels are seen, nothing can be started; Inbound events is not his

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: booking agent: sites that can be connected

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 44
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `103_booking_agent_the_channels_are_seen_nothing_can_be_started_Inbound_events_is_not__trace.zip` · 27 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:05:08.399 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.402 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.406 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:05:08.411 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:05:08.416 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.421 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.425 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.433 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.439 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.444 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.884 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:08.989 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"mGp92Ccq","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:08.385Z","durationMs":6601},{"kind":"signIn","occurredAt":"2026-11-30T11:05:08.388Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 13:05:13.967 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:05:14.020 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rYCi1frX","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:12.860Z","durationMs":4411},{"kind":"signIn","occurredAt":"2026-11-30T11:05:12.860Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 13:05:19.374 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0vPYWi-7","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:17.736Z","durationMs":4168},{"kind":"signIn","occurredAt":"2026-11-30T11:05:17.736Z","route":"/app/channelManager/chan…` | — |
| 13:05:24.024 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"L50gG9hl","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:21.928Z","durationMs":2642},{"kind":"signIn","occurredAt":"2026-11-30T11:05:21.928Z","route":"/app/channelManager/chan…` | — |
| 13:05:28.889 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Y-7OzzSE","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:26.675Z","durationMs":2728},{"kind":"signIn","occurredAt":"2026-11-30T11:05:26.675Z","route":"/app/channelManager/chan…` | — |
| 13:05:33.531 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"uK1E6JFX","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:31.543Z","durationMs":2747},{"kind":"signIn","occurredAt":"2026-11-30T11:05:31.543Z","route":"/app/channelManager/chan…` | — |
| 13:05:38.634 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"hQ5M0-uM","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:36.433Z","durationMs":2986},{"kind":"signIn","occurredAt":"2026-11-30T11:05:36.433Z","route":"/app/channelManager/chan…` | — |
| 13:05:43.497 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ibz3zX9A","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:41.578Z","durationMs":3039},{"kind":"signIn","occurredAt":"2026-11-30T11:05:41.578Z","route":"/app/channelManager/chan…` | — |
| 13:05:48.455 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0BBXxa3n","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:46.291Z","durationMs":2889},{"kind":"signIn","occurredAt":"2026-11-30T11:05:46.291Z","route":"/app/channelManager/airb…` | — |
| 13:05:52.695 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"EgXYg490","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:50.961Z","durationMs":2590},{"kind":"signIn","occurredAt":"2026-11-30T11:05:50.961Z","route":"/app/channelManager/chan…` | — |
| 13:05:59.152 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"S0qNbVzy","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:05:56.882Z","durationMs":4291},{"kind":"signIn","occurredAt":"2026-11-30T11:05:56.882Z","route":"/app/channelManager/chan…` | — |
| 13:06:03.350 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tvhoFhGO","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:06:01.894Z","durationMs":2825},{"kind":"signIn","occurredAt":"2026-11-30T11:06:01.894Z","route":"/app/channelManager/chan…` | — |
| 13:06:03.350 | GET | `/api/channelAccount/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:06:36.687 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ZX-uEOR-","events":[{"kind":"sessionEnd","occurredAt":"2026-11-30T11:06:36.674Z","durationMs":30613}]}` | — |
| 13:06:40.668 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"2tB5fVad","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:06:39.558Z","durationMs":2957},{"kind":"signIn","occurredAt":"2026-11-30T11:06:39.559Z","route":"/app/channelManager/chan…` | — |

Освен тях: 17 файла на приложението (js / css / изображения), прекъснати в 13:05:08, 13:06:03 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/channelManager/channelConnectWizard
3. Спек `tests/e2e/103-channels-by-role.spec.ts`, проверка „booking agent: the channels are seen, nothing can be started; Inbound events is not his“ — стъпките:
4. channelsHub opens and is presentable
5. channelAccounts opens and is presentable
6. channelListings opens and is presentable
7. channelProperties opens and is presentable
8. channelRatePlans opens and is presentable
9. channelListingPromotions opens and is presentable
10. airbnbOpportunities opens and is presentable
11. channelCommands opens and is presentable
12. Overview: every site tile is disabled
13. Channel accounts: no enabled "Connect a channel"
14. Optimize for Airbnb: the actions are off and the line says who sets the channel up
15. Inbound events and the connect wizard by their address: "Page not found"

**Скрийншоти**

![103-channels-by-role-1-screenshot.png](./103-channels-by-role-1-screenshot.png)


**Предупреждения в конзолата**

- [InboxMenuCount] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 103 — Channels by role (1.0.11–1.0.16): every role sees the channels it may see; only the administrator and the
