---
title: 1.0.63 — Unified inbox without a mailbox: a reply to the guest goes by SMS by default, with no warning
date: 2026-12-09
status: new — a question to the developer (801 only looks; nothing is typed or sent)
severity: medium
---

## Where

Inbox › Unified inbox › a conversation of a reservation (a Direct reservation of our guest `qa.g11.guest.…@hostify-qa.test`,
phone `+359000000002`) › the composer, Reply tab › „Send via“.

URL: `/app/inbox/unifiedInbox?thread=<id>`

## What I did (read only, 2026-12-09, v1.0.63, the account's administrator)

1. Opened a new, open conversation of our reservation (made through the API).
2. Opened „Send via“ and read its options. Nothing was typed, picked or sent.

## What I saw

- The QA account has no mailbox (`POST /inboxThread/mailboxStatus` → `[]`).
- „Send via“ offers three ways: **Channel** and **Email** are disabled, each with „Connect a mailbox (Gmail or Microsoft 365) in
  App Center“; **SMS** is enabled and already chosen (its check mark). The send button reads **„Send · SMS“**.
- Nothing on the composer warns that the reply will go to the guest's phone as an SMS. A person who types an answer and presses
  Send sends an SMS.
- (On a closed conversation the hint under the box says „Sent through the booking channel (e-mail when the channel has no
  messaging)“ — it does not match what Send via offers when there is no mailbox.)

## Questions

1. **Does an SMS cost the account money?** (Who pays — the account, the platform; is it counted anywhere the account sees it?)
2. **Why is SMS the default, with no warning?** Without a mailbox the default could be „nothing chosen“ (Send disabled until a way
   is picked), or the composer could say clearly „This reply will be sent as an SMS to +359…“.
3. Is the hint „Sent through the booking channel (e-mail when the channel has no messaging)“ right when Channel and Email are
   disabled?

## What 801 does until the answer

It only looks: the conversation opens, Channel and Email are disabled with the reason, the chosen way and the button's label are
recorded (not judged), Send stays disabled while the box is empty, the E-mail log has no line to our guest. SMS is never used and
a mailbox is never connected by the suite (the QA person, 2026-12-09).

## How often

always (without a mailbox)
