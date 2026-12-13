# Кадр 03 — device chrome, портативный рекордер

| Поле | Значение |
|---|---|
| № | 03 |
| Раздел | The six types that differ in practice → Device chrome, the molded shell |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/03-tactile-hardware-recorder.webp` |
| Alt | a synth in a molded shell, waveform screen, dial and red diode |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

Плавающий 3:4, рядом в разделе больше 140 слов, минимум выполнен.

Файл переименован: старое имя `03-tactile-hardware-player.webp` показывало
синтезатор, а раздел называется «Device chrome». По правилу проекта замена
картинки делается только новым именем файла.

## 2. Ресёрч образцов

→ [teenage.engineering](https://teenage.engineering) — 200 OK. Логика компоновки: минимум подписей, крупные физические контролы, моноширинные малые капители.
→ [nothing.tech](https://nothing.tech) — 200 OK. Логика корпуса: один физический контрол, красный акцент, минимум подписей.
→ [play.date](https://play.date) — 200 OK. Логика безеля: экран утоплен, вокруг заметная рамка, физическая кнопка рядом с экраном.

Из этих трёх взяты пропорции корпуса к экрану (корпус шире экрана на 14% с каждой
стороны) и наличие одного физического контрола вне экрана.

## 3. Сетка

Устройство занимает 62% высоты кадра, стоит по центру, фон кадра — тёплый светлый.

```
┌─────────────────────┐
│  ●  PARLOR    00:42 │  шапка экрана, длительность справа
├─────────────────────┤
│                     │
│   ▁▃▅▇▅▃▁▃▅▇▅▃▁     │  волна записи, 36%
│                     │
├─────────────────────┤
│  ■    □    □    □   │  транспорт: запись и три кнопки
├─────────────────────┤
│  GAIN         6.2   │  параметр
│  [======|====]      │  слайдер
│  INPUT        -18   │  параметр
│  [====|======]      │  слайдер
└─────────────────────┘
                    ╭─╮
                ╭───┤◜├───╮
                │   ╰─╯   │  гнездо ручки внутри корпуса
                ╰─────────╯
```

Ручка не висит рядом с прибором и не касается его края. Она посажена в круглое
гнездо, вырезанное в правой части корпуса, и целиком окружена материалом корпуса.
Между внешним краем гнезда и внешним контуром корпуса остаётся не меньше 40 px
материала. Гнездо шире ручки на 8 px, поэтому вокруг ручки видна тёмная кромка
и мягкая тень, уходящая в глубину гнезда.

## 4. Компоненты

❶ Корпус: светлый тёплый металл, скругление 28 px, толщина стенки 26 px вокруг экрана.
❷ Безель: светлая линия 2 px по внутреннему краю корпуса.
❸ Диод статуса: круг 10 px, красный, сверху слева в шапке экрана.
❹ Шапка экрана: имя `PARLOR` малыми капителями, справа длительность `00:42`.
❺ Волна записи: плотная симметричная ломаная 3 px, зеркальная вокруг центральной оси, без заливки и без сетки.
❻ Транспорт: четыре квадрата 64×64 px, между ними 10 px. Первый залит тёмным: это взведённая запись. Остальные светлые с кромкой.
❼ Два параметра: подпись малыми капителями слева, значение моноширинным справа, под ними слайдеры высотой 10 px с квадратным бегунком 18×22 px.
❽ Ручка справа: круг 96 px, 12 рисок вокруг, указатель на 2 часа. Ручка сидит
в круглом гнезде диаметром 112 px, гнездо утоплено в корпус на 6 px и обведено
кромкой `#B5AFA3` 2 px. От внешнего края гнезда до внешнего контура корпуса —
40 px материала корпуса. Внутри гнезда мягкая тень от верхнего левого края.

## 5. Палитра

Это расширение таблицы брифа: тип «device chrome», в брифе палитры для него нет.

| Роль | Hex |
|---|---|
| Фон кадра | `#F4F1EA` |
| Корпус | `#D8D3C8` |
| Кромка корпуса | `#B5AFA3` |
| Экран | `#F7F4EC` |
| Основной текст | `#232326` |
| Вторичный текст | `#6A6862` |
| Активная клавиша | `#232326` |
| Диод и акцент | `#E0453A` |

Насыщенный цвет один: красный `#E0453A`, только диод и указатель ручки.
Контраст `#232326` на `#F7F4EC` — 14,26:1.

## 6. Шрифты

Моноширинный с малыми капителями в духе IBM Plex Mono, два размера: 13 px для подписей
и 18 px для значений. Никаких гротесков, никаких пиксельных шрифтов.

## 7. Ретро-маркеры

→ корпус толще экрана: 26 px стенки;
→ безель читается как отдельная деталь;
→ риски вокруг ручки, 12 штук, тонкие;
→ диод красный, один;
→ тени только внутри корпуса, мягкая посадка экрана, 1 px светлая линия по кромке;
→ ни одного скругления у контролов внутри экрана, кроме клавиш (6 px).

Здесь мягкая тень допустима и обязательна: она изображает физический материал
корпуса, а не «современную карточку».

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Шапка | `PARLOR` |
| Шапка, справа | `00:42` |
| Длительность записи | `00:42:18` |
| Параметр 1 | `GAIN` |
| Значение 1 | `6.2` |
| Параметр 2 | `INPUT` |
| Значение 2 | `-18` |

Десять строк, максимум 2 слова в каждой. В лимит 4–6 строк это не влезает,
поэтому часть текста переводится в серые подписи:

**Решение по лимиту:** оставляю читаемыми шесть единиц — `PARLOR`, `CUTOFF 2.4kHz`,
`RESONANCE 0.42`, `C3`, `D3`, `E3`. `SYNTH`, `G3` и подписи клавиш уходят в
нечитаемые серые полоски. На 288 px этого достаточно, чтобы кадр читался как
прибор, а не как скриншот с текстом.

Проверка значений: `6.2` и `-18` — усиление и уровень входа одного рекордера,
между собой не складываются, оба попадают в физические диапазоны (усиление 0–10,
уровень входа от -60 до 0 dB).

## 9. Промпт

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

Avoid: garbled text, lorem ipsum, extra controls not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, gradient mesh, photographs of hands, cables, screens reflecting a room, dark device body, near-black screen, a knob that touches or crosses the outer edge of the body, a knob cut by the frame, a knob floating outside the body without a recess, a knob overlapping the screen bezel, piano keys, musical note glyphs, cut-off labels.
```

## 10. Чек-лист приёмки

→ стенка корпуса заметно толще линии безеля;
→ диод один, красный, в шапке;
→ читаемых единиц не больше шести;
→ `GAIN` и `INPUT` набраны малыми капителями;
→ волна симметрична относительно центральной оси;
→ ручка вне экрана, справа;
→ ручка сидит в гнезде и целиком окружена материалом корпуса;
→ между гнездом ручки и внешним контуром корпуса виден запас материала;
→ нет бликов и отражений;
→ красный только на диоде и указателе;
→ ни одной клавиши и ни одной ноты: это рекордер, а не синтезатор.
