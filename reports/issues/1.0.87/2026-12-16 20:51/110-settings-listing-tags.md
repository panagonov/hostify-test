# 110-settings-listing-tags — Settings › Listing tags: форма, записи през формата, сортиране и филтър по колони, табове, броене

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/110-settings-listing-tags.spec.ts`
- Казуси: 1 от 6 проверки

## Казус 1: the page opens through the menu and the Create form behaves

_Нов в този пуск._

**Какво се обърка**

```
Error: [cleanup 110] listingTag "QA Tag Pet friendly" (KRG1f6IBUPaxmUxWy9Tz) could not be removed: Can`t remove an item with db relations
```

### Неуспешни заявки (от trace-а, без тайни)

Trace: `110_the_page_opens_through_the_menu_and_the_Create_form_behaves__trace.zip` · 1 заявки · време — Европа/София · пароли, бисквитки, Authorization и токени махнати

| Час | Метод | Адрес | Код | мс | Тяло на заявката | Отговор |
|---|---|---|---|---|---|---|
| 22:05:29.707 | DELETE | `/api/listingTag?id=KRG1f6IBUPaxmUxWy9Tz` | 200 | 123 | — | `{"error":-7,"message":"Can`t remove an item with db relations","reason":"[{\"key\":\"hostify2-reservation\",\"doc_count\":1}]"}` |

**Как да се възпроизведе**

1. Спек `tests/e2e/110-settings-listing-tags.spec.ts`, проверка „the page opens through the menu and the Create form behaves“.

---

Какво проверява спекът: 110 — Settings › Listing tags: the first master-data page, and the TEMPLATE of a page spec.
