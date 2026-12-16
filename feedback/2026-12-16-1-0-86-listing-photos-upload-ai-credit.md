---
title: 1.0.86: Listings › обява › Photos — качването на снимка харчи ли AI кредит?
date: 2026-12-16
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: medium       # blocker | high | medium | low
---

## Where

Listings › Listings › обява › таб Photos (`/listingsMenu/listings/<id>/photos`): Edit, „Add photos“ („Click or drop JPG, PNG or
WEBP files here“; „The photo marked as cover becomes the listing thumbnail“). Акаунт QA Automation, версия 1.0.86.

## What I did

Само оглед (16.12): табът и Edit се отварят; нищо не е качено. Група „Listings и Calendar“ се вдига до „пълно“; снимките са
забранени засега по решение на QA (16.12), докато не е ясно дали качването харчи AI кредит.

## What I saw

- Качването на документ (Documents, група 9) харчи AI кредит (разпознаване) — затова там качване няма.
- На 15.12 кредитът на QA акаунта е похарчен без тест („Daily norms check“ — feedback/2026-12-16-1-0-86-ai-credit-spent-by-daily-norms-check-and-search.md).

## What I expected

Въпроси:
1. Качената снимка на обява минава ли през AI (описание, етикети, проверка на качеството, alt текст, избор на корица) — и харчи ли
   AI кредит? Колко на снимка?
2. Ако харчи — може ли да се изключи за QA акаунта, или има начин да се качи снимка без AI?
Докато няма отговор, тестовете не качват снимки (228 проверява Rooms и Descriptions; Photos — само гледане).
