---
title: A change of an account-wide fee setting queues „Push update“ for every demo channel listing — does anything reach the sites?
date: 2026-12-29
status: new
severity: high
---

## Where

Account "QA Automation" (`5e7d67c2-…`), version 1.0.108 (the brake), read again on 1.0.121. Settings › Fee item settings
(`/app/settings/feeItemSettings`), spec `203-settings-fee-item-settings`. Times: Europe/Sofia (UTC+2).

## What the test did

Spec 203 (the night run of 2026-12-23, 21:45–21:46) went through the form of a setting of the SYSTEM fee „Cleaning fee“: an empty
form refused, a setting saved, read back through the API, edited, removed; the system fee itself unchanged. No channel page was
opened, nothing about a channel was pressed.

## What happened

Right after it, at **21:46:22–23**, the account got **65 channel commands** — the brake of the suite stopped the night after 203
(`channelCommand` 17 → 82):

- `commandType pushUpdate`, `parameters.scope content`, `parameters.sections ["fees"]`, one per channel listing of the demo data;
- 30 Airbnb, 24 Booking.com, 11 Vrbo; every one `demo: true`, on DEMO listings (none of the suite's „QA …“ listings);
- state `queued` at 21:47 (`timeoutAt` 22:01).

Read again on 2026-12-29 (GET only): all 65 are **`failed`**, `errorMessage` „This channel account is demo data: nothing is sent to
the channel.“, `completedAt` set, all changed at once on 2026-12-25 11:11 (UTC 09:11). So — by the server's own words — nothing was
sent. (The 17 older demo commands of 2026-12-21 — 6 `connect`, 11 `reservationAction` — are no longer in the account.)

The 1.0.108 release says „Channels: changes could wait up to several minutes when more than one server was running → they leave
at once“ and „a flat charge marked as included is sent (Booking.com)“ — 203 ran earlier without this.

## Questions for the developer

1. Can a channel command of a DEMO channel account ever reach the real Booking.com / Airbnb / Vrbo — before it is refused with
   „This channel account is demo data“? Why did the refusal come two days later (25.12 11:11), not when the command was taken?
2. Should a change of an account-wide setting (a fee item setting, and likewise taxes, policies, currencies …) queue a Push update
   for the demo listings at all? Can the demo channel accounts be left out of it (or the demo data generated with the channel
   accounts disconnected — the question of `feedback/2026-12-21-1-0-101-demo-channels-and-messages-outbound.md`)?
3. Is there a way for a test to change such a setting WITHOUT any channel command (e.g. a setting the push ignores)?

## What the suite does meanwhile

- Spec 203 is left out of every run (`--skip 100a,320,203`) until the answer.
- A new rule (the QA person, 2026-12-29): a test does not change an account-wide setting that touches every listing (fees, taxes,
  policies, currencies …) while the account holds listings with channels (the demo data) — CLAUDE.md.
