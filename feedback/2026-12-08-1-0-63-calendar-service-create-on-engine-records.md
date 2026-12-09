---
title: 1.0.63 — Calendar Service offers Create on every page, also for the engine's own records (Daily view, Engine reservations …)
date: 2026-12-08
status: new — a question to the developer (800 only looks; Create is never pressed)
severity: medium
---

## Where

Other features › Settings › Calendar Service — the 15 pages under `/app/ourFeatures/ourSettings/calendarService/`.

## What was seen (read only, 2026-12-08, v1.0.63, the account's administrator)

- Every one of the 15 pages has a Create button, including the pages that hold what the calendar engine derives itself:
  Daily view (278 828 rows), Monthly view (4 835), Calendar values (17), Engine reservations (260), Website stats (381),
  Deferred writes, Engine alerts, Calendar warnings.
- Nothing was created or opened by the suite.

## Questions

1. Should a person of the account be able to create (or edit) these derived records by hand? A hand-made Daily view or
   Engine reservation could disagree with the reservations and the rates it is derived from.
2. If not, should Create be hidden on those pages (and for which roles is Calendar Service meant at all)?

Until the answer 800 only looks: the pages open, the counts against the API, the columns, the roles; Create, iCal and
Distribution permission are never pressed.
