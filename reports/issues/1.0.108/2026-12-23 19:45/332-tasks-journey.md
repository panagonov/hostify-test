# 332-tasks-journey — Tasks › Tasks — задача на наша резервация през формата: отказ на празна, шаблон, запис и четене през API, отваряне, редакция, отговорник и смяната му, статус open → in progress → done, втора задача отменена с причина, изтриване; задача от шаблон с чеклист (снимки — наша генерирана картинка, отговори) до Done; видът на страницата на задачата

- Пуск: 2026-12-23_19-45-30 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/332-tasks-journey.spec.ts`
- Казуси: 1 от 4 проверки

## Казус 1: a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: The page reported 2 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/8fd99f73-54e9-4ab1-927b-f096d42ed45d.png
- [request.failed] net::ERR_BLOCKED_BY_ORB @ https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/3693e07b-c743-48e1-8cc4-de753b82f7eb.png
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/8fd99f73-54e9-4ab1-927b-f096d42ed45d.png`
- неуспешна заявка: net::ERR_BLOCKED_BY_ORB — `https://hostify-public.s3.eu-west-1.amazonaws.com/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/3693e07b-c743-48e1-8cc4-de753b82f7eb.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `332_a_task_of_Standard_turnover_started_its_8_steps_done_photos_our_generated_pictur__trace.zip` · 31 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:55:10.809 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_510786_137953&cas=7O1FJ9e95065VYsyl8npLJaC/uCOzep5I3B+ngkHvkU&hl=en` | 400 | 134 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="8ws0jsKUEX4N3ZPE9t9iKA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 19:55:13.518 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.522 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.528 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:55:13.531 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:55:13.535 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.540 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.542 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.549 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.554 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.557 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:13.580 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798048505463,"pageloadId":"e1c49e21-f0e7-4b41-a286-c6e2bd27a826","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4156,"path":"/app/","element":"#_r_1_","size":5021,"rld":0,"rlt":0,"erd":4022,"fp":null},"cls":{"value":0,"pat…` | — |
| 19:55:13.902 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798048505463,"pageloadId":"e1c49e21-f0e7-4b41-a286-c6e2bd27a826","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 19:55:13.908 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798048513577,"pageloadId":"f888cb55-d04e-4f1a-8fd7-8600ec422b88","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:55:13.915 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:55:13.917 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:55:13.932 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:55:14.023 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"xnH2Xkc7","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:55:13.510Z","durationMs":8048},{"kind":"signIn","occurredAt":"2026-12-23T17:55:13.510Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:55:19.368 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.369 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.394 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.394 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.395 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.399 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.400 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.400 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.400 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 19:55:19.705 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"85NvOl7W","context":{"platform":"desktop","appVersion":"1.0.108","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-23T17:55:17.100Z","durationMs":3532},{"kind":"signIn","occurredAt":"2026-12-23T17:55:17.100Z","route":"/app/"},{"kind":"pageOp…` | — |
| 19:55:19.706 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798048517104,"pageloadId":"addc531f-967e-41c2-a937-3f84491e9b09","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5632,"path":"/app/dashboards/","elem…` | — |
| 19:55:29.033 | GET | `/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/8fd99f73-54e9-4ab1-927b-f096d42ed45d.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |
| 19:55:30.467 | GET | `/public/5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7/3693e07b-c743-48e1-8cc4-de753b82f7eb.png` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | — | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:55:13 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 19:55:11.061 — Failed to load resource: the server responded with a status of 400 ()
- 19:55:11.183 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/operations/tasks/xFsKpKIBdjuH7G_t1Sqt/info#checklist
3. Спек `tests/e2e/332-tasks-journey.spec.ts`, проверка „a task of „Standard turnover“: started, its 8 steps done (photos — our generated picture, answers), completed“ — стъпките:
4. Start: the task goes in progress
5. every step done: the photo where one is required, the answer where one is required, the tick
6. Complete: the task is done
7. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![332-tasks-journey-1-screenshot.png](./332-tasks-journey-1-screenshot.png)


---

Какво проверява спекът: 332 — Tasks › Tasks: a task of our reservation through its form — created, opened, edited, assigned, reassigned, its
