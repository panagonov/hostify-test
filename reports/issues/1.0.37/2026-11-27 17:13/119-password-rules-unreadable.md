# 119-password-rules-unreadable — смяната на паролата се отказва, докато правилата не се четат — booking agent; паролата никога не се сменя

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/119-password-rules-unreadable.spec.ts`
- Казуси: 1 от 4 проверки

## Казус 1: the rules readable: a 9-character password is refused by its rule, Cancel closes, the password is unchanged

_Нов в този пуск._

**Какво се обърка**

```
Error: the message names the rule: at least 10 characters

expect(locator).toContainText(expected) failed

Locator: locator('[role=dialog]:visible').filter({ has: locator('[data-test="change-password-new"]') }).last().locator('.ant-form-item-explain')
Expected pattern: /10/
Timeout: 10000ms
Error: element(s) not found

Call log:
  - the message names the rule: at least 10 characters with timeout 10000ms
  - waiting for locator('[role=dialog]:visible').filter({ has: locator('[data-test="change-password-new"]') }).last().locator('.ant-form-item-explain')
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `119_the_rules_readable_a_9-character_password_is_refused_by_its_rule_Cancel_closes_t__trace.zip` · 12 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:27:08.398 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.402 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.408 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:27:08.424 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:27:08.431 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.433 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.442 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.476 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.477 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.505 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.690 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:27:08.783 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"WNhD4l5m","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T17:27:08.392Z","durationMs":5913},{"kind":"signIn","occurredAt":"2026-11-27T17:27:08.393Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 19:27:08 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/dashboards/
3. Спек `tests/e2e/119-password-rules-unreadable.spec.ts`, проверка „the rules readable: a 9-character password is refused by its rule, Cancel closes, the password is unchanged“.

**Скрийншоти**

![119-password-rules-unreadable-1-screenshot.png](./119-password-rules-unreadable-1-screenshot.png)


**Предупреждения в конзолата**

- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [InboxMenuCount] TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 119 — a password change is refused while the account's password rules cannot be read (1.0.11) — the booking agent of
