# Кадр 13: чек-лист в линованном блокноте

| Поле | Значение |
|---|---|
| № | 13 |
| Раздел | Ship checklist |
| Формат | 3:4, плавающий справа |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/13-ship-checklist-notebook.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/13-ship-checklist-notebook.png` |
| Alt | a ruled paper notebook page with a five item checklist for shipping tactile interface details |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Страница линованного блокнота, вид сверху. Пять пунктов с квадратиками, четыре
отмечены, пятый пуст. Блокнот — отсылка к Notes 2012 года и сам по себе
skeuomorphic-объект, замыкающий статью.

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

Страница занимает 85% кадра, лёгкий наклон 2°. Строки по линовке.

## 4. Компоненты

❶ Заголовок `Before ship`.

❷ Пять пунктов с квадратиками, четыре отмечены зелёным.

❸ Красное поле слева, голубая линовка.

Материалы: бумага. Карандаш не нужен.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#E9E4DA` |
| Бумага | `#FFF8DC` |
| Линовка | `#A9C6DE` |
| Поле | `#C8453A` |
| Текст | `#2A2A2A` |
| Отметки | `#2F9E6E` |

## 6. Шрифты

Аккуратный печатный рукописный шрифт, читаемый, без наклона.

## 7. Маркеры стиля

→ текст стоит ровно на строках;

→ пятый пункт пустой — читателю остаётся последний шаг.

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

Soft natural light from the top left, gentle paper texture, shallow shadow at the page edge.

Avoid: garbled text, misspelled words, extra items, scribbles, crossed-out words, pens, pencils, hands, coffee cups, phones, purple, indigo, violet, neon, brand logos.
```

## 10. Чек-лист приёмки

→ пять пунктов, четыре отмечены, пятый пуст;

→ числа `4.5:1` и `3:1` без ошибок;

→ на столе нет посторонних предметов.
