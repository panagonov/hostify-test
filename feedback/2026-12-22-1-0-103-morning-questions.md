# 2026-12-22 — questions of the morning review (1.0.101 → 1.0.103)

Questions, not bugs: the morning review (CLAUDE.md → „A bug is reported only when the TEST is right“) could not tell them.

## 1. The demo data: −12 163 `reservationNight` overnight

`/demoData/status` counted 109 853 demo records on the evening of 2026-12-21 and 97 824 on the morning of 2026-12-22. Per kind
(`<entity>/search?demo=true`) only `reservationNight` fell: 43 565 → 31 402. The kinds of real demo data (listing, reservation,
guest, owner, task, invoice, review, inboxThread, user, listingTag, channelListing, document, calendar) are unchanged. Neither
1.0.102 nor 1.0.103 describes it. **Question:** are past nights pruned (or rebuilt) on purpose? The status also says
`ownData: true` now (it said `false` yesterday) — what does that field mean?

## 2. „QA Issuer“ — the permanent issuer company is gone with the old account

320 (the draft invoice) needs the permanent company „QA Issuer“ the developer created (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md).
The account re-created on 2026-12-21 holds 16 companies, none „QA …“. The suite never creates it. **Request:** create „QA Issuer“
in the new account (or say which company the test should pick). Until then 320 cannot check QA-666 / QA-564 / QA-672.

## 3. Revenue Manager: no Edit on a listing's Rooms

The Revenue Manager role reads `listing: read + update`, its person has `listingScopeMode: all`, yet Listings › a listing ›
Rooms shows no Edit to them (228, 1.0.101); the Manager (`listing: all`) has it. **Question:** is Rooms meant to be edited only
with `listing: all` (the content is not the revenue manager's), or should `update` give Edit?

## 4. Calendar toolbar on two rows with the right panel open

1.0.21: „the toolbar fits on one row … in a narrow window the words give way to icons“. With the demo data the toolbar also holds
„Auto pricing“, „42 listings“ and „Sync 1“, and with the right panel open it wraps to a second row (116, 1.0.101). **Question:** is
the one row still the rule with these controls?

## 5. 221 — an uncaught „Object“ when an empty price is refused (QA-757)

Rates: the empty price is refused by the form, and the page throws an uncaught rejection whose message is only „Object“ (likely the
form's validation result). Nothing is shown to the person. **Question:** is it a defect to fix (an uncaught rejection) or noise?

## 6. Operations calendar › Agenda does not list an all-day event that Week shows (253)

253 creates „QA Meeting …“ for QA Admin, tomorrow (23.12), all day, calendar Meetings. On 1.0.103 Month (with the calendar's
Search), Week and Work Week show it; Agenda (12/23/2026 – 01/22/2027) lists the demo events of 23.12 but not ours — with the
Search filled it says „There are no events in this range“. On 1.0.91 (18.12) Agenda showed it. **Question:** is an all-day event
meant to be left out of Agenda, or is it a defect? (The test stays red on this check until it is clear.)

## 7. Reporting › Overview: how long are „This month“'s figures cached? (402)

402 reads Booked nights of „This month“, makes our 3-night stay (API) and waits up to 7 minutes for +3 (the look of 2026-12-01 saw a
cache of ~4 minutes). On 1.0.103 the first trial (09:00 local) stayed at 377 for 7 minutes; the stay was then cancelled; the second
trial (11:40) started from 380 — the first stay's +3 had come later, and stayed after its cancellation. **Question:** how long is
the Overview cached now, and does a cancellation leave it until the cache ends? (402 waits for the answer; nothing changed in it.)

---

# Answers (developer, 2026-12-22)

Read on production 1.0.105 (GET requests only) and on a local account; the fixes come with the next release after 1.0.105.

1. **The nights: on purpose.** The nights a listing has in the reports are rebuilt every night at 02:30 UTC, and the rebuild removes
   the nights before the listing's start date. The demo listings start later than their oldest demo nights, so 12 163 rows went with
   the first rebuild. All of them were computed on 2026-12-22 at 02:38 UTC. `ownData: true` means the account holds records of its own
   beside the demo ones, here the suite's listings and reservations.
2. **„QA Issuer“: not created yet.** It is a write in production, so the person who runs the project decides it. Until then 320 waits.
3. **Rooms for the Revenue Manager: by design.** `listing: update` of this role covers the seasonal policies only, on the screen and
   on the server; QA-766 is declined for this reason, as QA-723 was. The right expectation in 228 is „no Edit“ for `revenueManager`.
4. **One row is still the rule.** It was a defect, fixed (QA-765). Measured with „Auto pricing“ and „Sync 12“: one row while the
   toolbar is 822 px or wider. With the right panel open that is a window of about 1530 px; a narrower one still takes two rows.
5. **A defect, fixed** (QA-752, QA-757), on every form of the application that had it.
6. **A defect, fixed** (QA-767). It shows when the day is picked in another view and then Agenda is opened: the range began at the
   time of day, after the all-day event's 00:00.
7. **The figures are kept for 5 minutes at most,** and are read again as soon as the nights of a changed stay are computed. On a local
   account a new stay's +3 showed after 0.2 s and its cancellation's −3 after 2.3 s. A cancellation is not meant to wait for anything.
   The more than 7 minutes you saw, and the +3 that stayed after the cancellation, are **not explained**: please keep 402 red, and
   note the reservation's id and the times when it happens again, so the server's log of that stay can be read.

