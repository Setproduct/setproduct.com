#!/usr/bin/env node
/**
 * Pad a blog cover to 4:3 deterministically (no API), for covers whose lost
 * left/right bands are plain background.
 *
 *   node scripts/pad-cover-4x3.mjs <slug> [--dry]
 *
 * A 16:9 cover is WIDER than 4:3, so matching 4:3 means ADDING HEIGHT, not
 * width: keep the full width, extend the canvas top and bottom with a vertical
 * gradient sampled from the top/bottom edge colours. The scene keeps every
 * horizontal pixel (including anything at the left/right edges), and the new
 * bands read as more sky/floor. Saves .tmp-gen/<slug>-pad-4x3.png.
 */

import { readFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [, , slug, flag] = process.argv;
if (!slug) { console.error("usage: node scripts/pad-cover-4x3.mjs <slug> [--dry]"); process.exit(1); }

function coverFor(slug) {
  const mdx = path.join("content/blog", `${slug}.mdx`);
  if (existsSync(mdx)) {
    const txt = readFileSync(mdx, "utf8");
    const m = txt.match(/^coverImage:\s*(\S+\.(?:webp|png|jpg|jpeg))\s*$/m)
      || txt.match(/^coverImage:\s*>-\s*\r?\n\s*(\S+\.(?:webp|png|jpg|jpeg))\s*$/m);
    if (m) {
      const abs = path.join("public", m[1].replace(/^\//, ""));
      if (existsSync(abs)) return abs;
    }
  }
  const g = path.join("public/blog/covers", `${slug}.webp`);
  return existsSync(g) ? g : null;
}

const coverAbs = coverFor(slug);
if (!coverAbs) { console.error("cover not found for", slug); process.exit(1); }

const md = await sharp(coverAbs).metadata();
const R = 4 / 3;
const srcRatio = md.width / md.height;

// target 4:3: keep width if the source is wider than 4:3 (add height),
// keep height if narrower (add width). Blog covers are almost always wider.
let cw = md.width, ch = Math.round(cw / R);
if (ch < md.height) { ch = md.height; cw = Math.round(ch * R); }
const padY = ch - md.height;
const padT = Math.floor(padY / 2), padB = padY - padT;
const padX = cw - md.width;
const padL = Math.floor(padX / 2);

const avg = async (region) => {
  const { data } = await sharp(coverAbs).extract(region).resize(1, 1, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  return { r: data[0], g: data[1], b: data[2] };
};
const bw = Math.max(4, Math.round(md.width * 0.02));
const topRow = await avg({ left: 0, top: 0, width: md.width, height: bw });
const botRow = await avg({ left: 0, top: md.height - bw, width: md.width, height: bw });
const leftCol = await avg({ left: 0, top: 0, width: bw, height: md.height });
const rightCol = await avg({ left: md.width - bw, top: 0, width: bw, height: md.height });

console.log(`${slug}: ${md.width}x${md.height} (${srcRatio.toFixed(3)}) -> 4:3 ${cw}x${ch}, padY T${padT} B${padB} padX L${padL}`);
console.log(`edge top=${JSON.stringify(topRow)} bot=${JSON.stringify(botRow)}`);
if (flag === "--dry") process.exit(0);

const rgb = (c) => `rgb(${c.r},${c.g},${c.b})`;

const topBand = padT > 0 ? await sharp(Buffer.from(
  `<svg width="${cw}" height="${padT}"><defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgb(botRow)}"/><stop offset="1" stop-color="${rgb(topRow)}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#t)"/></svg>`
)).png().toBuffer() : null;
const botBand = padB > 0 ? await sharp(Buffer.from(
  `<svg width="${cw}" height="${padB}"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rgb(botRow)}"/><stop offset="1" stop-color="${rgb(botRow)}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#b)"/></svg>`
)).png().toBuffer() : null;
const leftBand = padX > 0 ? await sharp(Buffer.from(
  `<svg width="${padL}" height="${md.height}"><rect width="100%" height="100%" fill="${rgb(leftCol)}"/></svg>`
)).png().toBuffer() : null;
const rightBand = padX > 0 ? await sharp(Buffer.from(
  `<svg width="${padX - padL}" height="${md.height}"><rect width="100%" height="100%" fill="${rgb(rightCol)}"/></svg>`
)).png().toBuffer() : null;

const layers = [];
if (topBand) layers.push({ input: topBand, left: 0, top: 0 });
if (botBand) layers.push({ input: botBand, left: 0, top: ch - padB });
if (leftBand) layers.push({ input: leftBand, left: 0, top: padT });
if (rightBand) layers.push({ input: rightBand, left: cw - (padX - padL), top: padT });
layers.push({ input: await sharp(coverAbs).toBuffer(), left: padL, top: padT });

const base = await sharp({ create: { width: cw, height: ch, channels: 3, background: { r: topRow.r, g: topRow.g, b: topRow.b } } })
  .composite(layers).png().toBuffer();

mkdirSync(".tmp-gen", { recursive: true });
const out = `.tmp-gen/${slug}-pad-4x3.png`;
await sharp(base).png().toFile(out);
const om = await sharp(out).metadata();
console.log(`saved ${out} ${om.width}x${om.height} (${(om.width / om.height).toFixed(3)})`);
