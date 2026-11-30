# 007-platform-support-pages — поддръжката в платформената конзола — Support people, Queue и Proposals се отварят и се оглеждат

- Пуск: 2026-11-27_17-13-58 · Приложение: https://hostify.bioseek.eu · Версия: 1.0.37
- Спек: `tests/e2e/007-platform-support-pages.spec.ts`
- Казуси: 2 от 3 проверки

## Казус 1: Queue opens (/app/platformAdmin/supportQueue)

_Нов в този пуск._

**Какво се обърка**

```
Error: Queue shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them

expect(locator).toBeHidden() failed

Locator:  locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - Queue shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them with timeout 15000ms
  - waiting for locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `007_Support_Queue_opens_app_platformAdmin_supportQueue___trace.zip` · 5 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:20:40.811 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:20:41.481 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:20:41.565 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"3nYF0Jm_","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:20:40.806Z","durationMs":6890},{"kind":"signIn","occurredAt":"2026-11-27T15:20:40.808Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:20:48.164 | GET | `/api/dashboardDecorator/search?userId=VF5PtngBiiNhWaDHoO28&parent=dash-platform-kpis&size=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:20:48.276 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"09YPdifj","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:20:45.477Z","durationMs":4652},{"kind":"signIn","occurredAt":"2026-11-27T15:20:45.478Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 17:20:41 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като суперадминистратор (alarm@mail.bg).
2. Страница: https://hostify.bioseek.eu/app/platformAdmin/supportQueue
3. Спек `tests/e2e/007-platform-support-pages.spec.ts`, проверка „Queue opens (/app/platformAdmin/supportQueue)“.

**Скрийншоти**

![007-platform-support-pages-1-_screenshot.png](./007-platform-support-pages-1-_screenshot.png)


**Предупреждения в конзолата**

- [AlertsMenuCount] TypeError: Failed to fetch

## Казус 2: Proposals opens (/app/platformAdmin/supportProposals)

_Нов в този пуск._

**Какво се обърка**

```
Error: Proposals shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them

expect(locator).toBeHidden() failed

Locator:  locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
Expected: hidden
Received: visible
Timeout:  15000ms

Call log:
  - Proposals shows its content, not "Page not found" — QUESTION for the developers: is the page meant only for the people of Support people? The super administrator is not one of them with timeout 15000ms
  - waiting for locator('.ant-result-404').or(getByText(/^Page not found$/)).first()
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `007_Support_Proposals_opens_app_platformAdmin_supportProposals___trace.zip` · 5 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 17:21:22.356 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:21:23.134 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:21:23.267 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"HUIlH2ad","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:21:22.351Z","durationMs":6840},{"kind":"signIn","occurredAt":"2026-11-27T15:21:22.351Z","route":"/app/"},{"kind":"pageOpe…` | — |
| 17:21:26.552 | GET | `/api/dashboardDefinition/search?surfaceKey=platform.dashboard&size=20` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 17:21:26.666 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"q-8zdVqd","context":{"platform":"desktop","appVersion":"1.0.37","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-11-27T15:21:25.616Z","durationMs":3254},{"kind":"signIn","occurredAt":"2026-11-27T15:21:25.616Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 15 файла на приложението (js / css / изображения), прекъснати в 17:21:23 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://hostify.bioseek.eu/app/ като суперадминистратор (alarm@mail.bg).
2. Страница: https://hostify.bioseek.eu/app/platformAdmin/supportProposals
3. Спек `tests/e2e/007-platform-support-pages.spec.ts`, проверка „Proposals opens (/app/platformAdmin/supportProposals)“.

**Скрийншоти**

![007-platform-support-pages-2-_screenshot.png](./007-platform-support-pages-2-_screenshot.png)


**Предупреждения в конзолата**

- [AlertsMenuCount] TypeError: Failed to fetch

---

Какво проверява спекът: 007 — the support pages of the platform console open for the super administrator (1.0.7 – 1.0.10).
