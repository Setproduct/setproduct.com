#!/usr/bin/env node
// Механический аудит MDX-поста по правилам из AGENTS.md и трёх скиллов.
// Не заменяет чтение глазами: он ловит то, что можно посчитать.
//
// Запуск:  node scripts/audit-mdx-post.mjs content/blog/<slug>.mdx
// Выход:   0 — все жёсткие правила прошли, 1 — есть FAIL.

import fs from "node:fs";
import path from "node:path";

const isSelfTest = process.argv.includes("--self-test");
const file = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!file && !isSelfTest) {
  console.error("Укажи файл: node scripts/audit-mdx-post.mjs content/blog/<slug>.mdx");
  console.error("Самопроверка: node scripts/audit-mdx-post.mjs --self-test");
  process.exit(2);
}

// В режиме --self-test файл не читается: проверяется только сам инструмент.
const raw = isSelfTest ? "" : fs.readFileSync(file, "utf8");
const lines = raw.split("\n");
const fails = [];
const warns = [];

const fail = (rule, msg) => fails.push({ rule, msg });
const warn = (rule, msg) => warns.push({ rule, msg });

// ---------- frontmatter ----------
if (lines[0] !== "---") {
  fail("frontmatter", `строка 1 не "---", а ${JSON.stringify(lines[0])}`);
}
const delimiters = lines.reduce((acc, l, i) => (l === "---" ? [...acc, i] : acc), []);
if (delimiters.length < 2) {
  fail("frontmatter", `разделителей "---" найдено ${delimiters.length}, нужно минимум 2`);
}
const fmEnd = delimiters.length >= 2 ? delimiters[1] : 0;
const fm = lines.slice(1, fmEnd).join("\n");
const body = lines.slice(fmEnd + 1).join("\n");

const cyrillic = (raw.match(/[А-Яа-яЁё]/g) || []).length;
if (cyrillic > 0) fail("frontmatter", `кириллица в файле: ${cyrillic} символов`);

// ---------- helpers ----------
function fmValue(key) {
  const single = new RegExp(`^${key}:\\s*'([^']*)'`, "m").exec(fm);
  if (single) return single[1];
  const dbl = new RegExp(`^${key}:\\s*"([^"]*)"`, "m").exec(fm);
  if (dbl) return dbl[1];
  const bare = new RegExp(`^${key}:\\s*([^\\n>][^\\n]*)`, "m").exec(fm);
  return bare ? bare[1].trim() : null;
}

const lineOf = (needle) => {
  const i = lines.findIndex((l) => l.includes(needle));
  return i === -1 ? "?" : i + 1;
};

// ---------- title / metaTitle / description ----------
const title = fmValue("title");
if (title === null) fail("title", "поле отсутствует");
else {
  if (title.length < 60 || title.length > 65)
    fail("title", `длина ${title.length}, нужно 60-65`);
  if (title.includes(":")) fail("title", "двоеточие запрещено");
  if (/\b(complete|comprehensive|ultimate|definitive)\b/i.test(title))
    fail("title", "запрещённое generic-слово");
}

const metaTitle = fmValue("metaTitle");
if (metaTitle) {
  if (metaTitle.length > 65) fail("metaTitle", `длина ${metaTitle.length}, максимум 65`);
  if (metaTitle.includes(":")) fail("metaTitle", "двоеточие запрещено");
}

const desc = fmValue("description");
if (desc) {
  if (desc.length < 130 || desc.length > 160)
    fail("description", `длина ${desc.length}, нужно 130-160`);
  if (["ready to get started", "let's go", "dive in", "get started today"].some((p) => desc.toLowerCase().includes(p)))
    fail("description", "запрещённый призыв в description");
} else {
  fail("description", "поле отсутствует");
}

// ---------- заголовки ----------
const headings = body.split("\n").map((l, i) => ({ l, i })).filter(({ l }) => /^#{2,3} /.test(l));

for (const { l, i } of headings) {
  if (l.includes(":")) fail("heading-colon", `строка ${i + fmEnd + 2}: ${l.slice(0, 70)}`);
}

const ABBREV = new Set(
  (
    "UI UX AI ML CSS HTML JS TS API ARIA SEO CTA FAQ MDX JSON XML YAML SaaS KYC GDPR OS iOS IDE CLI CRUD REST HTTP URL DOM SVG PDF PNG WebP AVIF " +
    "Setproduct Figma Material Tailwind Next.js React Vue Angular Webflow Vercel Resend Google Apple Microsoft Adobe Notion Slack Linear Stripe GitHub Dribbble " +
    "II III IV WCAG NN/g Windows Aqua Macintosh Pixel Operator Silkscreen VT323 Playdate Teenage Engineering Panic Poolsuite Y2K CSS3 HTML5"
  )
    .split(/\s+/)
    .filter(Boolean)
);
const TITLE_CASE_OK = /^([A-Z][a-z]*[.']?)$/;

for (const { l, i } of headings) {
  const text = l.replace(/^#{2,3}\s+/, "").trim();
  const words = text.split(/\s+/);
  const suspected = words
    .map((w, idx) => ({ w, idx }))
    .filter(({ w, idx }) => {
      if (idx === 0) return false;
      if (w === "I") return false; // местоимение первого лица всегда с заглавной
      if (ABBREV.has(w)) return false;
      if (/^[A-Z0-9]{2,5}$/.test(w)) return false; // аббревиатуры, UI, CSS
      if (!TITLE_CASE_OK.test(w)) return false;
      const prev = words[idx - 1] || "";
      if (prev.endsWith(":")) return false; // после двоеточия допустимо
      return true;
    })
    .map(({ w }) => w);
  if (suspected.length) warn("sentence-case", `строка ${i + fmEnd + 2}: ${suspected.join(", ")} в «${text.slice(0, 60)}»`);
}

// ---------- em-dash ----------
const emDash = (raw.match(/—/g) || []).length;
if (emDash > 2) fail("em-dash", `${emDash} штук, максимум 2`);

// ---------- антитеза: семейство форм ----------
const antiChecks = [
  { name: "Not X, but Y", re: /not\s+[^.,;!?]{1,60}?,\s+but\b/gi },
  { name: "^Not", re: /^Not\s+\w/gi },
  { name: "It's not just X", re: /it['’]?s\s+not\s+just\b/gi },
  { name: "Whether you're X or Y", re: /whether\s+you['’]?re\b/gi },
  { name: "X, not Y", re: /,\s+not\s+[a-z]/gi },
  { name: "X. Not Y.", re: /\.\s+Not\s+[A-Za-z]/g },
  { name: "rather than", re: /\brather\s+than\b/gi },
  { name: "instead of", re: /\binstead\s+of\b/gi },
  {
    name: "From X to Y",
    // Структурный шаблон ищет абстрактные категории без артикля с двух сторон.
    // Пространственные и служебные связки (from the top edge to the middle,
    // from and how to use) — не он, поэтому отсекаются слева и справа.
    re: /\bfrom\s+(?!the\b|a\b|an\b|and\b|how\b)([a-z][a-z-]{2,}(?:\s+[a-z][a-z-]{2,})?)\s+to\s+(?!the\b|a\b|an\b|use\b|make\b|be\b|get\b|find\b|see\b|middle\b|top\b|bottom\b)([a-z][a-z-]{2,})/gi,
  },
];
const antiHits = [];
for (const { name, re } of antiChecks) {
  const found = [...raw.matchAll(re)].filter((m) => !/^\s*$/.test(m[0]));
  if (found.length) antiHits.push({ name, count: found.length, samples: found.slice(0, 3).map((m) => m[0].trim()) });
}
if (antiHits.length) {
  fail(
    "antithesis",
    antiHits.map((h) => `${h.name} ×${h.count} (напр. «${h.samples[0].slice(0, 60)}»)`).join("; ")
  );
}

// ---------- самопроверка аудита ----------
// Ноль совпадений ничего не доказывает: регулярка может быть сломана и молчать.
// Этот режим прогоняет контрольный корпус, где каждая форма антитезы
// присутствует намеренно, и требует, чтобы каждая сработала.
const SELF_TEST = [
  ["Not X, but Y", "It is not a theme, but a rendering discipline."],
  ["^Not", "Not a single control softened."],
  ["It's not just X", "It's not just a colour scheme."],
  ["Whether you're X or Y", "Whether you're shipping a dashboard or a game."],
  ["X, not Y", "Measure the area, not the count."],
  ["X. Not Y.", "The pattern is density. Not taste."],
  ["rather than", "Constraints rather than excuses."],
  ["instead of", "Numbers instead of opinions."],
  ["From X to Y", "Everything changed from playful novelties to serious systems."],
];
if (process.argv.includes("--self-test")) {
  const missed = [];
  for (const [name, sample] of SELF_TEST) {
    const check = antiChecks.find((c) => c.name === name);
    if (!check) {
      missed.push(`${name}: нет такой проверки в antiChecks`);
      continue;
    }
    check.re.lastIndex = 0;
    if (!check.re.test(sample)) missed.push(`${name}: не поймала «${sample}»`);
  }
  // Строки, которые НЕ должны ловиться: пространственные и служебные связки.
  const SHOULD_PASS = [
    ["From X to Y", "One gel highlight per button, from the top edge to the middle."],
    ["From X to Y", "Where retromorphism comes from and how to use it."],
  ];
  for (const [name, sample] of SHOULD_PASS) {
    const check = antiChecks.find((c) => c.name === name);
    check.re.lastIndex = 0;
    if (check.re.test(sample)) missed.push(`${name}: ложное срабатывание на «${sample}»`);
  }
  if (missed.length) {
    console.log("\nСАМОПРОВЕРКА АУДИТА: ПРОВАЛ");
    missed.forEach((m) => console.log(`  ✗ ${m}`));
    console.log("");
    process.exit(1);
  }
  console.log("\nСАМОПРОВЕРКА АУДИТА: все 9 форм ловятся, 2 ложных не ловятся");
  console.log("");
  process.exit(0);
}

// ---------- трихолоны ----------
const triRe = /[A-Za-z-]+(?: [a-z-]+)?,\s+[A-Za-z-]+(?: [a-z-]+)?,?\s+(?:and|or)\s+[A-Za-z-]+/g;
const tri = [...raw.matchAll(triRe)].map((m) => ({
  line: raw.slice(0, m.index).split("\n").length,
  text: m[0],
}));
if (tri.length > 8) warn("tricolon", `${tri.length} совпадений regex, прочитать глазами`);

// ---------- клише и зачины абзацев ----------
const CLICHES = [
  "in today's fast-paced world", "in the realm of", "dive deep", "dive into", "unleash", "unlock",
  "empower", "game-changer", "revolutionary", "cutting-edge", "robust", "seamless", "streamlined",
  "leverage", "comprehensive guide", "ultimate guide", "embark on a journey", "plethora", "myriad",
  "crucial", "pivotal", "paramount", "it's worth noting", "that being said", "ultimately",
  "in conclusion", "moreover", "furthermore", "at its core", "let's dive in",
];
const clicheHits = CLICHES.filter((c) => new RegExp(`\\b${c.replace(/['’]/g, "['’]?")}\\b`, "i").test(raw));
if (clicheHits.length) fail("cliche", clicheHits.join(", "));

const TRANSITIONS = ["However", "Moreover", "Additionally", "Furthermore", "Nevertheless", "In addition", "On the other hand"];
const transHits = TRANSITIONS.filter((t) => new RegExp(`^${t},`, "m").test(body));
if (transHits.length) fail("transition", transHits.join(", "));

// ---------- усилители, оценки, канцелярит, размытые кванторы ----------
const AMPL = /\b(very|extremely|absolutely|incredibly|really|truly|highly)\b/gi;
const EVAL = /\b(premium|best-in-class|innovative|world-class|state-of-the-art|next-level|game-changing|top-tier)\b/gi;
const FANCY = /\b(utilize|utilise|facilitate|implement|demonstrate|optimize|optimise|methodology|endeavour|commence|ascertain|subsequently|aforementioned)\b/gi;
const VAGUE = /\b(numerous|various|several|myriad|plethora|a lot of|lots of)\b/gi;
for (const [rule, re] of [["amplifier", AMPL], ["evaluation", EVAL], ["fancy-word", FANCY], ["vague-quantifier", VAGUE]]) {
  const hits = [...raw.matchAll(re)].map((m) => m[0].toLowerCase());
  if (hits.length) fail(rule, [...new Set(hits)].join(", "));
}

// ---------- запрещённое в MDX ----------
const blockquotes = body.split("\n").filter((l) => /^>\s?/.test(l)).length;
if (blockquotes) fail("blockquote", `${blockquotes} строк`);

if (body.includes("application/ld+json")) fail("json-ld", "сырой JSON-LD в теле");

const purple = (raw.match(/#(?:7c3aed|8b5cf6|a78bfa|6366f1|4f4de5)/gi) || []).length;
if (purple) fail("purple", `${purple} запрещённых hex`);

const mdBullets = body.split("\n").filter((l) => /^-\s+/.test(l)).length;
if (mdBullets) warn("bullet", `${mdBullets} строк markdown-списка "- " (домстиль требует → или •)`);

// ---------- картинки ----------
const images = [...body.matchAll(/^!\[([^\]]*)\]\(([^)]*)\)/gm)].map((m) => {
  const titleAttr = (m[2].match(/"([^"]*)"/) || [])[1] || "";
  return { alt: m[1], path: m[2].split(" ")[0], isFloat: /float/.test(titleAttr) };
});
for (const img of images) {
  const w = img.alt.trim().split(/\s+/).filter(Boolean).length;
  if (w < 8 || w > 15) fail("alt-length", `${img.path.split("/").pop()}: ${w} слов, нужно 8-15`);
  if (!img.path.startsWith("/blog/assets/") && !img.path.startsWith("/blog/covers/"))
    warn("image-path", `${img.path} вне /blog/assets или /blog/covers`);
}

// ---------- ссылки ----------
const links = [...raw.matchAll(/\]\(([^)\s]+)/g)].map((m) => m[1]);
const blogLinks = links.filter((l) => l.startsWith("/blog/") && !l.startsWith("/blog/assets/"));
const templateLinks = links.filter((l) => l.startsWith("/templates/"));
const appLinks = links.filter((l) => l.includes("app.setproduct.com"));
const AUTHORITY = ["w3.org", "nngroup.com", "m3.material.io", "developer.apple.com", "fluent2.microsoft.design"];
const authorityLinks = links.filter((l) => AUTHORITY.some((d) => l.includes(d)));
const dribbble = links.filter((l) => l.includes("dribbble.com"));
const extLinks = links.filter((l) => /^https?:\/\//.test(l));

if (blogLinks.length < 4 || blogLinks.length > 8)
  fail("links-blog", `${blogLinks.length} внутренних блог-ссылок, нужно 4-8`);
if (templateLinks.length < 1 || templateLinks.length > 2)
  fail("links-template", `${templateLinks.length} ссылок на /templates, нужно 1-2`);
if (appLinks.length < 1) fail("links-app", "нет ссылки на app.setproduct.com");
if (authorityLinks.length < 1 || authorityLinks.length > 3)
  fail("links-authority", `${authorityLinks.length} авторитетных, нужно 1-3`);
if (dribbble.length) fail("links-dribbble", "Dribbble как авторитет запрещён");

// ---------- FAQ ----------
const faqStart = body.search(/^## (Frequently asked questions|FAQ)\s*$/m);
const fmFaq = [...fm.matchAll(/^\s+-\s+question:\s*(.+)$/gm)].map((m) => m[1].trim());
let bodyFaq = [];
if (faqStart !== -1) {
  const faqBody = body.slice(faqStart);
  bodyFaq = [...faqBody.matchAll(/^###\s+(.+)$/gm)].map((m) => m[1].trim());
}
if (fmFaq.length !== bodyFaq.length)
  fail("faq-sync", `frontmatter ${fmFaq.length} вопросов, тело ${bodyFaq.length}`);
for (let i = 0; i < Math.min(fmFaq.length, bodyFaq.length); i++) {
  if (fmFaq[i].replace(/\s+/g, " ") !== bodyFaq[i].replace(/\s+/g, " "))
    fail("faq-sync", `вопрос ${i + 1} различается: «${fmFaq[i].slice(0, 50)}» vs «${bodyFaq[i].slice(0, 50)}»`);
}
// длина ответов в теле
if (faqStart !== -1) {
  const blocks = body.slice(faqStart).split(/^###\s+/m).slice(1);
  blocks.forEach((b, i) => {
    const text = b.split("\n").slice(1).join(" ").trim();
    const w = text.split(/\s+/).filter(Boolean).length;
    if (w < 40 || w > 80) fail("faq-length", `ответ ${i + 1}: ${w} слов, нужно 40-80`);
  });
}

// ---------- объём ----------
const words = body.split(/\s+/).filter(Boolean).length;
const MIN_WORDS = 3200;
const MAX_WORDS = 4600;
if (words < MIN_WORDS || words > MAX_WORDS)
  fail("word-count", `${words} слов, нужно ${MIN_WORDS}-${MAX_WORDS}`);

// ---------- вывод ----------
const fmt = (arr) =>
  arr.length
    ? arr.map((f) => `  ✗ [${f.rule}] ${f.msg}`).join("\n")
    : "  ✓ нет";

console.log(`\nАУДИТ: ${path.basename(file)}`);
console.log("─".repeat(64));
console.log(`слов в теле:     ${words}`);
console.log(`em-dash:         ${emDash}`);
console.log(`заголовков H2/H3:${headings.length}`);
console.log(`картинок:        ${images.length} (плавающих ${images.filter((i) => i.isFloat).length})`);
console.log(`ссылки:          блог ${blogLinks.length}, шаблоны ${templateLinks.length}, app ${appLinks.length}, авторитет ${authorityLinks.length}, внешних ${extLinks.length}`);
console.log(`FAQ:             frontmatter ${fmFaq.length}, тело ${bodyFaq.length}`);
console.log(`трихолоны:       ${tri.length} совпадений regex (читать глазами)`);
console.log("─".repeat(64));
console.log("\nЖЁСТКИЕ ПРАВИЛА:");
console.log(fmt(fails));
console.log("\nНА ПРОВЕРКУ ГЛАЗАМИ:");
console.log(fmt(warns));
console.log("");

if (fails.length) {
  console.log(`ИТОГ: ${fails.length} FAIL, ${warns.length} WARN — файл не сдаётся\n`);
  process.exit(1);
}
console.log(`ИТОГ: 0 FAIL, ${warns.length} WARN — механические правила пройдены\n`);
