---
name: ui-polish
description: Mihai's UI rules, gathered from polishing work in real projects. Use for ANY UI work in any project, web, native (GPUI, SwiftUI) or landing page - building a screen or component, restyling, fixing spacing, type, colour or alignment, writing interface text, adding hover, motion, loading or empty states, setting up design tokens, or reviewing and polishing what exists. Covers a centralized design system as the single source of truth, reusing existing tokens and asking before adding new ones, 3-4 text sizes, a few named distances, a restrained palette, commas instead of middots, no layout shift, calm hover and motion, and a final checklist with a script that finds violations. Use it even when only a small visual tweak is asked for.
---

# UI polish

How Mihai wants interfaces to look, read and behave. The rules come from what they corrected, removed or wrote down in their own projects.

The taste in one line: **few values, each with one meaning; nothing on screen that isn't needed; nothing moves that shouldn't.**

## Order of authority

1. What the user says now.
2. The project's own rules: `AGENTS.md`, `CLAUDE.md`, its design doc, its tokens file.
3. This skill.
4. Other design skills and general good practice.

Every project has its own look — palette, font, scale and corners — kept in its own tokens file. This skill governs the **structure**: few values, named by job, in one place, reused everywhere. Never force one project's look onto another.

## How to work

1. **Find the source of truth.** Look for `tokens.*`, `theme.*`, `:root`, a `Theme` struct, a design doc, and the shared components. Read them before writing anything. If there's none yet, agree on the project's palette, font, scale and corners with the user, then create one using [assets/tokens.css](assets/tokens.css) and [references/tokens.md](references/tokens.md) as a structural template.
2. **Look for the component that already exists.** The same thing is the same component everywhere. If the user points at a part of the app as the example, reuse that exact part, don't design a variation of it.
3. **Reuse existing tokens and components.** Read the reference for what you're touching (table below). Do not invent new colours, sizes, spaces, corners or durations on your own — if nothing existing fits, **ask the user first** before adding a new token.
4. **Fix the cause, everywhere.** A wrong gap is fixed in the container or the token, never with a measured number on one element. Then look for the same defect in the rest of the app and fix it there too.
5. **Check it**: run the script, then go through the checklist at the end.

When a visual choice is open and the project doesn't answer it — including adding a new token or choosing a new project's palette, font or corner radius — ask. When a structural rule is answered here, don't ask, just do it. A redesign changes structure people can see, not only token values.

| Touching | Read |
| --- | --- |
| Tokens, colours, themes, a new project's setup, a design lint | [references/tokens.md](references/tokens.md) |
| Spacing, alignment, type, page structure | [references/layout-and-type.md](references/layout-and-type.md) |
| Buttons, fields, menus, rows, cards, sheets, hover, focus, keyboard | [references/components.md](references/components.md) |
| Animation, transitions, scrolling, loading, skeletons, layout shift | [references/motion-and-loading.md](references/motion-and-loading.md) |
| Any words in the interface | [references/words.md](references/words.md) |
| Phones, tablets, touch, landing pages, screenshots, product pictures | [references/mobile-and-landing.md](references/mobile-and-landing.md) |
| Two rules that seem to disagree, or an idea that may have been rejected before | [references/decisions.md](references/decisions.md) |

A whole new screen or a full polish pass touches all of them: read them all. If `references/projects.local.md` exists, it has notes on the user's own projects: read it when working in one of them.

## The rules that always hold

### One source of truth
- Every colour, size, space, font, corner, shadow, layer, duration and curve is set in **one file**. Nothing outside it holds a raw value: no hex, no px, no ms, no `p-[13px]`.
- Names say what a value is **for**, not what it looks like. Always reuse the existing token with the same job.
- **Ask before adding.** Never introduce a new colour, text size, spacing step, corner radius, shadow or duration on your own. If no existing token fits, ask the user first, explain why existing ones fall short, and document the reason in a comment once approved.
- As few as possible. A shade, size or radius almost like another is noise.
- No hardcoded number where a shared `gap` or structure can do it.

### Type
- **Three or four text sizes, and no others.** Each style sets size, line height, tracking and weight together.
- One font family, plus a mono for code only. Weights 400, 500 and 600, bold almost never.
- The same kind of thing has the same size, weight and colour everywhere: all titles, all descriptions, all labels, all links.
- Rank with text colour against muted and with space, not with ever more sizes.
- Easily readable: larger rather than smaller, and 16px at least in a web app and in anything typed into on a touchscreen.

### Space
- **A few distances, each meaning one relation**, chosen by how two things relate and never by eye (for example: tight inside a control, group for what belongs together, inside around/between cards, apart between parts of a page).
- The container sets the gap. Children have no margins of their own.
- The user measures from **ink to ink** with a ruler on the screen, and sees 2px. Equal gaps are equal on the glyphs, not only in the CSS.
- Top padding equals bottom padding. Left edges line up from header to footer.

### Colour
- Neutrals plus **one accent family**, each shade named for its job (fill, soft highlight, line/ring, text on accent). Green, amber/orange and red only for status. Each colour means one thing.
- Grays are few and nearly colourless (two surfaces above the page and two text levels are usually enough). A warm gray that turns yellow is wrong.
- Light and dark are both finished work, and both meet 4.5:1 for text. Check contrast on status colours and accent lines too: see tokens.md.

### Words
- **No middots (`·`) and no bullets between words. Use commas**, or parentheses for a status.
- No arrows or chevrons as decoration on buttons and links. No ALL CAPS.
- Short, plain sentences in the reader's own words. No slogans, no wordplay, nothing that sounds written by an AI.
- Nothing said twice, and nothing the screen already shows.

### Restraint
- The least chrome that works. Details show when asked for.
- **No horizontal rules between sections**, under titles or in dialogs: space does that. Hairlines only between rows of a real list or around a field or card.
- No decorative illustrations, icon tiles, gradient blobs, sparkles, badges or cards that hold nothing.
- One main action per page in the accent. Everything else is quiet.

### Controls
- Everything on one row has exactly the same height: field, button, select, stepper, mic, key badge.
- Few corner sizes, chosen by what a thing is and kept in the tokens file. Nested corners follow each other: outer = inner + the gap. No circle inside a circle.
- Selected is stronger than hover. Menus are as wide as their button.

### Stability
- **No layout shift, ever.** Anything that arrives late has its place kept. Nothing moves when typed in, picked or refreshed.
- What a page shows arrives together. No lazy loading of content, no blurry-then-sharp, no flash of white in the dark.
- State survives a refresh: scroll position, open item, panel widths, drafts.
- Never poll. React to the event, or wake at the exact time something is due.

### Motion
- Quick, ease-out, small: 240 ms in, 150 ms out, 8px at most. It leaves quicker than it arrives.
- A thing moves in one piece, appears where it belongs, and closes the way it opened.
- Only `transform` and `opacity`. Reduced motion keeps fades and drops travel.
- Hover is calm: the colour changes on the thing itself. Nothing slides, fills in or grows an underline.

### Reach
- Everything clickable works from the keyboard, in reading order. The focus ring shows only after a key moved the focus.
- 44px targets on touch. No hover looks there, no sideways scroll, no keyboard opening by itself.

## Other skills

Use them for depth. This one decides where they differ.

- `animate`, `review-animations`, `animation-performance` for building and judging motion.
- `mobile-native` for phone fixes, `break-ui` for worst-case data, `web-design-guidelines` for an accessibility review.
- `visual-pr` when the work becomes a pull request, `prototype` when the user wants to compare versions.

## Before saying it's done

Run the checker on the UI source. It only reads:

```bash
node <this skill's folder>/scripts/check-ui.mjs <src> [--tokens <token file>] [--all]
```

"Fix" lines break a rule. "Look" lines need eyes. A deliberate exception gets `ui-ok: <why>` in a comment on that line or the one above. Judge only what your change touches; mention older problems, don't rewrite the project unasked. If the project has its own design check, run that too.

Then, from the running app where you're able and allowed to look at it:

- [ ] No new text size, space, colour, corner or duration was added without asking the user first and placing it in the tokens file.
- [ ] Same kind of thing, same component, size, colour and name, here and on the other pages.
- [ ] Equal gaps measured ink to ink. Controls on a row have equal heights. Left edges line up.
- [ ] Light and dark. Wide desktop (1440), tablet, phone (390). Nothing cut off, no sideways scroll.
- [ ] Longest and emptiest data: long names and URLs, zero items, huge counts, missing pictures.
- [ ] Nothing moves on load, refresh, typing, picking or opening. No white flash.
- [ ] Hover, press, focus, selected, disabled, busy, empty and error all exist and look like the rest of the app.
- [ ] Keyboard only: reach it, use it, Esc out of it, and focus comes back.
- [ ] Every word read once more: commas and no middots, short, true, nothing repeated.
- [ ] Anything that can be deleted is deleted.
- [ ] Web: Safari as well as Chromium, and no console errors.

Report what was checked and what wasn't. If the look wasn't seen, say so and name the spots worth a look. Some projects keep visual checks for the user: follow that, and never take over their screen.

## Keeping this skill current

When the user corrects something visual in a way that would hold in other projects too, offer to add it here: the rule in the matching reference, and in this file only if it always holds. If it replaces an older rule, change that rule, don't add a second one.
