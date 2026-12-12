# Кадр 09 — кто уже так делает

| Поле | Значение |
|---|---|
| № | 09 |
| Раздел | Who is shipping retro UI right now |
| Формат | 3:2, полная ширина |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/retro-ui-design-guide/09-who-ships-it-grid.webp` |
| Alt | four app screens in a two by two grid, a music player, a banking app, a deploy tool and a weather app, each in a different retro style |
| Подпись | не требуется: вымышленные бренды |
| Модель | nano-banana-2-1 |

## 1. Сценарий

Четыре категории, четыре экрана, четыре разных ретро-типа. Задача кадра — показать,
что ретро работает не только на лендингах: финансы, инфраструктура, погода, музыка
все уже используют его.

Это прямое продолжение предыдущего раздела: шесть типов показаны по одному,
здесь те же типы разложены по отраслям.

```
┌─────────────┬─────────────┐
│ Parlor      │ Ledger      │
│ system      │ system      │
├─────────────┼─────────────┤
│ Relay       │ Fieldnote   │
│ terminal    │ pixel       │
└─────────────┴─────────────┘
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

❶ Левый верх: плеер Parlor, тип system, шапка `#000080`, три строки.
❷ Правый верх: банк Ledger, тип system, но палитра Mac OS Classic, чтобы два окна в одной сетке не дублировались буквально.
❹ Левый низ: Relay, терминал, четыре шага.
❺ Правый низ: Fieldnote, пиксельная погода, три дня.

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

Полная ширина, лимит 15–20 строк, но в сетке из четырёх маленьких окон больше
четырёх читаемых единиц превратят кадр в шум. Оставляю ровно четыре названия
брендов, всё остальное — серые полоски.

Это сознательное отступление от нижней границы лимита: для сетки из четырёх
миниатюр 4 строки читаются, 16 не читаются.

## 8. Промпт

```
Grid of four app windows in a two by two layout, straight-on orthographic rendering, 3:2, 2048x1365 pixels, straight-on, no perspective, no tilt, no device frames.

Background: pure white #FFFFFF.

Layout: two columns and two rows, each cell 44% of the frame width and 40% of the frame height, gaps 4% horizontally and 6% vertically. Each cell is a complete small app window with its own title bar.

Cell 1, top left, a music player in the Windows 95 style: surface #C0C0C0, zero radius, title bar #000080 with the word "Parlor" in white bitmap UI sans at 8 pixels, three small bevelled window buttons at the right. Inside, three list rows 22 pixels tall separated by 1 pixel #808080 lines, the first row inverted with #000080 fill. All row text replaced by grey bars.

Cell 2, top right, a banking app in the Mac OS Classic style: surface #DDDDDD, zero radius, 1 pixel black border, title bar filled with five alternating 1 pixel black and white stripes with the word "Ledger" in black bitmap monospace serif at 8 pixels. Inside, three rows of grey bars with right-aligned grey blocks where numbers would be, and one row separated by a double 1 pixel rule.

Cell 3, bottom left, a deploy tool in the light terminal style: paper #F5F2EA surface, zero radius, no title bar, faint 1 pixel scanlines in #EDE8DC every 3 pixels. Inside, one dark green #1E6B3C block cursor, then four lines: a dark green check mark followed by grey bars on three of them, and an amber #A05A00 triangle followed by grey bars on the last. The word "Relay" appears once at the top left in #232326 monospace at 10 pixels.

Cell 4, bottom right, a weather app in the pixel style: #E7EBDC surface with a 4 pixel stepped #28352B border made of square blocks. Header line "Fieldnote" in a pixel font at 16 pixels in #28352B. Below it an #A8781A pixel sun glyph and three rows of pixel day labels replaced by #28352B blocks.

Each cell must sit strictly inside its own rectangle, no element overflowing, no overlap between cells.

Material: matte and untextured, zero gradients, zero gloss. Only two cells carry a hard shadow (cells 1 and 2) and those shadows are unblurred, 6 pixel offset, 50% black. Cells 3 and 4 have no shadow.

Palette per cell strictly as described. No colour may cross from one cell into another.

Avoid: garbled text, lorem ipsum, extra windows or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, photographs, devices, app store badges, dark cell fills, near-black surfaces.
```

## 9. Чек-лист приёмки

→ ровно четыре ячейки;
→ четыре разные стилистики, ни одного повтора палитры;
→ ровно четыре читаемых слова: Parlor, Ledger, Relay, Fieldnote;
→ тени только у двух верхних ячеек;
→ нижние две без тени;
→ ни один элемент не выходит за границу ячейки;
→ на 700 px все четыре категории различимы.
