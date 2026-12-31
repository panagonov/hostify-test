# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-29_17-36-11 · Приложение: https://next.hostify.com · Версия: 1.0.123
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

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 74 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:50:45.449 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.449 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.449 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.452 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.452 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.452 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.453 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:50:45.453 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:50:45.453 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 18:50:45.454 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:50:45.454 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:50:45.454 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 18:50:45.455 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.455 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.455 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.457 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.460 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.794 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.795 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.795 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.795 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 18:50:45.797 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798563045375,"pageloadId":"4b8149cf-5dbd-4c6a-af29-583d68d696a7","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 18:50:45 — презареждане на страницата.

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
14. every column has a header and the actions column is the last one
15. operations › taskDashboard (/app/operations/taskDashboard)
16. operations › taskIssues (/app/operations/taskIssues)
17. operations › myTasks (/app/operations/myTasks)
18. operations › taskTemplates (/app/operations/taskTemplates)
19. operations › defaultAssignments (/app/operations/defaultAssignments)
20. operations › taskTeams (/app/operations/taskTeams)
21. operations › taskNotificationSettings (/app/operations/taskNotificationSettings)
22. operations › calendar (/app/operations/calendar)
23. operations › taskExpenses (/app/operations/taskExpenses)
24. reservationsMenu › reservations (/app/reservationsMenu/reservations)
25. every column has a header and the actions column is the last one
26. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
27. reservationsMenu › reservationImports (/app/reservationsMenu/reservationImports)
28. listingsMenu › listings (/app/listingsMenu/listings)
29. every column has a header and the actions column is the last one
30. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
31. listingsMenu › listingBuildings (/app/listingsMenu/listingBuildings)
32. listingsMenu › listingLinks (/app/listingsMenu/listingLinks)
33. listingsMenu › listingPolicies (/app/listingsMenu/listingPolicies)
34. guests (/app/guests)
35. reporting › reportingOverview (/app/reporting/reportingOverview)
36. reporting › pivotGrid (/app/reporting/pivotGrid)
37. every column has a header and the actions column is the last one
38. reporting › inboxReports (/app/reporting/inboxReports)
39. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
40. every column has a header and the actions column is the last one
41. reporting › channelHealth (/app/reporting/channelHealth)
42. reporting › reportingReviews (/app/reporting/reportingReviews)
43. every column has a header and the actions column is the last one
44. reporting › guestCheckins (/app/reporting/guestCheckins)
45. reporting › checkinGuests (/app/reporting/checkinGuests)
46. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
47. pricing › pricingFees (/app/pricing/pricingFees)
48. pricing › pricingTaxes (/app/pricing/pricingTaxes)
49. every column has a header and the actions column is the last one
50. pricing › pricingExtras (/app/pricing/pricingExtras)
51. every column has a header and the actions column is the last one
52. pricing › pricingCosts (/app/pricing/pricingCosts)
53. pricing › taxRules (/app/pricing/taxRules)
54. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
55. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
56. ownersMenu › owners (/app/ownersMenu/owners)
57. every column has a header and the actions column is the last one
58. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
59. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
60. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
61. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
62. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
63. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
64. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
65. finance › invoices (/app/finance/invoices)
66. every column has a header and the actions column is the last one
67. finance › expenses (/app/finance/expenses)
68. finance › costCategories (/app/finance/costCategories)
69. finance › paymentTransactions (/app/finance/paymentTransactions)
70. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
71. automations › automationsHub (/app/automations/automationsHub)
72. automations › autoMessageRules (/app/automations/autoMessageRules)
73. automations › autoPaymentRules (/app/automations/autoPaymentRules)
74. automations › autoPricingRules (/app/automations/autoPricingRules)
75. automations › autoTaskRules (/app/automations/autoTaskRules)
76. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
77. automations › massMessages (/app/automations/massMessages)
78. automations › automationRuns (/app/automations/automationRuns)
79. channelManager › channelsHub (/app/channelManager/channelsHub)
80. channelManager › channelAccounts (/app/channelManager/channelAccounts)
81. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
82. channelManager › channelListings (/app/channelManager/channelListings)
83. channelManager › channelProperties (/app/channelManager/channelProperties)
84. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
85. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
86. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
87. channelManager › channelCommands (/app/channelManager/channelCommands)
88. apps › appCenter (/app/apps/appCenter)
89. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
90. apps › bookingApiClients (/app/apps/bookingApiClients)
91. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
92. apps › complianceConnections (/app/apps/complianceConnections)
93. apps › complianceSubmissions (/app/apps/complianceSubmissions)
94. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
95. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
96. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
97. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
98. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
99. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
100. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
101. every column has a header and the actions column is the last one
102. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
103. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
104. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
105. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
106. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
107. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
108. every column has a header and the actions column is the last one
109. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
110. every column has a header and the actions column is the last one
111. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
112. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
113. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
114. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
115. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
116. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
117. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
118. every column has a header and the actions column is the last one
119. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
120. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
121. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
122. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
123. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
124. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
125. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
126. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
127. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
128. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
129. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
130. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
131. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
132. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
133. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
134. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
135. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
136. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
137. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
138. settings › reportingSettingsList (/app/settings/reportingSettingsList)
139. settings › companies (/app/settings/companies)
140. settings › contacts (/app/settings/contacts)
141. every column has a header and the actions column is the last one
142. settings › reservationSources (/app/settings/reservationSources)
143. settings › settingsFormulas (/app/settings/settingsFormulas)
144. settings › savedReplies (/app/settings/savedReplies)
145. settings › messagingSettings (/app/settings/messagingSettings)
146. settings › transactionTags (/app/settings/transactionTags)
147. settings › listingTags (/app/settings/listingTags)
148. settings › customFields (/app/settings/customFields)
149. settings › settingsFees (/app/settings/settingsFees)
150. settings › settingsExtras (/app/settings/settingsExtras)
151. settings › settingsTaxes (/app/settings/settingsTaxes)
152. every column has a header and the actions column is the last one
153. settings › vatRates (/app/settings/vatRates)
154. settings › settingsCosts (/app/settings/settingsCosts)
155. settings › feeItemSettings (/app/settings/feeItemSettings)
156. settings › vatRateSettings (/app/settings/vatRateSettings)
157. settings › bookingSites (/app/settings/bookingSites)
158. settings › listingGroups (/app/settings/listingGroups)
159. settings › syncActivities (/app/settings/syncActivities)
160. the administrator's pages, by their address, show "Page not found" and no data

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
| 19:04:39.198 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.198 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.198 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.200 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.200 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.200 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.202 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:04:39.202 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:04:39.202 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:04:39.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:04:39.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:04:39.204 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:04:39.206 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.206 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.206 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.208 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.208 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.208 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.209 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.209 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.209 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.210 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.210 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.210 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.216 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.216 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.216 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.584 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.584 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.584 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.586 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:04:39.587 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798563879245,"pageloadId":"f1241ddb-a0fa-4411-8bbb-5be4692756fa","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 19:04:39 — презареждане на страницата.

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
27. reporting › reportingReviews (/app/reporting/reportingReviews)
28. every column has a header and the actions column is the last one
29. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
30. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
31. ownersMenu › owners (/app/ownersMenu/owners)
32. every column has a header and the actions column is the last one
33. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
34. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
35. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
36. finance › invoices (/app/finance/invoices)
37. every column has a header and the actions column is the last one
38. finance › expenses (/app/finance/expenses)
39. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
40. automations › automationsHub (/app/automations/automationsHub)
41. automations › autoMessageRules (/app/automations/autoMessageRules)
42. automations › autoPaymentRules (/app/automations/autoPaymentRules)
43. automations › autoPricingRules (/app/automations/autoPricingRules)
44. automations › autoTaskRules (/app/automations/autoTaskRules)
45. automations › massMessages (/app/automations/massMessages)
46. automations › automationRuns (/app/automations/automationRuns)
47. channelManager › channelsHub (/app/channelManager/channelsHub)
48. channelManager › channelAccounts (/app/channelManager/channelAccounts)
49. channelManager › channelListings (/app/channelManager/channelListings)
50. channelManager › channelProperties (/app/channelManager/channelProperties)
51. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
52. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
53. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
54. channelManager › channelCommands (/app/channelManager/channelCommands)
55. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
56. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
57. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
58. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
59. every column has a header and the actions column is the last one
60. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
61. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
62. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
63. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
64. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
65. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
66. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
67. every column has a header and the actions column is the last one
68. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
69. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
70. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
71. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
72. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
73. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
74. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
75. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
76. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
77. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
78. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
79. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
80. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
81. settings › reportingSettingsList (/app/settings/reportingSettingsList)
82. settings › contacts (/app/settings/contacts)
83. every column has a header and the actions column is the last one
84. settings › reservationSources (/app/settings/reservationSources)
85. settings › savedReplies (/app/settings/savedReplies)
86. settings › transactionTags (/app/settings/transactionTags)
87. settings › customFields (/app/settings/customFields)
88. settings › syncActivities (/app/settings/syncActivities)
89. the administrator's pages, by their address, show "Page not found" and no data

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

Trace: `102_bookingAgent_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_ad__trace.zip` · 76 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:12:18.758 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.758 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.758 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.759 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:12:18.759 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.759 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:12:18.759 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.759 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:12:18.759 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.760 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:12:18.760 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:12:18.760 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:12:18.761 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.761 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.761 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.762 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.762 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.762 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.763 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.766 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.766 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:18.766 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.136 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.136 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.136 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.137 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.137 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.137 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.138 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:12:19.139 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798564338803,"pageloadId":"1eca867a-1ead-4762-85d1-cf2d74cec04c","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 36 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 19:12:19 — презареждане на страницата.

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
42. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
43. every column has a header and the actions column is the last one
44. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
45. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
46. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
47. every column has a header and the actions column is the last one
48. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
49. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
50. every column has a header and the actions column is the last one
51. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
52. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
53. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
54. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
55. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
56. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
57. settings › contacts (/app/settings/contacts)
58. every column has a header and the actions column is the last one
59. settings › reservationSources (/app/settings/reservationSources)
60. settings › savedReplies (/app/settings/savedReplies)
61. settings › transactionTags (/app/settings/transactionTags)
62. settings › customFields (/app/settings/customFields)
63. settings › syncActivities (/app/settings/syncActivities)
64. the administrator's pages, by their address, show "Page not found" and no data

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
| 19:17:56.118 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.118 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.118 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.119 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.120 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.120 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.120 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.121 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.125 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.125 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.125 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.486 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.486 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.486 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.487 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798564676162,"pageloadId":"4adc47f3-1a06-448c-89fc-c09b720bda42","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798564676162,"pageloadId":"4adc47f3-1a06-448c-89fc-c09b720bda42","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798564676162,"pageloadId":"4adc47f3-1a06-448c-89fc-c09b720bda42","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:17:56.488 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:17:56.490 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:56.490 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:56.490 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:17:56.490 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 19:17:56 — презареждане на страницата.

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
19. reporting › reportingOverview (/app/reporting/reportingOverview)
20. reporting › pivotGrid (/app/reporting/pivotGrid)
21. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
22. every column has a header and the actions column is the last one
23. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
24. pricing › pricingFees (/app/pricing/pricingFees)
25. pricing › pricingTaxes (/app/pricing/pricingTaxes)
26. pricing › pricingExtras (/app/pricing/pricingExtras)
27. pricing › pricingCosts (/app/pricing/pricingCosts)
28. pricing › taxRules (/app/pricing/taxRules)
29. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
30. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
31. ownersMenu › owners (/app/ownersMenu/owners)
32. every column has a header and the actions column is the last one
33. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
34. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
35. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
36. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
37. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
38. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
39. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
40. finance › invoices (/app/finance/invoices)
41. every column has a header and the actions column is the last one
42. finance › expenses (/app/finance/expenses)
43. finance › costCategories (/app/finance/costCategories)
44. finance › paymentTransactions (/app/finance/paymentTransactions)
45. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
46. automations › automationsHub (/app/automations/automationsHub)
47. automations › autoPaymentRules (/app/automations/autoPaymentRules)
48. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
49. automations › automationRuns (/app/automations/automationRuns)
50. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
51. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
52. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
53. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
54. every column has a header and the actions column is the last one
55. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
56. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
57. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
58. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
59. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
60. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
61. every column has a header and the actions column is the last one
62. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
63. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
64. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
65. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
66. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
67. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
68. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
69. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
70. settings › reportingSettingsList (/app/settings/reportingSettingsList)
71. settings › companies (/app/settings/companies)
72. settings › contacts (/app/settings/contacts)
73. every column has a header and the actions column is the last one
74. settings › reservationSources (/app/settings/reservationSources)
75. settings › transactionTags (/app/settings/transactionTags)
76. settings › customFields (/app/settings/customFields)
77. settings › settingsFees (/app/settings/settingsFees)
78. settings › settingsExtras (/app/settings/settingsExtras)
79. settings › settingsTaxes (/app/settings/settingsTaxes)
80. every column has a header and the actions column is the last one
81. settings › vatRates (/app/settings/vatRates)
82. settings › settingsCosts (/app/settings/settingsCosts)
83. every column has a header and the actions column is the last one
84. settings › feeItemSettings (/app/settings/feeItemSettings)
85. settings › vatRateSettings (/app/settings/vatRateSettings)
86. the administrator's pages, by their address, show "Page not found" and no data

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
| 19:25:26.815 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.815 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.815 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.817 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.818 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.819 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.819 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.819 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.828 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.828 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:26.828 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.127 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.127 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.127 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.132 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.132 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.132 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.134 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:25:27.135 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565126865,"pageloadId":"b3c7ec59-d2e2-459a-bdc1-cf1bd097a063","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:25:27.135 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565126865,"pageloadId":"b3c7ec59-d2e2-459a-bdc1-cf1bd097a063","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:25:27.135 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565126865,"pageloadId":"b3c7ec59-d2e2-459a-bdc1-cf1bd097a063","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:25:27.136 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:25:27.136 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:25:27.136 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:25:27.138 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 9 файла на приложението (js / css / изображения), прекъснати в 19:25:27 — презареждане на страницата.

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

Trace: `102_housekeeper_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adm__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:27:14.223 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.223 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.223 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.230 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.230 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.230 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.246 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.246 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.246 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.255 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.261 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.261 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.261 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.274 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.274 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.274 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.286 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.286 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.286 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.322 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.323 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.323 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.323 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.337 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.337 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.337 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.346 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.346 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.346 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:14.353 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565234343,"pageloadId":"4a3c36f1-b449-49bd-817d-fca7708eb86d","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:27:14.353 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565234343,"pageloadId":"4a3c36f1-b449-49bd-817d-fca7708eb86d","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:27:14.353 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565234343,"pageloadId":"4a3c36f1-b449-49bd-817d-fca7708eb86d","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:27:14.360 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:27:14.360 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:27:14.360 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:27:14.376 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 9 файла на приложението (js / css / изображения), прекъснати в 19:27:14 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като housekeeper на акаунта (qa.housekeeper@hostify-qa.test).
2. Меню: LISTINGS › Units — https://next.hostify.com/app/listingsMenu/listingUnits
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „housekeeper: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. operations › tasks (/app/operations/tasks)
6. every column has a header and the actions column is the last one
7. operations › housekeepingBoard (/app/operations/housekeepingBoard)
8. every column has a header and the actions column is the last one
9. operations › taskIssues (/app/operations/taskIssues)
10. operations › myTasks (/app/operations/myTasks)
11. operations › calendar (/app/operations/calendar)
12. operations › taskExpenses (/app/operations/taskExpenses)
13. listingsMenu › listings (/app/listingsMenu/listings)
14. every column has a header and the actions column is the last one
15. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
16. the administrator's pages, by their address, show "Page not found" and no data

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
| 19:28:32.501 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.501 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.501 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.502 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.503 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.505 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.505 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.505 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.506 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.506 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.506 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.795 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.796 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:28:32.797 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565312545,"pageloadId":"f8b0b991-6744-4e8f-8c62-c68a8bcc5886","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:28:32.797 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565312545,"pageloadId":"f8b0b991-6744-4e8f-8c62-c68a8bcc5886","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:28:32.797 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798565312545,"pageloadId":"f8b0b991-6744-4e8f-8c62-c68a8bcc5886","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/operations/tasks/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 19:28:32.798 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:28:32.798 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:28:32.798 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:28:32.802 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 6 файла на приложението (js / css / изображения), прекъснати в 19:28:32 — презареждане на страницата.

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
