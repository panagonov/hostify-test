# Версия 1.0.121 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.108
- Прочетено от GET /version/changelog на 2026-12-29T08:39:08.078Z

## 1.0.121 — Airbnb: the sign-in comes back to the application; a finished upload's log says Done (2026-12-28)

A small release that keeps two things repaired today. Nothing changes on the screens of the application itself.

New and changed:
- Releases: on the build server the log of a channel and plugin upload that ended says how it ended — "Done", or "Stopped" for one a person stopped. It said "Unknown". This is on the build server already.

Fixed:
- Channels › Airbnb › Connect: on production the Airbnb channel was not given the address through which a sign-in at Airbnb comes back to the application — it had been set by hand on the development machine only — so a sign-in started there would have been refused by Airbnb → every upload of the channel sets the address by itself, in every environment. On production it was set today; this release keeps it so for the uploads that follow.

- **docs(build server):** the control 1.31.1 is live - an ended step's log no longer says "Unknown"
- **docs(channel plan 33):** N21 is on production - Airbnb's Workers hold the sign-in's return address; the channel is on for "Channel Tests", the first sign-in ran out
- **test(build server):** a log that ended says how, in words - a step's log said "Unknown" on the live page (hostify 1.0.308)
- **docs(channel plan 33):** N20 is on production - booking 0.12.101 since 2026-12-28 10:14 UTC, with the release 1.0.120
- **docs(build server):** the release 1.0.120 - both runners 1.31.0, Booking.com uploaded from the card; the builds' cache measured
- **docs(channel plan 33):** N21 - the sweep of the kind: every channel's setting names, the development machine against production
- **docs(channel plan 33):** the finding N21 - production's Airbnb Workers held no return address for a sign-in; the deploy tool gives it now
- **fix(channels deploy tool 0.18.3):** the relay's address of a site's sign-in is the tool's to give - production's Airbnb Workers held none (channels 0.35.355)
- **docs(channel plan 33):** the pages say what is released - 9 of 10 points, the findings N7 and N12-N19 are on production, N20 rides with the candidate 1.0.120
- **docs(channel plan 33):** the Booking.com stay seen on production's screen - one record, cancelled by the guest, as at the development machine

## 1.0.120 — Booking.com: no missed cancellation with several hotels; channel updates shown row by row (2026-12-28)

This release repairs one thing a host with several Booking.com hotels could meet, and makes the upload of channel and plugin updates on the build server readable when there are many of them. The rest is tests and documentation.

New and changed:
- Releases: on the build server every channel and plugin update is a row of a table — its name, whether it waits, is being uploaded now, is uploaded, failed or is held back, and its version or the reason. The one in work is marked, and a line above the table counts them.
- Releases: after a look at what would be uploaded, one button uploads all of them. It asks once before it starts.
- Releases: a step's "Output" and "Stop" stand apart at the end of its line, and its buttons keep their place — while a step goes on they are switched off, not moved.
- Releases: the bar above an open log is one row, with "Follow the end" at its right end. The same state has the same colour on every page of the build server.
- The table is seen from the first upload after this release; the other changes are on the build server already.

Fixed:
- Channels › Booking.com, an account with several hotels: a reservation that Booking.com no longer listed among the hotel's reservations — a guest's cancellation that the usual way did not deliver — was not read again, so the stay stayed accepted and its nights closed → it is read again, the stay is cancelled and its nights are sent back to Booking.com. An account with one hotel always worked.
- Channels › Booking.com › Reviews, an account with several hotels: a reply to a review could not tell which hotel the reservation was of → it is the reservation's own hotel.

- **docs(build server):** the control 1.31.0 is live - migration 0015 and the Worker, on the owner's yes
- **docs(channel plan 33):** the workstream's index says where the plan stands - 8 of 10 points, the Booking.com cycle measured in two environments
- **test(channels):** a host's stay names no hotel id and no room id of a booking site - a guard of the kind, and the first Booking.com reservation followed through two environments (hostify 1.0.307)
- **fix(booking 0.12.101):** in an account of several hotels a live stay the summary lost is read again - its hotel is the one the reservation was told under, then the room of its channelListing (BR-363, channels 0.35.354)
- **test(build server):** a step's plugins as a table - which is in work, which is done, which waits - and the pages' new lines (hostify 1.0.306)
- **feat(plugin release):** each plugin is said as the course goes - a row of the build server's table (partner-plugins 1.28.0)
- **docs(plugin release):** the first run - Booking.com uploaded from the build server with no release of the application
- **docs(plugin release):** the first look ran by itself for the candidate 1.0.119 - "would go: booking", 80 as the repository
- **docs(channel plan 33):** the reading of Booking.com's reservations is on in production for the test hotel - a setting only, the first reconcile ran, both environments read without a refusal

## 1.0.119 — Forms write only what a person chose: saving no longer switches rules, units or hotels on (2026-12-28)

This release closes one kind of mistake in the forms: a switch that a form showed as on, although the record had it off or did not hold it at all, was written at the first save of anything else. It is also the first release whose channel and plugin updates the build server can describe and upload by itself.

New and changed:
- Automatic message, payment, task and invoice rules, check-in forms, units, listing groups, policies, companies, fiscal series, city night limits and default assignments: a new record still opens Active; an existing record shows exactly what it holds.
- Task rules: "Apply to existing reservations" shows On for a rule that has no setting — which is what such a rule does.
- Listing groups: a new group shows Shuffle as it will be stored.
- Releases: from this release on, a candidate's card on the build server says which channel and plugin updates it would upload and why the others stay, and a person can upload them from there with no release of the application. A release uploads the changed ones by itself, after the application.

Fixed:
- The records above: one made by an import, by the assistant or through the API, and never switched on, opened with Active on, and saving any other change switched it on — a rule began to send messages, make charges, tasks or invoices, a unit was counted in its group and listed, a company invoiced guests → saving changes only what the person changed.
- Channels › a hotel › Edit: saving the form of a hotel that held no Active sent the booking site a status command → nothing is sent unless the person changes the switch.
- Channels › a hotel: switching a hotel on also told the booking site to open it for booking → "open for booking" is sent only when the person changes that switch.
- Listings › a listing › Units: a unit opened from the listing's Units tab was switched on at its first save → it keeps what it holds.
- Asana rules: switching on a rule that had no interval wrote "1 day" and moved its tasks by a day → an interval is filled in only for a new rule.
- Task rules: saving a rule's name made the tasks of every accepted stay again, and a rule saved with the switch showing Off still made a task per stay → the switch shows what the rule does, and tasks are made again only when a person changes it.

Worth a look after this release, nothing has to be done:
- A task rule that was meant to skip the existing reservations: switch "Apply to existing reservations" off once.
- A value an earlier save wrote by itself (Active, an Asana rule's interval) cannot be told from the record alone; the record's history shows it, written together with another field in one save.

- **test(platform admin):** the super admin's menu test knows the person's menu in the navbar's bottom group (hostify 1.0.305)
- **docs(plugin release):** the step's key is on the machine - the first look comes with the next candidate, and why not 1.0.118's
- **fix(channels):** switching a hotel on no longer opens it at the channel - the status command names "open for booking" only when the person changed it (hostifyListings 1.78.4, build-config 1.0.681, hostify 1.0.304)
- **fix(server, channels):** the built copy of the hotel status command names "open for booking" only when the person changed it (hostifyListings 1.78.4)
- **fix(client, forms):** a form writes no value nobody chose - a unit's Active from the listing page, an Asana rule's interval, a task rule's back-fill switch, a new group's Shuffle (client 1.5.439)
- **fix(forms, tasks):** the form analysis of the pages of N15 - the listing page no longer switches a stored unit on, a task rule's back-fill switch is compared by meaning, the guard reads the related grids (build-config 1.0.680, hostify 1.0.303)
- **docs(plugin release):** 1.0.118 is live, the control is 1.30.0, every Worker but Booking.com's carries a mark - the step's key waits for the owner's sign-in
- **docs(channel plan 33):** the three commits of N14 and N15 are in; the look at production waits for a sign-in
- **fix(client, forms):** a record the server reads as not in use is no longer switched on by its form - Active is a new record's value on twelve pages, the Asana rule's two flags the same (client 1.5.438)
- **fix(forms, channels):** a page default no longer switches a stored record on - a hotel's status command compares Active by meaning, the guard of the kind reads the server's side (build-config 1.0.679, hostify 1.0.302)
- **docs(build-server plan, part W):** the 63 plugin apps run the release's build with a mark - uploaded by hand once, the channels wait for 1.0.118
- **docs(build-server plan, part W):** the candidate 1.0.118 is on build; production's Workers read for the first time - what is uploaded by hand once

## 1.0.118 — Channels: content of a mapped room reaches the site; Save no longer lists a channel listing (2026-12-27)

This release repairs three things in Channels that a person could meet, prepares a channel to run in two versions side by side, and lets the build server put out the Workers of the channels and of the plugin apps. Most of it is behind the scenes.

New and changed:
- Channels: a channel can have a second version beside the first — a new plugin of the same channel, with its own address. Each channel account works through one version at a time, and a new account is connected through the version the catalog names. Every channel has one version today, so nothing changes for a person yet.
- Channels (platform administrator): an account can be tried on the other version of its channel, moved to it and moved back, by commands. No screen offers it yet.
- Apps: a plugin that is a version of a channel cannot be switched off or removed while channel accounts still work through it; the answer says how many accounts hold it.
- Releases: the build server now knows the Workers of the channels and of the plugin apps. On a candidate's card it says which of them a release would upload and why the others stay, and a person can upload them from there with no release of the application. A release uploads the changed ones by itself, after the application. This starts working once the build server itself is updated; until then they are uploaded by hand, as before.
- Channel screens of Booking.com, Trip.com, Agoda, Expedia and Simplex: a hotel whose import has not ended is shown as being read, not as connected, and the screen reads again by itself. These arrive with each channel's own update.

Fixed:
- Channels › a mapped room: when a room of a booking site was mapped to a listing, the listing's content did not reach the site — only its calendar did → both are sent now.
- Channels › a channel listing › Edit: saving the form after changing anything else, a markup for example, could switch "Listed" on by itself and open the property for sale at the booking site → "Listed" changes only when a person changes it. A connection the old form already listed stays listed; it is switched off in its Actions tab.
- Listings › Cancellation policy: the first save of a policy could send the content of every connected channel listing to its booking site although nothing had changed → content is sent only when the policy really changes.
- Channels › a channel account › Reconnect: a switched-off account could be brought back with an ID that another account had connected meanwhile, so two accounts held one ID → the answer is "This account ID is already connected to a Hostify account and cannot be connected twice."

- **fix(channels):** a page default written on edit no longer starts a command at a channel - Listed is a new record's value, the policy's "No refund" flag is compared by meaning; the guard of the kind (build-config 1.0.678, hostify 1.0.301)
- **docs(build-server plan, part W):** the card seen in a browser, the look's list, and a hunk committed in the wrong place
- **docs(changelog):** the look's follow-up line stands in its own entry, 1.0.300
- **test(plugin release):** a look leaves a list - a line for each plugin that stays, with why (partner-plugins 1.27.1)
- **fix(client, channels):** a channel listing's edit form no longer writes Listed by itself - a new record's default is answered before the form fills (client 1.5.437)
- **fix(plugin release):** what a look leaves is a list, not a paragraph (partner-plugins 1.27.1)
- **feat(plugin release):** the build server shows what a release would upload, and uploads by a person's word with no release (build-config 1.0.677, hostify 1.0.300)
- **feat(plugin release):** the step says what a release would upload, and uploads nothing then (partner-plugins 1.27.0)
- **docs(plugin release):** the step's Cloudflare key - the key store's side is set; plan W3.7 step 1 done, W3.12 the trap of a sync over a bare list
- **fix(channels):** the step of a move between two versions hears of a field the same write emptied (build-config 1.0.676, hostify 1.0.299)
- **fix(channels):** a mapped room's content update is no longer replaced by its calendar push - every command of the hook is an object of its own; the guard of the kind (build-config 1.0.675, hostify 1.0.298)
- **docs(channels plan 33):** the other session's move commands, its two builds and its two guards - what was measured locally and what stays unbuilt
- **docs(build-server plan, part W):** the index says where the part stands - W5 written and proven, what waits for the owner
- **docs(channels):** the channel plugin and the environments point at a channel's versions; plan W6.1 done, W6.2 but the /deploy skill
- **feat(channels):** a version of a channel is switched off, removed or outranked only when no account would change its plugin by it (build-config 1.0.674, hostifyAutomations 1.70.0, hostify 1.0.297)
- **feat(channels tools):** a Worker's name and a queue's name belong to one plugin folder - a copied folder of a second version can not go up over the first one's Workers (channel tools 0.18.2, channels 0.35.353)
- **test(channels):** the proof of a channel's versions with a second version that exists in the tests alone - two accounts through two versions at once; an account tried, moved and moved back (hostify 1.0.296)
- **test(channel-hub):** an adopt whose plugin runs in shadow - the host is told through the dependency that exists, and what it is told is asserted
- **feat(channels):** a channel account is moved between two versions of its channel by commands - the trial, the release, the adopt, the way back (build-config 1.0.673, hostifyAutomations 1.69.0, hostify 1.0.295)
- **docs(channels):** the two commands of a move are safe to carry out again - the versions page and the plan's progress
- **fix(channels):** a release or an adopt whose round died is carried out again - never told "not known", never the role's confirm (channels 0.35.352)
- **docs(channels):** moving an account between two versions - the contract on the versions page; plan W5.4 and W5.5, the generic part written
- **feat(channels):** moving an account between two versions of its channel - the two commands as optional handlers of the res role, a fresh start of the catch-ups after an adopt, the hub's way of an adopt to the plugin it names (channels 0.35.351)
- **docs(channels plan W5.4, W5.5):** the move's second design after the channels' session's answers - the base's own mark of a released account waits for a real second version
- **docs(channels plan 33):** the hub's review and the move between versions answered from the code; Booking's guest messages queue - one reader an account
- **docs(channels):** the hub reads the accounts' plugins in a window of their own - the versions' page, the plan, the new test's home (hostify 1.0.294)
- **fix(channel-hub 0.10.16):** the plugins the accounts name are read in a window of their own; one ask for the accounts of a round's commands; the shard asks its account when its catch-up is given (channels 0.35.350)
- **test(channels):** a plugin's events name who hands them over - the guard of the kind; the versions' page says a plugin's own hand-over names the sender
- **fix(channels 0.35.349):** Airbnb's own hand-over names who hands the event over - the notice of a refused token refresh (Airbnb 0.23.3)
- **docs(channels plan W5.3):** the channels' session's read of the hub's code - eight findings that begin with a second record, the fixes in outline
- **docs(channels):** the channel skill and the channel plugin page point at a channel's versions (hostify 1.0.293)
- **docs(channels plan W5.4, W5.5):** an account released, adopted and moved - designed from the code; W3's points and the line's progress on pages of their own
- **feat(channels):** the channels' hub's copy of the versions' rule answers the one table; the hub's part of a channel's versions documented (hostify 1.0.292)
- **feat(channels):** the channels' hub sends an account's work to the account's plugin - a channel's versions; the envelope names who hands the events over (channels 0.35.348)
- **docs(channels plan 33):** Booking.com 0.12.100 is in production - uploaded by hand on the owner's yes; the day's earlier entries on a page of their own
- **docs(channels plan 33):** what waits for the owner - the upload of Booking.com 0.12.100 is asked on its own, apart from the three steps of its cycle in production
- **docs(channels plan W5.3):** one ask of the read window a round, never link by link; the bound of the catch-up's wait
- **docs(channels plan W5.3):** the hub's part after the channels' session's review - an account's plugin through the read window, the sender is the manifest's name, the alarm a log line alone
- **docs(channels plan W5.1):** the bridge's stamp proven on a real screen locally; what the hub's part waits for
- **docs(channels plan 33):** an account's plugin, live on this machine - a HomeToGo account connected from its screen is stamped and connects; an account from before the field works as before
- **docs(channels plan W5.3):** the hub's part of a channel's versions - what it does today, the change, the red tests; the channels' pages point at the versions' page
- **feat(channels):** a channel account names the plugin it works through - the fields, the stamp at connect; a channel's versions ordered by the plugin's own name
- **feat(channels):** the channels' pages follow the plugin the catalog names, a screen's new account names its plugin; versions ordered by the plugin's own name (client 1.5.436)
- **feat(channels):** which plugin a channel's work goes through - the rule of a channel's versions, in the inquiry mail; one table for every copy
- **docs(channels plan 33):** Booking.com's one queue - what an environment leaves at the site holds in every mode; the pace of two readers is not measured
- **feat(channels):** which plugin a channel's work goes through - the rule of a channel's versions, in the client (client 1.5.435)
- **docs(operations):** the plugins and the channels in a release - the build server's step, what stays for a person, what switches it on
- **test(plugins' release):** what the channels' review of the line found - a changed settings' file, the hub's contract; guards of the two file names
- **fix(plugins' release):** a changed settings' file stays for a person; no channel passes a hub that is not uploaded when its contract moved
- **test(plugins' release):** the Workers of staging - no name of staging is production's; production takes a build only once it ran on staging
- **feat(plugins' release):** production takes a build only once it ran on staging - from the day staging has a host
- **docs(build server plan):** the channels rehearsed in a clean copy - 18 channels, 25 Workers, 43 s; three Workers that neither tool uploads
- **test(plugins' release):** the channels in a release's line - their tool in the course, the hub first; the step's command hands the course both tools
- **feat(plugins' release):** the channels go out with a release too - the channels' tool has a line run, the course takes it first, the hub before every channel
- **test(channels):** the screens of Agoda, Expedia and Simplex follow "a hotel a person imports" - the guard of the kind expects no screen red; their page tests have a home; plan 33 (N5)
- **fix(channels 0.35.345):** a hotel whose import has not ended is being read, not connected - the screens of Agoda, Expedia and Simplex (Agoda 0.5.3, Expedia 0.5.5, Simplex 0.5.4)
- **test(plugins' release):** what stays for a person when a channel is ahead - its migrations, a changed Worker configuration, its words at the relay
- **feat(plugins' release):** what stays for a person, for a channel too - its migrations a folder deeper, a changed Worker configuration, its words at the relay
- **test(plugins' release):** the first rehearsal of the step - a linked folder of another group is an input and gets its packages; the channels' tool in the line planned
- **fix(plugins' release):** a folder of another group that a plugin links is one of its inputs, and gets its packages
- **feat(build server):** the plugins' Workers are a step of a release - declared, with one key of its own (W3.7)
- **feat(plugins' release):** the step's key of the account under a name of its own; what opens the key store leaves the step's environment (W3.7)
- **test(plugins' release):** the plugins' tool as a release's line runs it - what stays for a person, the build without a key, the step's command (W3.6, second part)
- **feat(plugins' release):** the plugins' tool as a release's line runs it - the step's command, what stays for a person, the build without a key
- **test(build server):** a step's source answers which files a commit changed; a step's git never waits for a person
- **test(plugins' release):** which plugins go out with a release - the ones ahead, those alone; why every other stays (W3.6, first part)
- **feat(plugins' release):** which plugins go out with a release - the ones that are ahead, and why every other stays
- **test(build server):** a project's own steps run with a release - the runner, the control, the page and the step's Job in the layer (W3.2-W3.5)
- **test(build server):** a project's own step in a release - no step named, the same files byte for byte; a step that is not clear stops the build (W3.1)
- **test(channels):** Booking.com's screen follows "a hotel a person imports" - the guard of the kind no longer expects it red; its page test has a home; plan 33 (N5)
- **test(plugins' release):** the course of a Worker's update that stops nothing; a guard of the kind - every D1 migration of a plugin only adds
- **feat(plugins' release):** the course of a Worker's update that stops nothing, and what a migration removes
- **fix(channels 0.35.344):** a hotel whose import has not ended is being read, not connected - Booking.com's screen says so and reads again by itself (Booking.com 0.12.100)
- **test(plugins' release):** a plugin names the host it needs and waits for it alone; the channels' tool leaves the mark and has the step status
- **feat(plugins' release):** the channels' tool leaves the mark and has the step status; a plugin names the host it needs and waits for it alone
- **test(plugins' release):** the mark an upload leaves on a Worker and the step status - what runs against the tree, never an older build over a newer one
- **feat(plugins' release):** an upload leaves its mark on the Worker, and the step status says which plugins are ahead of what runs
- **docs(channel plan 33):** production's next catch-up of the Booking.com test hotel ended done - one read, nothing listed
- **test(plugins' release):** the inputs of a plugin and their hash - by which a release will know a changed one
- **feat(plugins' release):** the inputs of a plugin and their hash - by which a release will know a changed one
- **docs(build server plan):** part W - the Workers of the channels and the plugins go out with a release
- **test(channels):** a channel that reads hotel by hotel ends the catch-up of an account without a hotel done - the guard of the kind, the known limits, plan 33 (N10)
- **fix(channels 0.35.342):** the coordinator's catch-up of an account that keeps no hotel yet ends done - Booking.com 0.12.99, Agoda 0.5.2, Expedia 0.5.4, Simplex 0.5.3
- **docs(channel plans 32, 33):** Booking.com is connected on production with the same credentials - the Legal ID and the test hotel in both environments at once
- **docs(build server):** the builds' cache is in the description production runs since 1.0.117; what to expect of it
- **docs(channel plans 31, 33):** Trip.com 0.6.11 is in production - the screen that says a hotel is being read, and its help
- **test(channels):** a screen's new state is named by the plugin's help - the guard of the kind asks it; the local build for N7 and Trip.com's help in plan 33
- **docs(channels 0.35.341):** Trip.com's help names the state its screen got - a hotel being read, and what a person sees while and after it (Trip.com 0.6.11)
- **test(channels):** a hotel a person imports is being read until its import ends - the guard of the kind, the screen convention, plan 33 (N5)
- **fix(channels 0.35.340):** a hotel whose import has not ended is being read, not connected - Trip.com's screen says so and reads again by itself (Trip.com 0.6.10)
- **docs(infrastructure):** 1.0.117 is in production; the converter runs its image 1.2.2 and is Unoconv on the board
- **docs(infrastructure):** the folder kept from the switch of 2026-12-25 is removed from the machine
- **fix(channels):** a switched-off channel account that is connected again is checked against one id - one account; its connect is refused before it is sent (build-config 1.0.671)
- **docs(infrastructure plan):** the candidate 1.0.117 is on build - the builds' cache waits for the owner's word

## 1.0.117 — Users list shows each account's type; an unconnected channel account can be switched off (2026-12-26)

This release shows the type of each person's account in the platform's list of users, lets a channel account that was set up and never connected be switched off, and keeps the system board free of services that were switched off on purpose. The rest is behind the scenes: how releases are built and sent.

New and changed:
- The platform's list of users (super admin): the Account column shows the account's name with its type beside it, as a tag.
- System board: a service that is switched off on purpose leaves the board by itself; nobody has to remove it by hand.
- System board: the document converter is named "Unoconv", in words like every other service. It shows once the converter itself is updated.
- Releases: the builds on the production machine keep what they have downloaded and installed between two builds, so a later build has less to do again. The first build after this release fills that store.
- Releases: a release is prepared only as a candidate, which a person sends on from the build server's page. The old direct command now refuses and says why.

Fixed:
- Channels › a channel account: an account that was set up and never connected can now be disconnected. Before, the answer was "This status change is not allowed". A connection asked for before the account was switched off no longer brings it back.
- Channels: for the seven channels that have no list of bookings to read (Trip.com, Holidu, HomeToGo, HousingAnywhere, Uniplaces, Marriott, SiteMinder) the half-hourly catch-up ends as done instead of leaving a failed row of work each time. Each channel is updated on its own; Trip.com's update is already live.
- Developers' tools: the build tools accept a folder that is reached through a link, so a check that was red on a developer's computer is green again.

- **feat(deploy):** npm run deploy refuses - a release is a candidate (hostify 1.0.274)
- **docs(infrastructure plan):** the converter's image is built and waits for its push; the old folder waits for a word
- **test(build):** a folder given to the TypeScript hook through a link is the hook's (hostify 1.0.273)
- **feat(build server):** the builds keep their layers on the production machine's disk (build-config 1.0.670, hostify 1.0.272)
- **feat(users):** the Account column shows the account's name with its type (client 1.5.434)
- **feat(users):** a person's account carries the account's type beside its name (build-config 1.0.669, hostify 1.0.271)
- **fix(converter):** on the monitor's board the converter is Unoconv (hostify 1.0.270)
- **docs(channel plan 33):** N9 - a failed row of work a person has looked at cannot be cleared; open, the shared base decides
- **docs(channel plans 31, 33):** the fixed Trip.com (0.6.9) is in production - the coordinator's catch-up ends done there
- test, docs(monitor): a microservice its supervisor leaves out on purpose is forgotten by itself (hostify 1.0.269)
- **docs(infrastructure plan):** the open points name only what is still open
- **docs(channel plans 31, 33):** Trip.com is registered in production and reads our test hotel with the same sign-in; N8 found there and fixed
- **test(channels):** a channel without a list of bookings ends the coordinator's catch-up done - the guard of the kind; the known limits name seven channels
- **fix(channels 0.35.339):** a channel without a list of bookings ends the coordinator's catch-up done - no failed row of work every half hour
- **docs(infrastructure plan):** 1.0.116 is in production - the board names File Manager and File Utils
- **fix(channels):** a channel account that is not connected yet is switched off; a connect asked before the switch-off no longer brings it back (build-config 1.0.668)
- **docs(infrastructure plan):** the candidate 1.0.116 is on build - the monit rows and the board names wait for the owner

## 1.0.116 — Trip.com is offered among the channels; the system board names every service in words (2026-12-25)

This release offers Trip.com among the channels and tidies how the platform watches its own services. The other pages people work with every day stay as they are.

New and changed:
- Channels: Trip.com is offered among the channels. A host does not connect it alone: our staff decide which account gets it, one connection per account. For now it works on Trip.com's test platform only, and its connection screen comes once its registration on the server is finished.
- Channels: on Trip.com's test platform the connection works only with the test hotels named for it. A message about any other hotel is not sent, and the outcome says why.
- Channels: whether a channel is offered, since when, whether a host connects it alone and whether it takes more than one account follow the platform's own list at every start of the server, so a channel switched on by a release is offered everywhere at once.
- Channels: one address at a booking site serves every environment that runs the channel. Each environment says by itself where it is, and nothing is switched by hand any more; the tools that start and upload a channel say it for it, and take the word back when the channel is stopped.
- Monitoring: on the board of the platform's services the two file services stand as "File Manager" and "File Utils", in words like every other service. Until now they stood there in small letters with a dash.
- Server checks: the server's own checks also show what releases the application: the program that puts a release in place and the build server's workers. On a server shared with other projects, putting our checks in place no longer restarts the server's checking program; a person does that.
- Documentation: the operations pages say how a service taken away on purpose is told to the monitoring board, and what was cleaned on the production server after the move.

- **docs(infrastructure plan):** the monitor forgot the three services gone on purpose; the file services are named in words
- **test(suite):** the test of Trip.com's fence has its home (it was missing since tripcom 0.6.8)
- **docs(channel plan 33, point 10):** the local Trip.com reads its hotel through the fence; evidence made exact
- **docs(channel plan 33, point 10):** the first final tests - Vrbo read in both environments, Trip.com's fence on the screen
- **docs(channels):** several environments of one channel behind one address (channel plan 33, point 9)
- **docs(channel plans 31-33):** Trip.com is on production with the same credentials - uploaded, waits for its registration
- **feat(channel catalog):** Trip.com is offered; what a channel's offer is follows the seed (build-config 1.0.667)
- **feat(channels 0.35.338):** Trip.com is held back no more - it is registered where the other channels are
- **feat(tripcom 0.6.8):** the fence of Trip.com's test platform - under sandbox only the deployment's test hotels
- **docs(channel plan 33):** points 7 and 8 - Booking's one queue and two environments; the local Booking is back
- test, docs(microservices): the board's names are words; a service taken away on purpose is told to the monitor (hostify 1.0.268)
- **docs(channel plan 33):** point 6 is done - the relay 1.6.0 and the channels are uploaded, the switch is gone
- **test(channels):** the relay's switch is gone - an upload says production, a machine says itself, nothing switches
- **fix(channel tools 0.16.0):** health reads the relay's list again before it fails; the old switch's case is gone
- **feat(plugin dev tools 1.15.0):** nothing switches a channel any more - its environments are said and read
- **feat(callback relay 1.6.0):** the switch of 1.2.0 is gone - every environment of a channel says where it is
- **docs(infrastructure plan):** the old Prometheus's binding and the seven finished Jobs are removed (IF34 closed)
- **test(channels):** a machine is said at the channels' relay only while its tunnel leads to it
- **fix(plugin dev tools 1.14.1):** a machine is said at the channels' relay only while its tunnel leads to it
- test, docs(infrastructure): monit shows Argo CD and the build server's runners; the namespace monitoring is gone (hostify 1.0.267)
- **docs(channel plan 33):** point 5 is done - the environments say themselves; the live proof comes with the upload of point 6
- **test(channels):** the channels' tools and the relay's own code together - an upload says production, a machine says itself
- **docs(plugin dev tools changelog):** each of the nine new tests of 1.14.0 was red before its code
- **test(channels):** an environment says at the channels' relay that it runs a channel (channel plan 33, point 5)
- **feat(channel tools 0.15.0, plugin dev tools 1.14.0):** an environment says at the channels' relay that it runs a channel
- **docs(aero infrastructure):** monit on the machine reloaded on the owner's word - our 17 checks show, all OK
- **docs(aero infrastructure):** 1.0.115 is in production; monit's file is on the machine, checked and not reloaded
- **test(infrastructure):** on a shared machine the installer of our monit file reloads nothing (hostify 1.0.266)

## 1.0.115 — The servers' set-up is the platform's own now; the old build tools are retired (2026-12-25)

This release finishes the move of how the platform is built and released: nothing of it is read from outside the platform any more. The pages people work with every day stay as they are.

New and changed:
- Releases: the images a release runs carry the platform's own names, and a release's description follows them. A description that still names other images is written again while it holds no release, and refused with the reason when it holds one.
- Server checks: on a server shared with other projects, the checks of our own services carry our name and are only shown: they send no message to the other projects' people. A set of checks the server refuses is taken back, and the checks that stood before it stay.
- Agents: the system administrator agents reach the server through the place every release renews. An agent that may release its own fix no longer does it by a command of its own: it hands the fix to a person.
- Releases: the way of building the application's images at the code hosting service, which was never switched on, is removed.
- Channels: prepared, not switched on. One address at a booking site can serve several environments at once: each says where it is, a site's call goes to all of them, and the one that holds the account answers. Every answer of a channel says whether the account is its own; an environment that does not hold the account keeps nothing of the call, and is waited for no longer than five seconds.
- Documentation: the operations pages say how a release is built and sent today, and what each open step of the move waits for.

- **docs(aero infrastructure, operations):** the old folders and images are off the machine; Hostify's part is out of the docker repository
- **docs(channel plan 33):** point 3 is done - an answer says whose the account is; what stays open is written down
- **test(channels):** a plugin that takes a site's calls says whose the account is (channel plan 33, point 3)
- **feat(channels 0.35.334, channels-shared 0.26.27):** an answer says whose the account is; a guest of a shared call keeps nothing that is not its own
- **feat(callback relay 1.5.1):** a guest environment is waited for 5 seconds, the keeper 10 as before
- **docs(aero infrastructure):** what the two open improvements wait for
- **docs(aero infrastructure, machine move):** phases 6 and 7 as far as they go without the owner
- **docs(operations, deploy skill):** the pages say what builds and releases today
- **chore(ci):** the image workflow that never ran is removed
- test, feat(infrastructure): nothing of Hostify reads the docker repository; the images' names are Hostify's own (build-config 1.0.666, hostify 1.0.265)
- **feat(agents):** the agents go through the gateway's new place; they no longer hear of npm run deploy (build-config 1.0.665)
- docs, test(channel plan 33): approved - what a site calls per channel; the relay's guard holds where an environment may say it is
- **feat(callback relay 1.5.0):** a channel has as many environments as run it - each says where it is, a site's call goes to all, the holder answers
- **docs(channel plan 33):** one address at a portal, many environments at once - the plan, waiting for approval
- **docs(aero infrastructure, build server):** 1.0.114 is in production; both plans say where each point stands

## 1.0.114 — Every release now renews the server's maintenance access by itself (2026-12-25)

This release changes how the platform looks after its own servers. The pages people work with every day stay as they are.

New and changed:
- Releases: every release puts the program through which the system administrator agents look after the server in place, with its settings and the computers it lets in. When that does not succeed, the release goes on and the access of the release before stays.
- Server checks: on a server shared with other projects, the checks of our own services are written by the platform, apart from those of the other projects. They start to work there after a person puts them in place.
- Agents: the description of the production server says how it runs today.
- Settings › Saved replies: the description of the listings of a reply says what really happens: a reply with no listings is offered nowhere.

Fixed:
- Build server › Candidates and Releases: a release that was just sent to production still showed "Send back" and "Build for production" → while a release is on its way it shows no button.

- **test(infrastructure):** the refusal of a shared machine beside others is held word by word; both tests name the program they check
- test, docs(aero infrastructure 6.1, 6.3): the agents' gateway rehearsed in a real Kubernetes; monit on the shared machine
- **docs(channel plan 32):** Vrbo's test advertiser imported on production, a command reaches a channel; Booking waits for a decision
- **docs(mobile app):** the test builds 1.0.0 (486) with the review's fixes
- test, docs(aero infrastructure 6.1): the agents' gateway comes with every release (build-config 1.0.664)
- **docs(channel plan 32):** production's host is connected to the Channel Hub since release 1.0.113; the test account "Channel Tests"
- **docs(aero infrastructure):** the control 1.27.1 is deployed
- test, docs(build server): a release that was sent shows no button (IF26); 6.6 is over, the image named by hand is out of the Application
- **docs(aero infrastructure 6.6):** the build server runs its own image out of ghcr.io since 1.0.113; IF26, the buttons after a send
- **docs(mobile app):** the adapter review's findings checked and fixed
- **docs(channel plan 32):** the fixed hub is in Cloudflare production and the three lines are in the host's settings; live with release 1.0.113
- **docs(saved replies):** a reply without listings is offered nowhere - the model's and a hook's words follow the rule (build-config 1.0.663)

## 1.0.113 — Reservations of a listing that has no rates yet are on both calendars (2026-12-25)

A listing that came from a channel has its reservations before it has its rates. They are on the calendars now, from the first moment.

New and changed:
- Releases: the build server now gets its own new versions together with a release of the application, and a version of it that cannot be made does not hold the release.
- Channels: when a server is connected to the channels, only what changes from that moment on is sent to them, and not everything that was recorded before it.

Fixed:
- Calendar › MultiCalendar and Listings › Listing › Calendar: a listing without rates looked empty, though it had reservations → its reservations are on their nights; it still says that its rates have to be set up, and shows no price.
- Apps: an app that was removed from an account could go on reading its data after its cleaning was over → it is let in for the two minutes of its cleaning and no longer.
- Channels: a command given on a channel account of the demo data was sent on like a real one → nothing is sent, and the command says that the account is demo data.

- **docs(channel plan 32):** connecting production's host is not neutral - the history and the demo connections; the fixes and what is left
- **fix(channel-hub 0.10.14, channels 0.35.333):** a demo connection is never a target
- **fix(channels, rentalEngine 1.28.7):** a host that gets its hub sends nothing of its past, and no command of demo data
- **fix(channels, rentalEngine 1.28.7):** a host that gets its hub sends nothing of its past, and no command of demo data
- **docs(channel plan 32):** the hub holds the server's two keys, proven end to end; the server's side is handed to the infrastructure session
- **feat(channels 0.35.332):** the deploy tool's health step asks whether the host takes the hub's calendar key
- **feat(build server):** its own image comes from ghcr.io, made by the Job of a release's image (hostify 1.0.264)
- **docs(channel plan 32):** Booking's test keys are on production; production's server is not connected to the channel hub
- **docs(mobile app):** the test builds of 2026-12-25 against next.hostify.com
- **docs(channel plan 32):** the relay stays as it is - its switch to production is enough for these tests
- **docs(infrastructure plan):** the two old keys are gone from the machine
- **docs(channel plan 32):** one address at a site for every environment at once - what the relay lacks
- **docs(infrastructure plan):** the build server's hand-made token is off the machine
- **docs(channel plan 32):** the channels' tests run on our production with the test keys
- **docs(infrastructure plan):** phase 5 is done: a return and forward again, from the page
- **docs(channel plan 29):** nothing is written to Atlas - the user's decision
- **docs(channel plan 29):** our server's key for Atlas is in place and works
- **fix(channels 0.35.331):** the key for Atlas has a file of its own and never reaches the Airbnb Workers
- **docs(infrastructure plan):** 1.0.112, the first release the new way, is in place
- **docs(channel plan 29):** how a server's key for Atlas is made; an administrator's screen does not make it
- **docs(channel plan 30):** server 1.0.111 is in production
- docs(channel plans 16, 17), test: the stays of a listing without a rate plan (IM-15) and a plugin's access after a switch (point 44)
- **fix(core 1.0.217):** a plugin removed from an account is let in for the two minutes of its cleaning and no longer
- **fix(client 1.5.433):** the stays of a listing without a rate plan are on both calendars, as in the original (IM-15)
- **docs(infrastructure plan):** the candidate 1.0.112 is on build, the first release the new way

## 1.0.112 — Emptied fields are followed through in invoices, documents and goals; the first version put in place the new way (2026-12-25)

A small version. What a person empties on a payment, a document or a goal now reaches everything that follows from it. It is also the first version that is made and put in place by the build server from the start to the end.

New and changed:
- Releases: a version is built apart from the programs that serve the application, and put in place copy by copy. The version before it stays one step away.

Fixed:
- Invoicing › Payments: when the invoices a payment was matched with were taken away from it, an invoice could stay paid by money that was free again → the invoice shows what is still owed on it.
- Documents › Expected documents: when an approved document lost its counterparty, its subject or its category, the expected document it had answered stayed received → it is expected again.
- Tasks › Goals: when the progress of a goal was emptied, the goal above it kept its old percentage → it is counted as none done.

- **docs(mobile app):** the payment's emptied allocations are checked live
- **test(modules):** an emptied field in a payment's allocations, a document's parties and a goal's progress; the guard knows the hooks of Aero's modules
- **docs(infrastructure):** production is released by the build server; the build with docker is gone (hostify 1.0.263)
- **test(channels):** a new channel cannot import a calendar without comparing it with ours; docs(channels): the same work twice gives one result at Vrbo
- **docs(mobile app):** the hooks of Aero's own modules are read for emptied fields, 3 of 20 miss one
- **feat(infrastructure):** the keys and the images of production's switch, with one sign-in (hostify 1.0.263)
- **docs(channel plan 30):** airbnb 0.23.1, booking 0.12.97, rentalsunited 0.5.6, plumguide 0.5.2 and tripadvisor 0.6.4 are in production
- **docs(channel plan 30):** the candidate is 1.0.111; it goes to production after the new way of releasing
- **docs(infrastructure plan):** the candidate 1.0.111 is on build, the switch begins with 5.1

## 1.0.111 — New versions are made and put in place a new way; everything prepared in 1.0.110 is in it (2026-12-24)

This version brings everything that was prepared in 1.0.110, and it is the first one to be made and put in place the new way. Nothing on the pages changes because of that.

New and changed:
- Releases: a version is now built apart from the machine that serves the application, and put in place by the build server, step by step, with an earlier version one step away.
- What the version before this one lists (payments that arrived, arrivals after midnight, owners' reports, custom fields by their names, the messages of the channels' pages) reaches you with this one.

- **feat(infrastructure):** production is described as the build server releases it, without docker (hostify 1.0.262)
- **docs(mobile app):** the emptied fields are checked live, 8 of 8
- **docs(channel plan 30):** the candidate 1.0.110 carries the repair of the record page; the five plugins wait
- **docs(infrastructure plan):** the candidate 1.0.110 carries what the rehearsal repaired

## 1.0.110 — Only money that arrived counts as paid, and arrivals after midnight are on the right day (2026-12-24)

This release makes a payment you record count only when its money has arrived, puts everything that follows a check-in after midnight on the right night, and lets the rest of the platform hear of a field you empty. Owners see the figures of their own listings, and the choices of custom fields are read by their names in messages and rules. It also carries what a full rehearsal of the new way of releasing found.

New and changed:
- Reservations › Payments, on the desktop and in the phone app: "Record a payment" asks whether the payment is completed, Yes from the start. One that is not completed is shown as "Not completed" and is in no sum: the deposit stays asked for, and a stay that waits for its payment is not accepted. Its row's menu completes it later, and it counts from then.
- Reservations › Payments: a payment part of which was given back keeps its type, a refund keeps the type of its payment, and a recorded refund cannot be corrected to more than is left of the payment.
- Reporting and Home, for an owner's company: the figures, dashboards and printed reports show the stays of the listings it owns. The key figures are converted into its own currency; the lists and the printed reports show what is held in that currency.
- Messages, automations, automated invoices and the inbox assistant: a choice of a custom field is read by its name ("Wine"), so a condition such as "is Wine" meets the stay. An automated invoice whose condition could not be read bills nobody and is tried again.
- Listings › the new listing wizard, a listing's settings and the copy of a listing: a refused rate plan says which field is wrong.
- Reservations: a booking that waits for its channel listing is told in words, and its alert closes when the listing is there.
- Channels › Vrbo: the page of the listings says why prices and availability were not sent, and the listing's state is read two minutes after it is switched on. A property with a bed in its office is imported.
- Channels › Booking.com: the import says that only small copies of the photos are given.
- Channels: photos uploaded in the application reach eight more booking sites.
- Platform console (staff) › Build server › Settings: the page shows the values each environment's own server gives, and a build waits while a value is missing.
- Behind the scenes: an image of the application is built apart from the servers that serve it, a release that cannot start is told in minutes, and the way back was rehearsed with the whole application. It is prepared and not switched on.

Fixed:
- Reservations, tasks, operations calendar, guest registration deadlines and automated invoices: an arrival at 00:00–02:59 was taken a whole day early → it is the night after the arrival day.
- Everywhere: a field you emptied was not heard by what follows the save → it is: a company taken off a listing loses its access, a task without its assignee is so in the calendar, an ended or reopened contract, an emptied markup or rule reaches the channels.
- Everywhere: an emptied field stayed in the copies other records keep, in the change history and on the screens of other people → it leaves them. A task no longer shows the picture its assignee took off.
- Every record's page: the title above the tabs kept the old wording after a save → it follows the save.
- Operations calendar: a planned arrival that was taken back left the stay at the old hour → it moves back.
- Custom fields: emptying a text field ended with an error → the value is removed. A multiple choice keeps only the options you leave.
- Finance › Invoices: a payment that was removed, or turned into a deposit, kept paying the stay's invoice → it no longer does. One taken back and completed again pays it on the day it arrived this time.
- Reservations › Payments: a rule that takes the deposit passed over a guest whose recorded payment had not arrived → the guest is asked. An invoice of a website booking is no longer reported as paid by such a payment.
- Channels: a listing switched off at the site kept the state "Being built" and an old error → it takes the state the site says.
- Channels › Booking.com: an imported rate plan was said to deliver no reservations → it is told as it is. A property made from Hostify no longer waits to be imported.
- Addresses: a city written without its accents or in a longer form ("Montreal", "New York") and a state given by its code were not found → they are.
- Assistant: a card pressed twice wrote its change twice → it is answered once, and the second press is told so.

Prepared, and comes with the next version of each channel and lock, which are released on their own:
- Channels › Import calendar (Airbnb, Rentals United, Plum Guide, TripAdvisor): the prices, stay rules and closed nights we had sent ourselves no longer come back as changes.
- Channels › Booking.com: a property that was never open is not opened for instant booking when you take requests only.
- Smart locks: a guest who comes after midnight gets no door code that already works the night before.

- **test(payments, listing wizard):** the phone's payment screens and the wizard's last screen run in tests (hostify 1.0.261)
- **docs(channels):** the same defect of the calendar import at Airbnb (VB-34)
- **fix(airbnb 0.23.1):** "Import calendar" does not bring back the prices and stay rules our own push wrote (VB-34)
- docs(channels), test(suite): the calendar import of three more channels is repaired; a new Booking.com property waits for Request to Book (VB-23, VB-32, VB-33, BR-362)
- **fix(booking 0.12.97):** a property never open is not opened as Instant book when the host takes requests only (BR-362)
- **docs(mobile app):** where a stale copy of an emptied field was met
- **test(aero infrastructure):** a release that cannot start is told in minutes; the rehearsal runs with the application's own image (hostify 1.0.260)
- **fix(rentalsunited 0.5.6, plumguide 0.5.2, tripadvisor 0.6.4):** the calendar import tells only what a person changed at the site (VB-23, VB-32, VB-33)
- **test(core):** an emptied field in the history, in the copies, in a plugin's event and on an open screen; docs(mobile app): the three places of Aero are fixed
- **fix(locks):** the specification of the lock plugins names the versions they have
- **test(aero infrastructure):** what the rehearsal with the application's own image found (hostify 1.0.259)
- **docs(channels):** vrbo 0.11.32 is in production
- **fix(hooks):** what follows an update hears of a field that was emptied (build-config 1.0.662)
- test(record page), docs(channels): a save on a record's page is seen above its tabs; the refused pushes to Vrbo are on its screen (VB-18, VB-22, VC-278)
- **fix(client 1.5.432):** the title above a record's tabs follows a save made in one of them (VB-22)
- **fix(vrbo 0.11.32):** the screen says why prices and availability were not sent; the first look after an enable comes in two minutes (VB-18, VC-278)
- **docs(aero infrastructure):** one image is copied before the switch, not five
- **test(build server):** a client's addresses without a host serve every environment (hostify 1.0.258)
- **docs(phone app plan):** the server's fixes are seen live; the phone app asks the rule of an arrival after midnight too
- **docs(build server):** production's settings are whole; Cloudflare reads what its server gives
- **docs(build server):** the control 1.26.0 is live, with its migration 0012
- **docs(channels plan 17):** the live Vrbo property is listed at our side after the plugin read it again
- **docs(channels plans 15, 16, 17):** a change of dates and a cancellation of a Vrbo stay reach us; vrbo 0.11.31 is in production
- **test(build server):** what production's server gives its client is seen on "Settings"; the page is named
- **docs(phone app plan):** the server's defects are fixed; an emptied field is missed by hooks after an update
- **fix(calendar):** a planned arrival taken back moves the stay's event back (build-config 1.0.661)
- **fix(calendar engine):** a refused rate plan says which field is wrong, whoever passes it on (rentalEngine 1.28.6, hostifyListings 1.78.2)
- **fix(client 1.5.431):** the listing wizard says why the rate plan was refused
- **docs(channels plans 13, 15, 16, 17):** the first live Vrbo property; photos and on/off are proven, the test stay is refused (VC-275 to VC-277)
- **fix(channels):** a listing at the site takes the state the site says, in any order (build-config 1.0.660, VC-277)
- **fix(locks):** a guest who comes after midnight has no code from the night before (locks-shared 1.6.1)
- **fix(check-in):** an arrival at 00:00-02:59 is the night after the arrival day (hostifyListings 1.78.1, hostifyOperations 1.21.1, build-config 1.0.659)
- **chore(channels):** the lock file names vrbo 0.11.31 and channels 0.35.326
- **fix(vrbo 0.11.31):** a live property on Vrbo Payments is listed; the second checkpoint of the owner's switch is no missing content (VC-275, VC-276)
- **fix(custom fields):** a choice is kept by its place and read by its name (hostifyAutomations 1.66.0, hostifyFinance 2.40.6)
- **docs(infrastructure plan):** the trial is done; the image built in the cluster has everything Docker's has
- **docs(channels plans 15, 30):** booking 0.12.96 and the eight channels with the photo fix are in production
- **fix(reporting):** an owner's reports show its listings' figures, in its own currency (hostifyCompliance 1.32.0, hostifyListings 1.78.0)
- **docs(channels plans 16, 17):** the message notices of Vrbo come to our address; the fence keeps property 139876495 out
- **docs(build server):** the versions that are live
- **docs(infrastructure plan):** the control 1.25.0 is live
- **docs(channels plan 29):** the relay 1.4.0 and the topic of Airbnb are in production
- **docs(infrastructure plan):** the second trial image is built
- **test(build server):** an image asks for every setting of its client; what the page needs for production
- **docs(hostify-mobile-app plan):** the server's defects found on the way, the paid amount fixed and the owner's zeros added
- **docs(hostify-mobile-app plan):** the payments on the phone are committed and the app's branch is pushed
- **feat(build server):** the images stand on the base with the fonts of DejaVu (build-config 1.0.657)
- **docs(channels plans 15, 16, 29, 30):** the test hotel imported with its photos; Boyan's answers on Atlas and Vrbo
- **test(channels):** the suite knows the tests of a hotel Hostify made at Booking.com and of the registration at Atlas
- **feat(legacy migration plan):** the calendar's MongoDB is counted too; the first numbers of real customers (7.1)
- **feat(channels tools 0.13.0):** our test Airbnb accounts can be registered at Atlas with signed requests (plan 29, point 18)
- **fix(booking 0.12.96):** the import says that Booking.com gives only small copies of the photos, with its logo
- **fix(booking 0.12.95):** an imported plan delivers reservations, a cloned hotel does not wait to be imported (BR-360, BR-361)
- **docs(hostify-mobile-app plan, reporting):** an owner's figures read zero on the phone, an open point
- **docs(infrastructure plan):** the first image compared with the one Docker made; the fonts and the address of the public files
- **fix(channels):** the photos uploaded in Hostify reach eight more sites — given at the file storage's address (SR-41)
- **test(plugins):** the company's relay names the two paths of the original's Atlas
- **feat(callback-relay 1.4.0):** a partner that knows only our domain reaches a channel at its own path
- **docs(hostify-mobile-app plan):** the live check had 17 checks, not 19
- **docs(hostify-mobile-app plan):** the payments checked live, on the server, the desktop and the phone
- **docs(infrastructure plan):** the first image built on the machine, measured
- **feat(infrastructure):** one command brings an image of the registry to this computer, to be compared
- **docs(build server):** the client's settings hold a release back only while a name is missing; what the trial needs
- **docs(build server):** on the machine since 2026-12-24 (1.24.1), its tokens from the key store; the trial is next
- **docs(channel plan 16):** vrbo 0.11.30 is in Cloudflare with the file storage's address; point 24 is closed
- **docs(hostify-mobile-app plan):** the second review of the payments
- **fix(payments):** a refund and its payment are corrected together (hostifyReservations 1.73.2)
- **docs(hostify-mobile-app plan):** the review of the payments and what it changed
- **fix(payments):** what a review of "only the completed ones count" found (hostifyReservations 1.73.1)
- **docs(hostify-mobile-app plan):** only completed payments count, done on the server and the desktop; the phone waits for a yes
- **feat(payments):** "Completed" of a payment recorded by hand, on the desktop and on the Aero phone app (client 1.5.430, mobile 1.0.23)
- **feat(payments):** of the recorded payments only the completed ones count as paid, as in the original (hostifyReservations 1.73.0)
- **test(phone app):** the guard knows the rooms of a group in the calendar's answer
- **docs(hostify-mobile-app plan):** the assistant's progress live is done; the payments are next
- **docs(hostify-mobile-app plan):** a lost press of the assistant's card may be repeated; the progress live is next
- **fix(assistant):** the test and the texts of a press that was not taken (hydra-assistant 1.84.3, build-config 1.0.653)
- **fix(reservations 1.72.15):** a booking that waits for its channel listing is told in words, and its alert closes
- **fix(reservations 1.72.15):** a booking that waits for its channel listing is told in words, and its alert closes
- **docs(infrastructure plan):** 1.0.109 is on production; step 3 waits for the word
- **test(infrastructure):** the layer in the docker repository is the written one; two exceptions are none any more
- **feat(build server):** it builds a release's image inside Kubernetes; the machine has both tokens from the key store (hostify 1.0.257, build-config 1.0.652)
- **docs(infrastructure plan):** the base image is in the registry; what GitHub Actions would cost
- **test(location):** a city written otherwise than on record, a state given as its code (hydra-location 1.5.1, IM-13)
- **fix(hydra-location 1.5.1, addressParser 1.3.2):** a city written otherwise than on record and a state given as its code are found
- **docs(phone app plan):** the assistant's cards are answered on the phone; the guard knows the word a channel is resolved by
- **docs(channel plan 16):** the five properties of HFYNXT01 are imported, sixteen stays, eight with Vrbo's amounts to the cent
- **feat(infrastructure plan):** one command puts the base image into the registry; the order up to the first build in Kubernetes
- **fix(assistant):** the test of a card answered once and the texts of its refusal (hydra-assistant 1.84.2, build-config 1.0.650)
- **docs(channel plan 16):** VC-273 and VC-274 are in vrbo 0.11.30; the ready patch is gone
- **fix(channels, vrbo 0.11.30):** a property with a bed in its office is imported; conversations Vrbo refuses are no failed read

## 1.0.109 — Lists sort alphabetically, late guest details arrive, and Google sign-in works again (2026-12-23)

This release puts text columns in alphabetical order everywhere, brings back "Sign in with Google", and completes a guest's profile when the channel sends the details later than the booking. A renewed owner contract, a statement waiting to be paid and a reservation at a property in the United States keep their amounts. It also carries what was corrected while whole accounts are moved from the previous Hostify, and prepares the way new releases are built and put in place.

New and changed:
- Every list: a text column sorts alphabetically. Capital and small letters, and letters with an accent, stand together, as in the previous Hostify.
- Guests and Reservations: an e-mail, a phone, a country or a language the channel sends after the booking completes the guest's profile. Nothing a person wrote is replaced or emptied. A new booking of a guest you already know fills what their profile lacks.
- Channels: when you connect a room that was read from a channel, its prices and availability go out at once. A changed markup or currency of a channel account sends the prices of all its listings again.
- Channels: a night that was just closed goes out before a listing's descriptions and photos, and content changes that wait together are sent once.
- Platform console (staff) › Logs: Keychain and Build server open from the menu, each in a tab of its own.
- Customer migrations (staff): the older conversations and logs come in portions, a move that was interrupted goes on from where it stopped, the account's own roles come with their rights, and two accounts at one channel stay apart. A moved guest contact carries a mark that keeps test messages from reaching a real person.
- Behind the scenes: a new release can be built and put in place, and an earlier one put back, from the page where releases are approved. It is prepared and not switched on. A new booking channel is being prepared too; it is not offered yet.

Fixed (found by the QA suite):
- QA-693 — Every list, first seen in Calendar Service: text was ordered by character code, all capitals before small letters and accented letters last → it is in alphabetical order both ways. Check: 800-calendar-service-look „administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written“.
- QA-702 — Settings › Dashboards: Title sorted and filtered by a hidden key, so "overview" found nothing → the list, its filter, the search box and the global search work with the title on the screen. Check: 502-settings-dashboards „the grid and every dashboard’s Info, Preview and Audit log; nothing is written“.
- QA-751 — Sign in: the button "Sign in with Google" was refused on production → it works again. Check: 003-admin-login „the account administrator signs in“.

Fixed:
- Reservations (Booking.com): one booking could become two stays → it is one. A no-show you report brings the fee it kept. A message that names no property is no longer lost.
- Reservations (United States): a reservation was saved without any amounts when the property's local lodging tax was not set up → it keeps its price, fees, taxes and commission, and only the tax that cannot be decided is left out. An invoice for the stay still asks for the tax review first. Reservations saved without amounts before this release are not changed by it.
- Reservations: a stay that knows only how many guests it has keeps that number when something else of it changes.
- Listings › import from a channel: a property did not become a listing when the map service did not answer → it is imported with the address and the place on the map the channel gives.
- Owner contracts: renewing a contract, or giving it a later end, recounted stays and statements that were already settled → the past stays as it is.
- Owner statements: a pending statement with an amount and no lines was cancelled by itself → it stays.
- Reports: the owner's company saw the operating company's revenue of a shared listing in its own reports → each company sees its own.
- Calendar › Channels: with much work going on at once, a change could reach the channels up to ten minutes late → it is sent as soon as it is recorded.

- **test(infrastructure):** three more refusals of an environment
- **docs(legacy migration plan):** a stopped extract goes on (1.83.0, on its branch); the counting queries are ready
- **test(infrastructure):** the two commands, the refusals of an environment and the last cases of the database tools
- **test(tripcom):** the test of the file its page loads is registered
- **fix(hostifyReservations 1.72.14):** only a lodging tax that cannot be decided is left out of a stay
- **feat(legacy migration plan):** the queries that count a real customer, numbers only, for a read replica
- **test(infrastructure, legacy migration):** the lines of the release no test ran - the release checks, the environment, the two commands, a step lease
- **feat(deploy skill):** says which tests run - the new ones, all that reach the change, or none before a fast fix; every way takes the newest first
- **test(channels, tripcom):** the file its page loads draws the screen in every language
- **docs(channel plan 16):** two of the five properties of HFYNXT01 are imported with their stays; IM-12 to IM-14, VC-273 and VC-274
- **fix(hostifyReservations 1.72.13):** a stay at a US property keeps its amounts when its lodging tax cannot be decided
- **docs(phone app plan):** the assistant's card is answered on the phone
- **docs(deploy skill):** a release measures its new code by the tests written with it
- **test:** six red tests of earlier changes are green again
- **fix(reviews):** the accounts and the badges of the listings quality are rows of a table (hydra-reviews 1.10.1)
- **fix(client 1.5.429):** the next plan and the formulas note use the present names of two properties of antd
- **docs(phone app plan):** the assistant reads on the phone; its card is built; the server has to answer a card once; who fills a payment's completion
- **test(tripcom):** the test of the deployed file is registered
- **test(infrastructure):** the release hooks are named by their whole path, so the coverage of a release finds their test
- **test(tripcom):** the file that is deployed answers for all roles and gives Cloudflare its two classes
- **fix(hostifyListingImport 1.7.6):** a channel's property becomes a listing when the map service does not answer (IM-11); docs: the import from Vrbo
- **docs(vrbo 0.11.29):** the import's header says how a property without our id is taken
- **docs(legacy-migration):** the resume of a load is tried live, two defects found and repaired (5.4)
- **fix(hostifyLegacyMigration 1.82.5):** a load that was cut off goes on after a real stop, with one moment (D241, D242)
- **fix(hostifyLegacyMigration 1.82.5):** a load that went on after a stop is one load with one moment (D242)
- **fix(vrbo 0.11.29, hostifyListingImport 1.7.6; apps/channels 0.35.320):** the properties a manager brings through Vrbo's own sign-up are imported, with their stays
- **test:** a package that has an ES module for `require` loads in the tests; ten tests of the file helpers are green again
- **test:** fewer tests run at once — the project's own runs take half of the processors (hydra-build-server 1.24.1)
- **fix(vrbo 0.11.28):** the photos uploaded in Hostify reach Vrbo, by the file storage's public address (VC-269)
- **docs(channel plan 16):** point 24, the onboarding notices are taken by vrbo 0.11.27
- **test(vrbo):** the test of the onboarding notices is registered (channel plan 16, point 24)
- **feat(vrbo 0.11.27; apps/channels 0.35.318):** a manager who ends Vrbo's sign-up gets the properties read into Hostify by itself
- **fix(hostifyLegacyMigration 1.82.4):** a load that was cut off goes on after a real stop, the store keeps no empty list (D241)
- **fix(deploy skill):** a committed QA fix is found on macOS too, and the build waits for the other sessions (hostify 1.0.256)
- **docs(channel plans 16, 17, 29):** the test advertiser HFYNXT01 is created, Expedia gave the photo and message rights, airbnb 0.23.0 and vrbo 0.11.26 are in Cloudflare
- **docs(build server):** the control that is live is 1.24.0, with migrations up to 0011
- **docs(infrastructure plan):** the build server's control 1.24.0 is live, with its migration 0011
- **docs(channel plans 14, 16, 17, 29):** Boyan's answers for Airbnb and Vrbo; our deployment becomes one server behind the original's Airbnb router
- **feat(airbnb 0.23.0, vrbo 0.11.26; apps/channels 0.35.317):** the calls of the original's Airbnb router are taken; an existing Advertiser ID at Vrbo can be entered
- **fix(QA-751):** "Sign in with Google" works on production again (client 1.5.427)
- **fix(QA-751):** "Sign in with Google" works on production again (hostify 1.0.254, client 1.5.427)
- **fix(QA-702):** Settings › Dashboards sorts, filters and searches by the title on the screen (hostify 1.0.251)
- **fix(QA-693):** text columns of every list sort alphabetically (hostify 1.0.249, build-config 1.0.649)
- **docs(phone app):** the assistant's first step in the plan, and the guard knows what chat and credit answer
- **fix(hostifyLegacyMigration 1.82.3):** a task's due moment is not named as money, the guard of money arithmetic is green
- **feat(infrastructure):** releases and returns by the build server are written and rehearsed (phase 4; hostify 1.0.255, build-config 1.0.648)
- **docs(legacy-migration):** the 15 accounts of the betas are loaded locally and verified clean (8.1)
- **docs(channel plan 31):** Trip.com's plugin is in Cloudflare, without its keys and not registered
- **chore(apps/channels 0.35.316):** Trip.com's plugin is in Cloudflare, without its keys and not registered
- **fix(hostifyLegacyMigration 1.82.2):** the verify knows a document the load itself deleted past its keeping (D240)
- **fix(hostifyLegacyMigration 1.82.2):** the verify knows a document the load itself deleted past its keeping (D240)
- **docs(channel plan 31):** our first hotel at Trip.com's test platform is made and changed (point 13, steps 1-4)
- **fix(tripcom 0.6.6; apps/channels 0.35.315):** a hotel at Trip.com's test platform is not sent again for a fee that is there
- **feat(hostifyLegacyMigration 1.82.1):** a load whose server stopped goes on by itself (5.4), an old open task sends no notice (D237), the verify knows the platform's own jobs (D239)
- **fix(hostifyLegacyMigration 1.82.1):** the verify knows what the platform's own jobs do to an account while it loads (D239)
- **fix(hostifyFinance 2.40.2):** a renewed contract leaves its settled past as it is, a pending statement with an amount is not cancelled as empty (legacy-migration D238)
- **fix(hostifyFinance 2.40.2):** a renewed contract leaves its settled past as it is, a pending statement with an amount is not cancelled as empty (legacy-migration D238)
- **docs(channel plan 31):** one test hotel of ours at Trip.com is agreed; only the access is still to be entered
- **feat(hostifyLegacyMigration 1.82.0):** a load whose server stopped goes on from where it was, and the command begins it again by itself (plan 5.4)
- **docs(channel plans 30, 31):** VB-31 is confirmed live on the local server
- **docs(channel plan 31):** Trip.com compared with what the original received on 2026-12-23 (point 12)
- **fix(tripcom 0.6.5):** a change made while a creation stood is sent; a hotel can be created with a markup of its own
- **test(channels):** work a channel queues by itself carries its moment; Trip.com's local run is recorded (plan 31, point 11)
- **fix(tripcom 0.6.4):** the nights of a hotel Trip.com has just opened are sent; what the first local run found
- **fix(hostifyLegacyMigration 1.81.1):** an old open task comes as overdue already, so the load sends no notice about it (D237)
- **docs(phone app plan):** eight roles live on the simulator, what the pictures showed, a fifth server finding
- **fix(calendar announcements):** defect VB-31 — a busy store never leaves a recorded change to the 10-minute tick (rentalEngine 1.28.4)
- **fix(calendar announcements):** defect VB-31 — a busy store never leaves a recorded change to the 10-minute tick (rentalEngine 1.28.4)
- **docs(plan):** GitHub's two keys are set up for hostify-next in the live key store, and the images' app has no secret (9.8, 9.9)
- **fix(hostifyLegacyMigration 1.81.0):** two accounts of one source never share a record, another customer's rows stay out (D235, D236); what stopped the large accounts (D232-D234)
- **fix(hostifyLegacyMigration 1.81.0):** two accounts of one source never share a record, another customer's rows stay out (D235, D236); what stopped the large accounts (D232-D234)
- **fix(hostifyReservations 1.72.12):** the number of guests is counted again only when the adults or children change (D229)
- **fix(hostifyReservations 1.72.12):** the number of guests is counted again only when the adults or children change (D229)
- **docs(plan):** what the local run of Trip.com waits for (channel plan 31, point 11)
- **fix(channels):** a mapped room and a changed account markup send the prices at once; Trip.com's help is reviewed (channel plan 31)
- **feat(tripcom 0.6.3):** the help is reviewed, the manifest is in place; a plugin can be held back from Cloudflare (tools 0.12.0)
- **docs(plan):** GitHub's keys from the key store are proven at the real GitHub (9.7); hydra-keys 1.30.1 is live
- **fix(hostifyLegacyMigration 1.80.0):** the verify knows a check-in's stored files (D230); the parts of an archived deposit template stay with it (D231)
- **fix(hostifyLegacyMigration 1.80.0):** the verify knows a check-in's stored files (D230); the parts of an archived deposit template stay with it (D231)
- **feat(hostifyLegacyMigration 1.80.0):** the account's own roles come as roles of the account with their rights (D16); an offer past its time comes as expired (D228)
- **feat(hostifyLegacyMigration 1.80.0):** the account's own roles come as roles of the account with their rights (D16); an offer past its time comes as expired (D228)
- **fix(hostifyReservations 1.72.11):** a stay that knows only how many guests it has keeps that number on a change (D229)
- **fix(hostifyReservations 1.72.11):** a stay that knows only how many guests it has keeps that number on a change (D229)
- **test(phone app):** a model that moves away from what the app reads turns red here; the plan: what is served, what waits, the AI
- **test(channels):** the guards read a plugin that waits for its help; channel plan 31, point 10 is done
- **fix(channels, tripcom 0.6.2):** a connected room nobody decided about is not taken off sale by its hotel's status
- **feat(channels):** Trip.com is a channel of ours, not offered until its help is read (build-config 1.0.646, hostifyReservations 1.72.10)
- **feat(channels):** Trip.com is a channel of the host, not offered until its help is read (hostifyReservations 1.72.10, client 1.5.428, tripcom 0.6.1)
- **docs(aero infrastructure plan):** the key store 1.30.0 and the build server's control 1.23.0 are live; the test starts the runner's programs by their new names
- **fix(hostifyLegacyMigration 1.79.0):** an amount only the PMS has is not zero, and what the large beta accounts showed (D221-D227)
- **fix(hostifyLegacyMigration 1.79.0):** an amount only the PMS has is not zero, and what the large beta accounts showed (D221-D227)
- **docs(channel plan 31):** Trip.com - the screen is done, the help waits for a reader; the plugin's tests are registered
- **feat(channels, tripcom 0.6.0):** its screen and its help
- **fix(hostifyLegacyMigration 1.78.1):** the verify knows a picture the load copied into the account (D220)
- **fix(hostifyLegacyMigration 1.78.1):** the verify knows a picture the load copied into the account (D220)
- **docs(channel plan 31):** Trip.com - connecting an existing hotel is done; the plugin's tests are registered
- **feat(channels, tripcom 0.5.0):** a hotel that is at Trip.com already is connected; a switched-off account closes its nights
- **feat(hostifyLegacyMigration 1.78.0):** every customer of the original's betas can be migrated; a plan names what it waits for (D214-D219)
- **feat(hostifyLegacyMigration 1.78.0):** every customer of the original's betas can be migrated; a plan names what it waits for (D214-D219)
- **test(build server, keys):** the builds ask the key store for a token when they need one; plan 9.2-9.4 are done
- **docs(channel plan 31):** Trip.com - the fees, the taxes and the content updates are done; the plugin's tests are registered
- **feat(channels, tripcom 0.4.0):** the fees and taxes of a hotel at Trip.com, and the updates of its content
- **docs(channel plan 31):** Trip.com - a hotel made from a listing is done; the plugin's tests are registered
- **feat(channels, tripcom 0.3.0):** a hotel made at Trip.com from a listing, never twice; its status
- **docs(channel plan 31):** Trip.com - the prices and the availability are done; the fee guard reads a pending manifest too
- **feat(channels, tripcom 0.2.0):** the prices, the availability and the stay rules of Trip.com
- **docs(aero infrastructure plan):** 9.1 is proven - ghcr.io takes a token the key store can renew and end by itself
- **feat(hostifyLegacyMigration 1.77.0):** the older conversations and logs come in portions; an interrupted load goes on from where it stopped (D212, D213)
- **feat(hostifyLegacyMigration 1.77.0):** the older conversations and logs come in portions; an interrupted load goes on from where it stopped (D212, D213)
- **docs(channel plan 31):** Trip.com - the reservations register, the client and the reservations are done; the plugin's tests are registered
- **feat(channels, tripcom 0.1.0):** Trip.com - its client and the whole intake of its reservations, checked against our calendar before they are confirmed
- **docs(channel plan 31):** the registers of Trip.com's content and fees - 115 and 132 rules of the original
- **docs(channel plan 31):** the register of Trip.com's client, prices and availability - 160 rules of the original
- **docs(aero infrastructure plan):** phase 9 - GitHub's keys are made, renewed and ended by the key store
- **docs(aero infrastructure plan):** the three keys of GitHub are made first, and where each stands
- **docs(channel plan 31):** Trip.com, a new channel - the plan, its sources and what is needed from outside
- **docs(channel plan 30):** VB-17 has been in production since 21 December
- **test(build server, infrastructure):** a release's image is built inside Kubernetes; the plan's 3.2, 3.3 and 3.6
- **fix(hostifyLegacyMigration 1.76.0):** a payment the new Hostify's processor refused comes as failed, not as paid (D210); its other words are known
- **fix(hostifyLegacyMigration 1.76.0):** a payment the new Hostify's processor refused comes as failed, not as paid (D210); its other words are known
- **feat(hostifyLegacyMigration 1.75.0):** a moved customer's contacts carry the demo data's mark, .test
- **feat(hostifyLegacyMigration 1.75.0):** a moved customer's contacts carry the demo data's mark, .test
- **docs(channel plan 30):** the new shared base is in production on all 16 channels
- **fix(hostifyLegacyMigration 1.74.1):** a Trial the billing ends while the load runs keeps its new plan's period (D209)
- **fix(hostifyLegacyMigration 1.74.1):** a Trial the billing ends while the load runs keeps its new plan's period (D209)
- **feat(platform admin):** Logs ▸ Keychain and Logs ▸ Build server, each in a tab of its own (client 1.5.426)
- **feat(platform admin):** Logs opens the keychain and the build server (hostifySecurity 1.45.0, build-config 1.0.645, hostify 1.0.253)
- **feat(infrastructure):** project/infrastructure has the images' recipes; the plan's 3.3 and 8.1, 8.2 (hostify 1.0.252)
- **docs(channel plan 30):** VB-19 and VB-21 checked live on four channels
- **docs(channel plan 30):** VB-19 and VB-21 in the shared base, the live check to come
- **docs(channels):** what goes to a booking site first (VB-19, VB-21; channels-shared 0.26.26)
- **fix(channels 0.35.303, channels-shared 0.26.26):** the content does not go before a closed night, a booking's action goes with the availability (VB-19); waiting content updates are one push (VB-21)
- **docs(infrastructure):** the image can be built inside Kubernetes without Docker - proven on a developer's computer (plan, point 3.1)
- **feat(infrastructure):** Hostify's infrastructure is described here, and the build writes it (hostify 1.0.250)
- **fix(reservations 1.72.9):** a channel message that changes nothing of the stay still completes the guest's profile in the batch (VB-29); plan 30: VB-29 and VB-30 live
- **fix(reservations 1.72.9):** a channel message that changes nothing of the stay still completes the guest's profile in the batch (VB-29)
- **test(gate w18):** the report nights of a shared property are its operating company's alone (VB-30, live)
- **docs(infrastructure):** the plan that takes Hostify off bioseek/docker, and the picture of the neighbours (nothing run on the machine)
- **feat(build server):** the runner's token for the deploy repository stands in the key store, not on the machine (hostify 1.0.248)
- **docs(channel plan 30):** six of the nine red tests were the tests' own
- **docs(log):** the report nights of a shared listing, the guest's profile
- **fix(guests, reporting):** a later channel message completes the guest's profile (VB-29); a shared listing's report nights are its operating company's (VB-30); the nine red tests are green
- **fix(guests, reporting):** a later channel message completes the guest's profile (VB-29); a shared listing's report nights are its operating company's (VB-30); hostifyReservations 1.72.8, hostifyCompliance 1.31.3, rentalEngine 1.28.3, client 1.5.425, partner-sdk 0.38.6
- **docs(channel plan 30):** a no-show and a check-out change, live; BR-357 to BR-359 found and fixed, VB-29 open
- **test(reservations):** a no-show stay takes the channel's cancellation at the fee it kept (BR-358)
- **fix(booking):** defects BR-357, BR-358, BR-359 — one booking is one stay, a no-show brings its fee, no message is lost (booking 0.12.94, channels 0.35.302)
- **docs(build server):** the token of the builds' runner lives at most 365 days
- **feat(build server):** the runner of the builds is on the production machine; one command of the owner lets it in (R7f, B73, B74; hostify 1.0.247)
- **feat(build server):** the queue of pushes comes out of git by the builds' runner; the control 1.17.0 is live (R7, B72; hostify 1.0.246)
- **test(build server):** the queue on the page, and a computer for the checks alone (R7d, R7e)
- **test(build server):** the queue read at GitHub (R7c)
- **test(build server):** the card of a push (R7b)
- **test(build server):** the queue of pushes, its first part (R7a)
- **docs(build server plan):** a checker's computer is connected for the analyses alone; the machine's runner moves the branch (R7, B67)
- **docs(build server plan):** R7, a queue of pushes the server hears of by itself (B66-B70)
- **docs(build server plan):** the first candidate, 1.0.108, is on build (R6)

## Поправени бъгове според версията

- **QA-693** — 800-calendar-service-look: administrator: every column of the Calendar Service pages with rows sorts in order, both ways; nothing is written — сега в `bugs/for-verification/1.0.63--800-calendar-service-look--the-server-sorts-by-character-code-not-alphabetically--006a86c6.md`
- **QA-702** — 502-settings-dashboards: the grid and every dashboard’s Info, Preview and Audit log; nothing is written — сега в `bugs/for-verification/1.0.85--502-settings-dashboards--the-grid-and-every-dashboard-s-info-preview-and-au--83a390fb.md`
- **QA-751** — 003-admin-login: the account administrator signs in — сега в `bugs/for-verification/1.0.87--003-admin-login--the-account-administrator-signs-in--3c6c1196.md`

Спековете на тези бъгове се пускат първи; бъг в `for-verification` се проверява с приоритет, бъг в друго състояние — казва се на човека.

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
