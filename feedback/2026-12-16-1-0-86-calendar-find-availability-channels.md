---
title: 1.0.86: Calendar › Find availability — търси ли в каналите (или праща нещо навън)?
date: 2026-12-16
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: medium       # blocker | high | medium | low
---

## Where

Calendar (`/multiCalendar`), бутонът „Find availability“ (`data-test="mc-find-availability"`) в лентата. Акаунт QA Automation,
версия 1.0.86.

## What I did

Нищо не е натиснато — само оглед (16.12). 116 само проверява, че бутонът е в лентата; 251 и 252 (новите тестове на календара)
не го натискат. В същото меню са „Sync“ и „Push calendar update“ — каналите, никога.

## What I saw

Бутонът е до Sync; не е ясно какво прави: търси свободни обяви само в данните на акаунта, или пита каналите (Airbnb, Booking.com …)
за наличност / цени, или изпраща нещо към тях.

## What I expected

Въпроси:
1. „Find availability“ чете ли само данните на акаунта (наши обяви, резервации, блокирания)?
2. Изпраща ли заявка към канал или към външна услуга (и AI ли е — харчи ли кредит)?
Ако е само четене на акаунта — QA ще реши да влезе в 251 („свободна ли е нашата обява за дати X“). Дотогава — не се натиска.
