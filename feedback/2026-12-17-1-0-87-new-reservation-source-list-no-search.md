---
title: 1.0.87: нова резервация › Source — списъкът не се търси с писане и показва 8 източника; нарочно ли е?
date: 2026-12-17
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Reservations › Reservations › „Create“ (диалогът за нова резервация), полето „Source“. Акаунт QA Automation, версия 1.0.87.

## What I did

Проба на 506 (17.12): наш източник „QA Source <run> edit“ (Direct, активен), после нова резервация → Source → написано името.

## What I saw

Писането не филтрира списъка; той показва 8 източника (Direct, Website (Booking API), Airbnb, Booking.com, Expedia, Vrbo,
Agoda, Plum Guide), а нашият се появява чак след превъртане надолу. Дали на 1.0.86 и по-рано се е филтрирало — не може да се
каже от записите: 506 досега винаги е падала по-рано (QA-639, името над 25 знака), никой пуск не е стигал до тази стъпка.

## What I expected

Въпрос: списъкът Source на нова резервация трябва ли да се търси с писане (както Existing guest)? С много източници човек
трябва да превърта. 506 сега превърта списъка до нашия източник.
