# Кадр 05 — тип «system», банк в стиле Windows 9x

| Поле | Значение |
|---|---|
| № | 05 |
| Раздел | The six types that differ in practice → System |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/05-type-system-bank.webp` |
| Alt | a personal finance window in the Windows 95 style with three accounts, a total and a transfer button |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4 требует **140 слов** текста рядом. По бюджету мастер-плана на H3
«System» приходится 140 слов, лимит выдержан вплотную.

## 1. Сценарий

Личные финансы. Вымышленный бренд **Ledger**.

Выбран потому, что банк — самый плотный по данным экран из всех шести, и на нём
видно главную проблему типа: сетка Windows 9x держит много чисел без потери
читаемости, но каждый лишний пиксель фаски съедает место.

Экран показывает три счёта, итог и кнопку перевода. Итог складывается из трёх
чисел, это проверяемое условие приёмки.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, push 2025-09-07. Метрики: `#C0C0C0` поверхность, фаска 2 px, `#000080` шапка, радиус 0.
→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды, push 2025-03-08. Взят приём двухступенчатой фаски.
→ [gumroad.com](https://gumroad.com) — 200 OK. Реальный продукт с бруталистской типографикой; взят принцип «одна колонка, крупные числа, без таблицы».

Пропорции: ширина окна к кадру 90%, высота строки к высоте окна около 7%.

## 3. Сетка

```
┌────────────────────────────────┐
│ Ledger              _ □ ×      │  шапка 8%
├────────────────────────────────┤
│ Checking          2,416.80     │
│ Savings           8,050.00     │
│ Card               −412.35     │
├────────────────────────────────┤  12%
│ Total            10,054.45     │
├────────────────────────────────┤
│ [ Transfer ]                   │
└────────────────────────────────┘
```

Окно по центру, вертикальные отступы внутри 24 px.

## 4. Компоненты

❶ Шапка `#000080`, заголовок белым растровым шрифтом, три кнопки 20×16 px с фаской.
❷ Три строки счетов высотой 30 px, разделитель 1 px `#808080`, название слева, сумма справа моноширинным растровым шрифтом.
❸ Двойная линия перед итогом: 1 px `#808080`, 2 px отступ, 1 px `#FFFFFF`.
❹ Строка Total: тот же шрифт, на 2 px крупнее, полужирный.
❺ Кнопка Transfer: 92×24 px, фаска 2 px, пунктир фокуса внутри.

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон кадра | `#FFFFFF` | — |
| Поверхность окна | `#C0C0C0` | 11,54:1 к тексту |
| Светлая фаска | `#FFFFFF` | — |
| Тёмная фаска | `#808080` | 2,17:1, только декор |
| Шапка | `#000080` | 8,80:1 с белым |
| Текст | `#000000` | 11,54:1 |
| Минус у Card | `#000000` | тот же |

Насыщенный цвет один: `#000080`. Красного для отрицательного баланса нет:
в Windows 9x его не было, а вводить его значит ломать палитру типа.

## 6. Шрифты

Растровый UI sans с квадратными окончаниями, высота 7 px для строк и 9 px для итога.
Числа набраны тем же шрифтом с табличными цифрами, выровнены по правому краю.

## 7. Ретро-маркеры

→ фаска 2 px: `#FFFFFF` сверху и слева, `#808080` снизу и справа;
→ радиус 0;
→ жёсткая тень 10 px вправо и вниз, `#000000` 55%, без размытия;
→ разделители 1 px, все границы кратны 2 px;
→ пунктир фокуса 1 px внутри кнопки.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Шапка | `Ledger` |
| Строка 1 | `Checking` `2,416.80` |
| Строка 2 | `Savings` `8,050.00` |
| Строка 3 | `Card` `−412.35` |
| Итог | `Total` `10,054.45` |
| Кнопка | `Transfer` |

Арифметика: 2 416,80 + 8 050,00 − 412,35 = 10 054,45. Проверено.

Читаемых вхождений: 4 названия + 4 суммы + 1 кнопка = 9 единиц, но по строкам
это 6 строк. Лимит 4–6 строк выдержан.

Минус набран типографским знаком `−` (U+2212), не дефисом.

## 9. Промпт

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

## 10. Чек-лист приёмки

→ три счёта плюс итог, ни одной лишней строки;
→ сумма сходится ровно: 10 054,45;
→ минус типографский, не дефис;
→ отрицательная сумма не красная;
→ шапка `#000080`, три кнопки справа;
→ тень резкая;
→ числа выровнены по правому краю;
→ читается на 288 px ширины: видно три счёта и итог.
