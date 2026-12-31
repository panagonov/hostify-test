# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-23_19-45-30 · Приложение: https://next.hostify.com · Версия: 1.0.108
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

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 74 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 20:33:37.994 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_817951_789997&cas=W2rHstBHYNf9hXDSAwfFaFZdvhHB8RwcTXvVA4550X4&hl=en` | 400 | 89 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="czNO1nqCVNxguNZfc3OGGQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:33:37.994 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_817951_789997&cas=W2rHstBHYNf9hXDSAwfFaFZdvhHB8RwcTXvVA4550X4&hl=en` | 400 | 89 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="czNO1nqCVNxguNZfc3OGGQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:33:37.994 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_817951_789997&cas=W2rHstBHYNf9hXDSAwfFaFZdvhHB8RwcTXvVA4550X4&hl=en` | 400 | 89 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="czNO1nqCVNxguNZfc3OGGQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:33:40.987 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.987 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.987 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.987 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.987 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.987 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.988 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 20:33:40.988 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 20:33:40.988 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 20:33:40.992 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:33:40.992 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:33:40.992 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:33:40.993 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.993 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.993 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.994 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.994 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.994 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.995 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:40.996 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.000 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.000 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.000 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.467 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.467 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.467 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:33:41.468 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798050821010,"pageloadId":"741cf1ac-5c70-4353-be92-9a17de28f0c3","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 42 файла на приложението (js / css / изображения), прекъснати в 20:33:41 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 20:33:38.243 — Failed to load resource: the server responded with a status of 400 ()
- 20:33:38.396 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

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
47. every column has a header and the actions column is the last one
48. pricing › pricingTaxes (/app/pricing/pricingTaxes)
49. pricing › pricingExtras (/app/pricing/pricingExtras)
50. pricing › pricingCosts (/app/pricing/pricingCosts)
51. every column has a header and the actions column is the last one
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
107. ourFeatures › documentManagement › documents (/app/ourFeatures/documentManagement/documents)
108. ourFeatures › documentManagement › contracts (/app/ourFeatures/documentManagement/contracts)
109. ourFeatures › documentManagement › contractLifecycle (/app/ourFeatures/documentManagement/contractLifecycle)
110. ourFeatures › documentManagement › contractStatuses (/app/ourFeatures/documentManagement/contractStatuses)
111. ourFeatures › documentManagement › documentCategories (/app/ourFeatures/documentManagement/documentCategories)
112. ourFeatures › documentManagement › documentCustomFields (/app/ourFeatures/documentManagement/documentCustomFields)
113. ourFeatures › documentManagement › documentRelations (/app/ourFeatures/documentManagement/documentRelations)
114. ourFeatures › ourSettings › brands (/app/ourFeatures/ourSettings/brands)
115. ourFeatures › ourSettings › inboxAiSettings (/app/ourFeatures/ourSettings/inboxAiSettings)
116. ourFeatures › ourSettings › histories (/app/ourFeatures/ourSettings/histories)
117. ourFeatures › ourSettings › engineHealth (/app/ourFeatures/ourSettings/engineHealth)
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
146. settings › settingsFees (/app/settings/settingsFees)
147. settings › settingsExtras (/app/settings/settingsExtras)
148. settings › settingsTaxes (/app/settings/settingsTaxes)
149. settings › vatRates (/app/settings/vatRates)
150. settings › settingsCosts (/app/settings/settingsCosts)
151. settings › feeItemSettings (/app/settings/feeItemSettings)
152. settings › vatRateSettings (/app/settings/vatRateSettings)
153. settings › bookingSites (/app/settings/bookingSites)
154. settings › listingGroups (/app/settings/listingGroups)
155. settings › syncActivities (/app/settings/syncActivities)
156. the administrator's pages, by their address, show "Page not found" and no data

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

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 20:57:11.312 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_231294_660593&cas=m8/tfQJwiHSoztXdY6k+BS2hfaNkO7+IHluPCL6hQjQ&hl=en` | 400 | 109 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="pkeoh9o8R3DlsgmTo5FF6g">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:57:11.312 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_231294_660593&cas=m8/tfQJwiHSoztXdY6k+BS2hfaNkO7+IHluPCL6hQjQ&hl=en` | 400 | 109 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="pkeoh9o8R3DlsgmTo5FF6g">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:57:11.312 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_231294_660593&cas=m8/tfQJwiHSoztXdY6k+BS2hfaNkO7+IHluPCL6hQjQ&hl=en` | 400 | 109 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="pkeoh9o8R3DlsgmTo5FF6g">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 20:57:14.018 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.018 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.018 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.018 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.018 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.018 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.019 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.020 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.025 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.025 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.025 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.356 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.356 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.356 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 20:57:14.357 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798052234037,"pageloadId":"3b19be0e-ee18-40fa-bec4-4991e2b70f1f","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 20:57:14.357 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798052234037,"pageloadId":"3b19be0e-ee18-40fa-bec4-4991e2b70f1f","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 20:57:14.357 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798052234037,"pageloadId":"3b19be0e-ee18-40fa-bec4-4991e2b70f1f","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 20:57:14.358 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:57:14.358 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:57:14.358 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 20:57:14.362 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 20:57:14 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 20:57:11.548 — Failed to load resource: the server responded with a status of 400 ()
- 20:57:11.678 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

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
23. pricing › pricingFees (/app/pricing/pricingFees)
24. every column has a header and the actions column is the last one
25. pricing › pricingTaxes (/app/pricing/pricingTaxes)
26. every column has a header and the actions column is the last one
27. pricing › pricingExtras (/app/pricing/pricingExtras)
28. pricing › pricingCosts (/app/pricing/pricingCosts)
29. every column has a header and the actions column is the last one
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
56. every column has a header and the actions column is the last one
57. ourFeatures › ownersSettings › printTemplates (/app/ourFeatures/ownersSettings/printTemplates)
58. ourFeatures › ownersSettings › vendorContracts (/app/ourFeatures/ownersSettings/vendorContracts)
59. ourFeatures › ownersSettings › fiscalSeriesList (/app/ourFeatures/ownersSettings/fiscalSeriesList)
60. ourFeatures › ownersSettings › taxJurisdictions (/app/ourFeatures/ownersSettings/taxJurisdictions)
61. ourFeatures › ownersSettings › costCategorySettings (/app/ourFeatures/ownersSettings/costCategorySettings)
62. ourFeatures › ourFinance › creditCards (/app/ourFeatures/ourFinance/creditCards)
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
80. settings › settingsTaxes (/app/settings/settingsTaxes)
81. every column has a header and the actions column is the last one
82. settings › vatRates (/app/settings/vatRates)
83. settings › settingsCosts (/app/settings/settingsCosts)
84. every column has a header and the actions column is the last one
85. settings › feeItemSettings (/app/settings/feeItemSettings)
86. settings › vatRateSettings (/app/settings/vatRateSettings)
87. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-screenshot.png](./102-role-access-2-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
