---
title: 1.0.86: Listings › обява › FAQ — кога един въпрос от Listing FAQs се показва в таба на обявата?
date: 2026-12-16
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Listings › Listing FAQs (форма: Question, Category, Status Draft / Published, Source, Source thread, Reviewed at, Valid days) и
Listings › обява › таб FAQ („The published answers that apply to this listing: written for every listing, for this one or for one of
its tags. The inbox AI answers guests from them.“ — колони Question, Category, Answer). Акаунт QA Automation, версия 1.0.86.

## What I did

Проба на 214 (16.12): въпрос „QA FAQ: Is parking free?“, Category General, Status Draft → редакция на Published (API: Published);
после нова наша обява (API) → нейният таб FAQ.

## What I saw

Табът казва „No published answer applies to this listing yet“; въпросът го няма. Формата на въпроса няма поле Answer, нито поле
„за коя обява / етикет“. Записът носи `tid` = потребителя QA Admin (614d3d67…), а не акаунта (f2b3ad65…).

## What I expected

Въпроси:
1. Какво още е нужно, за да се покаже въпрос в таба FAQ на обява — отговор (къде се пише?), обвързване с обява / етикет?
2. Въпрос без обява / етикет „за всички обяви“ ли е?
3. `tid` на въпроса = потребителят, не акаунтът — нарочно ли е?
Докато няма отговор, 214 проверява само формата (Draft → Published); връзката с обявата чака.
