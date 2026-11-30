// Генерация кандидатов картинок через Venice API.
// Запуск: node plans/m3e-guide/gen.mjs [id-префикс ...]   (например: 03 05)
// Ключ берётся из .env.local (VENICE_API_KEY) и нигде не печатается.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "plans/m3e-guide");
const OUT = path.join(DIR, "candidates");
const cfg = JSON.parse(fs.readFileSync(path.join(DIR, "prompts.json"), "utf8"));

const env = fs.readFileSync(path.join(ROOT, ".env.local"), "utf8");
const key = env.match(/^VENICE_API_KEY=(.*)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
if (!key) throw new Error("VENICE_API_KEY not found in .env.local");

const filters = process.argv.slice(2);
const jobs = cfg.jobs.filter((j) => !filters.length || filters.some((f) => j.id.startsWith(f)));
fs.mkdirSync(OUT, { recursive: true });

async function run(job) {
  const file = path.join(OUT, `${job.id}.png`);
  if (fs.existsSync(file)) return console.log(`skip ${job.id} (exists)`);
  const body = {
    model: cfg.model,
    prompt: `${cfg.anchor}\n\n${job.prompt}`,
    style_preset: cfg.style_preset,
    aspect_ratio: job.aspect_ratio,
    resolution: cfg.resolution,
    format: "png",
    safe_mode: false,
    hide_watermark: true,
  };
  const t0 = Date.now();
  const res = await fetch("https://api.venice.ai/api/v1/image/generate", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    console.log(`FAIL ${job.id}: ${res.status} ${(await res.text()).slice(0, 300)}`);
    return;
  }
  const violation = res.headers.get("x-venice-is-content-violation");
  const json = await res.json();
  fs.writeFileSync(file, Buffer.from(json.images[0], "base64"));
  console.log(`ok ${job.id} ${job.aspect_ratio} ${((Date.now() - t0) / 1000).toFixed(1)}s violation=${violation}`);
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await run(queue.shift());
  }),
);
