#!/usr/bin/env node
/**
 * Outpaint one blog cover to 4:3 with the Venice edit endpoint.
 *
 *   node --env-file=.env.local scripts/outpaint-cover-4x3.mjs <slug> [model]
 *
 * Reads public/blog/covers/<slug>.webp, sends it (base64) plus an outpaint
 * prompt to /image/edit, and saves the result to .tmp-gen/ with a timestamp.
 * Nothing under public/ is touched.
 *
 * The point: a 16:9 cover loses its left and right edges when squeezed into the
 * 1.264 menu frame. Extending the canvas vertically to 4:3 keeps every pixel of
 * the original scene, so the frame has nothing important to cut.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [, , slug, modelArg] = process.argv;
if (!slug) {
  console.error("usage: node --env-file=.env.local scripts/outpaint-cover-4x3.mjs <slug> [model]");
  process.exit(1);
}

const KEY = process.env.VENICE_API_KEY;
const BASE = (process.env.VENICE_BASE_URL || "https://api.venice.ai/api/v1").replace(/\/+$/, "");
const MODEL = modelArg || process.env.VENICE_EDIT_MODEL || "nano-banana-2-1-edit";
if (!KEY) {
  console.error("VENICE_API_KEY missing (run with --env-file=.env.local)");
  process.exit(1);
}

const coverAbs = path.join("public/blog/covers", `${slug}.webp`);
if (!existsSync(coverAbs)) {
  console.error("cover not found:", coverAbs);
  process.exit(1);
}

const srcMeta = await sharp(coverAbs).metadata();
console.log(`cover   ${coverAbs} ${srcMeta.width}x${srcMeta.height} (${(srcMeta.width / srcMeta.height).toFixed(3)})`);

// PNG keeps edges crisp through the edit round-trip.
const png = await sharp(coverAbs).png().toBuffer();

const prompt =
  "Extend this image's canvas to a 4:3 aspect ratio by adding matching background above and below the existing picture. " +
  "Keep the entire original composition exactly as it is, unchanged and in its current position, including every element, " +
  "all text and every object near the left and right edges. Only fill the new top and bottom areas by continuing the " +
  "existing background seamlessly (soft studio gradient, no new objects, no text, no logos). Do not crop or remove anything.";

console.log(`model   ${MODEL}`);
// /image/edit takes multipart/form-data with the source as a file part.
const form = new FormData();
form.append("model", MODEL);
form.append("prompt", prompt);
form.append("aspect_ratio", "4:3");
form.append("resolution", "1K");
form.append("safe_mode", "false");
form.append("image", new Blob([png], { type: "image/png" }), `${slug}.png`);

const res = await fetch(`${BASE}/image/edit`, {
  method: "POST",
  headers: { Authorization: `Bearer ${KEY}` },
  body: form,
});

const ct = res.headers.get("content-type") || "";
let buf;
if (ct.includes("application/json")) {
  const json = await res.json();
  if (!res.ok) {
    console.error("HTTP", res.status, JSON.stringify(json).slice(0, 600));
    process.exit(1);
  }
  const picked = json.images?.[0] || json.data?.[0]?.b64_json || json.image;
  if (!picked) { console.error("no image in json:", Object.keys(json)); process.exit(1); }
  buf = Buffer.from(String(picked).replace(/^data:image\/\w+;base64,/, ""), "base64");
} else {
  buf = Buffer.from(await res.arrayBuffer());
  if (!res.ok) { console.error("HTTP", res.status, buf.toString("utf8", 0, 400)); process.exit(1); }
}

const m = await sharp(buf).metadata();
console.log(`result  ${m.width}x${m.height} (${(m.width / m.height).toFixed(3)}) ${m.format}`);

await mkdir(".tmp-gen", { recursive: true });
const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
const stem = `${slug}-outpaint-${stamp}`;
await writeFile(`.tmp-gen/${stem}.png`, buf);
await sharp(buf).webp({ quality: 88 }).toFile(`.tmp-gen/${stem}.webp`);
console.log(`saved   .tmp-gen/${stem}.webp`);
