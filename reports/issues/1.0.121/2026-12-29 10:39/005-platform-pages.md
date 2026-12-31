# 005-platform-pages — проверка на навбар менютата на платформената конзола (всяка страница се отваря и се оглежда)

- Пуск: 2026-12-29_10-39-08 · Приложение: https://next.hostify.com · Версия: 1.0.121
- Спек: `tests/e2e/005-platform-pages.spec.ts`
- Казуси: 1 от 34 проверки

## Казус 1: amenities opens (/app/platformSettings/amenities)

_Нов в този пуск._

**Какво се обърка**

```
Error: amenities: no button of the first row outside the actions column

expect(locator).toHaveCount(expected) failed

Locator:  locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').first().locator('td:not(.actions):not(.ant-table-selection-column):not(.ant-table-row-expand-icon-cell) button:not([role="switch"]):not(.ant-table-row-expand-icon):not([aria-expanded]):not([data-test="count-field"])').filter({ hasNot: locator('.anticon-folder-open') }).or(locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').first().locator('td:not(.actions) button:has(.anticon-folder-open)').filter({ hasNotText: /^\s*\d+\s+documents?\s*$/i }))
Expected: 0
Received: 1
Timeout:  15000ms

Call log:
  - amenities: no button of the first row outside the actions column with timeout 15000ms
  - waiting for locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').first().locator('td:not(.actions):not(.ant-table-selection-column):not(.ant-table-row-expand-icon-cell) button:not([role="switch"]):not(.ant-table-row-expand-icon):not([aria-expanded]):not([data-test="count-field"])').filter({ hasNot: locator('.anticon-folder-open') }).or(locator('.ant-table').filter({ hasNot: locator('.hydra-dashboard-widget') }).first().locator('tbody tr.ant-table-row').first().locator('td:not(.actions) button:has(.anticon-folder-open)').filter({ hasNotText: /^\s*\d+\s+documents?\s*$/i }))
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `005_platformSettings_amenities_opens_app_platformSettings_amenities___trace.zip` · 16 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 10:46:35.676 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:35.676 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:35.679 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:35.679 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.462 | POST | `/api/security/admin/outsideTools` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:46:36.462 | POST | `/api/security/admin/outsideTools` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 10:46:36.463 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.463 | GET | `/api/alert/latest?size=20&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.464 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798533995794,"pageloadId":"457e5303-297c-44a1-afba-e2fd9a450e14","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 10:46:36.464 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.464 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | `{"startTime":1798533995794,"pageloadId":"457e5303-297c-44a1-afba-e2fd9a450e14","n":2,"eventType":1,"nt":"routing-apis","location":"https://next.hostify.com/app/platformDashboard/","referrer":"https://next.hostify.com/app/","versions":{"fl":"2024.11.0","js":"2026.10.1","timings":1},"bi":{"be":"Blink","bev":"147","bv":"147","ov":"10"},"ntapi":1,"siteToken":"‹скрито›","st":2}` | — |
| 10:46:36.464 | POST | `/cdn-cgi/rum` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.465 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.465 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 10:46:36.709 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-dMqzgm4","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T08:46:35.693Z","durationMs":11554},{"kind":"signIn","occurredAt":"2026-12-29T08:46:35.694Z","route":"/app/"},{"kind":"pageO…` | — |
| 10:46:36.709 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"-dMqzgm4","context":{"platform":"desktop","appVersion":"1.0.121","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-29T08:46:35.693Z","durationMs":11554},{"kind":"signIn","occurredAt":"2026-12-29T08:46:35.694Z","route":"/app/"},{"kind":"pageO…` | — |

Освен тях: 28 файла на приложението (js / css / изображения), прекъснати в 10:46:36 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като суперадминистратор (alarm@mail.bg).
2. Меню: APP SETTINGS › Amenities — https://next.hostify.com/app/platformSettings/amenities
3. Спек `tests/e2e/005-platform-pages.spec.ts`, проверка „amenities opens (/app/platformSettings/amenities)“ — стъпките:
4. every column has a header and the actions column is the last one

**Скрийншоти**

![005-platform-pages-1-_shot-amenities.png](./005-platform-pages-1-_shot-amenities.png)
![005-platform-pages-1-_screenshot.png](./005-platform-pages-1-_screenshot.png)


---

Какво проверява спекът: 005 — every page of the PLATFORM console opens for the super administrator.
