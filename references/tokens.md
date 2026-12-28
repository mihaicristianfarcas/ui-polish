# Tokens, colour and the single source of truth

## Contents
- Where the values live
- Adding a token
- Colour
- Corners, lines, shadows, glass
- Starter structure, web and native
- Keeping it true with a lint

## Where the values live

One file per product. Everything else reads it.

| Stack | Source of truth |
| --- | --- |
| Plain HTML and CSS | `:root` at the top of the one stylesheet. Start from [../assets/tokens.css](../assets/tokens.css) |
| React with Tailwind v4 | `tokens.ts`, turned into CSS by a small script, so components and motion code read the same numbers. Tailwind's own scales are switched off with `--*: initial`, so a class that no token makes doesn't exist |
| Astro or several components | One global stylesheet with the tokens. Component styles use only `var(--…)` |
| GPUI, SwiftUI | One module with `Theme` (colours), `Type`, `Radius`, `Metrics` (heights, widths), `Layer` |

What belongs there: colours, text sizes, weights, line heights, tracking, spaces, control heights, icon sizes, page and panel widths, corners, hairlines, shadows, layers, breakpoints, durations, curves, springs, staggers, and any time passed to a timer.

Dark mode is only the other half of the colour tokens. Components never ask which theme is on. If one has to, a token is missing.

A `/system` page (or a demo mode in a native app) that shows every token and component, built from the real ones, pays for itself. Keep it out of the way of users.

## Adding a token

1. Say what the value is for. Is there already a token with that job? Use it, even if it's 2px away from what you had in mind.
2. No? Is the thing itself needed, or is it a variant nobody asked for?
3. Still needed: **ask the user before adding it.** Show which existing tokens came closest and why none fits. Once approved, add it to the tokens file with a name for its job and a comment saying why the others don't do.

A value used in one place isn't a reason for a token name like `--card-title-margin`. It's usually a sign that the structure is wrong. When two gaps must match, let them come from **one** value: the same flex container, or `gap: inherit`. A literal that was measured until it looked right will be wrong after the next change.

Delete tokens, sizes and component variants that nothing uses.

## Colour

Each project defines its own palette in its tokens file. Keep the **roles** small and consistent — never carry another project's hex values over by default.

### Accent
One accent family per product, broken into at most four roles:

| Role | Job |
| --- | --- |
| `--accent` | The main action, what's picked, the switch that belongs to the accent |
| `--accent-soft` | Highlight behind words, text selection, a tinted surface |
| `--accent-line` | The accent as a line, ring, caret or link hover (tuned for contrast on the page background) |
| `--on-accent` | Words and icons sitting on `--accent` or `--accent-soft`, meeting 4.5:1 |

Don't invent extra accent shades outside these roles. If a chart or logo needs intermediate steps, define them explicitly with the user.

### Neutrals

| Role | Job |
| --- | --- |
| `--page` | Page background, and what floats over it |
| `--surface` | Sits back: fields, most cards, the row under the pointer |
| `--raised` | Stands out: second buttons, the selected row, hairlines |
| `--muted` | About the text: dates, counts, hints |
| `--text` | Primary text |

- Two surfaces and two texts are enough. A gray in between says nothing new.
- Grays are nearly colourless: a warm gray that turns yellow is wrong.
- Surfaces step up **one at a time**: page, card, control on the card.
- Hover is a solid step to the next surface, not a translucent tint that comes out different on every background.
- Every background token brings its text token. Don't pair them by hand.

Native apps can also rank text by alpha on black or white (e.g. primary plus three steps) — keep those steps in the theme struct, not inline.

### Status

Three roles only, with both light and dark values in the tokens file:

| Role | Job |
| --- | --- |
| `--fresh` | On, done, connected |
| `--attention` | Needs you, warning |
| `--danger` | Failed, destructive, recording |

A chip can sit on a subtle tint of its status colour (e.g. `color-mix(in srgb, var(--fresh) 14%, transparent)`). Status always has words too, never colour alone.

**Check contrast on status text:** many green, amber and red shades fall short of 4.5:1 as small text on light backgrounds or tinted chips. Where they do, keep the words in `--text` and use the status hue for the dot, icon or tint.

### Rules
- Each colour means one thing. Nothing is coloured for decoration.
- Brand colours appear only on the brand's own mark.
- 4.5:1 for all small text, placeholders and disabled labels included.
- If `--accent-line` is under 3:1 on the page background, never let colour be the only cue: pair it with weight, a fill or an underline, and use a higher-contrast focus ring where WCAG AA (3:1) is required.
- Both themes everywhere: overlays, menus, pictures (as light and dark pairs), scrollbars, text selection, the browser's bars.
- `theme-color` and Safari's toolbar match the page in both themes.
- No white flash in the dark: the page's background is inline in the HTML, before any script or stylesheet.
- A landing page may have one theme, if that's the product's look. Then it's a decision, not a leftover.

## Corners, lines, shadows, glass

- Keep a small set of corner tokens named by what a thing is — for example: mark (tags, keys), control (buttons, fields), surface (cards, menus, panels), and full/pill (switches, dots, thin lines). Pick sizes that fit the product's own density and character (ask the user if the project has none yet) rather than reusing one fixed scale across apps.
- Nested corners share a centre: `outer = inner + gap`. Two similar things with different roundness is a bug.
- One hairline weight, one hairline colour.
- Shadows only under what floats, and soft. A heavy shadow was rejected each time. No shadow on translucent glass.
- Glass is nearly solid where words are read. Where the platform has no blur, the surface is solid.

## Starter structure, web and native

Web: use [../assets/tokens.css](../assets/tokens.css) as a **structural template**, fill in the project's own palette, font, scale and corners (ask the user if undecided), and delete what the project doesn't use. Type styles can be consumed as `font: var(--type-body)`, with tracking beside the display/heading styles.

Native: group the same kinds of slots in one theme module (adjust the numbers to match the app):

```rust
pub struct Type;      // 3-4 sizes + weights, named by role
impl Type {
    pub const META: f32 = /* ... */;
    pub const BODY: f32 = /* ... */;
    pub const TITLE: f32 = /* ... */;
    pub const DISPLAY: f32 = /* ... */;
}

pub struct Radius;    // small set of corner roles, matched to the app's density
impl Radius {
    pub const CHIP: f32 = /* ... */;
    pub const CONTROL: f32 = /* ... */;
    pub const CARD: f32 = /* ... */;
    pub const SHEET: f32 = /* ... */;
}

pub struct Metrics;   // shared heights and widths
impl Metrics {
    pub const CONTROL: f32 = /* ... */;
    pub const NAV_ROW: f32 = /* ... */;
    pub const SIDEBAR: f32 = /* ... */;
    pub const PAGE: f32 = /* ... */;
}
```

## Keeping it true with a lint

A rule nobody checks drifts. In a project that will live, add the check to the same command as types and tests. It should fail on, outside the tokens file:

- raw colours (`#hex`, `rgb(`, `hsl(`, `oklch(`), sizes, times and `cubic-bezier(`
- one-off classes in brackets, and classes no token makes
- raw numbers in `style`, `animate`, `transition` and `variants` props, and in `setTimeout`
- direct imports of the motion library outside the folder that names the movements
- more text sizes, grays or spaces than agreed: a test that counts them

In React, do it with the TypeScript parser, and ask Tailwind's own design system which classes exist. `scripts/check-ui.mjs` in this skill is the rough version that works anywhere.
