# 111-user-telemetry — Telemetry на човек — какво е направил (таговете на 110) стига до сървъра, проверено през API

- Пуск: 2026-12-21_17-09-17 · Приложение: https://next.hostify.com · Версия: 1.0.101
- Спек: `tests/e2e/111-user-telemetry.spec.ts`
- Казуси: 1 от 2 проверки

## Казус 1: a reload right after a record is opened does not lose the opening (recordView is recorded)

_Нов в този пуск._

**Какво се обърка**

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('[data-test="login-modal"]').locator('.ant-modal')
Expected: hidden
Received: visible
Timeout:  30000ms

Call log:
  - Expect "toBeHidden" with timeout 30000ms
  - waiting for locator('[data-test="login-modal"]').locator('.ant-modal')
    33 × locator resolved to <div role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="_r_1_" class="ant-modal css-ry7cab">…</div>
       - unexpected value "visible"
```
- конзола: известен бъг QA-751 — бутонът на Google не разрешава next.hostify.com: [GSI_LOGGER]: The given origin is not allowed for the given client ID. — `https://ssl.gstatic.com/_/gsi/_/js/k=gsi.gsi.en.LVnj4d4IrUU.O/am=AAAAAAAIA5h2UQ/d=1/rs=AF0KOtXB8gzJ7jmDneRqMoOQuw06pietOQ/m=credential_button_library`

### Неуспешни заявки (от trace-а, без тайни)

Trace: `111_a_reload_right_after_a_record_is_opened_does_not_lose_the_opening_recordView_is___trace.zip` · 2 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 18:59:06.262 | GET | `/gsi/button?type=standard&theme=outline&size=large&shape=rectangular&text=signin_with&logo_alignment=center&width=360&is_fedcm_supported=true&ux_mode=popup&fedcm_button=true&client_id=1020989322375-cqmgct6q5b0j5nave8i1nuestu0iv0s8.apps.googleusercontent.com&iframe_id=gsi_346226_276842&cas=YupnPki5gcOiXJR7gEnH8AG8no0LbIiNNGdCp35j8R8&hl=en` | 400 | 158 | — | `<!DOCTYPE html><html lang="en"><head><title>Sign In - Google Accounts</title><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="referrer" content="no-referrer"><style nonce="z666o3ZMQ-1G23-XzJQMLQ">@font-face{font-family:'Roboto';font-style:normal;font-weight:400;font-stretch:100%;src:url(//fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3GUBGEe.woff2…` |
| 18:59:11.543 | GET | `/api/tenant?id=5e7d67c2-b34e-4ff0-9ba8-15c5c3bf33c7` | прекъсната (няма отговор) | -1 | — | — |

Освен тях: 2 файла на приложението (js / css / изображения), прекъснати в 18:59:03 — презареждане на страницата.

**Грешки в конзолата в същия trace**

- 18:59:06.464 — Failed to load resource: the server responded with a status of 400 ()
- 18:59:06.629 — [GSI_LOGGER]: The given origin is not allowed for the given client ID.

**Как да се възпроизведе**

1. Влез в https://next.hostify.com/app/ като администратор на акаунта (qa.admin@hostify-qa.test).
2. Страница: https://next.hostify.com/app/
3. Спек `tests/e2e/111-user-telemetry.spec.ts`, проверка „a reload right after a record is opened does not lose the opening (recordView is recorded)“.

---

Какво проверява спекът: 111 — a person's activity is recorded (1.0.22): what the account's administrator does on Settings › Listing tags (the tags of
