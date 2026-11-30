# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 3 от 6 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: API answers 4xx / 5xx on the role's own pages

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts — on 4 page(s): unifiedInbox, inboxAiRuns, messageTemplates, inboxTags",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 58 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:55:45.797 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.797 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.797 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.801 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.801 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.801 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.802 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:55:45.802 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:55:45.802 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:55:45.803 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:55:45.803 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:55:45.803 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.804 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.805 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:45.806 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:46.025 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:46.025 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:46.025 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:55:46.059 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ojRq78Y6","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:55:45.793Z","durationMs":7747},{"kind":"signIn","occurredAt":"2026-11-27T15:55:45.793Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:55:46.059 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ojRq78Y6","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:55:45.793Z","durationMs":7747},{"kind":"signIn","occurredAt":"2026-11-27T15:55:45.793Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:55:46.059 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ojRq78Y6","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:55:45.793Z","durationMs":7747},{"kind":"signIn","occurredAt":"2026-11-27T15:55:45.793Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:55:56.430 | POST | `/api/security/accounts` | 404 | 115 | `{}` | `<!DOCTYPE html>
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
| 17:55:56.430 | POST | `/api/security/accounts` | 404 | 115 | `{}` | `<!DOCTYPE html>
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
| 17:56:16.335 | POST | `/api/security/accounts` | 404 | 83 | `{}` | `<!DOCTYPE html>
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
| 17:56:16.335 | POST | `/api/security/accounts` | 404 | 83 | `{}` | `<!DOCTYPE html>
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

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 17:55:46 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 17:55:56.587 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 17:56:16.417 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 17:56:22.225 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 17:56:26.089 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 17:56:28.777 — Failed to load resource: the server responded with a status of 404 (Not Found)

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
23. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
24. reservationsMenu › reservationImports (/app/reservationsMenu/reservationImports)
25. listingsMenu › listings (/app/listingsMenu/listings)
26. every column has a header and the actions column is the last one
27. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
28. listingsMenu › listingBuildings (/app/listingsMenu/listingBuildings)
29. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
30. listingsMenu › listingPolicies (/app/listingsMenu/listingPolicies)
31. guests (/app/guests)
32. reporting › reportingOverview (/app/reporting/reportingOverview)
33. reporting › pivotGrid (/app/reporting/pivotGrid)
34. reporting › inboxReports (/app/reporting/inboxReports)
35. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
36. every column has a header and the actions column is the last one
37. reporting › channelHealth (/app/reporting/channelHealth)
38. reporting › reportingReviews (/app/reporting/reportingReviews)
39. every column has a header and the actions column is the last one
40. reporting › guestCheckins (/app/reporting/guestCheckins)
41. reporting › checkinGuests (/app/reporting/checkinGuests)
42. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
43. every column has a header and the actions column is the last one
44. pricing › pricingFees (/app/pricing/pricingFees)
45. every column has a header and the actions column is the last one
46. pricing › pricingTaxes (/app/pricing/pricingTaxes)
47. every column has a header and the actions column is the last one
48. pricing › pricingExtras (/app/pricing/pricingExtras)
49. every column has a header and the actions column is the last one
50. pricing › pricingCosts (/app/pricing/pricingCosts)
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
62. finance › expenses (/app/finance/expenses)
63. finance › costCategories (/app/finance/costCategories)
64. finance › paymentTransactions (/app/finance/paymentTransactions)
65. automations › automationsHub (/app/automations/automationsHub)
66. automations › autoMessageRules (/app/automations/autoMessageRules)
67. automations › autoPaymentRules (/app/automations/autoPaymentRules)
68. automations › autoPricingRules (/app/automations/autoPricingRules)
69. automations › autoTaskRules (/app/automations/autoTaskRules)
70. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
71. automations › massMessages (/app/automations/massMessages)
72. automations › automationRuns (/app/automations/automationRuns)
73. channelManager › channelsHub (/app/channelManager/channelsHub)
74. channelManager › channelAccounts (/app/channelManager/channelAccounts)
75. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
76. channelManager › channelListings (/app/channelManager/channelListings)
77. channelManager › channelProperties (/app/channelManager/channelProperties)
78. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
79. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
80. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
81. channelManager › channelCommands (/app/channelManager/channelCommands)
82. apps › appCenter (/app/apps/appCenter)
83. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
84. apps › bookingApiClients (/app/apps/bookingApiClients)
85. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
86. apps › complianceConnections (/app/apps/complianceConnections)
87. apps › complianceSubmissions (/app/apps/complianceSubmissions)
88. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
89. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
90. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
91. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
92. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
93. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
94. ourFeatures › ourOwners › ownerStatementRuns (/app/ourFeatures/ourOwners/ownerStatementRuns)
95. ourFeatures › ourOwners › sepaPayoutBatches (/app/ourFeatures/ourOwners/sepaPayoutBatches)
96. ourFeatures › ourOwners › eInvoiceSubmissions (/app/ourFeatures/ourOwners/eInvoiceSubmissions)
97. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
98. every column has a header and the actions column is the last one
99. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
100. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
101. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
102. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
103. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
104. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
105. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
106. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
107. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
108. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
109. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
110. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
111. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
112. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
113. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
114. every column has a header and the actions column is the last one
115. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
116. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
117. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
118. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
119. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
120. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
121. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
122. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
123. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
124. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
125. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
126. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
127. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
128. settings › reportingSettingsList (/app/settings/reportingSettingsList)
129. settings › companies (/app/settings/companies)
130. settings › contacts (/app/settings/contacts)
131. every column has a header and the actions column is the last one
132. settings › reservationSources (/app/settings/reservationSources)
133. settings › settingsFormulas (/app/settings/settingsFormulas)
134. settings › savedReplies (/app/settings/savedReplies)
135. settings › messagingSettings (/app/settings/messagingSettings)
136. settings › transactionTags (/app/settings/transactionTags)
137. settings › listingTags (/app/settings/listingTags)
138. settings › customFields (/app/settings/customFields)
139. settings › settingsFees (/app/settings/settingsFees)
140. settings › settingsExtras (/app/settings/settingsExtras)
141. settings › settingsTaxes (/app/settings/settingsTaxes)
142. every column has a header and the actions column is the last one
143. settings › vatRates (/app/settings/vatRates)
144. settings › settingsCosts (/app/settings/settingsCosts)
145. every column has a header and the actions column is the last one
146. settings › feeItemSettings (/app/settings/feeItemSettings)
147. settings › vatRateSettings (/app/settings/vatRateSettings)
148. settings › bookingSites (/app/settings/bookingSites)
149. settings › listingGroups (/app/settings/listingGroups)
150. settings › syncActivities (/app/settings/syncActivities)
151. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


## Казус 2: revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: revenueManager: API answers 4xx / 5xx on the role's own pages

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts — on 1 page(s): unifiedInbox",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_revenueManager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the___trace.zip` · 55 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:05:45.645 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.645 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.645 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.646 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.646 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:05:45.646 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.646 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:05:45.646 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.646 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:05:45.647 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.647 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:05:45.647 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.647 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:05:45.647 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.647 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:05:45.648 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.648 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.648 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.649 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.650 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.958 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.958 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:45.958 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:05:46.017 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kTioK7v9","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:05:45.639Z","durationMs":6740},{"kind":"signIn","occurredAt":"2026-11-27T16:05:45.640Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:05:46.017 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kTioK7v9","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:05:45.639Z","durationMs":6740},{"kind":"signIn","occurredAt":"2026-11-27T16:05:45.640Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:05:46.017 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"kTioK7v9","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:05:45.639Z","durationMs":6740},{"kind":"signIn","occurredAt":"2026-11-27T16:05:45.640Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:05:49.501 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (няма отговор) | -1 | — | — |
| 18:05:49.501 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (няма отговор) | -1 | — | — |
| 18:05:49.501 | GET | `/api/dashboardDefinition/search?surfaceKey=home.dashboard&size=20` | прекъсната (няма отговор) | -1 | — | — |
| 18:05:54.137 | POST | `/api/security/accounts` | 404 | 94 | `{}` | `<!DOCTYPE html>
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

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 18:05:45 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:05:54.257 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 18:06:09.435 — Failed to load resource: the server responded with a status of 404 (Not Found)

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
26. reporting › reportingReviews (/app/reporting/reportingReviews)
27. every column has a header and the actions column is the last one
28. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
29. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
30. ownersMenu › owners (/app/ownersMenu/owners)
31. every column has a header and the actions column is the last one
32. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
33. finance › invoices (/app/finance/invoices)
34. every column has a header and the actions column is the last one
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
Error: bookingAgent: API answers 4xx / 5xx on the role's own pages

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "404 POST /security/accounts — on 2 page(s): unifiedInbox, inboxAiRuns",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_bookingAgent_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_ad__trace.zip` · 54 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:11:32.427 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.427 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.427 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.428 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.428 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.428 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.430 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:11:32.430 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:11:32.430 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:11:32.434 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:11:32.434 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:11:32.434 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:11:32.435 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.435 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.435 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.436 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.436 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.436 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.451 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.451 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.451 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.462 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.462 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.462 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.463 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.463 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.463 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.471 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.471 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.471 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.735 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.735 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.735 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:11:32.807 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BrBe9EUc","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:11:32.420Z","durationMs":6682},{"kind":"signIn","occurredAt":"2026-11-27T16:11:32.421Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:11:32.807 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BrBe9EUc","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:11:32.420Z","durationMs":6682},{"kind":"signIn","occurredAt":"2026-11-27T16:11:32.421Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:11:32.807 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"BrBe9EUc","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T16:11:32.420Z","durationMs":6682},{"kind":"signIn","occurredAt":"2026-11-27T16:11:32.421Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 18:11:39.809 | POST | `/api/security/accounts` | 404 | 113 | `{}` | `<!DOCTYPE html>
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
| 18:11:39.809 | POST | `/api/security/accounts` | 404 | 113 | `{}` | `<!DOCTYPE html>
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
| 18:11:53.809 | POST | `/api/security/accounts` | 404 | 82 | `{}` | `<!DOCTYPE html>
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
| 18:11:53.809 | POST | `/api/security/accounts` | 404 | 82 | `{}` | `<!DOCTYPE html>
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

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 18:11:32 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:11:39.942 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 18:11:53.884 — Failed to load resource: the server responded with a status of 404 (Not Found)
- 18:11:59.401 — Failed to load resource: the server responded with a status of 404 (Not Found)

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
15. every column has a header and the actions column is the last one
16. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
17. listingsMenu › listings (/app/listingsMenu/listings)
18. every column has a header and the actions column is the last one
19. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
20. guests (/app/guests)
21. finance › paymentTransactions (/app/finance/paymentTransactions)
22. every column has a header and the actions column is the last one
23. automations › automationsHub (/app/automations/automationsHub)
24. automations › autoMessageRules (/app/automations/autoMessageRules)
25. automations › autoPaymentRules (/app/automations/autoPaymentRules)
26. automations › autoTaskRules (/app/automations/autoTaskRules)
27. automations › massMessages (/app/automations/massMessages)
28. automations › automationRuns (/app/automations/automationRuns)
29. channelManager › channelsHub (/app/channelManager/channelsHub)
30. channelManager › channelAccounts (/app/channelManager/channelAccounts)
31. channelManager › channelListings (/app/channelManager/channelListings)
32. channelManager › channelProperties (/app/channelManager/channelProperties)
33. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
34. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
35. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
36. channelManager › channelCommands (/app/channelManager/channelCommands)
37. apps › appCenter (/app/apps/appCenter)
38. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
39. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
40. apps › complianceSubmissions (/app/apps/complianceSubmissions)
41. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
42. ourFeatures › ourSettings › documents (/app/ourFeatures/ourSettings/documents)
43. ourFeatures › ourSettings › documentCustomFields (/app/ourFeatures/ourSettings/documentCustomFields)
44. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
45. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
46. every column has a header and the actions column is the last one
47. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
48. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
49. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
50. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
51. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
52. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
53. settings › contacts (/app/settings/contacts)
54. every column has a header and the actions column is the last one
55. settings › reservationSources (/app/settings/reservationSources)
56. settings › savedReplies (/app/settings/savedReplies)
57. settings › transactionTags (/app/settings/transactionTags)
58. settings › customFields (/app/settings/customFields)
59. settings › syncActivities (/app/settings/syncActivities)
60. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-3-screenshot.png](./102-role-access-3-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
