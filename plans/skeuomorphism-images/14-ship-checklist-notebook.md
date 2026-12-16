# Кадр 13: чек-лист как тактильная панель интерфейса

| Поле | Значение |
|---|---|
| № | 13 |
| Раздел | Ship checklist |
| Формат | 3:4, плавающий справа |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/13-ship-checklist-notebook.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/13-ship-checklist-notebook.png` |
| Alt | tactile checklist panel with a leather header and five plastic checkboxes for shipping interface details |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Плавающая панель-чек-лист как UI-компонент: белая пластиковая карточка с
кожаной шапкой, внутри пять рядов с тактильными чекбоксами. Четыре чекбокса
вжаты, зелёные, с кремовой галочкой. Пятый выпуклый, пустой. Контраст
вжатого и выпуклого и есть смысл кадра: тактильный чекбокс показывает
состояние нажатием, тем же приёмом, что кнопка в кадре 05.

## 2. Ресёрч образцов

→ `refs/ipad2012-more_notes_image.jpg` — линовка, поле, жёлтая бумага.

→ Moleskine / Leuchtturm — реальные блокноты с точной линовкой.

## 3. Сетка

```
┌──────────────────┐
│ Before ship       │
│ ☑ Two materials max    │
│ ☑ Light from top  │
│ ☑ Text 4.5:1      │
│ ☑ Controls 3:1    │
│ ☐ Test flat mode  │
└──────────────────┘
```

Панель занимает 76% ширины и 80% высоты кадра, по центру. Кожаная шапка с
прострочкой, под ней белая карточка с пятью рядами.

## 4. Компоненты

❶ Кожаная шапка `Before ship` с прострочкой.

❷ Белая пластиковая карточка с кромкой и тенью.

❸ Пять тактильных чекбоксов: четыре вжаты и зелёные, пятый выпуклый и пустой.

Материалы: пластик и кожа.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F7F7F5` |
| Карточка | `#FFFFFF` |
| Шапка | `#6B3E22`, прострочка `#E9D9BC` |
| Поле | `#C8453A` |
| Текст | `#2A2A2A` |
| Отметки | `#2F9E6E` |

## 6. Шрифты

Аккуратный печатный рукописный шрифт, читаемый, без наклона.

## 7. Маркеры стиля

→ четыре чекбокса вжаты, пятый выпуклый;

→ зелёный показывают только отмеченные чекбоксы;

→ у выпуклого чекбокса светлая верхняя кромка и тень снизу.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Заголовок | `Before ship` |
| Пункт 1 | `Two materials max` |
| Пункт 2 | `Light from top` |
| Пункт 3 | `Text 4.5:1` |
| Пункт 4 | `Controls 3:1` |
| Пункт 5 | `Test flat mode` |

6 строк до 3 слов. Лимит плавающего кадра соблюдён. Порог `3:1` совпадает с
кадрами 05 и 11.

## 9. Промпт

```
Vertical 3:4 top-down photo, 1536x2048 pixels, of a single open notebook page on a warm light desk #E9E4DA, the page tilted about 2 degrees and filling 85% of the frame.

The paper is cream #FFF8DC with light blue ruled lines #A9C6DE and a red margin line #C8453A on the left. Neat, upright, highly legible print handwriting in dark ink #2A2A2A sits exactly on the lines.

Title on the first line: "Before ship".
Then five checklist items, each with a small hand-drawn square box on the left:
"Two materials max" with a green #2F9E6E check mark in the box,
"Light from top" checked,
"Text 4.5:1" checked,
"Controls 3:1" checked,
"Test flat mode" with an empty box.

Light from the top, soft and even. Photorealistic, sharp focus.

Avoid: paper, ruled lines, spiral binding, desk, wood, plants, shadows of plants, handwriting, pens, pencils, hands, garbled text, misspelled words, extra rows, extra labels, purple, indigo, violet, neon, glass, blur, gradient mesh, dark background, brand logos, real app names, device frames.
```

## 10. Чек-лист приёмки

→ пять рядов, четыре чекбокса вжаты, пятый выпуклый;

→ числа `4.5:1` и `3:1` без ошибок;

→ в кадре только пластик и кожа, нет бумаги и линовки.
