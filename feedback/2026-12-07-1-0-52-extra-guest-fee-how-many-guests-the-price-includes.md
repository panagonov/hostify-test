---
title: 1.0.52 — „Extra guest fee“ is never in the quote; how many guests does the price of a listing include?
date: 2026-12-07
status: new — a question to the developer (223 records the quote and claims nothing about it until the answer)
severity: low
---

## Where

Pricing › Base price (`/app/pricing/feeTemplates?feeItemType=accommodation`), the fee item „Extra guest fee“ (`fee-60`,
Type accommodation, `perGuestNight` / `perGuest`), and `POST /api/reservation/quote`. Spec 223.

## What was seen (read only, 2026-12-07)

- A fee template of the Type Accommodation with ONE line „Extra guest fee“ Per guest night 10 € and only our listing saves
  (no −514 any more), and the line is copied into the listing's fees: `accommodation, perGuestNight, 10 €, source manual,
  syncWithTemplate false`.
- The listing (`maxGuests 2`, rate plan `maxOccupancy 2`) quoted for 2 nights: 1 adult → only „Accommodation 2 × 100 = 200“;
  2 adults → the same, no „Extra guest fee“ line; 3 and 4 adults → `notBookable / partyTooLarge`.
- Neither the listing nor its rate plan has a field „guests included in the price“ (only `maxGuests` and `maxOccupancy`).

## Questions

1. From which guest does „Extra guest fee“ charge — over which number, and where is that number set (a field of the listing,
   of the rate plan, of the fee line)?
2. Is it right that a listing with `maxGuests 2` never shows it (2 adults is the most it accepts)?

Until the answer, 223 checks the template's record, its view and the exact copy of the line in the listing's fees, and only
records the quote (the QA person, 2026-12-07: an expectation is written only once the number is understood).
