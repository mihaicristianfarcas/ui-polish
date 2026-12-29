#!/usr/bin/env node
/**
 * Counts the distinct text sizes, weights, spaces, corners, durations, shadows and colours a UI uses,
 * compares them with the limits, and lists broken rules. Read-only, no dependencies.
 *
 *   node check-ui.mjs [paths...] [--tokens <file or folder>]... [--limit <kind>=<n>]... [--all]
 *
 * Reads CSS, HTML, JSX, Vue, Svelte, Astro, Tailwind classes, inline and React Native styles, and the
 * common forms in SwiftUI, Compose and GPUI. It matches text and doesn't run the code, so values
 * computed at run time are missed.
 *
 * Raw values are fine in custom properties (`--x: …`), in files named tokens.* or theme.*, and in
 * --tokens. `ui-ok: <why>` in a comment on a line, or on the line above it, skips that line.
 * Exits with 1 when a limit is passed or there is something to fix, 2 when it can't run.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative, resolve, sep } from "node:path";

const KINDS = {
  text: { title: "Text sizes", limit: 4, unit: "px", tokens: /^--(text|type|font-size|fs|size-text)\b/ },
  weight: { title: "Font weights", limit: 3, unit: "", tokens: /^--(font-)?weight\b/ },
  space: { title: "Spaces", limit: 4, unit: "px", tokens: /^--(space|spacing|gap|gutter)\b/ },
  radius: { title: "Corner radii (without full)", limit: 3, unit: "px", tokens: /^--(radius|corner|rounded)\b/ },
  time: { title: "Durations", limit: 3, unit: "ms", tokens: /^--(duration|time|fast|enter|exit|move|press|motion)\b/ },
  shadow: { title: "Shadows", limit: 2, unit: "", tokens: /^--shadow\b/ },
  color: { title: "Colours", limit: 13, unit: "", tokens: /^--color\b/ },
};

const paths = [];
const tokenPaths = [];
let all = false;
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--tokens") tokenPaths.push(resolve(args[++i] ?? fail("--tokens needs a path.")));
  else if (args[i] === "--limit") {
    const [, kind, n] = /^(\w+)=(\d+)$/.exec(args[++i] ?? "") ?? [];
    if (!KINDS[kind]) fail(`--limit needs <kind>=<n>, with one of: ${Object.keys(KINDS).join(", ")}.`);
    KINDS[kind].limit = Number(n);
  } else if (args[i] === "--all") all = true;
  else if (args[i].startsWith("--")) fail(`Unknown option ${args[i]}.`);
  else paths.push(resolve(args[i]));
}
if (paths.length === 0) paths.push(process.cwd());

function fail(message) {
  console.error(message);
  process.exit(2);
}

// ── Files ──

const STYLES = new Set([".css", ".scss", ".less"]);
const MARKUP = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro"]);
const CODE = new Set([".js", ".mjs", ".ts", ".rs", ".swift", ".kt"]);
const SKIP = new Set(["node_modules", "target", "dist", "build", "out", "coverage", "vendor", "public", "Pods", "DerivedData", "test", "tests", "__tests__", "scripts", "examples", "benches"]);

const TOKEN_FILE = /^(design-?)?(tokens|theme)(\.generated)?\.\w+$/i;
const files = [];
function collect(path, given = false) {
  let stat;
  try {
    stat = statSync(path);
  } catch {
    if (given) fail(`No such path: ${path}`);
    return;
  }
  if (stat.isDirectory()) {
    if (!given && (SKIP.has(basename(path)) || basename(path).startsWith("."))) return;
    for (const name of readdirSync(path).sort()) collect(join(path, name));
    return;
  }
  const ext = extname(path);
  if (!STYLES.has(ext) && !MARKUP.has(ext) && !CODE.has(ext)) return;
  if (!given && !TOKEN_FILE.test(basename(path)) && (/\.(test|spec|min|d|generated|config)\.\w+$/.test(path) || /(^|_)tests?\.rs$|Tests?\.(swift|kt)$/.test(path))) return;
  files.push(path);
}
paths.forEach((path) => collect(path, true));
const asked = new Set(files);
tokenPaths.forEach((path) => collect(path, true)); // read for their definitions
const seen = [...new Set(files)];

const isTokenFile = (path) =>
  tokenPaths.some((token) => path === token || path.startsWith(token + sep)) || TOKEN_FILE.test(basename(path));

const blank = (match) => match.replace(/[^\n]/g, " ");
/** Comments blanked out, line breaks kept, so line numbers hold. */
function withoutComments(source, ext) {
  let text = source.replace(/<!--[\s\S]*?-->/g, blank);
  text = text.replace(/(^|[\s{(;,>])\/\*[\s\S]*?\*\//gm, blank);
  if (ext !== ".css") text = text.replace(/(^|[\s;{}])\/\/.*$/gm, blank);
  return text;
}

const docs = seen.map((path) => {
  const source = readFileSync(path, "utf8");
  const ext = extname(path);
  const text = withoutComments(source, ext);
  const given = source.split("\n");
  const ok = given.map((line, i) => /ui-ok:\s*\S/.test(line) || /ui-ok:\s*\S/.test(given[i - 1] ?? ""));
  // CSS inside markup is read as CSS.
  let css = STYLES.has(ext) ? text : "";
  let rest = STYLES.has(ext) ? "" : text;
  if (MARKUP.has(ext)) {
    css = text.replace(/[\s\S]*?(<style\b[^>]*>|$)([\s\S]*?)(<\/style>|$)/gi, (m, open, body, close) => blank(m.slice(0, m.length - body.length - close.length)) + body + blank(close));
    rest = text.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, blank);
  }
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text[i] === "\n") starts.push(i + 1);
  const lineAt = (index) => {
    let low = 0, high = starts.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (starts[mid] <= index) low = mid;
      else high = mid - 1;
    }
    return low;
  };
  return { path, ext, given, ok, css, rest, lineAt, tokenFile: isTokenFile(path), name: relative(process.cwd(), path) || path };
});

// ── Values ──

/** Custom properties, first definition wins, so a dark value doesn't count as a second one. */
const props = new Map();
for (const doc of docs) for (const [, name, value] of doc.css.matchAll(/(?<![\w-])(--[\w-]+)\s*:\s*([^;{}]+)/g)) if (!props.has(name)) props.set(name, value.trim());

function expand(value, depth = 0) {
  if (depth > 8) return value;
  return value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (whole, name, fallback) =>
    props.has(name) ? expand(props.get(name), depth + 1) : fallback ? expand(fallback, depth + 1) : whole);
}
const round = (n) => Math.round(n * 100) / 100;
function px(text) {
  const [, n, unit] = /^(-?\d*\.?\d+)(px|rem|pt|dp|sp)?$/.exec(text.trim()) ?? [];
  if (n === undefined || (!unit && Number(n) !== 0)) return null;
  return round(Math.abs(Number(n)) * (unit === "rem" ? 16 : 1));
}
const ms = (text) => {
  const [, n, unit] = /^(\d*\.?\d+)(ms|s)$/.exec(text.trim()) ?? [];
  return n === undefined ? null : round(Number(n) * (unit === "s" ? 1000 : 1));
};

const used = Object.fromEntries(Object.keys(KINDS).map((kind) => [kind, new Map()]));
const hits = [];
function use(kind, value, raw, doc, index) {
  if (value === null || value === undefined || value === "") return;
  if (kind === "space" && typeof value === "number" && value <= 1) return; // hairline corrections
  if (kind === "radius" && (value === 0 || value >= 999)) return;
  if ((kind === "time" || kind === "text") && value === 0) return;
  if (kind === "color" && raw && doc.tokenFile) return; // defined here, not used
  const line = doc.lineAt(index);
  if (doc.ok[line]) return;
  const entry = used[kind].get(value) ?? { uses: 0, raw: 0, at: [] };
  entry.uses++;
  if (raw && !doc.tokenFile) {
    entry.raw++;
    entry.at.push(`${doc.name}:${line + 1}`);
  }
  used[kind].set(value, entry);
}

/** Splits at spaces and commas that aren't inside brackets. */
function parts(value) {
  const found = [];
  let depth = 0, word = "";
  for (const c of value) {
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (depth === 0 && /[\s,/]/.test(c)) {
      if (word) found.push(word);
      word = "";
    } else word += c;
  }
  return word ? [...found, word] : found;
}
/** Each length of a value: in px, or the whole calc() or clamp() as one value of its own. */
function lengths(kind, value, doc, index) {
  for (const part of parts(value.replace(/!important/, ""))) {
    const viaToken = part.startsWith("var(");
    for (const piece of viaToken ? parts(expand(part)) : [part]) {
      if (/^-?(calc|clamp|min|max)\(/.test(piece)) {
        // Arithmetic on tokens alone is no new value.
        const own = piece.replace(/var\([^()]*\)/g, "").match(/\d*\.?\d+(px|rem)\b/);
        if (own) use(kind, piece.replace(/\s+/g, " "), !viaToken, doc, index);
      } else {
        const size = px(piece);
        if (size !== null) use(kind, size, !viaToken, doc, index);
        else if (kind === "text" && /^[\d.]+(em|vw|vh)$/.test(piece)) use(kind, piece, !viaToken, doc, index);
      }
    }
  }
}

const COLOR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\((?:[^()]|\([^()]*\))*\)/gi;
const tidy = (color) => {
  const c = color.toLowerCase().replace(/\s+/g, " ");
  return /^#[0-9a-f]{3,4}$/.test(c) ? "#" + [...c.slice(1)].map((d) => d + d).join("") : c;
};
/** Colours count by token name when they come from one, so light and dark are one colour. */
function colors(value, doc, index) {
  for (const [, name] of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
    const target = props.has(name) ? expand(props.get(name)) : "";
    if (target.match(COLOR) && !/\btint\b/.test(name) && !/shadow/.test(name)) use("color", name, false, doc, index);
  }
  for (const [color] of value.matchAll(COLOR)) if (!/var\(/.test(color)) use("color", tidy(color), true, doc, index);
}

const SPACE_PROP = /^(margin|padding|gap|row-gap|column-gap)(-|$)/;
const WEIGHTS = { normal: 400, bold: 700 };
function readCss(doc) {
  for (const match of doc.css.matchAll(/(?<=^|[\s;{])([a-z-]+)\s*:\s*([^;{}]+)(?=[;}])/gm)) {
    const [, prop, value] = match, at = match.index;
    if (prop.startsWith("--")) continue;
    if (prop === "font-size") lengths("text", value, doc, at);
    else if (prop === "font") {
      const viaToken = value.trim().startsWith("var(");
      const [, size] = /(\S+?)\s*\/|(?:^|\s)([\d.]+(?:px|rem))/.exec(expand(value)) ?? [];
      const plain = size ?? /[\d.]+(?:px|rem)/.exec(expand(value))?.[0];
      if (plain) use("text", px(plain), !viaToken, doc, at);
      const weight = /(?:^|\s)([1-9]\d\d)(?=\s)/.exec(expand(value))?.[1];
      if (weight) use("weight", Number(weight), !viaToken, doc, at);
    } else if (prop === "font-weight") {
      const v = expand(value).trim();
      const weight = WEIGHTS[v] ?? Number(v);
      if (weight) use("weight", weight, !value.includes("var("), doc, at);
    } else if (SPACE_PROP.test(prop)) lengths("space", value, doc, at);
    else if (/^border(-\w+)*-radius$/.test(prop)) lengths("radius", value, doc, at);
    else if (/^(transition|animation)(-duration)?$/.test(prop)) {
      // In each part of the list the first time is the duration, the second is a delay.
      for (const item of value.split(/,(?![^(]*\))/)) {
        const word = parts(item).find((p) => ms(expand(p).trim()) !== null);
        if (word) use("time", ms(expand(word).trim()), !word.startsWith("var("), doc, at);
      }
    } else if (prop === "box-shadow" && !/^\s*none/.test(value)) use("shadow", expand(value).replace(/\s+/g, " ").trim(), !value.trim().startsWith("var("), doc, at);
    if (prop !== "box-shadow") colors(value, doc, at);
  }
}

// ── Tailwind ──

const TW_TEXT = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30, "4xl": 36, "5xl": 48, "6xl": 60, "7xl": 72, "8xl": 96, "9xl": 128 };
const TW_RADIUS = { xs: 2, sm: 4, "": 4, md: 6, lg: 8, xl: 12, "2xl": 16, "3xl": 24, "4xl": 32 };
const TW_WEIGHT = { thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
const HUES = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const themed = (name) => (props.has(name) ? px(expand(props.get(name)).split("/")[0]) : null);
const spacingUnit = themed("--spacing") ?? 4;

function readClasses(doc) {
  if (![".jsx", ".tsx", ".html", ".htm", ".vue", ".svelte", ".astro", ".ts", ".js", ".mjs"].includes(doc.ext)) return;
  for (const quoted of doc.rest.matchAll(/"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g)) {
    const body = quoted[1] ?? quoted[2] ?? quoted[3];
    if (!body.includes("-") && !/\brounded\b/.test(body)) continue;
    let from = quoted.index + 1;
    for (const word of body.split(/(\s+)/)) {
      const at = from;
      from += word.length;
      const cls = word.replace(/^(?:[\w-]+(?:\[[^\]]*\])?:|\[[^\]]*\]:|@[\w-]+:)*/, "").replace(/^!|!$/g, "");
      let m;
      if ((m = /^-?([a-z]+)(?:-[a-z]{1,2})?-(?:\((--[\w-]+)\)|\[var\((--[\w-]+)\)\])$/.exec(cls))) {
        const kind = /^([mp][trblxyse]?|gap|space)$/.test(m[1]) ? "space" : m[1] === "rounded" ? "radius" : m[1] === "text" ? "text" : null;
        if (kind) use(kind, themed(m[2] ?? m[3]), false, doc, at);
      } else if ((m = /^text-(\w+)(?:\/\S+)?$/.exec(cls)) && (m[1] in TW_TEXT || themed(`--text-${m[1]}`))) use("text", themed(`--text-${m[1]}`) ?? TW_TEXT[m[1]], false, doc, at);
      else if ((m = /^text-\[([\d.]+(?:px|rem))\]$/.exec(cls))) use("text", px(m[1]), true, doc, at);
      else if ((m = /^font-(\w+)$/.exec(cls)) && m[1] in TW_WEIGHT) use("weight", TW_WEIGHT[m[1]], false, doc, at);
      else if ((m = /^-?(?:[mp][trblxyse]?|gap(?:-[xy])?|space-[xy])-(?:(\d+(?:\.\d+)?|px)|\[(-?[\d.]+(?:px|rem))\]|(\w+))$/.exec(cls))) {
        if (m[2]) use("space", px(m[2]), true, doc, at);
        else if (m[3]) use("space", themed(`--spacing-${m[3]}`), false, doc, at);
        else if (m[1] !== "px") use("space", round(Number(m[1]) * spacingUnit), false, doc, at);
      } else if ((m = /^rounded(?:-(?:[trblse]{1,2}))?(?:-(?:(\w+)|\[([\d.]+(?:px|rem))\]))?$/.exec(cls))) {
        const name = m[1] ?? "";
        if (m[2]) use("radius", px(m[2]), true, doc, at);
        else if (!/^(full|none)$/.test(name)) {
          const size = (name && themed(`--radius-${name}`)) ?? TW_RADIUS[name];
          // A bare "rounded" is also an ordinary word.
          if (size && (name || /\s/.test(body.trim()))) use("radius", size, false, doc, at);
        }
      } else if ((m = /^duration-([a-z]\w*)$/.exec(cls))) {
        const value = props.get(`--duration-${m[1]}`) ?? props.get(`--transition-duration-${m[1]}`);
        if (value) use("time", ms(expand(value)), false, doc, at);
      } else if ((m = /^duration-(?:(\d+)|\[(\d*\.?\d+m?s)\])$/.exec(cls))) use("time", m[2] ? ms(m[2]) : Number(m[1]), !!m[2], doc, at);
      else if ((m = /^shadow(?:-(2xs|xs|sm|md|lg|xl|2xl))?$/.exec(cls)) && (m[1] || /\s/.test(body.trim()))) use("shadow", cls, false, doc, at);
      else if ((m = new RegExp(`^(?:bg|text|border|ring|fill|stroke|from|via|to|outline|divide|accent|caret|decoration)-((?:${HUES})-\\d{2,3})(?:/\\S+)?$`).exec(cls))) use("color", m[1], true, doc, at);
    }
  }
}

// ── Inline styles, React Native, native UI ──

const CODE_VALUES = [
  { exts: [".jsx", ".tsx", ".ts", ".js", ".mjs", ".vue", ".svelte", ".astro"], kinds: {
    text: [/\bfontSize\s*:\s*["']?([\d.]+(?:px|rem)?)["']?(?=\s*[,}\n])/g],
    weight: [/\bfontWeight\s*:\s*["']?(\d{3})\b/g],
    space: [/\b(?:padding|margin)(?:Top|Bottom|Left|Right|Horizontal|Vertical|Start|End|Inline|Block)?\s*:\s*["']?(-?[\d.]+(?:px|rem)?)["']?(?=\s*[,}\n])/g, /\b(?:gap|rowGap|columnGap)\s*:\s*["']?([\d.]+(?:px|rem)?)["']?(?=\s*[,}\n])/g],
    radius: [/\bborder(?:TopLeft|TopRight|BottomLeft|BottomRight)?Radius\s*:\s*["']?([\d.]+(?:px|rem)?)["']?(?=\s*[,}\n])/g],
  } },
  { exts: [".swift"], kinds: {
    text: [/\.system\(\s*size:\s*([\d.]+)/g, /ofSize:\s*([\d.]+)/g, /\.custom\([^)]*size:\s*([\d.]+)/g],
    space: [/\.padding\(\s*(?:(?:\.\w+|\[[^\]]*\])\s*,\s*)?([\d.]+)\s*\)/g, /\b(?:[VH]Stack|Lazy[VH]Stack|Lazy[VH]Grid|Grid)\([^)\n]*?[sS]pacing:\s*([\d.]+)/g],
    radius: [/\bcornerRadius[:(]\s*([\d.]+)/g],
    time: [/\bduration:\s*([\d.]+)/g],
    color: [/\bColor\(\s*(?:\.sRGB\s*,\s*)?((?:red|hue|white|hex):[^)]*)\)/g],
  } },
  { exts: [".kt"], kinds: {
    text: [/\bfontSize\s*=\s*([\d.]+)\.sp/g],
    space: [/\bpadding\([^)\n]*?([\d.]+)\.dp/g, /\bspacedBy\(\s*([\d.]+)\.dp/g],
    radius: [/\bRoundedCornerShape\(\s*([\d.]+)\.dp/g],
    color: [/\bColor\(\s*(0x[0-9a-f]+)/gi],
  } },
  { exts: [".rs"], kinds: {
    text: [/\.text_size\(px\(([\d.]+)\)\)/g],
    space: [/\.(?:[pm][trblxy]?|gap(?:_[xy])?)\(px\(([\d.]+)\)\)/g],
    radius: [/\.rounded(?:_[trbl]{1,2})?\(px\(([\d.]+)\)\)/g],
    color: [/\b(?:rgba?|hsla)\(\s*(0x[0-9a-f]+|[\d.]+\s*,[^)]*)\)/gi],
  } },
];
function readCode(doc) {
  for (const { exts, kinds } of CODE_VALUES) {
    if (!exts.includes(doc.ext)) continue;
    for (const [kind, tests] of Object.entries(kinds)) for (const test of tests) for (const match of doc.rest.matchAll(test)) {
      const text = match[1].trim();
      const value = kind === "color" ? text.toLowerCase() : kind === "weight" ? Number(text) : kind === "time" ? round(Number(text) * 1000) : (px(text) ?? Math.abs(Number(text)));
      if (kind === "color" || !Number.isNaN(value)) use(kind, value, true, doc, match.index);
    }
  }
  // Web colours written in markup and scripts.
  if (![".swift", ".kt", ".rs"].includes(doc.ext)) for (const match of doc.rest.matchAll(/["'`[:\s](#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})(?=["'`\];\s])|(?:rgba?|hsla?|oklch)\(\s*[\d.][^)]*\))/gi)) {
    const line = doc.given[doc.lineAt(match.index)];
    if (!/theme-color|\bhref=/.test(line)) use("color", tidy(match[1]), true, doc, match.index);
  }
}

// ── Rules ──

const RULES = [
  { level: "fix", text: "Middot between words. Use a comma, or parentheses for a status.", test: /·|&middot;|\\u00b7|\\u\{b7\}/i, not: /\b(replace|replaceAll|split|match|test)\(/ },
  { level: "fix", in: "css", text: "transition: all. Name the properties.", test: /transition(-property)?\s*:[^;]*\ball\b/ },
  { level: "fix", in: "markup", text: "transition-all. Name the properties.", test: /["'`\s:]transition-all\b/ },
  { level: "fix", in: "css", text: "Capitals as a style. Use sentence case.", test: /text-transform\s*:\s*uppercase/ },
  { level: "fix", in: "markup", text: "Capitals as a style. Use sentence case.", test: /class(Name)?=.*["'`\s:]uppercase["'`\s]/ },
  { level: "fix", in: "css", text: "Token named after its colour. Name it for its meaning.", test: /--(?!color-)[\w-]*\b(red|orange|yellow|green|teal|blue|indigo|violet|purple|pink|gray|grey)\b[\w-]*\s*:/ },
  { level: "look", in: "css", text: "Curve written in place. Use a token.", test: /^(?!.*--[\w-]+\s*:).*cubic-bezier\(/, raw: true },
  { level: "look", in: "markup", exts: MARKUP, text: "An arrow in the words.", test: />[^<{]*(→|->|›|»)[^<{]*</ },
  { level: "look", in: "markup", text: "A line across the page. Space parts sections.", test: /<hr\b/ },
  { level: "look", in: "css", text: "Focus outline removed. Something must still show where the keyboard is.", test: /outline\s*:\s*(none|0)\b/ },
  { level: "look", in: "css", text: "100vh is taller than a phone's screen. Use 100dvh.", test: /(?<![\d.])100vh\b/ },
  { level: "look", in: "markup", text: "A repeating timer. Wait for an event, or say why there is none.", test: /\bsetInterval\s*\(/ },
];
function readRules(doc) {
  const css = doc.css.split("\n"), rest = doc.rest.split("\n");
  for (let i = 0; i < doc.given.length; i++) {
    if (doc.ok[i]) continue;
    for (const rule of RULES) {
      if (rule.raw && doc.tokenFile) continue;
      if (rule.exts && !rule.exts.has(doc.ext)) continue;
      const line = rule.in === "css" ? css[i] : rule.in === "markup" ? rest[i] : `${css[i] ?? ""}${rest[i] ?? ""}`;
      if (line && rule.test.test(line) && !rule.not?.test(line)) hits.push({ rule, at: `${doc.name}:${i + 1}`, line: doc.given[i].trim().slice(0, 100) });
    }
  }
}

for (const doc of docs.filter((d) => asked.has(d.path))) {
  readCss(doc);
  readClasses(doc);
  readCode(doc);
  readRules(doc);
}

// ── Report ──

const SHOWN = 8;
const list = (items, n = SHOWN) => (all || items.length <= n ? items.join(", ") : `${items.slice(0, n).join(", ")} and ${items.length - n} more`);
let over = 0;
console.log("Values in use (times used)\n");
for (const [kind, { title, limit, unit, tokens }] of Object.entries(KINDS)) {
  const values = [...used[kind]];
  if (values.length === 0) continue;
  const tooMany = values.length > limit;
  if (tooMany) over++;
  console.log(`${tooMany ? "OVER" : "ok  "}  ${title}: ${values.length}, limit ${limit}`);
  const inOrder = values.every(([v]) => typeof v === "number") ? values.sort((a, b) => a[0] - b[0]) : values.sort((a, b) => b[1].uses - a[1].uses);
  if (tooMany || all) console.log(`      ${list(inOrder.map(([v, e]) => `${String(v).slice(0, 60)} (${e.uses})`), 24)}`);

  // Raw values, each with the nearest token.
  const raw = values.filter(([, e]) => e.raw > 0).sort((a, b) => b[1].raw - a[1].raw);
  if (raw.length === 0) continue;
  const scale = [];
  for (const [name, value] of props) {
    if (!tokens.test(name)) continue;
    const full = expand(value);
    const size = unit === "ms" ? ms(full) : unit === "px" ? px(kind === "text" ? (/[\d.]+(px|rem)/.exec(full)?.[0] ?? "") : full) : null;
    if (size !== null && !(kind === "radius" && size >= 999)) scale.push([name, size]);
  }
  console.log(`      Written in place, ${raw.reduce((n, [, e]) => n + e.raw, 0)} times:`);
  for (const [value, entry] of all ? raw : raw.slice(0, SHOWN)) {
    const near = typeof value === "number" && scale.length ? scale.reduce((a, b) => (Math.abs(b[1] - value) < Math.abs(a[1] - value) ? b : a)) : null;
    console.log(`        ${String(value).slice(0, 60)}${typeof value === "number" ? unit : ""}${near ? `, nearest is ${near[0]} (${near[1]}${unit})` : ""}: ${list(entry.at, 3)}`);
  }
  if (!all && raw.length > SHOWN) console.log(`        and ${raw.length - SHOWN} more values`);
}

for (const [level, title] of [["fix", "Fix"], ["look", "Look"]]) {
  for (const rule of RULES.filter((r) => r.level === level)) {
    const found = hits.filter((hit) => hit.rule === rule);
    if (found.length === 0) continue;
    console.log(`\n${title} (${found.length}): ${rule.text}`);
    for (const hit of all ? found : found.slice(0, SHOWN)) console.log(`  ${hit.at}  ${hit.line}`);
    if (!all && found.length > SHOWN) console.log(`  and ${found.length - SHOWN} more`);
  }
}
const fixes = hits.filter((hit) => hit.rule.level === "fix").length;
console.log(`\n${asked.size} files, ${over} limits passed, ${fixes} to fix, ${hits.length - fixes} to look at.${all ? "" : " --all lists everything."}`);
if (asked.size === 0) fail("Nothing to check: no UI files in that path.");
process.exitCode = over > 0 || fixes > 0 ? 1 : 0;
