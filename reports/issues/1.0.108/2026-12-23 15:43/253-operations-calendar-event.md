# 253-operations-calendar-event — Operations › Calendar — събитие през формата: празна се отказва (Name, User, Calendar name), „QA Meeting …“ за QA Admin утре, цял ден, четене през API, вижда се в календара (Month, Week, Work Week, Agenda), редакция на името, изтриване; без участници и наблюдатели (никакви имейли)

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/253-operations-calendar-event.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: an event goes through its form: refused empty, created, read back, shown, renamed, removed

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Test timeout of 400000ms exceeded.
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: apiRequestContext.fetch: Target page, context or browser has been closed
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h0UQ/d=1/rs=AF0KOtVcgYmwdst6lPvkGOvbEclN_97AQg/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `253_an_event_goes_through_its_form_refused_empty_created_read_back_shown_renamed_rem__trace.zip` · 32 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:54:32.892 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_872857_1940&cas=UMFO62WiQiWWlFQnVKcIt09W+EZWqFq+rvR7P7Xg6Dw&hl=en` | 400 | 110 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="cLId8oKQNhnOvnJHWNZiNA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 18:54:35.562 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.567 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.579 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:54:35.582 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:54:35.585 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.589 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.592 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.599 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.604 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.607 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:35.617 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798044867361,"pageloadId":"7301d652-fc1f-4514-ad86-85a05d739490","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4224,"path":"/app/","element":"#_r_1_","size":7057,"rld":0,"rlt":0,"erd":4041,"fp":null},"cls":{"value":0,"pat…` | — |
| 18:54:35.924 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798044867361,"pageloadId":"7301d652-fc1f-4514-ad86-85a05d739490","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 18:54:35.932 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798044875651,"pageloadId":"d0e6b14c-6a08-4132-a774-b294bd29ddf0","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 18:54:35.939 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:54:35.942 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:54:35.948 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:54:36.108 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"m4F67Xwc","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T16:54:35.553Z","durationMs":8193},{"kind":"signIn","occurredAt":"2026-12-23T16:54:35.555Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:54:41.422 | POST | `/api/dashboardDefinition/data` | 200 | 148 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.422 | POST | `/api/dashboardDefinition/data` | 200 | 141 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.425 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.435 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.435 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.436 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.443 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.482 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.486 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 18:54:41.715 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9oEORd51","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T16:54:39.114Z","durationMs":3488},{"kind":"signIn","occurredAt":"2026-12-23T16:54:39.114Z","route":"/app/"},{"kind":"pageOp…` | — |
| 18:54:41.719 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798044879119,"pageloadId":"4fbde5fe-17d5-49e2-82d0-0704d3cc73e1","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5640,"path":"/app/dashboards/","elem…` | — |
| 18:55:07.681 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0rETMKIk","events":[{"kind":"sessionEnd","occurredAt":"2026-12-23T16:55:07.651Z","durationMs":22805}]}` | — |
| 18:55:07.682 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:01:07.714 | PUT | `/api/calendar` | прекъсната (няма отговор) | -1 | `{"id":"61vTo6IBdjuH7G_t7xyH","name":"QA Meeting 1223-1854 Edited","user":{"name":"QA Admin","id":"059e2b3f-bbbd-4735-b265-b6d565d08fe5"}}` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 18:54:35, 18:54:36 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:54:33.095 — Failed to load resource: the server responded with a status of 400 ()
- 18:54:33.253 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/calendar
3. Спек `tests/e2e/253-operations-calendar-event.spec.ts`, проверка „an event goes through its form: refused empty, created, read back, shown, renamed, removed“ — стъпките:
4. Week, Work Week and Agenda show the event

**Скрийншоти**

![253-operations-calendar-event-1-shot-operations-calendar.png](./253-operations-calendar-event-1-shot-operations-calendar.png)
![253-operations-calendar-event-1-screenshot.png](./253-operations-calendar-event-1-screenshot.png)


---

Какво проверява спекът: 253 — Operations › Calendar: one event through „Create a new calendar“, from create to remove (the QA person, 2026-12-16:
