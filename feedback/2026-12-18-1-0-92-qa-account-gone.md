---
title: After 1.0.92 the QA account "QA Automation" is gone (account, its administrator and its people)
date: 2026-12-18
status: not a defect — акаунтът е изтрит нарочно от програмиста (1.0.92, чиста база)
severity: blocker
---

## Where

Platform admin › Accounts — the QA account "QA Automation" (id `f2b3ad65-0d9a-4992-929c-3abe4823df98`, marked `qaAccount`).

URL: https://next.hostify.com/app/ (API `https://next.hostify.com/api`)

## What happened (times: Europe/Sofia, 2026-12-18)

- 14:04 — the official run `2026-12-18_14-04-09` started on 1.0.91; the QA administrator signed in and the account's settings
  (Account, Reporting, Formulas) were read through the API.
- 16:34 — 1.0.92 released (`GET /version/changelog`: "A clean start: data updates run with each release, customer migration,
  channel fixes" — "This release starts the platform on a clean database …").
- 16:47 — the run ended (already on 1.0.92); the QA administrator still signed in and the settings read at the end were the
  same as at the start.
- ~17:05 — read-only check before the next run:
  - `POST /api/user/login` as the QA administrator (`qa.admin@hostify-qa.test`, the password unchanged in `.env`):
    HTTP 200, `{"message": "Email or password does not match"}`, no token;
  - as the platform super administrator (signs in normally, the answers carry `version: 1.0.92`):
    - `GET /api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` → `{"error": -3, "code": 204, "message": "Item not found"}`;
    - `GET /api/user/search?email=qa.admin@hostify-qa.test` → no record;
    - no user of `@hostify-qa.test` and no support staff (`…@staff.invalid`) of the account is found;
    - Platform admin's account list (counted only, no other account read): no account named "QA …".

Nothing was created, changed or retried after that; no further requests were sent.

## Expected

A release that "starts on a clean database" keeps the existing customer accounts — or, if the QA account was removed on purpose,
the QA person is told before the release, so that the suite does not run against a missing account.

## Questions for the developer

1. Was the QA account removed on purpose with 1.0.92 (the clean database / customer migration), or is this a defect?
2. Will it come back (restored or migrated), or should the suite create a NEW account through 002 (a new id)?
3. Were other accounts' people or data dropped the same way? (We only counted the accounts; nothing else of theirs was read.)

## What waits on the answer

- The second pass of the run of 2026-12-18 (and the verification of the bugs in `bugs/for-verification/` on 1.0.92).
- Every run: 002 would re-create the account only after the QA person's decision.
