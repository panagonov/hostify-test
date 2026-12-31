# Версия 1.0.133 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.128
- Прочетено от GET /version/changelog на 2026-12-31T09:15:36.859Z

## 1.0.133 — An imported Airbnb listing keeps its closed nights and its state; Glass is easier to read (2026-12-31)

An Airbnb listing brought into Hostify now arrives with the nights that are closed at Airbnb and says whether Airbnb sells it, and the switch that publishes a listing or takes it down asks before it does anything. The theme Glass is easier to read, most of all in dark; photos are sharp and coloured labels can be read in every theme.

New and changed:
- Channels › Channel accounts › an Airbnb account › Listings › Import: a listing imported as a new one takes the nights closed at Airbnb, from today to the last night Airbnb lets guests book, before it is connected, so they are not sold on the other channels. A listing of yours that you choose for it keeps its own calendar.
- Channels › Channel accounts › an account › Listings, and a listing's own Channels tab: the switch Listed asks first, because it publishes the listing at the channel or takes it down there.
- Channels › Channel accounts › an account: the sync type, the state at the channel, the commands and the activity are said in words instead of codes. A connected listing whose state the channel has not told yet says "Not read yet", and the last error of a listing stands under its name.
- Tasks, My tasks and Housekeeping: a task that waits has one name on every page, Pending. A task's states and types have the same colours everywhere.
- Theme Glass: cards and sections are clear blue glass in dark instead of near-black, every page begins at one line with a title of one size, and tables inside cards, disabled buttons, tooltips and the lookup fields of forms match the rest of the theme. The cards of Channels › Overview and Apps › App Center have the look of the menu.
- Every theme: the colours of tags, charts, maps, calendars and the heat map of the pivot tables can be read in light and in dark. A label without a colour of its own may have another colour than before.
- Build server › Candidates (administrators): what was put on the branch of the releases by hand is not sent, and the page says why.

Fixed:
- Channels › Channel accounts › an Airbnb account: an imported listing that Airbnb sells stood as not listed and without a state → it shows the state Airbnb says.
- Listings › a listing: the photos of the tab Photos and the picture at the top were blurred → they are sharp; so are the cover of a reservation, the small pictures of the MultiCalendar and those beside a conversation in the Inbox.
- Tasks: "Overdue: Yes" was green and "No" was red → a late task is red.
- Tasks › Activity: the state of a task was in English only → it is in the language you chose.
- Channels › Channel accounts › Listings, in Spanish, French and Portuguese: the texts of an import named a tab that is not on the page → they name it as the page does.

- **docs(build server):** the control 1.42.0 is live
- **docs(build server):** the rehearsal of a release in the copy
- **test(build server):** a push onto build by hand is sent nowhere; the plan and the page of the branches (hostify 1.0.419)
- **feat(branches):** the build's copy - what is put on build by hand is not sent (hydra-build-server 1.42.0)
- **feat(deploy):** the candidate is made in a copy where nobody works, of what is committed on development (hostify 1.0.417)
- **feat(branches):** the build's copy - a release is made in a copy where nobody works (hydra-build-server 1.41.0, hydra-partner 1.96.3)
- **fix(channels):** the words of a listing's import in Spanish, French and Portuguese (hostify 1.0.418, build-config 1.0.721)
- **fix(channels):** the words of a listing's import in Spanish, French and Portuguese (client 1.5.462)
- **fix(tasks):** the status word is the enum's in every text, the view is Pending, late is red (hostify 1.0.416, build-config 1.0.720)
- **fix(tasks):** a task's status has one word, Pending; Overdue - Yes is red (client 1.5.461)
- **test(themes):** glass, what its second review left; the colours that read in light and in dark, the docs and the plan (hostify 1.0.414)
- **fix(themes):** glass after its second review - one gutter, one title, states in their own hue, stays that read in dark; the engine's colours (client 1.5.460)
- **feat(branches):** the build's copy - who works on which branch of this repository (hydra-build-server 1.40.0)
- **feat(branches):** work in project/ goes into development; nobody works on main, build, staging or hotfix-line (hostify 1.0.415, build-config 1.0.719)
- **test(channels):** the Listed switch asks first and follows the channel, an import brings the listing's state (hostify 1.0.413, build-config 1.0.718, hostifyListings 1.81.0)
- **feat(channels):** an imported listing says whether the channel sells it, the Listed switch asks first, the account's page speaks in words (client 1.5.459, hostifyListings 1.81.0, airbnb 0.28.0)
- **docs(channels):** plan 34 - what was seen on production with 1.0.132
- **docs(channels):** the nights closed at Airbnb come with the import (airbnb 0.27.0); plan 34, point 4
- **feat(channels 0.35.370):** the nights closed at Airbnb come with a listing imported as a new one, and are closed before it is mapped (airbnb 0.27.0)
- **test(themes):** glass after its second review; the designer's report, the docs and the plan (hostify 1.0.412)
- **feat(themes):** glass after its second review - tags with their own colour, tables inside a tile, disabled buttons, tooltips, a form's lookup; the dock's rail over an open panel is clear again (client 1.5.458)
- **docs(build server):** the plan says where the releases stand - 1.0.129 to 1.0.132, a candidate made in a copy of its own (F47)
- **test(themes):** glass by kind of element, photos in the size they are drawn; the docs and the plan's part 5 (hostify 1.0.411)
- **feat(themes):** glass has one class for each kind of element; its dark side is navy glass, tags are seen, photos are sharp (client 1.5.457)

## 1.0.132 — An Airbnb listing is brought into Hostify from the account's page; background jobs open (2026-12-31)

An Airbnb listing can now be brought into Hostify straight from the page of its account, with one press, and the switch-on of several listings no longer publishes or takes down anything at Airbnb. The details of the background jobs open again, and removing a whole account now leaves nothing behind when one of the two databases does not answer.

New and changed:
- Channels › Channel accounts › an Airbnb account › Listings: the button Import, beside Map, makes a new Hostify listing of the Airbnb one and connects the two. The row shows that the import is running; when it is refused, the reason stands under the listing's name.
- Channels › Channel accounts › an Airbnb account › Listings: the buttons stay in view on a narrow page, also with the assistant open.
- Reservations: a stay that was booked at the channel before its listing was brought into Hostify starts no automated messages, and it is confirmed at the moment it was booked. This holds for every channel.
- Agents board (administrators): a fix that only waits for a press stands on top of "Waits for you", above the open questions, and says "ready" in the new column "Fix".

Fixed:
- Channels › Channel accounts › an Airbnb account: "Activate listings" asked Airbnb to publish or take down the listing and made none in Hostify → it brings the chosen listings into Hostify and sends Airbnb nothing. A listing that is already in Hostify says so.
- Channels › Channel accounts › an Airbnb account: the switches in "Activate listings" went back by themselves every few seconds → they stay as the person put them.
- Channels › Channel accounts: switching off an account that was set up but never connected left a job waiting for days → nothing is sent to the channel, because it does not know the account yet.
- Logs › Background jobs: "Details" led to Error 404 → it opens the list of that kind of job, on the waiting ones when some wait.
- Settings › Account: "API keys" led to Error 404 → it opens the page; a person whose role has no such page does not see the button.
- Removing an account (administrators): when one of the two databases refused in the middle, the account could stay listed without its people → nothing is removed while a database does not answer, and the people and the account itself go last, so the removal can be repeated.
- Support chats: they are read from the database that keeps the messages, also when it is apart from the main one.

- **test(databases):** the guard of the raw Elasticsearch client looks through the engine's modules; the support desk over two databases (hostify 1.0.410)
- **test(databases):** one request over models of several databases (es_db 1.1.62, hostify 1.0.409)
- **feat(channels):** the import of an Airbnb listing from the account's page; the import's moment on the connection keeps earlier stays quiet (hostify 1.0.408, build-config 1.0.717)
- **feat(channels):** an Airbnb listing is brought into Hostify from the account's page; "Activate listings" imports and publishes nothing; a stay booked before the import starts no automation (client 1.5.456, build-config 1.0.717)
- **fix(channels):** switching off an account that was only set up sends the channel no command (N11, build-config 1.0.716, hostify 1.0.407)
- **fix(channels):** the build's copy - switching off an account that was only set up sends the channel no command (build-config 1.0.716)
- **test(background jobs):** Details of every kind of job opens its list; no page address is written by hand (hostify 1.0.406)
- **fix(background jobs):** Details opens the kind's list instead of Error 404; so does API keys in Settings › Account (client 1.5.455)
- **fix(accounts):** an account is erased from both databases, or stays listed whole (hostify 1.0.405, build-config 1.0.715, hydra-tenant 1.5.5)
- **test(agents board):** a ready fix stands above the questions (hydra-partner 1.96.2)

## 1.0.131 — Removing a person or an account clears what is theirs from both databases (2026-12-30)

A small release with one correction. Since the messages, the logs and the activity have a database connection of their own, removing a person did not clear that person's private test area. Now it is cleared from both databases. For the people who work with bookings, calendars and guests nothing changes on the screen and nothing has to be done.

Fixed:
- Settings › Users: when a person was removed, the records of their private test area (the one a developer of apps works in) stayed → they are removed from both databases. What belongs to the account stays, only without the mark of the removed person's area.
- Removing an account: a message, a log or an activity record that belongs to someone else and only mentioned the removed account could not be freed of it → it is, in the database that keeps it.
- Logs (administrators): when a database refuses a part of such a removal, the log says it, with the database's own words; until now a part of the refusals was taken for success.

No channel and no app is uploaded with this release; none of them changed.

- **test(users):** a removed person's sandbox goes from both databases, a removed account's marks too (hostify 1.0.404)
- **fix(users):** the build's copies - a removed user's sandbox goes from every Elasticsearch, updateMulti goes by the model (hydra-user 1.18.8, es_db 1.1.61)

## 1.0.130 — Reminders of due tasks go once a day; a stopped move from the original goes on (2026-12-30)

A small release. The server reminds of a due task once a day instead of every half hour, and the tool that brings an account over from the original Hostify can go on after a stop. For the people who work with bookings, calendars and guests nothing changes on the screen and nothing has to be done.

New and changed:
- Moving an account from the original Hostify (administrators): reading the original's data that was stopped on the way can go on from where it stopped, and only the rest is asked for. What was read is kept encrypted until the reading ends. It can also begin anew.
- Moving an account from the original Hostify (administrators): a source that no longer exists is taken off the list.

Fixed:
- Tasks: the server's own reminder for a task that is due or overdue was sent again every 30 minutes → it is sent once a day for each task. It has no window on the screen; the account's notifications for tasks are others and work as before.

No channel and no app is uploaded with this release; none of them changed.

- **test(legacy migration):** the feature names the test of its journal (hostify 1.0.403)
- **test(es2):** the tests read the descriptions of both databases (hostify 1.0.402)
- **docs(agents):** the clearing of a finished task is seen on production (D-22)
- **test(tasks):** a due task reminds its person once a day (hydra-tasks 1.2.3, hostify 1.0.400)
- **docs(runbook):** "Access denied (platformOnly)" in bursts of 16 is the QA suite's brakes, not a fault
- **docs(es2):** in production since 1.0.129, what was looked at after it
- **docs(legacy migration):** how a stopped extract goes on; the source that does not exist is gone
- **feat(hostifyLegacyMigration 1.83.0):** an extract that was stopped goes on where it stopped

## 1.0.129 — Messages and logs can have a database of their own; a person approves the agents' fixes (2026-12-30)

This release prepares a separate database for what is written all the time: the messages, the logs and the record of people's activity. For now both databases stand on the same machines, so nothing was moved and every message and every change history is where it was. Administrators also get a new way to release a fix an agent made: a person approves it on the Agents board. For the people who work with bookings, calendars and guests nothing has to be done.

New and changed:
- The database: the messages, the logs and the activity are read and written through a connection of their own. When that database is away, bookings, prices and calendars go on; the Inbox and the logs come back by themselves once it answers. The page that says whether the server is ready names both databases.
- The database: an update of the data that comes with a release works in the database that keeps those records. If that database is away, the update waits and the reason is named.
- The database: how many copies of the data a cluster keeps is one setting of the environment, also for the data that is already there. Production's setting is not changed by this release.
- The database: the application uses the client of the version the database runs since its move.
- Reports: a report can be written over the messages, the logs and the activity too.
- Grafana › Agents (administrators): a fix an agent made is shown as it is, with a link, and a person sends it with "Release", with the next release, or with "To production now", after a second yes. An agent then makes a release of exactly the approved fixes; one for the next release still waits on the build server for a person.
- Grafana › Agents (administrators): when a task is over, the copies and the branches it left are removed. A fix that waits for a person stays, and work that was not taken into the product is kept aside.
- Build server › Candidates: after a fast fix, the next release is measured whole, and the tests of a fix are found and started where they can run.

Fixed:
- The card at the top of a record (an appliance, a task, a support agent, a support team, the support settings, a person's activity): it stayed as it was first made → it shows the fields the record has now.
- Removing an account: with one of the databases away a part of its records could have stayed → the removal does not begin until every database answers, and it can be started again.
- Demo data › Delete: the demo's messages and logs could have stayed once they have a database of their own → they are removed from the database that keeps them.
- A record that is written into both databases: when one of them did not answer, it was not said what was stored → the answer names what was not.

For developers: the channels can run outside the cloud with the same parts they have there, on a developer's machine or in a container. No channel and no app is uploaded with this release; all run the version of the repository.

By a person after this release: the program that starts the agents is started again once. An environment of one's own needs the address of the second database in its settings before its first start; the first one's values will do.

- **test(es2):** a database that refuses the user at the start, and the telemetry doctor run whole (hostify 1.0.399)
- **docs(es2):** production's seven settings are in the key store, the release may go
- **test(es2):** the data updates know which database they change (hostify 1.0.398)
- **feat(es2):** the second Elasticsearch is a database of its own (build-config 1.0.714, hostify 1.0.397)
- **feat(es2):** the telemetry, the logs and the communications are in a second Elasticsearch (build-config 1.0.713, hostify 1.0.395)
- **test(agents):** the tools the compiler checks are 62 with the new clearAway.mts (completes hostify 1.0.392)
- **test(security):** the readiness mark of a database's move is a file of the container's own /tmp (hostify 1.0.396)
- **test(es2):** the gates and the removal of a test's data reach a second Elasticsearch (hostify 1.0.394)
- **feat(es2):** every raw call asks the database that keeps the model (rentalEngine 1.30.0, build-config 1.0.712, hostify 1.0.393)
- **docs(agents):** the 110 old branches and 73 folders are gone, and the agents leave none from now on (D-22)
- **test(channels):** a release finds the test of the channels' program - each file is named whole where it is loaded
- **test(channels 1.0.391):** the channels' list calls no relay with --no-relay
- **fix(partner-plugins 1.34.1):** the channels' list reads no relay with --no-relay
- **test(suite):** the list of suites names commands that start, and the engine's new cleaner is listed with its test (hostify 1.0.389)
- **feat(database client):** the application asks its database with the client of 9.6; the rules of a release can prove two more kinds of fixes (hostify 1.0.389, build-config 1.0.711)
- **feat(channels 1.0.390):** the channels in Docker and on a machine as in Cloudflare - the coordinator, D1, the queue in Redis
- **feat(partner-plugins 1.34.0):** the channels run outside Cloudflare with the scheme they have there
- **test(agents):** what an agent's task leaves goes away with it, and the fix a person approves is found (hostify 1.0.392)
- **feat(agents):** the build's copy - what an agent's task leaves goes away when the task is over (tools/monitor 1.28.0, tools/sysadmin 1.6.0)
- **docs(agents):** the approval of a release is in the shared trees; what runs in production since 1.0.128
- **chore(build-config 1.0.709):** nothing is left of the telemetry's own database
- **fix(docker):** the microservices file is enough by itself - its Redis keeps the data of the standard one (hostify 1.0.386)
- **fix(build-server 1.39.1):** the build's copy - after a fast fix a release counts from what production was made of
- **test(build server):** after a fast fix a release is measured from what production was made of (F44, hostify 1.0.388)
- **docs(build server):** 1.0.128 is on production, the two log Workers are uploaded
- **fix(es_db 1.1.55):** the replicas of the existing indices are set many at a time
- **test(microservices):** a manifest keeps its defaults for a service whose settings hold the client's address (F43, hostify 1.0.385)
- **feat(docker):** the local monitoring runs only when it is asked for (hostify 1.0.384)
- **test(elasticsearch):** the build writes DB_ELASTIC_REPLICAS empty and never changes a value; es_db's new tests have their place (hostify 1.0.383)
- **feat(es_db 1.1.54):** the number of replicas is a setting of the cluster, DB_ELASTIC_REPLICAS in the server's .env
- **feat(deploy skill):** the steps of a release an agent makes of approved fixes, and the tests of the approval (hostify 1.0.387, build-config 1.0.710)
- **feat(agents):** a person approves an agent's fix for a release from the board (tools/monitor 1.27.0, tools/sysadmin 1.5.0)

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
