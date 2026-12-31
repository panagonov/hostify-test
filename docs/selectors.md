# Selectors

What the tests click and read, by `data-test`. The Hydra client puts `data-test` on the elements below;
what has none is a **gap** the developers add in the engine (`_build-engine/code-generator-config/client/src/hydra/…`).
A page object may keep a structural fallback next to the `data-test` it waits for, dated, until the client
that ships the attribute is deployed.

## Present on production (client 1.5.125, 2026-11-05)

| Element | Selector | Page object |
|---|---|---|
| login form: modal, e-mail, password, submit, alert | `login-modal`, `login-input-email`, `login-input-password`, `login-button`, `login-alert` | `LoginPage` |
| main menu node (top level) | `.cc-sidebar [data-test="<groupId>"]` | `Sidebar.group` |
| submenu node (page or nested group) | `.cc-submenu-slide-panel [data-test="<pageId>"]` | `Sidebar.item` |
| submenu title | `.cc-submenu-slide-panel__title` | `Sidebar.submenuTitle` |
| arrow of a nested group — unfolds it in place; the row itself opens the group's page (client 1.5.449) | `.cc-submenu-item__chevron-hit` | `Sidebar.unfold` |
| form control of field `x` (string, text, number, select, date, boolean, image, file) | `[data-test="x"]` | `FormDrawer.control` |
| form section / tab | `[data-test="section-<name>"]`, `[data-test="tab-<name>"]` | `FormDrawer.tab` |
| array field: add button | `[data-test="<field>-add-btn"]` | — |
| item page tab | `[data-test="tab-<name>"]` | `ItemPage.tab` |
| grid column header | `th[columnkey="<name>"]` (also class `<name>`) | `GridPage.header` |
| grid cell of column | `td.<name>` | `GridPage.cellTexts` |
| grid read error | `[data-test="grid-read-error"]` | — |
| grid toolbar „Edit“ of the ticked rows — the bulk edit „Edit N records“, shown while two or more rows are ticked (seen 2026-12-31, v1.0.133) | `[data-test="grid-mass-edit-open"]` | `GridPage.massEditButton`, `GridPage.openMassEdit` |
| theme switch, user menu | `theme-switch`, `user-menu-theme` | — |
| impersonation badge / return | `impersonation-badge`, `impersonation-return` | — |
| unsaved-changes dialog | `unsaved-changes-stay`, `unsaved-changes-leave` | `FormDrawer.cancel` |
| connection error dialog | `connectionError-modal` | probe |
| navbar footer version (click = change history) | `.cc-sidebar-footer__version` (title = the number) | `tests/helpers/version.ts` |

## Gaps — added in the engine on 2026-11-05 (engine 1.5.182, client 1.5.126), NOT yet deployed: fallback in the page object until the production client carries them

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| grid search box | `grid-search` | `.filterTags input`, placeholder "Search" | `components/grid/gridPlugins/FilterTags.tsx`, `Search.tsx` |
| grid Create button | `grid-create` | toolbar button with the plus-circle icon / text "Create" | `components/grid/gridPlugins/CreateRow.tsx` |
| grid "Clear all" filters | `grid-clear-filters` | button text "Clear all" | `components/grid/gridPlugins/FilterTags.tsx` |
| grid column header | `grid-column-<name>` | `th[columnkey]` (present) | `components/grid/hooks/useGridColumns.tsx` → `onHeaderCell` |
| row actions menu button | `row-actions` | `button:has(.anticon-menu)` | `components/gridField/Actions.tsx` |
| form Save / Save and close / Cancel | `form-save`, `form-save-close`, `form-cancel` | button text | `components/grid/GridController.tsx` → `formMainControls` |
| Search (relation) form field | `<field name>` | the form item by its label (`pickSearch`) | `components/form/formField/Search.tsx` |
| item page title | `item-title` | `h2.ant-typography` | `components/itemController/ItemTitle.tsx` |
| the demo-data dialogs: "Welcome" of an empty account (Skip / Generate demo data) and "Demo data is ready" (OK) | `demo-welcome`, `demo-welcome-skip`, `demo-welcome-generate`, `demo-ready-ok` | the modal by its text, the button by "Skip" / "OK" | the engine's demoData module UI (`services/demoData/ui`) |
| colour picker form field (`color`) | `<field name>` | the form item by its label | `components/form/formField/Color*.tsx` |
| list view row, card view card, board column / card | `list-row`, `card-item`, `board-column-<key>`, `board-card` | class names | `components/list`, `components/cardView`, `components/boards` |

## Gaps — found 2026-11-06 (version 1.0.5), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| password form field (`passwordGenerator`: the input with the show and generate buttons) | `<field name>` (`password`) | the form item by its label "Password" (`UserForm.password`); the probe's findings point at the form section | `components/form/formField/PasswordGenerator.tsx` |
| the left bar's collapsed state (`cc-sidebar--collapsed`) and its "Expand menu" / "Collapse menu" button (2026-11-18, 1.0.20) | `sidebar` with `data-collapsed`, `sidebar-toggle` | the class `.cc-sidebar--collapsed`; the button by its accessible name "Expand menu" (`Sidebar.collapsed`, `Sidebar.expandButton`) | the client's sidebar (`cc-sidebar`), its foot |
| the assistant's send button — its `data-test` is gone on 1.0.26 (the panel keeps `assistant-composer-input`, `assistant-new-conversation`, `assistant-history`, `assistant-close`, `assistant-reply`) (2026-11-23) | `assistant-send` | the panel's button with the `send` icon (`AssistantPanel.sendButton`) | the assistant panel's composer |

## Present on production — seen 2026-11-09 (version 1.0.10)

| Element | Selector | Page object |
|---|---|---|
| „Support“ in the foot of the left menu | `navbarSupport` | `AssistantPanel.supportButton` |
| the assistant: panel, composer, new conversation, history | `assistant-panel`, `assistant-composer-input`, `assistant-new-conversation`, `assistant-history` | `AssistantPanel` |
| „Resend invitation“ of an invited person's row (on the icon inside the button) | `user-resend-invitation` | `GridPage.resendInvitationButton` |
| a grid's date-range filter: Clear filters, Cancel, Search | `.hydra-filter-container__clear`, `__cancel`, `__apply`; the calendar's days `td.ant-picker-cell-in-view[title="YYYY-MM-DD"]` | `GridPage.filterByPeriod`, `clearColumnFilter` |
| a person's Telemetry: the Changes table, the Actions table, the action of a change (seen 2026-11-10) | `user-changes`, `user-actions`, `user-change-detail` | `TelemetryTab` |
| the item page title (seen 2026-11-10 — the engine's 1.5.126 gap is deployed; `ItemPage.title` keeps its h2 fallback until every record page is seen with it) | `item-title` | `ItemPage.title` |
| the theme button of the header (a click saves `uiTheme` for the person) | `theme-switch` | `ThemeSwitch` |

## Gaps — found 2026-11-09 (version 1.0.10), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| the assistant's close and send buttons | `assistant-close`, `assistant-send` | the panel's button with the `close` / `send` icon | the assistant panel (hydra-chat) |
| the buttons of a row's actions cell (copy, impersonate, edit, remove) | `row-action-<name>` | `td.actions button` (`GridPage.rowActionButtons`) | `components/gridField/Actions.tsx` |
| a grid's column filter: the dropdown, Clear filters, Search | `grid-filter-<column>`, `grid-filter-clear`, `grid-filter-apply` | `.ant-table-filter-dropdown`, `.hydra-filter-container__*` | `components/grid` → the filter container |
| a page's "Page not found" | `page-not-found` | `.ant-result-404`, the text "Page not found" (`SupportPage.notFound`) | the router's 404 page |
| a record page's tab bar (found 2026-11-10) | `item-tabs` | `.ant-tabs.tabBuilder` (`ItemPage.tabBar`) | `components/itemController` → TabsBuilder |
| a grid's view tabs (Default, Active …) | `grid-views` | `.ant-tabs.ant-tabs-editable` (`GridPage.viewTabs`) | `components/grid` → the views bar |
| Telemetry: the cards, the Sessions table, the period buttons | `telemetry-card-<name>`, `user-sessions`, `dashboard-period-<name>` (**the periods: added in hydra-dashboard 1.12.4, 2026-12-16, QA-717 — not yet deployed after 1.0.86**: a pill of the row and an item of the „more“ menu `dashboard-period-<value>` (`thisMonth`, `lastMonth`, `last7Days`…), the „more“ button `dashboard-period-more`, a narrow screen's select `dashboard-period-select`) | `.hydra-kpi-card` by its eyebrow, the widget by its title, `.hydra-dashboard-period-track button` (`TelemetryTab`); a period by its text only among the buttons on screen — the out-of-sight measuring copy has the same text (`ReportPage.period` / `choosePeriod`, QA-717) | hydra-dashboard / hydra-telemetry |

## Gaps — found 2026-12-01 (version 1.0.47, group 5), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| the task's record page title (Tasks › a task, `/operations/tasks/<id>/info`: an `h4.ant-typography` „T-000020 · <title>“, no `item-title`) (2026-12-01, 1.0.47) | `item-title` | `h4.ant-typography` (`ItemPage.title`) | the task's item page (its own title component) |
| the amount box of a money field (Cost of a task, Estimated cost of an issue, Cost of a task expense, Default cost of a template) and the number box of an auto task rule's time offset (2026-12-01, 1.0.47) | `<field>-amount`, `offsetValue` | the form item by its label (`FormDrawer.fillByLabel`); the offset's box next to `offsetUnit` | `components/form/formField` → the money field; the auto task rule's form |

## Gaps — found 2026-12-05 (version 1.0.52, groups 7–8 and the bugs filed by hand), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| Pricing dependency's „Markup %“ (Settings › Calendar service › Pricing dependencies, the create form: its `.ant-form-item` has no `[data-test]`; the other fields have `targetListing`, `sourceListing`, `createdFrom`, `listingLink`) | `markupPercent` | the field by its label (`FormDrawer.fillByLabel('Markup %')`) | the number field of `pricingDependency` |
| the grid toolbar's „Export ▾“ (Reservations and every grid: the button's name is „export Export down“) | `grid-export` | `GridPage.openExport` — the button by its name | the grid toolbar |
| the invoice's Issuer (Finance › Invoices › Create invoice: the combobox „* Issuer“; `fromCompany` is on its form item, not seen on the combobox) | `fromCompany` on the select | `InvoicePage.issuer` — the combobox by its name | the invoice form |

## Gaps — found 2026-12-11 (version 1.0.76, the new things of 1.0.64–1.0.76), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| a grid row's selection checkbox and the header's selection menu („Select all“, „Edit selected“, „Export selected“ — Listings, 1.0.71) | `grid-row-select`, `grid-selection-menu` | `GridPage.rowTick` (`.ant-table-selection-column input[type="checkbox"]`), `GridPage.selectionMenu` (`.ant-table-thead .ant-table-selection-extra`) | Hydra grid (antd Table `rowSelection`) |


## Gaps — found 2026-12-15 (version 1.0.84, Recycle bin), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| Other features › Settings › Recycle bin: „Empty bin“ in the toolbar, a row's Restore and Delete permanently (look only — their state is read, never clicked) | `recycle-bin-empty`, `recycle-bin-restore`, `recycle-bin-delete` | none yet — no spec reads them (the page is not in the inventory; `feedback/2026-12-15-1-0-84-recycle-bin-inventory.md`) | `hydraPlugins/hydraRecycleBin/page` |
| Other features › Owners settings › Print templates (1.0.86, a card list): the card's name and status, „Create a new print template“ | `card-item-name`, `card-item-status`, `print-template-create` (or the grid's `grid-create`) | `PrintTemplatesPage.cardHeads` — `.ant-card-head` of `[data-test="card-item"]`; `createButton` by its name | the card view of the grid |
| Settings › Exchange rates (1.0.86): the rows' cells | `exchange-rate-cell-<field>` (or the grid's columnkey on `td`) | `ExchangeRatesPage.rowTexts` — `td` texts of `.ant-table-row` | the grid |
| Listings › a listing › Info (1.0.86): a section card's „⋮“, its menu item „Edit“, the card's Save / Cancel in edit | `section-card-<name>-menu`, `section-card-edit`, `listing-content-save` / `listing-content-cancel` (as the other tabs) | `ListingRecord.editCard` — the card's first button, the item by its name; `saveButton` — the visible „Save“ by its name | the listing's record page |
| Listings › a listing › Fees, taxes & extras in edit (1.0.86): line 0's „Fee type“, „Status“ … (line 1 has `1,feeItemType` …, line 0 has none on some), the line's remove (minus-circle) | `<n>,feeItem`, `<n>,status`, `<n>,amount`, `<n>,remove` on every line | `ListingRecord.feeTypeInLine / pickInLine / fillInLine / removeLine` — the n-th combobox by its name, the n-th „minus-circle“ | the content tabs |
| Listings › a listing › Rates: „Default min stay“ and the other numbers | `rates-min-stay`, `rates-<field>` | 229 — the spinbutton by its name | the Rates tab |
| Calendar › Update Calendar (1.0.86): the groups Availability, Daily price, Min stay, Max stay … (radios and the number) | `uc-<group>-<choice>`, `uc-<group>-value` | `UpdateCalendar.choice / minStayChoice / minStay` — the label „Min stay“ and the radio group / number after it | the Calendar's dialog |
| Calendar: the legend's entries (Booked, Pending, Blocked, Min. stay …) — the View panel's switches HAVE data-test (`mc-view-panel`, `mc-show-prices`, `mc-show-minstay`, `mc-color-by-channel`, `mc-show-seasons`) | `mc-legend-<state>` | `MultiCalendar.legendTexts` — the legend's text between „Legend“ and „What the marks mean“ | the Calendar toolbar |
| Operations › Calendar (1.0.86): the day arrows next to Today, the event on the calendar | `ops-cal-prev`, `ops-cal-next`, `ops-cal-event-<id>`, `ops-cal-date` (the shown date) | 253 — the button after Today; the event by its name; 333 — the date by its text „Wednesday Dec 17“ | the Operations calendar |

When a gap is closed: move the row to the table above with the client version, delete the fallback from
the page object, run the affected specs.

## Gaps — found 2026-12-22 (version 1.0.103), not yet in the engine

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| a form in sections: the jump buttons over the form („The field · Where it shows · Rules“ of Custom fields) | `form-jump-<section>` (the section's own key: `field`, `display`, `rules`) | `.form-jump-nav .form-jump-btn` — `FormDrawer.reveal` | the form's jump navigation |
| Tasks › Operations calendar: the calendar's Search over the calendar | `ops-calendar-search` | `getByPlaceholder('Search', {exact: true})` — `OperationsCalendar.search` | the operations calendar's toolbar |

## Gaps — added in the engine on 2026-12-16 (client 1.5.247), NOT yet deployed (after 1.0.86)

| Element | Wanted `data-test` | Fallback now | Where in the engine |
|---|---|---|---|
| a grid row's count link („3 listings“ of a brand, „48 documents“ of a document category) — a value, not an action (QA-694, QA-581 / QA-583) | `count-field` | the documents' folder icon + „N documents“ (`buttonsOutsideActions`) | `components/gridField/CountField.tsx` |

## Rules

- A spec never writes a selector — it calls a page object.
- `data-test` goes directly on the antd component (the engine's `docs/client/antd-v6.md` says where it lands:
  `Input` → the `<input>`, `Select` → the wrapper, `Switch` → the button, `Modal` → a zero-size root).
- A repeated element (toolbar, form footer, row menu, tab) gets ONE name used everywhere, not one per page.
| the grid toolbar's „Customize view“ and its panel „Configure your data view“ (Documents: the grid draws only the columns in sight of 1543 — a field's column is read in the panel; 2026-12-08, 1.0.62) | `grid-customize-view` (button), `grid-customize-view-panel` | `GridPage.customizeViewText` — the button by its name, the panel by its title | the grid toolbar |
| a column's LIST filter of radios (Document categories › Is contract: `.ant-radio-wrapper` items, labels `yesNo._0` / `yesNo._1` untranslated on 1.0.62) | `filter-option-<value>` | `GridPage.filterOptions` / `filterByOption` — the radio wrapper by its text | the column filter dropdown |
| Document categories › „Schema view“ toggle and the panel „Document schema“; Expected documents › the matrix panel „Expected documents by month“ (1.0.63) | `documents-schema-toggle`, `documents-schema`, `expectation-matrix` | `DocumentsPages` — by their texts | Other features › Documents |
