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
