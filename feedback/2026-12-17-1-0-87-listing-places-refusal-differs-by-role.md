---
title: 1.0.87: Listings › Listing places — отказът е различен по роля; при manager празна страница без обяснение
date: 2026-12-17
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Listings › Listing places (`/app/listingsMenu/listingPlaces`, по адрес — не е в менюто). Акаунт QA Automation, версия 1.0.87.

## What I did

Спек 232 (проби 17.12, 16:11 и 16:21): вход като QA Manager и като QA Revenue Manager → Listings през менюто → адресът на
Listing places. Настройките на ролите (прочетени през API): нито Manager, нито Revenue Manager имат права за `listingPlace`, така
че отказът е очакван.

## What I saw

- Revenue Manager — „Error 404 / Page not found“ с бутон Go Back.
- Manager — **празна страница**: заглавието „Listings / Listing places“ горе, отдолу нищо — нито грид, нито съобщение.

## What I expected

Един и същ отказ за двете роли, който казва на човека, че няма права (или поне „Error 404“, както при Revenue Manager).
Празната страница не казва нищо — човек не знае дали страницата се зарежда, дали е празна или дали му липсват права.
Тестът (232) записва какво се показва и не очаква едно от двете.
