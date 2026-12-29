# Motion, loading and stability

Whether and how something moves is for the motion skills (`emil-design-eng`, `choreograph`, `gestures`), if installed. This file sets the values and what must stay still.

## Motion values

| Token | Value | For |
| --- | --- | --- |
| `--fast` | 150 ms | Hover, press, fades, tooltips, everything that leaves |
| `--enter` | 240 ms | Menus, popovers, things that appear |
| `--move` | 320 ms | Dialogs, drawers, items changing places |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | The default |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Moving from one place on screen to another |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Drawers and sheets |
| `--rise` | 8px | The furthest something travels to appear |
| `--press-scale` | 0.97 | Press, and the scale things appear from |
| `--stagger` | 30 ms | Between neighbours, six steps at most |

- If the project has its own motion tokens, use those.
- When a motion skill gives a time, take the token whose job matches. 180 ms for a dropdown becomes `--enter`, 200 ms for a tooltip becomes `--fast`.
- Drawers and sheets travel their own size. Colour changes may use plain `ease`, spinners `linear`.
- One spring for everything driven by a finger, without bounce unless the motion skill gives a reason.
- Components name a token. They never write a duration or a curve.
- A landing page may have one slower entrance of its own, once, on load.

## Motion rules

- Things used all day, and anything started from the keyboard, move least or not at all.
- Theme changes and changing numbers don't animate.
- Leaving is quicker than arriving, and goes back the way it came.
- A thing moves in one piece: the words with their card, the icon with its button.
- Direction has meaning: next comes from the right, previous from the left.
- Anything can be interrupted, and continues from where it is.
- What a page opens on is simply there.
- Only `transform` and `opacity`. No animated blur on touch devices.
- Reduced motion keeps fades and drops travel and scale.

## Nothing shifts

- Pictures, embeds, badges and counts have their size before they arrive: `width` and `height`, `aspect-ratio` or a minimum width.
- Typing, picking, opening a description or getting an error doesn't move what's around it.
- `scrollbar-gutter: stable`.
- No change of weight or border width on hover or selection. Change colour, or draw the line with `box-shadow: inset`.
- Check with a hard refresh on a slow network:

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) console.log(e.value, e.sources.map((s) => s.node));
}).observe({ type: "layout-shift", buffered: true });
```

## Loading and waiting

- What a page shows arrives together. No `loading="lazy"` on content in view. Lazy loading is for pictures far down or hidden until asked for, with their place kept.
- Keep the old content until the new is ready.
- Fetch the next thing on intent, when the pointer rests on it.
- The pressed button goes busy at once and says what's happening.
- Progress is real: a count, a size, a time.
- Skeletons only for network waits over 100 ms, the same size as what replaces them. None in a local app.
- Don't poll. React to an event, or wake when something is due. If a timer is the only way, a comment says why.

## What survives a refresh

Scroll position, the open item, the selected tab, filters, panel widths, drafts. Scroll is restored before the first paint.

## Scrolling

- The browser's own scrolling. No smooth-scroll library.
- A scroll area may fade at an edge, only while there's more beyond it.
- A fixed header has a solid background in the page's colour, and a hairline once something is under it.
- `overscroll-behavior: contain` inside an app.
