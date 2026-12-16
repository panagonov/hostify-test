---
title: QA-690 (висок): след поправката в 1.0.85 числовият филтър с точна стойност (2 = 2) не намира нищо
date: 2026-12-16
status: fixed 2026-12-16 (client/main 1.5.242, QA-690)   # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: high         # blocker | high | medium | low
---

## Where

Филтърът на числова колона (от – до) във всеки списък; видяно в Calendar Service (800) — Rate plans, Daily / Monthly views,
Reservations; акаунт QA Automation, версия 1.0.86 (регресията в нощта на 15.12).

## What I did

800 филтрира всяка числова колона по стойността на първия ред (от = до = тази стойност) — само четене.

## What I saw

1.0.85 обявява „числовият филтър включва границите“, но QA-690 е **по-зле**: и точна стойност не дава нито един ред —
„Max guests“ 2, „Nights“ 2, „Price“ 100.00, „Average nightly price“ 100.00, „Monthly price“ 3000.00, „Qualifying nights“ 31,
„Cheapest 31-night price“ 3100.00 — по **0 реда**, докато първият ред има точно тази стойност.

## What I expected

От = до = стойността на реда → поне този ред (границите включени, както обявява 1.0.85). Номерът е QA-690; приоритет висок
(решение на QA, 16.12).

## How often

always
