# 119-password-rules-unreadable — правилото за парола от 1.0.40 в „Change password“ — 7 знака и всяко липсващо изискване се отказват, 8 с всички се приемат; booking agent; паролата никога не се сменя

- Пуск: 2026-11-30_13-02-08 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.42
- Спек: `tests/e2e/119-password-rules-unreadable.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: the rule of 1.0.40: 7 characters and each missing kind refused by name, 8 with every kind accepted; Cancel, the password is unchanged

_Нов в този пуск._

**Какво се обърка**

```
Error: The page reported 1 error(s) — API answers, failed requests, console errors:
- [api.status] GET 403 @ https://hostify.bioseek.eu/api/history?id=5vEvLKIB05zkctHJ0fNj
```
- сървърът отговори: GET 403 — `/api/history?id=5vEvLKIB05zkctHJ0fNj`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `119_the_rule_of_1.0.40_7_characters_and_each_missing_kind_refused_by_name_8_with_eve__trace.zip` · 13 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 13:20:43.095 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.098 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.103 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 13:20:43.106 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 13:20:43.109 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.115 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.126 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.129 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.133 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.139 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.302 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 13:20:43.399 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"ukoVUCFf","context":{"platform":"desktop","appVersion":"1.0.43","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-30T11:20:43.086Z","durationMs":11182},{"kind":"signIn","occurredAt":"2026-11-30T11:20:43.087Z","route":"/app/"},{"kind":"pageOp…` | — |
| 13:21:01.049 | GET | `/api/history?id=5vEvLKIB05zkctHJ0fNj` | 403 | 87 | — | `{"error":-1,"message":"Access denied"}` |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 13:20:43 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 13:21:01.143 — Failed to load resource: the server responded with a status of 403 (Forbidden)

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като bookingAgent на акаунта (qa.booking.agent@hostify-qa.test).
2. Страница: https://hostify.bioseek.eu/app/dashboards/
3. Спек `tests/e2e/119-password-rules-unreadable.spec.ts`, проверка „the rule of 1.0.40: 7 characters and each missing kind refused by name, 8 with every kind accepted; Cancel, the password is unchanged“.
4. Developer tools › Network: заявките по-горе отговарят така.

**Скрийншоти**

![119-password-rules-unreadable-1-screenshot.png](./119-password-rules-unreadable-1-screenshot.png)


**Предупреждения в конзолата**

- [InboxMenuCount] TypeError: Failed to fetch
- [hydraPartner] navbarExtensionLoader failed TypeError: Failed to fetch
- [ReviewsMenuChannels] TypeError: Failed to fetch
- [AlertsMenuCount] TypeError: Failed to fetch
- [demoData] the demo data status could not be read — no welcome modal TypeError: Failed to fetch
- [hydraPartner] the plugin surfaces were not read TypeError: Failed to fetch

---

Какво проверява спекът: 119 — the password rule of the Change password dialog — the booking agent of 100 (the QA person, 2026-11-16; reworked
