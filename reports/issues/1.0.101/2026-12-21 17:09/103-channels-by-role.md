# 103-channels-by-role — каналите по роли — кой вижда страниците и кой има активни бутони (само гледане); Inbound events вече я няма

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/103-channels-by-role.spec.ts`
- Казуси: 1 от 7 проверки

## Казус 1: admin: every page of Channels opens; the sites can be connected; Fetch opportunities is looked at

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [console.error] Grid read failed for "channelAccount" noRows TypeError: Failed to fetch @ https://next.hostify.com/app/static/js/main.dcb6fccd.js?1.0.101
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`
- конзола: Grid read failed for "channelAccount" noRows TypeError: Failed to fetch — `/app/static/js/main.dcb6fccd.js?1.0.101`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `103_admin_every_page_of_Channels_opens_the_sites_can_be_connected_Fetch_opportunitie__trace.zip` · 42 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:39:12.898 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_152852_822302&cas=HWFtyXKXGtqUsEuGnGpmhUUE6tJrll28SkptoujVJ/g&hl=en` | 400 | 139 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="PX4nIypyz5yX-V-z72yVow">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 18:39:15.194 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.199 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.204 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:39:15.214 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:39:15.216 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.222 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.230 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.233 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.236 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.246 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.260 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871147935,"pageloadId":"a429fec5-eddc-4029-b581-b48c54ff12ae","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4552,"path":"/app/","element":"#_r_1_","size":7057,"rld":0,"rlt":0,"erd":4214,"fp":null},"cls":{"value":0,"pat…` | — |
| 18:39:15.570 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871147935,"pageloadId":"a429fec5-eddc-4029-b581-b48c54ff12ae","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 18:39:15.574 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871155271,"pageloadId":"bd083456-3751-41e8-9692-4a13ebc7480b","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 18:39:15.581 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:39:15.584 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:39:15.586 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:15.732 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"yy4cun6c","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:15.181Z","durationMs":7246},{"kind":"signIn","occurredAt":"2026-12-21T16:39:15.182Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:39:20.834 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:20.840 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"H0GQp-Wt","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:18.699Z","durationMs":3434},{"kind":"signIn","occurredAt":"2026-12-21T16:39:18.699Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:39:20.840 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871158702,"pageloadId":"dcd4b853-5d4f-40cf-84a9-60c048f7379e","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3620,"path":"/app/dashboards/","elem…` | — |
| 18:39:30.510 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:39:30.510 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"RwB_KDzb","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:23.581Z","durationMs":3687},{"kind":"signIn","occurredAt":"2026-12-21T16:39:23.581Z","route":"/app/channelManager/cha…` | — |
| 18:39:36.513 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"lz1deWeb","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:33.547Z","durationMs":3162},{"kind":"signIn","occurredAt":"2026-12-21T16:39:33.547Z","route":"/app/channelManager/cha…` | — |
| 18:39:36.515 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871170385,"pageloadId":"4ac5eaae-6e39-45f3-abf4-e2bf22906980","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/channelAccounts","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3284,"path":"/app/channelManager/channelAccounts","element":"div.navigator-info>…` | — |
| 18:39:42.003 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"XKEiNL_2","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:39.313Z","durationMs":2927},{"kind":"signIn","occurredAt":"2026-12-21T16:39:39.313Z","route":"/app/channelManager/cha…` | — |
| 18:39:42.004 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871176387,"pageloadId":"604f94d1-e2e7-4808-b5b7-6d40f1bdaddc","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/channelListings","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3076,"path":"/app/channelManager/channelListings","element":"div.navigator-info>…` | — |
| 18:39:48.513 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"YXBc6x9t","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:44.924Z","durationMs":3040},{"kind":"signIn","occurredAt":"2026-12-21T16:39:44.924Z","route":"/app/channelManager/cha…` | — |
| 18:39:48.514 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871181885,"pageloadId":"57b12aee-c886-4036-a82e-6c778367acc8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/channelProperties","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":5980,"path":"/app/channelManager/channelProperties","element":"div.show-more>s…` | — |
| 18:39:53.939 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"jXFBWYD5","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:51.734Z","durationMs":3320},{"kind":"signIn","occurredAt":"2026-12-21T16:39:51.734Z","route":"/app/channelManager/cha…` | — |
| 18:39:53.947 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871188414,"pageloadId":"a7382f9b-6994-44bf-9dc0-b0016085e193","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/channelRatePlans","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3520,"path":"/app/channelManager/channelRatePlans","element":"div.navigator-inf…` | — |
| 18:39:58.838 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"dJs_2O6n","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:39:56.957Z","durationMs":3120},{"kind":"signIn","occurredAt":"2026-12-21T16:39:56.957Z","route":"/app/channelManager/cha…` | — |
| 18:39:58.839 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:03.719 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rDjCQV-K","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:40:01.687Z","durationMs":2998},{"kind":"signIn","occurredAt":"2026-12-21T16:40:01.687Z","route":"/app/channelManager/air…` | — |
| 18:40:03.720 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871198691,"pageloadId":"341a581d-da42-4b65-af41-f6c4889836a8","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/airbnbOpportunities","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4480,"path":"/app/channelManager/airbnbOpportunities","element":"div.ant-ale…` | — |
| 18:40:09.210 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797871203604,"pageloadId":"483a6fe6-5eb8-4785-872a-1bfa4d63e653","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/channelManager/channelCommands","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3232,"path":"/app/channelManager/channelCommands","element":"div.navigator-info>…` | — |
| 18:40:09.210 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"eTZHN10i","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:40:06.658Z","durationMs":3056},{"kind":"signIn","occurredAt":"2026-12-21T16:40:06.658Z","route":"/app/channelManager/cha…` | — |
| 18:40:13.955 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"y3hA0z1a","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T16:40:12.066Z","durationMs":2964},{"kind":"signIn","occurredAt":"2026-12-21T16:40:12.066Z","route":"/app/channelManager/cha…` | — |
| 18:40:13.958 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:40:18.114 | GET | `/api/channelAccount/search?page=1&size=10&lang=en&sort=date_created&sort=descend` | 200 | 115 | — | — |

… и още 2 заявки (показани са първите 40).

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 18:39:15, 18:39:20 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:39:13.126 — Failed to load resource: the server responded with a status of 400 ()
- 18:39:13.329 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.
- 18:40:18.638 — Grid read failed for "channelAccount" noRows TypeError: Failed to fetch

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/channelManager/airbnbOpportunities
3. Спек `tests/e2e/103-channels-by-role.spec.ts`, проверка „admin: every page of Channels opens; the sites can be connected; Fetch opportunities is looked at“ — стъпките:
4. channelsHub opens and is presentable
5. channelAccounts opens and is presentable
6. channelListings opens and is presentable
7. channelProperties opens and is presentable
8. channelRatePlans opens and is presentable
9. channelListingPromotions opens and is presentable
10. airbnbOpportunities opens and is presentable
11. channelCommands opens and is presentable
12. Overview: the sites with a plugin can be connected
13. Channel accounts: "Connect a channel" is enabled (never pressed)
14. Optimize for Airbnb: Fetch opportunities is looked at (never pressed)
15. Developer tools › Console показва грешките по-горе.

**Скрийншоти**

![103-channels-by-role-1-screenshot.png](./103-channels-by-role-1-screenshot.png)


---

Какво проверява спекът: 103 — Channels by role (1.0.11–1.0.16): every role sees the channels it may see; only the administrator and the
