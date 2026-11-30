# 320-finance-invoices — Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане

- Пуск: 2026-11-30_13-02-08 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/320-finance-invoices.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed

_Известен от пуска 2026-11-30 10:50 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the line „QA Invoice Line 1130-1328“ is saved (1.0.42 look: items [] — the line is not sent)

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `320_a_draft_invoice_of_our_guest_refusals_a_line_of_2_50_saved_read_back_edited_remo__trace.zip` · 13 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:28:10.206 | GET | `/api/demoData/status` | 200 | 93 | — | — |
| 13:28:10.227 | GET | `/api/alert/latest?size=1&page=1` | 200 | 83 | — | — |
| 13:28:10.242 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:28:10.255 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:28:10.258 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.261 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.271 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.275 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.281 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.286 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.503 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:28:10.574 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"6WjureUP","context":{"platform":"desktop","appVersion":"1.0.43","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:28:10.189Z","durationMs":7495},{"kind":"signIn","occurredAt":"2026-11-30T11:28:10.189Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 13:28:21.001 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"Uxwq-6l7","context":{"platform":"desktop","appVersion":"1.0.43","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:28:14.687Z","durationMs":4493},{"kind":"signIn","occurredAt":"2026-11-30T11:28:14.687Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 13:28:10 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/finance/invoices
3. Спек `tests/e2e/320-finance-invoices.spec.ts`, проверка „a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed“ — стъпките:
4. Create invoice: Draft by default; the „Add line“ drawer refuses an empty item, computes 2 × 50 = 100
5. without a client the save is refused; with our guest it is saved as a Draft
6. read back through the API: a draft of our guest with the line and 100
7. Edit: the overdue date moves; the API shows it
8. Remove: the draft is deleted; the API no longer has it

**Скрийншоти**

![320-finance-invoices-1-shot-invoices.png](./320-finance-invoices-1-shot-invoices.png)
![320-finance-invoices-1-shot-create-invoice.png](./320-finance-invoices-1-shot-create-invoice.png)
![320-finance-invoices-1-screenshot.png](./320-finance-invoices-1-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch
- [AlertsMenuCount] Response

---

Какво проверява спекът: 320 — Finance › Invoices: an invoice of our guest through its form, kept a DRAFT from create to remove.
