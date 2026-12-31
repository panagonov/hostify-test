# 227-pricing-dependencies — Pricing dependencies — обява B следва цената на наша обява A (100 €) с надценка 10 % → нощ на B = 110 €; отказ на празна, четене през API, редакцията се отказва (−1173), изтриване, нова зависимост 20 % → 120 €, изтриване; формата не предлага отказвана редакция (кандидат); само наши обяви; правата

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/227-pricing-dependencies.spec.ts`
- Казуси: 1 от 3 проверки

## Казус 1: our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the row action "/^\s*Remove\s*$/"

expect(locator).toBeVisible() failed

Locator: locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({ hasText: /^\s*Remove\s*$/ }).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - the row action "/^\s*Remove\s*$/" with timeout 15000ms
  - waiting for locator('.ant-dropdown:visible .ant-dropdown-menu-item').filter({ hasText: /^\s*Remove\s*$/ }).first()
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `227_our_listing_B_follows_our_listing_A_with_a_markup_of_10_one_night_of_B_is_110_th__trace.zip` · 32 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 14:27:48.901 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_868815_743642&cas=o3MbHrbNnXetA9m3RutfdfINEvHH8zyhKWiVFjCEtGw&hl=en` | 400 | 157 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="KPzxpOuKfUgXftF0XlGSSg">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 14:27:51.277 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.281 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.285 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 14:27:51.289 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:27:51.293 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.301 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.304 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.310 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.315 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.328 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798028864646,"pageloadId":"d4fc2ad3-e428-481f-ad0b-3135b93ed90d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4160,"path":"/app/","element":"#_r_1_","size":8018,"rld":0,"rlt":0,"erd":3973,"fp":null},"cls":{"value":0,"pat…` | — |
| 14:27:51.671 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798028864646,"pageloadId":"d4fc2ad3-e428-481f-ad0b-3135b93ed90d","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 14:27:51.683 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798028871365,"pageloadId":"fb136fef-04d9-45c0-809a-ae2393621405","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 14:27:51.687 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:27:51.701 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 14:27:51.704 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 14:27:51.820 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"i5wB2H-v","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T12:27:51.269Z","durationMs":6623},{"kind":"signIn","occurredAt":"2026-12-23T12:27:51.269Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:27:57.217 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.217 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.221 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.222 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.222 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.222 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.234 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.234 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.235 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 14:27:57.568 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Viy2D4J-","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T12:27:54.846Z","durationMs":3509},{"kind":"signIn","occurredAt":"2026-12-23T12:27:54.847Z","route":"/app/"},{"kind":"pageOp…` | — |
| 14:27:57.569 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798028874851,"pageloadId":"087bdb41-5bce-450c-94b9-2a530fb92918","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5864,"path":"/app/dashboards/","elem…` | — |
| 14:28:22.400 | PUT | `/api/pricingDependency` | 400 | 116 | `{"id":"BFrfoqIBdjuH7G_ts9as","markup":20}` | `{"error":-1231,"message":"A dependency cannot be edited; delete it and create a new one."}` |
| 14:28:39.164 | DELETE | `/api/listing?id=0a80bc11-69c7-4160-9aa0-de1ed55a022b` | 200 | 104 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |
| 14:28:39.760 | DELETE | `/api/listing?id=cac92215-3ccd-4fa7-ad77-5f453be3962e` | 200 | 117 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify-rate_plan\",\"doc_count\":1},{\"key\":\"hostify-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 17 файла на приложението (js / css / изображения), прекъснати в 14:27:51, 14:27:57 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 14:27:49.120 — Failed to load resource: the server responded with a status of 400 ()
- 14:27:49.332 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/pricingDependencies
3. Спек `tests/e2e/227-pricing-dependencies.spec.ts`, проверка „our listing B follows our listing A with a markup of 10 %: one night of B is 110 €; the edit is refused (−1173); removed; a new one with 20 % → 120 €; removed“ — стъпките:
4. B follows A with Markup 10 %: saved, read back; one night of B is 110 €
5. a dependency is not edited (−1173 „delete it and create a new one“): B stays 110 €
6. the row's Remove deletes the dependency; B's price after it is recorded

**Скрийншоти**

![227-pricing-dependencies-1-shot-pricing-dependencies.png](./227-pricing-dependencies-1-shot-pricing-dependencies.png)
![227-pricing-dependencies-1-shot-form-pricingDependency.png](./227-pricing-dependencies-1-shot-form-pricingDependency.png)
![227-pricing-dependencies-1-screenshot.png](./227-pricing-dependencies-1-screenshot.png)


---

Какво проверява спекът: 227 — Settings › Calendar service › Pricing dependencies (group 8, the QA person 2026-12-05): ONLY our listings — the
