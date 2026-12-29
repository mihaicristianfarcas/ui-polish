# ui-polish

An agent skill for consistent interfaces, for Claude Code and other agents that read `SKILL.md`. It works in any project: web, native or landing page.

The main rule: things with the same job have the same value, everywhere, and a new value needs a new job. Each kind of value has a limit, such as four text sizes, four spaces and three corner radii.

## Install

```bash
bunx skills add mihaicristianfarcas/ui-polish -g
```

## What's inside

| File | What it has |
| --- | --- |
| [SKILL.md](SKILL.md) | The limits, how to work, the rules, how it combines with other skills, a final checklist |
| [tokens.md](references/tokens.md) | One tokens file, colour roles, pastel tints with a meaning, corners |
| [consolidate.md](references/consolidate.md) | Bringing a project with too many values down to a few |
| [layout-and-type.md](references/layout-and-type.md) | Four spaces, four text sizes, alignment |
| [components.md](references/components.md) | Buttons, fields, menus, cards, states, focus and keyboard |
| [motion-and-loading.md](references/motion-and-loading.md) | Three durations, no layout shift, loading |
| [words.md](references/words.md) | Plain, short interface text |
| [mobile-and-landing.md](references/mobile-and-landing.md) | Phones, landing pages, product pictures |
| [tokens.css](assets/tokens.css) | A template for a project without tokens |

## The checker

```bash
node scripts/check-ui.mjs path/to/src
```

It counts the distinct text sizes, weights, spaces, corners, durations, shadows and colours in use, compares them with the limits, and names the nearest token for each value written in place. It reads CSS, markup, Tailwind classes, inline and React Native styles, and common SwiftUI, Compose and GPUI forms. It needs only Node and changes nothing.

`--limit text=5` changes a limit, `--all` lists everything, and `ui-ok: <why>` in a comment lets a line through.

## Licence

[MIT](LICENSE)
