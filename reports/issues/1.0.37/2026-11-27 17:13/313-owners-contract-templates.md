# 313-owners-contract-templates — Owners › Contract templates — шаблон на договор през формата (20 % комисиона): отказ на празна, запис, четене през API, редакция на 25 %, изтриване

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/313-owners-contract-templates.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: a contract template goes through its form: refused empty, created, read back, edited, removed

_Нов в този пуск._

**Какво се обърка**

```
Error: page.goto: net::ERR_TIMED_OUT at https://hostify.bioseek.eu/app/
Call log:
  - navigating to "https://hostify.bioseek.eu/app/", waiting until "domcontentloaded"

```
- неуспешна заявка: net::ERR_TIMED_OUT — `/app/`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `313_a_contract_template_goes_through_its_form_refused_empty_created_read_back_edited__trace.zip` · 1 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 20:00:43.912 | GET | `/app/` | прекъсната (net::ERR_TIMED_OUT) | -1 | — | — |

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Спек `tests/e2e/313-owners-contract-templates.spec.ts`, проверка „a contract template goes through its form: refused empty, created, read back, edited, removed“.
3. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![313-owners-contract-templates-1-screenshot.png](./313-owners-contract-templates-1-screenshot.png)


---

Какво проверява спекът: 313 — Owners › Contract templates: one template through its form, from create to remove (no owner needed).
