# Кадр 03 — мобильный экран в духе прибора

| Поле | Значение |
|---|---|
| № | 03 |
| Раздел | Why retro UI came back → Hardware went tactile again |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/03-tactile-hardware-player.webp` |
| Alt | light handheld synth device, recessed screen, knob seated in a round recess, red diode |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4, нужно **минимум 140 слов** рядом. Бюджет подраздела
«Hardware went tactile again» внутри H2 на 540 слов, значит на этот H3 приходится
около 90 слов, а нужно 140. Раздел придётся расширить до 590–600 или поставить
кадр в другой H3. Решение: расширяю H2 «Why retro UI came back» до 600 слов,
на H3 «Hardware went tactile again» оставляю 150. Это учтено в бюджете текста.

## 1. Сценарий

Приложение-синтезатор на телефоне, но интерфейс ведёт себя как прибор: экран вставлен
в литой корпус, вокруг безель, справа ручка громкости с рисками, сверху диод статуса.

Это визуальная иллюстрация языка **retromorphism** в смысле «интерфейс как устройство»,
а не «ретро-компоненты с тенями». Поэтому здесь нет ни одного элемента Windows:
корпус светлый тёплый, кнопки тёмные, диод красный, типографика — малые капители
моноширинного.

Бренд: **Parlor**, тот же, что на обложке, но другая функция. Один бренд на два кадра
даёт ощущение продуктовой линейки.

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
│  ●  PARLOR   SYNTH  │  шапка экрана
├─────────────────────┤
│                     │
│   waveform graph    │  основная зона, 40%
│                     │
├─────────────────────┤
│  CUTOFF      2.4kHz │  параметр
│  [====|=======]     │  слайдер
│  RESONANCE    0.42  │  параметр
│  [==|==========]    │  слайдер
├─────────────────────┤
│  C3  D3  E3  G3     │  четыре клавиши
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
❹ Шапка экрана: имя `PARLOR` малыми капителями, справа `SYNTH`.
❺ График волны: ломаная 3 px по тёмному полю, без заливки.
❻ Два параметра: подпись малыми капителями слева, значение моноширинным справа, под ними слайдеры высотой 10 px с квадратным бегунком 18×22 px.
❼ Четыре клавиши: прямоугольники 84×60 px, между ними 8 px, у нажатой светлая заливка.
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
| Шапка, справа | `SYNTH` |
| Параметр 1 | `CUTOFF` |
| Значение 1 | `2.4kHz` |
| Параметр 2 | `RESONANCE` |
| Значение 2 | `0.42` |
| Клавиша 1 | `C3` |
| Клавиша 2 | `D3` |
| Клавиша 3 | `E3` |
| Клавиша 4 | `G3` |

Десять строк, максимум 2 слова в каждой. В лимит 4–6 строк это не влезает,
поэтому часть текста переводится в серые подписи:

**Решение по лимиту:** оставляю читаемыми шесть единиц — `PARLOR`, `CUTOFF 2.4kHz`,
`RESONANCE 0.42`, `C3`, `D3`, `E3`. `SYNTH`, `G3` и подписи клавиш уходят в
нечитаемые серые полоски. На 288 px этого достаточно, чтобы кадр читался как
прибор, а не как скриншот с текстом.

Проверка значений: `2.4kHz` и `0.42` — параметры одного синтезатора, между собой
не складываются, но оба попадают в физические диапазоны (срез до 20 кГц, резонанс 0–1).

## 9. Промпт

```
Product shot of a phone-shaped synthesiser app, 3:4, 1536x2048 pixels, straight-on frontal view, no perspective, no tilt, no hands, no reflections on the surface.

Background: warm off-white #F4F1EA, seamless, no gradient.

Subject: one light device body centred, occupying 62% of the frame height, with rounded 28 pixel corners. The body is warm light metal #D8D3C8 with a 2 pixel darker edge line #B5AFA3 along the outer contour. Inside it, inset by a 26 pixel thick wall, sits a screen of off-white #F7F4EC. A thin 2 pixel line #B5AFA3 runs along the inner edge of the wall where it meets the screen, reading as a bead of the moulded shell.

On the screen, top to bottom:

Header row: at the left a 10 pixel red diode #E0453A, then the word "PARLOR" in small-caps monospace, 13 pixels, colour #232326, letter-spaced. At the right a grey block in place of text.

Main zone, about 40% of the screen height: a waveform graph drawn as a 3 pixel #232326 polyline on the light field, no fill, no grid, no axis labels.

Parameter block: two rows, each with a small-caps monospace label at the left in #6A6862 at 13 pixels and a right-aligned monospace value at 18 pixels in #232326. Row 1 label "CUTOFF", value "2.4kHz". Row 2 label "RESONANCE", value "0.42". Under each row a 10 pixel tall track in #C9C4B6 with a square 18x22 pixel thumb in #232326; the first thumb sits at 55% of the track, the second at 30%.

Keyboard: four keys in a row, each 84x60 pixels, 6 pixel radius, separated by 8 pixels. The first key is lit: filled #232326 with a light label. The other three are #C9C4B6 with a 1 pixel #B5AFA3 outline and a grey block in place of a label.

A physical knob seated in a round recess on the right side of the body, fully surrounded by body material, never touching the outer contour of the body. The recess is a 112 pixel circle sunk 6 pixels into the shell, its rim outlined by a 2 pixel #B5AFA3 edge, with a soft shadow inside the recess falling from its top left. Seated inside the recess, clear of its rim by 8 pixels, the knob itself is a 96 pixel circle in #C9C4B6 with twelve thin radial tick marks around it and one short red #E0453A pointer at the two o'clock position. At least 40 pixels of solid body material separate the outer edge of the recess from the outer contour of the body, so the knob reads as a part mounted into the shell, not as a shape placed beside it.

Material and light: the body reads as matte moulded plastic, one soft contact shadow where the screen sits inside the shell, no glossy highlights, no screen glare, no reflection of the environment.

Palette strictly: #F4F1EA, #D8D3C8, #B5AFA3, #F7F4EC, #232326, #6A6862, #E0453A. No other colours.

Avoid: garbled text, lorem ipsum, extra controls not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, gradient mesh, photographs of hands, cables, screens reflecting a room, dark device body, near-black screen, a knob that touches or crosses the outer edge of the body, a knob cut by the frame, a knob floating outside the body without a recess, a knob overlapping the screen bezel.
```

## 10. Чек-лист приёмки

→ стенка корпуса заметно толще линии безеля;
→ диод один, красный, в шапке;
→ читаемых единиц не больше шести;
→ `CUTOFF` и `RESONANCE` набраны малыми капителями;
→ ручка вне экрана, справа;
→ ручка сидит в гнезде и целиком окружена материалом корпуса;
→ между гнездом ручки и внешним контуром корпуса виден запас материала;
→ нет бликов и отражений;
→ красный только на диоде и указателе.
