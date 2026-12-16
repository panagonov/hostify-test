---
title: 1.0.86: Vendor contracts и Cost category settings — на акаунта ли са записите им (или на платформата)?
date: 2026-12-16
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: low          # blocker | high | medium | low
---

## Where

Finance / Settings — Vendor contracts (`vendorContract`) и Cost category settings (`costCategorySetting`); акаунт QA Automation,
версия 1.0.86. Част от 340 (група 12): Vendors — форма; Print templates — само гледане; Fiscal series и Tax jurisdictions — само
гледане (решение на QA, 15.12).

## What I did

Само четене през API (15.12, 1.0.84): по колко записа има от всеки вид и чий е `tid`-ът им.

## What I saw

- `vendorContract`: 0 записа; `costCategorySetting`: 0 записа — няма съществуващ запис, по който да се разбере чий е видът.
- (За сравнение: `vendor` — 5, всички с `tid` на QA акаунта; `taxJurisdiction` — 18 без `tid`, т.е. на платформата.)
- По правилото на QA пробен запис „за да разберем“ не се създава.

## What I expected

Въпроси:
1. Запис на **Vendor contract** на акаунта ли е (носи ли `tid` на акаунта), или е общ за платформата?
2. Запис на **Cost category settings** на акаунта ли е — и засяга ли настройка на целия акаунт (т.е. важи ли правилото за
   настройките: пази се целият запис и се връща през API)?
Докато няма отговор, 340 не създава нищо в тези два вида.

## How often

always
