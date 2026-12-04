---
title: 1.0.48: Reviews › Internal › Reviews — вътрешен отзив идва с canReply false и никога не е „Not answered“. Нарочно ли е?
date: 2026-12-02
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Reviews › Internal › **Reviews** (`/app/reviewsMenu/internalReviewsMenu/internalReviews`), акаунт „QA Automation“, 1.0.48.
Спек 520 (група 7, проби 2026-12-02).

## What I did

1. „New internal review“: Channel Internal, нашата (бъдеща) резервация, оценки 4★ (втори отзив — 3★, Cleanliness 2), заглавие „QA …“. Save.
2. Прочетох записа през API и отворих изгледа „Not answered“.

## What I saw

- Записът идва с `canReply: false`, `canEditReply: false`, `replyStatus: "none"`.
- Отзивът не влиза в изгледа „Not answered“.
- Формата има полета „Host reply“, „Reply“ (Not answered, Draft, Sent, Published, Failed), „Replied at“, „Replied by“.

## What I expected

Въпрос към програмиста: вътрешният отзив по замисъл ли няма отговор на домакина (`canReply: false`)? Ако да — защо формата
показва полетата за отговор? Ако не — кое трябва да е `canReply` и кога вътрешен отзив е „Not answered“?

Не е находка (решение на QA, 2026-12-02). Отговорът на отзив остава непокрит от тестовете: нужен е отзив от канал, а
каналите са забранени.

## How often

Всеки път (проби на 2026-12-02).
