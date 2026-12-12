# Кадр 13 — сколько ретро можно взять

| Поле | Значение |
|---|---|
| № | 13 |
| Раздел | How much retro to use |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/retro-ui-design-guide/13-dosing-three-levels.webp` |
| Alt | the same billing screen shown at three retro doses, a plain panel with one retro icon, a panel wrapped in a retro window frame, and a fully bevelled panel |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

## 1. Сценарий

Один и тот же экран биллинга одного и того же аккаунта показан трижды, в трёх дозах
ретро. Данные не меняются ни на пиксель, меняется только количество ретро-приёмов.

| Доза | Что ретро | Что современно |
|---|---|---|
| Accent, около 10% | один пиксельный значок и цветная текстовая ссылка | всё остальное: плоская поверхность, тонкие линии, без фасок |
| Layer, около 40% | рамка окна с заголовочной полосой и утопленным полем | содержимое внутри: строки, подписи, действие |
| Whole, около 100% | всё: окно, строки, кнопка, тень | ничего |

Смысл кадра: доза ретро — это решение о площади, а не о вкусе. Читатель видит три
варианта одного экрана и понимает, где остановиться его продукту.

Кадр полной ширины, лимит текста 15–20 строк. Здесь 18.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, последний коммит
2025-09-07. Взяты размеры фаски (2 px), направление жёсткой тени и высота
заголовочной полосы.

→ [Yyunozor/retromorphism](https://github.com/Yyunozor/retromorphism) — 3 звезды,
последний пуш 2026-12-04, лицензия MIT. Взята идея токенов: ретро описано набором
переменных, а значит его можно включать частично, а не только целиком.

→ [m3.material.io](https://m3.material.io) — 301, редирект на актуальную
документацию Material 3. Нужна как опорная точка «современной» дозы: плоская
поверхность без фаски и без жёсткой тени.

## 3. Сетка

Три панели по 28% ширины, зазор 4%, поля 4% по краям. Над каждой панелью подпись
дозы, высотой 6% кадра.

```
  Accent          Layer           Whole
┌────────┐     ┌────────┐     ┌────────┐
│ Seats  │     │════════│     │════════│
│ 12     │     │ Seats  │     │▓Seats  │
│ Total  │     │ 12     │     │▓12     │
│ $228.00│     │ Total  │     │▓Total  │
│ Save   │     │ $228.00│     │▓$228.00│
│        │     │ Save   │     │[ Save ]│
└────────┘     └────────┘     └────────┘
```

Панели выровнены по верхней кромке содержимого. Подписи доз стоят над панелями
одной строкой, не внутри.

## 4. Компоненты

**Панель Accent.** Поверхность `#FFFFFF`, обводка 1 px `#808080`, радиус 0. Внутри
четыре строки: метка, значение, метка, значение, затем действие текстовой ссылкой.
Ретро ровно один элемент: пиксельный значок дискеты 24×24 в `#000080`, нарисованный
по сетке 4 px, без фаски и без тени.

**Панель Layer.** Плоское содержимое, но оно лежит внутри окна: корпус `#C0C0C0`,
заголовочная полоса `#000080` высотой 28 px, внутри полосы серая плашка вместо
названия. Содержимое в утопленном поле `#FFFFFF` с обводкой 1 px `#808080`.
Строки внутри поля плоские, без фасок. Действие — плоская кнопка `#C0C0C0`
с обводкой 1 px `#000000`, без фаски.

**Панель Whole.** То же окно, но материал стал ретро целиком: строки разбиты
линиями 1 px `#808080`, метки и значения растровым шрифтом 9 px, действие —
кнопка 72×24 с фаской 2 px и жёсткой тенью 8 px, у окна тоже жёсткая тень 8 px.
Фаска есть на каждом элементе, включая утопленное поле.

## 5. Палитра

Одна палитра на все три панели. Это важно: разница в дозе, а не в цвете.

| Роль | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| Поверхность панели | `#C0C0C0` |
| Обводка и тёмная фаска | `#808080` |
| Текст | `#000000` |
| Акцент и заголовочная полоса | `#000080` |

Контраст, расчёт по WCAG:

| Пара | Отношение |
|---|---|
| `#000000` на `#C0C0C0` | 11,54:1 |
| `#000000` на `#FFFFFF` | 21,00:1 |
| `#C0C0C0` на `#000080` | 8,80:1 |
| `#000080` на `#FFFFFF` | 16,01:1 |
| `#808080` на `#C0C0C0` | 2,17:1 — только обводка и фаска, не текст |

Насыщенный цвет в кадре один: `#000080`.

## 6. Шрифты

Растровый UI sans без сглаживания: 7 px в подписях строк, 9 px в значениях,
11 px в заголовочной полосе. Форма описана, имя шрифта эпохи не используется.
Моноширинный не нужен: в кадре нет ни кода, ни таблицы чисел в столбце.

## 7. Ретро-маркеры

→ фаска 2 px, светлая сверху и слева, тёмная снизу и справа, на панели Whole;
→ жёсткая тень без размытия 8 px вправо и вниз, 50% чёрного;
→ радиус 0 во всех трёх панелях, включая современную;
→ строки растрового шрифта выровнены по пикселю, без антиалиасинга;
→ пиксельный значок дискеты в панели Accent собран по сетке 4 px.

## 8. Полный набор данных

| Зона | Строка | Слов |
|---|---|---|
| Подпись 1 | `Accent` | 1 |
| Подпись 2 | `Layer` | 1 |
| Подпись 3 | `Whole` | 1 |
| Панель 1, метка | `Seats` | 1 |
| Панель 1, значение | `12` | 1 |
| Панель 1, метка | `Total` | 1 |
| Панель 1, значение | `$228.00` | 1 |
| Панель 1, действие | `Save` | 1 |
| Панель 2 | те же пять строк | 5 |
| Панель 3 | те же пять строк | 5 |

Итого 18 строк, ни в одной больше четырёх слов. Предел полной ширины 15–20
соблюдён с запасом.

Проверка данных: 12 мест × 19 долларов = 228,00. Ставка `$19.00` в кадр не
попадает: строка сокращена, чтобы уложиться в лимит строк. Арифметика сходится,
поэтому читатель, который попробует пересчитать, не найдёт ошибки.

## 9. Промпт

```
Straight-on orthographic rendering, three panels side by side, 16:9, 2048x1152 pixels, straight-on, no perspective, no device frames, no browser chrome.

Background: pure white #FFFFFF.

Layout: three equal panels, each 28% of the frame width, separated by gaps of 4% of the frame width, all three aligned at the top of their content area, with 4% margin left and right. Above each panel, one caption in black bitmap UI sans at 11 pixels, left aligned to the panel edge: "Accent", "Layer", "Whole".

All three panels show the same billing summary with the same five strings, in this order: the label "Seats", the value "12" on the next line, the label "Total", the value "$228.00" on the next line, and one action labelled "Save". Labels are bitmap UI sans at 7 pixels in #000000, values are bitmap UI sans at 9 pixels in #000000, left aligned, 8 pixels between rows. No other text anywhere in the frame. Secondary lines that would normally sit under a label are 3 pixel tall grey bars in #808080, never letters.

Panel one, the accent dose: a plain #FFFFFF surface with a 1 pixel #808080 outline, zero radius, generous padding of 24 pixels. The rows are plain, hairline separated, no bevels. A single retro element sits in the top right corner: a 24x24 pixel-art floppy disk icon built on a 4 pixel grid in solid #000080, hard edges, no anti-aliasing, no bevel. The action is a plain text link in #000080, no border, no fill.

Panel two, the layer dose: a #C0C0C0 window body with a 28 pixel tall #000080 title bar across the top; inside the title bar one grey bar in place of a title, no letters. The content sits in a sunken field: #FFFFFF fill with a 1 pixel #808080 outline, inset by 6 pixels from the window edges. Inside that field the five strings stay plain and hairline separated, no bevels on rows. The action is a plain #C0C0C0 button 72x24 pixels with a 1 pixel #000000 outline and no bevel, label "Save" in #000000 at 7 pixels.

Panel three, the whole dose: the same window and the same five strings, but every element is bevelled. 2 pixel bevels, light on top and left, #808080 on bottom and right. Rows are separated by 1 pixel #808080 rules and each row sits on #C0C0C0. The action is a raised button 72x24 pixels with a 2 pixel bevel and "Save" 1 pixel lower than centre. The whole window casts one hard unblurred shadow 8 pixels to the right and down at 50% black; no blur anywhere.

The three panels must share identical typography, identical row heights and identical string positions. Nothing except the amount of bevel, the title bar and the icon differs.

Material: matte and untextured, zero gradients, zero gloss, zero rounded corners.

Palette strictly: #FFFFFF, #C0C0C0, #808080, #000000, #000080. No other colours, no tints, no alpha blends of these colours except the 50% black shadow.

Avoid: garbled text, lorem ipsum, extra elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, arrows, percentage labels, captions inside the panels, drop shadows on panels one and two, dark background.
```

## 10. Чек-лист приёмки

→ во всех трёх панелях одни и те же 18 строк, ни одной новой;
→ панель Accent имеет ровно один ретро-элемент, значок;
→ панель Layer имеет ретро-рамку, но плоские строки;
→ панель Whole имеет фаску на каждом элементе, тень только жёсткая;
→ радиус 0 везде, включая современную панель;
→ подписи `Accent`, `Layer`, `Whole` читаются на 700 px;
→ `#808080` не используется как цвет текста;
→ фиолетового, индиго и градиентов нет.
