# 218-listings-grid — Listings › списъкът — три наши обяви (активна, неактивна, архивирана): всеки изглед показва точно своите, колоните се подреждат и филтрират, Export XLSX съдържа нашите, отметка — менюто без „Select all“; правата

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/218-listings-grid.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: XLSX names our listings; a ticked row offers Edit and Export selected, „Select all“ is never pressed

_Нов в този пуск._

**Какво се обърка**

```
Error: the selection menu offers „Edit selected“

expect(received).toContain(expected) // indexOf

Expected value: "Edit selected"
Received array: []
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: the selection menu offers „Export selected“

expect(received).toContain(expected) // indexOf

Expected value: "Export selected"
Received array: []
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `218_Export_XLSX_names_our_listings_a_ticked_row_offers_Edit_and_Export_selected_Sele__trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:32:26.931 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.933 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.940 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 22:32:26.943 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:32:26.948 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.950 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.953 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.956 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.959 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:26.966 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:27.259 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:32:27.263 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 22:32:27.272 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 22:32:27.398 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"9tFDDpHa","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:32:26.923Z","durationMs":6397},{"kind":"signIn","occurredAt":"2026-12-16T20:32:26.923Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:32:35.673 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"SBch_-rR","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T20:32:30.549Z","durationMs":3592},{"kind":"signIn","occurredAt":"2026-12-16T20:32:30.549Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 22:32:51.808 | DELETE | `/api/listing?id=32d9c013-e21b-4bbd-8930-abd0d39cbd58` | 200 | 161 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 22:32:52.600 | DELETE | `/api/listing?id=82ec7527-3ed2-47fe-bfc8-78eed287c5a7` | 200 | 161 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 22:32:53.668 | DELETE | `/api/listing?id=2c0bb405-4f75-4900-b900-743cc6cdbf52` | 200 | 102 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify-reservation_night\",\"doc_count\":381},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 22:32:27 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/218-listings-grid.spec.ts`, проверка „XLSX names our listings; a ticked row offers Edit and Export selected, „Select all“ is never pressed“.

**Скрийншоти**

![218-listings-grid-1-screenshot.png](./218-listings-grid-1-screenshot.png)


---

Какво проверява спекът: 218 — Listings › Listings: the list itself (the QA person, 2026-12-16: group „Listings and Calendar“ raised to full).
