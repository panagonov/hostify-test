---
title: 1.0.87: старият адрес /app/reservations дава „Error 404“ — нарочно ли е?
date: 2026-12-17
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

https://next.hostify.com/app/reservations — акаунт QA Automation, версия 1.0.87.

## What I did

Проба на 506 (17.12): тестът отваряше списъка с резервации на стария адрес `/reservations` (писан по-рано, по времето,
когато адресът е работил); менюто води към `/reservationsMenu/reservations`.

## What I saw

`/app/reservations` показва „Error 404 — Page not found“. Проверено само с четене, че приложението само НЕ води там:
клиентът на 1.0.87 (`main.15075190.js`) има само `/reservationsMenu/reservations` (единственото „/reservations/42“ е пример в
текст на документацията); известията (7), алармите (12), шаблоните за имейли (16), правилата за автоматични съобщения (9) и
настройките за известия на задачите (12) на акаунта — нито една връзка към `/reservations`.

## What I expected

Въпрос: старият адрес нарочно ли е махнат, или трябва да пренасочва към `/reservationsMenu/reservations` (запазени отметки,
стари имейли и известия от по-ранни версии)? 506 вече ползва адреса от менюто.
