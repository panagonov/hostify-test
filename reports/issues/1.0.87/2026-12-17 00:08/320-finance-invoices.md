# 320-finance-invoices — Finance › Invoices — фактура на наш гост през формата като чернова: празен ред и липсващ клиент се отказват, ред 2 × 50, запис, четене през API, редакция, изтриване; никога Issue, изпращане или плащане

- Пуск: 2026-12-17_00-08-18 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/320-finance-invoices.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

**Какво се обърка**

```
Error: the issuer „QA Issuer“ — чака фирма-издател (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md)

expect(locator).toBeVisible() failed

Locator: locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /^\s*QA Issuer\s*$/ }).first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - the issuer „QA Issuer“ — чака фирма-издател (feedback/2026-12-05-1-0-52-a-permanent-issuer-company-qa-issuer.md) with timeout 20000ms
  - waiting for locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /^\s*QA Issuer\s*$/ }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `320_a_draft_invoice_of_our_guest_refusals_a_line_of_2_50_saved_read_back_edited_remo__trace.zip` · 15 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 00:10:15.322 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.328 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.331 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 00:10:15.338 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:10:15.341 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.344 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.348 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.351 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.355 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.359 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.658 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:10:15.661 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 00:10:15.664 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 00:10:15.771 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"S9k_FrMc","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:10:15.308Z","durationMs":7013},{"kind":"signIn","occurredAt":"2026-12-16T22:10:15.308Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 00:10:20.004 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"P_zNvpg-","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T22:10:19.002Z","durationMs":3636},{"kind":"signIn","occurredAt":"2026-12-16T22:10:19.002Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 00:10:15 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/finance/invoices?_action=create
3. Спек `tests/e2e/320-finance-invoices.spec.ts`, проверка „a draft invoice of our guest: refusals, a line of 2 × 50, saved, read back, edited, removed“ — стъпките:
4. Create invoice: Draft by default; the „Add line“ drawer refuses an empty item, computes 2 × 50 = 100
5. without a client the save is refused; with our guest it is saved as a Draft

**Скрийншоти**

![320-finance-invoices-1-shot-invoices.png](./320-finance-invoices-1-shot-invoices.png)
![320-finance-invoices-1-shot-create-invoice.png](./320-finance-invoices-1-shot-create-invoice.png)
![320-finance-invoices-1-screenshot.png](./320-finance-invoices-1-screenshot.png)


---

Какво проверява спекът: 320 — Finance › Invoices: an invoice of our guest through its form, kept a DRAFT from create to remove.
