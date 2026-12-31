# Версия 1.0.107 — какво е ново

- Предишна версия с пуск на тестовете: 1.0.105
- Прочетено от GET /version/changelog на 2026-12-22T20:40:53.265Z

## 1.0.107 — The Glass look reaches every page: tabs, forms, channels, apps, calendars and the inbox (2026-12-22)

This release finishes the Glass look. Until now the navigation, the header, the tables and the dashboards had it, and many pages still showed the old look under it. Now the inbox, the forms, the tabs, the channels, the apps and the calendars have it too, in the light and in the dark theme. The Default look stays as it was, apart from the last four fixes below. You choose the look in your own menu › Theme.

New and changed:
- Glass › every page: one blue for buttons and links, darker and easier to read secondary texts, and no grey blocks in the dark theme.
- Glass › the panel on the right (assistant, reservation, change history): it looks like the navigation on the left, with solid icons, the same buttons, rounded corners and a gap to the edges of the window.
- Glass › Inbox: the conversations and the open conversation are one floating pane between the two panels.
- Glass › tables and records: the saved views of a table and the tabs of a record are one rounded row with the chosen one in white; so is the choice of a period in the dashboards. The buttons over a table are all of one height.
- Glass › forms: the form that opens on the right floats beside the edges of the window, with rounded Cancel and Save; Customize view has the same look.
- Glass › Channels, Automations, Apps, Notifications, Data shape: the tiles and the lists stand on the background picture instead of a white sheet.
- Glass › Calendar, Operations calendar, Listing performance: the calendars and the analysis page have the colours, the corners and the buttons of the look.
- Glass › a narrow window: a record keeps its gap to both edges, and the search is a round button like the ones beside it.
- Documentation: how the Glass look is built, surface by surface, and what a new page takes from it.

Fixed:
- Glass › Notifications and other small panels: the text of the page could be read through the panel → the page behind it is blurred.
- Glass › forms and filters: a field and the button joined to it looked torn apart → they are one rounded control.
- Glass › searches on a white tile or form: the field had no visible edge → it has one.
- Glass › Settings › Account: the labels and Save touched the edge of the page's tile → they have their space.
- Glass › a record with a dashboard: a white strip lay across the page and over the charts → the bar is clear, and what scrolls under it is softened.
- Glass › a table row's menu, and the "…" button on a reservation's photo in the dark theme, could hardly be seen → both are clear.
- Inbox: beside a wide Reservation panel the Send menu was cut at the edge → the two send buttons go one under the other when they do not fit.
- Search everything: the window had an empty frame, and its bottom row stopped short of the edges → the search fills its window.
- Apps in the dark theme: dark logos could not be seen on the dark tiles → they stand on a white plate.
- Tasks › My tasks: the page shrank to a narrow column and its tabs were cut → it takes its full width.

- **test(themes):** glass's tabs, forms and pages — red before client 1.5.418; glass's look on a page of its own
- **feat(themes):** glass on every page — tabs, forms, channels, apps, calendars, the pivot page
- **test(themes):** glass's shared colours and the eight broken things — red before client 1.5.417
- **feat(themes):** glass — one blue, readable texts, and the eight things that looked broken
- **docs(themes):** glass on the other pages — what to change, by priority
- **feat(themes):** glass — the right dock is the navbar's mirror, the inbox a floating pane
- **feat(themes):** glass — the right dock is the navbar's mirror, the inbox a floating pane

## 1.0.106 — Pick the Default or Glass look in your own menu; the MultiCalendar keeps your last change (2026-12-22)

This release lets every person choose the look of the application: Default, as it has been, or Glass, the frosted look of the new Hostify PMS. The choice is made in your own menu and follows you to every device you sign in on. The MultiCalendar also keeps a change you made just before a refresh.

New and changed:
- Your menu › Theme: right under Dark theme you now choose Default or Glass; the look on screen is shown beside it and checked in the list. The new look grows in a circle from the item you picked, like the light / dark switch. Your choice is remembered on your account, so it follows you to every computer you sign in on, and after a reload the page opens in it straight away. A person who never chose sees the look the platform is set to.
- Documentation: how the platform's own look is set for an environment, how it reaches the running application, and that a person's own choice comes first.

Fixed:
- MultiCalendar: a change made right before a refresh or a closed tab (the view, the city and tag filters, the search, how prices are shown) was lost, and the calendar came back as it was before → the newest change is kept, and it reaches your account after the refresh.

- **docs(themes):** the theme in the person's menu checked in the browser — the choice is kept on the person; plan part 2, point 18
- **feat(themes):** the person chooses the theme in their menu, under the light / dark switch
- **feat(themes):** the person chooses the theme in their menu, under the light / dark switch
- **fix(multicalendar):** a change made right before a refresh is kept — the newer copy of the calendar's memory wins (client 1.5.414)
- **fix(multicalendar):** a change made right before a refresh is kept — the newer copy of the calendar's memory wins (client 1.5.414)
- **docs(themes):** on k3s the theme's UI_VARIANT reaches the API through secrets-pack and secrets-apply, not a restart

---

Правило: преди пуск на нова версия агентът чете този файл, казва кои страници и спекове засягат промените (по имена на менюта, същности и поправки) и ги пуска първи; познатите казуси от предишната версия се проверяват дали са отстранени.
