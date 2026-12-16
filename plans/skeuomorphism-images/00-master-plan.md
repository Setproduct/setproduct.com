# Мастер-план картинок: skeuomorphism-design-guide

Пост: `content/blog/skeuomorphism-design-guide.mdx` (ещё не создан).
Ресёрч и образцы эпохи: [`../skeuomorphism-research/serp-analysis.md`](../skeuomorphism-research/serp-analysis.md:1),
картинки-референсы в `../skeuomorphism-research/refs/`.

## Общие правила для всех кадров

→ Мастер 2K, оригинал в `plans/skeuomorphism-images/originals/NN-<name>.png`.

→ На сайт WebP q80 до 250 КБ: тело поста в `public/blog/assets/skeuomorphism-design-guide/`,
обложка в `public/blog/covers/skeuomorphism-design-guide.webp`.

→ Бренды только вымышленные. Логотипы Apple, названия iBooks, Game Center, Notes,
Passbook и любых реальных приложений запрещены. Устройство, если есть, — безымянный
планшет или телефон без кнопки Home с узнаваемой формой.

→ Фиолетовый и индиго запрещены: `#7C3AED`, `#8B5CF6`, `#A78BFA`, `#6366F1`, `#4F46E5`.

→ Не больше двух материалов на кадр. Третий допускается только как фурнитура
размером меньше 5% площади (заклёпка, тиснение). Это совпадает с оригиналами 2012 года.

→ Даты на экранах: 2011–2013 для исторических кадров, декабрь 2026 или 2027 для современных.

→ Текст в кадре — только в кавычках, дословно. Полная ширина: 15–20 строк до 4 слов.
Плавающий кадр: 4–6 строк до 3 слов.

→ Фон страницы блога белый, поэтому подложка кадров светлая.

→ Замена файла только под новым именем.

## Размеры

| Формат | Мастер | На странице |
|---|---|---|
| 16:9 | 2048×1152 | 1440×810, полная ширина |
| 3:2 | 2048×1365 | 1440×960, полная ширина |
| 1:1 | 2048×2048 | 576, плавающий 40% |
| 3:4 | 1536×2048 | 576×768, плавающий 40% |
| 2:3 | 1365×2048 | 576×864, плавающий 40% |
| обложка | 2048×1152 | 1600×900 |

Правило раздела: не больше одной плавающей картинки на H2/H3.

## Состав

| № | Раздел | Кадр | Формат | Файл |
|---|---|---|---|---|
| обложка | — | один тумблер в трёх дозах, от плоского к тактильному | 16:9 | `covers/skeuomorphism-design-guide.webp` |
| 01 | What skeuomorphism means | настольный калькулятор и его цифровой двойник | 16:9 | `01-definition-object-and-twin.webp` |
| 02 | The golden age, 2009–2012 | заметки на жёлтом листе в кожаной обложке, 2012 | 2:3, плавающий | `02-golden-age-ledger-notes.webp` |
| 03 | Why Apple dropped it in 2013 | одно приложение, сентябрь 2012 и сентябрь 2013 | 16:9 | `03-why-dropped-before-after.webp` |
| 04 | Where it never left | аудиоплагин с ручками и VU-метром | 3:4, плавающий | `04-never-left-audio-plugin.webp` |
| 05 | Anatomy of a tactile surface | одна кнопка, пять слоёв | 1:1, плавающий | `05-anatomy-five-layers.webp` |
| 06 | Component recipes | шесть компонентов в одной дозе | 16:9 | `06-component-recipes-grid.webp` |
| 07 | Skeuomorphic icons in 2027 | 12 иконок в сетке 4×3 | 16:9 | `07-icons-grid-4x3.webp` |
| 08 | Skeuomorphic icons in 2027 (H3) | построение одной иконки | 1:1, плавающий | `08-icon-construction.webp` |
| 09 | Tactile details in dashboards | дашборд 2027 с одним тактильным индикатором | 3:2 | `09-dashboard-one-tactile.webp` |
| 10 | Tactile details in dashboards (H3) | индикатор крупно, маркеры 1 и 2 на кромке и тени | 1:1, плавающий | `10-indicator-closeup.webp` |
| 11 | What it costs in usability | контраст текстуры и текста, замеры | 3:4, плавающий | `11-usability-cost-contrast.webp` |
| 12 | How much to use in 2027 | три дозы на одном экране | 16:9 | `12-dosage-three-levels.webp` |
| 13 | Ship checklist | чек-лист как тактильная панель интерфейса | 3:4, плавающий | `13-ship-checklist-notebook.webp` |

Итого 14 кадров: 7 полноширинных, 7 плавающих.

Привязка 08 и 10 к разделам с полноширинными кадрами 07 и 09 сделана через H3:
правило «одна плавающая на H2/H3» соблюдено, потому что плавающий кадр стоит
под своим H3, а полноширинный — под H2.

## Сквозные числа (сверка между кадрами)

| Значение | Где встречается |
|---|---|
| `Sep 12, 2012` | 02, 03 (левая половина) |
| `Sep 18, 2013` | 03 (правая половина), дата выхода iOS 7 |
| `Dec 2026` | 09, 12 |
| `5.1:1` контраст текста на чистом фоне, `2.6:1` на текстуре | 11 |
| `3:1` порог WCAG 1.4.11 | 05, 11 |
| `72%` громкость | 04, 06 (слайдер) |
| `1 248` заказов | 09, 10 |

## Модели

GPT Image (Venice, 2K) — кадры с большим количеством текста и таблиц: 03, 06, 07, 09, 11, 12, 13.
Nano Banana (Venice, 2K) — материальные кадры с крупным объектом: обложка, 01, 02, 04, 05, 08, 10.

## Статус досье

| № | Досье |
|---|---|
| обложка | [`01-cover.md`](01-cover.md:1) |
| 01 | [`02-definition-object-and-twin.md`](02-definition-object-and-twin.md:1) |
| 02 | [`03-golden-age-ledger-notes.md`](03-golden-age-ledger-notes.md:1) |
| 03 | [`04-why-dropped-before-after.md`](04-why-dropped-before-after.md:1) |
| 04 | [`05-never-left-audio-plugin.md`](05-never-left-audio-plugin.md:1) |
| 05 | [`06-anatomy-five-layers.md`](06-anatomy-five-layers.md:1) |
| 06 | [`07-component-recipes-grid.md`](07-component-recipes-grid.md:1) |
| 07 | [`08-icons-grid-4x3.md`](08-icons-grid-4x3.md:1) |
| 08 | [`09-icon-construction.md`](09-icon-construction.md:1) |
| 09 | [`10-dashboard-one-tactile.md`](10-dashboard-one-tactile.md:1) |
| 10 | [`11-indicator-closeup.md`](11-indicator-closeup.md:1) |
| 11 | [`12-usability-cost-contrast.md`](12-usability-cost-contrast.md:1) |
| 12 | [`13-dosage-three-levels.md`](13-dosage-three-levels.md:1) |
| 13 | [`14-ship-checklist-notebook.md`](14-ship-checklist-notebook.md:1) |
