#!/usr/bin/env node
/**
 * Run the cover pipeline in bulk over several resources.
 *
 *   node --env-file=.env.local scripts/upscale-covers-batch.mjs [--scale=2|4] [--only=a,b] [--force]
 *
 * Each item is handed to scripts/upscale-cover.mjs, one at a time, on purpose:
 * the Venice endpoint returns a large PNG and firing fifteen of those at once
 * is a good way to hit a rate limit halfway through and leave the set in a
 * mixed state. Sequential runs also print one clean block per resource.
 *
 * The list below is "the most recent resources", newest first, matching the
 * order of FREEBIE_PRODUCTS. Items already published at 2560px are skipped so
 * the script is safe to re-run after each new resource is added.
 */

import { execFile } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

const BATCH = [
  "freebie-openvector",
  "freebie-expandable-bottom-tabs",
  "freebie-archify",
  "freebie-ramka",
  "freebie-desigma",
  "freebie-looseleaf",
  "freebie-react-useanimations-cover",
  "freebie-matita-icons",
  "freebie-cleanyourtv",
  "freebie-gr8r-task-management",
  "freebie-spectrum-ui",
  "freebie-compositor",
  "freebie-mailcheap",
];

const TARGET_WIDTH = 2560;

const argv = process.argv.slice(2);
const scaleArg = argv.find((a) => a.startsWith("--scale="));
const SCALE = scaleArg ? scaleArg.split("=")[1] : "2";
const onlyArg = argv.find((a) => a.startsWith("--only="));
const FORCE = argv.includes("--force");

const only = onlyArg ? new Set(onlyArg.split("=")[1].split(",").map((s) => s.trim())) : null;

const ROOT = process.cwd();

async function sourceWidth(stem) {
  try {
    const sharp = (await import("sharp")).default;
    const meta = await sharp(path.join(ROOT, "public", "freebies", `${stem}.webp`)).metadata();
    return meta.width ?? 0;
  } catch {
    return -1; // missing source
  }
}

async function alreadyDone(stem) {
  try {
    const sharp = (await import("sharp")).default;
    const meta = await sharp(path.join(ROOT, "public", "freebies", `${stem}-hd.webp`)).metadata();
    return (meta.width ?? 0) >= TARGET_WIDTH;
  } catch {
    return false;
  }
}

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const done = [];
  const skipped = [];
  const failed = [];

  for (const stem of BATCH) {
    if (only && !only.has(stem)) continue;

    const source = path.join(ROOT, "public", "freebies", `${stem}.webp`);

    if (!(await exists(source))) {
      const hd = path.join(ROOT, "public", "freebies", `${stem}-hd.webp`);
      if (await exists(hd)) {
        skipped.push(`${stem} (source already renamed to -hd)`);
        continue;
      }
      failed.push(`${stem} (no source file)`);
      continue;
    }

    if (!FORCE && (await alreadyDone(stem))) {
      skipped.push(`${stem} (already ${TARGET_WIDTH}px)`);
      continue;
    }

    const width = await sourceWidth(stem);
    console.log("");
    console.log(`── ${stem}  ${width > 0 ? `${width}px` : "?"} → ${TARGET_WIDTH}px`);

    try {
      const { stdout } = await run(
        process.execPath,
        [
          "--env-file=.env.local",
          "scripts/upscale-cover.mjs",
          `public/freebies/${stem}.webp`,
          `${stem}-hd`,
          `--scale=${SCALE}`,
          ...(FORCE ? ["--force"] : []),
        ],
        { cwd: ROOT, maxBuffer: 1024 * 1024 * 8 },
      );
      process.stdout.write(stdout.replace(/^/gm, "   "));
      done.push(stem);
    } catch (error) {
      const message = (error.stderr || error.message || "").trim();
      console.error(`   FAILED: ${message.split("\n").slice(-3).join(" ")}`);
      failed.push(`${stem}: ${message.split("\n").slice(-1)[0]}`);
    }
  }

  console.log("");
  console.log(`processed ${done.length}, skipped ${skipped.length}, failed ${failed.length}`);
  for (const item of skipped) console.log(`  skip  ${item}`);
  for (const item of failed) console.log(`  fail  ${item}`);

  if (failed.length) process.exit(1);

  // Reminder instead of an automatic edit: the data file is hand-curated and a
  // silent rewrite is worse than one visible step.
  if (done.length) {
    console.log("");
    console.log("Now update image/thumb to the -hd names in data/freebies-listing.ts:");
    for (const stem of done) console.log(`  ${stem}  →  ${stem}-hd`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
