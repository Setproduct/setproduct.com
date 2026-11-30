// Converts plans/m3e-guide/candidates/*.png to public/_review/m3e/*.webp
// (quality 80, full 2K size). Skips files that are already up to date.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const src = "plans/m3e-guide/candidates";
const out = "public/_review/m3e";
fs.mkdirSync(out, { recursive: true });

let done = 0;
let skipped = 0;
for (const f of fs.readdirSync(src).filter((n) => n.endsWith(".png")).sort()) {
  const from = path.join(src, f);
  const to = path.join(out, f.replace(/\.png$/, ".webp"));
  if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) {
    skipped++;
    continue;
  }
  await sharp(from).webp({ quality: 80 }).toFile(to);
  done++;
}
console.log(`converted ${done}, skipped ${skipped}`);
