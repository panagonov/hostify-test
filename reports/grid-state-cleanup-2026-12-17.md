# Grid state of QA Admin — cleaned 2026-12-17 (1.0.87)

The QA person, 2026-12-17: the grids of QA Admin left by earlier specs with a search / filters / another view are put back to
Default, no search, no filters — with the application's own `PUT /api/gridDecorator`, one view at a time. What each held was
read and kept BEFORE the change (below); read back after. Only records of QA Admin (`userId` 614d3d67…). From now on
`tests/helpers/gridState.ts` puts every grid back at the end of each test.

Two grids of the 15 seen at 10:20 were already clean at 10:50: reservationSource (put back by the guard's trial) and
multiCalendar (no search; its own view).

## Before

| Grid | Active view | Views with a search / filters |
|---|---|---|
| task | Default | Default: „QA Task Look 1216-2259“ |
| feeTemplate | Accommodation | Costs: „QA Extras Template 1215-2202“; Costs: „QA Accommodation Template 1216-1917“; Costs: „QA Accommodation Template 1216-2234“; Extras: „QA Accommodation Template 1216-1917“; Extras: „QA Accommodation Template 1216-2234“; Fees: „QA Accommodation Template 1216-1917“; Fees: „QA Accommodation Template 1216-2234“; Taxes: „QA Accommodation Template 1216-1917“; Taxes: „QA Accommodation Template 1216-2234“ |
| review | Default | Average (3★): „QA Review B 1216-2312“; Cleanliness issues: „QA Review B 1216-2312“; Default: „QA Review B 1216-2312“ + filters {"channel": ["_or", "internal"]}; Excellent (5★): „QA Review A 1216-2312“; Not answered: „QA Review A 1202-1501“; Okay (4★): „QA Review B 1216-2312“ |
| listing | Default | Active listings: „QA G1 Status Listing 1216-2233“; All listings: „QA G1 List 1216-2231“; Archived: „QA G1 Content Listing 1217-1012“; Child listings: „QA G1 List 1216-2231“; Inactive listings: „QA G1 List 1216-2231“; Listed: „QA G1 List 1216-2231“; Unlisted: „QA G1 List 1216-2231“ |
| contact | Default | Agents: „QA Contact Agent 1215-2303“ |
| listingFaq | Default | Default: „QA FAQ: Is parking free?“; Default: „QA FAQ: Is parking free?“ |
| reservationNight | Default | Default: „QA G6 Facts Listing 1215-2241“ |
| taskExpense | Default | Default: „QA Task Expense 1216-0006“ |
| company | Default | Clients: „QA Company 1216-2308“; Default: „QA Company 1216-2308“ |
| kpiDefinition | Default | Default: „QA KPI 1207-2053 edited“ |
| autoTaskRule | Default | Default: „QA Auto Task 1215-2238“ |
| taskIssue | Default | Default: „QA Issue Resolved 1216-0006“ |
| gridCustomField | Listings | — |

## What was written

- task › Default: search cleared — ok
- feeTemplate › Costs: search cleared — ok
- feeTemplate › Costs: search cleared — ok
- feeTemplate › Costs: search cleared — ok
- feeTemplate › Extras: search cleared — ok
- feeTemplate › Extras: search cleared — ok
- feeTemplate › Fees: search cleared — ok
- feeTemplate › Fees: search cleared — ok
- feeTemplate › Taxes: search cleared — ok
- feeTemplate › Taxes: search cleared — ok
- feeTemplate: active Accommodation → Default — ok
- review › Average (3★): search cleared — ok
- review › Cleanliness issues: search cleared — ok
- review › Default: search cleared — ok
- review › Excellent (5★): search cleared — ok
- review › Not answered: search cleared — ok
- review › Okay (4★): search cleared — ok
- listing › Active listings: search cleared — ok
- listing › All listings: search cleared — ok
- listing › Archived: search cleared — ok
- listing › Child listings: search cleared — ok
- listing › Inactive listings: search cleared — ok
- listing › Listed: search cleared — ok
- listing › Unlisted: search cleared — ok
- contact › Agents: search cleared — ok
- listingFaq › Default: search cleared — ok
- listingFaq › Default: search cleared — ok
- reservationNight › Default: search cleared — ok
- taskExpense › Default: search cleared — ok
- company › Clients: search cleared — ok
- company › Default: search cleared — ok
- kpiDefinition › Default: search cleared — ok
- autoTaskRule › Default: search cleared — ok
- taskIssue › Default: search cleared — ok
- gridCustomField: active Listings → Default — ok

## After (read back)

| Grid | Active view | Views with a search / filters |
|---|---|---|
| task | Default | none |
| feeTemplate | Default | none |
| review | Default | none |
| listing | Default | none |
| contact | Default | none |
| listingFaq | Default (52 records, read with every page) | none |
| reservationNight | Default | none |
| taskExpense | Default | none |
| company | Default | none |
| kpiDefinition | Default | none |
| autoTaskRule | Default | none |
| taskIssue | Default | none |
| gridCustomField | Default | none |

listingFaq: the first read of 100 records held only „All“ views; read with every page (231 records: All ×126, Default ×52,
„Learned, to review“ ×53) — every Default active, no search.
