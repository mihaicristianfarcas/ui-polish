# Rules that seem to disagree, and what was rejected

## When two rules seem to disagree

The newer or more general decision, already worked out:

| Question | Answer |
| --- | --- |
| Small and dense, or larger text? | Larger and easy to read on the web. Native desktop apps keep the platform's 13 |
| Smooth scrolling? | No. Native scrolling, and links jump. A glide only when asked for on that page |
| Skeletons? | Only for real waits on a network, after 100 ms, at the exact size. Never in a local app |
| Lazy loading? | No, except for pictures hidden until asked for |
| Underlined links? | Not on links that stand alone: medium weight, accent colour on hover. Inside running text a faint one is fine |
| Centred or left? | Left, and the same through a whole set |
| Fading edges? | In an app's scroll areas, only while there's more. Not over a landing page's hero |
| Hairlines? | Between rows of a list and around fields and cards. Not between sections |
| Buttons as pills? | Follow the project's control radius token. Don't mix pills and rounded buttons unless pills have one distinct job |
| Must all spacing be equal? | All spacing with the same meaning is equal. Different meanings may differ |
| Optical corrections? | After the structure is right, for one glyph, with a comment. Never a pile of them |
| A light theme only? | Fine for a landing page that decided so. Apps have both |
| Animate more? | Less. If nobody would miss it, leave it out |

## What was rejected, so it isn't proposed again

Middots. ALL CAPS labels. Monospace body text. Underlines on standalone links, corner arrows and chevrons on links and buttons. Rules between sections. Grey cards on grey cards. Yellowish warm grays. Heavy shadows. Blobs, visible grain and rings in gradients. Icon tiles above titles. Content centred in an empty window. Drawn decorative illustrations. AI assistant cards with sparkles. Slogans. Smooth-scroll libraries. Fake search fields that open a dialog. Fields that scroll inside themselves. Skeletons in an instant app. Numbers hardcoded until they looked right.
