# 320-finance-invoices — Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане

- Пуск: 2026-12-21_22-26-44 · Приложение: https://next.hostify.com · Версия: 1.0.102
- Спек: `tests/e2e/320-finance-invoices.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed

_Нов в този пуск._

**Какво се обърка**

```
Error: the issuer „QA Issuer“ — чака фирма-издател (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md)

expect(locator).toBeVisible() failed

Locator: locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /^\s*QA Issuer\s*$/ }).first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - the issuer „QA Issuer“ — чака фирма-издател (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md) with timeout 20000ms
  - waiting for locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /^\s*QA Issuer\s*$/ }).first()
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `320_a_draft_invoice_of_our_guest_refusals_a_line_of_2_50_saved_read_back_edited_remo__trace.zip` · 29 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:28:10.193 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_890087_630114&cas=dGlfS2nmjEeCgnvMI5e8pkKeo1/2ZtmL3NbE48HWv2U&hl=en` | 400 | 183 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="mIRvnqXOts2cPzbi61DTBw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 22:28:13.158 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.161 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.165 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:28:13.168 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:28:13.173 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.177 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.182 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.186 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.195 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.199 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.217 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884885425,"pageloadId":"d7154894-03f4-4e09-a11e-3963c665b0de","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4104,"path":"/app/","element":"#_r_1_","size":8018,"rld":0,"rlt":0,"erd":3914,"fp":null},"cls":{"value":0.0000…` | — |
| 22:28:13.516 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884885425,"pageloadId":"d7154894-03f4-4e09-a11e-3963c665b0de","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 22:28:13.520 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884893240,"pageloadId":"e9a0bb8f-5e93-445b-a2ea-15f3742f6ab4","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 22:28:13.527 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:28:13.561 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:28:13.563 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:28:13.695 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NsSgbt-M","context":{"platform":"desktop","appVersion":"1.0.102","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T20:28:13.148Z","durationMs":7725},{"kind":"signIn","occurredAt":"2026-12-21T20:28:13.149Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:28:19.196 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-today","widgets":["today_checkins","today_checkouts","today_staying","today_vacant","today_arrivals","today_departures","today_staying_list","today_tasks","home_inquiry_conversion","home_active_listings","home_review_score"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.197 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-bookings","widgets":["bk_count","bk_cancel","bk_window","bk_party","bk_month_channel","bk_origin","bk_window_hist","bk_los_hist","bk_window_box","bk_channel_status","bk_arrivals_calendar","bk_listing_rank"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.197 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-activity","widgets":["act_upcoming","act_inbox","act_vacant","act_overdue","act_sync","act_checkins","act_recent","act_airbnb_limits"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.197 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-revenue","widgets":["rev_channel_month","rev_channel_share","rev_target_month","rev_target_listing","rev_city_tree","rev_listing_nights","rev_listing_adr","rev_city_month","rev_channel_take","rev_channel_index"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.213 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-guests","widgets":["gu_hosted","gu_families","gu_checkin","gu_auto","gu_party_month","gu_languages","gu_checkin_status","gu_senders","gu_threads","gu_registrations","gu_stays_swarm"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.229 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-owners","widgets":["ow_revenue","ow_share","ow_unpaid","ow_payouts","ow_split_month","ow_statements","ow_owner_split","ow_owners","ow_payment_method","ow_guest_payment","ow_payouts_month"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.229 | POST | `/api/dashboardDefinition/data` | 200 | 109 | `{"id":"dash-home-operations","widgets":["op_open","op_done","op_time","op_auto","op_month_type","op_status","op_automation","op_team_status","op_time_box","op_listing","op_calendar"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.229 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-portfolio","widgets":["pf_listings","pf_capacity","pf_channel_listings","pf_sync_rate","pf_capacity_tree","pf_property_types","pf_types","pf_checkin_grid","pf_channels","pf_forward","pf_on_books","pf_sync_days","pf_sync_errors"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.242 | POST | `/api/dashboardDefinition/data` | прекъсната (net::ERR_ABORTED) | -1 | `{"id":"dash-home-kpis","widgets":["home_gross","home_occupancy","home_adr","home_revpar","home_booked","home_arrivals","home_alos","home_commission","home_revenue_month","home_compare","home_money_flow","home_nights_mix"],"timeZone":"Europe/Sofia"}` | — |
| 22:28:19.481 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"h0NTqKaK","context":{"platform":"desktop","appVersion":"1.0.102","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-21T20:28:16.824Z","durationMs":3595},{"kind":"signIn","occurredAt":"2026-12-21T20:28:16.824Z","route":"/app/"},{"kind":"pageOp…` | — |
| 22:28:19.483 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1797884896828,"pageloadId":"d2d1df57-607b-435a-b7d6-cd3b23ee7e81","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":5692,"path":"/app/dashboards/","elem…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:28:13 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 22:28:10.780 — Failed to load resource: the server responded with a status of 400 ()
- 22:28:10.979 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/finance/invoices?_action=create
3. Спек `tests/e2e/320-finance-invoices.spec.ts`, проверка „a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed“ — стъпките:
4. Create invoice: Draft by default; the „Add line“ drawer refuses an empty item, computes 2 × 50 = 100
5. without a client the save is refused; with our guest it is saved as a Draft

**Скрийншоти**

![320-finance-invoices-1-shot-invoices.png](./320-finance-invoices-1-shot-invoices.png)
![320-finance-invoices-1-shot-create-invoice.png](./320-finance-invoices-1-shot-create-invoice.png)
![320-finance-invoices-1-screenshot.png](./320-finance-invoices-1-screenshot.png)


---

Какво проверява спекът: 320 — Finance › Invoices: an invoice of our guest through its form, kept a DRAFT from create to remove.
