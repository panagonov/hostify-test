# Версия 1.0.42 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.37
- Прочетено от GET /version/changelog на 2026-11-30T08:50:17.670Z

## 1.0.42 — The servers and the databases on a monitoring board of their own (2026-11-29)

This release adds a monitoring board for the servers and the databases: the machine, every container on it, Elasticsearch, Redis and ClickHouse, with an alert when one of them is in trouble.

New and changed:
- Monitoring › Servers & databases: a new board. At the top, each database's word (Elasticsearch green, yellow or red; Redis and the logs' database answering or not), the machine's processor, memory and fullest disk, and the system's problems now in words. Below, the machine in time (processor, load, memory, every disk, network), every container (its memory against its limit, processor, how long it runs and whether it was started again), and each database in detail (Elasticsearch's shards, memory and disk; Redis's memory against its limit, clients and keys; the logs' database's disk and size).
- Monitoring › Plugins, channels & microservices: the System tile turns red on a database in critical trouble too, and opens the new board.
- Alerts: Elasticsearch red, a database's disk past 85% (critical past 95%), Redis near its memory limit, or the logs' database not answering is announced like every other problem and given to the AI system administrator, which only looks; a person changes a database.

- **chore(build):** the build after hydra-partner 1.71.0
- **feat(monitoring):** the servers and the databases on a board of their own — Grafana › Servers & databases

## 1.0.41 — E-mails read the account's sender settings; no error on the first e-mail after a start (2026-11-29)

This release fixes where e-mails look up the account's sender settings, so the server no longer writes an error line on the first e-mail it sends after every start. The e-mails themselves do not change. The AI system administrator found the defect in the production logs and prepared its fix.

Fixed:
- E-mails: the account's sender settings (whether client e-mails go out, the sender's name and address) were looked up in a place this system does not have, so the first e-mail after every server start wrote an error → they are read from the account. Every e-mail goes out as before, and the e-mail templates and the e-mail log look the same.

- **chore(build):** the build after hydra-email 1.2.4 and build-config 1.0.181
- **fix(email):** the e-mail scope's settings come from the account, not an index named store (build-config 1.0.181)

## 1.0.40 — A sign-in code after the password, one password rule; owner statements stop failing hourly (2026-11-29)

This release adds a sign-in code after the password and one password rule for everybody, stops a repeating error in owner statements, and makes the AI system administrator steadier after its first full day on production: it uses only its own tools, takes every kind of problem and works each one once.

New and changed:
- Security: an account can ask for a code after the right password. The code comes by e-mail, or by SMS when the account chooses SMS; a person without a phone number gets it by e-mail, and the sign-in says so. A code is good for 10 minutes, five wrong codes end it, and a new one can be asked once a minute — or by e-mail instead.
- Security: switching the code on signs the account's other people out, so everybody signs in again with a code. Nobody is signed out by this release itself.
- Every password follows one rule: at least 8 characters, with a lower-case and an upper-case letter, a digit and a symbol. It applies when a user is created, changes a password or resets it. The account's four old password settings (minimum length, complexity, expiry, no reuse) are gone.
- Known limit: the Hostify phone app is not updated yet — people of an account with the sign-in code switched on cannot sign in from it until it is.
- Messages by SMS: the SMS sender runs again on production; its old queue held one empty entry and was cleared, so nothing old was sent.

Fixed:
- Owners › Statements: in the accounts copied from the demo data, the hourly statements job did not find the month's statements and tried to create each again, writing an error for every one (81 an hour) → it now finds the statement the month already has; nothing is made twice, and a new stay of that month gets its statement.
- AI system administrator: during a test it wrote to another Claude session of the owner → it now uses only its own tools; it cannot write to other sessions, start schedules or reach the owner's mail or browser.
- AI system administrator: a short burst of errors from one place became one task per kind of error → one burst is one task, and its verdict covers every kind in it.
- AI system administrator: an error of a background service (such as the Watcher) could not be taken by any computer → it is taken like every other error.
- AI system administrator: when a fix waited for a person, the same error opened a new task every hour and an agent made the same fix again → it waits a day for the person, and a later task goes on from the earlier one.
- AI system administrator: its reports hid ordinary words such as "passed" as if they were secrets → only real secrets are hidden.

- **chore(build):** the build after hydra-user 1.13.0 and hydra-partner 1.70.3
- **feat(security):** the sign-in code after the password, one password rule — tenant ▸ Security
- **feat(security):** the sign-in code is Aero's, one password rule — tenant ▸ Security (build-config 1.0.180, hostifySecurity 1.27.0)
- **fix(agents):** a microservice's error has a machine; one error is worked on once
- **fix(finance):** a month's statement stored under another id is found, not made again (hostifyFinance 2.23.1)
- **fix(agents):** the agent uses only its own tools; one burst of errors is one task
- **docs(agents):** SMS Sender runs again on production
- **docs(agents):** SMS Sender off on production, its queue empty

## 1.0.39 — The AI system administrator reads the production logs and takes problems already open (2026-11-28)

This release makes the AI system administrator that came with 1.0.38 work fully on production: it reads the production logs, so a new kind of error becomes a task for it; a problem that was already open when it started reaches it too; and it never starts or unblocks a sender of messages to people on its own.

New and changed:
- Monitoring › Agents: the agent never starts, restarts or unblocks a sender of SMS or e-mails that is stopped or has messages waiting. It tells a person how many messages wait and since when, so old messages never reach guests late.

Fixed:
- Monitoring › Agents: the agent could not read the production logs, so no task opened for a new kind of error → the logs are read and a new kind of error opens a task.
- Monitoring › Agents: a problem that was already open when the agents started never reached an agent → it becomes a task once.

- **chore(build):** the build after hydra-partner 1.70.1
- **fix(agents):** the monitor reads the production logs and takes the problems already open

## 1.0.38 — Documents recognised and linked in eight countries; an AI system administrator on call (2026-11-28)

This release teaches the documents module the documents of eight countries (Portugal, Spain, Bulgaria, the United States, Mexico, France, Italy and Greece): it tells 93 kinds of documents apart, reads their fields, links them to the right listing, reservation, owner, vendor or task and to each other, and lets every role work with them. Behind the scenes, problems on production now go to an AI system administrator on call.

New and changed:
- Other features › Settings › Documents: an uploaded document is recognised as one of 93 kinds — contracts, invoices, receipts, licences, tax forms, insurance, owner papers and more — in the eight countries, from a clean PDF, a scan, a phone photo or a TIFF; its fields are read and its checks run (totals, tax numbers, IBAN, VAT rates, dates).
- Other features › Settings › Documents: a property document that names only an address (a deed, an energy certificate, condominium papers, a property-tax bill) is linked to the listing at that address; two listings of one building it cannot tell apart are left for you to choose.
- Other features › Settings › Documents: a document is linked to the documents it refers to (an invoice to its contract, a credit note to its invoice, an annex to its contract) by its numbers.
- Other features › Settings › Documents: the owners' papers (deeds, mortgages, insurance, tax returns) and the small till receipts for what is bought for the properties are kept as documents of the business, no longer turned away as private.
- Other features › Settings › Error reports: report a wrong field or a wrong reading on an approved document ("Report an error" in the document view); a colleague confirms or rejects it with a reason; the accuracy of the reading is measured per field and per kind of document.
- Other features › Settings › Expected documents: the documents expected from each listing and vendor on a schedule, and the ones that are late.
- Roles: the manager, property manager, revenue manager, booking agent and accountant now see a document's related documents, its error reports and the expected documents as far as their right on documents goes; until now only the administrator could.
- Monitoring: every fallen service and every new kind of error on production goes to an AI system administrator on call, who follows the runbook and calls a person when a decision is needed; the monitoring board shows what it works on.
- Monitoring: the channels' logs reach Hostify's logs by themselves, and one production deploy updates the monitor, its board, its metrics and the logs collector.

Fixed:
- Monitoring: a deploy no longer looks like lost background services, and every log line keeps its own level.
- Documents: the server no longer runs out of connections to its cache after many documents are read.
- Documents: an amount written the European way (1.250,50) is read as 1250.50, no longer as 1.2505.
- Apps: a plugin's registration details read "Date" for when it was registered, and the Spanish address label is no longer in capitals.

- **fix(roles):** the roles reach a document's links, error reports and expected documents as they reach the document
- **feat(documents):** the document taxonomy — 93 document types in eight countries, read and linked as measured
- **fix(localization):** the partner page's registration — "Date" for when, "Dirección" not in capitals
- **chore(build):** the build manifest, the English snapshot, the partner texts and the models' Bulgarian documentation
- **test(security):** the Redis access test loads hostifySecurity again
- **fix(roles):** the roles reach a document's links, error reports and expected documents as they reach the document
- **feat(documents):** the document taxonomy — 93 document types in eight countries, read and linked as measured
- **feat(sysadmin):** the system administrator agents — Hostify's runbook, its machines, the agents on the owner's Mac
- **feat(channels):** the channels' Tail Worker — every Worker's lines in Hostify's logs, nothing by hand
- **feat(plugin monitor):** the channels' logs with no step by hand
- **fix(plugin monitor):** a deploy no longer looks like lost microservices; a log line's own level
- **feat(plugin monitor):** one deploy and everything works — the monitor publishes its servers' configuration
- **docs(monitoring):** one production build updates the monitor, Grafana, Prometheus and the logs collector

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
