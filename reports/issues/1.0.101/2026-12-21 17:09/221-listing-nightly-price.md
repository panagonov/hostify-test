# 221-listing-nightly-price — Цената на нощувката — табът Rates на обявата: 100 € → 120 €, записът се чете през API, офертата за 3 нощувки 300 € → 360 €

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/221-listing-nightly-price.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [pageerror] Object
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`
- грешка в страницата: Object

### Неуспешни заявки (от trace-а, без тайни)

Trace: `221_Rates_an_empty_price_refused_max_stay_5_a_weekly_discount_of_10_both_put_back__trace.zip` · 33 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:17:19.279 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_439248_93823&cas=zfunn2ZrQfVUNUM33BHQ4vtnUgYdhEn9/SGu7/wpRVM&hl=en` | 400 | 98 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="3f9VH_Od_ntQB9hvQ_cXxQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:17:21.348 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:21.348 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:17:21.354 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.355 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.376 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.384 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.393 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.406 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.420 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.432 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.450 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873434840,"pageloadId":"94f7b052-cb41-4123-9de1-7b6a351181b3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4124,"path":"/app/","element":"#_r_1_","size":6328,"rld":0,"rlt":0,"erd":3993,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:17:21.550 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873434840,"pageloadId":"94f7b052-cb41-4123-9de1-7b6a351181b3","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:17:21.569 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873441454,"pageloadId":"209ebc89-71e5-4735-88b1-17dd900249e4","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:17:21.635 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:21.649 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:21.718 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:21.940 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Nn1PxN6N","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:17:21.429Z","durationMs":6590},{"kind":"signIn","occurredAt":"2026-12-21T17:17:21.429Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:17:27.333 | POST | `/api/dashboardDefinition/data` | 200 | 91 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.345 | POST | `/api/dashboardDefinition/data` | 200 | 111 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.352 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.353 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.353 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.354 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.443 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.445 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.446 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 19:17:27.601 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797873445038,"pageloadId":"2f03bdde-cf56-4283-8f0a-27b8e1519777","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5824,"path":"/app/dashboards/","elem…` | — |
| 19:17:27.601 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"V6Ewaxmg","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:17:25.034Z","durationMs":3592},{"kind":"signIn","occurredAt":"2026-12-21T17:17:25.034Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:17:36.484 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"u1_Id3Z4","context":{"platform":"desktop","appVersion":"1.0.101","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T17:17:30.486Z","durationMs":3196},{"kind":"signIn","occurredAt":"2026-12-21T17:17:30.487Z","route":"/app/listingsMenu/listi…` | — |
| 19:17:36.485 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:49.967 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"x6kfk642","events":[{"kind":"sessionEnd","occurredAt":"2026-12-21T17:17:49.953Z","durationMs":10368}]}` | — |
| 19:17:49.967 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:17:21 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:17:19.535 — Failed to load resource: the server responded with a status of 400 ()
- 19:17:19.673 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings/d3b0ef9c-0072-4d65-bc48-25cbd560c750/rates
3. Спек `tests/e2e/221-listing-nightly-price.spec.ts`, проверка „Rates: an empty price refused; max stay 5; a weekly discount of 10 %; both put back“ — стъпките:
4. an empty price is refused by the form
5. Default max stay 5: 6 nights are not bookable, 5 are
6. a weekly discount of 10 %: saved, read back; the quote of 7 nights recorded
7. both put back: 6 nights bookable, the 7 nights as before
8. Developer tools › Console показва грешките по-горе.

**Скрийншоти**

![221-listing-nightly-price-1-screenshot.png](./221-listing-nightly-price-1-screenshot.png)


---

Какво проверява спекът: 221 — the price of a night: a listing's Rates tab (its standard rate plan) changes the default daily price, and the
