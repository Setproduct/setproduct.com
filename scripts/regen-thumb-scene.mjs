#!/usr/bin/env node
/**
 * Re-generate a blog thumbnail scene at the thumbnail's own aspect ratio, so the
 * subject (often a headline pinned to the left edge) is no longer cut when the
 * 16:9 cover is squeezed into the 1.264 menu frame.
 *
 *   node --env-file=.env.local scripts/regen-thumb-scene.mjs <slug> [aspect] [res]
 *
 * <slug>    blog slug; its prompt recipe must exist in the RECIPES table below
 * [aspect]  Venice aspect ratio, default 4:3 (1.333, a hair wider than the 1.264 frame)
 * [res]     1K | 2K | 4K, default 1K
 *
 * Output lands in .tmp-gen/ with a timestamp. Nothing is written to public/ and
 * nothing overwrites an earlier file: a replaced picture always gets a new name,
 * because the browser, the Vercel CDN and the Next optimiser cache by URL.
 *
 * The cover in the article hero (16:9) is left untouched: it is not cut anywhere.
 * This tool only rebuilds the source scene for the thumbnail file.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();

// Shared look, lifted verbatim from plans/m3e-guide/v2/prompts.json so the
// regenerated scene matches the cover's palette, type and material.
const BACKGROUND =
  "Pure white #FFFFFF page background. No vignette, no backdrop gradient, no coloured panel behind the artwork.";
const TYPOGRAPHY =
  "Roboto Flex only, real Material 3 type scale (display, headline, title, body, label). Correct weight per role. No serif, no script, no invented typeface.";
const PALETTE =
  "Official Material 3 colour roles: primary #6750A4, onPrimary #FFFFFF, primaryContainer #EADDFF, onPrimaryContainer #21005D, secondaryContainer #E8DEF8, tertiary #7D5260, tertiaryContainer #FFD8E4, surface #FEF7FF, surfaceContainerHigh #ECE6F0, surfaceVariant #E7E0EC, outline #79747E, onSurface #1D1B20. One accent #7C4DFF is allowed on a single element.";
const CLAY =
  "Rendering: soft matte 3D clay-like render in the official Google Material You promotional style. Components are extruded volumes with rounded edges, matte plastic surface, gentle ambient occlusion, one soft key light from the upper left, long diffused shadows falling to the lower right on the white floor. Materials are matte and slightly chalky, never glossy. Colours follow the Material 3 roles exactly as painted matte surfaces. Components float just above the white plane with believable contact shadows. Decorative cookie and clover shapes are plump matte volumes in lavender and pale pink.";
const RULES = [
  "Every component is an authentic Material 3 component with correct anatomy: full-round filled buttons, a plus FAB, 28dp card corners, a switch with inset thumb, a slider with a value bubble.",
  "Real short English UI text only. Never placeholder text, never Lorem ipsum, never random letters.",
  "No people, no faces, no hands, no logos, no brand marks, no watermarks.",
  "No 2012 flat design, no long drop shadows, no neon, no glassmorphism, no gradients inside components.",
].join(" ");

const RECIPES = {
  "material-3-expressive-guide": {
    model: "nano-banana-2-1",
    // The cover's own mosaic, re-balanced for a squarer 4:3 frame: the headline
    // moves fully inside the safe left-top area instead of bleeding off the edge.
    subject:
      'A curated mosaic of Material 3 Expressive components on pure white, the way a design system styleguide index looks. In the upper-left area, well clear of the left edge, a large near-black display headline on two lines reading exactly "Design System", and directly under it a smaller purple #7C4DFF label reading exactly "Material 3 Expressive". The headline and both words must sit fully inside the frame with comfortable margin, never touching or crossing the left edge. Arrange around and to the right of the headline, clearly separated: a filled purple pill button with a check icon and the word "Done", a connected segmented button group of three reading "Selected", "Add", "Edit", a round purple FAB with a plus sign, a floating white pill toolbar with three icons, a horizontal lavender list card with a thumbnail, a title "Design System" and "Updated 2 hours ago", two switches one off one on, a slider with a value bubble "60", two stacked chips "Chip one" and "Chip two", a wavy linear progress bar, a search bar with a magnifier and the word "Search". Two large decorative clay shapes, a rounded twelve-sided cookie polygon in lavender and a four-leaf clover in pale pink, sit behind the components as colour fields. Balanced composition that fills a 4:3 frame, nothing touches the canvas edge.',
  },
};

const [, , slug, aspectArg, resArg] = process.argv;

if (!slug) {
  console.error("usage: node --env-file=.env.local scripts/regen-thumb-scene.mjs <slug> [aspect] [res]");
  process.exit(1);
}

const recipe = RECIPES[slug];
if (!recipe) {
  console.error(`no recipe for "${slug}". Known: ${Object.keys(RECIPES).join(", ")}`);
  process.exit(1);
}

const KEY = process.env.VENICE_API_KEY;
const BASE = (process.env.VENICE_BASE_URL || "https://api.venice.ai/api/v1").replace(/\/+$/, "");
const MODEL = recipe.model || "nano-banana-2-1";
const ASPECT = aspectArg || "4:3";
const RES = resArg || "1K";

if (!KEY) {
  console.error("VENICE_API_KEY is missing. Run with --env-file=.env.local and check that file.");
  process.exit(1);
}

const prompt = [BACKGROUND, PALETTE, TYPOGRAPHY, RULES, CLAY, recipe.subject].join("\n\n");

console.log(`slug    ${slug}`);
console.log(`model   ${MODEL}`);
console.log(`aspect  ${ASPECT}`);
console.log(`res     ${RES}`);
console.log(`prompt  ${prompt.length} chars`);

const res = await fetch(`${BASE}/image/generate`, {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
  body: JSON.stringify({
    model: MODEL,
    prompt,
    aspect_ratio: ASPECT,
    resolution: RES,
    format: "png",
    hide_watermark: true,
    safe_mode: false,
  }),
});

const text = await res.text();
if (!res.ok) {
  console.error(`HTTP ${res.status}`);
  console.error(text.slice(0, 800));
  process.exit(1);
}

let json;
try {
  json = JSON.parse(text);
} catch {
  console.error("response is not JSON:", text.slice(0, 300));
  process.exit(1);
}

function pickImage(payload) {
  return (
    [payload.images?.[0], payload.data?.[0]?.b64_json, payload.data?.[0]?.url, payload.image, payload.url]
      .filter(Boolean)[0] || null
  );
}

const picked = pickImage(json);
if (!picked) {
  console.error("unexpected response shape, keys:", Object.keys(json).join(", "));
  process.exit(1);
}

let buf;
if (typeof picked === "string" && picked.startsWith("http")) {
  buf = Buffer.from(await (await fetch(picked)).arrayBuffer());
} else {
  buf = Buffer.from(String(picked).replace(/^data:image\/\w+;base64,/, ""), "base64");
}
if (!buf.length) {
  console.error("decoded image is empty");
  process.exit(1);
}

const OUT_DIR = path.join(ROOT, ".tmp-gen");
await mkdir(OUT_DIR, { recursive: true });

const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
const safeAspect = ASPECT.replace(":", "x");
const stem = `${slug}-${safeAspect}-${RES}-${stamp}`;
const rawPath = path.join(OUT_DIR, `${stem}.png`);
const webpPath = path.join(OUT_DIR, `${stem}.webp`);

await writeFile(rawPath, buf);
const meta = await sharp(buf).metadata();
await sharp(buf).webp({ quality: 88 }).toFile(webpPath);

console.log(`\nsource  ${meta.width}x${meta.height} ${meta.format} (${(meta.width / meta.height).toFixed(3)})`);
console.log(`saved   ${path.relative(ROOT, webpPath)}`);
console.log(`        ${path.relative(ROOT, rawPath)}`);
