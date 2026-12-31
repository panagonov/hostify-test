# 2026-12-30 — questions of the morning review (1.0.121 → 1.0.123)

Questions, not bugs: the morning review (CLAUDE.md → „A bug is reported only when the TEST is right“) could not tell them, or
they need the developer's side (the inventory).

## 1. The Glass look on production — on purpose, and will it stay?

Between 2026-12-23 21:47 and 2026-12-29 10:41 production switched from Default to Glass for everyone who never chose a look:
the sign-in screen without a person was Default in both passes of 2026-12-23 and Glass on 2026-12-29; QA Admin was Glass already
at 003 (before any spec of ours ran); the platform console stays Default. No spec of ours touches Your menu › Theme (our theme
switch is the header's light / dark only), and no run or trial of ours ran in that window. 1.0.103–1.0.107 describe Glass
(„every account keeps Default“, then „the look the platform is set to“); 1.0.108–1.0.123 say nothing of a switch.
**Question:** was production set to Glass on purpose, and does it stay? The record-page look check of the suite expected Default
(a white page, tabs without a background) and is being taught Glass (QA-786, QA-790, QA-792 declined as test causes).

**Read since (2026-12-30, 1.0.125, read only):** the page marks the look `<html data-ui-variant="glass">`; none of our people carries a
field that names a look (QA Admin has `uiTheme: "light"` — light / dark only; the account has none), so Glass comes from the
platform's setting. The suite's check now follows `data-ui-variant`: Default — a white page, line tabs; Glass — the frosted sheet
`rgba(255, 255, 255, 0.52)`, a white rounded tab, the Glass blue `rgb(11, 92, 208)`. (The earlier remark about Listing tags' tab
colour is withdrawn: that grid has no view tabs, the check compared with the Default reference — in Glass the record and the grids
use the same blue.)

## 2. Calendar Service: the Currency column sorts by the code, the screen shows the sign

800 (Calendar Service, the administrator's grids): the column „Currency“ sorted ascending shows „R$“ before „CHF“, descending
„$“ before „MX$“ — the server sorts by the currency code (BRL < CHF, USD > MXN), the cell shows the sign. For a person the order
looks random. **Question:** should the column sort by what it shows (the sign or the name), or show the code it sorts by? Until
the answer 800 records this column's sort and does not judge it.

## 3. The inventory needs a refresh (102, role access)

`inventory/navigation.json` (generated 2026-12-04) does not know pages the live menu gives the roles on 1.0.121 / 1.0.123:
- **manager:** emailTemplates, emailLogs, listingFaqs, guidebookTemplates, rentalAgreementTemplates, checkinDepositTemplates,
  offices, paymentSchedules;
- **accountant:** paymentSchedules.
No page is missing and none is refused — the live menu holds MORE than the inventory. **Request:** `npm run inventory -- --project
<hostify-desktop>` and push `inventory/navigation.json`. (`person-menu` — the person's menu of Glass at the foot of the bar — is
not a page; the suite now leaves it out like Support and Collapse.)

## 4. For the record: a listing's Delete is the super administrator's (1.0.123)

`DELETE /api/listing` by the account's administrator answers 403 „listing is a platform record — only superAdmin writes it“
(210, 2026-12-29 20:06). That matches the QA person's rule (a listing of ours is archived, never deleted); the suite's cleanup no
longer sends a listing to DELETE — archived listings stay as known leftovers (QA-794 declined as a test cause). Nothing to do —
only so the developer knows why the account keeps our archived „QA …“ listings.

## 5. A past test stay that was never cancelled — how is it put away, and what does a no-show set off?

RES-2026-00032 (ours: Direct, guest `@hostify-qa.test`, 23.12–26.12, 300 €, nothing paid, automations off) stayed **accepted**:
a 402 trial of 2026-12-22 was stopped before its cleanup cancelled it. On 2026-12-30 the cancel was refused: „This stay ended on
2026-12-26 and can no longer be cancelled. A stay that did not take place is marked as a no-show.“ The QA person decided: no
no-show for now; the reservation stays a known leftover; its listing „QA G6 Overview Listing 1222-1048“ was archived (it went
through with the reservation on it). **Questions:**
- How should a past test stay that never took place be put away, so that it does not count in the account's figures?
- What does „no-show“ set off: a fee or a charge, an automation, a message or an e-mail to the guest, a channel update?
(The suite now cleans its stays in an `afterEach`, which runs after a test timeout too, and 002 cancels our accepted stays under
the guards — a stay that already ended is only recorded, never marked no-show.)

## 6. Owner statement runs: can a run be removed, and can it be limited to one listing without touching others?

For a draft statement of our own (decision A of the QA person — a permanent „QA Owner“ of ours, our contract and our listing; a
Statement run with Action „Refresh“ only, never Finalize or Send via email), two questions before the first try:
- Can an owner statement run be removed once it has run (a run of ours, Refresh only), or does it stay in the account for good?
- When a run's scope names ONE listing (Listings) or ONE owner (Owners), does „Refresh“ touch only the statements of that listing /
  owner — never another owner's pending statement of the same period? (The demo account holds pending statements for every
  contract from 2026-10 to 2027-02; none of them may change.)

## 7. Guidebook templates: when does a template reach a place's Guest guide?

A trial of the draft spec 239 (2026-12-30, 1.0.127): „QA Guidebook Link …“ made through the form — type Directions (the first),
English, In use ON, Every place OFF; the row's Edit then named our (inactive) listing A in Places, and the API read A in the
template. `POST /appliance/guideOfPlace` for A did not name the template (its id or its name) within 60 s; the template had no
steps (the form shows none). **Questions:** does a template with no steps reach the guide; does the place have to be active (or
the template of a certain type); and what in the answer of `guideOfPlace` (or in the tab's „Templates“ section) shows that a
template reaches the place? (The account holds no demo guidebook template to compare with.)

## 8. Record payment on a reservation: what the dialog sends, and who is offered the button

Trials of the draft spec 325 (2026-12-30, 1.0.127) on our reservation (Direct, guest `@hostify-qa.test`, 300 €, nothing paid);
every write was refused by the test's guard — nothing was recorded (the API: paid 0, due 300 €). **Unclear, no bug filed:**
- the amount **0** and the amount **−50** both send `POST /paymentTransaction` on OK (the empty amount sends nothing): does the
  server refuse a 0 / negative payment, or is a negative amount meant (a refund)? Should the dialog refuse them itself?
- the amount box keeps a typed text („abc“): is that only shown, or is it sent?
- the **revenue manager** (rights: paymentTransaction read only; the Transactions page is not in the role's menu) sees Record
  payment enabled on the reservation — is the button meant for the role, and would the server refuse the role's payment?
- the **team supervisor** (rights: reservation read; Reservations is in the role's menu) does not open our reservation by its
  address within 30 s — does the role see only the reservations of its own listings (ours is assigned to no one)?

## 9. A removed seasonal period stays „removalRequested“ and keeps its cancellation policy

On 2026-12-16 (1.0.86) a trial of 205 added a seasonal period to our listing „QA G1 Policy Listing 1216-1444“ (Listings › a
listing › Seasonal policy) with our cancellation policy „QA Policy Flex“, then removed the period. The period did not go away: it
stayed **„removalRequested“** (the listing was archived), and the delete of „QA Policy Flex“ was refused for its link to that
period every time, until that account was replaced by the current one on 2026-12-21. (The period's channels were Airbnb and Direct by default; our listing
had no channel.) The seasonal part of 205 was taken out for this reason. **Questions:**
- Why does a removed seasonal period stay „removalRequested“ — what is it waiting for (a channel's answer, a job), and does it
  ever finish on a listing without a channel, or on an archived listing?
- Is a policy linked to a „removalRequested“ period meant to stay undeletable for good? How can it be put away?
(The QA person, 2026-12-30: one trial tomorrow that only PICKS a demo cancellation policy in a seasonal period of our listing,
Direct only, the demo policy read before and after — any change of it is a STOP; our period left „removalRequested“ is recorded
as a known leftover.)

The trial of 2026-12-31 (1.0.133) could not pick a demo policy: the period's „Cancellation policy“ list offers the account's 24
SYSTEM policies (`isSystem: true`, e.g. `<account>_policy_strict`) and none of the 4 demo ones (`listingPolicy-1…4-<account>`,
Flexible / Moderate / Strict / Non-refundable — the same names as four system ones). The save naming the system „Strict“ was
stopped in the browser by the trial's own guard; nothing was written (both trial listings read back: archived, no period; the demo
„Strict“ unchanged). **One more question:** is a seasonal period meant to offer only the system policies, never the account's own
(demo or made by a person)?

The same day the QA person chose the system „Strict“ for one trial (1.0.133, 12:14): the period (01–31.03.2027, Direct only) was
saved through the tab (`PUT /listing`, `seasonalPolicies[0]`, status `scheduled`), read back with the system „Strict“, then removed
through the tab (`PUT /listing` → 200). Read again 3 s later: still there, status **`removalRequested`** — the same as on 16.12,
on a listing with no channel at all. Both „Strict“ policies (system and demo) read whole before, after the save and after the
removal: unchanged. The listing „QA G1 Seasonal Listing 1231-1214“ is archived and kept with its period (a known leftover). The
questions above stand.

## 10. A conversation of ours cannot be removed: its link `hostify-inbox_cycle`

A trial of 410 (Reporting › Inbox reports, 2026-12-30 14:03, 1.0.127) made ONE conversation through the API for our guest
(`@hostify-qa.test`) and our Direct reservation — type Reservation, Open, no message — „QA Inbox Report Thread 1230-1403“. Its
remove was refused for a link: `[{"key":"hostify-inbox_cycle","doc_count":1}]`; 002 tried again at 15:53 (1.0.128) with the same
answer. Nothing was sent to the guest; the reservation is cancelled. **Questions:**
- What is the `inbox_cycle` record of a conversation — when is it made (with the conversation itself, or by the reservation),
  and what does it do?
- How is a test conversation put away — can it be removed with its cycle, or closed / archived so that it does not count in
  Inbox reports and the inbox?
(Until the answer 410 stays a draft — the QA person, 2026-12-30: every run would leave one conversation of ours.)

Read through the API on 2026-12-31 (1.0.133, read only): the link is a record of the entity `inboxCycle` (page `/app/inboxCycles`,
no menu, no role), id `ic-it-_CvVxqIBwwV1_ahLiNOZ-1`, `denyUpdate: true`. The server made it **with the conversation itself**: its
`startedAt` is the conversation's `date_created` to the millisecond (12:03:34.681 UTC), the record itself 132 ms later. It holds
what Inbox reports count — the start (date, hour, weekday, day half), `isReopen: false`, `messagesIn` / `messagesOutAuto` /
`messagesOutManual` (all 0), the listing and the reservation source. The account holds 4 such records: 3 of the demo data and ours.
So every conversation gets its cycle at once, and the cycle keeps the conversation from being removed — also at the trial of
14:03: the conversation was never removed (the agent's report of that afternoon was wrong; corrected the same day). Nothing was
tried on the cycle. The questions above stay: is a cycle meant to be removed with its conversation, and how is a test
conversation put away?
