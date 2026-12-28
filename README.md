# ui-polish

My UI rules as an agent skill, for Claude Code and other agents that read `SKILL.md`. I collected them from the polishing work in my own projects, such as [asides](https://github.com/mihaicristianfarcas/asides), [Helio](https://github.com/mihaicristianfarcas/helio) and [mihaicristian.dev](https://mihaicristian.dev): the commits, the design docs, and everything I kept correcting.

In one line: few values, each with one meaning; nothing on screen that isn't needed; nothing moves that shouldn't.

## Install

```bash
git clone https://github.com/mihaicristianfarcas/ui-polish ~/.claude/skills/ui-polish
```

Claude then uses it for any UI work, or when you type `/ui-polish`. Other agents have their own skills folder: clone it there instead.

## What's inside

| File | What it has |
| --- | --- |
| [SKILL.md](SKILL.md) | How to work, the rules that always hold, and a checklist for the end |
| [tokens.md](references/tokens.md) | One source of truth for every value, colours, corners, and a lint to keep it true |
| [layout-and-type.md](references/layout-and-type.md) | Four distances, four text sizes, and how to measure |
| [components.md](references/components.md) | Buttons, fields, menus, cards, hover, focus and keyboard |
| [motion-and-loading.md](references/motion-and-loading.md) | Movement, scrolling, loading, and no layout shift |
| [words.md](references/words.md) | Commas, no middots, and plain short sentences |
| [mobile-and-landing.md](references/mobile-and-landing.md) | Phones, landing pages and product pictures |
| [decisions.md](references/decisions.md) | Where two rules seem to disagree, and what I've rejected |
| [tokens.css](assets/tokens.css) | A starter token template for a project that has no tokens yet |

## The checker

It finds raw values, middots, capitals, one-off classes and similar in web and Rust UI code. It needs only Node, and it only reads.

```bash
node scripts/check-ui.mjs path/to/src
```

"Fix" lines break a rule, and "Look" lines need your eyes. `ui-ok: <why>` in a comment lets a line through.

## Make it yours

This is my taste, not a standard. Fork it and change whatever you disagree with. The structure — one source of truth, reusing what's there, asking before adding new values — is the useful part.

Notes on your own projects can go in `references/projects.local.md`. The skill reads that file, and git ignores it.

## Licence

[MIT](LICENSE)
