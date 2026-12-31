# Версия 1.0.128 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.123
- Прочетено от GET /version/changelog на 2026-12-30T13:52:09.567Z

## 1.0.128 — A release raises no false alarms, and a person answers the administrator agents on the board (2026-12-30)

This release makes the platform's own watch quieter and clearer. A release no longer raises alarms about itself, and when an administrator agent needs a person it asks one question, which is answered on its board. Several people opening the application at the same moment, a burst of mails and a busy channel queue are handled better. For the people who work with bookings, calendars and guests nothing has to be done.

New and changed:
- Grafana › Agents (administrators): "Waits for you" lists the tasks that need a person. "Your decision" shows what happened, the one question and the agent's advice. Answer it and an agent goes on, press "I did it" and an agent checks it, or press "Accept" and the task is closed. The e-mail begins with the question and links to its task. The program that starts the agents is restarted once after this release.
- Alarms (administrators): what a release interrupts on its way is held until it is seen after the release, and a restart gets five minutes. An ordinary release raises no alarm; one that breaks something still does.
- Logs (administrators): one kind of error has one name. What a start, a stop or a release says is no longer counted as an error. The entrance of the logs is replaced without a gap, so no lines are lost during a release.
- Build server › Databases: a new page. It shows which database serves in each environment, where its move to another version is, step by step, what is left for a person to do, and the moves there were.
- The database: the nodes of one cluster may stand on one address with different ports.

Fixed:
- Opening the application: some of its files could be refused when it was loaded quickly, so a screen did not open → its files are counted apart from the other requests, and a load is served whole.
- E-mails: many messages at once signed in to the mail server for each message, and the account could be locked → one sign-in serves them all.
- Addresses: an address read while the map service was down was remembered as it was → it is not kept, and is read again.
- Automations › a payment's formula: the message about a refused formula named operators that are not accepted → it names them as they are typed: + - * /.
- Channels › the queue of an account: a round could wait so long that it was cut off, and the next changes waited → a round reads its work once and goes to its end.
- Channels › Airbnb › Connect: the sign-in window could close before the connection was finished → it stays open until it is.
- Alarms (administrators): a database that was let go on purpose raised a critical alarm → it raises none once another one has taken over.

By a person after this release: the two programs that carry the logs of the channels and of the apps are uploaded by hand. Until then some of their lines are still counted as errors.

- **docs(aero-keys 1.33.0):** the build's copy - the package's own log says whose value wins on a developer's machine
- **test(microservices):** a manifest keeps its defaults where the build itself has just made the server's .env (F42, hostify 1.0.382)
- **docs(build server):** the generator's half of F42 is build-engine 1.5.595
- **test(microservices):** a build without the server's settings; what needs the .env asks for the file (hostify 1.0.381)
- **chore(es_db 1.1.53, hydra-keys 1.33.0):** the versions the build wrote
- **feat(deploy skill):** it asks whether the build server's control has to go before the release (npm run control:check, hostify 1.0.380)
- **test(helpers):** the server's settings in the server's order - a developer's .env wins over the key store; a cluster as a list of nodes (hostify 1.0.379)
- **feat(es_db, keys):** a port for each node of the cluster; a developer's .env wins over the key store (es_db 1.1.53, hydra-keys 1.33.0)
- **test(build server):** the rule `written` leaves a microservice's manifest in its copy and still finds one changed by hand (F42, hostify 1.0.378)
- **test(build server):** the page "Databases" - the page, what is read of a move and kept, the mover's last line; the plan of 7.2.7 (hostify 1.0.377)
- **docs(database):** production's old database is gone, the machine has its own settings back (build-config 1.0.706, hostify 1.0.367)
- **docs(sysadmin agent):** the rehearsal of a quiet release is over - ordinary releases raise nothing, a broken one alarms
- **feat(agents):** the agents ask in Bulgarian and a person answers on the board (build-config 1.0.708, hostify 1.0.376)
- **feat(agents):** a person decides on an agent's task from the board - one question, an answer, "I did it", "Accept" (plugin monitor 1.26.0, sysadmin 1.4.0)
- **test(plugin monitor):** the window of a release after a refused read, a repair by Argo CD, releases in a row; the rehearsal of a quiet release (hostify 1.0.375)
- **fix(plugin monitor 1.25.2):** the window of a release - a repair by Argo CD is none, releases in a row carry the newest one's name
- **docs(operations):** the logs' door hostify-otel-door - runbook, machine's description, tests (1.0.374)
- **feat(infrastructure):** the logs' door hostify-otel-door, replaced without a gap; plugin-monitor 1.25.1
- **test(plugin monitor):** the window of a release - what is held in it, what never is (1.0.373)
- **feat(plugin-monitor 1.25.0):** the build's copy - the window of a release
- **docs(sysadmin agents):** the 110 waiting branches, what was taken and why the rest is closed; two tests (1.0.372)
- **test(plugin monitor):** one kind of error has one name, the known ones get theirs; the Workers' lines that are nobody's fault (1.0.371)
- **fix(plugin-monitor 1.24.4, partner-plugins 1.33.3):** the build's copy - one name per kind of error; a route a Worker has not is a warning
- **test(edge, denormalization):** the client's files count apart, a scanner gets a 404, cAdvisor's sockets, the sweep of what changed; docs(runbook) (1.0.370)
- **fix(infrastructure):** the build's copies - the client's own files count apart, a scanner gets a 404, cAdvisor's sockets (hydra-infrastructure 1.16.2)
- **fix(channels 0.35.368):** a round of a tenant's queue never waits a read window per ask (channel-hub 0.11.3); the Connect dialog waits for the end of Airbnb's return (airbnb 0.26.1)
- **fix(automations):** a refused payment formula names the operators as they are typed (hostifyAutomations 1.70.4, build-config 1.0.707); test: the fixes of the on-call agents (1.0.369)
- **fix:** the build's copies of five fixes of the on-call agents, and a refused payment formula that names the operators as they are typed (hostifyAutomations 1.70.4)
- **test(logs):** what a start, a stop and a deploy say is no error; docs: the plan of a person's decision and of quiet releases (1.0.368)
- **fix(logs):** what a start, a stop and a deploy say is no error - the build's copies, and the Workers' canceled alarms, health checks and replaced objects (partner-plugins 1.33.2)

## 1.0.127 — The database's earlier version is let go; everything works on the new one (2026-12-30)

Since the release before this one everything works on the database's next version. This release lets the earlier one go: new records are no longer copied into it. For the people who work with bookings, calendars and guests nothing changes.

New and changed:
- The database: one version stands and serves, the new one. Its earlier version gets no new records any more and is removed after this release.

Fixed:
- The move of a database to another version: the new database could be asked to do two things at once, so the release began its steps again → the data is copied once the new database is fully set up, and whatever could not be carried is named before the copying begins.

- **feat(database):** production lets its previous database go, one move is behind it (build-config 1.0.705, hostify 1.0.366)
- **docs(database):** production runs Elasticsearch 9.6.0 since 2026-12-30 12:19 - how it went, and what the first try of the setup showed (F40)

## 1.0.126 — The database moves to its next version while everybody goes on working (2026-12-30)

This release moves the whole database to its next version while people work. Every record is copied into the new one, the two are compared record by record, and only then the new one takes over. Nothing is left behind.

New and changed:
- Everywhere: at the moment of the handover saving something may take a few seconds longer; pages go on opening as usual. Nobody is signed out and nothing has to be entered again.
- Logs › Release build (super admin): while the release runs, the page shows how far the data is — how many records are done of all, which collections are under way and about how long is left.
- The database before it is kept and gets every new record, so the way back stays open until it is taken away on purpose.

- **feat(database):** production's Elasticsearch moves from 9.5.7 to 9.6.0 while people work (build-config 1.0.704, hostify 1.0.365)
- **docs(build server):** the control 1.37.0 is deployed, the candidate 1.0.125 waits for the owner

## 1.0.125 — The console shows how far a move of the database is while a release does it (2026-12-30)

This release prepares the coming move of the database to its next version: whoever watches it in the console sees how far it is. For the people who work with bookings, calendars and guests nothing changes.

New and changed:
- Logs › Release build (super admin): while a release moves the data to another version of the database, the page says what is done now — the data is copied, compared, or the work is handed over —, shows a bar with the records done of all, how many collections are finished, which ones are under way and about how long is left. An ordinary release looks as before.
- Build server: the environment's own console is told the same progress as the build server's page.
- System administrator agents: the dispatcher's log says every step of a run with the hour — what it began, what waits and for what, and why it ended.

- **feat(release build):** how far the move of the database is reaches the super admin's console (hostifySecurity 1.47.0, build-config 1.0.703, hostify 1.0.364)
- **feat(release build):** the page says how far the move of the database is - records, collections, the time left (client 1.5.454)
- **docs(build server):** 1.0.124 runs in production, its servers know the move of the database
- **test(engine):** the list of the programs plain Node runs names those of a database's move (1.0.363)
- **test(sysadmin agents):** the dispatcher's log - every step of a run, the hour, what waits, what a stop waits for (hostify 1.0.362)
- **feat(sysadmin agents):** the dispatcher says every step of a run in its own log, with the hour on every line (the build's copy; hydra-partner 1.92.1, tools/sysadmin 1.3.0)
- **docs(build server):** the candidate 1.0.124 is on build and waits for the owner

## 1.0.124 — Every booking without a unit is told, and a notice ends when its cause is over (2026-12-30)

This release makes the notices tell the whole story. Every booking that has no unit yet is told, and once more on the day its guest arrives. A notice ends by itself when what it was about is over, so the unread count shows only what still waits. Times in a notice are the account's own. The platform also learns to move its database to a newer version while people work; that move itself comes with a later release.

New and changed:
- The bell and Notifications: "Booking without a unit" is a new kind of notice, for administrators, managers and booking agents. It comes once for each booking of a multi-unit group when no unit is free for all its nights, or when a move of another stay waits for approval, and opens the reservation. More than five such bookings at once come as one notice that opens the group. Each person can switch it off.
- The bell and Notifications: "Arrives today without a unit" comes on the arrival day, by the listing's own time zone, also for a group whose units are chosen by hand. A booking made for the same day is told within the hour.
- The bell and Notifications: a notice now ends by itself when what it was about is over, and it carries a green "Resolved". It leaves the unread count and stays in the list. This is so for bookings that waited for a listing, an overdue task that is finished, cancelled, deleted or given a later deadline, a cancellation the channel confirmed late, a booking that got its unit, and an external calendar (iCal) that is read again.
- Everywhere: the servers are prepared for a move of the database to another version while people work. Nothing looks or works differently.

Fixed:
- The bell and Notifications: only the first booking of a group without a unit was told, the next ones were told to nobody → each booking is told.
- The bell and Notifications: "Bookings wait for a listing" stayed unread after the listing was connected and its bookings were in the calendar → it is marked resolved with the last booking added.
- Settings › Calendar Service › Engine alerts: the kind of an alert was a code → it is said in words, in the four languages of the application, and the times follow the account's time zone.
- Tasks: a notice about a task ("Task overdue", "Task assigned", "Task started" and the others) showed its deadline as a raw date → it reads "30 Dec 2026, 11:00", by the account's time zone.
- Notifications: "Task due soon" and a payment hold about to expire showed the hours of Greenwich → they show the hours of the account's time zone.
- Apps: the refusal to switch off, remove or replace a version of a channel said "1 account(s)" → it says "1 account" or "2 accounts", by the number.

- **test(watcher):** the watcher is started as the program it is, and gives its clock back when the project's database moves (1.0.361)
- **feat(production):** one release moves the database to Elasticsearch 9.6.0 - it starts the new one, fills it and hands the work over; rehearsed with both databases and their Kibana made by the releases (build-config 1.0.702, hostify 1.0.361)
- **docs:** the index is Hostify's again - its title had taken the name of the working copy it was written in
- **fix(channels):** the refusal of a change of a channel's versions says a number as a person does, and so does the log of the AI usage (hostifyAutomations 1.70.3, hostifyAiUsage 2.7.1, build-config 1.0.701, hostify 1.0.360)
- **docs(channel recovery):** the three points seen beside the test booking are in main and go out with the next release
- **docs(channel recovery):** the three points seen beside the test booking are done on the branch, and where they wait
- **fix(calendar service):** an open engine alert says its kind in words and its hours by the account's clock (client 1.5.453)
- **fix(notifications):** a notice ends with its cause, an engine alert says its kind in words, a notice says its hours by the account's clock (hostifyNotifications 2.11.0, hostifyOperations 1.27.0, hostifyReservations 1.76.0, rentalEngine 1.29.0, build-config 1.0.700, hostify 1.0.359)
- **test(store move):** how far a move of the database is, from the program to the page of a release; the run-book and the plan (1.0.358)
- **feat(production):** a second Elasticsearch, 9.6.0, beside the one that serves - read by nobody yet (step 2 of the move, 1.0.357)
- **docs(store move):** production's machine read - a second database of 6 GiB fits, and the build of a release is counted
- **fix(calendar):** the channels' two reads without a number do not wait while the database moves (calendarFrontDoor 1.3.11, 1.0.356)
- **feat(store move):** the database goes to another version while people work - switched on, rehearsed in a real Kubernetes, production's move to 9.6.0 prepared (1.0.355)
- **test(store move):** what only the old store holds and the trial, on real stores and a million records; 7.2.2 done (1.0.354)
- **test(store move):** a store moved by its records, red first and between real stores; 7.2 approved, 7.2.1 done (1.0.353)
- **docs(build server):** 7.2 - a general way to move a store, by records and not by its files, proposed after the owner's word
- **docs(channel recovery):** the plan is done - the release 1.0.123 runs in production, and one booking of an unconnected listing went the whole way there
- **docs(build server):** phase 7 begun - Elasticsearch 9.5.7 to 9.6 without a stop, measured here, the design proposed
- **docs(build server):** F38 stands in the table of the open findings; the owner knows its cause
- **docs(build server):** the key store stopped on the free plan's daily allowance of rows (F38)
- **feat(reservations):** every booking without a unit is told, and again on its arrival day (hostifyReservations 1.75.0, rentalEngine 1.28.8, hostifyNotifications 2.10.2, build-config 1.0.696, hostify 1.0.352)
- **docs(tenant model):** the guidebook switch's description does not name the guide's module (its guard was red since 530dd7791)
- **docs(channel recovery):** the candidate 1.0.123 is on build; what is left is to send it on and one test booking
- **docs(build server):** the rules' first run on a real release found two demoData tests that do not start as recorded (F37)

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
