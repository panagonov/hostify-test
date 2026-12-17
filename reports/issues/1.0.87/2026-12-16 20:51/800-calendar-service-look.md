# 800-calendar-service-look — Calendar Service — само гледане: 15-те страници през менюто при администратора и ролите, колоните и изгледите, броят в таблицата сверен с API; Create, iCal и Distribution permission никога

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/800-calendar-service-look.spec.ts`
- Казуси: 2 от 11 проверки

## Казус 1: administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the column "Name" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted descend: \"QA Listing Wizard · EUR 100\" before \"QA Listing Wizard 1215-2146 · EUR 100\" (rows 5, 6)"
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: the column "Booking reference" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Booking reference\" is not sorted ascend: \"-PNhQaIB05zkctHJWFST\" before \"-_MjQaIB05zkctHJBUyu\" (rows 2, 3)"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `800_administrator_every_column_of_the_Calendar_Service_pages_with_rows_sorts_in_orde__trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:40:19.391 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.394 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.397 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:40:19.399 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:40:19.405 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.417 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.420 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.424 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.427 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.430 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.725 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:40:19.728 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:40:19.731 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:19.854 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8OGnwNOK","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:40:19.382Z","durationMs":6657},{"kind":"signIn","occurredAt":"2026-12-16T21:40:19.383Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:40:24.918 | GET | `/api/dashboardDecorator/search?userId=614d3d67-77d4-4351-abf8-90443678862d&parent=dash-home-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:40:24.923 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"41XLNgYg","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:40:22.997Z","durationMs":3577},{"kind":"signIn","occurredAt":"2026-12-16T21:40:22.997Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:40:55.382 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bZFhufhe","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:40:49.007Z","route":"/app/ourFeatures/ourSettings/calendarService/ratePlans","index":"ratePlan","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-16T21:40:50.152Z","route":"/app/ourFeatures/ourSettings/calendarService/ratePlans","index":"ratePlan","query":{"page":1,"size":10}},{"kind":"gridSearch","…` | — |
| 23:41:33.669 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"O268BWoc","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:41:29.248Z","route":"/app/ourFeatures/ourSettings/calendarService/calStretches","index":"calStretch","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-16T21:41:30.514Z","route":"/app/ourFeatures/ourSettings/calendarService/calStretches","index":"calStretch","query":{"page":1,"size":10}},{"kind":"gri…` | — |
| 23:42:13.224 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"GnIPXYro","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:42:07.429Z","route":"/app/ourFeatures/ourSettings/calendarService/calReservations","index":"calReservation","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-16T21:42:08.802Z","route":"/app/ourFeatures/ourSettings/calendarService/calReservations","index":"calReservation","query":{"page":1,"size":10}…` | — |
| 23:42:56.177 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"rxqRp6U-","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:42:47.391Z","route":"/app/ourFeatures/ourSettings/calendarService/dailyViews","index":"dailyView","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-16T21:42:48.692Z","route":"/app/ourFeatures/ourSettings/calendarService/dailyViews","index":"dailyView","query":{"page":1,"size":10}},{"kind":"gridSearc…` | — |
| 23:43:21.395 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"e9y6o7Rx","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:43:19.784Z","route":"/app/ourFeatures/ourSettings/calendarService/monthlyViews","index":"monthlyView","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-16T21:43:20.677Z","route":"/app/ourFeatures/ourSettings/calendarService/monthlyViews","index":"monthlyView","query":{"page":1,"size":10}},{"kind":"s…` | — |

Освен тях: 19 файла на приложението (js / css / изображения), прекъснати в 23:40:19, 23:40:24 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/websiteStatsList
3. Спек `tests/e2e/800-calendar-service-look.spec.ts`, проверка „administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written“ — стъпките:
4. ratePlans: every column sorts
5. every column has a header and the actions column is the last one
6. sort the column "Name" ascending (click its header)
7. sort the column "Name" descending (click its header)
8. sort the column "Listing" ascending (click its header)
9. sort the column "Listing" descending (click its header)
10. sort the column "Default daily price" ascending (click its header)
11. sort the column "Default daily price" descending (click its header)
12. sort the column "Currency" ascending (click its header)
13. sort the column "Currency" descending (click its header)
14. sort the column "Pricing model" ascending (click its header)
15. sort the column "Pricing model" descending (click its header)
16. sort the column "Guests included" ascending (click its header)
17. sort the column "Guests included" descending (click its header)
18. sort the column "Max guests" ascending (click its header)
19. sort the column "Max guests" descending (click its header)
20. sort the column "Default min stay" ascending (click its header)
21. sort the column "Default min stay" descending (click its header)
22. sort the column "Default max stay" ascending (click its header)
23. sort the column "Default max stay" descending (click its header)
24. calStretches: every column sorts
25. every column has a header and the actions column is the last one
26. sort the column "Name" ascending (click its header)
27. sort the column "Name" descending (click its header)
28. sort the column "Kind" ascending (click its header)
29. sort the column "Kind" descending (click its header)
30. sort the column "Listing" ascending (click its header)
31. sort the column "Listing" descending (click its header)
32. sort the column "Unit" ascending (click its header)
33. sort the column "Unit" descending (click its header)
34. sort the column "From" ascending (click its header)
35. sort the column "From" descending (click its header)
36. sort the column "Till" ascending (click its header)
37. sort the column "Till" descending (click its header)
38. sort the column "Price" ascending (click its header)
39. sort the column "Price" descending (click its header)
40. sort the column "Amount" ascending (click its header)
41. sort the column "Amount" descending (click its header)
42. sort the column "Min nights" ascending (click its header)
43. sort the column "Min nights" descending (click its header)
44. sort the column "Max nights" ascending (click its header)
45. sort the column "Max nights" descending (click its header)
46. sort the column "Closed" ascending (click its header)
47. sort the column "Closed" descending (click its header)
48. sort the column "Available" ascending (click its header)
49. sort the column "Available" descending (click its header)
50. calReservations: every column sorts
51. every column has a header and the actions column is the last one
52. sort the column "Name" ascending (click its header)
53. sort the column "Name" descending (click its header)
54. sort the column "Booking reference" ascending (click its header)
55. sort the column "Booking reference" descending (click its header)
56. sort the column "Confirmation code" ascending (click its header)
57. sort the column "Confirmation code" descending (click its header)
58. sort the column "Listing" ascending (click its header)
59. sort the column "Listing" descending (click its header)
60. sort the column "Unit" ascending (click its header)
61. sort the column "Unit" descending (click its header)
62. sort the column "Arrival" ascending (click its header)
63. sort the column "Arrival" descending (click its header)
64. sort the column "Departure" ascending (click its header)
65. sort the column "Departure" descending (click its header)
66. sort the column "Nights" ascending (click its header)
67. sort the column "Nights" descending (click its header)
68. sort the column "Occupancy status code" ascending (click its header)
69. sort the column "Occupancy status code" descending (click its header)
70. sort the column "Occupies nights" ascending (click its header)
71. sort the column "Occupies nights" descending (click its header)
72. sort the column "Channel name" ascending (click its header)
73. sort the column "Channel name" descending (click its header)
74. dailyViews: every column sorts
75. every column has a header and the actions column is the last one
76. sort the column "Name" ascending (click its header)
77. sort the column "Name" descending (click its header)
78. sort the column "Listing" ascending (click its header)
79. sort the column "Listing" descending (click its header)
80. sort the column "Date" ascending (click its header)
81. sort the column "Date" descending (click its header)
82. sort the column "State" ascending (click its header)
83. sort the column "State" descending (click its header)
84. sort the column "Blocked reason" ascending (click its header)
85. sort the column "Blocked reason" descending (click its header)
86. sort the column "Operator mark" ascending (click its header)
87. sort the column "Operator mark" descending (click its header)
88. sort the column "Price" ascending (click its header)
89. sort the column "Price" descending (click its header)
90. sort the column "Currency" ascending (click its header)
91. sort the column "Currency" descending (click its header)
92. sort the column "Min stay" ascending (click its header)
93. sort the column "Min stay" descending (click its header)
94. sort the column "Max stay" ascending (click its header)
95. sort the column "Max stay" descending (click its header)
96. sort the column "Cta" ascending (click its header)
97. sort the column "Cta" descending (click its header)
98. sort the column "Ctd" ascending (click its header)
99. sort the column "Ctd" descending (click its header)
100. sort the column "Computed at" ascending (click its header)
101. sort the column "Computed at" descending (click its header)
102. monthlyViews: every column sorts
103. every column has a header and the actions column is the last one
104. sort the column "Name" ascending (click its header)
105. sort the column "Name" descending (click its header)
106. sort the column "Listing" ascending (click its header)
107. sort the column "Listing" descending (click its header)
108. sort the column "Month" ascending (click its header)
109. sort the column "Month" descending (click its header)
110. sort the column "Average nightly price" ascending (click its header)
111. sort the column "Average nightly price" descending (click its header)
112. sort the column "Monthly price" ascending (click its header)
113. sort the column "Monthly price" descending (click its header)
114. sort the column "Currency" ascending (click its header)
115. sort the column "Currency" descending (click its header)
116. sort the column "Qualifying nights" ascending (click its header)
117. sort the column "Qualifying nights" descending (click its header)
118. sort the column "Computed at" ascending (click its header)
119. sort the column "Computed at" descending (click its header)
120. websiteStatsList: every column sorts
121. every column has a header and the actions column is the last one
122. sort the column "Name" ascending (click its header)
123. sort the column "Name" descending (click its header)
124. sort the column "Listing" ascending (click its header)
125. sort the column "Listing" descending (click its header)
126. sort the column "Lowest price" ascending (click its header)
127. sort the column "Lowest price" descending (click its header)
128. sort the column "Lowest price date" ascending (click its header)
129. sort the column "Lowest price date" descending (click its header)
130. sort the column "Cheapest 31-night price" ascending (click its header)
131. sort the column "Cheapest 31-night price" descending (click its header)
132. sort the column "Cheapest window from" ascending (click its header)
133. sort the column "Cheapest window from" descending (click its header)
134. sort the column "Cheapest window to" ascending (click its header)
135. sort the column "Cheapest window to" descending (click its header)
136. sort the column "First available date" ascending (click its header)
137. sort the column "First available date" descending (click its header)
138. sort the column "Currency" ascending (click its header)
139. sort the column "Currency" descending (click its header)
140. sort the column "Computed at" ascending (click its header)
141. sort the column "Computed at" descending (click its header)

**Скрийншоти**

![800-calendar-service-look-1-screenshot.png](./800-calendar-service-look-1-screenshot.png)


## Казус 2: administrator: the Yes / No filters of the Calendar Service pages speak Yes / No and filter; nothing is written

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: dailyViews: the filter „cta“ speaks Yes / No (not a translation key)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 0

  Array [
    "No",
-   "Yes",
  ]
```

**Още 1 грешк(и) в същата проверка (меки)**

```
Error: dailyViews: the filter „ctd“ speaks Yes / No (not a translation key)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 0

  Array [
    "No",
-   "Yes",
  ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `800_administrator_the_Yes_No_filters_of_the_Calendar_Service_pages_speak_Yes_No_and___trace.zip` · 21 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 23:50:43.149 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.150 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.152 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:50:43.158 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:50:43.160 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.162 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.170 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.176 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.181 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.183 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.493 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:50:43.495 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:50:43.502 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:50:43.515 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"XI_I3to5","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:50:43.136Z","durationMs":6330},{"kind":"signIn","occurredAt":"2026-12-16T21:50:43.137Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:50:47.560 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | 200 | 98 | — | — |
| 23:50:47.690 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"JfiNgzEP","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:50:46.491Z","durationMs":3307},{"kind":"signIn","occurredAt":"2026-12-16T21:50:46.491Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:50:55.727 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"7bSAU6aR","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:50:51.528Z","durationMs":3975},{"kind":"signIn","occurredAt":"2026-12-16T21:50:51.528Z","route":"/app/ourFeatures/ourSett…` | — |
| 23:51:02.672 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"R6ghbMVm","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:50:58.655Z","durationMs":3026},{"kind":"signIn","occurredAt":"2026-12-16T21:50:58.655Z","route":"/app/ourFeatures/ourSett…` | — |
| 23:51:16.750 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"8Xsoo_c_","events":[{"kind":"sessionEnd","occurredAt":"2026-12-16T21:51:16.736Z","durationMs":10564}]}` | — |
| 23:51:26.510 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cSJ490i4","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:51:19.674Z","durationMs":3126},{"kind":"signIn","occurredAt":"2026-12-16T21:51:19.674Z","route":"/app/ourFeatures/ourSett…` | — |
| 23:51:32.987 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"hiIzNsq5","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:51:29.448Z","durationMs":3033},{"kind":"signIn","occurredAt":"2026-12-16T21:51:29.449Z","route":"/app/ourFeatures/ourSett…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:50:43 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/websiteStatsList
3. Спек `tests/e2e/800-calendar-service-look.spec.ts`, проверка „administrator: the Yes / No filters of the Calendar Service pages speak Yes / No and filter; nothing is written“ — стъпките:
4. ratePlans: the Yes / No filters
5. calStretches: the Yes / No filters
6. calReservations: the Yes / No filters
7. calReservations: the filter „occupies“ offers Yes and No, and Yes leaves only Yes
8. dailyViews: the Yes / No filters
9. dailyViews: the filter „cta“ offers Yes and No, and Yes leaves only Yes
10. dailyViews: the filter „ctd“ offers Yes and No, and Yes leaves only Yes
11. monthlyViews: the Yes / No filters
12. websiteStatsList: the Yes / No filters

**Скрийншоти**

![800-calendar-service-look-2-_screenshot.png](./800-calendar-service-look-2-_screenshot.png)


---

Какво проверява спекът: 800 — Other features › Settings › Calendar Service (group 11, approved by the QA person 2026-12-08): the fifteen pages, LOOK ONLY.
