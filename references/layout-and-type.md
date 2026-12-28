# Layout, space and type

## Contents
- Space
- Measuring
- Page structure
- Type
- Text that wraps
- Sets and rows

## Space

In the user's words: one size between the lines of a paragraph, one between the items of a grid or flex container, one between a title or figure and its description, and only a few on the whole page. They don't all have to be identical, just consistent by what the space separates.

Use the project's own spacing tokens. Here is one example of a four-step scale:

| Relation | Example (web app) | One-column site |
| --- | --- | --- |
| Inside a control, between buttons, a name and its detail | 8 | |
| Belongs together: a heading and what's under it, the fields of a form | 16 | half the item gap |
| Around what's on a card, between its groups, between cards | 24 | item gap |
| Between the parts of a page | 48 | section gap |

- To choose: name the relation, take its distance. If two things look wrong with the right distance, the relation or the structure is wrong.
- The container spaces its children with `gap`. A component has no outer margin, so it can sit anywhere.
- A title is closer to its own content than to what came before it.
- Related things are close but not stuck together. Sections have room. Neither cluttered nor cramped, nor one thing lost in empty space.
- Every gap of one kind is equal: above and below, left and right, first and last. A section's top padding equals its bottom padding, also on phones and above the footer.

## Measuring

The user holds a ruler to the glyphs. So the CSS gap isn't what counts, the distance between the ink is.

- Text boxes carry empty space above capitals and below the baseline. Trim it with `text-box: trim-both cap alphabetic`, or with negative margins computed from the font's metrics where that's not supported, in one shared place.
- Measure from baseline to cap height, and from the edge to the first letter. Use the same end on both sides.
- "Make them exactly equal" means 0 difference, not 2px.
- An icon beside text is centred on the letters, not on the line box. Pictures and text columns start on the same line.
- Don't stack up tiny nudges to get there. First fix the structure; a nudge is for one glyph that's off-centre in its own box, with a comment.

Measure in the browser with a `Range` around the text and the font's metrics, or on a screenshot.

## Page structure

- One column width for the whole product. Header, hero, content and footer share their left and right edges.
- Content fills its column. No text stopping at half the width with nothing beside it.
- App pages start at the top left: the title, then the rows. No big icon tiles above titles, no content floating in the vertical middle, empty states included.
- A page's actions sit beside its title. Search comes first in its row.
- Sheets and dialogs: title and text on the left, buttons at the bottom right, the same size as each other.
- Alignment holds for a whole set. If one step of an onboarding is left-aligned, all of them are.
- Columns side by side start their first rows on the same line, and end together where they can.
- No lines between sections. Space parts them.
- Don't put a card behind something that doesn't need one, don't put a grey card on a grey card, and merge neighbours that look bad apart.
- Each page holds only what it's for. Each setting lives in one place, and there's one way to each page.

## Type

Define three or four text sizes in the project's tokens file, each bundling size, line height, tracking and weight. For example, a four-size web scale might have:

| Style | Example size | Line | Weight | For |
| --- | --- | --- | --- | --- |
| title | 36 | 1.15 | 600 | One on each page |
| heading | 24 | 1.3 | 600 | A part of a page |
| words | 24 | 1.3 | 500 | Words somebody wrote, shown large |
| label | 18 | 1.4 | 500 | Names in rows, what's in a field |
| body | 18 | 1.5 | 400 | Anything to read |
| small | 16 | 1.45 | 400 | Details, dates, buttons |

A personal or text site can do with **one** size, a little larger on desktop, where headings are muted and regular, and names are medium.

- Before adding a size, use one of these with another colour or more space.
- Titles differ from text by weight and place first, size second.
- Don't grey things out to rank them when they matter. Muted is for what's *about* the content: dates, counts, hints.
- One sans family. Monospace only for code, paths, keys and commands, never for the body.
- No ALL CAPS labels, no letter-spaced eyebrows above titles. Sentence case everywhere.
- `font-variant-numeric: tabular-nums` for dates, counts, prices and anything that changes in place.
- 16px at least for anything typed into on a touchscreen. Safari zooms in on smaller ones and stays there.
- The font is preloaded and has a fallback with matching metrics, so no line moves when it arrives.

## Text that wraps

- Running text has one width token and uses all of it. No `max-width` of its own on a single paragraph, no early or ugly breaks.
- Subtitles, notes and captions run the full column and wrap only at its end: `text-wrap: wrap`.
- Titles break between phrases, never inside one, and leave no single word on the last line: `text-wrap: balance`, or set breaks for a hero.
- Short hero sentences each get their own line.
- `text-wrap: pretty` for paragraphs.
- Long words, URLs and domains break rather than push the page wide: `overflow-wrap: anywhere`, and `min-width: 0` on flex and grid children.
- Cut with "…" between words, never in the middle of a letter. Keep the full text within reach.

## Sets and rows

- Rows of a list have exactly equal heights, in whole pixels, whatever option they show.
- When the content of a place changes (a description under a choice, a step, a tab), lay all the versions in one grid cell, so the tallest sets the height and nothing below moves.
- Digits line up (`tabular-nums`). Dates stay beside their titles, also on phones.
- Labels beside fields share one width, so the fields start on one line. Fields on neighbouring rows end on one line too.
