# 102-role-access — права по роли — всяка роля от 100 вижда точно своите страници, отваря ги без 403 и не вижда чуждите; Maintenance technician (1.0.69) — без пари и гости, единиците само за четене

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/102-role-access.spec.ts`
- Казуси: 1 от 8 проверки

## Казус 1: manager: the menu holds the role's pages, each opens without a refusal, the administrator's pages are refused

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [request.failed] net::ERR_CONNECTION_TIMED_OUT @ https://next.hostify.com/app/app-logos/channels/blueground.png
```
- неуспешна заявка: net::ERR_CONNECTION_TIMED_OUT — `/app/app-logos/channels/blueground.png`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `102_manager_the_menu_holds_the_role_s_pages_each_opens_without_a_refusal_the_adminis__trace.zip` · 57 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 21:32:02.771 | GET | `/s/googlesans/v62/4UaRrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iq2vgCI.woff2` | прекъсната (net::ERR_FAILED) | -1 | — | — |
| 21:32:02.771 | GET | `/s/googlesans/v62/4UaRrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iq2vgCI.woff2` | прекъсната (net::ERR_FAILED) | -1 | — | — |
| 21:32:02.771 | GET | `/s/googlesans/v62/4UaRrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iq2vgCI.woff2` | прекъсната (net::ERR_FAILED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.333 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.334 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.334 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:32:05.334 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.334 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:32:05.334 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.334 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 21:32:05.335 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.335 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.335 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.336 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.336 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.336 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.337 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.337 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.337 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.339 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.339 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.339 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.344 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 21:32:05.717 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.717 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.717 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.717 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.717 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.717 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 21:32:05.718 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |

… и още 17 заявки (показани са първите 40).

Освен тях: 45 файла на приложението (js / css / изображения), прекъснати в 21:32:05 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 21:32:02.914 — Access to font at 'https://fonts.gstatic.com/s/googlesans/v62/4UaRrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iq2vgCI.woff2' from origin 'https://accounts.google.com' has been blocked by CORS policy: Request hea
- 21:32:02.919 — Failed to load resource: net::ERR_FAILED
- 21:35:30.878 — Failed to load resource: net::ERR_CONNECTION_TIMED_OUT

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
40. reporting › reportingReviews (/app/reporting/reportingReviews)
41. every column has a header and the actions column is the last one
42. reporting › guestCheckins (/app/reporting/guestCheckins)
43. reporting › checkinGuests (/app/reporting/checkinGuests)
44. pricing › pricingBasePrice (/app/pricing/pricingBasePrice)
45. every column has a header and the actions column is the last one
46. pricing › pricingFees (/app/pricing/pricingFees)
47. pricing › pricingTaxes (/app/pricing/pricingTaxes)
48. every column has a header and the actions column is the last one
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
149. every column has a header and the actions column is the last one
150. settings › settingsTaxes (/app/settings/settingsTaxes)
151. every column has a header and the actions column is the last one
152. settings › vatRates (/app/settings/vatRates)
153. settings › settingsCosts (/app/settings/settingsCosts)
154. every column has a header and the actions column is the last one
155. settings › feeItemSettings (/app/settings/feeItemSettings)
156. settings › vatRateSettings (/app/settings/vatRateSettings)
157. settings › bookingSites (/app/settings/bookingSites)
158. every column has a header and the actions column is the last one
159. settings › listingGroups (/app/settings/listingGroups)
160. settings › syncActivities (/app/settings/syncActivities)
161. the administrator's pages, by their address, show "Page not found" and no data
162. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![102-role-access-1-screenshot.png](./102-role-access-1-screenshot.png)


---

Какво проверява спекът: 102 — every role of the QA account sees its own pages, opens them without a refusal, and is refused the others.
