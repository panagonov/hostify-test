# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-23_15-43-47 · Приложение: https://next.hostify.com · Версия: 1.0.108
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 2 от 8 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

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
| 17:00:52.388 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_52373_954045&cas=wbS9+Y/GAKM9xNrUDiqJbCqq2TwWmhHqdDnwPQ2QtpA&hl=en` | 400 | 71 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="ErPV_J57-BXdPe9SMN1Z1w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:00:52.388 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_52373_954045&cas=wbS9+Y/GAKM9xNrUDiqJbCqq2TwWmhHqdDnwPQ2QtpA&hl=en` | 400 | 71 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="ErPV_J57-BXdPe9SMN1Z1w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:00:52.388 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_52373_954045&cas=wbS9+Y/GAKM9xNrUDiqJbCqq2TwWmhHqdDnwPQ2QtpA&hl=en` | 400 | 71 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="ErPV_J57-BXdPe9SMN1Z1w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:00:57.551 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.551 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.551 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.551 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.551 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.551 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.568 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:00:57.568 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:00:57.568 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:00:57.568 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:00:57.568 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:00:57.568 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.569 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.570 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.570 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.570 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.571 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.572 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.572 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.572 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.576 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.576 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:57.576 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:58.242 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:58.242 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:58.242 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:00:58.244 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798038057587,"pageloadId":"c06529bf-2ff6-467b-be11-2cb83ca7e880","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 37 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 17:00:58 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 17:00:52.940 — Failed to load resource: the server responded with a status of 400 ()
- 17:00:53.140 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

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
12. operations › housekeepingBoard (/app/operations/housekeepingBoard)
13. every column has a header and the actions column is the last one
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
36. every column has a header and the actions column is the last one
37. reporting › inboxReports (/app/reporting/inboxReports)
38. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
39. every column has a header and the actions column is the last one
40. reporting › channelHealth (/app/reporting/channelHealth)
41. reporting › reportingReviews (/app/reporting/reportingReviews)
42. every column has a header and the actions column is the last one
43. reporting › guestCheckins (/app/reporting/guestCheckins)
44. reporting › checkinGuests (/app/reporting/checkinGuests)
45. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
46. pricing › pricingFees (/app/pricing/pricingFees)
47. every column has a header and the actions column is the last one
48. pricing › pricingTaxes (/app/pricing/pricingTaxes)
49. pricing › pricingExtras (/app/pricing/pricingExtras)
50. every column has a header and the actions column is the last one
51. pricing › pricingCosts (/app/pricing/pricingCosts)
52. every column has a header and the actions column is the last one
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
108. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
109. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
110. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
111. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
112. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
113. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
114. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
115. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
116. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
117. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
118. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
119. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
120. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
121. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
122. every column has a header and the actions column is the last one
123. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
124. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
125. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
126. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
127. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
128. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
129. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
130. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
131. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
132. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
133. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
134. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
135. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
136. settings › reportingSettingsList (/app/settings/reportingSettingsList)
137. settings › companies (/app/settings/companies)
138. settings › contacts (/app/settings/contacts)
139. every column has a header and the actions column is the last one
140. settings › reservationSources (/app/settings/reservationSources)
141. settings › settingsFormulas (/app/settings/settingsFormulas)
142. settings › savedReplies (/app/settings/savedReplies)
143. settings › messagingSettings (/app/settings/messagingSettings)
144. settings › transactionTags (/app/settings/transactionTags)
145. settings › listingTags (/app/settings/listingTags)
146. settings › customFields (/app/settings/customFields)
147. settings › settingsFees (/app/settings/settingsFees)
148. settings › settingsExtras (/app/settings/settingsExtras)
149. settings › settingsTaxes (/app/settings/settingsTaxes)
150. every column has a header and the actions column is the last one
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

_Известен от пуска 2026-12-23 11:36 (същата версия) — не е отстранен._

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

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 70 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:23:56.828 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_436816_725157&cas=lqUsF8uypXiMRfGlvcZVBe3Rj7+GJS1XaUM2neNxm2w&hl=en` | 400 | 72 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="OolQ3Su47wBv3zdC58t2Vw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:23:56.828 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_436816_725157&cas=lqUsF8uypXiMRfGlvcZVBe3Rj7+GJS1XaUM2neNxm2w&hl=en` | 400 | 72 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="OolQ3Su47wBv3zdC58t2Vw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:23:56.828 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_436816_725157&cas=lqUsF8uypXiMRfGlvcZVBe3Rj7+GJS1XaUM2neNxm2w&hl=en` | 400 | 72 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="OolQ3Su47wBv3zdC58t2Vw">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 17:23:59.288 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.288 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.288 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.290 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.290 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.290 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.300 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.301 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.378 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:23:59.380 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798039439183,"pageloadId":"fe11b638-988c-4af6-a16f-10904f257b14","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:23:59.380 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798039439183,"pageloadId":"fe11b638-988c-4af6-a16f-10904f257b14","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:23:59.380 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798039439183,"pageloadId":"fe11b638-988c-4af6-a16f-10904f257b14","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 17:23:59.381 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:23:59.381 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:23:59.381 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 17:23:59.384 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 30 заявки (показани са първите 40).

Освен тях: 48 файла на приложението (js / css / изображения), прекъснати в 17:23:59 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 17:23:57.009 — Failed to load resource: the server responded with a status of 400 ()
- 17:23:57.140 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://next.hostify.com/app/settings/vatRateSettings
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
41. finance › expenses (/app/finance/expenses)
42. finance › costCategories (/app/finance/costCategories)
43. finance › paymentTransactions (/app/finance/paymentTransactions)
44. finance › eInvoiceSubmissions (/app/finance/eInvoiceSubmissions)
45. automations › automationsHub (/app/automations/automationsHub)
46. automations › autoPaymentRules (/app/automations/autoPaymentRules)
47. automations › autoInvoiceRules (/app/automations/autoInvoiceRules)
48. automations › automationRuns (/app/automations/automationRuns)
49. ourFeatures › ourReporting › reportsOverview (/app/ourFeatures/ourReporting/reportsOverview)
50. ourFeatures › ourReporting › reportRuns (/app/ourFeatures/ourReporting/reportRuns)
51. ourFeatures › ourReporting › reportDefinitions (/app/ourFeatures/ourReporting/reportDefinitions)
52. ourFeatures › ownersSettings › vendors (/app/ourFeatures/ownersSettings/vendors)
53. every column has a header and the actions column is the last one
54. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
55. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
56. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
57. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
58. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
59. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
60. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
61. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
62. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
63. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
64. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
65. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
66. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
67. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
68. settings › reportingSettingsList (/app/settings/reportingSettingsList)
69. settings › companies (/app/settings/companies)
70. settings › contacts (/app/settings/contacts)
71. every column has a header and the actions column is the last one
72. settings › reservationSources (/app/settings/reservationSources)
73. settings › transactionTags (/app/settings/transactionTags)
74. settings › customFields (/app/settings/customFields)
75. settings › settingsFees (/app/settings/settingsFees)
76. settings › settingsExtras (/app/settings/settingsExtras)
77. every column has a header and the actions column is the last one
78. settings › settingsTaxes (/app/settings/settingsTaxes)
79. every column has a header and the actions column is the last one
80. settings › vatRates (/app/settings/vatRates)
81. settings › settingsCosts (/app/settings/settingsCosts)
82. every column has a header and the actions column is the last one
83. settings › feeItemSettings (/app/settings/feeItemSettings)
84. settings › vatRateSettings (/app/settings/vatRateSettings)
85. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-screenshot.png](./102-role-access-2-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
