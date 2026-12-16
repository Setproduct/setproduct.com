# Кадр 08: построение одной иконки

| Поле | Значение |
|---|---|
| № | 08 |
| Раздел | Skeuomorphic icons in 2027, H3 «Build one icon in four passes» |
| Формат | 1:1, плавающий справа |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/08-icon-construction.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/08-icon-construction.png` |
| Alt | a notes app icon shown in four build stages, from flat silhouette to finished paper sheet |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов. Конструкция «from flat … to finished» — описание этапов кадра, без
противопоставления; при вставке в MDX заменить на «four build stages of a notes app icon,
silhouette first and finished paper sheet last», чтобы не попадать под шаблон «From X to Y».

## 1. Сценарий

Одна иконка Notes (из кадра 07) в четырёх стадиях 2×2: силуэт, базовый цвет,
свет и линовка, финал с тенью. Номера стадий ❶–❹ в углу каждой ячейки.
Связывает рецепт иконки в тексте с витриной 07.

## 2. Ресёрч образцов

→ `refs/ipad2012-more_notes_image.jpg` — жёлтый лист с линовкой и полем.

→ Apple HIG, App icons (developer.apple.com/design/human-interface-guidelines/app-icons) —
сетка иконки и безопасная зона.

## 3. Сетка

```
┌─────────────┬─────────────┐
│ 1  ▢ grey   │ 2  ▢ yellow │
├─────────────┼─────────────┤
│ 3  ▢ lines  │ 4  ▢ final  │
└─────────────┴─────────────┘
```

Четыре ячейки, иконка занимает 60% ячейки. Тонкие линии сетки иконки только
в ячейке 1.

## 4. Компоненты

❶ Silhouette — серый скруглённый квадрат с тонкой сеткой иконки.

❷ Color — жёлтый лист `#FFE27A` на белом квадрате, без света.

❸ Light — сверху мягкий блик, добавлены линовка и красное поле.

❹ Final — кромка и короткая тень, верхний край листа слегка загнут.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F6F3EE` |
| Силуэт | `#D9D4CC` |
| Лист | `#FFE27A` |
| Линовка | `#C9B45A` |
| Поле | `#C8453A` |
| Подписи | `#1F1F1F` |

## 6. Шрифты

Подписи стадий полужирным гротеском.

## 7. Маркеры стиля

→ одна форма во всех четырёх ячейках;

→ каждая стадия добавляет ровно один слой;

→ свет сверху слева, как в кадре 07.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Ячейка 1 | `1 Silhouette` |
| Ячейка 2 | `2 Color` |
| Ячейка 3 | `3 Light` |
| Ячейка 4 | `4 Final` |

4 строки по 2 слова. Лимит плавающего кадра соблюдён.

## 9. Промпт

```
Square 1:1 diagram, 2048x2048 pixels, warm off-white background #F6F3EE, divided into four equal cells in a 2 by 2 grid by thin light grey lines. Each cell shows the same rounded-square app icon at 60% of the cell size, at a different build stage. A small label in the top left corner of each cell in dark #1F1F1F semibold sans serif.

Cell 1, label "1 Silhouette": a flat light grey rounded square #D9D4CC with thin construction grid lines and circles of an icon template drawn over it.
Cell 2, label "2 Color": a white rounded square with a flat yellow paper sheet #FFE27A on it, no light, no lines.
Cell 3, label "3 Light": the same, plus a soft highlight at the top, horizontal ruled lines #C9B45A and a red #C8453A margin line on the left.
Cell 4, label "4 Final": the same, plus a 1 px light top edge, a tight soft shadow under the sheet and a slightly curled top right corner of the paper.

Light comes from the top left in every cell. Clean, precise, modern.

Avoid: garbled text, extra cells, company logos, real app names, purple, indigo, violet, neon, glass, blur, handwriting, words on the paper.
```

## 10. Чек-лист приёмки

→ форма иконки одинакова во всех ячейках;

→ подписи 1–4 в правильном порядке;

→ на листе нет текста.
