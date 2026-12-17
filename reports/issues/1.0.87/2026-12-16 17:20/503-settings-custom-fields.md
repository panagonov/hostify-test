# 503-settings-custom-fields — Settings › Custom fields — поле „QA Guest note …“ за гостите (никога задължително): отказ на празна, запис, API, в Data shape и в изгледа Guests, стойност на наш гост (форма, API, колона), редакция, изтриване — полето изчезва от формата на госта

- Пуск: 2026-12-16_17-20-13 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/503-settings-custom-fields.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: a guests’ field: Data shape, a value on our guest, its column; removed from the guest form; never required

_Нов в този пуск._

**Какво се обърка**

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('.ant-drawer-section, .ant-drawer-content, .ant-modal-content, .form-page').filter({ has: getByText('Create custom field', { exact: true }) }).last().locator('[data-test="showAsListColumn"]')
    - locator resolved to <button type="button" role="switch" aria-checked="false" id="showAsListColumn" data-test="showAsListColumn" class="ant-switch css-ry7cab css-var-_r_5_">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `503_a_guests_field_Data_shape_a_value_on_our_guest_its_column_removed_from_the_guest__trace.zip` · 14 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 19:50:30.081 | GET | `/api/demoData/status` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.085 | GET | `/api/alert/latest?size=1&page=1` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.091 | POST | `/api/inboxThread/inbox` | прекъсната (net::ERR_ABORTED) | -1 | `{"state":"open","sort":"newest","page":1,"size":1}` | — |
| 19:50:30.094 | POST | `/api/review/channels` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:50:30.097 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.105 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.110 | GET | `/api/tenant?id=f2b3ad65-0d9a-4992-929c-3abe4823df98` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.113 | GET | `/api/supportConversation/mine` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.122 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.127 | GET | `/api/partnerEnabled/search?tenant=f2b3ad65-0d9a-4992-929c-3abe4823df98&active=true&size=100` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.427 | POST | `/api/assistant/credit` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:50:30.429 | POST | `/api/assistant/attachments` | прекъсната (net::ERR_ABORTED) | -1 | `{}` | — |
| 19:50:30.432 | GET | `/api/notification` | прекъсната (net::ERR_ABORTED) | -1 | — | — |
| 19:50:30.563 | POST | `/api/userEvent/collect` | прекъсната (net::ERR_ABORTED) | -1 | `{"sid":"u_nGN0BK","context":{"platform":"desktop","appVersion":"1.0.87","device":{"os":"Windows","osVersion":"10","browser":"Chrome","browserVersion":"147","screen":"1600x1000","locale":"en-GB","timezone":"Europe/Sofia"}},"events":[{"kind":"appStart","occurredAt":"2026-12-16T17:50:30.071Z","durationMs":6869},{"kind":"signIn","occurredAt":"2026-12-16T17:50:30.071Z","route":"/app/"},{"kind":"pageOpe…` | — |

Освен тях: 16 файла на приложението (js / css / изображения), прекъснати в 19:50:30 — презареждане на страницата.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/settings/customFields
3. Спек `tests/e2e/503-settings-custom-fields.spec.ts`, проверка „a guests’ field: Data shape, a value on our guest, its column; removed from the guest form; never required“ — стъпките:
4. the page opens through the menu; an empty form is refused
5. "QA Guest note 1216-1950" is created through the form and read back through the API

**Скрийншоти**

![503-settings-custom-fields-1-shot-gridCustomField-grid.png](./503-settings-custom-fields-1-shot-gridCustomField-grid.png)
![503-settings-custom-fields-1-shot-form-gridCustomField.png](./503-settings-custom-fields-1-shot-form-gridCustomField.png)
![503-settings-custom-fields-1-screenshot.png](./503-settings-custom-fields-1-screenshot.png)


---

Какво проверява спекът: 503 — Settings › Custom fields + Data shape (group 7, approved 2026-12-01): one text field of the GUESTS, NEVER Required
