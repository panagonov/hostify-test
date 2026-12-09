---
title: 1.0.62 — inventory/navigation.json again (Other features › Documents); is the 10 / 6 split of the Documents pages by role intended?
date: 2026-12-08
status: new — a request to the developer (QA-610, 611, 658–661 declined „чака inventory“, like QA-560–563)
severity: medium
---

## Where

Other features › Documents (since 1.0.48): ten pages at `/app/ourFeatures/documentManagement/<id>` — documents,
documentExpectations, documentErrorReports, filesAndFolders, contracts, contractLifecycle, contractStatuses,
documentCategories, documentCustomFields, documentRelations.

## What is wrong in the inventory

`inventory/navigation.json` still gives the old pages: `/app/ourFeatures/ourSettings/documents`, `…/documents/documentUpload`,
`…/ourSettings/documentCustomFields` (Settings), and `documentManagement`, `documentCategories`, `documentRelations` as
super-administrator pages under `/app/moduleAdvanced/…`; Expected documents, Error reports, Files and folders, Contracts,
Contract life-cycle and Contract statuses are not in it. So 010 and 102 look for the node `documents` in Settings and fail
(QA-610, 611 — 010; QA-658 manager, 659 revenue manager, 660 booking agent, 661 accountant — 102).

**Please:** `npm run inventory -- --project <hostify-desktop>` for 1.0.62 and commit `inventory/navigation.json`.

## The roles (live menu, 2026-12-08, v1.0.62)

| Role | Documents pages |
|---|---|
| Administrator, Manager, Accountant | all 10 |
| Revenue manager, Booking agent | 6 — no Contracts, Contract life-cycle, Contract statuses, Document categories |

**Question:** is this split intended? (A booking agent sees Documents, Error reports and Document relations — and a revenue
manager Document custom fields — but not the categories.) The inventory's roles should say the same as the menu.
