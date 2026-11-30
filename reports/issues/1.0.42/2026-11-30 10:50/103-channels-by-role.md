# 103-channels-by-role — каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма

- Пуск: 2026-11-30_10-50-17 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/103-channels-by-role.spec.ts`
- Казуси: 1 от 7 проверки

## Казус 1: booking agent: the channels are seen, nothing can be started; Inbound events is not his

_Нов в този пуск._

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
| 11:19:26.219 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.221 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.225 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:19:26.227 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:19:26.230 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.233 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.241 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.245 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.247 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.251 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.500 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:26.571 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"722KdeCP","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:26.206Z","durationMs":5970},{"kind":"signIn","occurredAt":"2026-11-30T09:19:26.207Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:19:31.207 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:19:31.410 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"WGdRyJqu","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:29.806Z","durationMs":3551},{"kind":"signIn","occurredAt":"2026-11-30T09:19:29.807Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:19:37.403 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"XyMmLZ-f","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:35.391Z","durationMs":4099},{"kind":"signIn","occurredAt":"2026-11-30T09:19:35.391Z","route":"/app/channelManager/chan…` | — |
| 11:19:42.399 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"DFUjrWFX","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:40.203Z","durationMs":2892},{"kind":"signIn","occurredAt":"2026-11-30T09:19:40.203Z","route":"/app/channelManager/chan…` | — |
| 11:19:47.729 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"sGjkFpY7","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:45.284Z","durationMs":2966},{"kind":"signIn","occurredAt":"2026-11-30T09:19:45.284Z","route":"/app/channelManager/chan…` | — |
| 11:19:52.933 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kznlsAI3","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:50.518Z","durationMs":2875},{"kind":"signIn","occurredAt":"2026-11-30T09:19:50.518Z","route":"/app/channelManager/chan…` | — |
| 11:19:58.458 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"QWn3rrpo","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:19:55.579Z","durationMs":2742},{"kind":"signIn","occurredAt":"2026-11-30T09:19:55.580Z","route":"/app/channelManager/chan…` | — |
| 11:20:03.329 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"FcWk2rO9","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:01.206Z","durationMs":2848},{"kind":"signIn","occurredAt":"2026-11-30T09:20:01.206Z","route":"/app/channelManager/chan…` | — |
| 11:20:08.912 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"IR-0Zqqm","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:06.288Z","durationMs":3044},{"kind":"signIn","occurredAt":"2026-11-30T09:20:06.288Z","route":"/app/channelManager/airb…` | — |
| 11:20:14.189 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"E4B4hKn3","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:11.825Z","durationMs":3003},{"kind":"signIn","occurredAt":"2026-11-30T09:20:11.825Z","route":"/app/channelManager/chan…` | — |
| 11:20:19.296 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0ePgZxdM","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:17.098Z","durationMs":3014},{"kind":"signIn","occurredAt":"2026-11-30T09:20:17.098Z","route":"/app/channelManager/chan…` | — |
| 11:20:23.879 | GET | `/api/channelAccount/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:20:23.943 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tC0jkzX5","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:22.085Z","durationMs":2882},{"kind":"signIn","occurredAt":"2026-11-30T09:20:22.085Z","route":"/app/channelManager/chan…` | — |
| 11:20:28.687 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"atFGDiIZ","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:26.791Z","durationMs":3096},{"kind":"signIn","occurredAt":"2026-11-30T09:20:26.791Z","route":"/app/channelManager/airb…` | — |
| 11:20:32.850 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"zBn4WJjg","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:20:31.580Z","durationMs":2990},{"kind":"signIn","occurredAt":"2026-11-30T09:20:31.580Z","route":"/app/channelManager/chan…` | — |

Освен тях: 17 файла на приложението (js / css / изображения), прекъснати в 11:19:26, 11:20:23 — презареждане на страницата.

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

- [ReviewsMenuChannels] TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 103 — Channels by role (1.0.11–1.0.16): every role sees the channels it may see; only the administrator and the
