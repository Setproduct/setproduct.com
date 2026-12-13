# Кадр 09 — кто уже так делает

| Поле | Значение |
|---|---|
| № | 09 |
| Раздел | Who is shipping retro UI right now |
| Формат | 3:2, полная ширина |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/retro-ui-design-guide/09-who-ships-it-grid-v3.webp` |
| Alt | four screens in four retro styles, music hardware, a calendar, a radio page and consoles |
| Подпись | не требуется: вымышленные бренды |
| Модель | seedream-v5-5, style HDR |

## 1. Сценарий

Четыре категории, четыре экрана, четыре разных ретро-типа. Задача кадра — показать,
что ретро работает не только на лендингах: звукозапись, софт, радио и игры его
уже используют.

Это прямое продолжение предыдущего раздела: шесть типов показаны по одному,
здесь те же типы разложены по отраслям.

```
┌─────────────┬─────────────┐
│ Parlor      │ Ledger      │
│ device      │ system      │
├─────────────┼─────────────┤
│ Relay       │ Fieldnote   │
│ early web   │ pixel       │
└─────────────┴─────────────┘

Ledger — не банк и не SaaS-дашборд, а календарь месяца: сетка дней и три
события в правом столбце. Банк остался в кадре 05 как отдельный пример типа.
```

Разные типы в разных углах намеренно: сетка из четырёх одинаковых окон выглядела
бы каталогом, а не аргументом.

## 2. Ресёрч образцов

Реальные продукты, которые так делают, и ссылки на них стоят в тексте статьи,
в кадре их нет: реальные логотипы запрещены.

→ [teenage.engineering](https://teenage.engineering) — 200 OK. Приборный минимализм на продакшене.
→ [nothing.tech](https://nothing.tech) — 200 OK. Красный акцент на графите.
→ [poolsuite.net](https://poolsuite.net) — 200 OK. Y2K на реальном продукте с живым трафиком.
→ [play.date](https://play.date) — 200 OK. Пиксельный экран в массовом устройстве.
→ [are.na](https://are.na) — 308 (редирект на рабочий сайт). Плотный список без украшений.

## 3. Компоненты

❶ Левый верх: Parlor, музыкальное железо, тип device chrome, тёплый корпус, волна, четыре квадратных пэда.
❷ Правый верх: Ledger, календарь месяца в типе system, шапка `#000080`, сетка дней 7×5, три события в правом столбце.
❸ Левый низ: Relay, онлайн-радио, тип early web, `#FFFFCC`, центрированная таблица, ссылка `#CC3300`.
❹ Правый низ: Fieldnote, каталог карманных консолей, тип pixel, три силуэта, один выделен.

## 4. Палитра

Каждая ячейка в своей палитре, фон кадра белый. Пересечения цветов между ячейками нет.

## 5. Шрифты

В каждой ячейке шрифт её эпохи: растровый UI sans, моноширинный, пиксельный.
Заголовки ячеек (названия брендов) набраны одинаково, чтобы сетка читалась как сетка.

## 6. Ретро-маркеры

Те же, что у четырёх типов: фаска 2 px, сканлайны 1 px через 3 px, пиксель 8 px,
радиус 6 px у Y2K. В этом кадре нет Y2K: он показан кадром 08 отдельно.

## 7. Полный набор данных

| Зона | Строка |
|---|---|
| Ячейка 1 | `Parlor` |
| Ячейка 2 | `Ledger` |
| Ячейка 3 | `Relay` |
| Ячейка 4 | `Fieldnote` |

Четыре названия читаются, всё остальное — серые полоски или плашки. Отрасль
каждая ячейка показывает конструкцией, а не подписью.

Полная ширина, лимит 15–20 строк, но в сетке из четырёх маленьких окон больше
четырёх читаемых единиц превратят кадр в шум. Оставляю ровно четыре названия
брендов, всё остальное — серые полоски.

Это сознательное отступление от нижней границы лимита: для сетки из четырёх
миниатюр 4 строки читаются, 16 не читаются.

## 8. Промпт

```
Grid of four product screens in a two by two layout, straight-on orthographic rendering, 3:2, 2048x1365 pixels, no perspective, no tilt, no device frames.

Background: pure white #FFFFFF.

Layout: two columns and two rows, each cell 44% of the frame width and 40% of the frame height, gaps 4% horizontally and 6% vertically. Each cell is one complete product screen at a different retro construction, and the four cells must read as four different industries, not four skins of one product.

Cell 1, top left, music hardware: a hardware controller screen in the device chrome style. Surface #E8E4DA warm shell, zero radius, 2 pixel #B5AFA3 inner rim, no title bar. Header line "PARLOR" in small-caps monospace at 10 pixels in #232326. Below it a symmetric waveform polyline in #232326 on a #F7F4EC inset panel, then a row of four 40x40 pixel square pads, the first filled #232326, the other three #C9C4B6. No shadow.

Cell 2, top right, a month calendar in the Windows 95 style: surface #C0C0C0, zero radius, title bar #000080 at 26 pixels with the word "Ledger" in white bitmap UI sans at 9 pixels, three small beveled window buttons at the right. Inside, a sunken white grid panel with 1 pixel #808080 inset edges, a seven by five lattice of 22 pixel day cells separated by 1 pixel #808080 hairlines, weekday headers in #232326, one day cell inverted with #000080 fill. To the right, a narrow sunken column with three short gray event bars. One hard unblurred shadow, 6 pixel offset, 50% black.

Cell 3, bottom left, an online radio player in the early web style: page #FFFFCC, zero radius, one 2 pixel #003366 ridge border around the whole cell, a centered bold heading block in #003366 standing in for a title, then a centered table of two columns separated by a 1 pixel #999999 cell border: left column a #CC3300 underlined link bar, right column three gray bars. No shadow, no gradient, everything axis aligned and centered.

Cell 4, bottom right, a catalog of handheld consoles in the pixel style: #E7EBDC surface with a 4 pixel stepped #28352B border made of square blocks. Header line "Fieldnote" in a pixel font at 16 pixels in #28352B. Below it a three by one row of pixel console silhouettes, each a small blocky rounded rectangle in #28352B, with one highlighted in #A8781A. No shadow.

Each cell must sit strictly inside its own rectangle, no element overflowing, no overlap between cells.

Material: matte and untextured, zero gradients, zero gloss. Only cell 2 carries a hard shadow.

Palette per cell strictly as described. No color may cross from one cell into another.

Avoid: garbled text, lorem ipsum, extra windows or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, photographs, devices, app store badges, dark cell fills, near-black surfaces, identical palettes in two cells, four copies of the same window.
```

## 9. Чек-лист приёмки

→ ровно четыре ячейки;
→ четыре разные стилистики, ни одного повтора палитры;
→ читаются четыре отрасли: железо, календарь, радио, каталог консолей;
→ ровно четыре читаемых слова: Parlor, Ledger, Relay, Fieldnote;
→ тень только у правой верхней ячейки;
→ остальные три без тени;
→ ни один элемент не выходит за границу ячейки;
→ на 700 px все четыре категории различимы.
