---
title: 1.0.86: Create изчезна от четири страници и Country на компанията вече не е задължително — нарочно ли е? (не е в бележките)
date: 2026-12-16
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Акаунт QA Automation, версия 1.0.86 (издадена 15.12 21:21). Регресията в нощта на 15.12, по един пуск; на 16.12 сутринта 309 —
потвърдено с проба.

## What I did

Само гледане (Create се отваря и формата се затваря с Cancel; нищо не се записва). Формата на компания — през 504 (клиентска компания).

## What I saw

1. **Бутонът Create вече го няма** (на 1.0.85 и по-рано го имаше, формата се отваряше):
   - Inbox › AI runs (`/inbox/inboxAiRuns`) — QA-714;
   - Inbox › Conversation quality (`/inbox/conversationScores`) — QA-715;
   - Reporting › Market comparison (формата на `listingBenchmarks`) — QA-719;
   - журналите на 704 (Audit log, Calendar Log, Engine Health, Change announcements) — QA-722.
2. **Settings › Companies, Create company:** полето Country вече не е отбелязано като задължително (на 1.0.85 беше) — QA-720.

Нито едно от двете не е в бележките на 1.0.86 (Exchange rates, глобалното търсене, ключовете).

## What I expected

Въпроси:
1. Нарочно ли е премахнат Create от тези страници (те са дневници / изчислени данни)? Ако да — тестовете ще четат, че го няма, и
   QA-714, 715, 719, 722 се отказват.
2. Нарочно ли Country на компанията вече не е задължително? Ако да — QA-720 се отказва и 504 проверява новото правило.

## How often

always (на 1.0.86)
