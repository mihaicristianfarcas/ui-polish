# Phones, landing pages and pictures

## Phones and tablets

Design each width, tablets included. The tokens stay the same: on a phone, use a smaller step of the scale and not a new number.

- 44px targets. Extend the hit area, not the look.
- No hover looks. Press feedback is immediate, with `-webkit-tap-highlight-color: transparent`.
- `100dvh`, not `100vh`. Safe areas with `env(safe-area-inset-*)`, also in landscape.
- 16px at least in fields, so Safari doesn't zoom.
- Nothing opens the keyboard by itself. Fields stay above it.
- Main navigation at the bottom. Dialogs become sheets from the bottom.
- One gutter for the page's sides, the same in every section.
- No sideways scroll at 320px. Tables become blocks.
- Phones download only what they show: `srcset` and `sizes`.
- Emulation isn't proof. Say when it wasn't tried on a real device.

`mobile-native` has the exact CSS for most of these.

## Landing pages

- One idea per section, with equal space between sections.
- Header, content and footer have the same width.
- The hero: what it is in plain words, one main button, the real product.
- A download button knows the reader's system. The others are one line of links.
- Short titles without eyebrow labels or numbers.
- Show the product, not drawings of it. No empty cards.
- Numbers have sources. No quotes or logos that weren't given.
- A plain background. A gradient shows no rings or grain, and the header and browser bars match the page.

## Pictures of the product

- Real screenshots at 2x, with `width`, `height` and `alt`.
- A light and a dark one of each, with the same content, size and crop.
- The same backdrop, shape and corner for the whole set.
- Believable sample data, nothing private. Look at each picture at full size before it ships.
- The share image is readable at the size of a chat bubble: name, one line, one picture.
- In videos, everything is loaded before it's seen, and only the subject moves.
