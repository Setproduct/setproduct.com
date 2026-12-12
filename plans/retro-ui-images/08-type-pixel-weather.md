# Кадр 07 — тип «pixel», погода

| Поле | Значение |
|---|---|
| № | 07 |
| Раздел | The six types that differ in practice → Pixel |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/07-type-pixel-weather.webp` |
| Alt | a pixel art weather screen showing a five day forecast with temperatures, drawn on a chunky pixel grid |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4 требует **140 слов** рядом.

## 1. Сценарий

Погода. Вымышленный бренд **Fieldnote**.

Пиксельный тип выбран потому, что он лучше всех остальных показывает главную
цену решения: пиксельная сетка съедает место. Пять дней прогноза в пикселях
занимают экран, на котором современный интерфейс показал бы четырнадцать дней.

Экран показывает пять дней, текущий день крупно и четыре дня списком.

## 2. Ресёрч образцов

→ [nostalgic-css/NES.css](https://github.com/nostalgic-css/NES.css) — 21 879 звёзд, push 2024-01-17. Пропорции пиксельной рамки, размер рамки в 4 пикселя при мастере.
→ [play.date](https://play.date) — 200 OK. Реальный прибор с пиксельным экраном; взят принцип ограничения палитры.
→ [poolsuite.net](https://poolsuite.net) — 200 OK. Реальный продукт с пиксельной графикой; взята плотность иконок.

## 3. Сетка

```
┌────────────────────────────────┐
│ FIELDNOTE              DEC 11  │
│                                │
│        ▄▄▄▄▄▄                  │
│      ▄▄      ▄▄     18°        │  текущий день
│        ▄▄▄▄▄▄                  │
│        CLEAR                   │
│                                │
│ Fri   ▄▄▄▄    14°  /  6°       │
│ Sat   ▄▄▄▄    11°  /  5°       │
│ Sun   ▄▄▄▄    13°  /  7°       │
│ Mon   ▄▄▄▄     9°  /  2°       │
└────────────────────────────────┘
```

## 4. Компоненты

❶ Рамка 4 px ступенчатая, собранная из квадратов.
❷ Шапка: имя слева, дата справа, всё пиксельным шрифтом.
❸ Иконка текущего дня: 12×5 пикселей в масштабе 8, то есть 96×40 px.
❹ Температура текущего дня: 18 px пиксельный шрифт, крупно.
❺ Список четырёх дней: сокращение дня, иконка 4×4 пикселя, максимум и минимум.

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон экрана | `#E7EBDC` | — |
| Текст | `#28352B` | 10,59:1 |
| Акцент тёплый | `#A8781A` | 3,23:1 — только заливка |
| Акцент холодный | `#4A6B5D` | 4,87:1, только заливка |
| Ошибка и минус | `#B03A2A` | 4,97:1, только иконка |

Насыщенных цветов два. `#4A6B5D` и `#C24B3A` не используются для текста,
только для заливок и иконок.

## 6. Шрифты

Пиксельный шрифт в духе Silkscreen, размер строго кратен 8 px: 16 px для шапки,
на 24 px для текущей температуры. Никакого сглаживания.

## 7. Ретро-маркеры

→ пиксель равен 8 px на мастере 1536;
→ рамка 4 px ступенчатая, ни одного скругления;
→ иконки нарисованы сеткой пикселей, без кривых;
→ тень отсутствует вообще;
→ края всех элементов совпадают с пиксельной сеткой.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Шапка | `FIELDNOTE` |
| Дата | `DEC 11` |
| Состояние | `CLEAR` |
| Температура | `18°` |
| День 1 | `Fri` `14°` `6°` |
| День 2 | `Sat` `11°` `5°` |
| День 3 | `Sun` `13°` `7°` |
| День 4 | `Mon` `9°` `2°` |

Восемь строк. Для лимита 4–6 строк это много, поэтому решение:

**Читаемыми остаются:** `FIELDNOTE`, `DEC 11`, `18°`, `Fri 14°`, `Sat 11°`.
`CLEAR` и два нижних дня уходят в пиксельные полоски.

Проверка данных: пять дней (текущий плюс четыре), температуры убывают от 18° к 2°,
что соответствует началу декабря. Даты согласованы с сегодняшним днём 11 декабря 2026.

## 9. Промпт

```
Pixel art weather interface, 3:4, 1536x2048 pixels, straight-on, no perspective, no device frame, no anti-aliasing anywhere.

Background: pure white #FFFFFF.

Subject: one rectangular screen centred, 86% of the frame width, filled #E7EBDC, framed by a 4 pixel stepped border built from square blocks of #28352B with notched corners, like a classic pixel game UI. Every edge of every element sits on an 8 pixel grid.

Content, all type set in a pixel font in the style of Silkscreen, no smoothing, sizes that are exact multiples of 8 pixels:

Header row: "FIELDNOTE" at the left in #28352B at 16 pixels, "DEC 11" at the right in #28352B at 16 pixels.

Centre block, the current day: a weather icon drawn as a 12 by 5 pixel sun at 8x scale, so 96 by 40 pixels, filled solid #A8781A with no outline. To its right the temperature "18°" in #28352B at 24 pixels. Below the icon, a single line of #28352B at 16 pixels reading "CLEAR".

Forecast list, four rows, each with a three-letter day at the left in #28352B at 16 pixels, a small 4 by 4 pixel weather glyph in the middle, and two temperatures at the right in #28352B at 16 pixels separated by a slash:
"Fri" with "14°" and "6°"
"Sat" with "11°" and "5°"
"Sun" with "13°" and "7°"
"Mon" with "9°" and "2°"

The first two forecast rows are bright and fully legible. The bottom two rows are dimmed to 40% opacity so they read as secondary.

Lower half of the forecast block uses the muted green #4A6B5D only as small filled glyphs, never as text.

Material: matte, untextured, hard pixel edges, zero gradients, zero shadows, zero glow.

Palette strictly: #FFFFFF, #E7EBDC, #28352B, #A8781A, #4A6B5D, #B03A2A. No other colours.

Avoid: garbled text, lorem ipsum, extra rows or icons not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, smooth vector curves, rounded corners, realistic weather photography, dark screen fill, near-black background.
```

## 10. Чек-лист приёмки

→ все размеры кратны 8 px;
→ ни одной кривой, ни одного сглаженного края;
→ читаемых единиц не больше шести;
→ два нижних дня приглушены, не удалены;
→ температура и дни согласованы: от 18° к 2°;
→ `#4A6B5D` нигде не используется для текста;
→ на 288 px читается текущая температура и первые два дня.
