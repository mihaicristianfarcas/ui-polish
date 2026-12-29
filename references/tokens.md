# Tokens and colour

## Where values live

One file per product. Everything else reads it.

| Stack | Source of truth |
| --- | --- |
| HTML and CSS, Astro, Vue, Svelte | `:root` in one global stylesheet, from [../assets/tokens.css](../assets/tokens.css) |
| Tailwind v4 | `@theme`, with the default scales turned off (`--text-*: initial` and so on) |
| React with motion in JavaScript | `tokens.ts` that also generates the CSS, so both read the same numbers |
| SwiftUI, Compose, GPUI and other native | One theme module: colours, type styles, spaces, radii, control sizes, motion |
| React Native | One `theme.ts`, used by every `StyleSheet` |

It holds colours, type styles, spaces, control and icon sizes, page widths, corners, hairlines, shadows, layers, breakpoints, durations and curves.

Dark mode is a second value for the same colour tokens. Components never ask which theme is on. If one has to, a token is missing.

## Adding a token

1. Name the job. If a token has that job, use it.
2. If the thing is a variant nobody asked for, drop the variant.
3. Otherwise ask the user: show the closest tokens and why they don't fit.
4. Once approved, add it with a comment saying what it's for.

When two gaps must match, take both from one value: the same container's `gap`, or `gap: inherit`. A number adjusted until it looked right is wrong after the next change.

Delete tokens and variants that nothing uses.

## Neutrals

| Token | Job |
| --- | --- |
| `--page` | The page background |
| `--surface` | Fields, cards, the row under the pointer |
| `--raised` | Secondary buttons, the selected row, hairlines |
| `--muted` | Text about the content: dates, counts, hints |
| `--text` | Everything else that is read |

- Grays are nearly colourless. A warm gray must not look yellow.
- Surfaces step up one at a time: page, card, control on the card.
- Hover is a solid step to the next surface. A translucent tint looks different on each background.

## Accent

| Token | Job |
| --- | --- |
| `--accent` | The main action, what is selected |
| `--accent-soft` | A highlight behind words, text selection |
| `--accent-line` | A line, ring, caret or link hover |
| `--on-accent` | Text and icons on `--accent` |

If `--accent-line` is under 3:1 on the page, add a second cue such as weight or a fill, and use a stronger focus ring.

## Status

| Token | Job |
| --- | --- |
| `--done` | On, done, connected |
| `--attention` | Needs the reader, warning |
| `--danger` | Failed, destructive |

Status always has words too. Greens, ambers and reds are often under 4.5:1 as small text. Then keep the words in `--text` and colour only the dot or icon.

## Pastel tints

Use them when the reader has to tell several kinds of thing apart at a glance: categories, tags, people, calendars, chart areas. If the kinds don't matter to the reader, use neutrals.

**Each tint has one meaning, written beside it in the tokens file:**

```css
/* Tints. Each hue means one team, on every screen. */
--tint-design-hue: 300;
--tint-research-hue: 230;
--tint-sales-hue: 180;
```

**Only the hue changes.** Lightness and strength are the same for all, so no category looks more important than another:

| | Background | Text and icon on it |
| --- | --- | --- |
| Light | `oklch(0.93 0.03 <hue>)` | `oklch(0.42 0.07 <hue>)` |
| Dark | `oklch(0.32 0.04 <hue>)` | `oklch(0.88 0.05 <hue>)` |

These pairs are above 6:1 at every hue. If the project already has a pastel palette, use that and keep the same rules.

- Six at most, with hues at least 40 degrees apart. More kinds than that need words, icons or grouping.
- The same meaning has the same tint everywhere: the tag, the filter, the calendar, the chart.
- Keep category hues away from the status colours and the accent. If one has to be near red, amber or green, never show it beside a status.
- Large areas stay neutral. Tint the tag, the icon's background, the chart area or the event, not the page.
- Always with a word or an icon.
- Chart lines need more contrast than a pastel gives: 3:1 against the background. Use the text colour of the pair for the line and the tint for the area.

## Everywhere

- Brand colours only on that brand's own mark.
- Both themes cover overlays, menus, pictures, scrollbars, text selection and the browser's bars (`theme-color`).
- No white flash in the dark: the page background is inline in the HTML, before any script or stylesheet.
- A landing page may have one theme, if that was decided.

## Corners, lines, shadows, glass

- Three radii and full. Pills and rounded buttons don't mix, unless pills have one job of their own.
- `outer = inner + gap`. In CSS: `calc(var(--radius-control) + var(--space-tight))`.
- One hairline.
- Two soft shadows: menus and dialogs. None on translucent surfaces.
- Glass is nearly solid where words are read. Without blur support, the surface is solid.
