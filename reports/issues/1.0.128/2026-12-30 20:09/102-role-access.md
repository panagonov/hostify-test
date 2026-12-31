# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-30_20-09-10 · Приложение: https://next.hostify.com · Версия: 1.0.129 → 1.0.130
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 2 от 8 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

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

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 77 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 21:23:32.571 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.571 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.571 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.572 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:23:32.572 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.572 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:23:32.572 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.572 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:23:32.572 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.573 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:23:32.573 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:23:32.573 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.575 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.576 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.580 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.580 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.580 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.997 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:23:32.998 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798658612610,"pageloadId":"df5ef91b-e8b2-460d-9e1d-8e454e7d4948","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 37 заявки (показани са първите 40).

Освен тях: 48 файла на приложението (js / css / изображения), прекъснати в 21:23:33 — презареждане на страницата.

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
49. pricing › pricingExtras (/app/pricing/pricingExtras)
50. every column has a header and the actions column is the last one
51. pricing › pricingCosts (/app/pricing/pricingCosts)
52. pricing › taxRules (/app/pricing/taxRules)
53. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
54. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
55. ownersMenu › owners (/app/ownersMenu/owners)
56. every column has a header and the actions column is the last one
57. ownersMenu › ownerContracts (/app/ownersMenu/ownerContracts)
58. ownersMenu › ownerContractTemplates (/app/ownersMenu/ownerContractTemplates)
59. ownersMenu › ownerPnl (/app/ownersMenu/ownerPnl)
60. ownersMenu › generalLedger (/app/ownersMenu/generalLedger)
61. ownersMenu › ledgerAccounts (/app/ownersMenu/ledgerAccounts)
62. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
63. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
64. finance › invoices (/app/finance/invoices)
65. every column has a header and the actions column is the last one
66. finance › expenses (/app/finance/expenses)
67. finance › costCategories (/app/finance/costCategories)
68. finance › paymentTransactions (/app/finance/paymentTransactions)
69. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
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
99. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
100. every column has a header and the actions column is the last one
101. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
102. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
103. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
104. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
105. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
106. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
107. every column has a header and the actions column is the last one
108. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
109. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
110. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
111. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
112. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
113. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
114. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
115. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
116. every column has a header and the actions column is the last one
117. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
118. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
119. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
120. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
121. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
122. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
123. every column has a header and the actions column is the last one
124. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
125. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
126. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
127. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
128. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
129. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
130. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
131. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
132. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
133. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
134. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
135. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
136. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
137. settings › reportingSettingsList (/app/settings/reportingSettingsList)
138. settings › companies (/app/settings/companies)
139. settings › contacts (/app/settings/contacts)
140. every column has a header and the actions column is the last one
141. settings › reservationSources (/app/settings/reservationSources)
142. settings › settingsFormulas (/app/settings/settingsFormulas)
143. settings › savedReplies (/app/settings/savedReplies)
144. settings › messagingSettings (/app/settings/messagingSettings)
145. settings › transactionTags (/app/settings/transactionTags)
146. settings › listingTags (/app/settings/listingTags)
147. settings › customFields (/app/settings/customFields)
148. settings › settingsFees (/app/settings/settingsFees)
149. settings › settingsExtras (/app/settings/settingsExtras)
150. settings › settingsTaxes (/app/settings/settingsTaxes)
151. settings › vatRates (/app/settings/vatRates)
152. settings › settingsCosts (/app/settings/settingsCosts)
153. settings › feeItemSettings (/app/settings/feeItemSettings)
154. settings › vatRateSettings (/app/settings/vatRateSettings)
155. settings › bookingSites (/app/settings/bookingSites)
156. settings › listingGroups (/app/settings/listingGroups)
157. settings › syncActivities (/app/settings/syncActivities)
158. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


## Казус 2: accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-12-30 16:08 (същата версия) — не е отстранен._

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

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 21:48:02.296 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.296 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.296 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.296 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.296 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.296 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.297 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.297 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.297 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.298 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.299 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.299 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.299 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.307 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.605 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.605 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.605 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.608 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.608 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.608 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.609 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.609 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.609 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.610 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.610 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.610 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:48:02.611 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798660082344,"pageloadId":"9b64903c-683a-40c6-82a3-607b3c21ae62","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 21:48:02.611 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798660082344,"pageloadId":"9b64903c-683a-40c6-82a3-607b3c21ae62","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 21:48:02.611 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798660082344,"pageloadId":"9b64903c-683a-40c6-82a3-607b3c21ae62","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 21:48:02.614 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:48:02.614 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:48:02.614 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:48:02.615 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 21:48:02 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://next.hostify.com/app/settings/vatRateSettings
3. Спек `tests/e2e/102-role-access.spec.ts`, проверка „accountant: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused“ — стъпките:
4. the live menu holds exactly the pages the inventory gives the role
5. multiCalendar (/app/multiCalendar)
6. operations › tasks (/app/operations/tasks)
7. operations › housekeepingBoard (/app/operations/housekeepingBoard)
8. every column has a header and the actions column is the last one
9. operations › calendar (/app/operations/calendar)
10. operations › taskExpenses (/app/operations/taskExpenses)
11. reservationsMenu › reservations (/app/reservationsMenu/reservations)
12. every column has a header and the actions column is the last one
13. reservationsMenu › reservationAlterations (/app/reservationsMenu/reservationAlterations)
14. listingsMenu › listings (/app/listingsMenu/listings)
15. every column has a header and the actions column is the last one
16. listingsMenu › listingUnits (/app/listingsMenu/listingUnits)
17. guests (/app/guests)
18. reporting › reportingOverview (/app/reporting/reportingOverview)
19. reporting › pivotGrid (/app/reporting/pivotGrid)
20. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
21. every column has a header and the actions column is the last one
22. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
23. every column has a header and the actions column is the last one
24. pricing › pricingFees (/app/pricing/pricingFees)
25. pricing › pricingTaxes (/app/pricing/pricingTaxes)
26. pricing › pricingExtras (/app/pricing/pricingExtras)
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
39. ownersMenu › ownerStatementRuns (/app/ownersMenu/ownerStatementRuns)
40. ownersMenu › sepaPayoutBatches (/app/ownersMenu/sepaPayoutBatches)
41. finance › invoices (/app/finance/invoices)
42. every column has a header and the actions column is the last one
43. finance › expenses (/app/finance/expenses)
44. finance › costCategories (/app/finance/costCategories)
45. finance › paymentTransactions (/app/finance/paymentTransactions)
46. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
47. automations › automationsHub (/app/automations/automationsHub)
48. automations › autoPaymentRules (/app/automations/autoPaymentRules)
49. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
50. automations › automationRuns (/app/automations/automationRuns)
51. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
52. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
53. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
54. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
55. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
56. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
57. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
58. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
59. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
60. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
61. every column has a header and the actions column is the last one
62. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
63. every column has a header and the actions column is the last one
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
