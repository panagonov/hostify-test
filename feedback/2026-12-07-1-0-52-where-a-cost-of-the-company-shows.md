---
title: 1.0.52 — where does a fee template of the Type Cost show (reservation, owner, listing)?
date: 2026-12-07
status: new — a question to the developer (226 records the quote and claims nothing about it until the answer)
severity: low
---

## Where

Pricing › Costs (`/app/pricing/feeTemplates?feeItemType=cost`), the fee item „Booking cost“ (Type cost, `perStay`). Spec 226.

## What was seen (read only, 2026-12-07)

- A fee template of the Type Cost with ONE line „Booking cost“ Per stay 20 € and only our listing saves; the line is copied into
  the listing's fees: `cost, perStay, 20 €, allocation owner, source manual`.
- The guest's quote (`POST /api/reservation/quote`) has no costs section (`lines, subtotal, taxAmount, vatAmount, totalPrice,
  totalWithMarkup …`) and no „Booking cost“ line.
- A reservation record has `channelCommission, transactionFee, managementCommission, payoutPrice, ownerRevenue` — nothing that
  names a cost of a template; the QA account has no owner statement; `/expense`, `/cost`, `/reservationCost` answer 404.

## Questions

1. Where must a cost of a template show — on a reservation of the listing (which field), in the owner's revenue / statement,
   in Reporting?
2. Should the copy in the listing's fees keep following the template after an edit (it is saved with `syncWithTemplate false`)?

Until the answer, 226 checks the template's record, its view and the exact copy of the line in the listing's fees, and only
records the quote.
