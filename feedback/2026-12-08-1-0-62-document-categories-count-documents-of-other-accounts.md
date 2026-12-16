---
title: 1.0.62 — Document categories count documents the QA account does not have (48 and 12) — another account's documents?
date: 2026-12-08
status: fixed 2026-12-16 (es_db 1.1.49, server core 1.0.205, build-engine 1.5.486 — QA-703): a count counts what the reader may find
severity: high
---

## Where

Other features › Documents › Document categories (`/app/ourFeatures/documentManagement/documentCategories`), the column
DOCUMENT COUNT.

## What was seen (read only, 2026-12-08, v1.0.62, the account's administrator)

- The grid: **Management agreement — 48 documents**, **Vendor service contract — 12 documents**; every other category 0.
- A click on „48 documents“ opens Documents — empty.
- `GET /documentCategory/search`: `management_agreement` `documentCount: 48`, `vendor_service_contract` `documentCount: 12`; the
  categories carry no tenant (`tenant` empty — platform categories?).
- The QA account has NO document at all: `GET /document/search` count 0 — also with `archived=true`, `archived=_exists`,
  `archived=_not`, `status=_exists`, `status=_not_exists`, `isContract=true`, `category=management_agreement`,
  `category=vendor_service_contract` (and `archived=true` with each); Files and folders, Document relations, Expected documents,
  Error reports: 0. Nothing has ever been uploaded by the suite (no upload — the AI credit question).

## Why it matters

The count most likely includes documents of OTHER accounts — a number from another customer's data shown in ours (management
agreements and vendor contracts of someone else). If the count is meant per account, it is wrong; if the categories are shared,
the count must still be the account's own.

## Questions

1. Where do 48 and 12 come from — which documents (accounts) are counted?
2. Is `documentCount` computed across all accounts for the shared (platform) categories? It must count only the account's own.

600 („Document categories: a category counts the documents of OUR account“) stays red until the count is 0 for an account
without documents.
