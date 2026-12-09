---
title: 1.0.63 — 6 488 change announcements wait for the channels in an account with no channel; Engine Health „Action needed“ with 0 alerts
date: 2026-12-08
status: new — a question to the developer (704 reads the journals only)
severity: medium
---

## Where

Other features › Settings › Engine Health (`/app/ourFeatures/ourSettings/engineHealth`) and Change announcements
(`/app/ourFeatures/ourSettings/changeAnnouncements`).

## What was seen (read only, 2026-12-08, v1.0.63)

- Engine Health: **„Action needed“**; Pending announcements **6 488** — „Change announcements not yet delivered to the channels
  (outbox)“; Oldest pending **11 d 19 h** („Over an hour raises the 'oldest pending over an hour' alert“); Open alerts **0**.
- `GET /engine/health`: `pendingAnnouncements: 6488`, `oldestPendingAt: 2026-11-26T14:19:28Z`, `outboxDepth: 14959`,
  `openAlerts: 0`.
- Change announcements: 6 488, all Pending („Queued“, Attempts 0): Availability changed 3 327, Pricing changed 2 775, Rate plan
  changed 386 — from the suite's own listings and reservations.
- The QA account has **no channel connected** (the suite never connects one).
- Settings › Calendar Service › Distribution permission (read 2026-12-08): the account's one record „Distribution · QA Automation“
  — Publish rates & availability to channels **No**, Publish content to channels **No**, Stopped by Hostify support No. So
  publishing is not even permitted, and still the announcements are queued.

## Questions

1. Why are announcements queued for the channels at all when the account has no channel? Will they ever be delivered or
   dropped?
2. The oldest is 11 days old, but no alert is open — should the „oldest pending over an hour“ alert be open?
3. Is „Action needed“ the right state for an account without channels (a customer would read it as a fault)?

704 never presses „Rebuild derived views“ and never creates a change announcement or a calendar log.
