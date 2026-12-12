# Кадр 04 — шесть типов в одной сетке

| Поле | Значение |
|---|---|
| № | 04 |
| Раздел | The six types that differ in practice |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/retro-ui-design-guide/04-six-types-grid.webp` |
| Alt | six small screens in a three by two grid, each a music player in a different retro style, labelled terminal, system, classic, early web, aqua and pixel |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

## 1. Сценарий

Шесть типов, один сценарий. Каждая ячейка — экран музыкального плеера в своём стиле.
Одинаковый сценарий нужен, чтобы взгляд сравнивал только форму.

Ячейки: terminal (1980-е, paper-фон и тёмный моноширинный текст), system (Windows 9x),
classic (Mac OS Classic, чёрно-белый с полосатым заголовком), early web (кремовый фон,
синий текст, таблица), aqua (Y2K, полупрозрачные полосы), pixel (светлый LCD,
крупные пиксели).

Сетка 3×2. Это единственный кадр, где встречаются все шесть палитр: он служит
оглавлением для шести следующих кадров, каждый из которых раскрывает один тип.

## 2. Ресёрч образцов

→ [nostalgic-css/NES.css](https://github.com/nostalgic-css/NES.css) — 21 879 звёзд, push 2024-01-17. Ячейка pixel: пропорции пиксельной рамки и размер пикселя.
→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд. Ячейка system.
→ [sakofchit/system.css](https://github.com/sakofchit/system.css) — 3 955 звёзд. Ячейка classic.
→ [Yyunozor/retromorphism](https://github.com/Yyunozor/retromorphism) — 3 звезды, push 2026-12-04. Общая идея: глубина из конструкции, а не из тени.

## 3. Сетка

```
┌─────────┬─────────┬─────────┐
│terminal │ system  │ classic │
├─────────┼─────────┼─────────┤
│early web│  aqua   │  pixel  │
└─────────┴─────────┴─────────┘
```

Три колонки по 28% ширины, два ряда по 38% высоты, зазоры 4% по горизонтали
и 6% по вертикали. Подпись типа стоит под каждой ячейкой.

## 4. Компоненты

Каждая ячейка: рамка окна своего стиля, три строки списка, одна кнопка действия.

❶ Terminal: светлый paper-фон #F5F2EA, тёмный моноширинный текст, курсор-блок, полоса прокрутки справа.
❷ System: `#C0C0C0`, `#000080` шапка, две кнопки с фаской.
❸ Classic: белый фон, шапка с полосами, рамка 1 px, кнопка с двойной рамкой.
❹ Early web: `#FFFFCC` фон, `#003366` текст, таблица с рамкой 1 px, кнопка-ссылка подчёркнутая.
❺ Aqua: `#F0F0F0`, шапка `#D9E4F5`, три круглые кнопки, пилюля.
❻ Pixel: `#E7EBDC` фон, `#28352B` текст, рамка из крупных пикселей 8 px, кнопка с пиксельной стрелкой.

## 5. Палитра

Шесть палитр из таблицы брифа, по одной на ячейку. Смешение запрещено.
Фон кадра — `#FFFFFF`, чтобы ячейки не слипались.

## 6. Шрифты

Terminal — моноширинный без засечек, 10 px.
System — растровый UI sans, 8 px.
Classic — растровый моноширинный с засечками, 8 px.
Early web — растровый sans с засечками у заголовка, 10 px.
Aqua — сглаженный гротеск, 9 px.
Pixel — пиксельный шрифт, кратный 8 px.

## 7. Ретро-маркеры

→ Terminal: сканлайны 1 px через 3 px, зелёное свечение отсутствует (только цвет текста);
→ System: фаска 2 px;
→ Classic: полосатая шапка, дизеринг 50%;
→ Early web: рамка таблицы 1 px, текст-ссылка с подчёркиванием;
→ Aqua: радиус 6 px, светлая внутренняя линия;
→ Pixel: пиксель 8 px, рамка из ступенек, без сглаживания.

## 8. Полный набор данных

Полная ширина, лимит 15–20 строк. Считаем: шесть подписей типов плюс по одной
строке внутри каждой ячейки.

| Зона | Строка |
|---|---|
| Подпись 1 | `Terminal` |
| Ячейка 1 | `TRACK 01` |
| Подпись 2 | `System` |
| Ячейка 2 | `Track 01` |
| Подпись 3 | `Classic` |
| Ячейка 3 | `Track 01` |
| Подпись 4 | `Early web` |
| Ячейка 4 | `Track 01` |
| Подпись 5 | `Aqua` |
| Ячейка 5 | `Track 01` |
| Подпись 6 | `Pixel` |
| Ячейка 6 | `TRACK 01` |

Двенадцать читаемых вхождений, ровно на нижней границе лимита. Всё остальное —
серые полоски.

## 9. Промпт

```
Grid of six small application windows, straight-on orthographic rendering, 16:9, 2048x1152 pixels, straight-on view, no perspective, no tilt, no device frames.

Background: pure white #FFFFFF.

Layout: three columns and two rows. Each cell 28% of the frame width and 38% of the frame height, horizontal gaps 4%, vertical gaps 6%. Under each window, centred and 24 pixels below it, one caption in a neutral grotesque, 26 pixels, medium grey #6B6B73, reading exactly: "Terminal", "System", "Classic", "Early web", "Aqua", "Pixel".

Cell 1, Terminal: paper #F5F2EA window, no border radius, thin 1 pixel #C8C2B4 outer frame. Inside, monospace text in #232326 at 10 pixels: one header line "TRACK 01" and below it two grey bars in #C8C2B4. A solid dark green #1E6B3C block cursor after the header. One 1 pixel amber #A05A00 vertical scrollbar on the right. Faint 1 pixel horizontal scanlines in #EDE8DC every 3 pixels across the whole cell.

Cell 2, System: #C0C0C0 surface, zero radius, #000080 title bar with a white pixel-aligned label replaced by a grey bar, three small square window buttons with 1 pixel white top-left and black bottom-right bevels. Two rows separated by 1 pixel #808080 lines. One row filled #000080. One bevelled button 56x20 pixels raised 2 pixels with #FFFFFF top-left and #808080 bottom-right. Text "Track 01" in black bitmap UI sans at 8 pixels.

Cell 3, Classic: white body with a 1 pixel black border, zero radius. Title bar filled with five alternating 1 pixel black and white stripes. Inside, a bitmap monospace serif at 8 pixels in black reading "Track 01", one grey dithered 50% block, and a button 52x18 pixels with a double 1 pixel black border.

Cell 4, Early web: body #FFFFCC with a 1 pixel #003366 border. Inside, a small table with 1 pixel #003366 grid lines, header row in #003366 at 10 pixels reading "Track 01", one row of grey bars below. Under the table one underlined #CC3300 link-style label at 10 pixels. No radius anywhere.

Cell 5, Aqua: body #F0F0F0, 6 pixel radius, title bar #D9E4F5 with three round buttons at the left: #FF66CC, #C0C0C0, #4A90D9. One 1 pixel white inner highlight along the top. Under the title bar a translucent #D9E4F5 strip. Body text "Track 01" in a smooth grotesque at 9 pixels, dark grey #333333. One pill button 60x20 pixels filled #4A90D9 with a white triangle glyph.

Cell 6, Pixel: body #E7EBDC with a chunky 8 pixel stepped border built from #28352B squares, zero anti-aliasing. Inside, a pixel font at a size that is a multiple of 8, in #28352B, reading "TRACK 01". Below, two rows of #4A6B5D blocks and one key 48x20 pixels in #A8781A with a #28352B stepped triangle.

Each cell shows the same three-row list structure and one action control, so the viewer compares style, not content.

Material: everything matte and untextured, zero gloss, zero gradients. No shadows anywhere, no drop shadows between cells.

Palette per cell strictly as described. No colour from one cell may appear in another.

Avoid: garbled text, lorem ipsum, extra windows or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, real operating system logos, cursors other than the terminal block, dark window fills, near-black surfaces.
```

## 10. Чек-лист приёмки

→ ровно шесть ячеек, 3×2;
→ шесть разных палитр, ни одного пересечения цветов между ячейками;
→ ни одной тени между ячейками;
→ заголовки под ячейками набраны одинаково;
→ в каждой ячейке видна одна и та же структура списка;
→ пиксельная ячейка без сглаживания;
→ на 700 px ширины все шесть типов различимы.
