# 504-settings-companies — Settings › Companies — фирма „QA …“ от вид Client през формата: 6 отказа на празна, грешен имейл, запис, четене през API, изглед Clients, редакция (данъчен номер, град), изтриване; превключвателите и е-фактурата остават изключени; правата

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/504-settings-companies.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a Client company goes through its form; its switches stay off

_Известен от пуска 2026-12-16 17:20 (същата версия) — не е отстранен._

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
| 23:08:51.744 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.748 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.756 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 23:08:51.758 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:08:51.763 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.765 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.768 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.774 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.777 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:51.782 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:52.096 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:08:52.098 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 23:08:52.103 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 23:08:52.196 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"vB1Qsap7","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:08:51.733Z","durationMs":6997},{"kind":"signIn","occurredAt":"2026-12-16T21:08:51.733Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 23:09:29.200 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"xIAwxdd8","events":[{"kind":"gridSearch","occurredAt":"2026-12-16T21:09:28.754Z","route":"/app/settings/companies","index":"company","query":{"text":"QA Company 1216-2308","page":1,"size":10}},{"kind":"sessionEnd","occurredAt":"2026-12-16T21:09:29.194Z","durationMs":33982}]}` | — |
| 23:09:37.804 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"IpjXZHLa","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:09:33.776Z","durationMs":4678},{"kind":"signIn","occurredAt":"2026-12-16T21:09:33.777Z","route":"/app/settings/companies"…` | — |
| 23:09:45.231 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"jI5aYSxi","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T21:09:41.206Z","durationMs":3486},{"kind":"signIn","occurredAt":"2026-12-16T21:09:41.206Z","route":"/app/settings/companies/…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 23:08:52 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/companies
3. Спек `tests/e2e/504-settings-companies.spec.ts`, проверка „a Client company goes through its form; its switches stay off“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Company 1216-2308" is created through the form and read back through the API
6. "QA Company 1216-2308" is edited through the row's Edit and read back

**Скрийншоти**

![504-settings-companies-1-shot-company-grid.png](./504-settings-companies-1-shot-company-grid.png)
![504-settings-companies-1-shot-form-company.png](./504-settings-companies-1-shot-form-company.png)
![504-settings-companies-1-shot-company-info.png](./504-settings-companies-1-shot-company-info.png)
![504-settings-companies-1-shot-company-auditLog.png](./504-settings-companies-1-shot-company-auditLog.png)
![504-settings-companies-1-shot-company-edit.png](./504-settings-companies-1-shot-company-edit.png)
![504-settings-companies-1-screenshot.png](./504-settings-companies-1-screenshot.png)


---

Какво проверява спекът: 504 — Settings › Companies (group 7, the QA person 2026-12-01): one company of the type CLIENT only, through its form,
