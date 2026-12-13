# Промпты картинок, retro UI design guide

Все 15 кадров гайда: обложка и 14 картинок в теле поста
[`content/blog/retro-ui-design-guide.mdx`](../../content/blog/retro-ui-design-guide.mdx:1).
Тексты промптов перенесены из досье без правок. Сценарий, ресёрч образцов, сетка
и обоснование решений остались в досье — здесь только то, что нужно генератору.

## Как пользоваться

1. Взять кадр из таблицы, скопировать текст промпта целиком, сгенерировать в 2K.
2. Оригинал положить в `plans/retro-ui-images/originals/` под именем из колонки «Файл».
3. Сверить результат с чек-листом приёмки из досье этого кадра.
4. Принятый кадр сжать в WebP q80 до 250 КБ и положить по указанному пути.
5. Когда разложены все кадры: `npm run thumbs:blog`, затем `node check_images.js`.

## Общие правила

Мастер всегда 2K по длинной стороне, даунскейл запрещён.
Публикация: WebP q80, до 250 КБ.

| Формат | Мастер | Публикация |
|---|---|---|
| 16:9 | 2048×1152 | WebP q80 |
| 3:2 | 2048×1365 | WebP q80 |
| 1:1 | 2048×2048 | WebP q80 |
| 3:4 | 1536×2048 | WebP q80 |
| 2:3 | 1365×2048 | WebP q80 |

Обложка идёт в `public/blog/covers/retro-ui-design-guide.webp`, превью для листинга
делает `npm run thumbs:blog`. Остальные 14 кадров — в
`public/blog/assets/retro-ui-design-guide/`.

Запрещено во всех кадрах: реальные логотипы, фиолетовый и индиго
(`#7C3AED`, `#8B5CF6`, `#A78BFA`, `#6366F1`, `#4F46E5`), стеклянное размытие,
мягкие современные тени, градиентные сетки, фотографии людей и устройств,
нечитаемый текст.

Тёмных фонов нет ни в одном кадре: блог живёт на белом, поэтому подложка всегда
белая или светлая, а тёмными остаются только чернила и контуры. Терминал
и пиксельный экран решены в светлых вариантах. Слово «flat» в промптах
не используется: «flat design» это предыдущая эпоха, и пересекать её с retro UI
нельзя. Вместо него пишется «matte and untextured» для материала и «plain»
для заливки.

Замена файла — только под новым именем. Перезапись по тому же пути запрещена:
браузер, CDN Vercel и кеш оптимизатора Next держат старые байты по неизменному адресу.

## Состав

| № | Кадр | Формат | Файл |
|---|---|---|---|
| обложка | Обложка | 16:9 | `blog/covers/retro-ui-design-guide.webp` |
| 01 | один экран в двух системах координат | 16:9, полная ширина | `blog/assets/retro-ui-design-guide/01-definition-same-screen.webp` |
| 02 | три эпохи стопкой | 2:3, плавающий 40% | `blog/assets/retro-ui-design-guide/02-chronology-three-eras.webp` |
| 03 | полевой рекордер в духе прибора | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/03-tactile-hardware-recorder.webp` |
| 04 | шесть типов в одной сетке | 16:9, полная ширина | `blog/assets/retro-ui-design-guide/04-six-types-grid.webp` |
| 05 | тип «system», банк в стиле Windows 9x | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/05-type-system-bank.webp` |
| 06 | тип «terminal», деплой-инструмент | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/06-type-terminal-devtool.webp` |
| 07 | тип «pixel», погода | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/07-type-pixel-weather.webp` |
| 08 | тип «Y2K», магазин | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/08-type-y2k-shop.webp` |
| 09 | кто уже так делает | 3:2, полная ширина | `blog/assets/retro-ui-design-guide/09-who-ships-it-grid-v2.webp` |
| 10 | анатомия одного контрола | 1:1, плавающий 40% | `blog/assets/retro-ui-design-guide/10-anatomy-one-control.webp` |
| 11 | цена в удобстве | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/11-usability-cost-contrast.webp` |
| 12 | где ретро работает, а где ломается | 16:9, полная ширина | `blog/assets/retro-ui-design-guide/12-where-it-breaks-split.webp` |
| 13 | сколько ретро можно взять | 16:9, полная ширина | `blog/assets/retro-ui-design-guide/13-dosing-three-levels.webp` |
| 14 | перед публикацией | 3:4, плавающий 40% | `blog/assets/retro-ui-design-guide/14-ship-checklist-window-v2.webp` |

---

## Обложка

| Параметр | Значение |
|---|---|
| Раздел поста | обложка статьи |
| Формат | 16:9 |
| Мастер | 2048×1152 |
| Куда класть | `blog/covers/retro-ui-design-guide.webp` |
| Досье | [`01-cover.md`](01-cover.md:1) |

Alt: three generations of a music app window stacked in depth on a pale field

```
High fidelity art direction of three application windows floating in depth, one behind another, for a design magazine cover. 16:9, 2048x1152 pixels. Subject: user interface software. Every object in the frame is a screen showing an application.

Background: solid warm bone #F4F1EA filling the frame, with a soft falloff of light from the upper left, no coloured gradient, no texture, no table, no props.

Scene: three windows of the same fictional music application, receding along a diagonal, each rotated slightly differently so no edges are parallel.

Front window, 1180 by 740 pixels, top left corner at x=110, y=250, rotated 6 degrees clockwise, in sharp focus, the hero object. Its corner radius is 14 pixels. It casts a soft shadow 26 pixels down and right at 18 percent opacity, blurred 20 pixels, and a thin 1 pixel light line of 12 percent white runs along its top edge, reading as a glass highlight.

Front window content, a 2027 product. A 64 pixel navigation rail on the left with three 20 pixel monochrome icons, the active one marked by a 2 pixel #000080 bar. To its right a smooth neutral grotesque heading "Library" at 34 pixels in #111114. Below it three list rows 56 pixels tall, separated by 1 pixel #ECECEF lines, each row carrying a title in #232326 at 20 pixels and a duration in #6A6862 right aligned: "Slow Dance" and "3:58", "Night Bus" and "4:12", "Paper Moon" and "2:47". Under the rows, one button 132 by 44 pixels filled #D8D3C8 with a 1 pixel bevel, #FFFFFF along the top and left, #6B6B66 along the bottom and right, a hard 2 pixel shadow at its lower right, and the word "Play" centred in #232326. Beside the rows, a 4 pixel progress bar filled 38 percent with solid #000080.

A diagonal specular band crosses the front window glass at 8 percent white, from upper left to lower right, and the pixels of the interface stay crisp under it.

Middle window, 780 by 520 pixels, top left corner at x=880, y=110, rotated 5 degrees counter clockwise, overlapping the front window and partly hidden behind it, sharp but slightly less contrasty. This is the 1997 version of the same app: face #C0C0C0, a 2 pixel raised bevel, a solid #000080 title bar 26 pixels tall with three small square buttons on its right, a vertical 16 pixel scrollbar on the right edge with a #C0C0C0 thumb outlined in #000080, and a short list of the same three titles in black bitmap sans. It casts a soft shadow 18 pixels at 14 percent.

Back window, 620 by 420 pixels, top left corner at x=1170, y=430, rotated 4 degrees clockwise, blurred by 6 pixels, the 1984 version: face #F5F2EA, four short lines of monospaced text at 9 pixels, a solid block cursor, 1 pixel scanlines every 4 pixels, a 1 pixel #C8C2B4 frame.

Optical treatment: the front window is razor sharp, the middle window is slightly softer, the back window is out of focus. A faint reflection of the front window glass sits over the middle window, at 6 percent.

Colour: bone, white, warm grey, charcoal, navy. Nothing saturated beyond #000080. No purple, no indigo, no neon.

Mood: a design tool hero shot, editorial and expensive, three generations of one product in one depth stack.

Avoid: table surfaces, wood, metal plates, paper props, hands, faces, phones, laptops, monitors standing on desks, cables, floating icons without windows, orthographic elevation, symmetric grid, dark background, glow, bloom, bokeh balls, gradient mesh, glassmorphism blur, text other than the strings listed, watermarks, purple, indigo, violet.
```

---

## 01 — один экран в двух системах координат

| Параметр | Значение |
|---|---|
| Раздел поста | What retro UI and retromorphism actually mean |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Куда класть | `blog/assets/retro-ui-design-guide/01-definition-same-screen.webp` |
| Досье | [`02-definition-same-screen.md`](02-definition-same-screen.md:1) |

Alt: the same music library twice, a 2027 minimal layout beside a 1995 bevelled one

```
Side-by-side comparison of one music library screen rendered twice, straight-on orthographic rendering, 16:9, 2048x1152 pixels, straight-on view, no perspective, no device frames, no tilt.

Background: pure white #FFFFFF.

Layout: two panels of exactly equal width, each 46% of the frame, separated by a gap of 8% of the frame width, both vertically centred. Above each panel, left-aligned to the panel edge, a small caption. Left caption reads "2027", right caption reads "1995", both in the same neutral grotesque, 28 pixels, medium grey #6B6B73.

Left panel, the modern one: surface #F7F7F8 with 14 pixel corner radius and one soft shadow falling 24 pixels down and 48 pixels wide at 8% opacity. Content stacked with generous spacing. Heading "Library" in a geometric grotesque, 32 pixels, weight 600, colour #111114. Below it three list rows 44 pixels tall, separated by 1 pixel #E8E8EC lines. Row 1 appears selected with an #EDEDF1 rounded 10 pixel background. Each row has a track name on the left and a duration right-aligned in 15 pixel #6B6B73 type: "Slow Dance" / "3:58", "Night Bus" / "4:12", "Paper Moon" / "2:47". After a 36 pixel gap, a label "Now playing" in 15 pixel #6B6B73, then the track title "Slow Dance" in 40 pixel #111114, then "01:02 of 03:58" in 15 pixel #6B6B73.

Right panel, the Windows 9x one: surface #C0C0C0, zero corner radius, one hard unblurred drop shadow offset 10 pixels right and 10 pixels down at 55% black. Content in a bitmap UI sans with squared stroke terminals, pixel-aligned, no anti-aliasing. Heading "Library" in black. Three list rows 30 pixels tall separated by 1 pixel #808080 lines. Row 1 selected: solid #000080 fill with white text "Slow Dance" left and "3:58" right. Row 2 on #C0C0C0 with black text "Night Bus" and "4:12". Row 3 "Paper Moon" and "2:47". Below, a group with a 2 pixel bevel (white top and left, #808080 bottom and right) containing the label "Now playing", then "Slow Dance", then "01:02 of 03:58", all in black bitmap type, second size slightly larger.

The two panels must show identical data, identical track names and identical durations, character for character.

Light and material: the left panel matte with one soft shadow as described; the right panel entirely matte and hard-edged, with the single hard shadow. No gloss anywhere.

Palette strictly: #FFFFFF, #F7F7F8, #EDEDF1, #E8E8EC, #111114, #6B6B73, #C0C0C0, #808080, #000000, #000080. No other colours.

Avoid: garbled text, lorem ipsum, extra UI elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, gradient mesh, photographs, hands, devices, arrows or annotation lines between the panels, dark background.
```

---

## 02 — три эпохи стопкой

| Параметр | Значение |
|---|---|
| Раздел поста | The interfaces we are actually nostalgic for |
| Формат | 2:3, плавающий 40% |
| Мастер | 1365×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/02-chronology-three-eras.webp` |
| Досье | [`03-chronology-three-eras.md`](03-chronology-three-eras.md:1) |

Alt: three stacked screens from 1984, 1995 and 2001, each a music player in the style of its era

```
Three app windows stacked vertically, straight-on orthographic rendering, 2:3, 1365x2048 pixels, straight-on view, no perspective, no tilt, no device frames, white background #FFFFFF.

Layout: three panels, each 84% of the frame width, centred, each 30% of the frame height, with 5% of the frame height as gaps between them. Each panel is one application window. Above the content of each window, no captions: the year sits inside the window title bar.

Top window, 1984 monochrome: 1 pixel solid black border, zero radius. Title bar filled with six alternating 1 pixel horizontal black and white stripes, with the year "1984" at the left in a black bitmap monospace serif, 6 pixel stroke, and one small square close box at the right. Body: white, three list rows 22 pixels tall separated by 1 pixel black lines, each row with a grey dithered 50% block on the left in place of an icon and two thin grey bars in place of text. One rectangular button 60x20 pixels with a 1 pixel black border and a 1 pixel inner offset line.

Middle window, 1995 Windows style: surface #C0C0C0, zero radius, title bar solid #000080 with the year "1995" in white bitmap UI sans at the left and three small square buttons at the right, each with a 1 pixel white top-left bevel and 1 pixel black bottom-right bevel. Body: three list rows 26 pixels tall separated by 1 pixel #808080 lines; row 1 inverted with #000080 fill. Two bevelled buttons 64x22 pixels, raised 2 pixels with #FFFFFF on top and left and #808080 on bottom and right. One hard unblurred shadow offset 6 pixels right and 6 pixels down at 50% black.

Bottom window, 2001 Aqua style: surface #F0F0F0, 6 pixel radius, title bar in #D9E4F5 with three round traffic-light buttons at the left in red-magenta #FF66CC, grey #C0C0C0 and blue #4A90D9, and the year "2001" centred in a smooth grotesque, 11 pixels, weight 500, dark grey. A 1 pixel white inner highlight line along the top edge of the window. Under the title bar, one translucent horizontal strip. Body: three list rows 28 pixels tall with alternating #FFFFFF and #EDEDF0 backgrounds and 1 pixel #D8D8DC separators. One pill button 72x24 pixels in #4A90D9 with white text replaced by a single white triangle glyph.

All three windows must be the same width and show the same three-row list structure, so the viewer compares form, not content.

Material: matte, untextured, no gloss. Only the middle window casts a shadow, and it is hard and unblurred.

Palette strictly: #FFFFFF, #000000, #C0C0C0, #808080, #000080, #F0F0F0, #D9E4F5, #4A90D9, #FF66CC, #D8D8DC. No other colours.

Avoid: garbled text, lorem ipsum, extra windows or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, real mac or windows logos, cursor arrows, photographs, dark background, near-black window surfaces.
```

---

## 03 — device chrome, портативный рекордер

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice → Device chrome, the molded shell |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/03-tactile-hardware-recorder.webp` |
| Досье | [`04-tactile-hardware-player.md`](04-tactile-hardware-player.md:1) |

Alt: a synth in a molded shell, waveform screen, dial and red diode

```
Product shot of a handheld field recorder app, 3:4, 1536x2048 pixels, straight-on frontal view, no perspective, no tilt, no hands, no reflections on the surface.

Background: warm off-white #F4F1EA, seamless, no gradient.

Subject: one light device body centred, occupying 62% of the frame height, with rounded 28 pixel corners. The body is warm light metal #D8D3C8 with a 2 pixel darker edge line #B5AFA3 along the outer contour. Inside it, inset by a 26 pixel thick wall, sits a screen of off-white #F7F4EC. A thin 2 pixel line #B5AFA3 runs along the inner edge of the wall where it meets the screen, reading as a bead of the molded shell.

On the screen, top to bottom:

Header row: at the left a 10 pixel red diode #E0453A, then the word "PARLOR" in small-caps monospace, 13 pixels, color #232326, letter-spaced. At the right a gray block in place of text.

Main zone, about 36% of the screen height: the waveform of a recorded memo, drawn as a dense symmetric #232326 polyline mirrored around a center axis, no fill, no grid, no axis labels. Below it a right-aligned monospace duration "00:42:18" at 18 pixels in #232326.

Transport row: four square buttons in a row, each 64x64 pixels, 6 pixel radius, separated by 10 pixels. The first is filled #232326 with a small light square glyph, reading as the armed record control. The other three are #C9C4B6 with a 1 pixel #B5AFA3 outline and a gray block in place of a glyph.

Level block: two rows, each with a small-caps monospace label at the left in #6A6862 at 13 pixels and a right-aligned monospace value at 18 pixels in #232326. Row 1 label "GAIN", value "6.2". Row 2 label "INPUT", value "-18". Under each row a 10 pixel tall track in #C9C4B6 with a square 18x22 pixel thumb in #232326; the first thumb sits at 70% of the track, the second at 40%.

A physical knob seated in a round recess on the right side of the body, fully surrounded by body material, never touching the outer contour of the body. The recess is a 112 pixel circle sunk 6 pixels into the shell, its rim outlined by a 2 pixel #B5AFA3 edge, with a soft shadow inside the recess falling from its top left. Seated inside the recess, clear of its rim by 8 pixels, the knob itself is a 96 pixel circle in #C9C4B6 with twelve thin radial tick marks around it and one short red #E0453A pointer at the two o'clock position. At least 40 pixels of solid body material separate the outer edge of the recess from the outer contour of the body, so the knob reads as a part mounted into the shell, not as a shape placed beside it.

Material and light: the body reads as matte molded plastic, one soft contact shadow where the screen sits inside the shell, no glossy highlights, no screen glare, no reflection of the environment.

Palette strictly: #F4F1EA, #D8D3C8, #B5AFA3, #F7F4EC, #232326, #6A6862, #E0453A. No other colors.

Avoid: garbled text, lorem ipsum, extra controls not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, gradient mesh, photographs of hands, cables, screens reflecting a room, dark device body, near-black screen, a knob that touches or crosses the outer edge of the body, a knob cut by the frame, a knob floating outside the body without a recess, a knob overlapping the screen bezel, piano keys, musical note glyphs.
```

---

## 04 — шесть типов в одной сетке

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Куда класть | `blog/assets/retro-ui-design-guide/04-six-types-grid.webp` |
| Досье | [`05-six-types-grid.md`](05-six-types-grid.md:1) |

Alt: six small music players in a three by two grid, each labelled by retro style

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

---

## 05 — тип «system», банк в стиле Windows 9x

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice → System |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/05-type-system-bank.webp` |
| Досье | [`06-type-system-bank.md`](06-type-system-bank.md:1) |

Alt: a personal finance window in the Windows 95 style with three accounts, a total and a transfer button

```
Straight-on orthographic screenshot of a personal finance window in the Windows 95 style, 3:4, 1536x2048 pixels, straight-on view, no perspective, no tilt, no device frame.

Background: pure white #FFFFFF.

Subject: one window centred, 90% of the frame width, surface #C0C0C0, zero corner radius, 1 pixel #808080 outer border, one hard unblurred drop shadow offset 10 pixels right and 10 pixels down at 55% black.

Title bar: solid navy #000080, 8% of the window height, with the word "Ledger" in white pixel-aligned bitmap UI sans at 7 pixels at the left, and three small square buttons at the right, each 20x16 pixels, each with 1 pixel white top-left bevel and 1 pixel #000000 bottom-right bevel, showing an underscore, a square and an x.

Body, top to bottom, with 24 pixel side padding:

Three account rows, each 30 pixels tall, separated by 1 pixel #808080 lines. Account name at the left in black bitmap UI sans at 7 pixels, amount right-aligned in the same bitmap UI sans with tabular figures, also black:
Row 1: "Checking" and "2,416.80"
Row 2: "Savings" and "8,050.00"
Row 3: "Card" and a true minus sign with "412.35", rendered as "-412.35"

A thick divider: 1 pixel #808080 line, a 2 pixel gap, then a 1 pixel #FFFFFF highlight line.

One total row 34 pixels tall: "Total" at the left and "10,054.45" at the right, both in black bitmap UI sans at 9 pixels, bold.

One button 92x24 pixels at the lower left, raised 2 pixels with #FFFFFF on the top and left edges and #808080 on the bottom and right edges, 1 pixel dotted focus rectangle just inside the edge, label "Transfer" in black bitmap UI sans at 7 pixels.

The arithmetic must be exact: 2,416.80 plus 8,050.00 minus 412.35 equals 10,054.45.

Material: matte, untextured, zero gradients, zero gloss, no anti-aliasing on type or edges, every border aligned to whole pixels.

Palette strictly: #FFFFFF, #C0C0C0, #808080, #000000, #000080. No other colours.

Avoid: garbled text, lorem ipsum, extra rows or buttons not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, Windows or Microsoft logos, charts, real account numbers, green or red amounts, dark background.
```

---

## 06 — тип «terminal», деплой-инструмент

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice → Terminal |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/06-type-terminal-devtool.webp` |
| Досье | [`07-type-terminal-devtool.md`](07-type-terminal-devtool.md:1) |

Alt: a deployment tool on a light paper terminal with build steps, a progress bar and a success line

```
Straight-on orthographic screenshot of a deployment tool on a light terminal surface, 3:4, 1536x2048 pixels, straight-on, no perspective, no device frame.

Background: pure white #FFFFFF.

Subject: one terminal window centred, 88% of the frame width, filled paper #F5F2EA, zero corner radius, 2 pixel #C8C2B4 border. Across the whole window, faint horizontal scanlines 1 pixel tall every 3 pixels in #EDE8DC.

Content, monospace text in the style of IBM Plex Mono, 10 pixels, line height 16 pixels, left-aligned with 28 pixel padding, top to bottom:

Line 1: a solid dark green #1E6B3C block cursor glyph, then a space, then the command "relay deploy --prod" in #232326.

Lines 2 to 4, completed steps: a dark green #1E6B3C check mark, a space, the step name in #232326, then the duration right-aligned in #A05A00:
"Build image" with "12.4s"
"Push registry" with "3.1s"
"Migrate database" with "0.8s"

Line 5, the running step: an amber #A05A00 right-pointing triangle, a space, the name "Restart workers" in dark green #1E6B3C.

Line 6: an indented progress bar built from fourteen block characters inside square brackets. The first six blocks are filled solid #1E6B3C, the remaining eight are #E2DCCE. After the bracket, two spaces, then "41%" in #232326.

After a two-line gap, a final line: one solid dark green #1E6B3C block cursor at the far left, nothing after it.

Material: matte, untextured, no glow, no bloom around the green, no reflection, no glass, no rounded corners anywhere.

Palette strictly: #FFFFFF, #F5F2EA, #E2DCCE, #C8C2B4, #232326, #1E6B3C, #A05A00. No other colours.

Avoid: garbled text, lorem ipsum, extra lines or panes not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, glowing CRT bloom, dark terminal fill, near-black background, window chrome, tabs, skyscraper ASCII art.
```

---

## 07 — тип «pixel», погода

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice → Pixel |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/07-type-pixel-weather.webp` |
| Досье | [`08-type-pixel-weather.md`](08-type-pixel-weather.md:1) |

Alt: a pixel art weather screen, cream panel, four-day forecast numerals and a yellow sun tile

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

---

## 08 — тип «Y2K», магазин

| Параметр | Значение |
|---|---|
| Раздел поста | The six types that differ in practice → Y2K |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/08-type-y2k-shop.webp` |
| Досье | [`09-type-y2k-shop.md`](09-type-y2k-shop.md:1) |

Alt: a shop window in the Aqua and Y2K style with three product tiles, a price badge and a glossy search bar

```
Straight-on orthographic screenshot of an online shop window in the early 2000s Aqua and Y2K style, 3:4, 1536x2048 pixels, straight-on, no perspective, no device frame.

Background: pure white #FFFFFF.

Subject: one window centred, 88% of the frame width, surface #F0F0F0, 8 pixel corner radius, one thin #C0C0C0 outline, one soft shadow falling 8 pixels down and 16 pixels wide at 10% opacity.

Title bar: #D9E4F5 band, 9% of the window height, with three round buttons at the left, 12 pixels across, filled #FF66CC, #C0C0C0 and #4A90D9 in that order, each with a 1 pixel white highlight along its top. At the right, the word "Aero" in a smooth grotesque at 17 pixels, weight 600, colour #333333. One 1 pixel white inner highlight line runs the full width just under the title bar.

Search row: a white pill 10% of the height, 20 pixel radius, with a 1 pixel #D9E4F5 inner outline, the placeholder "Search" at the left in 13 pixel #8A8A8A grotesque, and a small magnifier glyph at the right in #4A90D9.

Product row: three tiles side by side, each 28% of the window width, 8 pixel radius, filled #FFFFFF with a 1 pixel #E4E4E8 outline and a soft 6 pixel shadow. Inside each tile, a simple plain silhouette in #C8CCD4 instead of a photo: a desk, a lamp, a mug. Under each tile one product name in 13 pixel #333333 grotesque, and under the name one price in 13 pixel #333333 grotesque: "Desk" and "49", "Lamp" and "39", "Mug" and "19".

Bottom row: one pill button 46% of the window width, 24 pixel radius, filled #4A90D9, with a glossy lighter band across its top half at 25% white and the label "Add to bag" in white at 15 pixels, weight 600. No price or total anywhere in the frame.

Material: matte and untextured, with one glossy accent only on the button, one soft shadow per tile, no glass blur, no frosted panels, no gradient mesh.

Palette strictly: #FFFFFF, #F0F0F0, #D9E4F5, #C0C0C0, #E4E4E8, #C8CCD4, #8A8A8A, #333333, #4A90D9, #FF66CC. No other colours.

Avoid: garbled text, lorem ipsum, extra tiles or buttons not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, any basket total, purple, indigo, violet, glass blur, gradient mesh, photographs of real products, shopping cart icons, star ratings, dark background.
```

---

## 09 — кто уже так делает

| Параметр | Значение |
|---|---|
| Раздел поста | Who is shipping retro UI right now |
| Формат | 3:2, полная ширина |
| Мастер | 2048×1365 |
| Куда класть | `blog/assets/retro-ui-design-guide/09-who-ships-it-grid-v2.webp` |
| Досье | [`10-who-ships-it-grid.md`](10-who-ships-it-grid.md:1) |

Alt: four retro screens, a music player, a bank, a deploy log and a weather app

```
Grid of four product screens in a two by two layout, straight-on orthographic rendering, 3:2, 2048x1365 pixels, no perspective, no tilt, no device frames.

Background: pure white #FFFFFF.

Layout: two columns and two rows, each cell 44% of the frame width and 40% of the frame height, gaps 4% horizontally and 6% vertically. Each cell is one complete product screen at a different retro construction, and the four cells must read as four different industries, not four skins of one product.

Cell 1, top left, music hardware: a hardware controller screen in the device chrome style. Surface #E8E4DA warm shell, zero radius, 2 pixel #B5AFA3 inner rim, no title bar. Header line "PARLOR" in small-caps monospace at 10 pixels in #232326. Below it a symmetric waveform polyline in #232326 on a #F7F4EC inset panel, then a row of four 40x40 pixel square pads, the first filled #232326, the other three #C9C4B6. No shadow.

Cell 2, top right, a SaaS site that behaves like an operating system desktop: Windows 95 style. Surface #C0C0C0, zero radius, title bar #000080 at 26 pixels with the word "Ledger" in white bitmap UI sans at 9 pixels, three small beveled window buttons at the right. Inside, a sunken white list panel with 1 pixel #808080 inset edges, four rows 20 pixels tall separated by 1 pixel #808080 hairlines, the first row inverted with #000080 fill. All row text replaced by gray bars. One hard unblurred shadow, 6 pixel offset, 50% black.

Cell 3, bottom left, an online radio player in the early web style: page #FFFFCC, zero radius, one 2 pixel #003366 ridge border around the whole cell, a centered bold heading block in #003366 standing in for a title, then a centered table of two columns separated by a 1 pixel #999999 cell border: left column a #CC3300 underlined link bar, right column three gray bars. No shadow, no gradient, everything axis aligned and centered.

Cell 4, bottom right, a catalog of handheld consoles in the pixel style: #E7EBDC surface with a 4 pixel stepped #28352B border made of square blocks. Header line "Fieldnote" in a pixel font at 16 pixels in #28352B. Below it a three by one row of pixel console silhouettes, each a small blocky rounded rectangle in #28352B, with one highlighted in #A8781A. No shadow.

Each cell must sit strictly inside its own rectangle, no element overflowing, no overlap between cells.

Material: matte and untextured, zero gradients, zero gloss. Only cell 2 carries a hard shadow.

Palette per cell strictly as described. No color may cross from one cell into another.

Avoid: garbled text, lorem ipsum, extra windows or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, photographs, devices, app store badges, dark cell fills, near-black surfaces, identical palettes in two cells, four copies of the same window.
```

---

## 10 — анатомия одного контрола

| Параметр | Значение |
|---|---|
| Раздел поста | The anatomy of a retro interface |
| Формат | 1:1, плавающий 40% |
| Мастер | 2048×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/10-anatomy-one-control.webp` |
| Досье | [`11-anatomy-one-control.md`](11-anatomy-one-control.md:1) |

Alt: one 1995 button with five label callouts on its bevel, type, focus, grid and shadow

```
Extreme close-up technical diagram of a single Windows 95 style button, straight-on orthographic rendering, 1:1, 2048x2048 pixels, straight-on, no perspective.

Background: pure white #FFFFFF.

Subject: one rectangular button centred, 40% of the frame width, height equal to about one third of its width, filled plain #C0C0C0, zero corner radius. The button reads "OK" in black bitmap UI sans at a size that shows hard pixel edges, centred.

Bevel construction, four distinct 1 pixel inset lines, all clearly visible at this scale: top and left first an outer line in #FFFFFF, then a second inner line in #DFDFDF; bottom and right first an outer line in #6B6B66, then a second inner line in #808080. The four layers must read as four separate lines, not as gradients.

Outside the bevel, along the bottom and right edges only, a 2 pixel solid #000000 shadow with a perfectly hard edge, no blur, no spread.

Inside the button face, 3 pixels in from the bevel, a 1 pixel dotted focus rectangle made of alternating black and transparent pixel segments, complete on all four sides.

Annotations: six thin black 2 pixel leader lines with small filled black dots on the button, each ending in a bold black label in the same bitmap UI sans, set outside the button, sizes large enough to read. Labels, exactly: "Bevel" pointing to the top-left bevel layers, "Shadow" pointing to the bottom-right hard shadow, "Type" pointing to the letterforms of "OK", "Grid" pointing to the pixel alignment of the bevel corner, "Focus" pointing to the dotted inner rectangle.

Material: matte and untextured, greyscale only, zero gradients, zero anti-aliasing on any edge or glyph.

Palette strictly: #FFFFFF, #C0C0C0, #DFDFDF, #808080, #6B6B66, #000000. No other colour, no colour at all.

Avoid: garbled text, lorem ipsum, extra labels or elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, purple, indigo, violet, glass blur, soft shadows, gradient mesh, rounded corners, glossy highlights, drop shadow blur, arrows instead of leader lines, dark background, near-black bevel line.
```

---

## 11 — цена в удобстве

| Параметр | Значение |
|---|---|
| Раздел поста | What retro costs in usability |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/11-usability-cost-contrast.webp` |
| Досье | [`12-usability-cost-contrast.md`](12-usability-cost-contrast.md:1) |

Alt: one form screen shown twice, once with low contrast retro colours and once with corrected contrast, the second readable

```
Two stacked form panels comparing a failing and a fixed retro input, straight-on orthographic rendering, 3:4, 1536x2048 pixels, straight-on, no perspective, white background #FFFFFF.

Layout: two panels of equal width, 86% of the frame width, centred, the top one 44% of the frame height and the bottom one 44%, separated by a 4% gap. Both panels use the same Windows 95 visual language: #C0C0C0 surface, 2 pixel bevels, zero corner radius, bitmap UI sans with squared terminals.

Top panel, the failing version: a small cross mark in #C24B3A at the top left. A label "Email" in #808080 at 9 pixels. A field 1 pixel #808080 border, white inside, with the placeholder "you@example.com" in #808080 at 9 pixels. A button 64x20 pixels with a 2 pixel bevel and the label "Send" in #808080 at 9 pixels. Everything in this panel uses the same low-contrast grey on grey, about 2 to 1, deliberately hard to read.

Bottom panel, the fixed version: a check mark in #1A6B3A at the top left. The same label "Email" but now in #000000 at 14 pixels. The same field with a 1 pixel #000000 border, white inside, placeholder "you@example.com" in #000000 at 14 pixels. The same button, now 96x44 pixels, 2 pixel bevel, label "Send" in #000000 at 14 pixels. This panel is fully readable.

Both panels keep identical retro construction: same bevel thickness, same matte material, same pixel-aligned type. Only size and contrast change between them.

Material: matte and untextured, no gradients, no gloss, no shadows.

Palette strictly: #FFFFFF, #C0C0C0, #808080, #000000, #C24B3A, #1A6B3A. No other colours.

Avoid: garbled text, lorem ipsum, extra fields or labels not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent wording between the two panels, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, annotations, arrows, percentage badges, dark background.
```

---

## 12 — где ретро работает, а где ломается

| Параметр | Значение |
|---|---|
| Раздел поста | Where retro works and where it breaks |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Куда класть | `blog/assets/retro-ui-design-guide/12-where-it-breaks-split.webp` |
| Досье | [`13-where-it-breaks-split.md`](13-where-it-breaks-split.md:1) |

Alt: a retro landing screen on the left and a dense analytics dashboard in the same retro style on the right, the dashboard visibly crowded

```
Split-screen comparison, straight-on orthographic rendering, 16:9, 2048x1152 pixels, straight-on, no perspective, no device frames.

Background: pure white #FFFFFF.

Layout: two halves of equal width, each 46% of the frame, separated by a gap of 8% of the frame width, both the same height, vertically centred.

Left half, retro done right: a #C0C0C0 surface with a 1 pixel #808080 outline, zero radius. Generous empty space. At the top a #000080 title band with one grey bar in place of a title. In the body, two short grey bars as body copy with large margins, then one bevelled button 96x28 pixels with the label "Start" in black bitmap UI sans at 7 pixels. Only three elements carry a bevel and the screen breathes.

Right half, retro done wrong: the same #C0C0C0 surface, the same bevels, the same 7 pixel bitmap UI sans, but packed. At the top a #000080 title band. Under it four small tiles in a row, each 56x36 pixels with a 2 pixel bevel and a black bold label at 7 pixels: "Revenue", "Churn", "MRR", "Users". Under the tiles a grid of six small chart frames, each 60x44 pixels with a 2 pixel bevel, each containing a tiny grey line or bar chart with no labels. Under the charts a table of eight rows separated by 1 pixel #808080 lines, every cell a grey bar, no numbers. At the bottom a filter row with two small bevelled dropdowns and three small bevelled pagination buttons. Every single element is bevelled, so the screen reads as noise: roughly twenty bevels competing inside one rectangle.

The two halves must use identical materials and identical type sizes. The only difference is density.

Material: matte and untextured, zero gradients, zero gloss. One hard unblurred shadow per half, 8 pixels offset, 50% black.

Palette strictly: #FFFFFF, #C0C0C0, #808080, #000000, #000080. No other colours.

Avoid: garbled text, lorem ipsum, extra elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, arrows, labels saying good or bad, check marks, crosses, dark background.
```

---

## 13 — сколько ретро можно взять

| Параметр | Значение |
|---|---|
| Раздел поста | How much retro to use |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Куда класть | `blog/assets/retro-ui-design-guide/13-dosing-three-levels.webp` |
| Досье | [`14-dosing-three-levels.md`](14-dosing-three-levels.md:1) |

Alt: the same billing screen shown at three retro doses, a plain panel with one retro icon, a panel wrapped in a retro window frame, and a fully bevelled panel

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

---

## 14 — перед публикацией

| Параметр | Значение |
|---|---|
| Раздел поста | Before you ship |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Куда класть | `blog/assets/retro-ui-design-guide/14-ship-checklist-window-v2.webp` |
| Досье | [`15-ship-checklist-window.md`](15-ship-checklist-window.md:1) |

Alt: a grayscale dialog with a five-item pre-ship checklist and empty boxes

```
Single interface window on a desktop, straight-on orthographic rendering, 3:4 portrait, 1536x2048 pixels, no perspective, no device frame, no browser chrome.

Background: a #DDDDDD desktop field with a sparse dot grid of 1 pixel #AAAAAA dots every 8 pixels, calm and even, no gradient.

Window: 86% of the frame width and 68% of the frame height, centered both horizontally and vertically, leaving roughly 16% of empty desktop above and below. #DDDDDD body, 1 pixel #000000 outline, zero radius, one hard unblurred shadow 6 pixels to the right and down at 50% black. No other shadow, no glow.

Title bar: 56 pixels tall, #FFFFFF fill with horizontal 1 pixel #AAAAAA pinstripes at a 2 pixel period. At the left end a 12x12 close box with a 1 pixel #000000 outline and #FFFFFF fill. The title "Ship checklist" centered, black bitmap UI sans at 11 pixels, no anti-aliasing, no drop shadow. No zoom box on the right.

Body: #FFFFFF, 28 pixels inner padding. Six rows, each 74 pixels apart, top aligned. Each row begins with an 11x11 checkbox, 1 pixel #000000 outline, #FFFFFF fill. Every one of the six boxes carries a black tick drawn as two hard 1 pixel strokes, and every tick must be identical in shape to the others. 12 pixels to the right of the checkbox a label in black bitmap UI sans at 10 pixels, left aligned, in this order from top: "Contrast", "Target size", "Focus rings", "Pixel faces", "Motion off", "One per decision". Under each label a #AAAAAA bar 3 pixels tall covering 45-60% of the row width, standing in for secondary text, never letters.

Right edge of the body: a vertical scrollbar 16 pixels wide, full body height, #DDDDDD track with a 1 pixel #000000 outline, and a #FFFFFF thumb with a 1 pixel #000000 outline occupying the top 60% of the track.

Bottom right corner of the window: a resize grip made of three diagonal 1 pixel #000000 lines.

Material: matte and untextured, zero gradients, zero gloss, zero rounded corners, no anti-aliasing on any edge, no color anywhere except pure grayscale.

Palette strictly: #DDDDDD, #FFFFFF, #AAAAAA, #000000. Nothing else. No blue, no purple, no accent color.

Avoid: garbled text, lorem ipsum, extra elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, empty checkboxes, five rows, uneven number of rows, colored rows, menu bar at the top of the screen, dark desktop, near-black window body, ragged ticks.
```
