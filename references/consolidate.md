# Bringing a project down to a few values

For a project with too many sizes, spaces, corners, grays or durations. The result is the same interface with fewer values, so it looks calmer and not redesigned.

## 1. Count

Run `scripts/check-ui.mjs <src> --all` and keep the output: it's the "before". For each kind, note the values, how often each is used, and which are tokens.

Also count components: how many kinds of button, card, field, menu and dialog exist, and which are the same thing twice.

## 2. Choose the scale

- Start from the values used most. They are what the product already looks like.
- For each kind, name the jobs first (see the limits in SKILL.md), then give each job one value. Don't start from the numbers.
- Neighbouring steps must be easy to tell apart: text sizes differ by about 1.2 times or more, spaces by about 1.5 times or more. 14 and 15 are the same step.
- Prefer whole pixels, and spaces on a grid of 4.
- If the surface radius equals the control radius plus the tight space, nested corners fit without extra values.

## 3. Map every old value

Make one table, and show it to the user before changing code:

| Kind | Old values (uses) | Becomes |
| --- | --- | --- |
| Text | 12 (4), 13 (31), 14 (52) | small, 14 |
| Text | 15 (8), 16 (60), 17 (2) | body, 16 |
| Corner | 6 (12), 7 (1), 8 (40), 10 (9) | control, 8 |

- Map by job, not only by distance. A 15px button label and a 15px paragraph can go to different styles.
- An old value that has no job is removed, not mapped.
- Say which changes will be visible: anything that moves by more than 2px, and any gray that gets lighter or darker.
- If something truly needs its own value, say why. Expect very few.

Wait for approval. This is the one point where the user decides the look.

## 4. Replace

1. Write the tokens file.
2. Change the shared components first. Most uses disappear with them.
3. Then the pages, one kind of value at a time: text, space, corners, colours, motion. Look at the app after each.
4. Merge components that do the same thing. Move margins from children to their container's `gap`.
5. Delete old tokens, classes and variants that nothing uses. Don't keep aliases such as `--radius-old`.

Do it on a branch, in commits that can be reviewed one kind at a time. Don't mix in new features or a redesign.

## 5. Check

- Count again and show before and after: "text sizes 20 to 4, spaces 40 to 4, corners 19 to 3".
- Compare the main screens before and after, in light and dark. Look for clipped text, wrapped labels and rows that no longer line up.

## 6. Keep it that way

- Put the limits in the project's `AGENTS.md` or design doc: which tokens exist, and that new ones need approval.
- Run a check with the types and tests. `check-ui.mjs` exits with 1 when a limit is passed or a rule is broken.
- With Tailwind v4, turn off the default scales (`--text-*: initial`, `--radius-*: initial`, `--color-*: initial`), so classes outside the tokens don't exist. For spacing, also remove `--spacing`, or numbers such as `p-13` still work.
