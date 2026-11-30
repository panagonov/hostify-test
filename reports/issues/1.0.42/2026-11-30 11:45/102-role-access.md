# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите

- Пуск: 2026-11-30_11-45-18 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 4 от 6 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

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
| 11:45:30.047 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.047 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.047 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.048 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.048 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:45:30.048 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.048 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:45:30.048 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.048 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:45:30.049 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:45:30.049 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:45:30.049 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.050 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.051 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.051 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.051 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.052 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.052 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.052 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.053 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.266 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.266 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.266 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:45:30.324 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"jyNc1kE2","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:45:30.041Z","durationMs":7348},{"kind":"signIn","occurredAt":"2026-11-30T09:45:30.042Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:45:30.324 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"jyNc1kE2","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:45:30.041Z","durationMs":7348},{"kind":"signIn","occurredAt":"2026-11-30T09:45:30.042Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:45:30.324 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"jyNc1kE2","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:45:30.041Z","durationMs":7348},{"kind":"signIn","occurredAt":"2026-11-30T09:45:30.042Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:45:37.561 | POST | `/api/security/accounts` | 404 | 95 | `{}` | `<!DOCTYPE html>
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
| 11:45:37.561 | POST | `/api/security/accounts` | 404 | 95 | `{}` | `<!DOCTYPE html>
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
| 11:46:03.773 | POST | `/api/security/accounts` | 404 | 91 | `{}` | `<!DOCTYPE html>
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
| 11:46:03.773 | POST | `/api/security/accounts` | 404 | 91 | `{}` | `<!DOCTYPE html>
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

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 11:45:30 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 11:45:37.647 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:46:03.895 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:46:08.494 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:46:11.275 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:46:13.756 — Failed to load resource: the server responded with a status of 404 (Not Found)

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
12. every column has a header and the actions column is the last one
13. operations › housekeepingBoard (/app/operations/housekeepingBoard)
14. operations › taskDashboard (/app/operations/taskDashboard)
15. operations › taskIssues (/app/operations/taskIssues)
16. operations › myTasks (/app/operations/myTasks)
17. operations › taskTemplates (/app/operations/taskTemplates)
18. operations › defaultAssignments (/app/operations/defaultAssignments)
19. operations › taskTeams (/app/operations/taskTeams)
20. operations › taskNotificationSettings (/app/operations/taskNotificationSettings)
21. operations › calendar (/app/operations/calendar)
22. operations › taskExpenses (/app/operations/taskExpenses)
23. reservationsMenu › reservations (/app/reservationsMenu/reservations)
24. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
25. reservationsMenu › reservationImports (/app/reservationsMenu/reservationImports)
26. listingsMenu › listings (/app/listingsMenu/listings)
27. every column has a header and the actions column is the last one
28. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
29. listingsMenu › listingBuildings (/app/listingsMenu/listingBuildings)
30. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
31. listingsMenu › listingPolicies (/app/listingsMenu/listingPolicies)
32. guests (/app/guests)
33. reporting › reportingOverview (/app/reporting/reportingOverview)
34. reporting › pivotGrid (/app/reporting/pivotGrid)
35. reporting › inboxReports (/app/reporting/inboxReports)
36. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
37. every column has a header and the actions column is the last one
38. reporting › channelHealth (/app/reporting/channelHealth)
39. reporting › reportingReviews (/app/reporting/reportingReviews)
40. every column has a header and the actions column is the last one
41. reporting › guestCheckins (/app/reporting/guestCheckins)
42. reporting › checkinGuests (/app/reporting/checkinGuests)
43. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
44. pricing › pricingFees (/app/pricing/pricingFees)
45. every column has a header and the actions column is the last one
46. pricing › pricingTaxes (/app/pricing/pricingTaxes)
47. pricing › pricingExtras (/app/pricing/pricingExtras)
48. every column has a header and the actions column is the last one
49. pricing › pricingCosts (/app/pricing/pricingCosts)
50. every column has a header and the actions column is the last one
51. pricing › taxRules (/app/pricing/taxRules)
52. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
53. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
54. ownersMenu › owners (/app/ownersMenu/owners)
55. every column has a header and the actions column is the last one
56. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
57. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
58. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
59. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
60. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
61. finance › invoices (/app/finance/invoices)
62. every column has a header and the actions column is the last one
63. finance › expenses (/app/finance/expenses)
64. finance › costCategories (/app/finance/costCategories)
65. finance › paymentTransactions (/app/finance/paymentTransactions)
66. automations › automationsHub (/app/automations/automationsHub)
67. automations › autoMessageRules (/app/automations/autoMessageRules)
68. automations › autoPaymentRules (/app/automations/autoPaymentRules)
69. automations › autoPricingRules (/app/automations/autoPricingRules)
70. automations › autoTaskRules (/app/automations/autoTaskRules)
71. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
72. automations › massMessages (/app/automations/massMessages)
73. automations › automationRuns (/app/automations/automationRuns)
74. channelManager › channelsHub (/app/channelManager/channelsHub)
75. channelManager › channelAccounts (/app/channelManager/channelAccounts)
76. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
77. channelManager › channelListings (/app/channelManager/channelListings)
78. channelManager › channelProperties (/app/channelManager/channelProperties)
79. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
80. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
81. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
82. channelManager › channelCommands (/app/channelManager/channelCommands)
83. apps › appCenter (/app/apps/appCenter)
84. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
85. apps › bookingApiClients (/app/apps/bookingApiClients)
86. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
87. apps › complianceConnections (/app/apps/complianceConnections)
88. apps › complianceSubmissions (/app/apps/complianceSubmissions)
89. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
90. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
91. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
92. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
93. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
94. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
95. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
96. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
97. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
98. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
99. every column has a header and the actions column is the last one
100. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
101. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
102. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
103. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
104. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
105. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
106. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
107. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
108. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
109. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
110. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
111. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
112. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
113. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
114. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
115. every column has a header and the actions column is the last one
116. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
117. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
118. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
119. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
120. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
121. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
122. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
123. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
124. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
125. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
126. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
127. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
128. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
129. settings › reportingSettingsList (/app/settings/reportingSettingsList)
130. settings › companies (/app/settings/companies)
131. settings › contacts (/app/settings/contacts)
132. every column has a header and the actions column is the last one
133. settings › reservationSources (/app/settings/reservationSources)
134. settings › settingsFormulas (/app/settings/settingsFormulas)
135. settings › savedReplies (/app/settings/savedReplies)
136. settings › messagingSettings (/app/settings/messagingSettings)
137. settings › transactionTags (/app/settings/transactionTags)
138. settings › listingTags (/app/settings/listingTags)
139. settings › customFields (/app/settings/customFields)
140. settings › settingsFees (/app/settings/settingsFees)
141. settings › settingsExtras (/app/settings/settingsExtras)
142. every column has a header and the actions column is the last one
143. settings › settingsTaxes (/app/settings/settingsTaxes)
144. every column has a header and the actions column is the last one
145. settings › vatRates (/app/settings/vatRates)
146. settings › settingsCosts (/app/settings/settingsCosts)
147. every column has a header and the actions column is the last one
148. settings › feeItemSettings (/app/settings/feeItemSettings)
149. settings › vatRateSettings (/app/settings/vatRateSettings)
150. settings › bookingSites (/app/settings/bookingSites)
151. settings › listingGroups (/app/settings/listingGroups)
152. settings › syncActivities (/app/settings/syncActivities)
153. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


## Казус 2: revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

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

Trace: `102_revenueManager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the___trace.zip` · 52 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 11:55:52.765 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.765 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.765 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.766 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.766 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.766 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.767 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:55:52.767 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:55:52.767 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 11:55:52.768 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.768 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:55:52.768 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.768 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:55:52.768 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.768 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 11:55:52.769 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.769 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.769 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.770 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.770 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.770 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.771 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.772 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.772 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:52.772 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:53.001 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:53.001 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:53.001 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 11:55:53.088 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1KHSZBGa","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:55:52.760Z","durationMs":7062},{"kind":"signIn","occurredAt":"2026-11-30T09:55:52.761Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:55:53.088 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1KHSZBGa","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:55:52.760Z","durationMs":7062},{"kind":"signIn","occurredAt":"2026-11-30T09:55:52.761Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:55:53.088 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1KHSZBGa","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T09:55:52.760Z","durationMs":7062},{"kind":"signIn","occurredAt":"2026-11-30T09:55:52.761Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 11:56:01.829 | POST | `/api/security/accounts` | 404 | 103 | `{}` | `<!DOCTYPE html>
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
| 11:56:01.829 | POST | `/api/security/accounts` | 404 | 103 | `{}` | `<!DOCTYPE html>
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
| 11:56:21.045 | POST | `/api/security/accounts` | 404 | 139 | `{}` | `<!DOCTYPE html>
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
| 11:56:21.045 | POST | `/api/security/accounts` | 404 | 139 | `{}` | `<!DOCTYPE html>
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

… и още 12 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 11:55:53 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 11:56:02.099 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 11:56:21.141 — Failed to load resource: the server responded with a status of 404 (Not Found)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://hostify.bioseek.eu/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. multiCalendar (/app/multiCalendar)
8. operations › tasks (/app/operations/tasks)
9. every column has a header and the actions column is the last one
10. operations › housekeepingBoard (/app/operations/housekeepingBoard)
11. operations › taskIssues (/app/operations/taskIssues)
12. operations › calendar (/app/operations/calendar)
13. operations › taskExpenses (/app/operations/taskExpenses)
14. reservationsMenu › reservations (/app/reservationsMenu/reservations)
15. every column has a header and the actions column is the last one
16. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
17. listingsMenu › listings (/app/listingsMenu/listings)
18. every column has a header and the actions column is the last one
19. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
20. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
21. guests (/app/guests)
22. reporting › reportingOverview (/app/reporting/reportingOverview)
23. reporting › pivotGrid (/app/reporting/pivotGrid)
24. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
25. every column has a header and the actions column is the last one
26. reporting › channelHealth (/app/reporting/channelHealth)
27. every column has a header and the actions column is the last one
28. reporting › reportingReviews (/app/reporting/reportingReviews)
29. every column has a header and the actions column is the last one
30. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
31. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
32. ownersMenu › owners (/app/ownersMenu/owners)
33. every column has a header and the actions column is the last one
34. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
35. finance › invoices (/app/finance/invoices)
36. every column has a header and the actions column is the last one
37. finance › expenses (/app/finance/expenses)
38. automations › automationsHub (/app/automations/automationsHub)
39. automations › autoMessageRules (/app/automations/autoMessageRules)
40. automations › autoPaymentRules (/app/automations/autoPaymentRules)
41. automations › autoPricingRules (/app/automations/autoPricingRules)
42. automations › autoTaskRules (/app/automations/autoTaskRules)
43. automations › massMessages (/app/automations/massMessages)
44. automations › automationRuns (/app/automations/automationRuns)
45. channelManager › channelsHub (/app/channelManager/channelsHub)
46. channelManager › channelAccounts (/app/channelManager/channelAccounts)
47. channelManager › channelListings (/app/channelManager/channelListings)
48. channelManager › channelProperties (/app/channelManager/channelProperties)
49. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
50. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
51. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
52. channelManager › channelCommands (/app/channelManager/channelCommands)
53. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
54. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
55. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
56. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
57. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
58. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
59. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
60. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
61. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
62. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
63. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
64. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
65. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
66. every column has a header and the actions column is the last one
67. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
68. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
69. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
70. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
71. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
72. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
73. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
74. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
75. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
76. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
77. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
78. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
79. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
80. settings › reportingSettingsList (/app/settings/reportingSettingsList)
81. settings › contacts (/app/settings/contacts)
82. every column has a header and the actions column is the last one
83. settings › reservationSources (/app/settings/reservationSources)
84. settings › savedReplies (/app/settings/savedReplies)
85. settings › transactionTags (/app/settings/transactionTags)
86. settings › customFields (/app/settings/customFields)
87. settings › syncActivities (/app/settings/syncActivities)
88. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-_screenshot.png](./102-role-access-2-_screenshot.png)


## Казус 3: bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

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

Trace: `102_bookingAgent_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_ad__trace.zip` · 54 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:01:32.170 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.170 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.170 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.170 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.170 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.170 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.171 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:01:32.171 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:01:32.171 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:01:32.172 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.172 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:01:32.172 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.172 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:01:32.172 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.172 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:01:32.173 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.173 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.173 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.175 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.175 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.175 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.176 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.178 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.178 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.178 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.362 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.362 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.362 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:01:32.395 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"khJytZ5R","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:01:32.165Z","durationMs":6989},{"kind":"signIn","occurredAt":"2026-11-30T10:01:32.165Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:01:32.395 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"khJytZ5R","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:01:32.165Z","durationMs":6989},{"kind":"signIn","occurredAt":"2026-11-30T10:01:32.165Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:01:32.395 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"khJytZ5R","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:01:32.165Z","durationMs":6989},{"kind":"signIn","occurredAt":"2026-11-30T10:01:32.165Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:01:39.567 | POST | `/api/security/accounts` | 404 | 158 | `{}` | `<!DOCTYPE html>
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
| 12:01:39.567 | POST | `/api/security/accounts` | 404 | 158 | `{}` | `<!DOCTYPE html>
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
| 12:01:57.392 | POST | `/api/security/accounts` | 404 | 105 | `{}` | `<!DOCTYPE html>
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
| 12:01:57.392 | POST | `/api/security/accounts` | 404 | 105 | `{}` | `<!DOCTYPE html>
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

… и още 14 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 12:01:32 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 12:01:39.723 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 12:01:57.491 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 12:02:01.822 — Failed to load resource: the server responded with a status of 404 (Not Found)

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
10. every column has a header and the actions column is the last one
11. operations › housekeepingBoard (/app/operations/housekeepingBoard)
12. operations › taskIssues (/app/operations/taskIssues)
13. operations › calendar (/app/operations/calendar)
14. operations › taskExpenses (/app/operations/taskExpenses)
15. reservationsMenu › reservations (/app/reservationsMenu/reservations)
16. every column has a header and the actions column is the last one
17. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
18. listingsMenu › listings (/app/listingsMenu/listings)
19. every column has a header and the actions column is the last one
20. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
21. guests (/app/guests)
22. finance › paymentTransactions (/app/finance/paymentTransactions)
23. every column has a header and the actions column is the last one
24. automations › automationsHub (/app/automations/automationsHub)
25. automations › autoMessageRules (/app/automations/autoMessageRules)
26. automations › autoPaymentRules (/app/automations/autoPaymentRules)
27. automations › autoTaskRules (/app/automations/autoTaskRules)
28. automations › massMessages (/app/automations/massMessages)
29. automations › automationRuns (/app/automations/automationRuns)
30. channelManager › channelsHub (/app/channelManager/channelsHub)
31. channelManager › channelAccounts (/app/channelManager/channelAccounts)
32. channelManager › channelListings (/app/channelManager/channelListings)
33. channelManager › channelProperties (/app/channelManager/channelProperties)
34. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
35. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
36. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
37. channelManager › channelCommands (/app/channelManager/channelCommands)
38. apps › appCenter (/app/apps/appCenter)
39. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
40. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
41. apps › complianceSubmissions (/app/apps/complianceSubmissions)
42. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
43. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
44. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
45. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
46. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
47. every column has a header and the actions column is the last one
48. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
49. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
50. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
51. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
52. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
53. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
54. settings › contacts (/app/settings/contacts)
55. every column has a header and the actions column is the last one
56. settings › reservationSources (/app/settings/reservationSources)
57. settings › savedReplies (/app/settings/savedReplies)
58. settings › transactionTags (/app/settings/transactionTags)
59. settings › customFields (/app/settings/customFields)
60. settings › syncActivities (/app/settings/syncActivities)
61. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-3-screenshot.png](./102-role-access-3-screenshot.png)


## Казус 4: accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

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
| 12:05:51.442 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.442 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.442 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.443 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.443 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.443 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.445 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.445 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.445 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.446 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.447 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.448 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.448 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.448 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.813 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.813 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.813 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:05:51.862 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ENPoVM2q","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:05:51.437Z","durationMs":6450},{"kind":"signIn","occurredAt":"2026-11-30T10:05:51.437Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:05:51.862 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ENPoVM2q","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:05:51.437Z","durationMs":6450},{"kind":"signIn","occurredAt":"2026-11-30T10:05:51.437Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:05:51.862 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ENPoVM2q","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:05:51.437Z","durationMs":6450},{"kind":"signIn","occurredAt":"2026-11-30T10:05:51.437Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 12:10:51.984 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0BjZOHTw","events":[{"kind":"pageOpen","occurredAt":"2026-11-30T10:10:44.901Z","route":"/app/settings/contacts","durationMs":1925},{"kind":"menuClick","occurredAt":"2026-11-30T10:10:45.844Z","route":"/app/settings/contacts","target":"Costs"},{"kind":"pageOpen","occurredAt":"2026-11-30T10:10:45.893Z","route":"/app/settings/settingsCosts","durationMs":992},{"kind":"pageOpen","occurredAt":"20…` | — |
| 12:10:51.984 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"0BjZOHTw","events":[{"kind":"pageOpen","occurredAt":"2026-11-30T10:10:44.901Z","route":"/app/settings/contacts","durationMs":1925},{"kind":"menuClick","occurredAt":"2026-11-30T10:10:45.844Z","route":"/app/settings/contacts","target":"Costs"},{"kind":"pageOpen","occurredAt":"2026-11-30T10:10:45.893Z","route":"/app/settings/settingsCosts","durationMs":992},{"kind":"pageOpen","occurredAt":"20…` | — |
| 12:10:57.890 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tnSP3tO9","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:10:56.484Z","durationMs":4610},{"kind":"signIn","occurredAt":"2026-11-30T10:10:56.484Z","route":"/app/platformAdmin/users…` | — |
| 12:10:57.890 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tnSP3tO9","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:10:56.484Z","durationMs":4610},{"kind":"signIn","occurredAt":"2026-11-30T10:10:56.484Z","route":"/app/platformAdmin/users…` | — |
| 12:11:01.851 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"t2t_XDkZ","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:00.708Z","durationMs":2910},{"kind":"signIn","occurredAt":"2026-11-30T10:11:00.708Z","route":"/app/platformAdmin/secur…` | — |
| 12:11:01.851 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"t2t_XDkZ","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:00.708Z","durationMs":2910},{"kind":"signIn","occurredAt":"2026-11-30T10:11:00.708Z","route":"/app/platformAdmin/secur…` | — |
| 12:11:06.157 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1L8WPYh6","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:04.900Z","durationMs":3138},{"kind":"signIn","occurredAt":"2026-11-30T10:11:04.901Z","route":"/app/apps/apiKeys"},{"ki…` | — |
| 12:11:06.157 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"1L8WPYh6","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:04.900Z","durationMs":3138},{"kind":"signIn","occurredAt":"2026-11-30T10:11:04.901Z","route":"/app/apps/apiKeys"},{"ki…` | — |
| 12:11:10.199 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NqQkiCK2","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:08.939Z","durationMs":2874},{"kind":"signIn","occurredAt":"2026-11-30T10:11:08.939Z","route":"/app/usage/userSessions"…` | — |
| 12:11:10.199 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"NqQkiCK2","context":{"platform":"desktop","appVersion":"1.0.42","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T10:11:08.939Z","durationMs":2874},{"kind":"signIn","occurredAt":"2026-11-30T10:11:08.939Z","route":"/app/usage/userSessions"…` | — |

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 12:05:51 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://hostify.bioseek.eu/app/settings/vatRateSettings
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. multiCalendar (/app/multiCalendar)
6. operations › tasks (/app/operations/tasks)
7. every column has a header and the actions column is the last one
8. operations › housekeepingBoard (/app/operations/housekeepingBoard)
9. operations › calendar (/app/operations/calendar)
10. operations › taskExpenses (/app/operations/taskExpenses)
11. reservationsMenu › reservations (/app/reservationsMenu/reservations)
12. every column has a header and the actions column is the last one
13. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
14. listingsMenu › listings (/app/listingsMenu/listings)
15. every column has a header and the actions column is the last one
16. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
17. guests (/app/guests)
18. every column has a header and the actions column is the last one
19. reporting › reportingOverview (/app/reporting/reportingOverview)
20. reporting › pivotGrid (/app/reporting/pivotGrid)
21. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
22. every column has a header and the actions column is the last one
23. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
24. pricing › pricingFees (/app/pricing/pricingFees)
25. every column has a header and the actions column is the last one
26. pricing › pricingTaxes (/app/pricing/pricingTaxes)
27. every column has a header and the actions column is the last one
28. pricing › pricingExtras (/app/pricing/pricingExtras)
29. every column has a header and the actions column is the last one
30. pricing › pricingCosts (/app/pricing/pricingCosts)
31. pricing › taxRules (/app/pricing/taxRules)
32. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
33. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
34. ownersMenu › owners (/app/ownersMenu/owners)
35. every column has a header and the actions column is the last one
36. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
37. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
38. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
39. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
40. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
41. finance › invoices (/app/finance/invoices)
42. finance › expenses (/app/finance/expenses)
43. finance › costCategories (/app/finance/costCategories)
44. finance › paymentTransactions (/app/finance/paymentTransactions)
45. automations › automationsHub (/app/automations/automationsHub)
46. automations › autoPaymentRules (/app/automations/autoPaymentRules)
47. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
48. automations › automationRuns (/app/automations/automationRuns)
49. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
50. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
51. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
52. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
53. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
54. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
55. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
56. every column has a header and the actions column is the last one
57. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
58. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
59. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
60. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
61. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
62. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
63. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
64. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
65. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
66. settings › reportingSettingsList (/app/settings/reportingSettingsList)
67. settings › companies (/app/settings/companies)
68. settings › contacts (/app/settings/contacts)
69. every column has a header and the actions column is the last one
70. settings › reservationSources (/app/settings/reservationSources)
71. settings › transactionTags (/app/settings/transactionTags)
72. settings › customFields (/app/settings/customFields)
73. settings › settingsFees (/app/settings/settingsFees)
74. settings › settingsExtras (/app/settings/settingsExtras)
75. every column has a header and the actions column is the last one
76. settings › settingsTaxes (/app/settings/settingsTaxes)
77. every column has a header and the actions column is the last one
78. settings › vatRates (/app/settings/vatRates)
79. settings › settingsCosts (/app/settings/settingsCosts)
80. every column has a header and the actions column is the last one
81. settings › feeItemSettings (/app/settings/feeItemSettings)
82. settings › vatRateSettings (/app/settings/vatRateSettings)
83. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-4-screenshot.png](./102-role-access-4-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
