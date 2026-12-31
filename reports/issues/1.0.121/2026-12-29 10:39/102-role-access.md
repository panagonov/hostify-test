# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 7 от 8 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "emailTemplates",
+   "emailLogs",
+   "listingFaqs",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 77 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:24:02.179 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.179 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.179 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.179 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.179 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.179 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.180 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:24:02.180 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:24:02.180 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:24:02.182 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:24:02.182 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:24:02.182 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.184 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.185 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.190 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.190 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.190 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.953 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.953 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.953 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.954 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.954 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.954 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.955 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.955 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.955 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.960 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.960 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.960 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:24:02.962 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798539842231,"pageloadId":"fcbf86bd-d2f0-4087-9ade-0f914a1f8092","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 37 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 12:24:02, 12:24:03 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като manager на акаунта (qa.manager@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://next.hostify.com/app/settings/syncActivities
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
24. every column has a header and the actions column is the last one
25. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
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
46. pricing › pricingFees (/app/pricing/pricingFees)
47. pricing › pricingTaxes (/app/pricing/pricingTaxes)
48. every column has a header and the actions column is the last one
49. pricing › pricingExtras (/app/pricing/pricingExtras)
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
61. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
62. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
63. finance › invoices (/app/finance/invoices)
64. every column has a header and the actions column is the last one
65. finance › expenses (/app/finance/expenses)
66. finance › costCategories (/app/finance/costCategories)
67. finance › paymentTransactions (/app/finance/paymentTransactions)
68. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
69. automations › automationsHub (/app/automations/automationsHub)
70. automations › autoMessageRules (/app/automations/autoMessageRules)
71. automations › autoPaymentRules (/app/automations/autoPaymentRules)
72. automations › autoPricingRules (/app/automations/autoPricingRules)
73. automations › autoTaskRules (/app/automations/autoTaskRules)
74. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
75. automations › massMessages (/app/automations/massMessages)
76. automations › automationRuns (/app/automations/automationRuns)
77. channelManager › channelsHub (/app/channelManager/channelsHub)
78. channelManager › channelAccounts (/app/channelManager/channelAccounts)
79. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
80. channelManager › channelListings (/app/channelManager/channelListings)
81. channelManager › channelProperties (/app/channelManager/channelProperties)
82. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
83. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
84. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
85. channelManager › channelCommands (/app/channelManager/channelCommands)
86. apps › appCenter (/app/apps/appCenter)
87. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
88. apps › bookingApiClients (/app/apps/bookingApiClients)
89. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
90. apps › complianceConnections (/app/apps/complianceConnections)
91. apps › complianceSubmissions (/app/apps/complianceSubmissions)
92. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
93. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
94. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
95. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
96. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
97. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
98. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
99. every column has a header and the actions column is the last one
100. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
101. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
102. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
103. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
104. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
105. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
106. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
107. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
108. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
109. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
110. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
111. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
112. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
113. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
114. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
115. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
116. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
117. every column has a header and the actions column is the last one
118. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
119. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
120. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
121. every column has a header and the actions column is the last one
122. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
123. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
124. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
125. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
126. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
127. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
128. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
129. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
130. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
131. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
132. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
133. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
134. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
135. settings › reportingSettingsList (/app/settings/reportingSettingsList)
136. settings › companies (/app/settings/companies)
137. settings › contacts (/app/settings/contacts)
138. every column has a header and the actions column is the last one
139. settings › reservationSources (/app/settings/reservationSources)
140. settings › settingsFormulas (/app/settings/settingsFormulas)
141. settings › savedReplies (/app/settings/savedReplies)
142. settings › messagingSettings (/app/settings/messagingSettings)
143. settings › transactionTags (/app/settings/transactionTags)
144. settings › listingTags (/app/settings/listingTags)
145. settings › customFields (/app/settings/customFields)
146. every column has a header and the actions column is the last one
147. settings › settingsFees (/app/settings/settingsFees)
148. settings › settingsExtras (/app/settings/settingsExtras)
149. settings › settingsTaxes (/app/settings/settingsTaxes)
150. settings › vatRates (/app/settings/vatRates)
151. settings › settingsCosts (/app/settings/settingsCosts)
152. settings › feeItemSettings (/app/settings/feeItemSettings)
153. settings › vatRateSettings (/app/settings/vatRateSettings)
154. settings › bookingSites (/app/settings/bookingSites)
155. settings › listingGroups (/app/settings/listingGroups)
156. settings › syncActivities (/app/settings/syncActivities)
157. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


## Казус 2: revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: revenueManager: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_revenueManager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the___trace.zip` · 74 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:43:23.013 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.013 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.013 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.013 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.013 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.013 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.014 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:43:23.014 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:43:23.014 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:43:23.015 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:43:23.015 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:43:23.015 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:43:23.016 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.016 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.016 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.017 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.020 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.020 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.020 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.674 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.674 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.674 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.675 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.675 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.675 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.690 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.690 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.690 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.691 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.691 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541003083,"pageloadId":"b7cd65ed-23de-46df-a951-03b817938782","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 12:43:23.691 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:43:23.691 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541003083,"pageloadId":"b7cd65ed-23de-46df-a951-03b817938782","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 48 файла на приложението (js / css / изображения), прекъснати в 12:43:23 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като revenueManager на акаунта (qa.revenue.manager@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://next.hostify.com/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „revenueManager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. multiCalendar (/app/multiCalendar)
8. operations › tasks (/app/operations/tasks)
9. every column has a header and the actions column is the last one
10. operations › housekeepingBoard (/app/operations/housekeepingBoard)
11. every column has a header and the actions column is the last one
12. operations › taskIssues (/app/operations/taskIssues)
13. operations › calendar (/app/operations/calendar)
14. operations › taskExpenses (/app/operations/taskExpenses)
15. reservationsMenu › reservations (/app/reservationsMenu/reservations)
16. every column has a header and the actions column is the last one
17. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
18. listingsMenu › listings (/app/listingsMenu/listings)
19. every column has a header and the actions column is the last one
20. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
21. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
22. guests (/app/guests)
23. reporting › reportingOverview (/app/reporting/reportingOverview)
24. reporting › pivotGrid (/app/reporting/pivotGrid)
25. every column has a header and the actions column is the last one
26. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
27. every column has a header and the actions column is the last one
28. reporting › channelHealth (/app/reporting/channelHealth)
29. every column has a header and the actions column is the last one
30. reporting › reportingReviews (/app/reporting/reportingReviews)
31. every column has a header and the actions column is the last one
32. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
33. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
34. ownersMenu › owners (/app/ownersMenu/owners)
35. every column has a header and the actions column is the last one
36. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
37. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
38. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
39. finance › invoices (/app/finance/invoices)
40. every column has a header and the actions column is the last one
41. finance › expenses (/app/finance/expenses)
42. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
43. automations › automationsHub (/app/automations/automationsHub)
44. automations › autoMessageRules (/app/automations/autoMessageRules)
45. automations › autoPaymentRules (/app/automations/autoPaymentRules)
46. automations › autoPricingRules (/app/automations/autoPricingRules)
47. automations › autoTaskRules (/app/automations/autoTaskRules)
48. automations › massMessages (/app/automations/massMessages)
49. automations › automationRuns (/app/automations/automationRuns)
50. channelManager › channelsHub (/app/channelManager/channelsHub)
51. channelManager › channelAccounts (/app/channelManager/channelAccounts)
52. channelManager › channelListings (/app/channelManager/channelListings)
53. channelManager › channelProperties (/app/channelManager/channelProperties)
54. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
55. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
56. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
57. channelManager › channelCommands (/app/channelManager/channelCommands)
58. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
59. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
60. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
61. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
62. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
63. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
64. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
65. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
66. every column has a header and the actions column is the last one
67. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
68. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
69. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
70. every column has a header and the actions column is the last one
71. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
72. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
73. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
74. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
75. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
76. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
77. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
78. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
79. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
80. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
81. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
82. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
83. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
84. settings › reportingSettingsList (/app/settings/reportingSettingsList)
85. settings › contacts (/app/settings/contacts)
86. every column has a header and the actions column is the last one
87. settings › reservationSources (/app/settings/reservationSources)
88. settings › savedReplies (/app/settings/savedReplies)
89. settings › transactionTags (/app/settings/transactionTags)
90. settings › customFields (/app/settings/customFields)
91. settings › syncActivities (/app/settings/syncActivities)
92. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-_screenshot.png](./102-role-access-2-_screenshot.png)


## Казус 3: bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: bookingAgent: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_bookingAgent_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_ad__trace.zip` · 74 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:53:30.722 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.722 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.722 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.722 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.722 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.722 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.723 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:53:30.723 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:53:30.723 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:53:30.723 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:53:30.723 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:53:30.723 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.725 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.726 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.730 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.730 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:30.730 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.039 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.039 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.039 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.040 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.040 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.040 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.041 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:53:31.042 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541610758,"pageloadId":"e3bf0886-3583-4eae-8605-b53dbf95fb31","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 12:53:31 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Меню: SETTINGS › Activity Log — https://next.hostify.com/app/settings/syncActivities
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „bookingAgent: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. inbox › unifiedInbox (/app/inbox/unifiedInbox)
6. inbox › inboxThreads (/app/inbox/inboxThreads)
7. inbox › inboxAiRuns (/app/inbox/inboxAiRuns)
8. multiCalendar (/app/multiCalendar)
9. operations › tasks (/app/operations/tasks)
10. every column has a header and the actions column is the last one
11. operations › housekeepingBoard (/app/operations/housekeepingBoard)
12. every column has a header and the actions column is the last one
13. operations › taskIssues (/app/operations/taskIssues)
14. operations › calendar (/app/operations/calendar)
15. operations › taskExpenses (/app/operations/taskExpenses)
16. reservationsMenu › reservations (/app/reservationsMenu/reservations)
17. every column has a header and the actions column is the last one
18. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
19. listingsMenu › listings (/app/listingsMenu/listings)
20. every column has a header and the actions column is the last one
21. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
22. guests (/app/guests)
23. finance › paymentTransactions (/app/finance/paymentTransactions)
24. every column has a header and the actions column is the last one
25. automations › automationsHub (/app/automations/automationsHub)
26. automations › autoMessageRules (/app/automations/autoMessageRules)
27. automations › autoPaymentRules (/app/automations/autoPaymentRules)
28. automations › autoTaskRules (/app/automations/autoTaskRules)
29. automations › massMessages (/app/automations/massMessages)
30. automations › automationRuns (/app/automations/automationRuns)
31. channelManager › channelsHub (/app/channelManager/channelsHub)
32. channelManager › channelAccounts (/app/channelManager/channelAccounts)
33. channelManager › channelListings (/app/channelManager/channelListings)
34. channelManager › channelProperties (/app/channelManager/channelProperties)
35. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
36. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
37. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
38. channelManager › channelCommands (/app/channelManager/channelCommands)
39. apps › appCenter (/app/apps/appCenter)
40. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
41. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
42. apps › complianceSubmissions (/app/apps/complianceSubmissions)
43. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
44. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
45. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
46. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
47. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
48. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
49. every column has a header and the actions column is the last one
50. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
51. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
52. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
53. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
54. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
55. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
56. settings › contacts (/app/settings/contacts)
57. every column has a header and the actions column is the last one
58. settings › reservationSources (/app/settings/reservationSources)
59. settings › savedReplies (/app/settings/savedReplies)
60. settings › transactionTags (/app/settings/transactionTags)
61. settings › customFields (/app/settings/customFields)
62. settings › syncActivities (/app/settings/syncActivities)
63. the administrator's pages, by their address, show "Page not found" and no data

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
+   "paymentSchedules",
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:59:24.254 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.254 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.254 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.256 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.256 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.256 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.257 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.261 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.261 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.261 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.736 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.736 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.736 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.745 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.745 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.745 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.747 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.747 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.747 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.749 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.749 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.749 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:24.755 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541964292,"pageloadId":"3fd7898d-f660-4be3-b4be-c25455acbc18","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 12:59:24.755 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541964292,"pageloadId":"3fd7898d-f660-4be3-b4be-c25455acbc18","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 12:59:24.755 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798541964292,"pageloadId":"3fd7898d-f660-4be3-b4be-c25455acbc18","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 12:59:24.758 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:24.758 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:24.758 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:24.759 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 12:59:24 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://next.hostify.com/app/settings/vatRateSettings
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. multiCalendar (/app/multiCalendar)
6. operations › tasks (/app/operations/tasks)
7. every column has a header and the actions column is the last one
8. operations › housekeepingBoard (/app/operations/housekeepingBoard)
9. every column has a header and the actions column is the last one
10. operations › calendar (/app/operations/calendar)
11. operations › taskExpenses (/app/operations/taskExpenses)
12. reservationsMenu › reservations (/app/reservationsMenu/reservations)
13. every column has a header and the actions column is the last one
14. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
15. listingsMenu › listings (/app/listingsMenu/listings)
16. every column has a header and the actions column is the last one
17. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
18. guests (/app/guests)
19. every column has a header and the actions column is the last one
20. reporting › reportingOverview (/app/reporting/reportingOverview)
21. reporting › pivotGrid (/app/reporting/pivotGrid)
22. every column has a header and the actions column is the last one
23. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
24. every column has a header and the actions column is the last one
25. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
26. pricing › pricingFees (/app/pricing/pricingFees)
27. pricing › pricingTaxes (/app/pricing/pricingTaxes)
28. every column has a header and the actions column is the last one
29. pricing › pricingExtras (/app/pricing/pricingExtras)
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
41. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
42. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
43. finance › invoices (/app/finance/invoices)
44. every column has a header and the actions column is the last one
45. finance › expenses (/app/finance/expenses)
46. finance › costCategories (/app/finance/costCategories)
47. finance › paymentTransactions (/app/finance/paymentTransactions)
48. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
49. automations › automationsHub (/app/automations/automationsHub)
50. automations › autoPaymentRules (/app/automations/autoPaymentRules)
51. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
52. automations › automationRuns (/app/automations/automationRuns)
53. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
54. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
55. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
56. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
57. every column has a header and the actions column is the last one
58. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
59. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
60. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
61. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
62. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
63. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
64. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
65. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
66. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
67. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
68. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
69. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
70. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
71. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
72. settings › reportingSettingsList (/app/settings/reportingSettingsList)
73. settings › companies (/app/settings/companies)
74. settings › contacts (/app/settings/contacts)
75. every column has a header and the actions column is the last one
76. settings › reservationSources (/app/settings/reservationSources)
77. settings › transactionTags (/app/settings/transactionTags)
78. settings › customFields (/app/settings/customFields)
79. settings › settingsFees (/app/settings/settingsFees)
80. settings › settingsExtras (/app/settings/settingsExtras)
81. every column has a header and the actions column is the last one
82. settings › settingsTaxes (/app/settings/settingsTaxes)
83. every column has a header and the actions column is the last one
84. settings › vatRates (/app/settings/vatRates)
85. settings › settingsCosts (/app/settings/settingsCosts)
86. every column has a header and the actions column is the last one
87. settings › feeItemSettings (/app/settings/feeItemSettings)
88. settings › vatRateSettings (/app/settings/vatRateSettings)
89. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-4-screenshot.png](./102-role-access-4-screenshot.png)


## Казус 5: teamSupervisor: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: teamSupervisor: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_teamSupervisor_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the___trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:08:26.886 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.886 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.886 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.887 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.887 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.887 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.888 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.888 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.888 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.889 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.891 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.891 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.891 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.929 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.929 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:26.929 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.469 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.469 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.469 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.470 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.470 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.470 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.472 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.473 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542506977,"pageloadId":"c1e23a18-34a5-4852-be3b-c3daa1f0274c","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:08:27.473 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542506977,"pageloadId":"c1e23a18-34a5-4852-be3b-c3daa1f0274c","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:08:27.473 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542506977,"pageloadId":"c1e23a18-34a5-4852-be3b-c3daa1f0274c","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:08:27.474 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:08:27.474 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:08:27.474 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:08:27.474 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 6 файла на приложението (js / css / изображения), прекъснати в 13:08:27 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като teamSupervisor на акаунта (qa.team.supervisor@hostify-qa.test).
2. Меню: LISTINGS › Units — https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „teamSupervisor: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. multiCalendar (/app/multiCalendar)
6. operations › tasks (/app/operations/tasks)
7. every column has a header and the actions column is the last one
8. operations › housekeepingBoard (/app/operations/housekeepingBoard)
9. operations › taskDashboard (/app/operations/taskDashboard)
10. operations › taskIssues (/app/operations/taskIssues)
11. operations › myTasks (/app/operations/myTasks)
12. operations › calendar (/app/operations/calendar)
13. operations › taskExpenses (/app/operations/taskExpenses)
14. reservationsMenu › reservations (/app/reservationsMenu/reservations)
15. every column has a header and the actions column is the last one
16. listingsMenu › listings (/app/listingsMenu/listings)
17. every column has a header and the actions column is the last one
18. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
19. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-5-_screenshot.png](./102-role-access-5-_screenshot.png)


## Казус 6: housekeeper: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: housekeeper: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_housekeeper_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adm__trace.zip` · 71 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:09:47.260 | POST | `/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | `{"csp-report":{"document-uri":"https://accounts.google.com/","referrer":"","violated-directive":"frame-ancestors","effective-directive":"frame-ancestors","original-policy":"frame-ancestors 'self';report-uri https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1","disposition":"report","blocked-uri":"https://accounts.google.com/","status-code":200,"script-sample":""}}` | — |
| 13:09:47.260 | POST | `/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | `{"csp-report":{"document-uri":"https://accounts.google.com/","referrer":"","violated-directive":"frame-ancestors","effective-directive":"frame-ancestors","original-policy":"frame-ancestors 'self';report-uri https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1","disposition":"report","blocked-uri":"https://accounts.google.com/","status-code":200,"script-sample":""}}` | — |
| 13:09:47.260 | POST | `/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1` | прекъсната (net::ERR_BLOCKED_BY_ORB) | -1 | `{"csp-report":{"document-uri":"https://accounts.google.com/","referrer":"","violated-directive":"frame-ancestors","effective-directive":"frame-ancestors","original-policy":"frame-ancestors 'self';report-uri https://csp.withgoogle.com/csp/frame-ancestors/dd7de8473bddc59c6b748810a67a39b1","disposition":"report","blocked-uri":"https://accounts.google.com/","status-code":200,"script-sample":""}}` | — |
| 13:09:49.676 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.676 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.676 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.677 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.677 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.677 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.678 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.694 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.694 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.694 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.715 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.715 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.715 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.720 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.720 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:49.720 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.305 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.305 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.305 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.306 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:09:50.308 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542589743,"pageloadId":"53199f18-414e-42aa-84c1-b1d25a9691e8","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:09:50.308 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542589743,"pageloadId":"53199f18-414e-42aa-84c1-b1d25a9691e8","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:09:50.308 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542589743,"pageloadId":"53199f18-414e-42aa-84c1-b1d25a9691e8","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:09:50.309 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 31 заявки (показани са първите 40).

Освен тях: 9 файла на приложението (js / css / изображения), прекъснати в 13:09:50 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 13:09:47.259 — Framing 'https://accounts.google.com/' violates the following report-only Content Security Policy directive: "frame-ancestors 'self'". The violation has been logged, but no further action has been tak

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като housekeeper на акаунта (qa.housekeeper@hostify-qa.test).
2. Меню: LISTINGS › Units — https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „housekeeper: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. operations › tasks (/app/operations/tasks)
6. operations › housekeepingBoard (/app/operations/housekeepingBoard)
7. operations › taskIssues (/app/operations/taskIssues)
8. operations › myTasks (/app/operations/myTasks)
9. operations › calendar (/app/operations/calendar)
10. operations › taskExpenses (/app/operations/taskExpenses)
11. listingsMenu › listings (/app/listingsMenu/listings)
12. every column has a header and the actions column is the last one
13. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
14. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-6-screenshot.png](./102-role-access-6-screenshot.png)


## Казус 7: maintenanceTechnician: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: maintenanceTechnician: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "person-menu",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_maintenanceTechnician_the_menu_holds_the_role_s_pages_each_opens_without_a_refus__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:10:55.595 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.595 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.595 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.596 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.596 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.596 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.597 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.597 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.597 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.598 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.598 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.598 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.600 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.600 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.600 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.601 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.650 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.650 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.650 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.651 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.651 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.651 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542655474,"pageloadId":"cc1d189d-8597-4637-9f6c-dbec8a60763b","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:10:55.652 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542655474,"pageloadId":"cc1d189d-8597-4637-9f6c-dbec8a60763b","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:10:55.652 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798542655474,"pageloadId":"cc1d189d-8597-4637-9f6c-dbec8a60763b","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:10:55.652 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.652 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:10:55.654 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:10:55.654 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:10:55.654 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:10:55.654 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 9 файла на приложението (js / css / изображения), прекъснати в 13:10:55 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като maintenanceTechnician на акаунта (qa.maintenance.technician@hostify-qa.test).
2. Меню: LISTINGS › Units — https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „maintenanceTechnician: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. operations › tasks (/app/operations/tasks)
6. operations › housekeepingBoard (/app/operations/housekeepingBoard)
7. operations › taskIssues (/app/operations/taskIssues)
8. operations › myTasks (/app/operations/myTasks)
9. operations › calendar (/app/operations/calendar)
10. operations › taskExpenses (/app/operations/taskExpenses)
11. listingsMenu › listings (/app/listingsMenu/listings)
12. every column has a header and the actions column is the last one
13. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
14. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-7-screenshot.png](./102-role-access-7-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
