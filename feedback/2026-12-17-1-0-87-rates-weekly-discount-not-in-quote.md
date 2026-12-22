---
title: 1.0.87: Rates › Weekly discount 10 % е записана, а офертата за 7 нощи остава без отстъпка — кога се прилага?
date: 2026-12-17
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Listings › обява › таб Rates › отстъпки (Weekly / Monthly / Non-refundable / Early bird / Last minute, „discountsToChannels“),
бутонът `listing-discounts-save`. Акаунт QA Automation, версия 1.0.87.

## What I did

Проба на 221 (17.12 14:20): наша обява 100 € на нощ; Weekly discount 10 → Save (`PUT /listing`); API: `weeklyDiscountPercent: 10`.
Офертата `POST /reservation/quote` за 7 нощи (Direct, 2 възрастни) преди и след.

## What I saw

Преди: accommodation 700 €. След: accommodation 700 €, един ред „Accommodation: 700“ — отстъпка няма. (Полето `total` на
офертата идва празно / 0 и в двата случая.)

## What I expected

Въпроси:
1. Седмичната отстъпка прилага ли се за директна резервация (офертата), или само при изпращане на цените към каналите
   (`discountsToChannels`)?
2. Ако се прилага — като отделен ред на офертата или в accommodation (630 €)?
3. Полето `total` на офертата защо е празно?
Докато няма отговор, 221 записва офертата за 7 нощи, без да очаква число.
