# 504-settings-companies — Settings › Companies — фирма „QA …“ от вид Client през формата: 6 отказа на празна, грешен имейл, запис, четене през API, изглед Clients, редакция (данъчен номер, град), изтриване; превключвателите и е-фактурата остават изключени; правата

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/504-settings-companies.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a Client company goes through its form; its switches stay off

_Нов в този пуск._

**Какво се обърка**

```
Error: the first option of address,country

expect(locator).toBeVisible() failed

Locator: locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /Bulgaria/ }).first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - the first option of address,country with timeout 20000ms
  - waiting for locator('.ant-select-dropdown:visible').last().locator('.ant-select-item-option').filter({ hasText: /Bulgaria/ }).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `504_a_Client_company_goes_through_its_form_its_switches_stay_off__trace.zip` · 17 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:51:59.785 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.788 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.793 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:51:59.796 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:51:59.802 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.806 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.812 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.816 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.821 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:51:59.824 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:52:00.131 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:52:00.133 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:52:00.138 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:52:00.253 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vaemx7ab","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:51:59.778Z","durationMs":7149},{"kind":"signIn","occurredAt":"2026-12-16T17:51:59.779Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 19:52:36.834 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"_uJf9c00","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T17:52:36.325Z","route":"/app/settings/companies","index":"company","query":{"text":"QA Company 1216-1951","page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-16T17:52:36.817Z","durationMs":33489}]}` | — |
| 19:52:45.381 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"gg38m6_d","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:52:41.384Z","durationMs":4643},{"kind":"signIn","occurredAt":"2026-12-16T17:52:41.384Z","route":"/app/settings/companies"…` | — |
| 19:52:52.716 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"tNury4n0","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:52:48.666Z","durationMs":3384},{"kind":"signIn","occurredAt":"2026-12-16T17:52:48.666Z","route":"/app/settings/companies/…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:52:00 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/companies
3. Спек `tests/e2e/504-settings-companies.spec.ts`, проверка „a Client company goes through its form; its switches stay off“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Company 1216-1951" is created through the form and read back through the API
6. "QA Company 1216-1951" is edited through the row's Edit and read back

**Скрийншоти**

![504-settings-companies-1-shot-company-grid.png](./504-settings-companies-1-shot-company-grid.png)
![504-settings-companies-1-shot-form-company.png](./504-settings-companies-1-shot-form-company.png)
![504-settings-companies-1-shot-company-info.png](./504-settings-companies-1-shot-company-info.png)
![504-settings-companies-1-shot-company-auditLog.png](./504-settings-companies-1-shot-company-auditLog.png)
![504-settings-companies-1-shot-company-edit.png](./504-settings-companies-1-shot-company-edit.png)
![504-settings-companies-1-screenshot.png](./504-settings-companies-1-screenshot.png)


---

Какво проверява спекът: 504 — Settings › Companies (group 7, the QA person 2026-12-01): one company of the type CLIENT only, through its form,
