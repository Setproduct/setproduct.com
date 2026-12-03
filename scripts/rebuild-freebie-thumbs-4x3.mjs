#!/usr/bin/env node
/**
 * Пересборка миниатюр ресурсов в честные 800×600 (4:3).
 *
 * Зачем: часть миниатюр в public/freebies/thumbs не 4:3, а широкая копия
 * исходника (или наоборот — вертикальная). В рамке карточки 4:3 такая
 * миниатюра либо получает большой срез содержания, либо ломает высоту
 * сетки в листинге.
 *
 * Скрипт НЕ перезаписывает существующие файлы: по правилу проекта каждая
 * новая миниатюра получает новое имя, иначе браузер и кеш Vercel/Next
 * продолжат отдавать старые байты по неизменившемуся URL.
 *
 * Запуск:
 *   node scripts/rebuild-freebie-thumbs-4x3.mjs --dry   (только план)
 *   node scripts/rebuild-freebie-thumbs-4x3.mjs         (запись файлов)
 */

import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT_W = 800;
const OUT_H = 600;
const OUT_RATIO = OUT_W / OUT_H; // 1.3333
const QUALITY = 82;

const DRY = process.argv.includes("--dry");

/**
 * focus — доля от 0 до 1 по той оси, где есть запас кадра.
 *   0   — крайнее левое/верхнее положение
 *   0.5 — центр (по умолчанию)
 *   1   — крайнее правое/нижнее
 * Выбор сделан по контактным листам: кадр ставится туда, где стоит
 * смысловой объект (вордмарк, сайдбар, шапка документа).
 *
 * mode:
 *   cover — обычный кроп «заполнить область»
 *   pad   — вписать целиком на заливку цветом фона (для скриншотов
 *           терминала, где обрезка ломает левую кромку окна)
 */
const PLAN = [
  // slug, source, focus, mode
  { slug: "mobile-tables-several-themes", src: "/freebies/freebies-ios-tables.webp", focus: 0.125 },
  { slug: "rea", src: "/freebies/freebie-rea.webp", focus: 0 },
  { slug: "sfinterface-numbers", src: "/freebies/freebie-sfinterface-numbers.webp", focus: 0 },
  { slug: "liquid-glass", src: "/freebies/freebie-liquid-glass.webp", focus: 0.5 },
  { slug: "orion-dark-templates", src: "/freebies/freebie-orion.webp", focus: 0 },
  { slug: "m3e-canvas", src: "/freebies/freebie-m3e-canvas.webp", focus: 0 },
  { slug: "runeicons", src: "/freebies/freebie-runeicons.webp", focus: 0 },
  { slug: "pdfcn", src: "/freebies/freebie-pdfcn.webp", focus: 0.5 },
  { slug: "shopping-layout-for-web-app", src: "/freebies/cover-ecommerce.webp", focus: 0.5 },
  { slug: "panda-dashboard-template", src: "/freebies/Analytics_Dashboard_.webp", focus: 0 },
  { slug: "amicro", src: "/freebies/freebie-amicro.webp", focus: 0.5 },
  { slug: "rome-ui-kit-lite", src: "/freebies/freebie-rome.webp", focus: 0.25 },
  { slug: "responsive-imagery-cards", src: "/freebies/freebie-cards.webp", focus: 0.5 },
  { slug: "design-system-starter", src: "/freebies/freebie-design-syste.webp", focus: 0.5 },
  { slug: "fonts-playground", src: "/freebies/freebie-fonts.webp", focus: 0 },
  // Источник — сама миниатюра: «исходник» здесь сетка иконок, а не баннер.
  { slug: "react-useanimations", src: "/freebies/thumbs/freebie-react-useanimations-v2.webp", focus: 0.5 },
  { slug: "ios-datepickers", src: "/freebies/freebie-ios-pickers.webp", focus: 0.25 },
  { slug: "invoice", src: "/freebies/freebie-invoice.webp", focus: 0 },
  // Исходник — GIF, первый кадр пустой. Читаемый кадр только в миниатюре.
  { slug: "fsearch", src: "/freebies/thumbs/freebie-fsearch.webp", focus: 0.5, mode: "pad" },
];

function outName(entry) {
  const suffix = entry.mode === "pad" ? "-pad-4x3-q82.webp" : "-4x3-q82.webp";
  return `${entry.slug}${suffix}`;
}

function box(w, h) {
  if (w / h > OUT_RATIO) {
    const cw = Math.round(h * OUT_RATIO);
    return { cw, ch: h, xr: w - cw, yr: 0, axis: "x" };
  }
  const ch = Math.round(w / OUT_RATIO);
  return { cw: w, ch, xr: 0, yr: h - ch, axis: "y" };
}

async function makeCover(absSrc, focus) {
  const m = await sharp(absSrc, { animated: false }).metadata();
  const { cw, ch, xr, yr } = box(m.width, m.height);
  return {
    buffer: await sharp(absSrc, { animated: false })
      .extract({
        left: Math.round(xr * focus),
        top: Math.round(yr * focus),
        width: cw,
        height: ch,
      })
      .resize(OUT_W, OUT_H, { fit: "fill" })
      .webp({ quality: QUALITY, effort: 5 })
      .toBuffer(),
    meta: { srcW: m.width, srcH: m.height, cutX: cw / m.width, cutY: ch / m.height },
  };
}

async function makePad(absSrc) {
  const m = await sharp(absSrc, { animated: false }).metadata();
  // Цвет фона берём из пикселя внутри скриншота: у тёмных терминалов
  // это фон окна, а не чёрный кадр GIF.
  const { data } = await sharp(absSrc, { animated: false })
    .extract({ left: 4, top: 4, width: 1, height: 1 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const background = { r: data[0], g: data[1], b: data[2] };

  const innerW = Math.round(OUT_W * 0.96);
  const innerH = Math.round((innerW * m.height) / m.width);
  const inner = await sharp(absSrc, { animated: false })
    .resize(innerW, innerH, { fit: "inside" })
    .webp({ quality: QUALITY })
    .toBuffer();

  return {
    buffer: await sharp({ create: { width: OUT_W, height: OUT_H, channels: 3, background } })
      .composite([
        {
          input: inner,
          left: Math.round((OUT_W - innerW) / 2),
          top: Math.round((OUT_H - innerH) / 2),
        },
      ])
      .webp({ quality: QUALITY, effort: 5 })
      .toBuffer(),
    meta: { srcW: m.width, srcH: m.height, pad: true, background },
  };
}

async function main() {
  const outDir = path.join("public", "freebies", "thumbs");
  if (!fs.existsSync(outDir)) {
    console.error(`Нет папки ${outDir}`);
    process.exit(1);
  }

  const results = [];
  let skipped = 0;

  for (const entry of PLAN) {
    const absSrc = path.join("public", entry.src.replace(/^\//, ""));
    if (!fs.existsSync(absSrc)) {
      console.error(`!! нет исходника: ${entry.src} (${entry.slug})`);
      skipped += 1;
      continue;
    }

    const name = outName(entry);
    const absOut = path.join(outDir, name);

    if (fs.existsSync(absOut)) {
      console.log(`= уже есть, пропускаю: ${name}`);
      skipped += 1;
      continue;
    }

    const made = entry.mode === "pad" ? await makePad(absSrc) : await makeCover(absSrc, entry.focus);
    const km = await sharp(made.buffer).metadata();
    const kb = Math.round(made.buffer.length / 1024);

    results.push({
      slug: entry.slug,
      from: entry.src,
      to: `/freebies/thumbs/${name}`,
      size: `${km.width}x${km.height}`,
      kb,
      focus: entry.mode === "pad" ? "pad" : entry.focus,
    });

    if (!DRY) {
      fs.writeFileSync(absOut, made.buffer);
    }
  }

  console.log("");
  console.log(DRY ? "ПЛАН (--dry, файлы не записаны)" : "ГОТОВО");
  console.log("");
  for (const r of results) {
    console.log(
      [
        r.slug.padEnd(30),
        r.size.padEnd(9),
        `${String(r.kb).padStart(3)} КБ`,
        `focus=${String(r.focus).padEnd(5)}`,
        r.to,
      ].join(" | ")
    );
  }
  console.log("");
  console.log(`собрано: ${results.length}, пропущено: ${skipped}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
