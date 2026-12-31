# 521-reviews-dashboard — Reviews › Dashboard — 2 наши вътрешни отзива през формата (4★ и 3★ с чистота 2): редът на обявата (2 отзива, общо 3.5, чистота 3.0), броят и разпределението растат точно; Reporting › Reviews същото; таба Reviews на обявата и госта; Export; след изтриването числата се връщат

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/521-reviews-dashboard.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the count of internal reviews +2

expect(received).toBe(expected) // Object.is equality

Expected: 2
Received: 0

Call Log:
- Timeout 420000ms exceeded while waiting on the predicate
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `521_our_two_reviews_give_the_exact_numbers_on_the_dashboard_Reporting_and_the_record__trace.zip` · 32 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:18:19.318 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_299278_268004&cas=0q/xPjRMBlNYZEWEy9NjX+oYjvOvxuZE0b7BPSyvZPE&hl=en` | 400 | 149 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="alakHuKC8SAF3yVgnPF5Ug">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:18:21.466 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.472 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.476 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:18:21.480 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:18:21.487 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.494 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.496 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.503 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.507 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.511 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.527 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046294938,"pageloadId":"ad81100c-5d54-46a3-95ef-0168d63abfe9","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3984,"path":"/app/","element":"#_r_1_","size":6743,"rld":0,"rlt":0,"erd":3787,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:18:21.800 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046294938,"pageloadId":"ad81100c-5d54-46a3-95ef-0168d63abfe9","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:18:21.804 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046301533,"pageloadId":"085b40b8-6d03-4019-9b39-b37733cc42c9","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:18:21.808 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:18:21.811 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:18:21.813 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:21.914 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-Y8RXE6f","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:18:21.456Z","durationMs":6519},{"kind":"signIn","occurredAt":"2026-12-23T17:18:21.456Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:18:27.176 | GET | `/api/dashboardDecorator/search?userId=059e2b3f-bbbd-4735-b265-b6d565d08fe5&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:18:27.211 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.214 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.223 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.226 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.246 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.250 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.251 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 19:18:27.343 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"yc5GM1BM","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:18:25.007Z","durationMs":3487},{"kind":"signIn","occurredAt":"2026-12-23T17:18:25.007Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:18:27.344 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798046305010,"pageloadId":"31a385c3-a559-4185-860a-94a07bd5ca0b","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":3696,"path":"/app/dashboards/","elem…` | — |
| 19:18:46.998 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"18GMzG9P","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T17:18:46.977Z","durationMs":16554}]}` | — |
| 19:18:46.998 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:43.447 | DELETE | `/api/guest?id=mlvpo6IBdjuH7G_tDiL-` | 200 | 193 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-reservation\",\"doc_count\":2}]"}` |
| 19:25:44.477 | DELETE | `/api/listing?id=a40d5561-5ec6-445a-89dc-891682c0c79a` | 200 | 174 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify-activity_event\",\"doc_count\":4},{\"key\":\"hostify-automation_run\",\"doc_count\":2},{\"key\":\"hostify-cal_reservation\",\"doc_count\":2},{\"key\":\"hostify-daily_view\",\"doc_count\":732},{\"key\":\"hostify-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-reservation\",\"doc_count\":2},{\"key\":\"ho…` |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 19:18:21, 19:18:27 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:18:19.582 — Failed to load resource: the server responded with a status of 400 ()
- 19:18:19.746 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/reviewsMenu/internalReviewsMenu/internalReviews
3. Спек `tests/e2e/521-reviews-dashboard.spec.ts`, проверка „our two reviews give the exact numbers on the dashboard, Reporting and the records; removed, the numbers come back“ — стъпките:
4. the account’s numbers: +2, one more at 4★ and at 3★

**Скрийншоти**

![521-reviews-dashboard-1-screenshot.png](./521-reviews-dashboard-1-screenshot.png)


---

Какво проверява спекът: 521 — Reviews › Internal › Dashboard and the links (group 7, approved 2026-12-01): two internal reviews of our listing
