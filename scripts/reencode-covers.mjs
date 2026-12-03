#!/usr/bin/env node
/**
 * Re-encode the published covers at a lighter quality.
 *
 *   node scripts/reencode-covers.mjs [--quality=75] [--dry]
 *
 * WHY IT READS THE STAGED MASTER, NOT THE PUBLISHED FILE
 * Re-encoding an already compressed WebP means two lossy passes stacked on top
 * of each other: the second pass spends bits describing the artefacts of the
 * first, and edges get softer instead of smaller. scripts/upscale-cover.mjs
 * keeps the 2x super-resolution PNG in .tmp-gen/upscale/ for exactly this
 * reason, so a quality change is a single clean encode from the PNG.
 *
 * WHY THE FILE NAME GETS A QUALITY SUFFIX
 * Browsers and the Vercel CDN cache by URL. Re-writing the same path leaves
 * readers on the heavier bytes, which is the same trap as replacing artwork in
 * place. Every output therefore carries the quality in its name, and the data
 * file points at the new one.
 *
 * The cover keeps its aspect ratio and 2560px width. The thumb and the OG card
 * are rebuilt too, because if only the hero got lighter the card grid would
 * still ship the old heavy crops.
 */

import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const STAGE = path.join(ROOT, ".tmp-gen", "upscale");
const PUBLIC = path.join(ROOT, "public");

const argv = process.argv.slice(2);
const qArg = argv.find((a) => a.startsWith("--quality="));
const QUALITY = Number(qArg ? qArg.split("=")[1] : 75);
const DRY = argv.includes("--dry");

if (!Number.isFinite(QUALITY) || QUALITY < 10 || QUALITY > 100) {
  console.error("--quality must be a number between 10 and 100");
  process.exit(1);
}

const COVER_W = 2560;
const THUMB = { w: 800, h: 600 };
const OG = { w: 1200, h: 630 };

async function main() {
  let masters = [];
  try {
    masters = (await readdir(STAGE)).filter((f) => f.endsWith("@2x.png"));
  } catch {
    console.error(`no staged masters in ${path.relative(ROOT, STAGE)}; run upscale-cover.mjs first`);
    process.exit(1);
  }

  if (!masters.length) {
    console.error(`no @2x.png files in ${path.relative(ROOT, STAGE)}`);
    process.exit(1);
  }

  const rows = [];
  let beforeTotal = 0;
  let afterTotal = 0;

  for (const master of masters.sort()) {
    // freebie-ramka-hd@2x.png -> freebie-ramka-hd
    const base = master.replace(/@2x\.png$/, "");
    const masterPath = path.join(STAGE, master);

    const coverPath = path.join(PUBLIC, "freebies", `${base}-q${QUALITY}.webp`);
    const thumbPath = path.join(PUBLIC, "freebies", "thumbs", `${base}-q${QUALITY}.webp`);
    const ogPath = path.join(PUBLIC, "og", "freebies", `${base}-q${QUALITY}.jpg`);

    // Size of the picture this re-encode replaces, for the before/after column.
    const previous = path.join(PUBLIC, "freebies", `${base}.webp`);
    let before = 0;
    try {
      before = (await stat(previous)).size;
    } catch {
      /* first run, nothing to compare */
    }

    const meta = await sharp(masterPath).metadata();

    if (DRY) {
      console.log(`${base.padEnd(40)} master ${meta.width}x${meta.height}, would write q${QUALITY}`);
      continue;
    }

    await mkdir(path.dirname(coverPath), { recursive: true });
    await sharp(masterPath)
      .resize({ width: Math.min(COVER_W, meta.width ?? COVER_W), withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(coverPath);

    await mkdir(path.dirname(thumbPath), { recursive: true });
    await sharp(masterPath)
      .resize(THUMB.w, THUMB.h, { fit: "cover", position: "centre" })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(thumbPath);

    await mkdir(path.dirname(ogPath), { recursive: true });
    await sharp(masterPath)
      .resize(OG.w, OG.h, { fit: "cover", position: "centre" })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(ogPath);

    const coverMeta = await sharp(coverPath).metadata();
    const after = (await stat(coverPath)).size;

    beforeTotal += before;
    afterTotal += after;

    const drop = before ? `${(((before - after) / before) * 100).toFixed(0)}%` : "—";
    rows.push({
      name: base,
      dims: `${coverMeta.width}x${coverMeta.height}`,
      before,
      after,
      drop,
    });
  }

  if (DRY) return;

  console.log("");
  console.log(
    `${"cover".padEnd(40)} ${"size".padEnd(11)} ${"q90".padStart(8)} ${`q${QUALITY}`.padStart(8)} ${"less".padStart(7)}`,
  );
  for (const row of rows) {
    console.log(
      `${row.name.padEnd(40)} ${row.dims.padEnd(11)} ` +
        `${(row.before / 1024).toFixed(0).padStart(7)}K ${(row.after / 1024).toFixed(0).padStart(7)}K ` +
        `${row.drop.padStart(7)}`,
    );
  }

  console.log("");
  console.log(
    `total ${(beforeTotal / 1024 / 1024).toFixed(2)} MB → ${(afterTotal / 1024 / 1024).toFixed(2)} MB`,
  );
  console.log("");
  console.log("Now point image/thumb at the -q names in data/freebies-listing.ts and drop the old files.");
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
