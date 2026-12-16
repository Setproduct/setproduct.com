# Кадр 02: золотой век, заметки на жёлтом листе

| Поле | Значение |
|---|---|
| № | 02 |
| Раздел | The golden age, 2009–2012 |
| Формат | 2:3, плавающий 40% |
| Мастер | 1365×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/02-golden-age-ledger-notes.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/02-golden-age-ledger-notes.png` |
| Alt | 2012 notes app with yellow lined paper under a stitched leather header |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 12 слов.

⚠️ Плавающий 2:3 требует рядом около 150 слов текста, иначе картинка выйдет
за раздел. Бюджет раздела по плану 450 слов, запас есть.

## 1. Сценарий

Один экран, который все помнят: жёлтый линованный лист, кожаная полоса сверху
со строчкой, рукописный шрифт. Это эталон эпохи — два материала (кожа и бумага),
вдавленный текст на кнопках, свет сверху. Экран вымышленный: своё имя приложения,
своя заметка.

## 2. Ресёрч образцов

→ `refs/ipad2012-more_notes_image.jpg` (web.archive.org/web/20121014123500/http://www.apple.com/ipad/built-in-apps/) — жёлтый лист с голубыми строками и красной полосой поля, кожаная полоса сверху, шрифт Marker Felt.

→ en.wikipedia.org/wiki/Notes_(Apple) — «until 2013 ... a lined, textured paper design; the Mountain Lion version placed this inside a leather folder», шрифты Noteworthy и Marker Felt. Подтверждает, что кожа и бумага — оригинальная пара.

→ `refs/ipad2012-more_calendar_image.jpg` (там же) — та же кожа со строчкой на календаре и бумажные листы. Подтверждает, что это система, а не одно приложение.

## 3. Сетка

```
┌───────────────┐
│ ▓ leather bar ▓│  13% высоты, кнопки по бокам
├───────────────┤
│ date          │
│ title         │
│ ─ line ─────  │  жёлтый лист, строки через 6%
│ ─ line ─────  │
│ ─ line ─────  │
│ ...           │
└───────────────┘
```

Экран в прямой проекции, без рамки устройства, занимает весь кадр с полями 5%.
Тонкая тень по краю листа.

## 4. Компоненты

❶ Кожаная полоса: коричневая кожа, строчка светлой ниткой в 6 px от нижнего края, слева кнопка-табличка `Notes`, справа кнопка `+`. Текст на кнопках вдавленный: тёмный с белой тенью 1 px снизу.

❷ Заголовок полосы по центру: `Grocery list`.

❸ Лист: жёлтая бумага с лёгким зерном, голубые строки, красная вертикальная линия поля слева.

❹ Дата справа вверху листа и заметка рукописным шрифтом.

Материалы: кожа и бумага. Два.

## 5. Палитра

| Роль | Hex |
|---|---|
| Кожа | `#6B3E22` |
| Строчка | `#E9D9BC` |
| Кнопки на коже | `#8A5734` с кромкой `#3E2414` |
| Бумага | `#FFF3A8` |
| Строки | `#9CC3DE` |
| Линия поля | `#E08A8A` |
| Рукописный текст | `#3B2A1E` |
| Подложка вокруг экрана | `#F4F1EC` |

## 6. Шрифты

Рукописный шрифт в духе маркера (округлый, ровный, без наклона). Надписи на
коже — гротеск, полужирный, вдавленный.

## 7. Маркеры стиля

→ строчка на коже видна стежками, а не пунктиром;

→ текст на кнопках вдавлен (letterpress);

→ текст заметки стоит на строках, а не между ними;

→ дата 2012 года.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Кнопка слева | `Notes` |
| Заголовок | `Grocery list` |
| Кнопка справа | `+` |
| Дата | `Sep 12, 2012` |
| Заметка 1 | `Eggs` |
| Заметка 2 | `Rye bread` |

Шесть строк, до 2 слов. Лимит плавающего кадра 4–6 строк соблюдён.

## 9. Промпт

```
Straight-on screenshot-style illustration of a 2012 notes app, portrait 2:3, 1365x2048 pixels, no device frame, no perspective.

The screen fills the frame with 5% margins on a plain light background #F4F1EC and a thin soft shadow around the screen edge.

Top bar, 13% of the height: brown leather #6B3E22 with visible natural grain. A light cream #E9D9BC stitched seam runs horizontally near the bottom edge of the bar, real individual stitches. On the left a small rounded leather button #8A5734 with a darker edge #3E2414 reading "Notes". In the centre the title "Grocery list". On the right a small leather button reading "+". All bar text is in a semibold sans serif with a letterpress effect: dark text with a 1 pixel light shadow below, looking pressed into the leather.

Below the bar: a sheet of yellow legal pad paper #FFF3A8 with fine paper grain, light blue ruled lines #9CC3DE evenly spaced, and a thin red vertical margin line #E08A8A near the left edge.

At the top right of the paper, small: "Sep 12, 2012".

Handwritten in a rounded felt-marker style font, dark brown #3B2A1E, sitting exactly on the ruled lines, one item per line: "Eggs", then "Rye bread". The rest of the lines are empty.

Lighting from the top. Exactly two materials: leather and paper.

Avoid: garbled text, extra words, more list items than listed, Apple logo, real app names, device frame, iPhone, iPad, purple, indigo, violet, glass, blur, neon, dark mode, hands, pens, coffee cups, perspective, text between lines.
```

## 10. Чек-лист приёмки

→ шесть строк текста, ни одной лишней;

→ стежки на коже видны по отдельности;

→ вдавленный эффект на `Notes`, `Grocery list`, `+`;

→ рукописные строки стоят на голубых линиях;

→ дата `Sep 12, 2012`;

→ нет рамки устройства и логотипов.
