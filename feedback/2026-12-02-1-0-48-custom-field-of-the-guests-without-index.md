---
title: 1.0.48: Settings › Custom fields — поле, създадено от изгледа „Guests“, се записва без index и не се вижда в Guests. Как се връзва поле с гостите?
date: 2026-12-02
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: medium       # blocker | high | medium | low
---

## Where

Other features › Settings › **Custom fields** (`/app/settings/customFields`), изгледът „Guests“; акаунт „QA Automation“, 1.0.48.
Спек 503 (група 7, проба 2026-12-02).

## What I did

1. Отворих Settings › Custom fields и изгледа „Guests“ (гридът там чете `GET /gridCustomField/search?…&index=guest`).
2. От него — „Create a new custom field“: Name (en) „QA Guest note …“, Hostify type Text, Type String, Show as list column — да,
   Required — не. Save.
3. Прочетох полето през API (`GET /gridCustomField/search?searchTerm=QA Guest note`).

## What I saw

- Полето е записано, но **без `index`** — затова не е в изгледа „Guests“ (гридът му търси `index=guest`) и колоната „Index“ в
  изгледа Default е празна.
- Във формата няма поле, с което да се избере за кого е (гости, обяви, резервации); в Data shape бутонът „Add field“ е изключен.

## What I expected

Въпрос към програмиста: как поле се връзва с гостите в 1.0.48?
1. Създаването от изгледа „Guests“ трябва ли само да сложи `index: guest` (тогава това е бъг: не го слага)?
2. Или полето се добавя другаде (Data shape › модела Guest), а изгледите на Custom fields само го показват?

Кандидат, среден (решение на QA, 2026-12-02). Тестът 503 чака отговора; дотогава е червен на тази стъпка.

## How often

Всеки път (две проби на 2026-12-02, 12:40 и 12:45).
