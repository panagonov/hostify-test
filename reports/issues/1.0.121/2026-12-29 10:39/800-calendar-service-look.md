# 800-calendar-service-look — Calendar Service — само гледане: 15-те страници през менюто при администратора и ролите, колоните и изгледите, броят в таблицата сверен с API; Create, iCal и Distribution permission никога

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/800-calendar-service-look.spec.ts`
- Казуси: 1 от 11 проверки

## Казус 1: administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written

_Нов в този пуск._

**Какво се обърка**

```
Error: the column "Name" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted ascend: \"Cap Cana Oceanfront Villa · USD 650\" before \"Casa Azul Lisboa · EUR 110\" (rows 6, 7)"
```

**Още 6 грешк(и) в същата проверка (меки)**

```
Error: the column "Name" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted descend: \"Villa Rosa · EUR 250\" before \"Venice Canals Modern House · USD 340\" (rows 2, 3)"
```
```
Error: the column "Currency" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Currency\" is not sorted ascend: \"R$\" before \"CHF\" (rows 1, 2)"
```
```
Error: the column "Currency" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Currency\" is not sorted descend: \"$\" before \"MX$\" (rows 7, 8)"
```
```
Error: the column "Name" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Name\" is not sorted ascend: \"Availability · Casa do Mar Cascais · 2026-11-26–2026-11-29\" before \"Min stay · Alfama Studio · 2025-11-09–2025-11-12\" (rows 1, 2)"
```
```
Error: the column "Currency" sorted ascend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Currency\" is not sorted ascend: \"R$\" before \"CHF\" (rows 1, 2)"
```
```
Error: the column "Currency" sorted descend

expect(received).toBe(expected) // Object.is equality

Expected: "in order"
Received: "column \"Currency\" is not sorted descend: \"$\" before \"MX$\" (rows 7, 8)"
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `800_administrator_every_column_of_the_Calendar_Service_pages_with_rows_sorts_in_orde__trace.zip` · 30 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 15:23:11.249 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.251 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.255 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 15:23:11.258 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:23:11.262 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.265 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.269 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.273 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.280 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550585007,"pageloadId":"4e5fe09c-f582-4394-9bef-a6260bb4dc50","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":4032,"path":"/app/","element":"#_r_1_","size":4452,"rld":0,"rlt":0,"erd":3894,"fp":null},"cls":{"value":0.0002…` | — |
| 15:23:11.540 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.544 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.551 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.556 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550585007,"pageloadId":"4e5fe09c-f582-4394-9bef-a6260bb4dc50","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","st":1}` | — |
| 15:23:11.560 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550591304,"pageloadId":"223a34ef-a3bf-4276-b94a-b70f31ca8f31","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 15:23:11.565 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:23:11.568 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 15:23:11.571 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:23:11.695 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"MPIHf0Iu","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:23:11.296Z","durationMs":6289},{"kind":"signIn","occurredAt":"2026-12-29T13:23:11.296Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:23:24.562 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vimYf9N0","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T13:23:14.557Z","durationMs":3297},{"kind":"signIn","occurredAt":"2026-12-29T13:23:14.557Z","route":"/app/"},{"kind":"pageOp…` | — |
| 15:23:24.622 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550594561,"pageloadId":"885f65fc-1e5d-41c3-b4fb-5f76e5f657ca","n":2,"eventType":3,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","lcp":{"value":10288,"path":"/app/dashboards/","ele…` | — |
| 15:24:11.308 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"sj-x-XEv","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T13:24:08.893Z","route":"/app/ourFeatures/ourSettings/calendarService/ratePlans","index":"ratePlan","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-29T13:24:10.456Z","route":"/app/ourFeatures/ourSettings/calendarService/ratePlans","index":"ratePlan","query":{"page":1,"size":10}},{"kind":"sessionEnd","…` | — |
| 15:24:11.308 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:25:06.171 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-3221NGj","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T13:25:05.510Z","route":"/app/ourFeatures/ourSettings/calendarService/calStretches","index":"calStretch","query":{"page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-29T13:25:06.158Z","durationMs":51316}]}` | — |
| 15:25:06.174 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550651139,"pageloadId":"43168fde-ccb6-420a-b8f7-91dea81253fb","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/calStretches","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":8192,"path":"/app/ourFeatures/ourSettings/calendarService/…` | — |
| 15:26:06.491 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"GBM7nNXK","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T13:25:59.759Z","route":"/app/ourFeatures/ourSettings/calendarService/calReservations","index":"calReservation","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-29T13:26:01.446Z","route":"/app/ourFeatures/ourSettings/calendarService/calReservations","index":"calReservation","query":{"page":1,"size":10}…` | — |
| 15:26:06.498 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550706052,"pageloadId":"185fdac4-0f1a-4918-a90d-0ecde5c59ef0","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/calReservations","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":3492,"path":"/app/ourFeatures/ourSettings/calendarServi…` | — |
| 15:27:09.416 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 15:27:09.417 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ElSUSk1d","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T13:27:02.661Z","route":"/app/ourFeatures/ourSettings/calendarService/dailyViews","index":"dailyView","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-29T13:27:04.291Z","route":"/app/ourFeatures/ourSettings/calendarService/dailyViews","index":"dailyView","query":{"page":1,"size":10}},{"kind":"gridSearc…` | — |
| 15:28:00.966 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"arK1tsdA","events":[{"kind":"gridSearch","occurredAt":"2026-12-29T13:27:56.209Z","route":"/app/ourFeatures/ourSettings/calendarService/monthlyViews","index":"monthlyView","query":{"page":1,"size":10}},{"kind":"gridSearch","occurredAt":"2026-12-29T13:27:58.693Z","route":"/app/ourFeatures/ourSettings/calendarService/monthlyViews","index":"monthlyView","query":{"page":1,"size":10}},{"kind":"s…` | — |
| 15:28:00.976 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798550829302,"pageloadId":"1b602c3d-f2e0-41d1-840e-af43cec92f71","eventType":3,"nt":"navigate","location":"https://next.hostify.com/app/ourFeatures/ourSettings/calendarService/monthlyViews","versions":{"js":"2026.10.1","fl":"2024.11.0"},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"siteToken":"‹скрито›","lcp":{"value":9992,"path":"/app/ourFeatures/ourSettings/calendarService/…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 15:23:11 — презареждане на страницата.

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


---

Какво проверява спекът: 800 — Other features › Settings › Calendar Service (group 11, approved by the QA person 2026-12-08): the fifteen pages, LOOK ONLY.
