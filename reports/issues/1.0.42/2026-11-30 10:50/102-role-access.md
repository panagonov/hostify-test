# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите

- Пуск: 2026-11-30_10-50-17 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 4 от 6 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "documentErrorReports",
+   "documentExpectations",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 58 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 10:50:28.927 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.927 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.927 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.928 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.928 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:50:28.928 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.928 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:50:28.928 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.928 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:50:28.929 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:50:28.929 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.929 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:50:28.929 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.929 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:50:28.929 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.930 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.931 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.932 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.932 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:28.932 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:29.078 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:29.078 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:29.078 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:50:29.110 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"75pAsG0D","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:50:28.918Z","durationMs":6885},{"kind":"signIn","occurredAt":"2026-11-30T08:50:28.919Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:50:29.110 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"75pAsG0D","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:50:28.918Z","durationMs":6885},{"kind":"signIn","occurredAt":"2026-11-30T08:50:28.919Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:50:29.110 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"75pAsG0D","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:50:28.918Z","durationMs":6885},{"kind":"signIn","occurredAt":"2026-11-30T08:50:28.919Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:50:38.359 | POST | `/api/security/accounts` | 404 | 186 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 10:50:38.359 | POST | `/api/security/accounts` | 404 | 186 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 10:50:58.171 | POST | `/api/security/accounts` | 404 | 100 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 10:50:58.171 | POST | `/api/security/accounts` | 404 | 100 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |

… и още 18 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 10:50:29 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 10:50:38.544 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 10:50:58.263 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 10:51:02.383 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 10:51:04.098 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 10:51:06.166 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://hostify.bioseek.eu/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. inbox › inboxAiRuns (/app/inbox/inboxAiRuns)
8. inbox › messageTemplates (/app/inbox/messageTemplates)
9. inbox › inboxTags (/app/inbox/inboxTags)
10. multiCalendar (/app/multiCalendar)
11. operations › tasks (/app/operations/tasks)
12. operations › housekeepingBoard (/app/operations/housekeepingBoard)
13. operations › taskDashboard (/app/operations/taskDashboard)
14. operations › taskIssues (/app/operations/taskIssues)
15. operations › myTasks (/app/operations/myTasks)
16. operations › taskTemplates (/app/operations/taskTemplates)
17. operations › defaultAssignments (/app/operations/defaultAssignments)
18. operations › taskTeams (/app/operations/taskTeams)
19. operations › taskNotificationSettings (/app/operations/taskNotificationSettings)
20. operations › calendar (/app/operations/calendar)
21. operations › taskExpenses (/app/operations/taskExpenses)
22. reservationsMenu › reservations (/app/reservationsMenu/reservations)
23. every column has a header and the actions column is the last one
24. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
25. every column has a header and the actions column is the last one
26. reservationsMenu › reservationImports (/app/reservationsMenu/reservationImports)
27. listingsMenu › listings (/app/listingsMenu/listings)
28. every column has a header and the actions column is the last one
29. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
30. listingsMenu › listingBuildings (/app/listingsMenu/listingBuildings)
31. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
32. listingsMenu › listingPolicies (/app/listingsMenu/listingPolicies)
33. guests (/app/guests)
34. reporting › reportingOverview (/app/reporting/reportingOverview)
35. reporting › pivotGrid (/app/reporting/pivotGrid)
36. reporting › inboxReports (/app/reporting/inboxReports)
37. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
38. every column has a header and the actions column is the last one
39. reporting › channelHealth (/app/reporting/channelHealth)
40. every column has a header and the actions column is the last one
41. reporting › reportingReviews (/app/reporting/reportingReviews)
42. every column has a header and the actions column is the last one
43. reporting › guestCheckins (/app/reporting/guestCheckins)
44. reporting › checkinGuests (/app/reporting/checkinGuests)
45. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
46. every column has a header and the actions column is the last one
47. pricing › pricingFees (/app/pricing/pricingFees)
48. every column has a header and the actions column is the last one
49. pricing › pricingTaxes (/app/pricing/pricingTaxes)
50. every column has a header and the actions column is the last one
51. pricing › pricingExtras (/app/pricing/pricingExtras)
52. every column has a header and the actions column is the last one
53. pricing › pricingCosts (/app/pricing/pricingCosts)
54. every column has a header and the actions column is the last one
55. pricing › taxRules (/app/pricing/taxRules)
56. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
57. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
58. ownersMenu › owners (/app/ownersMenu/owners)
59. every column has a header and the actions column is the last one
60. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
61. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
62. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
63. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
64. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
65. finance › invoices (/app/finance/invoices)
66. every column has a header and the actions column is the last one
67. finance › expenses (/app/finance/expenses)
68. finance › costCategories (/app/finance/costCategories)
69. finance › paymentTransactions (/app/finance/paymentTransactions)
70. automations › automationsHub (/app/automations/automationsHub)
71. automations › autoMessageRules (/app/automations/autoMessageRules)
72. automations › autoPaymentRules (/app/automations/autoPaymentRules)
73. automations › autoPricingRules (/app/automations/autoPricingRules)
74. automations › autoTaskRules (/app/automations/autoTaskRules)
75. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
76. automations › massMessages (/app/automations/massMessages)
77. automations › automationRuns (/app/automations/automationRuns)
78. channelManager › channelsHub (/app/channelManager/channelsHub)
79. channelManager › channelAccounts (/app/channelManager/channelAccounts)
80. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
81. channelManager › channelListings (/app/channelManager/channelListings)
82. channelManager › channelProperties (/app/channelManager/channelProperties)
83. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
84. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
85. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
86. channelManager › channelCommands (/app/channelManager/channelCommands)
87. apps › appCenter (/app/apps/appCenter)
88. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
89. apps › bookingApiClients (/app/apps/bookingApiClients)
90. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
91. apps › complianceConnections (/app/apps/complianceConnections)
92. apps › complianceSubmissions (/app/apps/complianceSubmissions)
93. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
94. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
95. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
96. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
97. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
98. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
99. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
100. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
101. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
102. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
103. every column has a header and the actions column is the last one
104. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
105. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
106. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
107. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
108. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
109. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
110. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
111. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
112. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
113. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
114. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
115. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
116. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
117. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
118. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
119. every column has a header and the actions column is the last one
120. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
121. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
122. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
123. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
124. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
125. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
126. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
127. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
128. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
129. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
130. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
131. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
132. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
133. settings › reportingSettingsList (/app/settings/reportingSettingsList)
134. settings › companies (/app/settings/companies)
135. settings › contacts (/app/settings/contacts)
136. every column has a header and the actions column is the last one
137. settings › reservationSources (/app/settings/reservationSources)
138. settings › settingsFormulas (/app/settings/settingsFormulas)
139. settings › savedReplies (/app/settings/savedReplies)
140. settings › messagingSettings (/app/settings/messagingSettings)
141. settings › transactionTags (/app/settings/transactionTags)
142. settings › listingTags (/app/settings/listingTags)
143. settings › customFields (/app/settings/customFields)
144. settings › settingsFees (/app/settings/settingsFees)
145. settings › settingsExtras (/app/settings/settingsExtras)
146. every column has a header and the actions column is the last one
147. settings › settingsTaxes (/app/settings/settingsTaxes)
148. settings › vatRates (/app/settings/vatRates)
149. settings › settingsCosts (/app/settings/settingsCosts)
150. every column has a header and the actions column is the last one
151. settings › feeItemSettings (/app/settings/feeItemSettings)
152. settings › vatRateSettings (/app/settings/vatRateSettings)
153. settings › bookingSites (/app/settings/bookingSites)
154. settings › listingGroups (/app/settings/listingGroups)
155. settings › syncActivities (/app/settings/syncActivities)
156. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


## Казус 2: revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: revenueManager: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "documentErrorReports",
+   "documentExpectations",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_revenueManager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the___trace.zip` · 61 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 10:59:44.203 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.203 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.203 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.203 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.203 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.203 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:59:44.204 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:59:44.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:59:44.204 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:59:44.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:59:44.204 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.205 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.206 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.206 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.206 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.207 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.406 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.406 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.406 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:59:44.441 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bbkDeAZR","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:59:44.199Z","durationMs":6302},{"kind":"signIn","occurredAt":"2026-11-30T08:59:44.199Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:59:44.441 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bbkDeAZR","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:59:44.199Z","durationMs":6302},{"kind":"signIn","occurredAt":"2026-11-30T08:59:44.199Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:59:44.441 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"bbkDeAZR","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T08:59:44.199Z","durationMs":6302},{"kind":"signIn","occurredAt":"2026-11-30T08:59:44.199Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 10:59:46.419 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (няма отговор) | -1 | — | — |
| 10:59:46.419 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (няма отговор) | -1 | — | — |
| 10:59:46.419 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (няма отговор) | -1 | — | — |
| 10:59:46.419 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (няма отговор) | -1 | — | — |

… и още 21 заявки (показани са първите 40).

Освен тях: 84 файла на приложението (js / css / изображения), прекъснати в 10:59:44, 10:59:46 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 10:59:49.187 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:00:04.883 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://hostify.bioseek.eu/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. multiCalendar (/app/multiCalendar)
8. operations › tasks (/app/operations/tasks)
9. operations › housekeepingBoard (/app/operations/housekeepingBoard)
10. operations › taskIssues (/app/operations/taskIssues)
11. operations › calendar (/app/operations/calendar)
12. operations › taskExpenses (/app/operations/taskExpenses)
13. reservationsMenu › reservations (/app/reservationsMenu/reservations)
14. every column has a header and the actions column is the last one
15. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
16. listingsMenu › listings (/app/listingsMenu/listings)
17. every column has a header and the actions column is the last one
18. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
19. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
20. guests (/app/guests)
21. reporting › reportingOverview (/app/reporting/reportingOverview)
22. reporting › pivotGrid (/app/reporting/pivotGrid)
23. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
24. every column has a header and the actions column is the last one
25. reporting › channelHealth (/app/reporting/channelHealth)
26. every column has a header and the actions column is the last one
27. reporting › reportingReviews (/app/reporting/reportingReviews)
28. every column has a header and the actions column is the last one
29. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
30. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
31. ownersMenu › owners (/app/ownersMenu/owners)
32. every column has a header and the actions column is the last one
33. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
34. finance › invoices (/app/finance/invoices)
35. finance › expenses (/app/finance/expenses)
36. automations › automationsHub (/app/automations/automationsHub)
37. automations › autoMessageRules (/app/automations/autoMessageRules)
38. automations › autoPaymentRules (/app/automations/autoPaymentRules)
39. automations › autoPricingRules (/app/automations/autoPricingRules)
40. automations › autoTaskRules (/app/automations/autoTaskRules)
41. automations › massMessages (/app/automations/massMessages)
42. automations › automationRuns (/app/automations/automationRuns)
43. channelManager › channelsHub (/app/channelManager/channelsHub)
44. channelManager › channelAccounts (/app/channelManager/channelAccounts)
45. channelManager › channelListings (/app/channelManager/channelListings)
46. channelManager › channelProperties (/app/channelManager/channelProperties)
47. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
48. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
49. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
50. channelManager › channelCommands (/app/channelManager/channelCommands)
51. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
52. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
53. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
54. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
55. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
56. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
57. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
58. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
59. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
60. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
61. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
62. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
63. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
64. every column has a header and the actions column is the last one
65. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
66. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
67. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
68. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
69. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
70. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
71. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
72. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
73. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
74. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
75. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
76. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
77. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
78. settings › reportingSettingsList (/app/settings/reportingSettingsList)
79. settings › contacts (/app/settings/contacts)
80. every column has a header and the actions column is the last one
81. settings › reservationSources (/app/settings/reservationSources)
82. settings › savedReplies (/app/settings/savedReplies)
83. settings › transactionTags (/app/settings/transactionTags)
84. settings › customFields (/app/settings/customFields)
85. settings › syncActivities (/app/settings/syncActivities)
86. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-_screenshot.png](./102-role-access-2-_screenshot.png)


## Казус 3: bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: bookingAgent: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "documentErrorReports",
+   "documentExpectations",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_bookingAgent_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_ad__trace.zip` · 55 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 11:04:52.828 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.828 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.828 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.828 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.828 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.828 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.829 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:04:52.829 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:04:52.829 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:04:52.830 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.830 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:04:52.830 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.830 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:04:52.830 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.830 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.831 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.832 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.832 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.832 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:52.833 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:53.105 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:53.105 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:53.105 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:04:53.112 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Fy0fG6b5","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:04:52.824Z","durationMs":5812},{"kind":"signIn","occurredAt":"2026-11-30T09:04:52.825Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:04:53.112 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Fy0fG6b5","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:04:52.824Z","durationMs":5812},{"kind":"signIn","occurredAt":"2026-11-30T09:04:52.825Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:04:53.112 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Fy0fG6b5","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:04:52.824Z","durationMs":5812},{"kind":"signIn","occurredAt":"2026-11-30T09:04:52.825Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:04:59.358 | POST | `/api/security/accounts` | 404 | 71 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 11:04:59.358 | POST | `/api/security/accounts` | 404 | 71 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 11:05:12.568 | POST | `/api/security/accounts` | 404 | 76 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |
| 11:05:12.568 | POST | `/api/security/accounts` | 404 | 76 | `{}` | `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/security/accounts</pre>
</body>
</html>
` |

… и още 15 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 11:04:53 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 11:04:59.448 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:05:12.644 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:05:16.530 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://hostify.bioseek.eu/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. inbox › inboxAiRuns (/app/inbox/inboxAiRuns)
8. multiCalendar (/app/multiCalendar)
9. operations › tasks (/app/operations/tasks)
10. operations › housekeepingBoard (/app/operations/housekeepingBoard)
11. operations › taskIssues (/app/operations/taskIssues)
12. operations › calendar (/app/operations/calendar)
13. operations › taskExpenses (/app/operations/taskExpenses)
14. reservationsMenu › reservations (/app/reservationsMenu/reservations)
15. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
16. listingsMenu › listings (/app/listingsMenu/listings)
17. every column has a header and the actions column is the last one
18. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
19. guests (/app/guests)
20. finance › paymentTransactions (/app/finance/paymentTransactions)
21. automations › automationsHub (/app/automations/automationsHub)
22. automations › autoMessageRules (/app/automations/autoMessageRules)
23. automations › autoPaymentRules (/app/automations/autoPaymentRules)
24. automations › autoTaskRules (/app/automations/autoTaskRules)
25. automations › massMessages (/app/automations/massMessages)
26. automations › automationRuns (/app/automations/automationRuns)
27. channelManager › channelsHub (/app/channelManager/channelsHub)
28. channelManager › channelAccounts (/app/channelManager/channelAccounts)
29. channelManager › channelListings (/app/channelManager/channelListings)
30. channelManager › channelProperties (/app/channelManager/channelProperties)
31. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
32. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
33. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
34. channelManager › channelCommands (/app/channelManager/channelCommands)
35. apps › appCenter (/app/apps/appCenter)
36. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
37. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
38. apps › complianceSubmissions (/app/apps/complianceSubmissions)
39. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
40. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
41. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
42. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
43. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
44. every column has a header and the actions column is the last one
45. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
46. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
47. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
48. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
49. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
50. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
51. settings › contacts (/app/settings/contacts)
52. every column has a header and the actions column is the last one
53. settings › reservationSources (/app/settings/reservationSources)
54. settings › savedReplies (/app/settings/savedReplies)
55. settings › transactionTags (/app/settings/transactionTags)
56. settings › customFields (/app/settings/customFields)
57. settings › syncActivities (/app/settings/syncActivities)
58. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-3-screenshot.png](./102-role-access-3-screenshot.png)


## Казус 4: accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: accountant: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "documentErrorReports",
+   "documentExpectations",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 40 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 11:08:17.291 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.291 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.291 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.292 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.293 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.294 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.486 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.486 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.486 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:08:17.536 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VsvYC_Xb","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:08:17.287Z","durationMs":6314},{"kind":"signIn","occurredAt":"2026-11-30T09:08:17.287Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:08:17.536 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VsvYC_Xb","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:08:17.287Z","durationMs":6314},{"kind":"signIn","occurredAt":"2026-11-30T09:08:17.287Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:08:17.536 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"VsvYC_Xb","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:08:17.287Z","durationMs":6314},{"kind":"signIn","occurredAt":"2026-11-30T09:08:17.287Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:12:44.245 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gsoIg3_P","events":[{"kind":"pageOpen","occurredAt":"2026-11-30T09:12:39.731Z","route":"/app/settings/contacts","durationMs":2231},{"kind":"menuClick","occurredAt":"2026-11-30T09:12:40.796Z","route":"/app/settings/contacts","target":"Fee settings"},{"kind":"pageOpen","occurredAt":"2026-11-30T09:12:40.836Z","route":"/app/settings/feeItemSettings","durationMs":1105},{"kind":"pageOpen","occur…` | — |
| 11:12:44.245 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gsoIg3_P","events":[{"kind":"pageOpen","occurredAt":"2026-11-30T09:12:39.731Z","route":"/app/settings/contacts","durationMs":2231},{"kind":"menuClick","occurredAt":"2026-11-30T09:12:40.796Z","route":"/app/settings/contacts","target":"Fee settings"},{"kind":"pageOpen","occurredAt":"2026-11-30T09:12:40.836Z","route":"/app/settings/feeItemSettings","durationMs":1105},{"kind":"pageOpen","occur…` | — |
| 11:12:50.989 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Lm-5uEYE","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:12:49.385Z","durationMs":5237},{"kind":"signIn","occurredAt":"2026-11-30T09:12:49.385Z","route":"/app/platformAdmin/users…` | — |
| 11:12:50.989 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Lm-5uEYE","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:12:49.385Z","durationMs":5237},{"kind":"signIn","occurredAt":"2026-11-30T09:12:49.385Z","route":"/app/platformAdmin/users…` | — |
| 11:12:57.165 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cVxywJoN","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:12:55.652Z","durationMs":4753},{"kind":"signIn","occurredAt":"2026-11-30T09:12:55.652Z","route":"/app/platformAdmin/secur…` | — |
| 11:12:57.165 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"cVxywJoN","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:12:55.652Z","durationMs":4753},{"kind":"signIn","occurredAt":"2026-11-30T09:12:55.652Z","route":"/app/platformAdmin/secur…` | — |
| 11:13:01.552 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"riio6zMq","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:13:00.360Z","durationMs":3302},{"kind":"signIn","occurredAt":"2026-11-30T09:13:00.360Z","route":"/app/apps/apiKeys"},{"ki…` | — |
| 11:13:01.552 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"riio6zMq","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:13:00.360Z","durationMs":3302},{"kind":"signIn","occurredAt":"2026-11-30T09:13:00.360Z","route":"/app/apps/apiKeys"},{"ki…` | — |
| 11:13:06.252 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"WfbxBFoT","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:13:04.951Z","durationMs":3494},{"kind":"signIn","occurredAt":"2026-11-30T09:13:04.951Z","route":"/app/usage/userSessions"…` | — |
| 11:13:06.252 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"WfbxBFoT","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:13:04.951Z","durationMs":3494},{"kind":"signIn","occurredAt":"2026-11-30T09:13:04.951Z","route":"/app/usage/userSessions"…` | — |

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 11:08:17 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://hostify.bioseek.eu/app/settings/vatRateSettings
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. multiCalendar (/app/multiCalendar)
6. operations › tasks (/app/operations/tasks)
7. operations › housekeepingBoard (/app/operations/housekeepingBoard)
8. operations › calendar (/app/operations/calendar)
9. operations › taskExpenses (/app/operations/taskExpenses)
10. reservationsMenu › reservations (/app/reservationsMenu/reservations)
11. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
12. listingsMenu › listings (/app/listingsMenu/listings)
13. every column has a header and the actions column is the last one
14. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
15. guests (/app/guests)
16. reporting › reportingOverview (/app/reporting/reportingOverview)
17. reporting › pivotGrid (/app/reporting/pivotGrid)
18. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
19. every column has a header and the actions column is the last one
20. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
21. pricing › pricingFees (/app/pricing/pricingFees)
22. every column has a header and the actions column is the last one
23. pricing › pricingTaxes (/app/pricing/pricingTaxes)
24. every column has a header and the actions column is the last one
25. pricing › pricingExtras (/app/pricing/pricingExtras)
26. every column has a header and the actions column is the last one
27. pricing › pricingCosts (/app/pricing/pricingCosts)
28. every column has a header and the actions column is the last one
29. pricing › taxRules (/app/pricing/taxRules)
30. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
31. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
32. ownersMenu › owners (/app/ownersMenu/owners)
33. every column has a header and the actions column is the last one
34. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
35. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
36. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
37. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
38. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
39. finance › invoices (/app/finance/invoices)
40. finance › expenses (/app/finance/expenses)
41. finance › costCategories (/app/finance/costCategories)
42. finance › paymentTransactions (/app/finance/paymentTransactions)
43. automations › automationsHub (/app/automations/automationsHub)
44. automations › autoPaymentRules (/app/automations/autoPaymentRules)
45. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
46. automations › automationRuns (/app/automations/automationRuns)
47. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
48. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
49. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
50. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
51. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
52. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
53. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
54. every column has a header and the actions column is the last one
55. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
56. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
57. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
58. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
59. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
60. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
61. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
62. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
63. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
64. settings › reportingSettingsList (/app/settings/reportingSettingsList)
65. settings › companies (/app/settings/companies)
66. settings › contacts (/app/settings/contacts)
67. every column has a header and the actions column is the last one
68. settings › reservationSources (/app/settings/reservationSources)
69. settings › transactionTags (/app/settings/transactionTags)
70. settings › customFields (/app/settings/customFields)
71. settings › settingsFees (/app/settings/settingsFees)
72. settings › settingsExtras (/app/settings/settingsExtras)
73. every column has a header and the actions column is the last one
74. settings › settingsTaxes (/app/settings/settingsTaxes)
75. settings › vatRates (/app/settings/vatRates)
76. settings › settingsCosts (/app/settings/settingsCosts)
77. every column has a header and the actions column is the last one
78. settings › feeItemSettings (/app/settings/feeItemSettings)
79. settings › vatRateSettings (/app/settings/vatRateSettings)
80. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-4-screenshot.png](./102-role-access-4-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
