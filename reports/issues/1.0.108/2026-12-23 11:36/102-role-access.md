# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-23_11-36-32 · Приложение: https://next.hostify.com · Версия: 1.0.108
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

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 74 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 12:59:11.880 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_551831_785033&cas=paeH73Uj+T7SWdFdaFAIG+A5YGW1r2F7UGdevMe54hc&hl=en` | 400 | 99 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="XX3IGJpZhDuxnnTQMS0WaA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 12:59:11.880 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_551831_785033&cas=paeH73Uj+T7SWdFdaFAIG+A5YGW1r2F7UGdevMe54hc&hl=en` | 400 | 99 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="XX3IGJpZhDuxnnTQMS0WaA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 12:59:11.880 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_551831_785033&cas=paeH73Uj+T7SWdFdaFAIG+A5YGW1r2F7UGdevMe54hc&hl=en` | 400 | 99 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="XX3IGJpZhDuxnnTQMS0WaA">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 12:59:14.410 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.410 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.410 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.411 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.411 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:59:14.411 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.411 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:59:14.411 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.411 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 12:59:14.412 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:14.412 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:14.412 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 12:59:14.413 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.413 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.413 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.414 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.414 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.414 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.415 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.416 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.420 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.420 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.420 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.793 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.793 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.793 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 12:59:14.794 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798023554428,"pageloadId":"c4d1fa58-5f44-4c45-a7fd-106c78c82652","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |

… и още 34 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 12:59:14 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 12:59:12.056 — Failed to load resource: the server responded with a status of 400 ()
- 12:59:12.168 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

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
34. every column has a header and the actions column is the last one
35. reporting › inboxReports (/app/reporting/inboxReports)
36. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
37. every column has a header and the actions column is the last one
38. reporting › channelHealth (/app/reporting/channelHealth)
39. every column has a header and the actions column is the last one
40. reporting › reportingReviews (/app/reporting/reportingReviews)
41. every column has a header and the actions column is the last one
42. reporting › guestCheckins (/app/reporting/guestCheckins)
43. reporting › checkinGuests (/app/reporting/checkinGuests)
44. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
45. pricing › pricingFees (/app/pricing/pricingFees)
46. every column has a header and the actions column is the last one
47. pricing › pricingTaxes (/app/pricing/pricingTaxes)
48. every column has a header and the actions column is the last one
49. pricing › pricingExtras (/app/pricing/pricingExtras)
50. every column has a header and the actions column is the last one
51. pricing › pricingCosts (/app/pricing/pricingCosts)
52. pricing › taxRules (/app/pricing/taxRules)
53. ownersMenu › ownerStatements (/app/ownersMenu/ownerStatements)
54. ownersMenu › ownerPayments (/app/ownersMenu/ownerPayments)
55. ownersMenu › owners (/app/ownersMenu/owners)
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
117. ourFeatures › ourSettings › calUpdateLogs (/app/ourFeatures/ourSettings/calUpdateLogs)
118. ourFeatures › ourSettings › changeAnnouncements (/app/ourFeatures/ourSettings/changeAnnouncements)
119. ourFeatures › ourSettings › calendarService › calWarnings (/app/ourFeatures/ourSettings/calendarService/calWarnings)
120. every column has a header and the actions column is the last one
121. ourFeatures › ourSettings › calendarService › icalSubscriptions (/app/ourFeatures/ourSettings/calendarService/icalSubscriptions)
122. ourFeatures › ourSettings › calendarService › icalExportFeeds (/app/ourFeatures/ourSettings/calendarService/icalExportFeeds)
123. ourFeatures › ourSettings › calendarService › availabilityDependencies (/app/ourFeatures/ourSettings/calendarService/availabilityDependencies)
124. ourFeatures › ourSettings › calendarService › pricingDependencies (/app/ourFeatures/ourSettings/calendarService/pricingDependencies)
125. ourFeatures › ourSettings › calendarService › ratePlans (/app/ourFeatures/ourSettings/calendarService/ratePlans)
126. ourFeatures › ourSettings › calendarService › calStretches (/app/ourFeatures/ourSettings/calendarService/calStretches)
127. ourFeatures › ourSettings › calendarService › calReservations (/app/ourFeatures/ourSettings/calendarService/calReservations)
128. ourFeatures › ourSettings › calendarService › deferredWrites (/app/ourFeatures/ourSettings/calendarService/deferredWrites)
129. ourFeatures › ourSettings › calendarService › engineAlerts (/app/ourFeatures/ourSettings/calendarService/engineAlerts)
130. ourFeatures › ourSettings › calendarService › dailyViews (/app/ourFeatures/ourSettings/calendarService/dailyViews)
131. ourFeatures › ourSettings › calendarService › monthlyViews (/app/ourFeatures/ourSettings/calendarService/monthlyViews)
132. ourFeatures › ourSettings › calendarService › websiteStatsList (/app/ourFeatures/ourSettings/calendarService/websiteStatsList)
133. ourFeatures › ourSettings › calendarService › icalBlocks (/app/ourFeatures/ourSettings/calendarService/icalBlocks)
134. settings › reportingSettingsList (/app/settings/reportingSettingsList)
135. settings › companies (/app/settings/companies)
136. settings › contacts (/app/settings/contacts)
137. every column has a header and the actions column is the last one
138. settings › reservationSources (/app/settings/reservationSources)
139. settings › settingsFormulas (/app/settings/settingsFormulas)
140. settings › savedReplies (/app/settings/savedReplies)
141. settings › messagingSettings (/app/settings/messagingSettings)
142. settings › transactionTags (/app/settings/transactionTags)
143. settings › listingTags (/app/settings/listingTags)
144. settings › customFields (/app/settings/customFields)
145. settings › settingsFees (/app/settings/settingsFees)
146. settings › settingsExtras (/app/settings/settingsExtras)
147. settings › settingsTaxes (/app/settings/settingsTaxes)
148. settings › vatRates (/app/settings/vatRates)
149. settings › settingsCosts (/app/settings/settingsCosts)
150. settings › feeItemSettings (/app/settings/feeItemSettings)
151. settings › vatRateSettings (/app/settings/vatRateSettings)
152. settings › bookingSites (/app/settings/bookingSites)
153. settings › listingGroups (/app/settings/listingGroups)
154. settings › syncActivities (/app/settings/syncActivities)
155. the administrator's pages, by their address, show "Page not found" and no data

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

Trace: `102_accountant_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_admi__trace.zip` · 68 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:21:47.760 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_907730_792871&cas=S3UU8T7u28rTIZoh+OEvlD6dympyUnTYVgNIThlKwkw&hl=en` | 400 | 57 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="kzTOJiA54PsaSdZnYotx-w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 13:21:47.760 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_907730_792871&cas=S3UU8T7u28rTIZoh+OEvlD6dympyUnTYVgNIThlKwkw&hl=en` | 400 | 57 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="kzTOJiA54PsaSdZnYotx-w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 13:21:47.760 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_907730_792871&cas=S3UU8T7u28rTIZoh+OEvlD6dympyUnTYVgNIThlKwkw&hl=en` | 400 | 57 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="kzTOJiA54PsaSdZnYotx-w">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 13:21:50.366 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.366 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.366 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.367 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.368 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.369 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.369 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.369 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.370 | GET | `/api/partnerEnabled/search?tenant=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.381 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.381 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.381 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.677 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.677 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.677 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:21:50.678 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798024910411,"pageloadId":"a6d0608d-d6ed-4589-a600-fa32f3bf5da3","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:21:50.678 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:21:50.678 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798024910411,"pageloadId":"a6d0608d-d6ed-4589-a600-fa32f3bf5da3","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:21:50.678 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:21:50.678 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798024910411,"pageloadId":"a6d0608d-d6ed-4589-a600-fa32f3bf5da3","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/dashboards/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 13:21:50.678 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:21:50.679 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |

… и още 28 заявки (показани са първите 40).

Освен тях: 48 файла на приложението (js / css / изображения), прекъснати в 13:21:50 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 13:21:48.004 — Failed to load resource: the server responded with a status of 400 ()
- 13:21:48.133 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като accountant на акаунта (qa.accountant@hostify-qa.test).
2. Меню: SETTINGS › VAT rate settings — https://next.hostify.com/app/settings/vatRateSettings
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
18. reporting › reportingOverview (/app/reporting/reportingOverview)
19. reporting › pivotGrid (/app/reporting/pivotGrid)
20. every column has a header and the actions column is the last one
21. reporting › reportingHousekeeping (/app/reporting/reportingHousekeeping)
22. every column has a header and the actions column is the last one
23. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
24. pricing › pricingFees (/app/pricing/pricingFees)
25. pricing › pricingTaxes (/app/pricing/pricingTaxes)
26. every column has a header and the actions column is the last one
27. pricing › pricingExtras (/app/pricing/pricingExtras)
28. every column has a header and the actions column is the last one
29. pricing › pricingCosts (/app/pricing/pricingCosts)
30. every column has a header and the actions column is the last one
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
86. settings › feeItemSettings (/app/settings/feeItemSettings)
87. settings › vatRateSettings (/app/settings/vatRateSettings)
88. the administrator's pages, by their address, show "Page not found" and no data

**Скрийншоти**

![102-role-access-2-screenshot.png](./102-role-access-2-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
