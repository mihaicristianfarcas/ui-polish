# Components, states and keyboard

## One component for one thing

- Anything used twice is a shared component. If two components do the same thing, delete one.
- Props say what it is (`kind`, `busy`), not how it looks. A `className` from outside only places it.
- When the user names an existing part as the example, reuse that exact part.
- Fix a thing in the shared component, so every page gets it.
- Keep the platform's own controls when they work.

## Sizes

- Everything on a row has the same height, from the two control heights.
- A dialog's buttons are the same size.
- A field is as wide as the fields above and below it.
- 44px targets on touch. Extend the target with padding or a pseudo-element, not the control's look.

## Buttons and links

- One accent button on a page. Others are neutral.
- The words say what happens: "Delete project", not "OK". No arrow, chevron or sparkle.
- An icon goes before the words only if it tells something.
- Ask before a destructive action only when it can't be undone.
- A busy button keeps its width and place, shows a spinner and says what it's doing.
- Standalone links: medium weight, no underline, accent on hover. In running text, a faint underline.
- A control that can't work here is hidden. One that can't work yet is disabled, with the reason near it.

## Fields

- Search is a real field with its results under it, not a button that looks like one.
- A field for more lines grows with its words (`field-sizing: content`). It doesn't scroll inside itself.
- The platform's editing keys all work. In a message field, Enter sends and Shift+Enter makes a new line.
- A placeholder is an example, never the label.
- Drafts survive a refresh.
- Shortcuts shown are the reader's own: ⌘K on a Mac, Ctrl K elsewhere.

## Menus, choices and settings

- A select's menu is as wide as its button, and its options line up with the button's words.
- Few choices are shown side by side. Many go in a menu.
- A settings row: a name, one line saying what it does, the control on the right. All controls end on one line.

## Cards, rows and dialogs

- The whole card or row is the target. Links inside it still work.
- Selection highlights the card itself, not a dot beside it.
- Equal padding on all sides.
- Dialogs take the keyboard, close with Esc and a press outside, and put focus back where it was. The page behind doesn't scroll.
- Resizable panels remember their width and reset on a double click.

## Icons

- One family, one grid, one stroke width, two sizes.
- Centred on the letters beside them.
- Brand marks come from the brand or a licensed set, never drawn from memory. Make them look equal in size to their neighbours.

## Hover, press, selected

- Hover changes colour: one solid step. No movement, growth or underline.
- Press scales to .97 at once.
- Selected is clearly stronger than hover.
- Hover looks only inside `@media (hover: hover) and (pointer: fine)`.
- What opens on hover waits about 100 ms, so passing over it does nothing. Once one tooltip is open, its neighbours open at once.

## Focus and keyboard

- Everything clickable can be reached and used from the keyboard. WCAG 2.2 AA is the minimum.
- One focus ring everywhere, shown only after a key moved the focus (`:focus-visible`).
- Tab follows reading order. A group (tabs, toolbar, radios) is one Tab stop, with arrows inside.
- Esc closes one thing at a time, the top one first.
- One table of shortcuts feeds the keys, the tooltips and the help.
- Icon buttons have names. Changes are announced once, politely.

## Empty, error, busy

- Empty: where the content will be, one plain sentence and the one action that fills it.
- Error: what happened and what to do, near where it happened. Never a code alone.
- Busy: what it's doing, with real progress if there is any.
