#!/usr/bin/env node
/**
 * Rebuild a resource cover at a resolution that holds up on a Retina hero.
 *
 *   node --env-file=.env.local scripts/upscale-cover.mjs <source> <baseName> [--scale=2|4]
 *
 * Example:
 *   node --env-file=.env.local scripts/upscale-cover.mjs \
 *     public/freebies/freebie-glisse.webp freebie-glisse-hd
 *
 * WHY THIS EXISTS
 * A hero cover is stretched to the full viewport width. On a 1440px window with
 * a 2x display the browser needs 2880 real pixels; a 1920px file is upscaled on
 * the fly and the difference is visible on gradients and on UI text. This tool
 * asks Venice for a real super-resolution pass and then writes three derived
 * files at their own sizes, so nothing is thrown away:
 *
 *   cover  2560w   the one the hero uses, keeps the source aspect ratio
 *   thumb   800x600 the listing card, centre crop, 4:3 like every other card
 *   og     1200x630 the social card, centre crop
 *
 * WHY VENICE AND NOT A LOCAL RESIZE
 * `resize()` cannot invent detail. It only interpolates, so a blurry 1920px edge
 * stays blurry and the 8x8 macroblocks of the original WebP survive. Venice's
 * /image/upscale runs a super-resolution model that reconstructs edges. It costs
 * $0.02 per 2x pass on the SD35 pricing, which is why the result is staged first
 * and never written straight over a published file.
 *
 * WHY A NEW FILE NAME
 * Project rule: a replaced picture always gets a new name. Browsers, the Vercel
 * CDN and the Next image optimiser all cache by URL, so overwriting the bytes at
 * the same path leaves readers on the old picture. This script therefore refuses
 * to write over its own output unless --force is passed, and it refuses to write
 * over the source.
 *
 * The Venice key is local only: .env.local is gitignored and the site never calls
 * the API at build or run time.
 */

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [, , sourceArg, baseName, ...rest] = process.argv;

if (!sourceArg || !baseName) {
  console.error(
    "usage: node --env-file=.env.local scripts/upscale-cover.mjs <source> <baseName> [--scale=2|4] [--force]",
  );
  process.exit(1);
}

const KEY = process.env.VENICE_API_KEY;
const BASE = (process.env.VENICE_BASE_URL || "https://api.venice.ai/api/v1").replace(/\/+$/, "");

if (!KEY) {
  console.error("VENICE_API_KEY is missing. Run with --env-file=.env.local.");
  process.exit(1);
}

const scaleArg = rest.find((a) => a.startsWith("--scale="));
const SCALE = Number(scaleArg ? scaleArg.split("=")[1] : 2);
const FORCE = rest.includes("--force");

if (![2, 4].includes(SCALE)) {
  console.error("--scale must be 2 or 4");
  process.exit(1);
}

const ROOT = process.cwd();
const STAGE = path.join(ROOT, ".tmp-gen", "upscale"); // already gitignored
const SOURCE = path.resolve(ROOT, sourceArg);

const COVER_W = 2560;
const THUMB = { w: 800, h: 600 };
const OG = { w: 1200, h: 630 };

// biome-ignore lint/suspicious/noExplicitAny: shape of the API response is not documented
async function upscale(file) {
  const form = new FormData();
  form.append("image", new Blob([await readFile(file)]), path.basename(file));
  form.append("scale", String(SCALE));

  const res = await fetch(`${BASE}/image/upscale`, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}` },
    body: form,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 400)}`);
  }

  const type = res.headers.get("content-type") || "";
  const buf = Buffer.from(await res.arrayBuffer());

  // The endpoint answers with the image itself. If it ever switches to JSON,
  // fail loudly instead of writing a JSON blob with a .png extension.
  if (textish(type) || buf.subarray(0, 1).toString() === "{") {
    throw new Error(`expected image bytes, got ${type}: ${buf.toString("utf8").slice(0, 300)}`);
  }

  return buf;
}

function textish(contentType) {
  return /json|text/i.test(contentType);
}

async function main() {
  const sourceMeta = await sharp(SOURCE).metadata();
  if (!sourceMeta.width || !sourceMeta.height) throw new Error("cannot read source dimensions");

  console.log(`source  ${path.relative(ROOT, SOURCE)}  ${sourceMeta.width}x${sourceMeta.height}`);
  console.log(`scale   ${SCALE}x via ${BASE}/image/upscale`);

  const upscaled = await upscale(SOURCE);

  await mkdir(STAGE, { recursive: true });
  const stagedPng = path.join(STAGE, `${baseName}@${SCALE}x.png`);
  await writeFile(stagedPng, upscaled);

  const upMeta = await sharp(stagedPng).metadata();
  console.log(`staged  ${path.relative(ROOT, stagedPng)}  ${upMeta.width}x${upMeta.height}`);

  if ((upMeta.width ?? 0) < COVER_W) {
    console.warn(`warning: upscaled width ${upMeta.width} is under the ${COVER_W} target`);
  }

  const coverRel = `/freebies/${baseName}.webp`;
  const thumbRel = `/freebies/thumbs/${baseName}.webp`;
  const ogRel = `/og/freebies/${baseName}.jpg`;

  const targets = [
    path.join(ROOT, "public", coverRel),
    path.join(ROOT, "public", thumbRel),
    path.join(ROOT, "public", ogRel),
  ];

  if (!FORCE) {
    for (const target of targets) {
      try {
        await stat(target);
        console.error(
          `refusing to overwrite ${path.relative(ROOT, target)}; pick a new baseName or pass --force`,
        );
        process.exit(1);
      } catch {
        /* file does not exist, that is the expected case */
      }
    }
  }

  // Cover: keep the source ratio, cap the width. Quality 90 is the top of the
  // useful range for a screenshot: above it WebP grows fast and gains nothing.
  const coverPath = targets[0];
  await mkdir(path.dirname(coverPath), { recursive: true });
  await sharp(stagedPng)
    .resize({ width: Math.min(COVER_W, upMeta.width ?? COVER_W), withoutEnlargement: true })
    .webp({ quality: 90, effort: 6 })
    .toFile(coverPath);

  // Thumb: centre crop to 4:3 so the card grid stays even. Cropping the clean
  // upscale keeps the UI chrome on the card legible at 800px.
  const thumbPath = targets[1];
  await mkdir(path.dirname(thumbPath), { recursive: true });
  await sharp(stagedPng)
    .resize(THUMB.w, THUMB.h, { fit: "cover", position: "centre" })
    .webp({ quality: 86, effort: 6 })
    .toFile(thumbPath);

  // OG: same geometry and quality as scripts/generate-og-variants.mjs so every
  // card in the folder looks like it came from one pipeline.
  const ogPath = targets[2];
  await mkdir(path.dirname(ogPath), { recursive: true });
  await sharp(stagedPng)
    .resize(OG.w, OG.h, { fit: "cover", position: "centre" })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(ogPath);

  const rows = [coverPath, thumbPath, ogPath];
  for (const file of rows) {
    const meta = await sharp(file).metadata();
    const size = (await stat(file)).size;
    const bpp = (size * 8) / ((meta.width ?? 1) * (meta.height ?? 1));
    console.log(
      `${path.relative(ROOT, file).padEnd(48)} ${`${meta.width}x${meta.height}`.padEnd(11)} ` +
        `${(size / 1024).toFixed(1).padStart(7)} KB  ${bpp.toFixed(2)} bpp`,
    );
  }

  console.log("");
  console.log("Next: point `image` and `thumb` at the new names in data/freebies-listing.ts,");
  console.log("then delete the old files. Do not reuse the old file names.");
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
