#!/usr/bin/env node
/**
 * Crop audit for card thumbnails.
 *
 *   node scripts/audit-thumb-crops.mjs [--md=plans/thumb-crop-audit.md]
 *
 * WHY THIS EXISTS
 * A thumb is smaller than its source, so something is always thrown away. The
 * question this script answers is whether the thrown-away part was empty
 * (gradient, padding) or contained content (text, UI chrome, a subject leaning
 * to the edge). Centre-cropping a screenshot with a heading near the left edge
 * cuts the heading in half; that is what happened to Openvector.
 *
 * HOW IT WORKS
 * For every pair (source cover, card thumb):
 *   1. Verify the thumb really is a centre crop of the source. The cropped
 *      source is compared against the thumb with normalized cross-correlation.
 *      A low score means some other recipe made the file (letterbox padding,
 *      a hand-picked frame, an unrelated picture), so the damage score below
 *      would be meaningless and the pair is reported for manual review instead.
 *   2. Build a gradient map of the source (Sobel-lite: |dx| + |dy|). Edges mean
 *      pixels differ from their neighbours, which is what text and UI borders
 *      do; flat gradients barely register.
 *   3. Compare the mean gradient inside the bands that the crop removes with
 *      the mean gradient of what survives. A removed band that is as busy or
 *      busier than the kept area is a band that had content in it.
 *
 * The same second pass is run for the mega-menu frame (158x125 = 1.264),
 * because even a perfectly cropped thumb loses a little more there.
 *
 * This script only reads. It writes the report and exits.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");

// Mega-menu card frame from public/css/setproduct.webflow.shared.css
// .nav_tabs-list-item-img-wr { width: 158em; height: 125em; }
const NAV_FRAME_RATIO = 158 / 125;

// Detail thresholds, tuned on the existing set:
//   flat gradient wallpaper   ≈ 0.008 – 0.020
//   UI chrome and screenshots ≈ 0.030 – 0.090
//   text blocks               ≈ 0.080 – 0.200
const BAND_HOT = 0.045; // a removed band this busy almost certainly had content
const BAND_WARM = 0.025;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function exists(rel) {
  try {
    await sharp(path.join(PUBLIC, rel)).metadata();
    return true;
  } catch {
    return false;
  }
}

/** Grayscale grid of an image, width capped, aspect preserved. */
async function toGrid(file, width = 320) {
  const { data, info } = await sharp(file)
    .resize({ width, fit: "inside", withoutEnlargement: true })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

/** |dx| + |dy| per pixel, normalized to 0..1. */
function gradientMap({ data, w, h }) {
  const map = new Float32Array(w * h);
  for (let y = 0; y < h; y += 1) {
    const row = y * w;
    for (let x = 0; x < w; x += 1) {
      const i = row + x;
      const gx = x + 1 < w ? Math.abs(data[i + 1] - data[i]) : 0;
      const gy = y + 1 < h ? Math.abs(data[i + w] - data[i]) : 0;
      map[i] = (gx + gy) / 255;
    }
  }
  return map;
}

/** Centre crop rectangle for a target aspect ratio, in grid units. */
function centerCropRect(w, h, ratio) {
  const source = w / h;
  if (source > ratio) {
    const cw = Math.round(h * ratio);
    const x = Math.round((w - cw) / 2);
    return { x, y: 0, w: cw, h };
  }
  const ch = Math.round(w / ratio);
  const y = Math.round((h - ch) / 2);
  return { x: 0, y, w, h: ch };
}

function meanIn(map, w, rect) {
  let sum = 0;
  let count = 0;
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    for (let x = rect.x; x < rect.x + rect.w; x += 1) {
      sum += map[y * w + x];
      count += 1;
    }
  }
  return count ? sum / count : 0;
}

/** Fraction of pixels with a strong edge, a cheap proxy for text density. */
function edgeDensity(map, w, rect, threshold = 0.15) {
  let hits = 0;
  let count = 0;
  for (let y = rect.y; y < rect.y + rect.h; y += 1) {
    for (let x = rect.x; x < rect.x + rect.w; x += 1) {
      if (map[y * w + x] > threshold) hits += 1;
      count += 1;
    }
  }
  return count ? hits / count : 0;
}

/** Normalized cross-correlation of two equal-length buffers. */
function ncc(a, b) {
  const n = Math.min(a.length, b.length);
  let ma = 0;
  let mb = 0;
  for (let i = 0; i < n; i += 1) {
    ma += a[i];
    mb += b[i];
  }
  ma /= n;
  mb /= n;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i += 1) {
    const x = a[i] - ma;
    const y = b[i] - mb;
    num += x * y;
    da += x * x;
    db += y * y;
  }
  const den = Math.sqrt(da * db);
  return den === 0 ? 0 : num / den;
}

/** Is the thumb a centre crop of the source? */
async function isCenterCrop(srcFile, thumbFile, thumbRatio) {
  const meta = await sharp(srcFile).metadata();
  if (!meta.width || !meta.height) return { ok: false, score: 0 };
  const grid = centerCropRect(meta.width, meta.height, thumbRatio);
  if (grid.w < 8 || grid.h < 8) return { ok: false, score: 0 };
  const cropped = await sharp(srcFile)
    .extract({ left: grid.x, top: grid.y, width: Math.min(grid.w, meta.width - grid.x), height: Math.min(grid.h, meta.height - grid.y) })
    .resize(64, 64, { fit: "fill" })
    .greyscale()
    .raw()
    .toBuffer();
  const thumb = await sharp(thumbFile).resize(64, 64, { fit: "fill" }).greyscale().raw().toBuffer();
  const score = ncc(cropped, thumb);
  return { ok: score >= 0.9, score };
}

/**
 * Where the content sits relative to a centre crop.
 *
 * The thing that actually ruins a card is content near ONE edge: a heading in
 * the top-left corner, a UI panel hugging the left side. A photograph with
 * detail everywhere (or a symmetric composition like Glisse's pill in the middle
 * of a gradient) survives a centre crop untouched. So this measures the two
 * removed bands SEPARATELY and looks for strong edges, which is what glyphs and
 * UI borders produce, not what soft texture does.
 *
 * `hard` counts pixels with a gradient above HARD_EDGE. Flat wallpaper scores
 * 0.0 %, a screenshot with fine UI text scores 3 – 10 %, a dense text block
 * 15 – 25 %. Openvector's left band scores 3.86 % while its right band scores
 * 0.01 %: that asymmetry IS the cut headline.
 */
const HARD_EDGE = 0.35;

function cropDamage(map, w, h, ratio) {
  const kept = centerCropRect(w, h, ratio);
  const keptDetail = meanIn(map, w, kept);
  const keptHard = edgeDensity(map, w, kept, HARD_EDGE);

  const bands = [];
  const pushBand = (label, rect) => {
    if (rect.w <= 0 || rect.h <= 0) return;
    bands.push({
      label,
      ...rect,
      detail: meanIn(map, w, rect),
      hard: edgeDensity(map, w, rect, HARD_EDGE),
    });
  };

  if (kept.x > 0) {
    pushBand("left", { x: 0, y: 0, w: kept.x, h });
    pushBand("right", { x: kept.x + kept.w, y: 0, w: w - kept.x - kept.w, h });
  } else if (kept.y > 0) {
    pushBand("top", { x: 0, y: 0, w, h: kept.y });
    pushBand("bottom", { x: 0, y: kept.y + kept.h, w, h: h - kept.y - kept.h });
  }

  const removedPx = bands.reduce((sum, band) => sum + band.w * band.h, 0);
  const totalPx = w * h;

  // The band with the most hard edges is the one a reader loses the most from.
  let worst = null;
  for (const band of bands) if (!worst || band.hard > worst.hard) worst = band;

  // Asymmetry: one busy band against a quiet opposite band means the picture
  // has a subject pushed to an edge rather than spread across the frame.
  const others = bands.filter((band) => band !== worst);
  const oppositeHard = others.length ? Math.max(...others.map((band) => band.hard)) : 0;

  const sidePercent = bands.length ? (kept.x > 0 ? (kept.x / w) * 100 : (kept.y / h) * 100) : 0;

  return {
    keptDetail,
    keptHard,
    bandDetail: worst ? worst.detail : 0,
    bandHard: worst ? worst.hard : 0,
    bandLabel: worst ? worst.label : "-",
    oppositeHard,
    asymmetry: worst && worst.hard > 0 ? 1 - oppositeHard / worst.hard : 0,
    ratio: keptDetail > 0 && worst ? worst.detail / keptDetail : 0,
    removedPercent: totalPx ? (removedPx / totalPx) * 100 : 0,
    sidePercent,
  };
}

function verdict(damage) {
  // Content is clearly being cut: the removed band carries as much hard detail
  // as the kept area, and it is not mirrored on the other side.
  if (damage.bandHard >= 0.02 && damage.bandHard >= damage.keptHard * 0.6 && damage.asymmetry >= 0.5) {
    return "HIGH";
  }
  // Some content in the band, or a lopsided composition. Worth a look.
  if (damage.bandHard >= 0.008 && damage.bandHard >= damage.keptHard * 0.3) return "MEDIUM";
  if (damage.bandHard >= 0.02) return "WATCH";
  return "OK";
}

// ---------------------------------------------------------------------------
// Catalogue readers
// ---------------------------------------------------------------------------

/** Pairs from data/freebies-listing.ts, parsed like scripts/generate-og-variants.mjs. */
async function readFreebies() {
  const file = path.join(ROOT, "data", "freebies-listing.ts");
  const body = await readFile(file, "utf8");
  const out = [];
  let current = null;
  for (const line of body.split("\n")) {
    const slug = line.match(/^\s*slug:\s*"([^"]+)"/);
    if (slug) {
      current = { slug: slug[1] };
      continue;
    }
    if (!current) continue;
    const thumb = line.match(/^\s*thumb:\s*"([^"]+)"/);
    if (thumb) current.thumb = thumb[1];
    const image = line.match(/^\s*image:\s*"([^"]+)"/);
    if (image) {
      current.image = image[1];
      if (current.thumb) {
        out.push({ ...current });
        current = null;
      }
    }
  }
  return out;
}

/** Cover/thumb pairs from content/blog frontmatter. */
async function readBlog() {
  const dir = path.join(ROOT, "content", "blog");
  const { readdir } = await import("node:fs/promises");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".mdx"));
  const out = [];
  for (const name of files) {
    const raw = await readFile(path.join(dir, name), "utf8");
    const { data } = matter(raw);
    if (!data.coverImage) continue;
    const slug = data.slug ?? name.replace(/\.mdx$/, "");
    const thumb = data.thumbImage ?? data.coverImage;

    // Outpainted thumbs (Step 3) are a 1.264 crop of a regenerated 4:3 scene,
    // not of the original 16:9 cover. The archived 4:3 scene is the real
    // source for that crop, so point the pair at it when it exists.
    let image = data.coverImage;
    if (/-4x3-t1264\.webp$/.test(thumb)) {
      const archived = `/plans/blog-thumb-outpaint-2026-12/${slug}-4x3.png`;
      if (await fileExists(archived)) image = archived;
    }

    out.push({ slug, image, thumb });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/** Resolve a public URL to a file; /plans/... lives at the repo root. */
function resolveImg(rel) {
  return rel.startsWith("/plans/") ? path.join(ROOT, rel) : path.join(PUBLIC, rel);
}
async function fileExists(rel) {
  try { await sharp(resolveImg(rel)).metadata(); return true; } catch { return false; }
}

async function auditPair(item, kind) {
  const srcPath = resolveImg(item.image);
  const thumbPath = resolveImg(item.thumb);

  if (!(await fileExists(item.image))) return { ...item, kind, status: "source missing" };
  if (!(await fileExists(item.thumb))) return { ...item, kind, status: "thumb missing" };

  const srcMeta = await sharp(srcPath).metadata();
  const thumbMeta = await sharp(thumbPath).metadata();
  const thumbRatio = thumbMeta.width / thumbMeta.height;

  const crop = await isCenterCrop(srcPath, thumbPath, thumbRatio);
  if (!crop.ok) {
    return {
      ...item,
      kind,
      status: "not a centre crop",
      srcRatio: +(srcMeta.width / srcMeta.height).toFixed(3),
      thumbRatio: +thumbRatio.toFixed(3),
      correlation: +crop.score.toFixed(3),
    };
  }

  // What the reader actually loses is decided by the frame, not by the file:
  // a 16:9 blog cover reaches the 1.264 menu frame with 14.4% cut per side, and
  // a 4:3 resource thumb with 2.6%. Measure the bands on the SOURCE at the final
  // frame ratio, so both catalogues answer the same question ("did the frame eat
  // content?") instead of being scored on intermediate file sizes.
  const grid = await toGrid(srcPath);
  const map = gradientMap(grid);
  const stage1 = cropDamage(map, grid.w, grid.h, thumbRatio);
  const final = cropDamage(map, grid.w, grid.h, NAV_FRAME_RATIO);

  // Step 2 alone, for the case where the crop was clean but the frame is not.
  const thumbGrid = await toGrid(thumbPath);
  const thumbMap = gradientMap(thumbGrid);
  const stage2 = cropDamage(thumbMap, thumbGrid.w, thumbGrid.h, NAV_FRAME_RATIO);

  const v = verdict(final);

  return {
    ...item,
    kind,
    status: "ok",
    srcRatio: +(srcMeta.width / srcMeta.height).toFixed(3),
    thumbRatio: +thumbRatio.toFixed(3),
    srcSize: `${srcMeta.width}x${srcMeta.height}`,
    thumbSize: `${thumbMeta.width}x${thumbMeta.height}`,
    correlation: +crop.score.toFixed(3),
    // Generation step: source → thumb file.
    cropSidePercent: +stage1.sidePercent.toFixed(1),
    cropRemovedPercent: +stage1.removedPercent.toFixed(1),
    // Final step: source → 1.264 menu frame. This is what the verdict scores.
    finalSidePercent: +final.sidePercent.toFixed(1),
    finalRemovedPercent: +final.removedPercent.toFixed(1),
    bandLabel: final.bandLabel,
    bandHard: +(final.bandHard * 100).toFixed(2),
    keptHard: +(final.keptHard * 100).toFixed(2),
    oppositeHard: +(final.oppositeHard * 100).toFixed(2),
    asymmetry: +final.asymmetry.toFixed(2),
    bandDetail: +final.bandDetail.toFixed(4),
    keptDetail: +final.keptDetail.toFixed(4),
    // Extra cut the frame adds on top of an already clean thumb.
    navSidePercent: +stage2.sidePercent.toFixed(1),
    navBandHard: +(stage2.bandHard * 100).toFixed(2),
    score: +(final.bandHard * 100 * (1 + final.asymmetry)).toFixed(2),
    verdict: v,
  };
}

function fmtRow(r) {
  return (
    `| ${r.verdict} | ${r.kind} | ${r.slug} | ${r.thumbSize} | ${r.finalSidePercent}% | ` +
    `${r.bandLabel} ${r.bandHard}% vs kept ${r.keptHard}% | ${r.oppositeHard}% | ${r.asymmetry} | ${r.score} |`
  );
}

async function main() {
  const mdArg = process.argv.find((a) => a.startsWith("--md="));
  const mdOut = mdArg ? mdArg.split("=")[1] : "plans/thumb-crop-audit-2026-12.md";

  console.log("Reading catalogues…");
  const freebies = await readFreebies();
  const blog = await readBlog();
  console.log(`freebies: ${freebies.length} pairs, blog: ${blog.length} pairs`);

  const rows = [];
  for (const item of freebies) rows.push(await auditPair(item, "resource"));
  for (const item of blog) rows.push(await auditPair(item, "blog"));

  const ok = rows.filter((r) => r.status === "ok");
  const skipped = rows.filter((r) => r.status !== "ok");

  const rank = { HIGH: 0, MEDIUM: 1, WATCH: 2, OK: 3 };
  ok.sort((a, b) => (rank[a.verdict] - rank[b.verdict]) || (b.score - a.score));

  const high = ok.filter((r) => r.verdict === "HIGH");
  const medium = ok.filter((r) => r.verdict === "MEDIUM");
  const watch = ok.filter((r) => r.verdict === "WATCH");

  const header =
    "| Verdict | Kind | Slug | Thumb | Cut per side | Band vs kept | Opposite | Asymmetry | Score |\n" +
    "|---|---|---|---|---|---|---|---|---|";

  const lines = [];
  lines.push("# Аудит обрезки миниатюр");
  lines.push("");
  lines.push(`Пар проверено: **${rows.length}**. Пригодных: ${ok.length}. Пропущено: ${skipped.length}.`);
  lines.push("");
  lines.push(`- HIGH: **${high.length}** — в отрезанной полосе есть плотные края: текст, границы UI, то есть настоящее содержание`);
  lines.push(`- MEDIUM: ${medium.length} — края в полосе есть, но слабее; стоит посмотреть глазами`);
  lines.push(`- WATCH: ${watch.length} — полоса с содержанием, но картина симметричная (содержание есть и в сохранённой части)`);
  lines.push(`- OK: ${ok.length - high.length - medium.length - watch.length}`);
  lines.push("");
  lines.push("## Как читать");
  lines.push("");
  lines.push("- `Thumb` — размер готовой миниатюры.");
  lines.push("- `Cut per side` — сколько процентов кадра срезает рамка мега-меню (158×125 = 1.264) с каждой стороны при финальном соотношении.");
  lines.push("- `Band vs kept` — доля «жёстких краёв» (градиент выше 0.35) в худшей отрезанной полосе и в сохранённой части.");
  lines.push("- `Opposite` — то же для второй полосы. Это главная колонка: если она близка к нулю, содержание стояло у одного края.");
  lines.push("- `Asymmetry` — 1 минус отношение второй полосы к первой. 1.0 значит, что содержание только с одной стороны.");
  lines.push("- `Score` — bandHard × (1 + asymmetry) × 100, для сортировки.");
  lines.push("");
  lines.push("Почему порог именно такой: однородный градиент даёт 0.00 % жёстких краёв (Glisse после замены — 0.00 / 0.00), мелкий UI-текст 3–10 %, плотный блок текста 15–25 %. Обрезка считается опасной, когда полоса набирает не меньше 2 % и при этом заметно детальнее противоположной: именно так выглядит срезанный заголовок.");
  lines.push("");
  lines.push("Вердикт считается по финальной геометрии «исходник → рамка 1.264», а не по промежуточному файлу: именно её видит читатель.");
  lines.push("");

  if (high.length) {
    lines.push("## HIGH — режется содержание");
    lines.push("");
    lines.push(header);
    for (const r of high) lines.push(fmtRow(r));
    lines.push("");
  }
  if (medium.length) {
    lines.push("## MEDIUM — стоит посмотреть глазами");
    lines.push("");
    lines.push(header);
    for (const r of medium) lines.push(fmtRow(r));
    lines.push("");
  }
  if (watch.length) {
    lines.push("## WATCH — полоса детальная");
    lines.push("");
    lines.push(header);
    for (const r of watch) lines.push(fmtRow(r));
    lines.push("");
  }

  if (skipped.length) {
    lines.push("## Пропущено");
    lines.push("");
    lines.push("| Причина | Kind | Slug | Детали |");
    lines.push("|---|---|---|---|");
    for (const r of skipped) {
      const detail =
        r.status === "not a centre crop"
          ? `correlation ${r.correlation}, ${r.srcRatio} → ${r.thumbRatio}`
          : "-";
      lines.push(`| ${r.status} | ${r.kind} | ${r.slug} | ${detail} |`);
    }
    lines.push("");
  }

  lines.push("## Полный список");
  lines.push("");
  lines.push(header);
  for (const r of ok) lines.push(fmtRow(r));
  lines.push("");

  await mkdir(path.dirname(path.join(ROOT, mdOut)), { recursive: true });
  await writeFile(path.join(ROOT, mdOut), lines.join("\n"), "utf8");
  await writeFile(
    path.join(ROOT, mdOut.replace(/\.md$/, ".json")),
    JSON.stringify({ generated: new Date().toISOString(), rows }, null, 2),
    "utf8",
  );

  console.log("");
  console.log(`HIGH ${high.length} / MEDIUM ${medium.length} / WATCH ${watch.length} / OK ${ok.length - high.length - medium.length - watch.length}`);
  console.log(`report: ${mdOut}`);
  console.log("");
  for (const r of high.slice(0, 20)) {
    console.log(
      `HIGH   ${r.kind.padEnd(8)} ${r.slug.slice(0, 44).padEnd(45)} ` +
        `${r.finalSidePercent}% side, ${r.bandLabel} ${r.bandHard}% vs opposite ${r.oppositeHard}% (asym ${r.asymmetry})`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
