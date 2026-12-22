# 116-calendar-toolbar — Calendar — лентата с бутоните на един ред, групите като един контрол, Legend, тъмната тема (само гледане)

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/116-calendar-toolbar.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: admin: with the right panel open the toolbar stays one row and every icon has a name

_Нов в този пуск._

**Какво се обърка**

```
Error: with the right panel open the toolbar is still one row

expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 2
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `116_admin_with_the_right_panel_open_the_toolbar_stays_one_row_and_every_icon_has_a_n__trace.zip` · 27 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:03:33.001 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_612944_998668&cas=NFS1vyn4B+vcFe+N1yGkPznaDgf1W0gs1OwwjvtUZx4&hl=en` | 400 | 143 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="GY5zAMr7Md6Hi4A5SuylZA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:03:35.225 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.233 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.242 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:03:35.257 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:03:35.259 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.269 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.272 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.275 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.305 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.317 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797872609172,"pageloadId":"87789f98-a66a-418b-8a42-9cc66fcf2bf2","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3556,"path":"/app/","element":"#_r_1_","size":5778,"rld":0,"rlt":0,"erd":3425,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:03:35.619 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797872609172,"pageloadId":"87789f98-a66a-418b-8a42-9cc66fcf2bf2","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:03:35.622 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797872615334,"pageloadId":"d65ffaa0-af6b-44ac-b05a-e9127c33218a","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:03:35.627 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:03:35.633 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:03:35.636 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:03:35.740 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"nkzGS4Ml","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:03:35.219Z","durationMs":6047},{"kind":"signIn","occurredAt":"2026-12-21T17:03:35.219Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:03:40.776 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.776 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.777 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.777 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.804 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.824 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:40.825 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 19:03:41.138 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797872618572,"pageloadId":"aa7a124b-aaae-4dd1-aa7e-1b7f362950dc","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5616,"path":"/app/dashboards/","elem…` | — |
| 19:03:41.138 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"5tI4djhO","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:03:38.569Z","durationMs":3247},{"kind":"signIn","occurredAt":"2026-12-21T17:03:38.569Z","route":"/app/"},{"kind":"pageOp…` | — |

Освен тях: 17 файла на приложението (js / css / изображения), прекъснати в 19:03:35, 19:03:40 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:03:33.356 — Failed to load resource: the server responded with a status of 400 ()
- 19:03:33.552 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/multiCalendar
3. Спек `tests/e2e/116-calendar-toolbar.spec.ts`, проверка „admin: with the right panel open the toolbar stays one row and every icon has a name“.

**Скрийншоти**

![116-calendar-toolbar-1-screenshot.png](./116-calendar-toolbar-1-screenshot.png)


---

Какво проверява спекът: 116 — Calendar: the toolbar on one row (1.0.21), and the calendar, the right panel's icons and the logo in the dark
