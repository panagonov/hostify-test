---
title: QA-565 — how to verify the fix without a click on a channel tile and without switching a channel on
date: 2026-12-05
status: new — waits for the developer (QA-565 is neither automated nor checked by hand: a click on a channel tile is forbidden)
severity: medium
---

## Where

Channels › Overview (`/app/channelManager/channelsHub`) and a channel's page `/app/channelManager/channelApp/<site>`.
Bug: QA-565 (`bugs/for-verification/`), spec 103.

## Why the suite does not verify it

QA-565 shows only when a site tile is clicked: the click opened the channel's page and that page sent `POST /api/partnerEnabled`
at once. On the channel pages nothing is clicked, not even a tile (the QA person, 2026-11-30), so neither a test nor a person of
QA repeats the click on production. Until the question below is answered, the bug stays in `for-verification` and the morning
list names it „чака програмиста“.

## A way that needs no click (for the developer to confirm)

The fix note says the cause was the channel's PAGE: opening `/app/channelManager/channelApp/<site>` switched the channel on
by itself; now a channel that is not switched on shows „<Channel> is not switched on for this account“ with a button
„Switch <Channel> on“. If that is the whole fix, the tile is only a link to that page, and the page can be checked by its
ADDRESS, the way every channel page is opened in this suite:

1. Administrator of QA Automation; the network guard on (`tests/helpers/channel-guard.ts` refuses `POST /partnerEnabled`
   and records any attempt).
2. Open `/app/channelManager/channelApp/airbnb` by its address — no click on Overview.
3. Expected: not one `POST /api/partnerEnabled` (nor any other write) is attempted; the page says „Airbnb is not switched
   on for this account“; the button „Switch Airbnb on“ is visible and is NOT pressed (its state only).
4. Read through the API: `partnerEnabled`, `channelAccount` — still 0 for the account.

## Questions for the developer

1. Does the tile on Overview do anything besides navigating to `/app/channelManager/channelApp/<site>` (a request of its own
   on click)? If it only navigates, the check above covers QA-565 without a click.
2. Can the tile carry its target as an attribute (e.g. `href` or `data-target-route`) so a test reads it by state and never
   clicks?
3. Is a confirmation dialog before „Switch <Channel> on“ planned? (Not pressed by the suite either way.)

When the answers come, the QA person decides whether the check of step 1–4 becomes part of 103.
