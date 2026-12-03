#!/usr/bin/env node
/**
 * Единая точка входа для всех рецептов миниатюр.
 *
 * До этого файла рецептов было пять, и держать их в голове приходилось
 * по именам файлов. Этот диспетчер ничего не переписывает: он вызывает
 * проверенные скрипты с правильными аргументами. Логику меняем только
 * в самих скриптах.
 *
 * Команды:
 *
 *   node scripts/generate-thumbs.mjs audit
 *       Прогон аудита обрезки (пишет plans/thumb-crop-audit-2026-12.{json,md}).
 *       Тот же прогон, что `npm run audit:thumbs`.
 *
 *   node scripts/generate-thumbs.mjs blog [--dry] [--write-data]
 *       Пересборка блог-миниатюр в пропорцию рамки мега-меню (1.264 → 800×633)
 *       из полноразмерных обложек. `--write-data` правит `thumbImage:` в MDX.
 *
 *   node scripts/generate-thumbs.mjs freebies [--dry]
 *       Пересборка широких миниатюр ресурсов в честные 800×600 (4:3)
 *       из таблицы кадров `PLAN` внутри скрипта.
 *
 *   node scripts/generate-thumbs.mjs outpaint <slug...>
 *       Генеративный outpaint обложки в 4:3 через Venice /image/edit.
 *       Требует `--env-file=.env.local`. Пишет PNG в `.tmp-gen/`.
 *
 *   node scripts/generate-thumbs.mjs pond <slug...>
 *       Детерминированная дорисовка фоном до 4:3 (без API). Для обложек,
 *       где срезанный край — сплошной фон. Пишет PNG в `.tmp-gen/`.
 *
 *   node scripts/generate-thumbs.mjs install <slug> <.tmp-gen/png>
 *       Ставит готовый 4:3-источник миниатюрой 1.264 (`<slug>-4x3-t1264.webp`),
 *       архивирует источник, обновляет frontmatter, удаляет старый файл.
 *
 * Пример полного цикла точечной починки:
 *   node --env-file=.env.local scripts/generate-thumbs.mjs outpaint my-post
 *   node scripts/generate-thumbs.mjs install my-post .tmp-gen/my-post-outpaint-*.png
 *   node scripts/generate-thumbs.mjs audit
 */

import { spawnSync } from "node:child_process";

const [, , cmd, ...rest] = process.argv;

const map = {
  audit: ["scripts/audit-thumb-crops.mjs", []],
  blog: ["scripts/rebuild-blog-thumbs-1264.mjs", rest],
  freebies: ["scripts/rebuild-freebie-thumbs-4x3.mjs", rest],
  outpaint: ["scripts/outpaint-batch.mjs", rest],
  pad: ["scripts/pad-cover-4x3.mjs", rest],
  install: ["scripts/install-outpainted-thumb.mjs", rest],
};

const usage = () => {
  console.error(
    "usage: node scripts/generate-thumbs.mjs <audit|blog|freebies|outpaint|pad|install> [...args]\n" +
      "  blog      — rebuild blog thumbs to 1.264 (--dry, --write-data)\n" +
      "  freebies  — rebuild wide resource thumbs to 4:3 (--dry)\n" +
      "  outpaint  — generative 4:3 outpaint, needs --env-file=.env.local (slugs...)\n" +
      "  pad       — deterministic 4:3 pad, no API (slug [--dry])\n" +
      "  install   — install a 4:3 source as the 1.264 thumb (slug file)\n" +
      "  audit     — run the crop audit",
  );
  process.exit(1);
};

if (!cmd || !map[cmd]) usage();

const [script, args] = map[cmd];
const res = spawnSync(process.execPath, [script, ...args], { stdio: "inherit" });
process.exit(res.status ?? 1);
