# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-30_16-08-27 · Приложение: https://next.hostify.com · Версия: 1.0.128
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 2 от 8 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: manager: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 10

- Array []
+ Array [
+   "emailTemplates",
+   "emailLogs",
+   "listingFaqs",
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 76 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:16:57.371 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:16:57.371 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.371 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.371 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:16:57.371 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.371 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.371 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:16:57.371 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.371 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.374 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:16:57.374 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:16:57.374 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:16:57.376 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.376 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.376 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.377 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.743 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.744 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.744 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.744 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:16:57.745 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798643817414,"pageloadId":"90fd1ec3-eccf-476c-b5d5-c4ada97cedeb","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 36 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 17:16:57 — презареждане на страницата.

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
31. every column has a header and the actions column is the last one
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
42. every column has a header and the actions column is the last one
43. reporting › reportingReviews (/app/reporting/reportingReviews)
44. every column has a header and the actions column is the last one
45. reporting › guestCheckins (/app/reporting/guestCheckins)
46. reporting › checkinGuests (/app/reporting/checkinGuests)
47. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
48. pricing › pricingFees (/app/pricing/pricingFees)
49. pricing › pricingTaxes (/app/pricing/pricingTaxes)
50. pricing › pricingExtras (/app/pricing/pricingExtras)
51. every column has a header and the actions column is the last one
52. pricing › pricingCosts (/app/pricing/pricingCosts)
53. every column has a header and the actions column is the last one
54. pricing › taxRules (/app/pricing/taxRules)
55. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
56. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
57. ownersMenu › owners (/app/ownersMenu/owners)
58. every column has a header and the actions column is the last one
59. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
60. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
61. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
62. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
63. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
64. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
65. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
66. finance › invoices (/app/finance/invoices)
67. every column has a header and the actions column is the last one
68. finance › expenses (/app/finance/expenses)
69. finance › costCategories (/app/finance/costCategories)
70. finance › paymentTransactions (/app/finance/paymentTransactions)
71. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
72. automations › automationsHub (/app/automations/automationsHub)
73. automations › autoMessageRules (/app/automations/autoMessageRules)
74. automations › autoPaymentRules (/app/automations/autoPaymentRules)
75. automations › autoPricingRules (/app/automations/autoPricingRules)
76. automations › autoTaskRules (/app/automations/autoTaskRules)
77. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
78. automations › massMessages (/app/automations/massMessages)
79. automations › automationRuns (/app/automations/automationRuns)
80. channelManager › channelsHub (/app/channelManager/channelsHub)
81. channelManager › channelAccounts (/app/channelManager/channelAccounts)
82. channelManager › channelConnectWizard (/app/channelManager/channelConnectWizard)
83. channelManager › channelListings (/app/channelManager/channelListings)
84. channelManager › channelProperties (/app/channelManager/channelProperties)
85. channelManager › channelRatePlans (/app/channelManager/channelRatePlans)
86. channelManager › channelListingPromotions (/app/channelManager/channelListingPromotions)
87. channelManager › airbnbOpportunities (/app/channelManager/airbnbOpportunities)
88. channelManager › channelCommands (/app/channelManager/channelCommands)
89. apps › appCenter (/app/apps/appCenter)
90. apps › paymentProcessorAccounts (/app/apps/paymentProcessorAccounts)
91. apps › bookingApiClients (/app/apps/bookingApiClients)
92. apps › checkinFormTemplates (/app/apps/checkinFormTemplates)
93. apps › complianceConnections (/app/apps/complianceConnections)
94. apps › complianceSubmissions (/app/apps/complianceSubmissions)
95. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
96. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
97. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
98. ourFeatures › ourReporting › reportCategories (/app/ourFeatures/ourReporting/reportCategories)
99. ourFeatures › ourReporting › reservationNights (/app/ourFeatures/ourReporting/reservationNights)
100. ourFeatures › ourReporting › kpiDefinitions (/app/ourFeatures/ourReporting/kpiDefinitions)
101. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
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
118. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
119. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
120. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
121. every column has a header and the actions column is the last one
122. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
123. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
124. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
125. every column has a header and the actions column is the last one
126. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
127. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
128. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
129. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
130. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
131. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
132. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
133. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
134. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
135. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
136. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
137. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
138. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
139. settings › reportingSettingsList (/app/settings/reportingSettingsList)
140. settings › companies (/app/settings/companies)
141. settings › contacts (/app/settings/contacts)
142. every column has a header and the actions column is the last one
143. settings › reservationSources (/app/settings/reservationSources)
144. settings › settingsFormulas (/app/settings/settingsFormulas)
145. settings › savedReplies (/app/settings/savedReplies)
146. settings › messagingSettings (/app/settings/messagingSettings)
147. settings › transactionTags (/app/settings/transactionTags)
148. settings › listingTags (/app/settings/listingTags)
149. settings › customFields (/app/settings/customFields)
150. settings › settingsFees (/app/settings/settingsFees)
151. settings › settingsExtras (/app/settings/settingsExtras)
152. settings › settingsTaxes (/app/settings/settingsTaxes)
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


## Казус 2: accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: accountant: nodes of the live menu the inventory does not give the role

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "paymentSchedules",
+ ]
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 77 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:42:11.634 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.634 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.635 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.635 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.635 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.650 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.650 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:11.650 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.016 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.016 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.016 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.019 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.019 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.019 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.025 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.025 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.025 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.034 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.034 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.034 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:42:12.035 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798645331672,"pageloadId":"fe1d3202-1059-40ad-ad5a-9f81b2b2b3d6","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:42:12.035 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798645331672,"pageloadId":"fe1d3202-1059-40ad-ad5a-9f81b2b2b3d6","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:42:12.035 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798645331672,"pageloadId":"fe1d3202-1059-40ad-ad5a-9f81b2b2b3d6","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:42:12.037 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:42:12.037 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:42:12.037 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:42:12.046 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 37 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 17:42:12 — презареждане на страницата.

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
21. every column has a header and the actions column is the last one
22. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
23. every column has a header and the actions column is the last one
24. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
25. pricing › pricingFees (/app/pricing/pricingFees)
26. pricing › pricingTaxes (/app/pricing/pricingTaxes)
27. pricing › pricingExtras (/app/pricing/pricingExtras)
28. every column has a header and the actions column is the last one
29. pricing › pricingCosts (/app/pricing/pricingCosts)
30. pricing › taxRules (/app/pricing/taxRules)
31. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
32. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
33. ownersMenu › owners (/app/ownersMenu/owners)
34. every column has a header and the actions column is the last one
35. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
36. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
37. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
38. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
39. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
40. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
41. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
42. finance › invoices (/app/finance/invoices)
43. every column has a header and the actions column is the last one
44. finance › expenses (/app/finance/expenses)
45. finance › costCategories (/app/finance/costCategories)
46. finance › paymentTransactions (/app/finance/paymentTransactions)
47. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
48. automations › automationsHub (/app/automations/automationsHub)
49. automations › autoPaymentRules (/app/automations/autoPaymentRules)
50. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
51. automations › automationRuns (/app/automations/automationRuns)
52. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
53. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
54. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
55. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
56. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
57. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
58. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
59. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
60. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
61. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
62. every column has a header and the actions column is the last one
63. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
64. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
65. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
66. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
67. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
68. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
69. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
70. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
71. settings › reportingSettingsList (/app/settings/reportingSettingsList)
72. settings › companies (/app/settings/companies)
73. settings › contacts (/app/settings/contacts)
74. every column has a header and the actions column is the last one
75. settings › reservationSources (/app/settings/reservationSources)
76. settings › transactionTags (/app/settings/transactionTags)
77. settings › customFields (/app/settings/customFields)
78. settings › settingsFees (/app/settings/settingsFees)
79. settings › settingsExtras (/app/settings/settingsExtras)
80. every column has a header and the actions column is the last one
81. settings › settingsTaxes (/app/settings/settingsTaxes)
82. every column has a header and the actions column is the last one
83. settings › vatRates (/app/settings/vatRates)
84. settings › settingsCosts (/app/settings/settingsCosts)
85. settings › feeItemSettings (/app/settings/feeItemSettings)
86. settings › vatRateSettings (/app/settings/vatRateSettings)
87. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-screenshot.png](./102-role-access-2-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
