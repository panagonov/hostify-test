---
title: 1.0.52 — please create a permanent issuer company „QA Issuer“ in the QA account (the invoice's Issuer is required since QA-564)
date: 2026-12-05
status: new — waits for the developer; 320's main check is red until then („чака фирма-издател“)
severity: medium
---

## Where

Finance › Invoices › „Create a new invoice“: the field **Issuer** (`fromCompany`), required since the fix of QA-564.

## Why the suite needs it

The suite never creates a Management or an Owner company — they issue the account's documents and statements (the QA person,
2026-12-01; 504 creates only a Client company). So the QA account has NO company that can issue an invoice: the Issuer offers only
the vendors left by 321 („QA Vendor …“, entity `vendor`), and with a vendor as the Issuer the Client no longer offers our guest
(trials 2026-12-05). The QA person decided (2026-12-05): no exception — the test does not create an issuer company.

## The request

Please create, once, in the account **QA Automation** a company the suite only PICKS:

- name **„QA Issuer“** (exactly), a company that may issue invoices (Management);
- Bulgaria, English, €, Invoice; no e-mail of a real person (an address `@hostify-qa.test` or none);
- „Assign new properties“, „Send statement on finalize“, guest invoicing, e-invoicing: OFF;
- marked so that 002's demo-data wipe does NOT remove it (`demo: false`), like the account and its administrator.

The suite will then: pick „QA Issuer“ in the draft invoice of 320 (and nothing else), never edit or delete it, never issue, send or
pay an invoice. Its fiscal series (INV, CN, REC — made by the app) stay as the app makes them; the drafts the test deletes do not
use a number. Please say whether a draft uses the series' next number.

## Until then

320 „a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed“ fails with „the issuer
„QA Issuer“ — waits for the issuer company (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md)“. The check of
QA-558 / QA-559 („a new invoice opens one „Add line“ drawer and is in euro (€)“) needs no issuer and runs as before.
