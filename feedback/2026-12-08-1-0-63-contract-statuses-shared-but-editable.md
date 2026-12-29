---
title: 1.0.63 — Contract statuses have no account (no tid) yet offer an Edit form — whose record does a save change?
date: 2026-12-08
status: fixed 2026-12-29 (hydra-documents 1.73.0, build-config 1.0.691) — with the release after 1.0.122
severity: medium
---

## Where

Other features › Documents › Contract statuses (`/app/ourFeatures/documentManagement/contractStatuses`), a row's menu › Edit
(„Edit contract status "Draft"“: Name en / es / fr / pt, Active).

## What was seen (read only, 2026-12-08, v1.0.63, the account's administrator)

- `GET /contractStatus/search`: five records with fixed ids — `draft`, `pending_signature`, `active`, `expired`, `terminated` —
  `denyRemove: true`, `allowStatuses`, `position`, and **no `tid`** (a record of the account carries `tid` = the account, e.g.
  our brand `tid: ["f2b3ad65-…"]`). So they look like the platform's records, shared by every account.
- The row offers Audit log and **Edit**; the form saves Name (en/es/fr/pt) and Active. Nothing was saved by the suite.

## Questions

1. Does a save on this form change the shared record (every account's „Draft“) or make a copy for the account?
2. If the statuses are the platform's, should the account's administrator see an Edit form at all (and an Active switch that
   could switch a stage off for everyone)?

Until the answer 603 only looks: the five stages, the API, the form's validation, Cancel.

## Answer (the developer, 2026-12-29)

1. A save changed the shared record itself and stamped the account's `tid` on it: from then on the stage was that account's,
   and every other account lost it. No copy was made. A real defect, reproduced on the local server.
2. No. With the release after 1.0.122 an account is offered neither Edit nor Remove on a stage without `tid`, the records say so
   (`denyUpdate`, `denyRemove`), and the API refuses the change („Access denied“). Only superAdmin changes them.

The same hole stood behind other records an account only reads (the city night limits, the AI credit, the action log and more): what
a model keeps for superAdmin alone, the server now refuses to everybody else. Two specs follow it: 603 expects a row with
Audit log only, and 504 removes the fiscal series of its own company as superAdmin (an account does not remove a series).
