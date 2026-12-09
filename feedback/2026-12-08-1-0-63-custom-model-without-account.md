---
title: 1.0.63 — a custom model made in Settings › Data shape has no account (no tid) — is it shared by every account?
date: 2026-12-08
status: new — STOP for 703 (the QA person's condition, 2026-12-08: the model must be the account's); a question to the developer
severity: high
---

## Where

Settings › Data shape (`/app/settings/dataShape`), „Things you track“ › „+“ (New model) → „Create custom model“ (Name en / es /
fr / pt) → Save. Then Custom data › Records (`/app/customData/customRecords`).

## What was done and seen (2026-12-08 12:39 local, v1.0.63, the account's administrator)

- One model „QA Model probe 1208“ was created through the form (to see the Records page for 703).
- `GET /customModel/search`: the record is `{name_en, date_created, date_updated, provenance: [QA Admin, manual], id:
  "8fQ8VaIB05zkctHJ-luv"}` — **no `tid`**. A record of the account carries `tid` = the account (our brand: `tid:
  ["f2b3ad65-…"]`).
- Data shape listed it under „Your models“ (0 fields · 0 links); the Custom data menu showed only „Records“ (not the model).
- It was removed at once: `DELETE /customModel?id=8fQ8VaIB05zkctHJ-luv` → ok, read back: gone (about 30 seconds after the save).

## Questions

1. Is a custom model stored per account? Without `tid`, could other accounts have seen „QA Model probe 1208“ in their Data shape
   during those 30 seconds?
2. Why did the new model not appear in the Custom data menu — does it need a field first?

703 (Custom data › Records) waits for the answer — nothing more is created there.
