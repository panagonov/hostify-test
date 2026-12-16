---
title: 1.0.84: Other features › Settings › Recycle bin липсва в inventory; Restore и Empty bin са GET заявки
date: 2026-12-15
status: new            # new | covered by <spec> (<date>) | fixed <date> | not a defect — <reason>
severity: medium       # blocker | high | medium | low
---

## Where

Other features › Settings › Recycle bin — `/app/ourFeatures/ourSettings/recycleBin` (page id `recycleBin`, роли admin, manager;
модул `hydraRecycleBin`), до Audit log (`histories`); акаунт QA Automation, версия 1.0.84.

## What I did

Само гледане като администратор (headless, всички записи и действията на кошчето отказани в мрежата, нищо не е натиснато).
Адресът е прочетен от менюто (`data-test="recycleBin"`) и от клиентския код.

## What I saw

1. **Страницата я няма в `inventory/navigation.json`** (генериран 2026-12-04, преди 1.0.84) — 005 / 010 не я отварят и не я оглеждат.
   Моля, `npm run inventory -- --project <hostify-desktop>` и commit на новия `inventory/navigation.json`.
2. Страницата се отваря: таблица NAME / TYPE / USER / DATE CREATED, 0 реда в QA акаунта, бутон „Empty bin“ (червен, активен и при
   празно кошче). Няма `data-test` на „Empty bin“ (виждам само `grid-search`) — празнина за engine-а (`docs/selectors.md`).
3. В клиента **Restore** (`GET /recycleBin/restoreFromRecycleBin`) и **Empty bin** (`GET /recycleBin/emptyRecycleBin`) са **GET**
   заявки. Действие, което променя данни, през GET може да се изпрати от prefetch, кеш или линк. Тестовете вече ги отказват
   независимо от метода (`tests/helpers/channel-guard.ts` → `isRecycleBinAction`).

4. **Мениджърът:** Recycle bin е в менюто му (клиентът дава страницата на admin и manager), страницата се отваря, но списъкът ѝ
   получава **403** (`GET /recycleBin/search`) — два пъти, 15.12, 1.0.84. Менюто и сървърът не са съгласни. 705 е червен заради
   това, докато не се съгласят (или менюто не я показва, или сървърът я дава).

## What I expected

- Recycle bin в inventory, за да влезе в 005 / 010 (само гледане: никога Restore, Delete permanently или Empty — решение на QA, 15.12).
- `data-test` на „Empty bin“, на Restore и на Delete permanently, за да проверяваме състоянието им, без да ги натискаме.
- Въпрос: Restore и Empty bin да бъдат POST (или DELETE), а не GET?
- Въпрос: тестовете трият своите записи „QA …“ всеки ден, а кошчето на QA акаунта е празно. Влизат ли изтриванията на
  акаунта в кошчето (описанието на модула казва „every removed record“), или изтриването на демо данните от 002 го изпразва?

## How often

always
