# Components, states and keyboard

## Contents
- One component for one thing
- Sizes
- Buttons and links
- Fields
- Menus, choices and settings
- Cards, rows and sheets
- Icons and marks
- Hover, press, selected
- Focus and keyboard
- Empty, error and busy

## One component for one thing

- Anything used twice is a shared component. If the same thing exists as two components, delete one.
- A component's props say what it is (`kind`, `step`, `busy`), not how it looks. A `className` from outside is only for where it sits.
- When the user names an existing part as the example ("like the sidebar panel"), use its exact background, alpha, corner and height. Consistency is the point.
- Fix a thing in the shared component, so every page gets it.
- Keep the platform's own controls. Don't rebuild a working native one for looks.

## Sizes

- Everything on a row has the same height: text field, button, icon button, select, stepper, mic, key badge. Web touch targets are 44px at least; pointer-only or dense native apps use their own control-height token.
- The buttons of a dialog are the same size: Cancel is as wide as Pair.
- A field is as wide as its neighbours on the rows above and below.
- The visible size and the target are two things. Extend the target with padding or a pseudo-element before making the control look bigger.

## Buttons and links

- One accent button on a page. Others are gray, or plain text in the toolbar.
- Use the project's control radius token consistently; don't mix pills, sharp corners and rounded buttons arbitrarily.
- Words say what happens: "Delete project", not "OK". No arrow, chevron or sparkle after them. An icon goes before the words only if it tells something (a platform's mark on a download).
- A destructive action asks first only when it can't be undone.
- A button that's working keeps its width and place, shows a spinner and says what it's doing.
- Copy buttons turn into a tick for as long as "Copied" holds.
- Links that stand alone: medium weight, no underline, accent colour on hover. No corner arrows. Inside running text, where medium weight is too heavy, a faint underline is fine.
- A control that can't work here isn't shown. One that can't work *yet* is disabled, and the reason is near it.

## Fields

- A field looks like what it is. Search is a real field with its results dropping under it, not a fake field that opens a dialog.
- A field for more than one line grows with its words (`field-sizing: content`, or measured) and the page scrolls. It never scrolls inside itself.
- A field for one line never wraps. It scrolls sideways as the caret moves.
- All the keys of a real field work: arrows with Option and Command, Option and Command with Backspace, Shift to select, Home, End, undo. Enter sends, Shift+Enter makes a new line.
- Placeholder text is an example or a hint, never the label.
- Text typed is never lost: drafts are kept through a refresh.
- The shortcut beside a search field is the reader's own: ⌘K on a Mac, Ctrl K elsewhere.
- Text fields sit under the pictures or the content they're about.

## Menus, choices and settings

- A select's menu is as wide as its button and opens over or right under it. Options line up with the button's words.
- Few choices are shown side by side. Many go in a menu.
- Every settings row: a name, one line saying what it does, the control on the right. All controls end on one line.
- Don't say what the selected state already shows ("Selected", "Current").

## Cards, rows and sheets

- The whole card or row is the target, and links inside it still work on their own.
- The selected one highlights the card itself, not a dot beside it.
- A card has equal padding on all sides (using the card-padding token) and one corner token. Its text moves with it.
- Sheets take over the keyboard, close with Esc and with a press outside, and put focus back where it was. A press outside a small panel closes it *and* does what was pressed.
- The page behind a sheet doesn't scroll or move.
- Panels can be dragged to a width, remember it, and go back to the default on a double click.

## Icons and marks

- One family, one grid (24), one stroke (1.75). Round caps and joins.
- Level with the words beside them, sized to the text (18 beside a label, 14 beside small text).
- Legible: at small sizes the shapes inside don't touch. A logo that reads smaller than its neighbours is made larger until they look equal.
- Real marks for brands and platforms, from the brand or a licensed set, never drawn from memory. The right one is detected for the reader's platform.
- No icon in a tinted tile as decoration.

## Hover, press, selected

- Hover changes the colour of the thing itself, one solid step or a slight dim (.8). 140 ms. Nothing slides, fills in, underlines or grows. A card in a wall may lift by 1%, slowly.
- Press: scale .97 and back, immediately.
- Selected is clearly stronger than hover, so the two never look alike.
- When another option is picked, the old one lets go at once.
- The hover look stays through a click, so nothing blinks while the page changes.
- Hover looks only inside `@media (hover: hover) and (pointer: fine)`.
- What opens on hover waits for intent: about 60 ms for a small answer, 90 to 160 ms for a panel. Sweeping across doesn't set things off.
- Toolbar buttons touch, with the space inside them, so tooltips follow the pointer without gaps. The first waits, the next ones come at once. Tooltips look and behave the same everywhere.
- Pictures that decorate can't be dragged or selected.

## Focus and keyboard

- Everything that can be clicked can be reached and used with the keyboard. WCAG 2.2 AA is the floor.
- The ring shows only after a key moved the focus (`:focus-visible`, and check that opening a viewer with the mouse doesn't put one on Close).
- Tab goes in reading order, row by row on a wall.
- A group (tabs, toolbar, radio choices) is one Tab stop. Arrows move inside it, Home and End go to the ends.
- Esc closes one thing at a time, the top one first.
- Controls that exist only for the keyboard or a screen reader stay invisible until they're focused.
- One table of shortcuts feeds the keys, the tooltips and the list under `?`. Avoid chords with both Command and Shift, they collide.
- Icon buttons have names. Things that change by themselves are announced once, politely.

## Empty, error and busy

- Empty: at the top left where the content will be, one plain sentence and the one action that fills it. No illustration.
- Error: what happened and what to do now, in a short sentence, near where it happened. Never a raw log or a code alone. Simple styling.
- Busy: says what it's doing, and shows real progress or a count when there is one. See [motion-and-loading.md](motion-and-loading.md).
