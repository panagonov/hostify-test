# CLAUDE.md — Hostify QA suite

Guidance for Claude Code in this repository. Rules and pointers only; the detail lives in `docs/`.

This repository is ONE project of its own: the automated QA suite of Hostify, run against the production
application **https://next.hostify.com/app/** (until 2026-12-16: hostify.bioseek.eu; the address lives in ONE place — `qa.config.json`, .env may override it) by the QA person. It is not the Hostify code base — the QA
person has access to this repository only. Nothing here is generated; everything is edited directly.
**Answer the person ONLY in Bulgarian — no exceptions**, including the short messages between steps, the
progress notes and the questions (the QA person, 2026-11-10: never Russian, never English to the person).
Code, comments, file names and documentation stay in English.

**⚠ Never commit, push or `npm run qa:publish` without the person's explicit „да“** (the QA person, 2026-11-17) —
not even a small change. Before each one, show: the files (new, changed, deleted), grouped by kind; the commit
message; whether screenshots are included and whether they were checked for other accounts' data. A change asked
for → show the new list and wait again.

## What the suite is

Numbered Playwright journeys (`tests/e2e/NNN-name.spec.ts`) that open a real browser against production,
in **strict order** with **one worker**: 001 signs in to the platform console as the super administrator,
002 makes the QA account ("QA Automation") and its administrator with the known password of `.env`,
003 signs in as that administrator, 005 / 010 open every page of the menu, 1xx fill the pages in dependency
order (a page that lists records of another entity comes AFTER the spec that creates them). Every page is
checked the way a QA person checks it: untranslated texts, cut elements, low contrast, broken layout,
console errors and warnings, failed API calls — `tests/helpers/probe.ts`, `tests/helpers/console.ts`.
Rules in full: `docs/conventions.md`.

## ⚠ The run rule (the person says what, the agent runs it)

The QA person tells the agent WHAT to run — one spec, a block, or everything; the AGENT runs it, with
`node tools/qa.mjs run …` through Bash (a visible browser by default), never by asking the person to type
commands. The runner takes the spec files ONE BY ONE in number order and the agent relays what it prints:

- before every spec: `пускам тест <NNN-name> — <description>` (the `@qa-description:` line of the spec's
  header, Bulgarian, e.g. „проверка на навбар менюта“ — `npm run qa:lint` requires it);
- after every spec: the verdict — `завърши без грешка` or `N казус(а) за решаване` with their names;
- the issues of the run go into **`reports/issues/<version>/<YYYY-MM-DD HH:mm>/`** (the application's version,
  then the run's start, local time, to the minute — the folders sort by name into time order, newest last): one md per spec with issues (what went
  wrong, how to reproduce, the screenshots copied next to it, the console) and a `README.md` list. That folder
  is what the developers' agent in the Hostify project analyses and fixes — the agent here never fixes the
  application, it reports (a 404 or a 403 behind a page is a finding, not something to explain away).

**Waiting for the person's decision is not a reason to stop (the QA person, 2026-12-08).** While a question waits for her
answer, the agent goes on with other work that does not depend on it (another spec, a look, a note, a helper) and says
what it took up; the work that waits for the answer is left untouched until she replies.

After the run the agent tells the person, in Bulgarian: which specs passed, which have issues and where the
folder is; `npm run qa:publish` commits the folder (with `feedback/`) and pushes it to the developers.

## ⚠ Day and night (the QA person, 2026-12-01 — replaces the order of 2026-11-26)

- **Day, until 18:00**: ONLY writing tests and short trials — as much as a test needs to work (`npx playwright test …`,
  headless). **No official run** (`qa.mjs run`) in the day.
- **Trials ONE BY ONE (the QA person, 2026-12-16)** — never two trials (or a trial and a look that writes) at the same time in the
  same account: they disturb each other (the grids' totals, the person's saved grid search, the „Demo data is ready“ dialog at
  sign-in — the parallel trials of 2026-12-16 failed on exactly these). The next trial starts when the previous one has ended.
- **A test that changes the person's own settings puts them back at its end (the QA person, 2026-12-16)** — a calendar's view
  and day, a grid's search / filters / view, the Calendar's View switches (Prices …): read before, restored in `finally`.
- **Night, from 18:30 until 01:00 by default** (the computer rests after it) — the official runs, headless,
  `caffeinate -i`, each of the first two TWICE:
  1) the specs of the bugs in `bugs/for-verification/` (the developer's fixes);
  2) the new and changed specs of the day;
  3) with the time left — the regression / a share of the full chain (A, B, C in turn).
  If 1) and 2) do not fit twice, the person is told BEFORE the night starts. **01:00 is the DEFAULT, not an absolute
  limit**: a longer night is decided by the person before it starts; what was not run is said in the morning.
- **Morning**: the results of the night (told first: a new version, `git pull`, what passed twice, what failed, the new
  issues), then the commit of what passed twice — only after the person's „да“.
- **Every morning FIRST `git pull` — the developer's changes — before the review of the issues (the QA person, 2026-12-22).**
  The developer answers in the bugs (declined, moved, a spec changed): a review without them judges old questions again (on
  2026-12-22 the review missed the answers of 2026-12-18 about 503 and 228). A conflict in the pull → the QA person is asked
  first; nothing is resolved alone.
- **The runner**: `node tools/qa.mjs run --night --tenant <mode> --headless` does exactly this (`tools/lib/night.mjs`):
  1) + 2) with the base they stand on (001, 002 on a wipe, 003, 100) in number order, as TWO separate runs (pass 1 with
  `--tenant`, pass 2 `continue` — a bug is verified by a second RUN on the same version), then 3) without what already
  ran (`--night-rest`). The day's specs are the changed ones of `git status` in `tests/e2e/` (`--also 330,331` adds
  others). The time is estimated from the earlier runs: when 1) + 2) do not fit twice before `--until` the night does not
  start and says so. `--plan` prints the night and its estimate and runs nothing — shown to the person before the night.
  `qa.mjs stop` stops the night and the run it is in. `--passes 1` runs ONE pass (when the day already ran the first pass
  of the version — the QA person, 2026-12-03). The estimate takes each spec's real time from its last run or trial
  (`.qa/spec-times.json`; a trial records it with `--reporter=line,./reporters/timesReporter.ts`); `--brakes` checks the account READ ONLY after every spec (`tools/brakes.mjs`: an e-mail outside `.test`, a channel command, sync
  activity, an automated message carried out, an automation on our record, a refusal of the message guard, a kind of real demo data
  changed) — a brake stops the run and the night (exit 4); a version released between the two passes stops the night (the QA
  person, 2026-12-21), and so does one released DURING pass 2 (the QA person, 2026-12-31 — the night of 2026-12-30 ran its
  pass 2 on three versions): the night runs pass 2 with `--pin-version <the version of pass 1>`, the version is asked before
  every spec, a spec is not started on another version, a spec during which it changed confirms nothing, and the run stops
  (exit 5; the rest named „непуснати“); an unknown version (the network) stops nothing; 111 never runs without 110 before it — in the night's passes, in the regression (where the runner puts the
  waiting bugs' specs first) and in any run but `--only` (the QA person, 2026-12-04; `night.placeCompanions`).

## ⚠ The bug workflow and the accounts

Every failed check becomes ONE bug file in `bugs/new/` (one per version + signature; seen again = a line, not a
file) with its NUMBER, **`QA-<n>`** — given once by the runner, never changed or reused; the person, the reports and
the developers' commits (`fix(QA-<n>): …`) name a bug by it. The developers' agent fixes and moves it to
`bugs/for-verification/` (or to `bugs/declined/` with the reason); the next run checks those FIRST and moves each to `bugs/verified/` or `bugs/needs-new-fix/`. The run's
full record stays in `reports/issues/<version>/<date time>/`; `bugs/index.html` shows every bug as one page for a
person. A defect the QA person saw by eye goes through `/qa-teach`: the check that is red because of it, run once,
files the bug like any other (no `test.fail()` in this suite). Details and the file format: `docs/bugs.md`.

**A bug is reported only when the TEST is right (the QA person, 2026-12-21).** It matters very much that the tests are right:
a failure caused by the test is never reported as a bug. So in the morning after a run NOT ONE new bug goes to the developers
before it has been looked at:
1. the evidence — the screenshot, the trace, the server's answer: what the test expected and what it saw;
2. FIRST a cause in the test is looked for: the demo data (pages, counts, sorting), a selector, a wait, an assumption of the test;
3. then the release notes — a change they describe is intended, not a bug;
4. a bug of the application ONLY when it shows without the test (a read through the API or a separate look) and it is clear what
   is wrong for the person using it;
5. unsure → „неясно“, not a bug.
Every bug in the morning report carries a short „защо не е от теста“ (why it is not the test's).

**A failure of the NETWORK is not a verdict (the QA person, 2026-12-02).** A check that failed on a timeout or a network
error (Playwright `TimeoutError` / „Timeout … exceeded“, `net::ERR_…`, socket hang up, ECONNRESET / ETIMEDOUT, a gateway
502 / 503 / 504) — not on a wrong value — is „мрежа, не се брои“: it neither confirms nor refutes the bug and NEVER moves it
to `needs-new-fix` (`tools/qa.mjs` → `networkFailure`: the bug stays in `for-verification` with that line). In the morning
the agent names such failures separately from the real issues.

**A fix that is not deployed yet is not a verdict either (the QA person, 2026-12-23).** The developer names a fix's packages in the
bug („Версии: client 1.5.423 …“, „— поправен (client 1.5.423), за проверка“); which ones a version CARRIES is known only from the
changelog (the newest version of each package its releases name up to that version). When the version under test carries an
older one, a failed check is „не се брои — поправката не е в <версията>“ and the bug stays in `for-verification`, never
`needs-new-fix` (`tools/lib/fixes.mjs`, the runner decides it). A package the changelog never names (build-engine, hydra-user …)
decides nothing — such a bug is judged as before.

A fix in spec 300 is verified on an account that holds the data of 100–299, so the suite keeps NUMBERED accounts
(`.qa/tenants.json`, `npm run qa:tenants`), each knowing the spec it reached. Before a run the agent asks the
person what to do with the active account — **wipe** (empty it, chain from the start), **keep** (leave it for
verifications, start a new account) or **continue** (go on in it, no wipe, 002 left out) — and passes
`--tenant <mode>` (and `--account <n>` to return to a kept one). No account ever holds duplicated data: a spec
re-run on an account cleans its own records first.

## ⚠ The version rule (every run knows what it tested)

Every API answer carries the application's `version`; the navbar footer shows it (`v 1.0.3`, a click opens the
change history — `GET /version/changelog`: releases with title, note and commits). The runner asks it before a
run (`.qa/version.json`), 001 checks the footer and the API agree, the run summary records it, and the issues
go under **`reports/issues/<version>/<YYYY-MM-DD HH:mm>/`**.

- **Same version as the last run → the same issue is not news.** An issue repeated from the version's previous
  folder is marked „известен от <папка>“ (its signature: spec, check, first error line, API answers) in the md,
  the README and the console; only „нов“ issues need the developers' eyes. Never report a known issue as new.
- **New version → read `reports/issues/<version>/release-notes.md` first** (the runner writes it once per
  version: this release and every release since the last tested one). The agent names the pages and specs the
  notes touch (menu names, entities, fixes) and runs them first; a known issue of the previous version is
  checked for being fixed. The notes are the map of where to look; their section „Поправени бъгове според
  версията“ lists the `QA-<n>` the release says it fixes (its `fix(QA-<n>)` commits and note lines) — their specs
  run first, and a number there that is not in `bugs/for-verification/` is said to the person.
- **Release notes BEFORE the failures (the QA person, 2026-12-09).** After a run on a new version (or with releases since the
  last read) the agent reads `reports/issues/<version>/release-notes.md` FIRST — every release since the last tested one — and
  only then analyses the failures: a page moved, renamed or removed on purpose (1.0.56: Usage became the super administrator's,
  the second „Owners“ went away) is a test or inventory cause, not a bug. (On 2026-12-08 the notes were not read first: a
  question about Usage went to the developer although the notes answered it, and a blank failure screenshot was taken for the
  app's page.) A failure screenshot is read with the test's steps: it shows the test's `page` at the moment of the failure,
  which may not be the page that failed.
- A run against an unknown version (the API could not be asked) files under `reports/issues/unknown/` and says so.
- **A version released DURING a run** (the QA person, 2026-11-30 — 1.0.43 came out at 13:10 in the middle of one): the
  runner asks the version before and after EVERY spec and writes it in the console, the spec's md and its bugs. A check
  of a bug waiting for verification counts only when **its spec** saw one version before and after itself (the passes
  are counted on that version); **a spec during which the version changed confirms nothing** — neither a pass nor a
  failure of a waiting bug. In the browser the modal „New version of the application“ is closed with its own
  Reload by the fixtures (`tests/helpers/fixtures.ts`), recorded in the report and never counted as an error, with the
  switch's own symptoms around it (ChunkLoadError, a failed /static/ file, 502 / 503 / 504 — `console.ts → markRelease`).

## ⚠ The QA account is a normal account

"QA Automation" is an ordinary customer account that happens to be marked `qaAccount` (the user, 2026-11-05):
billing never suspends it (an expired Trial, unpaid bills) and never charges it, so it switches plans and
features „безнаказано“ — and that is ALL that differs. Rules:

- **Nothing is forced on it.** 002 creates it as the platform creates every account (a Trial) and never sets a
  plan, a feature or a module. A page that needs a plan or a feature is tested by a spec that switches it
  THROUGH THE FORMS (the super administrator's account form, the account's Settings › Billing), checks the
  effect, and may switch it back — every variant is a test, not a precondition.
- **Every role signs in.** Spec 100 creates one person per role through Settings › Users
  (`tests/fixtures/users.ts`: manager, property manager, revenue manager, booking agent, accountant, team
  supervisor, housekeeper; `QA_USERS_PASSWORD`, else the administrator's). `signInAs('<role>')` opens any of
  them; a page spec checks the page from the role that works on it, not only from the administrator.
- **The mark is set, never worked around.** 002 pins `qaAccount` through the API as the super administrator
  (until the build with the field is deployed the server refuses it — 002 records that and goes on; the
  account is then an ordinary Trial that billing suspends on its last day, which is a finding, not a reason
  to touch billing data).
- **Never press „Choose a plan“** (the banner "Your trial has ended. Choose a plan…") **nor anything about the
  plan, the payment or the subscription** — plan pickers, upgrade / subscribe / pay buttons, card or invoice
  payment forms (the QA person, 2026-11-18). The trial of the QA account is set by the QA person by hand; a banner
  about it is reported, never acted on.
- **Never press „Change plan“ in Settings › Billing** (1.0.43: the account's administrator picks a plan, sees what will be
  charged and PAYS — a card or a SEPA debit on file) — nor add a card, a SEPA debit or a billing profile there (the QA
  person, 2026-11-30). The network guard (`tests/helpers/channel-guard.ts`, `BILLING_WRITES`) refuses every such request,
  in the browser and in the API helper: choosePlan, pay, payAll, confirmPayment, chargePending, PayPal, the cards, the
  billing profile's save. The page itself may be opened and looked at by the sweeps.

## ⚠ Channels and plugins: look, never act (the QA person, 2026-11-12)

The booking channels (1.0.11+) and the plugins reach real booking sites and real services. A test only LOOKS at
them and checks whether their buttons are enabled or disabled for the role — by their state (an attribute, enabled /
disabled), **never by a click**. On the channel pages NOTHING is clicked, not even a site tile „to see what it does“,
neither by a test nor by the agent in a look (the QA person, 2026-11-30: on 1.0.42 a click on a tile of Channels ›
Overview sends `POST /partnerEnabled` at once — the plugin is switched on; the guard stopped it). A channel page is
opened by its address. Never:

- connect a real channel (a connect wizard may be opened and looked at, never completed);
- switch a channel to the trial run or to live;
- press Sync now, Full sync, Push update, an import, or Airbnb's opportunities;
- install, configure, switch on or start a plugin.

## ⚠ The AI assistant and AI settings: look, never act (the QA person, 2026-11-17)

Since 1.0.18 the AI assistant (the panel on the right) carries out changes itself, and since 1.0.19 Settings › AI
assistant has automatic modes. A test only LOOKS at them. Never:

- ask the AI assistant to change anything: cancel or change a reservation, set prices or minimum stays, unblock
  dates, add charges, delete records, push to a channel, deactivate a listing, and so on;
- switch on automatic answers, the automatic publishing of review replies, or any other automatic mode in
  Settings › AI assistant;
- create an MCP key (Apps › Hostify MCP) or any other AI agent key.

## ⚠ Process rules and e-mail to guests: never (the QA person, 2026-11-23)

Since 1.0.26 a process rule can send an e-mail to the guest and to written addresses. Never create a process rule
(Settings › Process rules: no New, no "Generate with AI", no save in the builder), and never create anything else
that sends an e-mail to a guest automatically (automated messages, notifications to outside addresses). The pages
may be opened and looked at. A message written by hand is allowed only as the next section says.

## ⚠ Full coverage: what a test may do in the QA account (the QA person, 2026-11-26)

The suite now covers every menu, form and function a person of the QA account can use. The limits:

- **Messages to guests** — only to a guest WE created, with an e-mail `@hostify-qa.test`, chosen explicitly by name.
  Never "to all", never to a guest the suite did not create. Mass messages — only with our guests picked one by one.
- **Automations** — Automated tasks may be switched on and checked. Automated messages, payments, invoicing and the
  other automations: look only, until the QA person decides each one separately.
- **The „Automated Tasks“ app (the QA person, 2026-11-30)** — the only automation app a test may install: through the API,
  `POST /automationApp/install` for `autoTasks` alone, NEVER by a click on a tile of Automations hub (the tiles are not
  clicked at all, like the channels'). Right after it, read only: `/automationApp/state`, the auto task rules, the task
  notification settings, `partnerEnabled` — anything new switched on or created is a STOP. At the end, ALWAYS (in
  `finally`, also when the test failed): `POST /automationApp/uninstall` and the state read back `installed: false`; an
  uninstall that does not go through is a STOP. No other tile, no other app (`tests/helpers/channel-guard.ts` refuses the
  others).
- **Task notifications (the QA person, 2026-11-30)** — Settings of the task notifications are only looked at. The e-mails
  they send when a test assigns, reassigns or cancels a task, or reports an issue, go only to the people of the QA account
  (`@hostify-qa.test`, and „admin (staff)“ `…@staff.invalid`, the support person of our account): accepted.
- **Finance** — invoices, expenses and transactions are created, but NEVER sent and NEVER paid.
- **Excel import of reservations** — allowed, only with our own test file holding our own data.
- **Reservations (the QA person, 2026-11-27)** — at this stage nothing is paid: every function is tested, reservations
  included (made from the Calendar and from Reservations › Add new, their details, Cancel, Alterations, the Excel import,
  the Calendar). A reservation is never deleted (the application refuses) — it is cancelled under the guards of
  `tests/helpers/seed.ts` (ours, Direct, guest `@hostify-qa.test`, nothing paid, automations off). Never: a card payment
  or any other payment, „Choose a plan“, a plugin installed.
- **Billing is not checked (the QA person, 2026-11-30)** — the QA account exists only for the tests and is never charged;
  the amount Settings › Billing shows for the test reservations (a „Next payment“ of minimum fees) is display only. No
  spec opens Settings › Billing before or after its reservations; the page is still only looked at by the sweeps.
- **Absolute, for now: the channels and the AI assistant.** No direct synchronisation with a channel — Sync, Push,
  a mapping, an import from a channel, Connect (since 1.0.32 they really reach the channel; `tests/helpers/channel-guard.ts`
  refuses every such request, in the browser and in the API helper) — and no action of the AI assistant: the AI assistant
  is the ONLY thing that is really charged, so it is forbidden at this stage (Suggest reply, an AI command, Translate,
  Approve / Reject, Test the assistant, a question in its panel); it is tested later, when the QA person decides. Process
  rules are never created.
- **Reporting (group 6; the QA person, 2026-12-01)** — the numbers come from our own stay (3 nights × 100 € = 300 €). Market
  comparison and Registrations / Registered guests: look only (an outside service; the authorities). Reports: a report run
  only as a DRAFT — never Approve, Distribute or Generate (the guard refuses them: `isReportRunAction`). „Generate with AI“
  and the pivot's box „Describe what you want to see“: never (the AI).
- **„Sign in with Google“ (1.0.46/47; the QA person, 2026-12-01)** — never pressed. The network guard
  (`tests/helpers/channel-guard.ts`, `isGoogleSignIn`) lets only the button load (`accounts.google.com/gsi/client`, `/style`,
  `/button`, its font from `fonts.gstatic.com`, and — the QA person, 2026-12-16 — GET only of addresses starting with
  `https://ssl.gstatic.com/_/gsi/`, the button's style and script), Google Fonts by GET and Google Maps by GET (`maps.googleapis.com` — the map,
  its tiles, the address search `/maps/api/place|geocode` — and `maps.gstatic.com`; the listing pages, the wizard 211; the QA
  person, 2026-12-01 evening); every other request to Google, any request to Google that is not a GET, and any write of the
  app's own Google sign-in is a STOP. The button's own logs — `accounts.google.com/gsi/log` and ONLY the exact
  `POST https://play.google.com/log` (sent by the loaded button itself, e.g. when the session's sign-in window opens; the QA
  person, 2026-12-03) — are still blocked, but recorded „блокирана, очаквана“, never a STOP (`isGoogleButtonLog`). Likewise ONLY the exact
  `POST https://maps.googleapis.com/$rpc/google.internal.maps.mapsjs.v1.MapsJsInternalService/GetViewportInfo` (the QA person,
  2026-12-16 — the map of Listings › a listing › Info sends it by itself, 1.0.86): blocked, „блокирана, очаквана“, not a STOP; every
  other non-GET to Google stays a STOP. The frame of the button (QA-577; the QA person, 2026-12-11) likewise: ONLY the console line of EXACTLY the QA-577 text and the
  browser's blocked report to EXACTLY `https://csp.withgoogle.com/csp/frame-ancestors/<hex>` next to it are „блокирана, очаквана“
  in every run (`googleFrameReport`); a new wording widens QA-577 for that wording alone; every other non-GET to Google stays a STOP. Tests sign in with the form (`data-test="login-button"`), never with `login-google`.
- **Apps › API keys and Apps › Webhook subscriptions: forbidden for now, look only (the QA person, 2026-12-03)** — an API key
  is access to the account from outside, a webhook sends the account's data out to an address. No key and no subscription is
  created, edited or tested („Send test“); the pages and their forms are only looked at (a form closed with Cancel). Webhook
  deliveries: look only.
- **Forbidden, said explicitly (the QA person, 2026-12-29)** — never pressed, created or changed; the pages may be opened and
  looked at:
  - Listings › the wizard's „Import from the link“ (it spends AI credit);
  - deleting a listing (the listing's Delete — the platform super administrator's); a listing of ours is archived, never deleted;
  - Owners settings › Fiscal series: look only (the numbering of the account's documents);
  - Settings › Booking sites (the account's public booking site);
  - never an owner or any record that makes a company outside the account „QA Automation“ (the QA person, 2026-12-31 —
    „никога собственик или запис, който прави фирма извън акаунта QA Automation“: since 1.0.29 every owner gets a company of
    its own and an owner contract is an invitation that company accepts; „QA Owner“ waits for the developer's answer,
    `feedback/2026-12-31-1-0-133-questions.md`, 2).
- **Platform admin › Accounts › Remove (1.0.87: erases an account with everything it owns): NEVER (the QA person, 2026-12-16)** —
  the guard refuses it EXPLICITLY (`tests/helpers/channel-guard.ts`, `isAccountRemoval`: a DELETE of an account and any request
  whose path names an account's purge / erase / removal); a try is a STOP.
- **Other features › Settings › Recycle bin (1.0.84; the QA person, 2026-12-15): look only** — never Restore, Delete permanently
  or Empty bin. Restore and Empty are GET requests in the client, so the guard refuses them whatever the method
  (`tests/helpers/channel-guard.ts`, `isRecycleBinAction`); reading the bin is allowed.
- **Settings of the account (the QA person, 2026-12-02)** — a test that changes a setting of the account (500 Account, 501
  Reporting, 509 Formulas and every later one) changes ONLY the approved field. BEFORE the change the WHOLE record is kept
  through the API; in `finally` it is put back THROUGH THE API (never through the form) and read again — a field not back is a
  STOP (what, when, not retried; the QA person told first). `tests/helpers/settings.ts`: `keepSetting` / `restoreSetting` (the
  write back sends only the fields that differ, as the app's own form does — a tenant's plan or status is never written).
  Over a whole run (the QA person, 2026-12-03): the runner keeps a full read-only copy of Account, Reporting and Formulas at
  the start (`.qa/settings-before.json`, `tools/lib/settingsGuard.mjs`) and compares at the end — a difference is a STOP in
  the run's report; nothing is written back automatically.
  (The trial of 500 on 2026-12-02 emptied the account e-mail — not a required field, saved empty — and its `finally`
  through the form never ran: both restored by hand.)
- **No account-wide setting that touches every listing while the account holds listings with channels (the QA person,
  2026-12-29).** A test does not change a setting of the whole account that reaches every listing — fees (a system fee item's
  setting), taxes (a system VAT rate's setting, a tax rule), policies, payment schedules, currencies … — while the account holds
  listings connected to channels (the demo data do). On 1.0.108 spec 203 (the setting of the system Cleaning fee) queued 65
  „Push update“ commands (fees) to Airbnb, Booking.com and Vrbo for the demo listings — refused by the server as demo data, but a
  brake and a STOP (`feedback/2026-12-29-1-0-108-fee-setting-pushes-demo-channels.md`). Such a spec stays in `--skip` until the
  developer answers; a setting scoped to OUR listing alone (a fee template „only our listing“) is not this rule's.
- **Is a record the account's or the platform's? Only by READING (the QA person, 2026-12-08).** Whether an entity is shared by
  the platform (no account) is checked only by reading an EXISTING record through the API: a record of the account carries
  `tid` = the account (e.g. a brand `tid: ["5e7d67c2-…"]`); one without `tid` (fixed ids such as `draft`, `management_agreement`)
  is the platform's. When it cannot be told by reading, the QA person is asked FIRST — no trial record is created to find out.
  (On 2026-12-08 a trial „QA Model probe 1208“ was created in Settings › Data shape to see the Records page: it had no `tid`;
  removed at once — 703 stops until the developer answers.)
- **Other accounts' data: the minimum, only when needed (the QA person, 2026-12-15).** Data of another account — also as the super
  administrator, also by the API — is read only when a question cannot be answered otherwise, and then only the minimum: counts,
  names „QA …“, dates. No other field, no name of another customer, no screenshot, nothing saved or written; nothing of theirs is
  opened in the browser. What was read is said to the QA person in counts.
- **Names and cleanup** — everything created is named „QA …“ and is deleted at the end of its spec; a delete that does
  not go through is a STOP: what (name, id), when, nothing retried, the QA person is told before anything else runs.
  Known leftovers (a listing or a guest the application keeps because of its linked records, a cancelled reservation)
  are named in the report (`.qa/known-leftovers.json`, with the server's reason and the bug) and tried again by 002. A record of
  ours that 002 cannot remove becomes a known leftover the same way — 002 does not stop on it (the QA person, 2026-12-21); a
  person still ACTIVE stays a STOP.
- **„Deleted / archived / cancelled“ only after a read back (the QA person, 2026-12-30).** A record is called deleted
  (изтрит), archived (архивиран) or cancelled (отменен) ONLY after it has been read again through the API and the read
  confirmed it — gone (not found), or in the new status. Without that read it is „опитано, непотвърдено“ (tried, not
  confirmed). This holds for every report to the QA person (a trial, a look, a cleanup done by hand) and for the tests' own
  cleanup (`Seed.cleanup`, 002, a spec's `finally` / `afterEach`): a cleanup counts a record as removed only from the read
  back, never from the answer of the delete alone, nor from a leftover list nobody read. (On 2026-12-30 the agent told the QA
  person that the 410 trial's conversation had been deleted; the delete had been refused for a link and the conversation was
  still there — 002 found it an hour later.)
- **Demo data (the QA person, 2026-12-21)** — the demo data are generated ONCE, by hand, by the QA person; the tests neither
  remove them nor generate them: every request under `/api/demoData` but `GET …/status` is refused by the guard
  (`tests/helpers/channel-guard.ts`, `isDemoDataAction`) — a try is a STOP. 002 only reads their count. The suite sends NO `x-demo-data` header (removed 2026-12-21: under it the server stamped the
  suite's own records `demo: true`). (Since 1.0.92 the
  account — re-created by hand on 2026-12-21, id `5e7d67c2-…` — holds the QA person's demo data next to the suite's „QA …“ records.)

## ⚠ What a good test looks like (the QA person, 2026-11-26)

- **What was saved is checked**: the record is opened again and read through the API — the values are the same.
- **The links**: what was created is seen everywhere it should be (the reservation in the calendar, on the guest, on
  the listing; the revenue in Reporting).
- **Validation**: an empty required field and wrong values are refused.
- **Edit and delete through the form**, not only create.
- **Rights**: which roles create, which only look, which do not see.
- **Exact values**: the data are ours, so the numbers are checked too (3 nights × 100 € = 300 €).
- **A number that is not the expected one is understood first (the QA person, 2026-12-07).** When a trial gives another
  number, first find out WHY — read the records through the API, the documentation, ask the developer (`feedback/`) — and
  only then write the expectation. A test is never changed only to become green: not another fee item, another amount or
  an expectation of 0 picked because it passes. A check that proves nothing (a 0 € a broken record gives as well) is not
  a check.

## ⚠ The goal: „full“ for EVERY function (the QA person, 2026-12-16)

The target level of every function of the application is **full**: the form (an empty one refused, a record saved, read
back through the API, edited, removed), the links to the other records, the rights per role, the exact values.
**„Look only“ stays only where full is forbidden or blocked** — forbidden for now (the sections above), waiting for the
developer (`feedback/`), no access (403) — and ALWAYS with its reason and what is needed for full (the QA person's
permission, the developer's answer or fix). The specs that are „look only“ today are raised to full group by group, each
group proposed first (functions, scenarios) and coded only after the QA person's „да“. The coverage report
(`reports/coverage/`) measures the distance to this goal.

## ⚠ Traces: never in git, never published (the QA person, 2026-11-23)

A Playwright trace (`*_trace.zip`) holds the sign-in requests with the password and every token. Traces never stay on the
Mac (the QA person, 2026-12-03): right after EVERY spec the runner moves that spec's traces to the archive disk
(`QA_ARCHIVE_DIR`, the flash drive — `tools/lib/traces.mjs`: copied, the size checked, only then removed from the Mac),
after it has read their failed requests for the report. **Without the archive disk a run does not start** (nor the night).
At the start of a run whatever an earlier run left on the Mac moves too (`QA_KEEP_TRACES=0`, the default); the runs pinned
in `.qa/keep-traces.json` stay. The Mac still needs 5 GB free before a run. `.gitignore` refuses `*.zip` / `*.trace`;
`qa:publish` copies only screenshots and stops when a trace is staged.

**No token or password in any text (the QA person, 2026-12-04).** A failed API request's error (Playwright's call log)
prints the request's headers — on 2026-12-03 the `Authorization: Bearer …` of the API helper reached the run's report, the
issue md and a bug (QA-644). Now: the API helper rethrows its errors masked (`tests/helpers/secrets.ts`), the reporter and
the runner write every report, issue, bug and `bugs/index.html` through `maskSecrets` (`tools/lib/secrets.mjs`) — a token,
a JWT or a `.env` secret becomes `***`. **Before every commit** the staged files are searched (`node tools/qa.mjs secrets`,
the hook `.githooks/pre-commit` — `git config core.hooksPath .githooks` once per checkout — and `qa:publish`): one found →
STOP, nothing is committed. Tokens already in git history stay (all expired; history is never rewritten).

**Every secret field is masked everywhere (the QA person, 2026-12-17 — a look's request log printed the administrator's password
from a login body).** The value of every field named password, pass, passwd, token (access / refresh / id / auth), secret,
client_secret, apiKey / api_key, authorization (`Bearer …` and `Basic …`), cookie — in requests, answers, the console, reports,
bugs, traces and the terminal — is shown as `***`: `tools/lib/secrets.mjs` and `tests/helpers/secrets.ts` (`maskSecrets`), the
console collector masks every record, the runner pipes Playwright's output through the mask line by line, the traces' tables
hide such keys (`tools/lib/traceNet.mjs`). A trial or a look run by hand pipes its output the same way:
`npx playwright test … 2>&1 | node tools/mask-stream.mjs`. A request log of a look never prints a login body.

**Temporary files of trials are deleted right after use (the QA person, 2026-12-07).** What a trial or a look leaves in the
agent's scratchpad — the trials' output folders, the traces unpacked to read a failure (they hold the passwords and the
tokens), screenshots, scratch copies of the tree, logs — is deleted as soon as it has been read; only the trial scripts
and the short written result of the trials stay. Never leave an unpacked trace behind.

## ⚠ The chain rules (never bend them)

- **Order is data.** A spec may rely only on records of LOWER-numbered specs. `npm run qa:lint` checks the
  names; a new spec takes the next free number of its block (`docs/conventions.md` → Numbering).
- **Data goes in through the forms** in the spec that tests that form — once, in its own spec. Every OTHER group
  prepares what it needs quickly through the API (`tests/helpers/api.ts`), tests, and cleans up after itself, so a
  failure hurts only its own group (the QA person, 2026-11-26). The API is otherwise for counts and verification.
- **Every spec that creates records counts them at its end** against the API and FAILS when the count is
  not the expected one; it registers every record with `rememberCreated` (`tests/helpers/state.ts`).
- **Every run starts clean of the suite's own records.** 002 removes what the previous run created (`tests/helpers/cleanup.ts`:
  the manifest of created records „QA …“, then the known leftovers — never the demo data) and stops when something stays. The QA
  account and its administrator are the only survivors — never delete or rename them, never run against
  another account, never touch records that are not the suite's.
- **Selectors only in page objects** (`tests/helpers/page-objects/`), by `data-test` first; a spec never
  types a CSS class. An element the tests need and that has no `data-test` is a GAP: record it in
  `docs/selectors.md` → Gaps (the developers add it in the Hydra engine), use the documented fallback meanwhile.
- **A test never swallows its own failure**: no `.catch(() => …)` around a locator action or an assertion,
  no `expect` inside an `if` that probes visibility. Allowed: dismissing an optional dialog, cleanup.
- **A defect the QA person shows gets a RED test first** (`/qa-teach`), then the defect goes to the
  developers through the published run (`npm run qa:publish`) — the test is the proof and the regression guard.
- **No credentials in git**: `.env` only (`.env.example` lists the keys). No real e-mails or phones in
  test data — `.test` domains, fictional numbers.

## Where things live

| Path | What |
|---|---|
| `tests/e2e/` | the numbered journeys |
| `tests/helpers/page-objects/` | `BasePage`, `LoginPage`, `Sidebar`, `GridPage` (sort / filter / search per column, create, row link), `FormDrawer`, `ItemPage` (tabs), `PlatformAdminPages` |
| `tests/helpers/` | `env.ts` (.env), `api.ts`, `state.ts` (.qa/state.json + the manifest), `cleanup.ts`, `console.ts`, `probe.ts`, `sweep.ts`, `navigation.ts`, `fixtures.ts` |
| `inventory/navigation.json` | every menu page with route, roles, kind, entity — generated by `npm run inventory` from the Hostify checkout (developers only) |
| `reporters/qaReporter.ts` | `reports/runs/<runId>/summary.md|json`, `status.json`, screenshots |
| `bugs/new|for-verification|verified|needs-new-fix|declined/` | one file per bug, moved between the states — the hand-over to the developers' agent (`docs/bugs.md`) |
| `bugs/index.html` | the same bugs as ONE page for a person (newest first, per state, the steps, the page links, the screenshots inline) — rewritten after every run; `npm run qa:bugs:open` opens it |
| `reports/issues/<version>/<YYYY-MM-DD HH:mm>/` | the record of one run: one md per spec with issues, screenshots, `issues.json`, `README.md`; `reports/issues/<version>/release-notes.md` |
| `reports/published/` | the run summaries the QA person shared (`npm run qa:publish` commits them with `reports/issues/` and `feedback/`, and pushes) |
| `feedback/` | the QA person's notes for the developers and the agent (`npm run qa:feedback "…"`, `/qa-teach`) |
| `tools/qa.mjs` | run (spec by spec, announcing and judging each; `--tenant wipe|keep|continue`) / stop / status / tenants / bugs / summary / publish (`--github`) / feedback / lint |
| `docs/` | `conventions.md`, `selectors.md`, `pages.md`, `reporting.md`, `bugs.md`, `teaching.md` |
| `.claude/skills/` | `qa-run`, `qa-page`, `qa-teach`, `qa-selectors` |

## Commands

```bash
npm run qa:setup                 # once: dependencies + Chromium
npm run qa:run                   # the whole chain, in order
npm run qa:run -- --only 002     # one spec; --from 100 --to 199 a block; a VISIBLE browser by default, --headless for the background
npm run qa:stop · qa:status · qa:summary · qa:report · qa:publish
npm run qa:check                 # tsc + the numbering lint — before every commit
```

The suite needs `.env` with `QA_SUPERADMIN_EMAIL/PASSWORD` and `QA_ADMIN_PASSWORD`. A run is a browser against
PRODUCTION: it creates records in the QA account only, through the same forms a person uses.

## Writing a page spec

Use `/qa-page <pageId>`: it reads `inventory/navigation.json`, the page's grid and form on the live
application, and writes the spec after the template `tests/e2e/110-settings-listing-tags.spec.ts`
(`tests/helpers/checks.ts` holds the shared mechanics) with the checks every page gets — the probe, the grid (every column: sort
ascending and descending, the column filter / search, the total), the create form (fields, tabs, show / hide
logic, defaults, validation), the item page (every tab opens and is probed), and the count at the end.
Then `npm run qa:check` and a run of the new spec alone, then of the chain from the first spec it depends on.

## Skills

- `/qa-run` — run, stop, watch, read and publish a run; what each result means.
- `/qa-page` — write or extend the spec of a menu page.
- `/qa-teach` — the QA person shows what is wrong and the tests missed: a RED test + a feedback note.
- `/qa-selectors` — audit `data-test` coverage of what the tests touch; write the gaps for the engine.

## For the developers (the Hostify side)

The suite tests the deployed client. Missing `data-test` attributes are added in the Hydra engine
(`_build-engine/code-generator-config/client/src/hydra/…`), never patched here; a fallback selector in a page
object is temporary and says so. `npm run inventory -- --project <hostify-desktop>` rebuilds
`inventory/navigation.json` after a menu change. Results and the QA person's notes arrive in
`reports/published/` and `feedback/` of this repository (`git pull`).
