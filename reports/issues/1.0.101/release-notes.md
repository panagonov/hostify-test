# Версия 1.0.101 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.91
- Прочетено от GET /version/changelog на 2026-12-21T15:09:17.822Z

## 1.0.101 — API keys read a guest's personal data only when given it; an update switches version at once (2026-12-21)

An API key now reads a guest's personal data only when the key was given that kind of data on purpose. "Full access" and "Read only" no longer include it. This protects your guests if a key is ever leaked: a key that was made for prices or for the calendar cannot be used to read phone numbers, e-mail addresses or documents. An update of the application now switches to the new version at once, and the release page shows it copy by copy.

What changes for the keys you already have — from this release, at once:
- A key you created (Full access or Read only) answers a guest by first name only. The guest's full name, phone, e-mail address, personal documents, check-in link and the property's access codes come back empty until you give the key the kinds it needs. An integration that reads guests' contacts needs one visit to its key (below).
- Your account's own key ("Account API Key") keeps reading guest names and property access codes, and nothing else of a guest. It cannot be given more: create a separate key for an integration that needs phones, e-mail addresses, documents or check-in links.
- A key of an app from the App Center reads what Hostify gave that app; you do not change it.
- The key of your booking site is not changed: it serves a guest their own stay.

New and changed:
- Apps › API keys › a key › Guest data: six kinds, each a tick — Guest names, Guest phones, Guest emails, Guest personal documents, Guest check-in links, Property access codes — with what each one opens. Tick only what the integration needs.
- Apps › API keys: the column "Guest data" says what every key reads of a guest. A key's page and an app's key card in the App Center say the same.
- Settings › Custom fields, Settings › Data shape: a field of a listing, a reservation or a guest can be marked with a "Data category" — guest phone, guest e-mail, guest personal document, guest check-in link, property access code. An API key then reads the field's values only with the right of that kind. A field that holds none of these stays "No special data" and is read as before.
- Webhooks follow the key that created the subscription: a delivery leaves out the guest data that key does not read. A subscription made in the application reads as the account's own key.
- The calendar API names a guest by first name unless the key has "Guest names".
- A list of guests can be filtered by e-mail address only by a key with "Guest emails".
- The API key form no longer offers what cannot be saved: "App scoped" keys are made on the app's page, a new key starts active, and a revoked or expired key can only be renamed.
- The connector for AI assistants (MCP): reservations are searched with the right "Reservations read", and a stay names its guest by first name only.
- During an update: the notice in the header goes as soon as the first copy of the new version answers. From that moment only the new version answers — the copies of the version before are stopped within seconds — and every open tab is asked to reload. The other copies are replaced in the background.
- Platform Admin › Logs › Release build: while the copies are replaced the page says which copy is starting, how many already answer with the version, and each copy with its machine.
- Platform Admin › Logs › Release build › Versions › Remove older versions: removes from the machine the versions older than the two newest — the version in place always stays — after a question that names what goes and what stays. It is shown as a build is, with what was removed and the room on the disk before and after.
- Platform Admin › Logs › Customer migrations: the rules a listing has on the original's calendar service — smart availability, smart pricing, automatic pricing with its minimum-stay actions — are read from that service, and a customer is read from the calendar and the content instance it is on.
- Platform Admin › Logs › Customer migrations: a moved account's guests, listings and users get their search by meaning only when the load is told to; without it the load says how many records it left.
- Platform Admin › Logs › Customer migrations: the plan names every field of the customer's calendar-service documents that no rule carries, and the load waits until each has one — a field is no longer lost without a word.

Fixed:
- Apps › API keys: a right taken back from a key went on working for up to a minute → it stops at once, and a right just given opens at once.
- Platform Admin › Logs › Release build › Versions: nothing showed that a change of version was running → the row of the version says it is on its way.
- Platform Admin › Logs › Data updates: the counts of refused files and of waiting updates were written with "(s)" → they read right for one and for many.
- Platform Admin › Logs › Customer migrations: two warnings of a plan were written with "(s)" → they read right for one and for many.
- Texts: "ID" is written the same way everywhere, a customer's space is called an account, and the modules' titles are worded alike. Spanish says "alojamiento" for a listing, also beside a channel's name.

- **fix(legacy migration):** the release's check of the server's types is clean again (hostifyLegacyMigration 1.42.1)
- **feat(legacy migration):** the plan holds a mapper to the fields a Cal2 document really carries (hostifyLegacyMigration 1.42.0, D111 / plan 8.9g)
- **feat(legacy migration):** the extract reads the Cal2 store of the instance the customer is on — a store for each instance, the calendar and the content each from its own (hostifyLegacyMigration 1.41.0, D110, D116 / plan 8.9h)
- **docs(machine move):** the docker repository pushed — the watcher, the cleanup and one version at a time wait for the next release's build (plan, progress log)
- **feat(legacy migration):** the inventory reads both branches of hostify-api and the PMS's second folder of SQL; a collection is read from the database that holds it (hostifyLegacyMigration 1.40.0, D112–D115 / plan 8.9f, 8.9i)
- test(release), docs: one version at a time while the API's copies are replaced; which copy answers a request (machine-move 10C.11)
- **feat(legacy migration):** the rules of a listing on the original's calendar service come from the service — smart availability, smart pricing, automatic pricing; the stays' mirror is accounted for (hostifyLegacyMigration 1.39.0, D108 / plan 8.9d)
- **feat(Release build):** the console says which copy is replaced and removes the older versions (client 1.5.386)
- **feat(Release build):** the console says which copy is replaced and removes the older versions; the update's alert goes with the first new copy (hostifySecurity 1.41.0, build-config 1.0.583)
- **docs(legacy migration):** the coverage counted — 13 Cal2 collections have a decision but no mapper (D108); Supabase and the inbox in Elasticsearch are not in the manifest (D109)
- **docs(legacy migration, API keys):** the rehearsal without --with-vectors and the guest-data gate on the restarted API (plan 8.8, D73; G8)
- **feat(legacy migration):** a load gives its records their search vectors only when asked — legacy:load --with-vectors (hostifyLegacyMigration 1.38.0, D73)
- **fix(localization):** Spanish says "alojamiento" for our listing beside a channel's name too — 19 texts, and the guard reads every such text (build-config 1.0.582)
- **fix(legacy migration):** two warnings of a plan read right for one and for many (hostifyLegacyMigration 1.37.1)
- **fix(API keys, guests' data):** a right taken back from a key stops at once; the gate's first run over HTTP (build-config 1.0.581)
- **fix(localization):** the words seven guards named — "ID", an account not a tenant, module titles, Spanish "alojamiento" for our listing (build-config 1.0.580)
- **docs(API keys, guests' data):** what a moved key carries, the codes through the API, the release note (D107, points 5.3, 5.4)
- **feat(API keys):** a key's rights to the guests' data in its form, its list, its page and the app's key card (client 1.5.385)
- **feat(API keys, guests' data):** a key's rights to the guests' data are given in its form and shown wherever a key is (D107, points 4.1, 4.2)
- **fix(Data updates):** a count of refused files and waiting updates reads right for one and for many (client 1.5.384)
- **fix(Data updates):** a count of refused files and waiting updates reads right for one and for many (client 1.5.384, build-config 1.0.578)
- **feat(API keys, guests' data):** a custom field says which personal data it holds, and a moved key reads what it read (D107, points 3.6, 4.3, 5.1)
- **feat(custom fields):** the definition form offers "Data category" on listing, reservation and guest fields (client 1.5.383)
- **docs(machine move, 10C.6):** production's converter runs the docker repository's own recipe
- **docs(machine move):** the platformAdmin area is green after the sign on Versions (17 files, 186 tests)
- **fix(Release build):** Versions says which version is on its way (client 1.5.382, build-config 1.0.576)
- **fix(Release build):** Versions says which version is on its way (client 1.5.382)
- **feat(mcp-server 1.0.3):** search_reservations names "Reservations read" - a stay with the guest by first name only
- **feat(API keys, guests' data):** a key reads a kind of the guests' data only when it was given it on purpose (D107, phases 1-3)
- **docs(machine move, 10C.5):** production went back to 1.0.99 and forward again with the buttons, no answer lost
- **docs(machine move, MM35):** release 1.0.100 on production cleaned after itself; what a release keeps, said exactly
- **docs(API keys, guests' data):** the plan for D107 in the Account API - the original's rules, ours' surface, the decisions, 18 points

## 1.0.100 — A release cleans up after itself; a moved customer's API keys keep their guest data limits (2026-12-20)

This release keeps the machine's disk in order by itself: after a release that ended well the old builds are removed, and the versions that can be put back stay. The move of a customer reads an API key's rights the way the newest original Hostify does, so a moved key is not given guests' data it never had.

New and changed:
- Platform Admin › Logs › Release build: after a release that ended well the old builds are removed from the machine. The version that runs and the last five that can be put back stay, so Versions goes on offering them. What could not be removed is told in the build's log, and it never fails a release.
- Documents: the converter that turns a document into a PDF and its previews is built from the platform's own files. Its pages, text and previews are the same as before.
- Platform Admin › Logs › Customer migrations: the plan names, before the load, every working API key that was not given a kind of guests' data in the original, with the kinds.
- Platform Admin › Logs › Customer migrations: an automated message set on a lock that is offline or low on battery, or on a failed report of the guests to the police or to the Italian tourism statistics, is kept in the archive under its name.

Fixed:
- Customer migrations: an API key that reads reservations came over reading the guest too, though the original shows such a key the first name only → it reads reservations with the guest only when it was given names, phones and e-mails, and without guest data otherwise.
- Customer migrations: the copy the original keeps of an account's old shared key came over as a second key → it is the one key.
- Customer migrations: a package of the customer's data was opened by the migration's own reader → it is opened by the platform's guarded one, which limits its size and checks that it is whole.

- **docs(legacy migration, 8.6):** the rehearsal repeated through the API with 1.36.0 - nothing is missing, the plan names the original's account key
- **docs(legacy migration):** where the work stands and how it is picked up; the rehearsal's two helpers kept in the project
- **docs(machine move):** where to continue, at the top of the plan
- **docs(machine move, MM35, 10C.6):** the docker repository is pushed; what to look at after the next release
- **fix(legacy migration D107, D104; hostifyLegacyMigration 1.36.0, hostify 1.0.216):** an API key's scopes are read as the original reads them; the guards follow the lists of its code
- **feat(converter, 10C.6):** its image builds from our own files, with no key (hostify 1.0.217)
- **ci(image, 10C.6):** unoconv builds from its own code in the docker repository - one key fewer
- **feat(machine move, MM35):** a release removes the old builds; the cache on production is cleared
- **docs(machine move, 10C.5):** release 1.0.99 on production; the way forward from an older one; the disk that nothing cleans
- **docs(legacy migration D106):** the verify reads the stored packs through the API with 1.35.1
- **fix(legacy migration D106; hostifyLegacyMigration 1.35.1):** a pack of a snapshot is opened through the core's bounded inflate

## 1.0.99 — Going back to an earlier version with one click; more of a moved customer is kept (2026-12-20)

With this release the platform's staff can put an earlier version back with one click, without building it again and without stopping the platform. The move of a customer follows the newest original Hostify: more of the customer's data comes over, and what has no place here is kept and named before the load.

New and changed:
- Platform Admin › Logs › Release build: a new view, Versions, lists the versions this environment can be put back to, what each one brings and when it went out. "Go back to it", or "Release it again" for a later one, says first what does not go back (the data and the plugins), which data updates ran between the two, and asks why. The page then follows the change as it follows a build.
- Platform Admin › Logs › Release build: going back is refused, with the reason, while a build or a data update runs, when a newer release waits, and when the data was moved in a way the other version cannot read.
- Platform Admin › Logs › Release build, Builds before: a change of version is told from a build, with who asked for it and why. The same is kept in the action log.
- Platform Admin › Logs › Data updates: after going back, an update that a later version ran is shown as "Done by a later release".
- The header during a release: from the next release on it no longer says that the connection will be lost, because one of the two copies goes on serving.
- Platform Admin › Logs › Customer migrations: a listing's smoking restriction and its permission for commercial photography come with the move, and so does the language of a guest's contact.
- Platform Admin › Logs › Customer migrations: an automated payment set for listings with certain tags comes with the listings that carry those tags, and the plan names it.
- Platform Admin › Logs › Customer migrations: the plan lists, before the load, the nights that look booked in the original for a pending or cancelled stay. They come open, as the original's own rules have them.

Fixed:
- Customer migrations: a website that only saves the guest's card came over charging the whole amount → it comes charging nothing, and the plan names it.
- Customer migrations: an account of a channel the platform does not have was skipped without a word → it is kept in the archive and named.
- Customer migrations: a check-in form on a preset the platform does not have came over without it and without a word → it is named, and its original is kept in the archive.
- Customer migrations: an owner statement that was being recalculated was reported as being finalized → it has its own line.
- Data updates: an earlier version could not start on data a later version had updated → it starts and leaves the later updates as they are.

- **docs(legacy migration D106):** the packs' own gunzip keeps a security guard red; the fix waits for the release
- **docs(legacy migration 8.5):** the rehearsal passes again through the API with 1.35.0
- **docs(machine move, 10C.5, 10C.7):** the machine's part is pushed; a release carries the rest
- **fix(legacy migration D103; hostifyLegacyMigration 1.35.0):** a booked night of a stay that holds none comes open, and the plan names it
- **fix(legacy migration D104; hostifyLegacyMigration 1.34.0, hostify 1.0.215):** the mappers follow the original's newest code
- **feat(Release build):** going back to an earlier release with one click (hostifySecurity 1.40.0, build-config 1.0.574)
- **feat(Release build):** the super admin goes back to an earlier version with one click (client 1.5.381)

## 1.0.98 — The platform runs in two copies, so one keeps serving during a release or a restart (2026-12-20)

This release is about how the platform itself runs: two copies answer people's requests, so a restart or a new version leaves one of them serving, and a new version can be prepared outside the machine people work on. A trial move of a customer no longer has to copy the photos.

New and changed:
- The whole application: two copies of the platform answer requests. While one is replaced by a new version or restarts, the other goes on. The exception is a release with a data update that needs the platform stopped.
- Platform Admin › Logs › Customer migrations: a trial load can leave the photos of the listings where they are in the original Hostify. The load and its check say how many were left. The final move copies them, as before.
- Releases (staff): a version of the platform can be built once, outside the machine people work on, and the same build put into use or taken back without building again. It is prepared and not switched on yet.

Fixed:
- Platform Admin › Logs › Customer migrations: a load, a dry run or a check done a second time could still show parts of the earlier result → it shows only its own.
- Starting the platform (staff): a start that could not go on, because another copy already held its place, said so only after reading its keys and checking for data updates, and the keys were read twice → it stops at once, and the keys are read once.

- **chore(docker):** the development stack's starter is the engine's again, byte for byte
- **docs(machine move, 10C.2, 10C.6):** the two keys are in GitHub and work; the converter's code to come to us
- **docs(machine move, 10C.2):** two keys for GitHub, no longer three
- **ci(image, 10C.2):** no deploy key of this repository - the builds clone it with the workflow's own token
- **docs(machine move, 10C.5):** going back to an earlier release with one click, added to the plan
- **docs(machine move, M18, 10C.2):** the branches approved, the owner's steps in GitHub in their order
- **ci(image, 10C.2):** three secrets, no longer five
- **fix(npm run server, hostify 1.0.214):** one program - the port first, the secrets once, the runner only for a pending update
- **fix(server start):** the port is asked about before a secret is read
- **docs(machine move, 10D.2):** two copies serve on production, the rollout failed none of 1 140 answers
- **feat(legacy migration 5.1h, D101, D102; hostifyLegacyMigration 1.33.0):** a rehearsal may leave the photos at the original
- **feat(legacy migration 5.1h, D101, D102; hostifyLegacyMigration 1.33.0, build-config 1.0.573):** a rehearsal may leave the photos at the original
- **test(machine move, 10C.3):** an image is built once and promoted by its digest
- **ci(image, 10C.3):** an image is built once, then promoted by its digest
- **test(machine move, 10D.4):** several copies of what answers a request - the setting, the spread, the budgets

## 1.0.97 — Costs in the management company's P&L; large customer migrations, checked after loading (2026-12-19)

This release counts a cost in the management company's P&L too, keeps a listing's amenities in step with changes made elsewhere, and completes the move of a customer to the new platform: a large account loads without slowing the others, the result is checked record by record, and older conversations and logs can follow later.

New and changed:
- Owners › Expenses › New cost: a cost can have an "Account for the management company's P&L". With one, the cost is also the management company's income in that account; a supplier's credit note is its expense. The next copies of a repeated cost keep the account.
- Contacts: a client to invoice has a tax number, and a new draft invoice takes it.
- Platform Admin › Logs › Customer migrations: the load of a customer and its check are two steps that can be started, followed and begun again. The check compares every moved record, night and amount with the original and names what differs.
- Platform Admin › Logs › Customer migrations: a customer with hundreds of listings and years of nights is moved without stopping the work of the other accounts. A snapshot too large for the server is refused with the reason before it is read.
- Platform Admin › Logs › Customer migrations: the older conversations and logs can be added to an account that was moved before and is already in use. Nothing the account has changed since is written over.
- Platform Admin › Logs › Customer migrations: the files of a snapshot travel packed, so sending it is quicker.
- Everywhere, during a data update: the actions of a row that would change its records leave the row's menu until the update ends, and the platform's background jobs wait for it instead of failing.

Fixed:
- Listings › a listing › Amenities, and a connection's amenities: a change made by another person, the assistant or a channel was not shown, and Save wrote the old set over it → the tab shows the change, and the ticks you have not saved yet stay.
- Listings › a listing › Amenities: a listing that could not be read looked as if it had no amenities → the tab says so and offers Retry.
- Listings › a listing › Calendar: the days and the legend could not be read in the dark theme → they follow the theme.
- Owners › Contracts › a contract: the card named "Commission base items" with nothing beside it → each item is listed with its link.
- Recycle bin: the time of a removal was in the browser's time zone → it is in the account's, or in yours when you have set one.
- Reservations: the same new stay arriving twice at the same moment could hold its nights in two records, and a cancellation freed only one → it leaves one record.
- Listings › Units: a unit written together with its listing could be visible to the owner's company of the earlier listing → it follows the listing as it is written.
- Customer migrations: the nights of a moved stay are closed at once, the account's own notifications stay off until it is switched on, and the names of linked records are in every language.
- The whole platform: a request sent after a pause could meet a connection that was just being closed → the server keeps it open longer.

The platform's own checks and its operating guide were brought up to date with these changes.

- **docs(machine move):** the idle connections and the edge's replacement are live, 3 of 1 102 answers failed
- **docs(legacy migration):** the access request says the account is read whole once more before the switch
- **feat(legacy migration 9.3; hostifyLegacyMigration 1.32.0):** the older conversations and logs are added to an account in use
- **feat(legacy migration 9.3, D98-D100; hostifyLegacyMigration 1.32.0):** the older conversations and logs are added to an account in use
- **feat(legacy migration 2.8; hostifyLegacyMigration 1.31.0):** a customer with years of nights moves without filling the memory or stopping the API
- **feat(legacy migration 2.8, D92-D97; hostifyLegacyMigration 1.31.0):** a customer with years of nights moves without filling the memory or stopping the API
- **fix(legacy migration D90, D91; rentalEngine 1.28.1):** a record written together with its listing takes that listing's scope
- **fix(rentalEngine 1.28.1):** a record written together with its listing takes that listing's scope
- **fix(client 1.5.380):** the listing's Calendar tab is readable in the dark theme
- **fix(listing amenities; client 1.5.379):** a change made elsewhere is shown, and Save does not write the old set over it
- **fix(listing amenities; client 1.5.379):** a change made elsewhere is shown, and Save does not write the old set over it
- **fix(legacy migration D88, D89; hostifyLegacyMigration 1.30.0):** the translated names of a record's relations go under their languages
- **fix(hostifyLegacyMigration 1.30.0, client/main 1.5.260):** translated names of relations; a relation list inside an object is drawn
- **docs(recycle bin):** the time of a removal seen on the screen in the account's zone
- **fix(legacy migration D87; rentalEngine 1.28.0, hostifyLegacyMigration 1.29.1):** two writers of one new stay leave one record
- **fix(rentalEngine, hostifyLegacyMigration 1.29.1):** two writers of one new stay leave one record
- **test(machine move 10D.1):** a replaced nginx of the edge serves until it has left the Service
- **fix(hostifyLegacyMigration 1.29.0, hostifyReservations 1.69.0):** the migrated stays take their nights in the engine's calendar
- **fix(legacy migration D86; hostifyLegacyMigration 1.29.0, hostifyReservations 1.69.0):** the migrated stays take their nights in the engine's calendar
- **test(machine move 10B-4):** every row action of the project says whether it changes the grid's records
- **feat(client 1.5.378):** the row actions that change records leave the menu while a data update locks their model
- **feat(rentalEngine 1.27.0; machine move 10B-5, 10D.1):** the API's jobs wait while a data update holds a lock
- **feat(hostifyLegacyMigration 1.28.0):** the snapshot's small files travel packed, a new account's own switches go off
- **feat(legacy migration D83, D84, D85; hostifyLegacyMigration 1.28.0):** the snapshot's small files travel packed, a new account's own switches go off
- **docs(machine move):** the pod-own uploads and the rolling microservices are live, 1 821 answers without a failure
- **test(machine move 10D.2, 10D.3):** each pod has its own uploads folder, the microservices roll
- **test(money):** the account's exchange rate is a known number that is no amount
- **fix(recycle bin, build-config 1.0.572):** the time of a removal is shown in the account's zone
- **feat(client 1.5.377, hostifyFinance 2.36.0, hostifyLegacyMigration 1.27.0):** a cost has an account for the management company's P&L, a client to invoice a tax number
- **feat(finance, legacy migration D54, D66; build-config 1.0.571, hostifyFinance 2.36.0, hostifyLegacyMigration 1.27.0):** a cost has an account for the management company's P&L, a client to invoice a tax number
- **docs(machine move):** release 1.0.96 is out, what it opens
- **test(guards):** the money, store and file-name guards are green again
- **feat(hostifyLegacyMigration 1.26.0):** legacy:load and legacy:verify
- **feat(legacy migration 5.2, hostifyLegacyMigration 1.26.0, hostify 1.0.213):** legacy:load and legacy:verify

## 1.0.96 — The platform restarts without cutting work; a customer migration can load an account (2026-12-19)

This release prepares the platform for restarts and releases that nobody notices: work in progress is finished, open tabs lose no change, and several copies of the platform can run side by side. The customer migration can now load an account with its files. The first restart that carries these changes still hands over the old way; the next ones use the new one.

New and changed:
- The whole application: when the platform restarts, a request already sent is finished instead of cut, and an open tab moves to the new copy before it leaves the old one, so no change is missed.
- The whole application: a page opened while a data update is running shows at once which data is being updated and until when; before, it learned it only at the next message.
- Channels: the copies of the platform that run share the channels' queues. What one copy had in hand when it stops is finished or taken over by another, each stay's events stay in their order, and none is applied twice.
- Customer migrations (staff): besides the dry run, an account can be loaded. Its records get their codes, city, currency and links as if they were made here; its photos, documents and signatures are copied into its storage; its owners get their companies. The people it brings are unreachable: nobody is invited and nothing is sent.
- Customer migrations (staff): after an account is moved from the original Hostify, a check compares every record, amount and calendar night with the original and names anything missing or different.
- Customer migrations (staff): the migration now also brings the history of a stay, the calendar's changes and the activity feed, the AI conversations, the export templates and reservation reports, the chart of accounts, the account's own cancellation policies, sources and roles, webhook subscriptions, automated invoices, signed agreements, guests' saved cards, and what the platform bills the account.

Fixed:
- Customer migrations (staff): the dry run counts every row of the account, and what it leaves in the archive is named.

- **test(legacy migration 5.3):** the gate of the whole way, the guide of a migration
- **test:** the rescope job's tests are back, the staff menu knows Data updates
- **fix(city nights limits, hostifyListings 1.73.1):** a permit is read from every store of the custom fields
- **feat(hostifyLegacyMigration 1.25.0):** the verify of a migrated account
- **feat(legacy migration 5.2, hostifyLegacyMigration 1.25.0):** the verify of a migrated account
- **docs(machine move):** the docker repository's gate and manifests are on production's branch
- **test(machine):** the current machine's pin follows the docker repository's rebased commit
- **test(documents):** the schema form shows the server's reason for refused sample files
- **feat(client 1.5.376):** the bundle prefers the settings its page carries
- **feat(machine move 10C.1, build-config 1.0.569):** one client build for every environment
- **feat(machine move 10D.3):** plugins.env is gone from the environments' manifests, scripts and bundle
- **feat(machine move 10D.3):** no uploaded file passes between two pods on the disk
- **feat(machine move 10D.2, hostifyListings 1.73.0):** the processes that run share the channel lanes' queues
- **feat(hostifyLegacyMigration 1.25.0):** the stay's lines, the deposit, the pictures, the tid and the custom fields
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the stay's lines, the deposit, the pictures and the tid
- **feat(machine move 10D.2):** four assumptions of a single process gone, the channel lanes left
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the custom fields the texts name
- **feat(hostifyLegacyMigration 1.25.0):** one person per e-mail address, one company per owner
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** one person per e-mail address, one company per owner
- **feat(machine move 10D.1):** a release cuts no request and loses no change in an open tab
- **feat(hostifyLegacyMigration 1.25.0):** our city of each address
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** our city of each address
- **feat(hostifyLegacyMigration 1.25.0):** the original's files into the account's storage
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the original's files into the account's storage
- **feat(hostifyLegacyMigration 1.25.0):** the documents' fields from the platform's create hooks
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the documents' fields from the platform's create hooks
- **feat(hostifyLegacyMigration 1.25.0, hostifyListings 1.72.0):** the record codes and the names that carry them
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0, hostifyListings 1.72.0):** the record codes and the names that carry them
- **feat(hostifyLegacyMigration 1.25.0):** a check-in's id, form, link and image purge date (D74, D71, D72)
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** a check-in's id, form, link and image purge date
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the steps across the account
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** the steps across the account
- **test(data updates):** an index es_db's start closes is locked first (machine-move 10B.8 / 10B-6c)
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** five after-create hooks set from the same load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** five after-create hooks set from the same load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** a payment's stay context, set by the load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** a payment's stay context, set by the load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** six more create hooks set by the load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** six more create hooks set by the load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** what the create hooks set, set by the load
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0):** what the create hooks set, set by the load
- **feat(legacy migration D18, hostifyLegacyMigration 1.25.0):** a decision for every create hook
- **feat(legacy migration D18, hostifyLegacyMigration 1.25.0):** a decision for every create hook
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0, hostifyListingImport 1.7.5):** the steps after the records
- **feat(legacy migration 5.1b, hostifyLegacyMigration 1.25.0, hostifyListingImport 1.7.5):** the steps after the records
- **feat(legacy migration 5.1a, hostifyLegacyMigration 1.25.0):** the load
- **feat(legacy migration 5.1a, hostifyLegacyMigration 1.25.0):** the load
- **feat(legacy migration 6.3, hostifyLegacyMigration 1.25.0):** the guests' cards
- **feat(legacy migration 6.3, hostifyLegacyMigration 1.25.0):** the guests' cards
- **fix(legacy migration, hostifyLegacyMigration 1.25.0):** two queues of the original are excluded
- **fix(legacy migration, hostifyLegacyMigration 1.25.0):** two queues of the original are excluded
- **fix(legacy migration, hostifyLegacyMigration 1.25.0):** the first generation's property calendar stays in the archive, auxiliary
- **fix(legacy migration, hostifyLegacyMigration 1.25.0):** the first generation's property calendar stays in the archive, auxiliary
- **feat(legacy migration 4.10k, hostifyLegacyMigration 1.25.0):** the account's webhook subscriptions
- **feat(legacy migration 4.10k, hostifyLegacyMigration 1.25.0):** the account's webhook subscriptions
- **fix(legacy migration D67, hostifyLegacyMigration 1.25.0):** MrGG's deposit templates stay whole in the archive, named
- **fix(legacy migration D67, hostifyLegacyMigration 1.25.0):** MrGG's deposit templates stay whole in the archive, named
- **feat(legacy migration 4.6a, hostifyLegacyMigration 1.25.0):** an own fee's account of the chart of accounts
- **feat(legacy migration 4.6a, hostifyLegacyMigration 1.25.0):** an own fee's account of the chart of accounts
- **feat(legacy migration 4.11j, hostifyLegacyMigration 1.25.0):** the account's chart of accounts; D64 closed
- **feat(legacy migration 4.11j, hostifyLegacyMigration 1.25.0):** the account's chart of accounts; D64 closed
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** a message's delivery, the account's print template, the old units
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** a message's delivery follows its message among the auxiliary tables
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** a message's delivery, the account's print template, the old units
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** an own fee's codes at the channels and its charge types
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** an own fee's codes at the channels and its charge types
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** the account's own cancellation policies, the proxies, the auto-forms
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** the account's own cancellation policies, the proxies, the auto-forms
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** the account's own sources and roles get their entries
- **fix(legacy migration D64, hostifyLegacyMigration 1.25.0):** the account's own sources and roles get their entries
- **feat(legacy migration 4.6d, hostifyLegacyMigration 1.25.0):** the revenue formulas of a channel type and of a source
- **feat(legacy migration 4.6d, hostifyLegacyMigration 1.25.0):** the revenue formulas of a channel type and of a source
- **fix(legacy migration D64, D65, hostifyLegacyMigration 1.25.0):** the dry run counts every row of the customer
- **fix(legacy migration D64, D65, hostifyLegacyMigration 1.25.0):** the dry run counts every row of the customer
- **feat(legacy migration 4.7b, hostifyLegacyMigration 1.25.0):** the private copy of a signed agreement
- **feat(legacy migration 4.7b, hostifyLegacyMigration 1.25.0):** the private copy of a signed agreement
- **test(data updates):** the release's run writes only into indices the server made (machine-move 10B-6b)
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.10i (the automated invoices)
- **feat(legacy migration 4.10i, hostifyLegacyMigration 1.25.0):** the automated invoices
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12g3 (the account's activity feed)
- **feat(legacy migration 4.12g3, hostifyLegacyMigration 1.25.0):** the account's activity feed
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12g2 (the calendar's change log)
- **feat(legacy migration 4.12g2, hostifyLegacyMigration 1.25.0):** the calendar's change log
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12g1 (the history of a stay)
- **feat(legacy migration 4.12g1, hostifyLegacyMigration 1.25.0):** the history of a stay
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12f2b (who Hostify bills)
- **feat(legacy migration 4.12f2b, hostifyLegacyMigration 1.25.0):** who Hostify bills
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12f2a (Hostify's bills and their items)
- **feat(legacy migration 4.12f2a, hostifyLegacyMigration 1.25.0):** Hostify's bills and their items
- **feat(hostifyLegacyMigration 1.25.0):** mapper 4.12f1 (Hostify's billing plans and rules), fix 4.4a (pmsServicesEnabled)
- **feat(legacy migration 4.12f1, hostifyLegacyMigration 1.25.0):** what Hostify bills the account on
- **fix(legacy migration 4.4a, hostifyLegacyMigration 1.25.0):** a listing carries its PMS service for billing
- **feat(hostifyLegacyMigration 1.25.0, in progress):** the AI conversations
- **feat(legacy migration 4.12e2d, hostifyLegacyMigration 1.25.0):** the AI conversations
- **feat(hostifyLegacyMigration 1.25.0, in progress):** the export templates and the reservation reports
- **docs(data updates):** 10B-6a rehearsed locally — a page loaded during a lock shows it at once
- **feat(legacy migration 4.12e2c, hostifyLegacyMigration 1.25.0):** the export templates and the reservation reports
- **feat(data updates):** a page opened while a data update holds its locks shows them at once — tests, plan 10B-6a
- **fix(hostifyLegacyMigration 1.25.0, in progress):** the saved views keep only what ours' tables show

## 1.0.95 — Data updates run while the platform serves; listing pages follow each role's rights (2026-12-19)

This release lets most data updates run while the platform keeps serving, shows each role only the parts of a listing it may use, carries the customer migration much further and fixes eleven problems the QA suite found.

New and changed:
- Data updates: an update that changes one kind of record now runs while everyone keeps working. Meanwhile creating and changing those records waits a few minutes, the header says which data is being updated and until when, and the channels and scheduled jobs wait for it to finish. The first update of this kind still pauses the platform once.
- Listings › a listing: a role sees only the tabs and controls it may use. Housekeeping and maintenance roles no longer meet "Access denied" on Rooms, Content, Communications or the audit log.
- Listings › a listing › Guest guide: a Property Manager's guest guide opens for the listings they manage, and the code card and guest questions offer only what the role may change.
- Customer migrations (staff): an account from the original Hostify now also brings its listings' units, buildings, links and guest information; calendars, seasons, iCal imports, monthly prices, fees and VAT; guests, online check-ins, check-in forms and the reports to the authorities; stays with their details, lines, changes and payments; the inbox with its conversations, saved replies, WhatsApp templates, mass messages and the AI assistant; channel accounts, connections, rate plans, licences, promotions and channel scores; automations (messages, payments, tasks, pricing rules) and extra cleanings; Asana and Breezeway tasks; owner contracts, statements, payments, expenses and the Owner Portal; documents and their numbering, e-invoicing and Moloni; reviews, websites and promo codes, custom fields, saved views and the Reporting views.
- Legacy archive (staff): an archived row opens in the standard drawer form.

Fixed (found by the QA suite):
- QA-749 — Listings › Listing FAQs (and five more lists): a new "All" view was created at every opening → each person keeps one "All" view; the extra copies are removed with this release. Check: 214-listing-faqs „a FAQ goes through its form“.
- QA-748 — Settings › Reservation sources and Automations › Auto payment rules: a percentage of 150 or -5 ended in "Bad Request" → the form says "Enter a percentage between 0 and 100". Check: 506-settings-reservation-sources „a QA source goes through its form and is offered to a new reservation; the system sources by their state“.
- QA-740 — Documents › Document custom fields and Document categories: a list filter said "No data" → every list filter offers its values. Check: 600-documents-menu-look „administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written“.
- QA-727 — Listings (Default view): filtering PMS Services by Inactive still listed active listings → the column filter works inside the view's filter. Check: 218-listings-grid „every column sorts and filters (Default view)“.
- QA-726 — Listings › a listing as Housekeeper: Rooms and Content answered "Access denied" → the page asks only what the role may read. Check: 228-listing-content „rights: housekeeper only reads Rooms“.
- QA-725 — Listings › a listing › Smart calendar rules › Create: Listings showed a raw id → it shows the listing's name. Check: 229-listing-fees-min-stay „the auto pricing rule form names its listing“.
- QA-729 — Settings › Roles › Clone: the form logged an error when it opened → it opens cleanly. Check: 113-settings-roles-clone „Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted“.
- QA-747 — Settings › Listing tags: a tag carried by a stay (a cancelled one too) could not be removed → the tag is removed and taken off its stays. Check: 110-settings-listing-tags „the page opens through the menu and the Create form behaves“.
- QA-724 — Operations › Calendar › Day view: picking a day in the small calendar still showed today → it shows the picked day's events. Check: 253-operations-calendar-event „an all-day event is drawn in the Day view“.
- QA-750 — Apps and channels: a plugin's logo led to the old address → it leads to the new one (fixed on the channels' side on 17.12). Check: 504-settings-companies „a Client company goes through its form; its switches stay off“.
- QA-737 — Settings › Custom fields: a guests' field is always a Guests column, so "Show as list column" is not offered for it; the check expected the switch. Check: 503-settings-custom-fields „a guests’ field: Data shape, a value on our guest, its column; removed from the guest form; never required“.

Fixed:
- Channels › Booking.com: a sign-in the provider refuses is said as such, never as "Booking.com did not answer".
- A build that stops half-way no longer leaves the platform without its services.

- **fix(legacy migration 4.12e2a, hostifyLegacyMigration 1.25.0):** the saved views keep only what ours' tables show
- **fix(QA-726):** a listing page shows only the tabs the role may read
- **fix(QA-725):** a listing's related forms start with the listing's name
- **docs(qa-fix):** the QA fix round of 2026-12-18
- **fix(guest guide):** a Property Manager's guest guide opens, and it offers only what the role may do
- **fix(QA-724):** a day picked in the small calendar shows that day's events
- **fix(QA-747):** a listing tag is removed even when stays carry it
- **fix(QA-729):** the role form opens without "Duplicated form item name"
- **fix(QA-725):** a listing's related forms start with the listing's name
- **fix(QA-726):** a listing page shows only the tabs the role may read
- **fix(QA-727):** a column filter on a field the view filters too reaches the server
- **fix(QA-740):** every list filter of a grid loads its values
- **fix(QA-748):** a percentage outside 0–100 is refused by the form
- **fix(QA-749):** a generated view without filters keeps one copy per person
- **feat(hostifyLegacyMigration 1.25.0, in progress):** legacy migration 4.12e2b — the Reporting views
- **feat(legacy migration 4.12e2b, hostifyLegacyMigration 1.25.0):** the Reporting views
- **docs(channel-workers plan 30):** 2026-12-19 — the machine account still waits for approval; what runs locally
- **feat(hostifyLegacyMigration 1.25.0, in progress):** legacy migration 4.12e2a — the saved views
- **feat(legacy migration 4.12e2a, hostifyLegacyMigration 1.25.0):** the saved views
- **docs(data updates):** the model locks rehearsed locally — plan 10B-6
- **feat(data updates):** the model locks are on — the gate and the switch, plan 10B-6 (build-config 1.0.568)
- **feat(hostifyLegacyMigration 1.25.0, in progress):** legacy migration 4.10–4.12e1
- **fix(legacy migration 4.10a, hostifyLegacyMigration 1.25.0):** the channel accounts' settings callbacks return on every path
- **test(data updates):** the processes beside the API — plan 10B-5
- **feat(legacy migration 4.12e1, hostifyLegacyMigration 1.25.0):** hostify-api's custom fields
- **feat(legacy migration 4.12e1, hostifyLegacyMigration 1.25.0):** the custom fields
- **test(data updates):** the message names the locked models in words — plan 10B-4 checked in the browser
- **feat(legacy migration 4.12d, hostifyLegacyMigration 1.25.0):** the websites and their promo codes
- **feat(legacy migration 4.12c, hostifyLegacyMigration 1.25.0):** the reviews
- **fix(hydra-reviews 1.8.1):** the store takes a host review's house-rules tag
- **feat(legacy migration 4.12b, hostifyLegacyMigration 1.25.0):** e-invoicing, Moloni and the ledger's payments
- **feat(legacy migration 4.12a, hostifyLegacyMigration 1.25.0):** the account's documents, their recipients and the numbering
- **feat(legacy migration 4.11i, hostifyLegacyMigration 1.25.0):** the original's Owner Portal, named for the cut-over
- **feat(legacy migration 4.11h, hostifyLegacyMigration 1.25.0):** the owners' expenses, their series and their vendors
- **feat(legacy migration 4.11g, hostifyLegacyMigration 1.25.0):** the owner statements and the payments to the owners
- **feat(legacy migration 4.11f, hostifyLegacyMigration 1.25.0):** the owner contracts and their templates
- **fix(legacy migration 4.11d):** an Asana task's tid is the account's, as every mapper's
- **feat(legacy migration 4.11e, hostifyLegacyMigration 1.25.0):** Breezeway
- **feat(legacy migration 4.11d, hostifyLegacyMigration 1.25.0):** Asana
- **feat(legacy migration 4.11c, hostifyLegacyMigration 1.25.0):** the Tasks app's links in Core
- **test(legacy migration 4.11b):** an hour no clock shows is 25:00, not 13:30 PM
- **feat(legacy migration 4.11b, hostifyLegacyMigration 1.25.0):** the extra cleanings
- **feat(legacy migration 4.11a, hostifyLegacyMigration 1.25.0):** the tasks of the older task module
- **feat(legacy migration 4.10j, hostifyLegacyMigration 1.25.0):** the automatic pricing rules
- **feat(legacy migration 4.10h, hostifyLegacyMigration 1.25.0):** the automated tasks
- **feat(legacy migration 4.10g, hostifyLegacyMigration 1.25.0):** the automated payments
- **feat(legacy migration 4.10f, hostifyLegacyMigration 1.25.0):** the automated messages and templates
- **feat(legacy migration 4.10e, hostifyLegacyMigration 1.25.0):** the automations as apps
- **feat(legacy migration 4.10d, hostifyLegacyMigration 1.25.0):** the account's other apps; fix D44
- **feat(legacy migration 4.10c, hostifyLegacyMigration 1.25.0):** the connections' rate plans; fix D41, D43
- **feat(legacy migration 4.10b, hostifyLegacyMigration 1.25.0):** licences, promotions and the channels' scores
- **fix(legacy migration D39, hostifyLegacyMigration 1.25.0):** a listing on a channel itself is its own connection
- **feat(legacy migration 4.10, hostifyLegacyMigration 1.25.0):** the connections to the channels
- **fix(legacy migration D37, hostifyLegacyMigration 1.25.0):** Lake and PopConnect are channel accounts
- **feat(legacy migration 4.10a, hostifyLegacyMigration 1.25.0):** the channel accounts
- **docs(legacy migration):** 1.24.0 built, gate 33/33
- **feat(hostifyLegacyMigration 1.24.0):** legacy migration 4.9 — the inbox
- **feat(legacy migration 4.9f, hostifyLegacyMigration 1.24.0):** the e-mail of the inbox
- **feat(legacy migration 4.9e, hostifyLegacyMigration 1.24.0):** the AI assistant of the inbox
- **fix(legacy migration D36, hostifyLegacyMigration 1.24.0):** the original's AI user is ours' assistant
- **feat(legacy migration 4.9d, hostifyLegacyMigration 1.24.0):** the mass messages
- **feat(legacy migration 4.9c, hostifyLegacyMigration 1.24.0):** the saved replies and the WhatsApp templates
- **feat(legacy migration 4.9b, hostifyLegacyMigration 1.24.0):** the inbox's messages
- **feat(legacy migration 4.9a, hostifyLegacyMigration 1.24.0):** the inbox's conversations
- **fix(legacy migration 4.8a, hostifyLegacyMigration 1.24.0):** a channel's stay names its seeded source (D34)
- **fix(legacy migration 4.8e, hostifyLegacyMigration 1.24.0):** a tag of a seeded name is the seeded tag (D33)
- **feat(legacy migration 4.13, hostifyLegacyMigration 1.24.0):** the archive's writer (D30)
- **docs(legacy migration 4.8):** the gate after the 1.23.0 build, 33 of 33
- **feat(hostifyLegacyMigration 1.23.0):** legacy migration 4.8 — the stays with their details, lines, changes and payments
- **feat(legacy migration 4.8e, hostifyLegacyMigration 1.23.0):** the stay's payments and the payment schedules
- **feat(legacy migration 4.8d, hostifyLegacyMigration 1.23.0):** the stay's changes, imports and channel records
- **feat(legacy migration 4.8c, hostifyLegacyMigration 1.23.0):** the stay's lines and accounting
- **feat(legacy migration 4.8b, hostifyLegacyMigration 1.23.0):** the stay's details
- **feat(legacy migration 4.8a, hostifyLegacyMigration 1.23.0):** the stays
- **docs(legacy migration 4.7):** the gate after the 1.22.0 build, 32 of 32
- **feat(hostifyLegacyMigration 1.22.0):** legacy migration 4.7 — guests, check-ins, check-in forms, authorities, guide templates
- **feat(legacy migration 4.7e, hostifyLegacyMigration 1.22.0):** the guest app's guide templates
- **feat(legacy migration 4.7d, hostifyLegacyMigration 1.22.0):** the connections to the authorities and what was sent
- **feat(legacy migration 4.7c, hostifyLegacyMigration 1.22.0):** the check-in forms and the rental agreements
- **feat(legacy migration 4.7b, hostifyLegacyMigration 1.22.0):** the online check-ins and their registered guests
- **fix(legacy migration 4.7a):** an encrypted-only guest contact is carried sealed for the load to open
- **feat(legacy migration 4.7a, hostifyLegacyMigration 1.22.0):** the account's guests
- **fix(legacy migration 4.6, hostifyLegacyMigration 1.21.1):** a fee condition the original does not know is switched off; the push gate 31 of 31
- **feat(hostifyLegacyMigration 1.21.1):** fees, VAT and fee templates; a fee condition the original does not know is switched off
- **docs(hostifyLegacyMigration 1.21.0):** the plan's phases in English in every comment and column rule
- **docs(hostifyLegacyMigration):** English phase labels in the source sources mapper and the changelog
- **feat(legacy migration 4.6, hostifyLegacyMigration 1.21.0):** fees, VAT and fee templates; the extract takes no other customer's catalogue rows
- **feat(data updates):** the header names what a data update locks — tests, texts, plan 10B-4 (build-config 1.0.567)
- **docs(legacy migration 4.5d):** the push gate after the build — 28 of 28
- **build:** hostifyLegacyMigration 1.20.0 (legacy migration 4.5c calendar of Cal2, 4.5d seasons, iCal, monthly prices)
- **feat(legacy migration 4.5d, hostifyLegacyMigration 1.20.0):** seasons, iCal imports, monthly prices
- **feat(channels):** the channels wait while a data update holds a model lock (hostifyListings 1.71.0, rentalEngine 1.26.0, build-config 1.0.566)
- **feat(legacy migration 4.5c, hostifyLegacyMigration 1.19.0):** the calendar of Cal2
- **fix(client):** the legacy archive's drawer form follows the sections convention
- **test(legacy migration 4.5b):** the push gate after the restart — 27 of 27
- **build:** hostifyLegacyMigration 1.18.0 — mapper 4.5b, the nightly calendar of Cal1
- **feat(legacy migration 4.5b, hostifyLegacyMigration 1.18.0):** the nightly calendar of Cal1
- **feat(data updates):** a locked model's write is answered before any hook — tests, writesInto, plan 10B-2 (build-config 1.0.564)
- **fix(build):** a build that stops no longer leaves the project without its services (build-config 1.0.563)
- **test(legacy migration 4.5a):** the push gate after the restart — 26 of 26
- **feat(data updates):** model locks — tests and plan 10B-1 (hydra-dbUpdate 1.3.0)
- **build:** hostifyLegacyMigration 1.17.0 — mapper 4.5a, the rate plan
- **docs(channel-workers plan 30):** point 9 — the keys in the local Workers, the sign-in refused while the account waits for approval; BR-319 fixed and deployed (booking 0.12.76)
- **feat(legacy migration 4.5a, hostifyLegacyMigration 1.17.0):** the rate plan
- **fix(booking 0.12.76):** a refused provider sign-in is said as one — never "Booking.com did not answer" (BR-319)
- **test(legacy migration 4.4e):** the push gate after the restart — 25 of 25
- **docs(channel-workers plan 30):** points 8 and 9 — the Connectivity Portal seen, our machine account Hostify-Next-Testing created, waiting for approval
- **build(hostifyLegacyMigration 1.16.0):** mapper 4.4e — what a listing tells the guest
- **feat(legacy migration 4.4e, hostifyLegacyMigration 1.16.0):** what a listing tells the guest
- **test(legacy migration 4.4g):** the push gate after the restart — 24 of 24; no group or link is required of the customer
- **build(hostifyLegacyMigration 1.15.0):** mapper 4.4g — the links between listings
- **feat(legacy migration 4.4g, hostifyLegacyMigration 1.15.0):** the links between listings
- **docs(legacy migration plan 4.4f):** the push gate after the restart — 23 of 23
- **build(hostifyLegacyMigration 1.14.0):** mapper 4.4f — rental types, units and buildings
- **feat(legacy migration 4.4f, hostifyLegacyMigration 1.14.0):** rental types, units and buildings
- **docs(legacy migration plan 4.4d):** the push gate after the restart — 22 of 22
- **build(hostifyLegacyMigration 1.13.0):** mapper 4.4d — the listing's tags, management settings, revenue targets, notes and company

## 1.0.94 — Demo messages are never delivered; rooms, beds and amenities in the customer migration (2026-12-18)

This release keeps the demo data from reaching anyone: every demo phone now carries the demo mark, and a message to a demo address goes the usual way (it is logged with its preview and shows as sent) but is never delivered. The customer migration now carries the listings' rooms, beds and amenities, and the platform's plugin monitoring and its system administrator agent are more reliable.

New and changed:
- Settings › Demo data: every phone of the demo guests, stays, owners, staff, companies and brands now ends in ".test", like the demo e-mails. An e-mail or a text message to a demo address or number goes the standard way (queued, rendered, logged with its preview and confirmed as sent) but never leaves Hostify. A message with demo and real recipients reaches only the real ones. A demo account generated before this release keeps its old phone numbers until its demo data is generated again.
- Guests: a phone with the demo mark is accepted, so a demo guest can be edited and saved.
- Customer migration from the original Hostify (platform staff): the listings' rooms come over with their beds, and the amenities with their count and details. A property shared by several listings gives its content to each of them.

Fixed:
- Channels › Booking.com: the Legal ID check says why it could not ask Booking.com, in the four languages, instead of failing with a server error.
- Platform monitoring (platform staff): a plugin registered again under a new id is no longer shown as missing, and a problem still open after its task ended becomes a task again.
- System administrator agent (platform staff): a command is no longer refused because the text it only writes names a service or a machine; the agents board shows a task still at work as "working", not as ended in 1970.

- **fix(legacy migration 4.4d):** the listing's signature is a model row of the archive in the coverage manifest
- **feat(legacy migration 4.4d, hostifyLegacyMigration 1.13.0):** the listing's tags, management settings, revenue targets, notes and company
- **feat(demo data):** every demo phone carries the demo mark; a message to a demo address is confirmed, never delivered
- **docs(legacy migration plan 4.4c):** the push gate after the restart — 21 of 21
- **fix(agents board):** a task still at work shows "working" — red test first (hydra-partner 1.90.4)
- **fix(sysadmin agent):** the guard reads the command, not the text it writes — red test first (hydra-partner 1.90.3)
- **build(hostifyLegacyMigration 1.12.0):** the listing's rooms, beds and amenities; a property shared by several listings (legacy migration 4.4c)
- **feat(legacy migration 4.4c, hostifyLegacyMigration 1.12.0):** the listing's rooms, beds and amenities; a property shared by several listings
- **docs(channel-workers plans 15, 17, 30):** the Booking progress of 2026-12-18 — the log, the next step, the pointers
- **fix(plugin monitor):** an incident still open after its task ended is a task again — red test first (hydra-partner 1.90.2)
- **docs(channel-workers plan 30):** point 7 — booking 0.12.75 deployed
- **fix(plugin monitor):** a plugin registered again under a new id clears its "missing" — red test first (hydra-partner 1.90.1)
- **docs(channel-workers plan 30):** point 6 done — the Booking screen in the demo account, defect BR-318 found and fixed
- **fix(booking 0.12.75):** the Legal ID Check says why it could not ask Booking.com — never a 500 (BR-318)

## 1.0.93 — Booking.com fees, taxes and connection requests; listing photos in the customer migration (2026-12-18)

This release brings Booking.com closer to the original: taxes in percent, the fee types Booking.com takes, a check of what each fee push changed, readonly rates left alone and the hotels' requests to connect. The customer migration now carries the listings' photos, and a new installation always has its plugins' service account.

New and changed:
- Channels › Booking.com: a hotel's request to connect to Hostify, waiting at Booking.com, shows up as a property to import. Import approves the request at Booking.com, Decline declines it there. Nothing is approved or declined without a person.
- Channels › Booking.com: a tax in percent (a lodging tax, a VAT) now reaches Booking.com with its base — the room price, or the room price and the fees, as the listing taxes them. A mix the site cannot take is held and named.
- Channels › Booking.com: before fees go, the fee types Booking.com accepts decide what is sent. A discontinued type or a mode the type does not take is left out and named; the rest goes.
- Channels › Booking.com: the fees push names what it replaces, adds or removes at Booking.com, and a value Booking.com ignored or kept different shows in the connection's fees report.
- Channels › Booking.com: the request id Booking.com gives every answer is kept with the error and in the log, so its support can find the request.
- Customer migration from the original Hostify (platform staff): the listings' photos come over in their order, the first as the cover, with their captions, rooms and Booking.com tags, each from its largest file. A photo the channel knows keeps the channel's link.

Fixed:
- Channels › Booking.com: a rate that can be changed only in Booking.com's own extranet is imported switched off and is never the room's standard plan, so the room's prices and stay rules are no longer refused because of it.
- Platform: the plugins' service account is created on a new installation even when its password could not be handed over; the super administrator can set one.

- **fix(customer migration, hostifyLegacyMigration 1.11.1):** the owners' mapper reads its after step by its kind — the release's type check passes
- **docs(channel-workers plan 30):** point 6 — the Booking Workers on this machine after the database was recreated (the screen waits for the client)
- **docs(channel-workers plan 30):** point 7 — booking 0.12.74 deployed
- **docs(channel-workers plan 30, Booking register):** points 3 and 4 compared — BR-316, BR-317 (the host's), the min-stay mode finding for the legacy migration
- **fix(booking 0.12.74):** a readonly rate is never pushed (BR-316)
- **test(legacy migration 4.4b):** the push gate counts the plan's records by model and op
- **fix(users):** the plugins' developer is seeded even when its password cannot be handed over — red test first (hydra-user 1.18.5)
- **docs(channel-workers plan 30, Booking register):** point 2c-3 — BR-315, the reads around the fees POST
- **fix(booking 0.12.73):** the fees push names what it changes at Booking.com and checks it after the POST (BR-315)
- **docs(channel-workers plan 30):** point 7 — booking 0.12.72 deployed
- **docs(channel-workers plan 30, Booking register):** point 2c-2 — BR-314, the charge type list
- **fix(booking 0.12.72):** Booking.com's charge type list decides what of the fees goes (BR-314)
- **docs(channel-workers plan 30, Booking register):** point 2c split in four; 2c-1 BR-313 the percentage tax
- **fix(booking 0.12.71):** a percentage tax reaches Booking.com with its base (BR-313)
- **build(hostifyLegacyMigration 1.11.0):** the listing's photos — only the largest file, the channel's photo id as the key (legacy migration 4.4b, R11)
- **feat(legacy migration 4.4b, hostifyLegacyMigration 1.11.0):** the listing's photos — only the largest file, the channel's photo id as the key (R11)
- **docs(channel-workers plan 30):** point 7 — booking 0.12.70 deployed with the res migrations 0008 and 0009
- **fix(booking 0.12.70):** the connection requests' list names Booking.com's address from site/environment.ts (the addresses guard)
- **docs(machine move):** 1.0.92 on a clean production database — 262 indices, the plugins and channels registered
- **docs(channel-workers plan 30, Booking registers):** point 5b — BR-206..208, BC-358..360 brought in; suite entry of the new test
- **feat(booking 0.12.70):** the properties' requests to connect — read, approved on Import, declined on Decline (BR-206..BR-208)
- **docs(channel-workers plan 30, Booking register):** point 2d — BR-312, the REST request id
- **fix(booking 0.12.69):** Booking.com's request id of a REST answer is kept, and on a contracts operation (BR-312)
- **docs(channel-workers plan 30, Booking registers):** the original's aws-booking read (read only) — the connection-request paths for BR-206..208, BC-358..360; one default machine account reads the queues (BR-218)

## 1.0.92 — A clean start: data updates run with each release, customer migration, channel fixes (2026-12-18)

This release starts the platform on a clean database: every data model is at its newest version, and from now on a release brings its data updates as a step of its own — they run once, before the new servers take any traffic, and their progress can be followed. It also brings the first parts of moving a customer over from the original Hostify, and fixes in the channels and the inbox.

New and changed:
- Platform Admin › Logs › Data updates: the data updates of this release — which ran, which wait, how far a running one got, and each one's log. The page only shows; nothing on it starts or stops an update.
- Releases: the data updates run before the new servers take traffic, and a server whose database misses one does not take traffic until it has it.
- System reports, document fields and the tax catalogue stay equal to what the platform ships, updated with each release.
- Customer migration from the original Hostify (platform staff): an account can be copied over as it is in the original — its people, roles and API keys, its owners with their companies and contacts, its catalogues and its listings — with its trial end and plan as the original has them. While a migrated account is being checked, none of its guests, owners or team can be reached by a message. Rows the platform does not hold yet are kept in Platform Admin › Logs › Legacy archive.

Fixed:
- Channels: a listing linked to a channel connection that is not listed at the site (an imported one, for example) gets its first full sync of prices and availability.
- Inbox: a message the host writes directly on a booking site (Airbnb, Booking.com) shows as the host's own sent message, not as the guest's, and the AI no longer answers it.
- Channels › Booking.com: the minimum and maximum stay go in a request of their own, and a night opened by hand in the calendar (Force availability) opens on Booking.com without its notice and booking-window limits, as the calendar sells it.
- Channels › Airbnb: messages and booking notifications reach the platform through the company relay.

- **docs(channel-workers plan 30):** point 5 — the original's aws-booking found in us-west-1 (names only); point 8 — no portal sign-in in AWS
- **test(legacy migration 4.4a):** the push gate checks that the plan makes the customer's listings
- **docs(channel-workers plan 30):** point 7 — booking 0.12.68 deployed to production, health 200
- **fix(calendarFrontDoor 1.3.8, booking BR-310/BR-311):** forcedOpen on every night of the availability search; plan 30 point 2a-2b
- **fix(booking 0.12.68, calendarFrontDoor 1.3.8):** the stay rules in a request of their own (BR-310); a night opened by hand goes with 0H and 360D (BR-311)
- **docs(machine move 10A-6):** the release's Job is on production's Argo CD (docker 1423dda) — synced, nothing ran on the 1.0.91 image
- **build(hostifyLegacyMigration 1.10.0):** the listing itself — Core's record with its PMS copy merged (legacy migration 4.4a)
- **feat(legacy migration 4.4a, hostifyLegacyMigration 1.10.0):** the listing itself — Core's record with its PMS copy merged
- **test(legacy migration):** the refusal's code is read from the registry, not written as a number
- **docs(channel-workers plan 30):** Booking.com from the finished code to the live check — the original pulled again, the points
- **docs(machine move 10A-6):** the local API runs on the runner "release" — readyz and the Data updates page checked
- **docs(channel-workers plan 29):** points 5-8 stay open until Monday 2026-12-21, as the user said
- **feat(machine move 10A-6, build-config 1.0.561):** Hostify's data updates run as a step of the release — dbUpdate's runner "release"
- **docs(channel-workers plans 15, 17, 29):** plan 29 points 2 and 9 done — 8 of 12; the rest is the user's (Boyan, the V2 portal, production)
- **feat(channels tools 0.11.0, airbnb 0.21.3, channels 0.35.271):** {to} — the relay's address that names its target, for Airbnb's two URLs
- **test(machine move 10A-6a):** a run of the data updates ends in dbUpdate's finalInit — red before hydra-dbUpdate 1.2.3
- **docs(legacy migration R11):** photos — only the largest is downloaded, our platform makes every size the channels take
- **docs(machine move 10A-6):** the data updates' docs and skill for the runner "release", and a guard over Hostify's update folder
- **docs(channel-workers plan 29):** points 11-12 done — an imported, unlisted connection syncs; the availability check answers before any booking
- **fix(hostifyListings 1.70.7):** a linked connection the person has not listed gets its first full sync; plan 29 points 10-12
- **fix(channel-hub 0.10.13, hostifyListings 1.70.7, channels 0.35.270):** a connection the person has not listed is synchronised
- **build(hostifyLegacyMigration 1.9.0):** the owners, the companies and the contacts; every owner gets its company (legacy migration 4.3, D12)
- **feat(legacy migration 4.3, hostifyLegacyMigration 1.9.0):** the owners, the companies and the contacts; D12 — every owner gets its company
- **docs(channel-workers plan 29):** the inbound tests again in the recreated demo account — all through the relay; three findings
- **feat(machine move 10A-5, hostify 1.0.212):** the release runs the data updates before the API, and `npm run server` runs them first
- **build(hostifyLegacyMigration 1.8.0):** two kinds of migration — the core models whole, conversations and logs by their newest rows (legacy migration R10)
- **feat(legacy migration R10, hostifyLegacyMigration 1.8.0):** two kinds of migration — the core models whole, conversations and logs by their newest rows
- **docs(channel-workers plan 29):** register-all registers the hub; VRBO and HomeToGo connected in the new demo account
- **build(hostifyLegacyMigration 1.7.0):** the original's catalogues → ours (legacy migration 4.2)
- **feat(legacy migration 4.2, hostifyLegacyMigration 1.7.0):** the original's catalogues → ours
- **fix(register-all, partner-plugins 1.13.4):** the Channel Hub is registered with the channels, first of them
- **fix(register-all, partner-plugins 1.13.4):** the Channel Hub is registered with the channels, first of them
- **docs(legacy migration 4.1):** the local stack's live schema against the declarations — nothing undeclared, 11 newer columns absent
- **build(hostifyLegacyMigration 1.6.0):** the mappers' contract and the account, its people, roles and API keys (legacy migration 4.0-4.1)
- **feat(legacy migration 4.0-4.1, hostifyLegacyMigration 1.6.0):** the mappers' contract and the account, its people, roles and API keys
- **docs(channel-workers plan 29):** the local database reset — plugins and channels registered again, the demo account and Airbnb back; the hub's key a gap of register-all
- **docs(legacy migration, D15):** decided — the super administrator sets a migrated account's Trial and plan, as staff do in the original
- **docs(machine move 10R.2):** the local database is empty and seeded again — the plugins' developer too
- **fix(plugins, build-config 1.0.560):** the plugins' developer is seeded under Aero Keys — its password is a declared secret
- **docs(legacy migration 3.6):** the push gate 18/18 on the recreated database
- **test(channels, booking):** the rates test names the listing model as 000_listing.ts — the update line was reset
- **feat(data updates):** the update line is reset — one model version, an empty database, no old migrations (build-config 1.0.559, hydra-guest-guide 1.31.0)
- **fix(hostifyLegacyMigration 1.5.0):** the Trial end as a date-time; a step's null field removed
- **fix(legacy migration 3.6, hostifyLegacyMigration 1.5.0):** the Trial end as a date-time; no null in a step; the store's check in the tests
- **docs(channel-workers plan 29):** messages through the relay — the guest's in, the host's on Airbnb fixed to outbound and seen live
- **feat(hostifyLegacyMigration 1.5.0, hostifyBilling 1.17.0, build-config 1.0.558):** the migrated account keeps the original's state
- **feat(legacy migration 3.6, R9; hostifyLegacyMigration 1.5.0, hostifyBilling 1.17.0, build-config 1.0.558):** the migrated account is a full copy, not a new service
- **fix(inbox, hostifyAutomations 1.58.1):** the host's own message written on a booking site is the host's — outbound, delivered
- **fix(inbox, hostifyAutomations 1.58.1):** the host's own message written on a booking site is the host's — outbound, delivered, never the guest's
- **docs(channel-workers plan 29):** Airbnb's inbound simulated through the company relay to the local API — check, booking, alteration, cancellation
- **docs(machine move 10A-3):** the Data updates page seen in the browser (the runner "start" note, light and dark)
- **test(legacy migration 3.5):** the push gate green with the contacts count — 16 of 16
- **feat(platform admin):** Logs › Data updates — the data updates of the release, their progress and logs, read-only (machine move 10A-3)
- **feat(platform admin):** Logs › Data updates — the data updates of the release, their progress and logs, read-only (machine move 10A-3)
- **docs(channel-workers plan 29):** the original's Airbnb Lambda routes every environment — production and stage1 — by listing
- **docs(channel-workers plan 29):** the original's Airbnb ingress read in AWS — signature mode; one change on their side, the relay's forwarded headers and timeout on ours
- **feat(seed):** the system reports, the document fields and the tax catalogue follow their seed by declaration (machine move 10A-2)
- **feat(hostifyLegacyMigration 1.4.0):** a migrated customer's contacts made unreachable while we test; the plan counts them
- **feat(legacy migration 3.5, hostifyLegacyMigration 1.4.0):** no real person reachable through a migrated account while we test
- **test(data updates):** the release runner's contract, history, lease and start check (machine move 10A-1)
- **docs(machine move Phase 10):** M25 decided — the reset takes the engine modules' models too
- **docs(machine move Phase 10):** data updates stay files in the code, run by themselves; the panel only watches (M19, M26, M27 decided)
- **test(legacy migration 3.3):** the push gate green — 15 of 15
- **docs(machine move Phase 10):** releases without downtime, data updates from the panel, the reset to version 0, database upgrades — proposed
- **test(relay guard):** the personal relay as deployed (1.2.3, the key store's origins); plan 29 points 3-4 done
- **fix(airbnb 0.21.2, partners-shared 1.5.6, channels 0.35.269):** the plugin guards green again
- **fix(hostifyLegacyMigration 1.3.0):** the migrated account's currency in the platform's lower-case code
- **fix(legacy migration 3.3, hostifyLegacyMigration 1.3.0):** the account's currency in the platform's code; the gate's own session
- **test(callback-relay 1.3.0):** the company relay's allowed domains for /to/; plan 29 point 1 done
- **feat(callback-relay 1.3.0):** an address that names its own target — /to/<host>/<path> and /to/machine/<machine>/<path>
- **feat(hostifyLegacyMigration 1.3.0, build-config 1.0.557):** /api/legacyMigration — start, upload, plan, status
- **feat(legacy migration 3.3, hostifyLegacyMigration 1.3.0, build-config 1.0.557, hostify 1.0.211):** start, upload, plan, status and legacy:push
- **feat(client 1.5.374, build-config 1.0.556, hostifyLegacyMigration 1.2.1):** the legacy archive
- **feat(legacy migration 3.2, build-config 1.0.556):** the legacyArchiveRow model
- **feat(legacy migration 1.6, hostify 1.0.210, hostifyLegacyMigration 1.2.1):** the inventory reads the seeds and the migrations
- **docs(channel-workers plan 29):** the target is in the relay's address; requirements for Boyan's team
- **feat(legacy migration 2.7, hostifyLegacyMigration 1.2.0):** sealed snapshots

## Поправени бъгове според версията

- **QA-749** — 214-listing-faqs: a FAQ goes through its form — сега в `bugs/new/1.0.87--214-listing-faqs--a-faq-goes-through-its-form--e5c6a867.md`
- **QA-748** — 506-settings-reservation-sources: a QA source goes through its form and is offered to a new reservation; the system sources by their state — сега в `bugs/new/1.0.87--506-settings-reservation-sources--a-qa-source-goes-through-its-form-and-is-offered-t--c7a07588.md`
- **QA-740** — 600-documents-menu-look: administrator: the Documents group holds the ten pages; each opens, is presentable, its grid and views are there; nothing is written — сега в `bugs/new/1.0.87--600-documents-menu-look--administrator-the-documents-group-holds-the-ten-pa--4bce1209.md`
- **QA-727** — 218-listings-grid: every column sorts and filters (Default view) — сега в `bugs/new/1.0.86--218-listings-grid--every-column-sorts-and-filters-default-view--e604c899.md`
- **QA-726** — 228-listing-content: rights: housekeeper only reads Rooms — сега в `bugs/new/1.0.86--228-listing-content--rights-housekeeper-only-reads-rooms--eddc7154.md`
- **QA-725** — 229-listing-fees-min-stay: the auto pricing rule form names its listing — сега в `bugs/new/1.0.86--229-listing-fees-min-stay--the-auto-pricing-rule-form-names-its-listing--c8acbcd4.md`
- **QA-729** — 113-settings-roles-clone: Clone of Manager keeps the channel and plugin rights, a second role of the same name is refused, the copy is deleted — сега в `bugs/new/1.0.87--113-settings-roles-clone--clone-of-manager-keeps-the-channel-and-plugin-righ--2bc5e794.md`
- **QA-747** — 110-settings-listing-tags: the page opens through the menu and the Create form behaves — сега в `bugs/new/1.0.87--110-settings-listing-tags--the-page-opens-through-the-menu-and-the-create-for--2d4cba05.md`
- **QA-724** — 253-operations-calendar-event: an all-day event is drawn in the Day view — сега в `bugs/new/1.0.86--253-operations-calendar-event--an-all-day-event-is-drawn-in-the-day-view--a9fd465a.md`
- **QA-750** — 504-settings-companies: a Client company goes through its form; its switches stay off — сега в `bugs/new/1.0.87--504-settings-companies--a-client-company-goes-through-its-form-its-switche--bf8a4c32.md`
- **QA-737** — 503-settings-custom-fields: a guests’ field: Data shape, a value on our guest, its column; removed from the guest form; never required — сега в `bugs/new/1.0.87--503-settings-custom-fields--a-guests-field-data-shape-a-value-on-our-guest-its--4a7e8721.md`

Спековете на тези бъгове се пускат първи; бъг в `for-verification` се проверява с приоритет, бъг в друго състояние — казва се на човека.

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
