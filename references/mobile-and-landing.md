# Phones, landing pages and pictures

## Phones and tablets

Layout is designed at every size, the iPad in between included. It isn't the desktop squeezed.

- Targets of 44px at least. Extend the hit area, not the look.
- No hover looks on touch: they stick. Press feedback is immediate. `-webkit-tap-highlight-color: transparent`, because the press has its own look.
- `100dvh`, never `100vh`. Safe areas with `env(safe-area-inset-*)`, also in landscape.
- Anything typed into is 16px or larger, so Safari doesn't zoom.
- Nothing opens the keyboard by itself. Sheets with a field stay above the keyboard, and the page behind doesn't move.
- App navigation at the bottom, within reach. Dialogs become sheets from the bottom.
- The sides of the page are one token (24, or 16 when tight), equal left and right, and the same on every section.
- Controls that wrap onto more lines align left.
- No sideways scroll at 320px. Long words, URLs and domains break. Titles don't run under icons.
- Dates and counts stay beside their titles. A table becomes blocks rather than breaking words in narrow columns.
- Top and bottom padding are still equal, also at the end of a section and above the footer.
- No pull-to-refresh inside an app. Scrolling areas contain their overscroll.
- Phones download only what they show: `srcset` and `sizes`, and no hover pictures.
- Emulation isn't proof. Say when it wasn't tried on a real device.

`mobile-native` has the exact CSS for most of these.

## Landing pages

- **One idea per section, and each fits one screen** on a desktop, and on a phone where it can. Equal space between all of them.
- Only the most important information. The rest goes in the docs.
- The page's width, the header's and the footer's are the same.
- The hero: what it is, in plain words, one main button, and the real product. It fills the first screen without cutting the picture off oddly.
- The download button knows the reader's system and shows its mark. Other systems are one line of links. On a phone there's nothing to download, so it says so or offers something else.
- Short titles, each understood at a glance. No eyebrow labels above them, no repeated 1, 2, 3 badges.
- Show the product, not drawings of it. No empty cards, no generated illustrations, no icon in a tile on top of every paragraph.
- Claims have numbers, the numbers have sources, and they're true today.
- No quotes or logos that weren't given.
- Links in the footer are few and in plain groups. Mihai's own products credit mihaicristian.dev there.
- The background is plain. If it has a gradient, no rings or grain are visible on a real display, and the header, the page and Safari's bars are the same colour.

## Pictures of the product

- Real screenshots from the real app, at 2x, 2400px wide for full views. With `width`, `height` and `alt`.
- One light and one dark of each, shown with the theme, with the same content, window size and crop.
- The same simple backdrop behind all of them. The plain system wallpaper is fine.
- Sample data only, believable and labelled where it could be mistaken. No private names, paths, addresses or machine names. Look at every picture at full size before it ships.
- Device frames are accurate or left out.
- If a post or project has its own picture, use that. If it has none, show none.
- In a set, all pictures have the same shape and corner, and captions start on one line.
- The share image is readable at the size of a chat bubble: name, one line, one picture.

## Demos and video

- A quiet background, nothing else moving. The pointer moves like a person's.
- The pictures are in their final state before they're seen: no spinners, no half-loaded fonts.
- Sound is judged by ear, by the user.
