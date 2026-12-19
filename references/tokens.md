# Tokens, colour and the single source of truth

## Contents
- Where the values live
- Adding a token
- Colour
- Corners, lines, shadows, glass
- Starter values, web and native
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

1. Say what the value is for. Is there a token with that job? Use it, even if it's 2px away from what you had in mind.
2. No? Is the thing itself needed, or is it a variant nobody asked for?
3. Still needed: add it with a name for its job and a comment saying why the others don't do.

A value used in one place isn't a reason for a token name like `--card-title-margin`. It's usually a sign that the structure is wrong. When two gaps must match, let them come from **one** value: the same flex container, or `gap: inherit`. A literal that was measured until it looked right will be wrong after the next change.

Delete tokens, sizes and component variants that nothing uses.

## Colour

### The blues
The same family in all of Mihai's products. There's no fifth blue beyond these and the ink.

| Value | Job |
| --- | --- |
| `#c2d6f6` | The main action, what's picked, the switch that belongs to the accent |
| `#d1dff6` | Highlight behind words, text selection, a surface that's "yours" |
| `#92b6f0` | The accent as a line, ring, caret or link hover **on white**, where the softer ones vanish |
| `#16213a` | Words and icons on any of them. Never white on soft blue |
| `#b2cbf2`, `#a0bff0` | Only steps inside a chart or the logo, never in interface controls |

On dark, `#c2d6f6` or `#d1dff6` also does the lines and the hover.

### Neutrals

| Job | Light | Dark |
| --- | --- | --- |
| Page, and what floats over it | `#ffffff` | `#1d1c1a` |
| Sits back: fields, most cards, the row under the pointer | `#f4f4f6` | `#302f2d` |
| Stands out: second buttons, the selected row, hairlines | `#e4e4e8` | `#42413f` |
| About the text | `#5c5c64` | `#b0b0ae` |
| Text | `#111113` | `#edebe7` |

- Two surfaces and two texts are enough. A gray in between says nothing new.
- Prefer lighter grays. Dark ones are almost colourless: a light warm gray turns yellow, and was rejected for it.
- Surfaces step up **one at a time**: page, card, control on the card.
- Hover is a solid step to the next surface, not a translucent tint that comes out different on every background.
- Every background token brings its text token. Don't pair them by hand.

Native text ranks by alpha on black or white: primary, then about .62, .42, .26 in the dark and .58, .45, .26 in the light.

### Status

| | Light | Dark |
| --- | --- | --- |
| Fresh: on, done, connected | `#248a3d` | `#34c759` |
| Attention: needs you | `#b26a00` | `#f5a623` |
| Danger: failed, destructive, recording | `#d70015` | `#f5453a` |

A chip is the colour's own words on a 14% tint of it: `color-mix(in srgb, var(--fresh) 14%, transparent)`. Status always has words too, never colour alone.

**These fall short of 4.5:1 as small words** (measured): light green is 4.4 on white and 3.7 on its chip, light orange 4.2 and 3.6, light red 5.4 and 4.2, dark red 4.7 and 4.0. The other dark ones pass. In new work, put the words in the text colour and keep the hue for the dot, the icon or the tint. In an existing project keep its chips, and say so if contrast is part of the task.

### Rules
- Each colour means one thing. Nothing is coloured for decoration.
- Brand colours appear only on the brand's own mark.
- 4.5:1 for all small text, placeholders and disabled labels included.
- `#92b6f0` is only 2:1 on white, so it's never the only sign of something there. A link is also medium weight, what's picked also has its fill. Where a product must pass WCAG AA (3:1), draw the focus ring in the text colour in light.
- Both themes everywhere: overlays, menus, pictures (as light and dark pairs), scrollbars, text selection, the browser's bars.
- `theme-color` and Safari's toolbar match the page in both themes.
- No white flash in the dark: the page's background is inline in the HTML, before any script or stylesheet.
- A landing page may have one theme, if that's the product's look. Then it's a decision, not a leftover.

## Corners, lines, shadows, glass

- Three corners by what a thing is: mark 8, control 16, surface 24. Round only for switches, dots and thin lines. Native: chip 5, control 6, row 7, card 10, panel 12, sheet 14.
- Nested corners share a centre: outer = inner + the gap (16 + 8 = 24). Two similar things with different roundness is a bug, and a big one.
- One hairline weight, one hairline colour.
- Shadows only under what floats, and soft. A heavy shadow was rejected each time. No shadow on translucent glass.
- Glass is nearly solid where words are read. Where the platform has no blur, the surface is solid.

## Starter values, web and native

Web: copy [../assets/tokens.css](../assets/tokens.css) and delete what the project doesn't use. Its type styles are used as `font: var(--type-body)`, with tracking beside the two large ones.

Native, for a dense desktop app (points):

```rust
pub struct Type;      // four sizes
impl Type {
    pub const META: f32 = 11.0;     // details, dates
    pub const BODY: f32 = 13.0;     // everything else
    pub const TITLE: f32 = 15.0;    // sheet and section titles
    pub const DISPLAY: f32 = 22.0;  // the page's title
}                     // 400 text, 500 controls and row names, 600 titles

pub struct Radius;
impl Radius {
    pub const CHIP: f32 = 5.0;
    pub const CONTROL: f32 = 6.0;
    pub const ROW: f32 = 7.0;
    pub const CARD: f32 = 10.0;
    pub const PANEL: f32 = 12.0;
    pub const SHEET: f32 = 14.0;
}

pub struct Metrics;
impl Metrics {
    pub const CONTROL: f32 = 26.0;       // every control on a row
    pub const NAV_ROW: f32 = 28.0;
    pub const SETTINGS_ROW: f32 = 50.0;
    pub const SIDEBAR: f32 = 216.0;
    pub const PAGE: f32 = 700.0;         // the widest a page's content gets
    pub const EDGE_FADE: f32 = 20.0;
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
