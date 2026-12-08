---
title: 1.0.52 — by which date does POST /review/stats count the reviews (they have no submittedAt), and how to test it without past reservations?
date: 2026-12-05
status: new — 521 is stopped until the answer (the QA person, 2026-12-05)
severity: medium
---

## Where

Reviews › Dashboard (`/app/reviewsMenu/…Dashboard`), Reporting › Reviews; the API `POST /api/review/stats {"channel": "internal"}`
(its answer: `{from, to, channel, period: {count, overall, score, …}}`, `from` = today − 6 months, `to` = now).

## What the suite did

Spec 521 creates two INTERNAL reviews of our own stays through the form (4★ and 3★, our guest `@hostify-qa.test`, Direct, nothing
paid) and reads `POST /review/stats` before and after (a read).

- Trials 2026-12-05 09:45 / 09:51: the stays were in February 2027 (in 60 and 70 days). After both reviews were saved
  (`POST /api/review` 200, `date_created` today), `period.count` stayed **0** for 1.5 minutes (read every 30 s).
- Trials 2026-12-05 11:22 / 11:24: the stays were in the PAST (26–28.10 and 05–07.11.2026, inside the 6 months). Again
  `period.count` **0** after both reviews were saved.
- In all four trials the 4th–5th `POST /review/stats` answered nothing (socket hang up) — always the same call, ~90 s after the
  first.
- The reviews carry no `submittedAt` (the grid sorts by it); only `date_created` / `date_updated`.

## The questions

1. By which date does `/review/stats` put a review in its period — `submittedAt`, the stay's check-out, `date_created`? A review
   made by hand (channel internal) has no `submittedAt`: is it ever counted?
2. Is the answer cached (like Reporting › Overview — QA-655), and for how long?
3. Why does the same call hang up after ~90 s of reading it every 30 s?
4. **How to test it without past reservations?** A reservation whose stay has ended cannot be cancelled („This stay ended on … and
   can no longer be cancelled. A stay that did not take place is marked as a no-show.“, 409, −1219) — the suite never leaves a
   reservation behind, and no-show is not used. Could an internal review be dated (a `submittedAt` the form or the API accepts)
   for a FUTURE stay, or could the stats be asked for a period (`from` / `to`) that holds our reviews?

## What stayed in the account (STOP of 2026-12-05 11:24 — told to the QA person, nothing retried)

The four reservations of the trials with past stays could not be cancelled: RES-2026-00257 (mPODRaIB05zkctHJn6DA),
RES-2026-00258 (nPODRaIB05zkctHJpaA6), RES-2026-00259 (uvOFRaIB05zkctHJBaAb), RES-2026-00260 (vvOFRaIB05zkctHJCaDz) — accepted,
Direct, our guests, 0 paid, `demo: true`. Nothing was deleted, changed or marked no-show. They are known leftovers for 002: its
demo-data wipe removes every record marked `demo: true`, whatever its status (as it removed the issued cost of 27.11).
