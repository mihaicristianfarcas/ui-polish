# Motion, scrolling, loading and stability

## Contents
- Nothing shifts
- Loading
- Waiting
- What survives a refresh
- Motion values
- Motion rules
- Entrances
- Scrolling

## Nothing shifts

The most repeated correction of all. Once something is drawn, it stays where it is.

- Pictures, embeds, badges, counts, star numbers and version labels have their size before they arrive: `width` and `height` or `aspect-ratio`, a minimum width, or the value built in at build time.
- Typing, picking an option, opening a description or getting an error doesn't move what's around. Keep the place, or lay all versions in one grid cell.
- `scrollbar-gutter: stable`, so a scrollbar doesn't push the page.
- Viewers have fixed slots for the picture, caption, arrows and count, whatever the picture's shape.
- Weight and border changes on hover or selection shift text. Change colour, or draw the line inside with `box-shadow: inset`.
- Digits that change are tabular.
- Check with a layout-shift observer and a hard refresh, also with a slow network and in the middle of a page:

```js
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) console.log(e.value, e.sources.map((s) => s.node));
}).observe({ type: "layout-shift", buffered: true });
```

## Loading

- What a page shows arrives together: words, fonts and pictures. No `loading="lazy"` on content, no section that pops in while scrolling.
- The one exception is a picture that's hidden until asked for (shown on hover, or in a viewer) and that a phone may never need. It's fetched ahead of the moment, and shown only once it's decoded: never blurry and then sharp.
- Fetch the next thing on intent: when the pointer rests on it, or when the neighbour opens.
- Tabs and main screens stay mounted or are kept ready, so switching is instant.
- Keep the old content until the new is ready. An empty frame in between is a flash.
- A refresh draws from a snapshot first, then updates in place.

## Waiting

- Nothing waits in silence. The button that was pressed goes busy at once, and the words say what's happening.
- Progress is real: a count, a size, a time. Never a made-up step or a bar that only pretends.
- Skeletons only for real waits on a network. They're the real components without words, the same size to the pixel, and they show only after 100 ms, so a quick answer doesn't flash.
- A local app, or anything that answers in a few milliseconds, has no skeletons and no spinners.
- Never poll. Wait on an event, a push, a callback, or wake at the exact time something is due. If a timer is the only way, a comment says why.
- Logs and activity show the newest first.

## What survives a refresh

Scroll position, the open item, the selected tab, filters, panel widths, drafts, the window's size and place. On other devices too, where the product syncs.

Scroll is restored **before the first paint**: no jump from the top, in Safari as well. Back works the same way.

## Motion values

| Movement | Value |
| --- | --- |
| Curve | `cubic-bezier(0.23, 1, 0.32, 1)`. Ease-out always, linear only for a spinner |
| Panels and drawers | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Enter | 240 ms |
| Leave | 150 ms |
| A page or a menu | 140 ms fade, opacity only |
| Press and hover | 140 ms, scale .97 when pressed |
| One thing replacing another in place | 80 ms out, then in |
| Neighbours arriving together | 30 ms apart, six at most, done in under half a second |
| Travel to appear | 8px at most |
| Scale to appear | from .97 |
| A card lifting on hover | 1%, 450 ms in, 200 ms out |
| Cards changing places | about 320 ms, so one can be followed |
| Springs, for what can be interrupted | no bounce. Open .42, close .34, settle .34, glide .28 s |

Components name a movement ("enter", "press", "open"). They never set a duration or a curve.

## Motion rules

- First ask whether it should move at all. Things used all day and from the keyboard move least. Theme switches and changing numbers don't animate: the number is right in the first frame.
- Leaving is quicker than arriving.
- A thing moves in one piece. The words go with their card, the icon with its button.
- Things appear where they belong. Nothing flies across the screen.
- Closing is the opening played back, to the place it came from, whichever way it was opened.
- Direction has meaning. Next comes from the right, previous from the left, also when a carousel wraps around.
- A highlight that moves between options glides. Other things don't share an identity just to look clever.
- A list that filters or sorts slides its items to their new places.
- Anything can be interrupted. Reversed halfway, it starts from where it is now, not from the end.
- Larger things take slightly longer than small ones, up to about twice.
- What a window or page opens on is simply there. It doesn't fade in.
- Only `transform` and `opacity`. Blur is expensive on phones: none on touch. An exception needs a comment.
- Reduced motion: fades stay, travel and scale go.
- The user judges frame by frame. One stale frame, one flash or one trailing edge is a bug. Record it and step through. Judge native apps in a release build.

## Entrances

For a landing page or a personal site, once, on load:

- Each block fades in, rises 8px and loses 2px of blur. 700 ms, `cubic-bezier(0.22, 1, 0.36, 1)`, 60 ms apart.
- The first thing (the name, the headline) is there at once.
- No blur on touch devices. Nothing waits for scrolling, and nothing is invisible without scripts.

App screens don't get this. They fade in whole, in 140 ms.

## Scrolling

- The browser's own scrolling, untouched. No smooth-scroll library, no `scroll-behavior: smooth` in CSS.
- Links inside a page jump. Make them glide only if the user asks for it, and then from a script that respects reduced motion.
- Inside an app, a scroll area fades at an edge, only while there's more beyond that edge, over about 20px, with `mask-image` and its `-webkit-` twin. Nothing important sits under the fade. No such masks on a landing page's hero.
- A header that stays has a solid background in the page's exact colour. A hairline shows once something is under it.
- No pull-to-refresh by accident inside an app: `overscroll-behavior: contain`.
