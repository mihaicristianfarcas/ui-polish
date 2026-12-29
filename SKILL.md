---
name: ui-polish
description: Rules for consistent, restrained interfaces in any project, web, native or landing page. Use for ANY UI work - building a screen or component, restyling, fixing spacing, type, colour or alignment, writing interface text, adding hover, motion, loading or empty states, setting up design tokens, or reviewing what exists - even when only a small visual tweak is asked for. Use it too when an interface has collected too many font sizes, margins, corner radii, grays or durations and needs to come down to a few. Sets a hard limit for each kind of value, one tokens file, one component per thing, colours that each mean something, no layout shift, calm motion and plain words, with a script that counts the values in use. Works alongside rethink-ui, prototype, anti-slop, emil-design-eng and the other design and motion skills by deciding which values they may use.
---

# UI polish

## The main rule: consistency

**Things with the same job have the same value, everywhere. A new value needs a new job.**

Interfaces drift because each change picks a number that looks right where it stands. After a while there are 20 font sizes, 40 margins and 19 corner radii. So never pick a number. Name the job, then use the value that job already has.

### Limits

For the whole product, not for each page:

| Kind | At most | Jobs |
| --- | --- | --- |
| Text sizes | 4 | title, heading, body, small |
| Font weights | 3 | text 400, label 500, title 600 |
| Font families | 2 | one for everything, one mono for code only |
| Spaces | 4 | tight, group, inside, apart |
| Corner radii | 3, and full | mark, control, surface |
| Control heights | 2 | normal, small |
| Icon sizes | 2 | normal, small |
| Neutrals | 5 | page, surface, raised, muted, text |
| Accent | 1 family | fill, soft, line, text on it |
| Status colours | 3 | done, attention, danger |
| Pastel tints | 6 | one meaning each, only if needed |
| Shadows | 2 | menus, dialogs |
| Durations | 3 | fast, enter, move |
| Curves | 3 | out, in-out, drawer |

- Fewer is better. A limit is not a target.
- If the project's tokens file already sets other numbers on purpose, follow it. If it has simply grown past these limits, say so and offer to consolidate.
- Landing pages may add one display text size and one section space. Nothing else.

## Which instruction wins

1. What the user asks for now.
2. The project's own rules: `AGENTS.md`, `CLAUDE.md`, a design doc, its tokens file.
3. This skill.
4. Other design skills.

Each project keeps its own palette, font, scale and corners. Never carry one project's look into another.

## How to work

1. **Count.** Run `node <this skill's folder>/scripts/check-ui.mjs <src>`. It lists every text size, space, radius, duration and colour in use, and how often.
2. **Find the source of truth**: `tokens.*`, `theme.*`, `:root`, a Tailwind `@theme`, a `Theme` struct, the shared components. If there is none, agree on palette, font, scale and corners with the user, then create it from [assets/tokens.css](assets/tokens.css).
3. **Reuse.** For each value you're about to write, name its job and take that token. If the value you had in mind is close to a token, the token is right. For each element, look for the component that already does it.
4. **Ask before adding.** If no token has that job, show the closest ones, say why they don't fit, and ask. The one exception is a pastel tint, see Colour.
5. **Fix the cause, everywhere.** Correct the token, the container or the shared component, never one instance with a measured number. Then fix the same defect in the rest of the app.
6. **Check** with the list at the end.

If the count is over the limits and the task is to clean up, follow [references/consolidate.md](references/consolidate.md). If the task is something else, don't make it worse: use the nearest existing tokens, and report the count.

Read the reference for what you touch. For a new screen or a full polish pass, read them all.

| Touching | Read |
| --- | --- |
| Tokens, colours, tints, corners, a new project's setup | [references/tokens.md](references/tokens.md) |
| Too many values, an inconsistent project | [references/consolidate.md](references/consolidate.md) |
| Spacing, alignment, type, page structure | [references/layout-and-type.md](references/layout-and-type.md) |
| Buttons, fields, menus, rows, cards, hover, focus, keyboard, states | [references/components.md](references/components.md) |
| Motion, scrolling, loading, layout shift | [references/motion-and-loading.md](references/motion-and-loading.md) |
| Any words in the interface | [references/words.md](references/words.md) |
| Phones, landing pages, product pictures | [references/mobile-and-landing.md](references/mobile-and-landing.md) |

## Rules

### Values
- Every value lives in one tokens file. Outside it there is no hex, px, ms or `p-[13px]`.
- A token is named for its job (`--space-group`), not for its look (`--gray-3`), its size (`--space-16`) or its place (`--card-title-margin`).
- Two tokens with the same job are one token. Merge them.

### Type
- A style sets size, line height, tracking and weight together. Use the style, never the parts.
- The same kind of text looks the same on every page: all titles, all labels, all descriptions, all links.
- To rank text, change its colour (text or muted), its weight or the space around it. Don't add a size.
- 16px at least for body text on the web, and for anything typed into on a touchscreen.

### Space
- Choose by how two things relate: **tight** inside a control or between a name and its detail, **group** for things that belong together, **inside** for a card's padding and the gap between cards, **apart** between parts of a page.
- The container sets the gap. A component has no outer margin.
- Gaps of one kind are equal: top and bottom, left and right, first and last, on every page.
- Left edges line up from header to footer.

### Colour
- Every colour has one meaning, and each meaning has one colour. If you can't say what a colour tells the reader, use a neutral.
- One accent family for the main action and what is selected. Green, amber and red only for status.
- **Pastel tints of other hues are allowed when they carry information**: categories, tags, people, calendars, chart series. You may add one without asking if it follows the recipe in [references/tokens.md](references/tokens.md), is named for its meaning (`--tint-design`, not `--tint-purple`), and you say so in your reply. Same meaning, same tint on every screen.
- Never a tint for decoration, to fill an empty area or to tell cards apart that don't differ.
- Colour is never the only sign. A word or an icon says the same.
- 4.5:1 contrast for text, in light and dark.

### Corners, lines, shadows
- A radius follows what the thing is: mark (tags, keys), control (buttons, fields), surface (cards, menus, dialogs), full (switches, avatars, dots).
- Nested corners share a centre: outer radius = inner radius + the gap between them.
- One hairline weight and colour, only between rows of a list or around a field or card. Between sections, use space.
- Shadows only under what floats.

### Components
- One thing is one component. If it exists twice, delete one.
- Everything on a row has the same height: field, button, select, icon button.
- One accent button on a page. The rest are quiet.
- Every control has all its states, and they look the same across controls: hover, press, focus, selected, disabled, busy, error.

### Stability and motion
- Nothing shifts when content loads, when typing, picking or refreshing. Late content has its place kept.
- Motion uses the three durations and the project's curves. Only `transform` and `opacity`, with reduced motion handled.
- Hover changes colour only.

### Words
- Short, plain sentences in the reader's words. Sentence case. No slogans.
- Commas between facts, parentheses for a status. No middots, bullets or bars between words.
- One name for one thing. Nothing said twice.

### Don't use
Eyebrow labels, ALL CAPS, monospace outside code, arrows or chevrons on buttons and links, underlines on standalone links, rules between sections, cards inside cards, icon tiles, decorative illustrations, gradient blobs, sparkles, badges for normal states, heavy shadows, yellowish grays, smooth-scroll libraries, fake progress.

## With other skills

The other skills decide what to build and how it behaves. This one decides which values it uses. When another skill gives a number, find the token with that job, or the nearest one, and use it. Don't copy the number in.

| Skill | It decides | This skill adds |
| --- | --- | --- |
| `rethink-ui` | The idea, the stages, the prototype | In stages 1 to 4 a prototype may try new values, in its own file. At stage 5 every value becomes an existing token, or is proposed to the user as a new one |
| `prototype` | How variants differ | Variants use the project's tokens and differ in structure. The variant picker keeps its own spec and is not judged by these rules |
| `ui-research` | What good products do | Take the behaviour. Translate measured sizes and times to the project's tokens |
| `anti-slop` | What reads as generated | Both apply. The stricter rule wins |
| `emil-design-eng`, `animate`, `choreograph` | Whether something moves, which properties, the order, how it exits | The time and curve are one of the motion tokens. Hover stays colour only |
| `gestures`, `apple-design`, `animate-expo` | Tracking, springs, momentum, materials | One shared spring. Colours, type, corners and spaces from the tokens |
| `improve-animations`, `review-animations` | What is wrong with existing motion | Fixes reuse the motion tokens and add no new ones |
| `pick-ui-library` | Which library | Its default theme is replaced by the project's tokens before it ships |
| `fix-layout-shift`, `mobile-native`, `break-ui` | How to find and fix those problems | The fix uses tokens and shared components |
| `learn-taste` | How to record a correction | A rule for one project goes in that project. A rule for all of them can go here |

If a skill isn't installed, the rules here are enough on their own.

## Before saying it's done

```bash
node <this skill's folder>/scripts/check-ui.mjs <src> [--tokens <file or folder>] [--limit text=5] [--all]
```

It only reads. It compares the values in use with the limits, suggests the nearest token for raw values, and lists broken rules. A deliberate exception gets `ui-ok: <why>` in a comment on that line or the one above. Judge what your change touches, and mention older problems without fixing them unasked. If the project has its own design check, run that too.

Then look at the running app:

- [ ] The change added no new value, or the user approved it and it's in the tokens file. No count went up.
- [ ] The same thing is the same component, size, colour and name as on the other pages.
- [ ] Every colour that isn't a neutral has a meaning you can name.
- [ ] Equal gaps are equal, controls on a row have one height, left edges line up.
- [ ] Light and dark, at 1440, tablet and 390 wide. Nothing cut off, no sideways scroll.
- [ ] Long names, zero items, huge counts, missing pictures.
- [ ] Nothing moves on load, refresh, typing or picking.
- [ ] Hover, press, focus, selected, disabled, busy, empty and error all exist.
- [ ] Keyboard only: reach it, use it, Esc out, and focus comes back.
- [ ] Every word is needed, true and said once.

Report what you checked and what you didn't. If you haven't seen it running, say so.
