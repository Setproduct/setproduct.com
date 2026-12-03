#!/usr/bin/env node
/**
 * Outpaint several blog covers to 4:3 via the Venice edit endpoint.
 *
 *   node --env-file=.env.local scripts/outpaint-batch.mjs slug1 slug2 ...
 *
 * Saves each result to .tmp-gen/<slug>-outpaint-<stamp>.png. Skips a slug if a
 * fresh (<24h) outpaint file already exists. Concurrency 2 to stay gentle.
 * Nothing under public/ is touched; install is a separate, deliberate step.
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync, readdirSync, statSync, readFileSync } from "node:fs";
import path from "node:path";

const slugs = process.argv.slice(2);
if (!slugs.length) { console.error("usage: node --env-file=.env.local scripts/outpaint-batch.mjs <slug...>"); process.exit(1); }

const KEY = process.env.VENICE_API_KEY;
const BASE = (process.env.VENICE_BASE_URL || "https://api.venice.ai/api/v1").replace(/\/+$/, "");
const MODEL = process.env.VENICE_EDIT_MODEL || "nano-banana-2-1-edit";
if (!KEY) { console.error("VENICE_API_KEY missing"); process.exit(1); }

const PROMPT =
  "Extend this image's canvas to a 4:3 aspect ratio by adding matching background above and below the existing picture. " +
  "Keep the entire original composition exactly as it is, unchanged and in its current position, including every element, " +
  "all text and every object near the left and right edges. Only fill the new top and bottom areas by continuing the " +
  "existing background seamlessly (no new objects, no text, no logos). Do not crop or remove anything.";

await mkdir(".tmp-gen", { recursive: true });

function freshOutput(slug) {
  const out = ".tmp-gen";
  const files = readdirSync(out).filter((f) => f.startsWith(`${slug}-outpaint-`) && f.endsWith(".png"));
  if (!files.length) return null;
  files.sort();
  const p = path.join(out, files[files.length - 1]);
  const ageMs = Date.now() - statSync(p).mtimeMs;
  return ageMs < 24 * 3600 * 1000 ? p : null;
}

function coverFor(slug) {
  // Prefer the coverImage declared in frontmatter; fall back to <slug>.webp.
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
  const guess = path.join("public/blog/covers", `${slug}.webp`);
  return existsSync(guess) ? guess : null;
}

async function run(slug) {
  const cached = freshOutput(slug);
  if (cached) { console.log(`skip ${slug} (${path.basename(cached)})`); return; }
  const coverAbs = coverFor(slug);
  if (!coverAbs) { console.log(`miss ${slug} (no cover)`); return; }
  const png = await readFile(coverAbs);
  const t0 = Date.now();
  let res, buf;
  for (let attempt = 1; attempt <= 3; attempt++) {
    // FormData body is a one-shot stream; rebuild it on every retry.
    const form = new FormData();
    form.append("model", MODEL);
    form.append("prompt", PROMPT);
    form.append("aspect_ratio", "4:3");
    form.append("resolution", "1K");
    form.append("safe_mode", "false");
    form.append("image", new Blob([png], { type: "image/webp" }), `${slug}.webp`);
    try {
      res = await fetch(`${BASE}/image/edit`, { method: "POST", headers: { Authorization: `Bearer ${KEY}` }, body: form });
      if (!res.ok) {
        let msg = "";
        try { msg = JSON.stringify(await res.json()).slice(0, 200); } catch { msg = await res.text().then(t => t.slice(0, 200)).catch(() => ""); }
        console.log(`FAIL ${slug} ${res.status} ${msg}`);
        return;
      }
      buf = Buffer.from(await res.arrayBuffer());
      break;
    } catch (e) {
      if (attempt === 3) { console.log(`NETFAIL ${slug} ${e.code || e.message}`); return; }
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
  const p = `.tmp-gen/${slug}-outpaint-${stamp}.png`;
  await writeFile(p, buf);
  console.log(`ok ${slug} ${((Date.now() - t0) / 1000).toFixed(1)}s ${Math.round(buf.length / 1024)}KB`);
}

const queue = [...slugs];
await Promise.all(Array.from({ length: 1 }, async () => { while (queue.length) await run(queue.shift()); }));
console.log("done");
