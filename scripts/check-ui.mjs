#!/usr/bin/env node
/**
 * Finds what the ui-polish rules ban, in web and Rust UI code. Read-only, no dependencies.
 *
 *   node check-ui.mjs [paths...] [--tokens <path>]... [--all]
 *
 * "Fix" lines break a rule. "Look" lines usually do, and need eyes. It exits 1 when there is
 * anything to fix. Raw values are allowed in custom property declarations (`--x: …`), in the files
 * given with --tokens, and in files that are plainly tokens (tokens.*, theme.*, style.rs).
 * `ui-ok: <why>` on a line, or on the line above it, lets it through.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";

const paths = [];
const tokenPaths = [];
let all = false;
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--tokens") {
    if (!args[i + 1]) fail("--tokens needs a path.");
    tokenPaths.push(resolve(args[++i]));
  } else if (args[i] === "--all") all = true;
  else if (args[i].startsWith("--")) fail(`Unknown option ${args[i]}.`);
  else paths.push(resolve(args[i]));
}
if (paths.length === 0) paths.push(process.cwd());

function fail(message) {
  console.error(message);
  process.exit(2);
}

const STYLES = new Set([".css", ".scss", ".less"]);
const MARKUP = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro"]);
const CODE = new Set([".js", ".mjs", ".ts", ".rs", ".swift"]);
const SKIP = new Set(["node_modules", "target", "dist", "build", "out", "coverage", "vendor", "public", "tests", "__tests__", "scripts", "examples", "benches"]);

const files = [];
const collect = (path, given = false) => {
  let stat;
  try {
    stat = statSync(path);
  } catch {
    // A broken link inside a folder is nothing to check. A path that was asked for is a mistake.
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
  if (!given && (/\.(test|spec|min|d|generated)\.\w+$/.test(path) || /(^|_)tests?\.rs$/.test(basename(path)))) return;
  files.push(path);
};
paths.forEach((path) => collect(path, true));

const isTokenFile = (path) =>
  tokenPaths.some((token) => path === token || path.startsWith(`${token}/`)) ||
  /^(tokens|theme)\.\w+$/.test(basename(path)) ||
  basename(path) === "style.rs";

/** in: style, markup or code. not: what makes a match fine. raw: a raw value, so fine in a token file. */
const RULES = [
  { level: "fix", in: "all", text: "Middot as a separator. Use a comma, or parentheses for a status.", test: /·|&middot;|\\u00b7|\\u\{b7\}/i, not: /\b(replace|replaceAll|split|match)\(/ },
  { level: "look", in: "all", text: "Bullet. Fine as a real list's marker or a password's dots, never between words.", test: /•|&bull;|\\u2022|\\u\{2022\}/i },
  { level: "look", in: "markup code", text: "Lazy loading. Only for pictures hidden until asked for; what a page shows arrives together.", test: /loading\s*[=:]\s*\{?["'`]lazy/ },
  { level: "fix", in: "style", text: "transition: all. Name the properties.", test: /transition(-property)?\s*:[^;]*\ball\b/ },
  { level: "fix", in: "markup code", text: "transition-all. Name the properties.", test: /["'`\s]transition-all\b/ },
  { level: "fix", in: "style", text: "Capitals as a style. Use sentence case.", test: /text-transform\s*:\s*uppercase/ },
  { level: "fix", in: "markup", text: "Capitals as a style. Use sentence case.", test: /["'`\s]uppercase["'`\s]/ },
  { level: "fix", in: "style", text: "Smooth scrolling from CSS. Scrolling stays the browser's.", test: /scroll-behavior\s*:\s*smooth/ },
  { level: "fix", in: "markup", text: "One-off class value. Use a token.", test: /["'`\s:-][a-z-]+-\[-?[\d.]+(px|rem|em|vh|vw|%|ms|s)?\]/, raw: true },
  { level: "fix", in: "style", text: "Raw colour. Use a token.", test: /:[^;{]*(#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch)\(\s*[\d.])/i, not: /mask/, raw: true },
  { level: "fix", in: "markup", text: "Raw colour. Use a token.", test: /["'`[:\s](#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})\b(?=["'`\];\s])|(rgba?|hsla?|oklch)\(\s*[\d.])/i, not: /\bcontent=|theme-color|mask/, raw: true },
  { level: "fix", in: "style markup", text: "Raw curve. Use a token.", test: /cubic-bezier\(/, raw: true },
  { level: "look", in: "markup", text: "A rule across the page. Space parts sections; hairlines are for rows of a list.", test: /<hr\b/ },
  { level: "look", in: "markup", text: "An arrow in the words. Say it in words, and leave arrows off buttons and links.", test: />[^<{]*(→|->|›|»)[^<{]*</ },
  { level: "look", in: "style", text: "Raw text size. Use a type token.", test: /font-size\s*:\s*(?!0\b)[\d.]+(px|rem|em)/, raw: true },
  { level: "look", in: "style", text: "Raw space. Use a space token.", test: /(^|[\s;{])(margin|padding|gap|row-gap|column-gap)(-[a-z-]+)?\s*:[^;]*(?<![\w.-])(?!0(px|rem)?\b)\d*\.?\d+(px|rem)/, raw: true },
  { level: "look", in: "style", text: "Raw corner. Use a radius token.", test: /border-radius\s*:[^;]*(?<![\w.-])(?!0\b)\d*\.?\d+(px|rem)/, raw: true },
  { level: "look", in: "style", text: "Raw time. Use a duration token.", test: /(transition|animation)[a-z-]*\s*:[^;]*(?<![\w.-])(?!0m?s)\d*\.?\d+m?s\b/, raw: true },
  { level: "look", in: "style", text: "Linear easing. Movement eases out (a spinner may stay linear).", test: /(transition|animation)[a-z-]*\s*:[^;]*\blinear\b/ },
  { level: "look", in: "style", text: "Focus outline removed. Something must still show where the keyboard is.", test: /outline\s*:\s*(none|0)\b/ },
  { level: "look", in: "style", text: "100vh is taller than a phone's screen. Use 100dvh.", test: /(?<![\d.])100vh\b/ },
  { level: "look", in: "markup code", text: "A repeating timer. Wait for an event or an exact time, or say why none exists.", test: /\bsetInterval\s*\(/ },
  { level: "look", in: "code", ext: ".rs", text: "Raw size in native UI. Use the theme's type, radius or metric.", test: /\.(text_size|rounded|line_height)\(px\((?!0\.?0?\))\d+(\.\d+)?\)\)/, raw: true },
  { level: "look", in: "code", ext: ".rs", text: "Raw colour in native UI. Use the theme.", test: /\b(rgba?|hsla)\((0x|[\d.]+\s*[,)])/, raw: true },
];

const kindOf = (path) => (STYLES.has(extname(path)) ? "style" : MARKUP.has(extname(path)) ? "markup" : "code");
/** A custom property's own declaration is where a raw value belongs. */
const withoutDeclarations = (line) => line.replace(/(^|[\s{;])--[\w-]+\s*:[^;]*;?/g, "$1");

/** The text with comments blanked out, line breaks kept, so line numbers hold. */
function withoutComments(source, path) {
  const blank = (match) => match.replace(/[^\n]/g, " ");
  let text = source.replace(/<!--[\s\S]*?-->/g, blank);
  // A comment opens at the start of a line or after a space, so "/*" in a glob or a URL stays.
  text = text.replace(/(^|[\s{(;,>])\/\*[\s\S]*?\*\//gm, blank);
  if (!STYLES.has(extname(path))) text = text.replace(/(^|[\s;{}])\/\/.*$/gm, blank);
  return text;
}

/** CSS kept inside markup is checked as CSS. */
function styleLines(text) {
  const inside = new Set();
  for (const block of text.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)) {
    const first = text.slice(0, block.index).split("\n").length;
    block[0].split("\n").forEach((_, i) => inside.add(first + i));
  }
  return inside;
}

const found = { fix: [], look: [] };
const sizes = new Map();
for (const path of files) {
  const source = readFileSync(path, "utf8");
  const given = source.split("\n");
  const text = withoutComments(source, path);
  const kind = kindOf(path);
  const tokens = isTokenFile(path);
  const css = kind === "markup" ? styleLines(text) : new Set();
  text.split("\n").forEach((line, i) => {
    if (!line.trim()) return;
    const here = css.has(i + 1) ? "style" : kind;
    if (here === "style") {
      for (const [, size] of line.matchAll(/font-size\s*:\s*([^;}]+)/g)) sizes.set(size.trim(), (sizes.get(size.trim()) ?? 0) + 1);
    }
    if (/ui-ok:\s*\S/.test(given[i]) || /ui-ok:\s*\S/.test(given[i - 1] ?? "")) return;
    const used = here === "style" ? withoutDeclarations(line) : line;
    for (const rule of RULES) {
      if (rule.in !== "all" && !rule.in.split(" ").includes(here)) continue;
      if (rule.ext && rule.ext !== extname(path)) continue;
      if (rule.raw && tokens) continue;
      if (rule.not?.test(line)) continue;
      if (rule.test.test(rule.raw ? used : line)) {
        found[rule.level].push({ rule: rule.text, at: `${relative(process.cwd(), path) || path}:${i + 1}`, line: given[i].trim().slice(0, 110) });
      }
    }
  });
}

const SHOWN = 8;
for (const [level, title] of [["fix", "Fix"], ["look", "Look"]]) {
  const byRule = new Map();
  for (const hit of found[level]) byRule.set(hit.rule, [...(byRule.get(hit.rule) ?? []), hit]);
  for (const [rule, hits] of byRule) {
    console.log(`\n${title} (${hits.length}): ${rule}`);
    for (const hit of all ? hits : hits.slice(0, SHOWN)) console.log(`  ${hit.at}  ${hit.line}`);
    if (!all && hits.length > SHOWN) console.log(`  and ${hits.length - SHOWN} more (--all lists them)`);
  }
}
if (sizes.size > 4) {
  console.log(`\nLook: ${sizes.size} different font-size values. Three or four is the limit.`);
  console.log(`  ${[...sizes].sort((a, b) => b[1] - a[1]).map(([size, n]) => `${size} (${n})`).join(", ")}`);
}
console.log(`\n${files.length} files checked, ${found.fix.length} to fix, ${found.look.length} to look at.`);
process.exit(found.fix.length > 0 ? 1 : 0);
