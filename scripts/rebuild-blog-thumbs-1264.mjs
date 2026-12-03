#!/usr/bin/env node
/**
 * Пересборка блог-миниатюр в пропорцию рамки мега-меню (158×125 = 1.264).
 *
 * Зачем: миниатюры блога генерировались в 16:9 (800×450). В рамке 1.264
 * такая миниатюра теряет по 14.4 % с каждой стороны, то есть 29 % ширины.
 * Пересборка в 800×633 убирает срез в меню совсем.
 *
 * Побочный эффект на другие рамки (замерено на ширине 1440):
 *   карточка главной, высокая (4n+1): 1.171 — было 17.1 % среза, стало 3.7 %
 *   карточка главной, широкая (4n+2): 1.275 — было 14.1 %, стало 0.4 %
 *   мега-меню:                        1.264 — было 14.4 %, стало 0
 *   advertise-панель:                 1.500 — было 7.8 %, стало 7.9 %
 * То есть главная и меню выигрывают, теряет только advert 96×64, который
 * показывает не блог, а freebies.
 *
 * Источник: полноразмерная обложка `coverImage` (там 1280–2560 px), а не
 * прежняя 800-пиксельная миниатюра. Если из обложки получается кадр ниже
 * MIN_CROP_H по высоте, берётся прежняя миниатюра — иначе апскейл мылит.
 *
 * Файлы получают НОВОЕ имя (`<name>-t1264.webp`): по правилу проекта
 * существующие файлы не перезаписываются, иначе браузер и кеш Vercel/Next
 * продолжат отдавать старые байты по неизменившемуся URL.
 *
 * Запуск:
 *   node scripts/rebuild-blog-thumbs-1264.mjs --dry          (только план)
 *   node scripts/rebuild-blog-thumbs-1264.mjs --write-data   (плюс правка MDX)
 */

import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import sharp from "sharp";

const OUT_W = 800;
const OUT_H = Math.round(OUT_W / (158 / 125)); // 633
const FRAME_RATIO = 158 / 125;
const QUALITY = 80;
const MIN_CROP_H = 450;
const SUFFIX = "-t1264";

const DRY = process.argv.includes("--dry");
const WRITE_DATA = process.argv.includes("--write-data");

const BLOG_DIR = "content/blog";
const THUMB_DIR = path.join("public", "blog", "covers", "thumbs");

function readFrontmatter(txt) {
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  return yaml.load(m[1]);
}

function cropBox(w, h) {
  if (w / h > FRAME_RATIO) {
    const cw = Math.round(h * FRAME_RATIO);
    return { cw, ch: h, xr: w - cw, yr: 0 };
  }
  const ch = Math.round(w / FRAME_RATIO);
  return { cw: w, ch, xr: 0, yr: h - ch };
}

async function makeThumb(srcAbs) {
  const m = await sharp(srcAbs, { animated: false }).metadata();
  const { cw, ch, xr, yr } = cropBox(m.width, m.height);
  const buffer = await sharp(srcAbs, { animated: false })
    .extract({ left: Math.round(xr / 2), top: Math.round(yr / 2), width: cw, height: ch })
    .resize(OUT_W, OUT_H, { fit: "fill" })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer();
  return { buffer, cropH: ch, srcW: m.width, srcH: m.height };
}

async function main() {
  if (!fs.existsSync(THUMB_DIR)) {
    console.error(`Нет папки ${THUMB_DIR}`);
    process.exit(1);
  }

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx")).sort();
  const done = [];
  const fromCover = [];
  const fromThumb = [];
  const skipped = [];
  const dataEdits = [];

  for (const file of files) {
    const abs = path.join(BLOG_DIR, file);
    const txt = fs.readFileSync(abs, "utf8");
    const fm = readFrontmatter(txt);
    if (!fm || !fm.coverImage || !fm.thumbImage) {
      skipped.push({ file, reason: "нет coverImage/thumbImage" });
      continue;
    }

    const slug = file.replace(/\.mdx$/, "");
    const coverRel = String(fm.coverImage);
    const thumbRel = String(fm.thumbImage);

    // Уже пересобрано — не трогаем.
    if (thumbRel.includes(SUFFIX)) {
      skipped.push({ file, reason: "уже " + SUFFIX });
      continue;
    }

    const coverAbs = path.join("public", coverRel.replace(/^\//, ""));
    const thumbAbs = path.join("public", thumbRel.replace(/^\//, ""));

    // Новое имя: та же папка thumbs, базовое имя от текущей миниатюры.
    const base = path.basename(thumbRel).replace(/\.webp$/, "");
    const outName = `${base}${SUFFIX}.webp`;
    const outRel = "/blog/covers/thumbs/" + outName;
    const outAbs = path.join(THUMB_DIR, outName);

    if (fs.existsSync(outAbs)) {
      skipped.push({ file, reason: "файл уже есть" });
      // Путь в данных всё равно надо поправить.
      dataEdits.push({ file, abs, from: thumbRel, to: outRel, reused: true });
      continue;
    }

    let source = null;
    let cropH = 0;
    let usedFrom = null;
    let thumbCropArea = 0;

    if (fs.existsSync(thumbAbs)) {
      const md = await sharp(thumbAbs, { animated: false }).metadata();
      const box = cropBox(md.width, md.height);
      thumbCropArea = box.cw * box.ch;
    }

    // Обложка выигрывает, только если кадр из неё не мельче MIN_CROP_H
    // и при этом больше кадра из прежней миниатюры. Иначе апскейл мылит.
    if (fs.existsSync(coverAbs)) {
      const md = await sharp(coverAbs, { animated: false }).metadata();
      const box = cropBox(md.width, md.height);
      const area = box.cw * box.ch;
      if (box.ch >= MIN_CROP_H && area > thumbCropArea) {
        source = coverAbs;
        cropH = box.ch;
        usedFrom = "cover";
      }
    }

    if (!source && fs.existsSync(thumbAbs)) {
      const md = await sharp(thumbAbs, { animated: false }).metadata();
      source = thumbAbs;
      cropH = cropBox(md.width, md.height).ch;
      usedFrom = "thumb";
    }

    if (!source) {
      skipped.push({ file, reason: "нет источника" });
      continue;
    }

    const made = await makeThumb(source);
    if (!DRY) fs.writeFileSync(outAbs, made.buffer);

    const rec = { slug, out: outRel, kb: Math.round(made.buffer.length / 1024), cropH: made.cropH, src: `${made.srcW}x${made.srcH}` };
    done.push(rec);
    (usedFrom === "cover" ? fromCover : fromThumb).push(rec);
    dataEdits.push({ file, abs, from: thumbRel, to: outRel });
  }

  if (WRITE_DATA && !DRY) {
    let edited = 0;
    for (const e of dataEdits) {
      const txt = fs.readFileSync(e.abs, "utf8");
      if (!txt.includes(e.from)) continue;
      // Правим только строку thumbImage: одна замена на файл.
      const next = txt.replace(
        new RegExp(`^(thumbImage:\\s*)${e.from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m"),
        `$1${e.to}`,
      );
      if (next !== txt) {
        fs.writeFileSync(e.abs, next);
        edited += 1;
      }
    }
    console.log(`\nfrontmatter обновлён: ${edited} файлов`);
  }

  console.log("");
  console.log(DRY ? "ПЛАН (--dry, файлы не записаны)" : "ГОТОВО");
  console.log(`размер: ${OUT_W}x${OUT_H}, q${QUALITY}, суффикс ${SUFFIX}`);
  console.log(`собрано: ${done.length} (из обложки ${fromCover.length}, из миниатюры ${fromThumb.length})`);
  console.log(`пропущено: ${skipped.length}`);
  if (skipped.length) {
    const byReason = {};
    for (const s of skipped) byReason[s.reason] = (byReason[s.reason] || 0) + 1;
    for (const [r, n] of Object.entries(byReason)) console.log(`  ${r}: ${n}`);
  }
  if (fromThumb.length) {
    console.log("\nиз прежней миниатюры (обложка мельче кадра):");
    fromThumb.forEach((r) => console.log(`  ${r.slug.padEnd(50)} src=${r.src}`));
  }
  if (DRY) {
    console.log("\nпервые 10:");
    done.slice(0, 10).forEach((r) => console.log(`  ${r.slug.padEnd(46)} ${r.kb} КБ ${r.out}`));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
