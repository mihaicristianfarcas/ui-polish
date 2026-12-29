# Layout, space and type

## Space

Four distances. Use the project's numbers; these are an example.

| Token | Relation | Example |
| --- | --- | --- |
| `tight` | Inside a control, between buttons, a name and its detail | 8 |
| `group` | Things that belong together: a heading and its text, the fields of a form | 16 |
| `inside` | A card's padding, between its groups, between cards, the page's sides | 24 |
| `apart` | Between parts of a page | 48 |

- Name the relation, then take its distance. If two things look wrong at the right distance, the structure is wrong.
- The container spaces its children with `gap`. Components have no outer margin.
- A title is closer to its own content than to what comes before it.
- Gaps of one kind are equal. A section's top padding equals its bottom padding, also on phones and above the footer.
- Different relations may differ. The same relation may not.

## Measuring

Judge the distance between the visible shapes, not the CSS boxes.

- Text boxes have empty space above capitals and below the baseline. Trim it in one shared place with `text-box: trim-both cap alphabetic`, or with margins computed from the font's metrics.
- "Equal" means 0px of difference.
- An icon beside text is centred on the letters, not on the line box.
- Fix the structure first. A nudge is only for one glyph that is off-centre in its own box, with a comment.

## Page structure

- One column width for the product. Header, content and footer share left and right edges.
- Content fills its column. App pages start at the top left, empty states included.
- A page's actions sit beside its title. Search comes first in its row.
- Dialogs: title and text on the left, buttons at the bottom right, all the same size.
- Left-aligned, for a whole set. If one step of a flow is left-aligned, all are.
- Columns side by side start their first rows on the same line.
- A card only where something needs a container. Never a card in a card.
- Each setting lives in one place, and each page has one way to it.

## Type

Four sizes, used through a few styles. The numbers are an example.

| Style | Size | Line | Weight | For |
| --- | --- | --- | --- | --- |
| title | 36 | 1.15 | 600 | One on each page |
| heading | 24 | 1.3 | 600 | A part of a page |
| label | 18 | 1.4 | 500 | Names in rows, buttons, what's in a field |
| body | 18 | 1.5 | 400 | Anything to read |
| small | 16 | 1.45 | 400 | Details, dates, hints |

- Dense native apps keep the platform's sizes, such as 13 on macOS. The limit of four stays.
- A text site can do with one size: headings differ by weight and space.
- Muted is for text about the content. Don't mute something that matters.
- Mono only for code, paths and keys.
- `font-variant-numeric: tabular-nums` for dates, counts, prices and anything that changes in place.
- Preload the font, with a fallback of matching metrics, so no line moves when it arrives.

## Text that wraps

- One width token for running text. No `max-width` on a single paragraph.
- Titles: `text-wrap: balance`. Paragraphs: `text-wrap: pretty`.
- Long words and URLs break: `overflow-wrap: anywhere`, and `min-width: 0` on flex and grid children.
- Cut with "…" between words, and keep the full text within reach.

## Rows and sets

- Rows of a list have equal heights, whatever they show.
- When content changes in place (a step, a tab, a description), lay all versions in one grid cell, so the tallest sets the height.
- Labels beside fields share one width. Fields start and end on the same lines.
