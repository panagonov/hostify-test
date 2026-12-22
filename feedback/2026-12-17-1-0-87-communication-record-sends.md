---
title: 1.0.87: „Create communication“ само записва ли, или праща (Mail / Message, Outbound, получател гост)?
date: 2026-12-17
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Listings › обява › таб Communications › „Create a new communication“ (заглавие „Create communication“) — и Communications на
други записи. Акаунт QA Automation, версия 1.0.87.

## What I did

Оглед 17.12 — формата отворена и затворена с Cancel, нищо записано (`refuseWrites`: 0 спрени заявки).

## What I saw

Полета: Base type* (`base_type`: Mail, Remote meeting, Meeting, Phone call, Message, Note, Letter), Direction* (`direction`:
Inbound, Outbound, Internal), Initiators, Recipients (`recipients`: гостите и хората на акаунта), Links (обявата), Vertical
category, Lifecycle phase, Subject, Body, Occurred at*, Recorded at*, Ingestion status* (`ingestion_status`: Raw, Analyzed,
Contextualized, Actioned), „Add capabilities“. Бутони: Cancel, Save — няма „Send“. Подзаглавието на таба: „Every message,
call, note and meeting recorded“.

## What I expected

Въпроси:
1. Save само записва случилото се (дневник), или при Base type Mail / Message и Direction Outbound изпраща нещо до получателя
   (гост, имейл, канал)?
2. Изпраща ли се нещо при Ingestion status Analyzed / Actioned или при „Add capabilities“ (AI ли е — харчи ли кредит)?
Докато няма отговор — табът е само гледане (правилото: нищо, което праща до гост автоматично). Ако е само дневник — QA ще
предложи тест с Note, Internal, без получател, на наша обява.
