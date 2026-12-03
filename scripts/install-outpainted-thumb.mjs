#!/usr/bin/env node
/**
 * Install one outpainted 4:3 scene as the blog thumbnail.
 *
 *   node scripts/install-outpainted-thumb.mjs <slug> <path-to-4x3-png>
 *
 * - centre-crops the 4:3 source to the 1.264 menu frame and writes 800x633 q82
 * - new file name <slug>-4x3-t1264.webp (project rule: replaced picture => new name)
 * - rewrites the post's thumbImage frontmatter (plain line or `>-` block)
 * - archives the 4:3 source in plans/blog-thumb-outpaint-2026-12/
 * - deletes the previous thumb file if it is no longer referenced elsewhere
 */

import { readFile, writeFile, mkdir, copyFile, unlink } from "node:fs/promises";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [, , slug, srcArg] = process.argv;
if (!slug || !srcArg) {
  console.error("usage: node scripts/install-outpainted-thumb.mjs <slug> <4x3.png>");
  process.exit(1);
}
if (!existsSync(srcArg)) { console.error("src not found:", srcArg); process.exit(1); }

const DIR = "content/blog";
const mdxPath = path.join(DIR, `${slug}.mdx`);
if (!existsSync(mdxPath)) { console.error("mdx not found:", mdxPath); process.exit(1); }

const NEW_THUMB = `public/blog/covers/thumbs/${slug}-4x3-t1264.webp`;
const ARCHIVE_DIR = "plans/blog-thumb-outpaint-2026-12";
const ARCHIVE = path.join(ARCHIVE_DIR, `${slug}-4x3.png`);

// 1. crop 4:3 -> 1.264, 800x633 q82
const m = await sharp(srcArg).metadata();
const R = 1.264;
let cw = m.width, ch = Math.round(cw / R);
if (ch > m.height) { ch = m.height; cw = Math.round(ch * R); }
const left = Math.round((m.width - cw) / 2), top = Math.round((m.height - ch) / 2);
await sharp(srcArg).extract({ left, top, width: cw, height: ch }).resize(800, 633, { fit: "fill" }).webp({ quality: 82 }).toFile(NEW_THUMB);
const nm = await sharp(NEW_THUMB).metadata();
console.log(`thumb   ${NEW_THUMB} ${nm.width}x${nm.height} (${(nm.width / nm.height).toFixed(3)})`);

// 2. archive source
await mkdir(ARCHIVE_DIR, { recursive: true });
await copyFile(srcArg, ARCHIVE);
console.log(`archive ${ARCHIVE}`);

// 3. read old thumb from frontmatter, then rewrite
let mdx = await readFile(mdxPath, "utf8");
const plain = mdx.match(/^thumbImage:\s*(\S+\.webp)\s*$/m);
const block = mdx.match(/^(thumbImage:\s*>-\s*\r?\n\s*)(\S+\.webp)\s*$/m);
const oldThumb = plain ? plain[1] : block ? block[2] : null;

const newRel = `/blog/covers/thumbs/${slug}-4x3-t1264.webp`;
if (plain) {
  mdx = mdx.replace(/^thumbImage:\s*\S+\.webp\s*$/m, `thumbImage: ${newRel}`);
} else if (block) {
  mdx = mdx.replace(/^(thumbImage:\s*>-\s*\r?\n\s*)\S+\.webp\s*$/m, `$1${newRel}`);
} else {
  // no thumbImage yet: insert after coverImage line
  mdx = mdx.replace(/^(coverImage:\s*.*)$/m, `$1\nthumbImage: ${newRel}`);
}
await writeFile(mdxPath, mdx);
console.log(`frontmatter -> ${newRel}`);

// 4. delete old thumb if unreferenced
if (oldThumb && oldThumb !== newRel) {
  const oldAbs = path.join("public", oldThumb.replace(/^\//, ""));
  const readSafe = (p) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };
  let refs = 0;
  const check = (dir) => {
    for (const f of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, f.name);
      if (f.isDirectory()) check(p);
      else if (/\.(mdx|ts|tsx|json)$/.test(f.name)) {
        if (readSafe(p).includes(oldThumb)) refs++;
      }
    }
  };
  for (const d of ["content", "data", "components", "pages"]) if (existsSync(d)) check(d);
  if (refs === 0 && existsSync(oldAbs)) { await unlink(oldAbs); console.log(`deleted old ${oldThumb}`); }
  else console.log(`kept old ${oldThumb} (refs=${refs} or missing)`);
}
