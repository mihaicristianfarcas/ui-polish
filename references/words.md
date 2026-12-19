# Words in the interface

## Punctuation

- **Never a middot (`·`), a bullet or a vertical bar between words.** Commas: "3 posts, 2 days ago". A status goes in parentheses: "Ready (2 devices)".
- This also holds for page titles, alt text, tooltips, generated text and what a model writes into the interface. Put it in the model's prompt and clean it on the way in. Two nearby facts can also simply be two lines.
- No `->` and no arrows in sentences. Say "Settings, then Privacy", or link to it.
- "…" only for text that's cut off or for something in progress.

## Voice

- Plain, short sentences. The reader's words, not the code's.
- No slogans, taglines, wordplay or three-part rhythms. If it sounds like an advert or an AI, cut it. "Cringe" is the word the user has for it.
- In longer texts, sentences vary in length.
- Personal pages are written in the first person.
- A claim is true and was checked. Numbers have a source. Sample data says "Sample".

## Names and labels

- One name for one thing, in every menu, toolbar, title, shortcut list and doc.
- Sentence case everywhere, unless a product's own name is written another way.
- A title is understood in one glimpse. Descriptions take two lines at most.
- A button says what will happen, with a verb.
- Every setting says in one line what it does, not what it's called again.
- No cryptic abbreviations. A number has its name and unit: "Protein 31 g". "0", not "0.0".

## Cutting

- Don't repeat what's on the screen: the page's title in its first line, "Selected" on the selected one, a badge that says what the section says.
- Don't number things that already have an icon or an order nobody needs.
- No label for what explains itself.
- If a sentence can go and nobody would ask, it goes. Details belong in the docs or behind a press.

## Errors

One short sentence for what happened, one for what to do: "The computer didn't answer. Check that it's on, then try again." No logs, no codes alone.

## Text from elsewhere

- Never show raw Markdown, HTML entities or escape codes. Render it or strip it.
- Cut between words, with "…".
- No private details in demos or pictures: names, e-mails, paths, machine names, tokens.

## Examples

| No | Yes |
| --- | --- |
| `Blog post · 4 min · Draft` | Blog post, 4 min (draft) |
| `GET STARTED →` | Get started |
| Streaming, reimagined. | Play your PC's games on your Mac. |
| Error: ECONNREFUSED 127.0.0.1:4000 | The server isn't running. Start it and try again. |
| P 31 · C 40 · F 12 | Protein 31 g, carbs 40 g, fat 12 g |
| Enable notifications: Enables notifications. | Notifications: a message when an export is done. |
