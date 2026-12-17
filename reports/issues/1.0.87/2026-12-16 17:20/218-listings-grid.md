# 218-listings-grid — Listings › списъкът — три наши обяви (активна, неактивна, архивирана): всеки изглед показва точно своите, колоните се подреждат и филтрират, Export XLSX съдържа нашите, отметка — менюто без „Select all“; правата

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/218-listings-grid.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: every column sorts and filters (Default view)

_Нов в този пуск._

**Какво се обърка**

```
Error: a row left after filtering "PMS Services" by "Inactive"

expect(received).toContain(expected) // indexOf

Expected substring: "inactive"
Received string:    "active"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `218_every_column_sorts_and_filters_Default_view___trace.zip` · 18 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:13:38.279 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.282 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.288 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:13:38.310 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:13:38.314 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.316 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.318 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.321 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.323 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.331 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.461 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:13:38.466 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:13:38.469 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:13:38.581 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"6FSfkSfh","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:13:38.133Z","durationMs":6417},{"kind":"signIn","occurredAt":"2026-12-16T17:13:38.133Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:13:42.914 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"pG_xs3w9","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:13:41.925Z","durationMs":3789},{"kind":"signIn","occurredAt":"2026-12-16T17:13:41.925Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:15:13.713 | DELETE | `/api/listing?id=ef7f6a4d-a2a3-4ac8-ae41-ddaee157447c` | 200 | 146 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 19:15:14.522 | DELETE | `/api/listing?id=67241637-e7cc-4ec2-bd3d-0ce27d663926` | 200 | 121 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |
| 19:15:15.793 | DELETE | `/api/listing?id=c5ea80be-3bcb-490e-b6fb-a9e71e890a55` | 200 | 146 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-daily_view\",\"doc_count\":732},{\"key\":\"hostify-reservation_night\",\"doc_count\":381},{\"key\":\"hostify1-monthly_view\",\"doc_count\":13},{\"key\":\"hostify-listing_unit\",\"doc_count\":1},{\"key\":\"hostify1-rate_plan\",\"doc_count\":1},{\"key\":\"hostify1-website_stats\",\"doc_count\":1}]"}` |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:13:38 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/listingsMenu/listings
3. Спек `tests/e2e/218-listings-grid.spec.ts`, проверка „every column sorts and filters (Default view)“ — стъпките:
4. every column has a header and the actions column is the last one
5. sort the column "Listing" ascending (click its header)
6. sort the column "Listing" descending (click its header)
7. filter the column "Listing" by "Inactive" (its filter icon), then Clear all
8. sort the column "Listing ID" ascending (click its header)
9. sort the column "Listing ID" descending (click its header)
10. filter the column "Listing ID" by "100604" (its filter icon), then Clear all
11. sort the column "Title" ascending (click its header)
12. sort the column "Title" descending (click its header)
13. sort the column "PMS Services" ascending (click its header)
14. sort the column "PMS Services" descending (click its header)
15. filter the column "PMS Services" by "Inactive" (its filter icon), then Clear all
16. sort the column "Listed" ascending (click its header)
17. sort the column "Listed" descending (click its header)
18. sort the column "Multi-unit role" ascending (click its header)
19. sort the column "Multi-unit role" descending (click its header)
20. filter the column "Multi-unit role" by "Standalone" (its filter icon), then Clear all
21. sort the column "Property type" ascending (click its header)
22. sort the column "Property type" descending (click its header)
23. filter the column "Property type" by "Apartment" (its filter icon), then Clear all
24. sort the column "Listing type" ascending (click its header)
25. sort the column "Listing type" descending (click its header)
26. filter the column "Listing type" by "Entire" (its filter icon), then Clear all
27. sort the column "Address" ascending (click its header)
28. sort the column "Address" descending (click its header)
29. sort the column "Instant booking" ascending (click its header)
30. sort the column "Instant booking" descending (click its header)
31. filter the column "Instant booking" by "Everyone" (its filter icon), then Clear all
32. sort the column "Brand" ascending (click its header)
33. sort the column "Brand" descending (click its header)
34. sort the column "Owner" ascending (click its header)
35. sort the column "Owner" descending (click its header)
36. sort the column "Group" ascending (click its header)
37. sort the column "Group" descending (click its header)
38. sort the column "Licence number" ascending (click its header)
39. sort the column "Licence number" descending (click its header)
40. sort the column "Security deposit" ascending (click its header)
41. sort the column "Security deposit" descending (click its header)
42. sort the column "Capacity" ascending (click its header)
43. sort the column "Capacity" descending (click its header)
44. filter the column "Capacity" by "2" (its filter icon), then Clear all
45. sort the column "Bedrooms" ascending (click its header)
46. sort the column "Bedrooms" descending (click its header)
47. filter the column "Bedrooms" by "1" (its filter icon), then Clear all
48. sort the column "Date created" ascending (click its header)
49. sort the column "Date created" descending (click its header)
50. filter the column "Date created" by "2026" (its filter icon), then Clear all

**Скрийншоти**

![218-listings-grid-1-_screenshot.png](./218-listings-grid-1-_screenshot.png)


---

Какво проверява спекът: 218 — Listings › Listings: the list itself (the QA person, 2026-12-16: group „Listings and Calendar“ raised to full).
