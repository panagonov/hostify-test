---
title: 1.0.62 — how much AI credit does a document take; can recognition be off for the QA account; do our tests spend credit?
date: 2026-12-08
status: new — a question to the developer (group 9: 604 upload and 605 error reports wait for the answer)
severity: medium
---

## Where

Other features › Documents › Documents › Add document (`/app/ourFeatures/documentManagement/documents/documentUpload`):
„Drop files — each is classified and read automatically“, the panel „Document processing“, the grid's column AI CONFIDENCE.
Settings › AI usage (`/app/ourFeatures/ourSettings/aiUsages`).

## What was seen (read only, 2026-12-08 ~11:05, v1.0.62, the account's administrator)

- `POST /aiCredit/mine`: balance **10 EUR**, topped up 10, **spent 0**, credit line 0, state active since 2026-12-08 08:59 UTC
  („Opening credit“), low balance 2, minimum top-up 10, `qaAccount: true`.
- `POST /aiWork/list` and `POST /aiUsage/summary` for 30 days: **0 AI works, 0 calls, cost 0**.
- Settings › AI assistant: the assistant is off; „Replies to guest reviews“ = **Off** (the field „Publish by itself from
  (stars)“ holds 5, not in effect while Off).

## Questions

1. How much AI credit does ONE uploaded document take (classification + reading of its fields; a PDF of one page / of many
   pages; a photo)? Does a folder upload or a re-check of a document cost again?
2. Can the automatic recognition be switched off for the QA account (`qaAccount`), so that the upload, the categories, the
   files and folders, the contracts and the relations can be tested without AI? Or can a credit for tests be granted to the
   QA account that is never charged?
3. Do our tests spend credit anywhere today? (AI usage shows 0 for 30 days.) Is the „Opening credit“ of 08:59 UTC made by
   the first read of the credit (our look opened Settings › AI usage around then)?
4. Is the 10 EUR opening credit of the QA account charged to anyone when it is used up, or topped up?

Until the answer: no document is uploaded (the QA person, 2026-12-08); 600 (the menu) and 601 (document custom fields,
„AI significant“ off) only.
