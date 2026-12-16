# Кадр 11: цена текстуры для контраста

| Поле | Значение |
|---|---|
| № | 11 |
| Раздел | What it costs in usability |
| Формат | 3:4, плавающий справа |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/11-usability-cost-contrast.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/11-usability-cost-contrast.png` |
| Alt | the same grey label on a clean card and on linen texture, with measured contrast ratios |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Две одинаковые плашки одна под другой. Сверху надпись на чистом светлом фоне,
снизу та же надпись на льняной текстуре с тенями. Справа от каждой замер
контраста. Внизу подпись порога WCAG. Кадр иллюстрирует, как текстура съедает
контраст.

Числа: `5.1:1` на чистом фоне, `2.6:1` на текстуре. Это иллюстративные значения
для схемы, в тексте поста они подаются как пример, с советом мерить на самом
светлом и самом тёмном пикселе текстуры.

## 2. Ресёрч образцов

→ WCAG 2.2, 1.4.3 Contrast (Minimum) — 4.5:1 для текста; 1.4.11 Non-text Contrast — 3:1
(w3.org/TR/WCAG22/).

→ `refs/ipad2012-more_notes_image.jpg`, `refs/ipad2012-more_contacts_image.jpg` — текст на бумаге и коже.

## 3. Сетка

```
┌───────────────────┐
│ ┌─────────────┐   │
│ │ Due Friday  │5.1:1│
│ └─────────────┘   │
│ ┌▓▓▓▓▓▓▓▓▓▓▓▓▓┐   │
│ │ Due Friday  │2.6:1│
│ └▓▓▓▓▓▓▓▓▓▓▓▓▓┘   │
│  Text needs 4.5:1  │
└───────────────────┘
```

## 4. Компоненты

❶ Верхняя плашка: светлый фон, текст `Due Friday` серым.

❷ Нижняя плашка: льняная текстура, тот же текст тем же серым.

❸ Замеры справа: `5.1:1` с зелёной точкой, `2.6:1` с красной точкой.

❹ Нижняя подпись `Text needs 4.5:1`.

Материалы: лён на нижней плашке. Один материал.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| Верхняя плашка | `#F6F3EE` |
| Лён | `#B9AE9C` с нитями `#A39784` |
| Текст на плашках | `#6B675F` |
| Подписи | `#1F1F1F` |
| Точка «прошёл» | `#2F9E6E` |
| Точка «не прошёл» | `#C8453A` |

## 6. Шрифты

Гротеск средней жирности на плашках. Табличные цифры в замерах.

## 7. Маркеры стиля

→ текст на обеих плашках одного цвета и размера;

→ текстура заметная, с неравномерной светлотой.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Верхняя плашка | `Due Friday` |
| Нижняя плашка | `Due Friday` |
| Замер 1 | `5.1:1` |
| Замер 2 | `2.6:1` |
| Подпись | `Text needs 4.5:1` |

5 строк до 3 слов. Лимит соблюдён. Порог `3:1` для нетекстовых элементов
вынесен в текст раздела.

## 9. Промпт

```
Vertical 3:4 explanatory graphic, 1536x2048 pixels, white background #FFFFFF.

Two identical rounded rectangular cards stacked vertically, each about 70% of the frame width, aligned left with room on the right.

Top card: a clean warm light background #F6F3EE. Inside, the text "Due Friday" in a medium grey sans serif #6B675F.

Bottom card: the same size and the same text "Due Friday" in the same grey #6B675F and the same size, but the card is covered with a visible linen fabric texture #B9AE9C with darker threads #A39784 and uneven lightness, a slight inner shadow at the edges.

To the right of the top card the measurement "5.1:1" with a small green dot #2F9E6E. To the right of the bottom card the measurement "2.6:1" with a small red dot #C8453A. Tabular sans serif, dark #1F1F1F.

At the bottom of the frame the caption "Text needs 4.5:1" in dark semibold sans serif.

Avoid: garbled text, misspelled words, extra numbers, checkmarks, crosses, purple, indigo, violet, neon, glass, blur, brand logos, device frames.
```

## 10. Чек-лист приёмки

→ текст на обеих плашках одинаковый по цвету;

→ числа `5.1:1`, `2.6:1`, `4.5:1` без ошибок;

→ точки зелёная и красная, без галочек и крестиков.
