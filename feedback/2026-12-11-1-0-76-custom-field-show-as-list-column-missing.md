---
title: 1.0.76 — Settings › Custom fields: „Show as list column“ (1.0.71) is not on the Create form
date: 2026-12-11
status: fixed 2026-12-16 (build-engine 1.5.485, client/main 1.5.243, build-config 1.0.519 — QA-696): Create from Listings / Reservations / Guests starts with that record kind
severity: medium
---

## Where

Settings › Custom fields › the view „Guests“ (and „Listings“) › Create a new custom field.

URL: `/app/settings/customFields`

## What the release says

1.0.71: „Settings › Custom fields: "Show as list column" decides whether a field of your own is a column of the listings and
reservations lists; off, or never set, means no column, and Customize view no longer offers it. … The field's form opens with
its kind, in four sections.“

## What I saw (2026-12-11, v1.0.76, the account's administrator, look only — the form closed with Cancel, nothing saved)

The Create form has TWO sections, not four:

- **The field**: Name (en/es/fr/pt), Field type, Type, the related index, multiselect, the enum values, the fields, A value per
  language, Description, Help text;
- **Rules**: Required, the validators, Can search (field, search strategy, global search), Can sort, the sort field.

There is **no „Show as list column“** (`data-test="showAsListColumn"`) — neither in the view „Guests“ nor in „Listings“, also
after Field type „Text“ and Type „String“ are chosen. Spec 503 sets it ON for a guests' field (it was on the form before) and now
fails waiting for it.

## Questions

1. Where is „Show as list column“ now — only on the Edit form, only for a kind, only in the views Listings / Reservations?
2. A field of the GUESTS: is it still a column of the guests' list (503 checked that column) — and how is it decided?
3. „In four sections“ — which are the other two?

## How often

always (1.0.76)
