# 251-calendar-views-filters — Calendar — ‹ › и Today сменят дните точно; „Prices“ показва цената 100 на свободна нощ и я скрива; филтърът по наш етикет (от 110) оставя нашата обява, по друг я маха; легендата назовава състоянията, а нощите на нашата резервация са „заети“; изгледът се връща както е бил

- Пуск: 2026-12-16_20-51-12 · Приложение: https://next.hostify.com · Версия: 1.0.87
- Спек: `tests/e2e/251-calendar-views-filters.spec.ts`
- Казуси: 1 от 1 проверки

## Казус 1: navigation, Prices, the tag filter and the legend on our listing

_Нов в този пуск._

**Какво се обърка**

```
Error: two active tags of 110

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 2
Received:    1
```

**Как да се възпроизведе**

1. Спек `tests/e2e/251-calendar-views-filters.spec.ts`, проверка „navigation, Prices, the tag filter and the legend on our listing“.

**Скрийншоти**

![251-calendar-views-filters-1-screenshot.png](./251-calendar-views-filters-1-screenshot.png)


---

Какво проверява спекът: 251 — Calendar: the navigation, what the days show, the filters and the legend (the QA person, 2026-12-16: group „Listings and
