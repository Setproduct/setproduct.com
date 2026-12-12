# Кадр 02 — три эпохи стопкой

| Поле | Значение |
|---|---|
| № | 02 |
| Раздел | The interfaces we are actually nostalgic for |
| Формат | 2:3, плавающий 40% |
| Мастер | 1365×2048 |
| Файл | `/blog/assets/retro-ui-design-guide/02-chronology-three-eras.webp` |
| Alt | three stacked screens from 1984, 1995 and 2001, each a music player in the style of its era |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий кадр в формате 2:3. В разделе под него нужно **минимум 160 слов**
текста рядом. Бюджет раздела 270 слов, запас есть, но при правке текста это
ограничение проверять первым.

## 1. Сценарий

Три эпохи, один и тот же продукт. Сверху 1984, монохром, окно с рамкой и полосатым
заголовком. В середине 1995, серые фаски и синий заголовок. Снизу 2001, аква с
полупрозрачными полосами и цветными кнопками светофора.

Задача кадра: читатель должен увидеть три разных набора правил, а не «три старых
скриншота». Поэтому каждая панель показывает одно и то же действие: список треков
и кнопку воспроизведения.

Данные во всех трёх панелях одинаковые, чтобы взгляд сравнивал форму, а не содержание.

## 2. Ресёрч образцов

→ [sakofchit/system.css](https://github.com/sakofchit/system.css) — 3 955 звёзд, push 2023-11-26. Метрики верхней панели: полосатая шапка, рамка 1 px, монохром.
→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, push 2025-09-07. Средняя панель: `#C0C0C0`, фаска 2 px, `#000080`.
→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды, push 2025-03-08. Нижняя панель: цветные кнопки окна, мягкие внутренние линии.

Пропорция панели к кадру: каждая занимает 30% высоты, между ними 5% высоты.

## 3. Сетка

```
┌──────────────┐
│    1984      │  30% высоты
├──────────────┤  5%
│    1995      │  30%
├──────────────┤  5%
│    2001      │  30%
└──────────────┘
```

Каждая панель — окно приложения, ширина 84% ширины кадра, по центру.

## 4. Компоненты

❶ Верхняя панель: рамка 1 px чёрная, шапка с шестью горизонтальными полосами 1 px, заголовок слева, кнопка закрытия справа. Внутри три строки списка и одна прямоугольная кнопка.
❷ Средняя панель: шапка `#000080` с белым заголовком, три кнопки справа, три строки списка, две кнопки с фаской.
❸ Нижняя панель: шапка `#D9E4F5`, три круглые кнопки светофора слева, полупрозрачная полоса под шапкой, три строки списка с чередованием фона, пилюля-кнопка.

## 5. Палитра

| Панель | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| 1984 рамка и текст | `#000000` |
| 1984 фон | `#FFFFFF` |
| 1995 поверхность | `#C0C0C0` |
| 1995 шапка | `#000080` |
| 1995 фаска | `#FFFFFF` / `#808080` |
| 2001 шапка | `#D9E4F5` |
| 2001 поверхность | `#F0F0F0` |
| 2001 акцент | `#4A90D9` |
| 2001 акцент второй | `#FF66CC` только на кнопке закрытия |

Три панели — три палитры. Смешение внутри панели запрещено: это и есть смысл кадра.

## 6. Шрифты

1984 — растровый моноширинный с засечками, высота 6 px, только чёрный.
1995 — растровый UI sans, высота 7 px.
2001 — сглаженный гротеск 11 px, вес 500.

Три разные типографики читаются как три эпохи даже без цвета.

## 7. Ретро-маркеры

→ 1984: полосатая шапка, рамка 1 px, дизеринг 50% на серых участках, ни одного скругления;
→ 1995: фаска 2 px, радиус 0, жёсткая тень 6 px;
→ 2001: радиус 6 px у кнопок, внутренняя светлая линия 1 px, полупрозрачная полоса под шапкой.

## 8. Полный набор данных

Плавающий кадр, лимит 4–6 строк по 3 слова. Больше в кадр не ставим:

| Зона | Строка |
|---|---|
| Верхняя панель, год | `1984` |
| Средняя панель, год | `1995` |
| Нижняя панель, год | `2001` |
| Верхняя панель, заголовок | `System` |
| Средняя панель, заголовок | `Windows` |
| Нижняя панель, заголовок | `Aqua` |

Шесть строк, максимум два слова. Всё остальное — серые полоски вместо названий
треков. Это сознательное решение: на 288 px ширины три панели с полным текстом
превратятся в кашу.

## 9. Промпт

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

## 10. Чек-лист приёмки

→ три окна одной ширины;
→ годы внутри шапок, а не сбоку;
→ ровно шесть читаемых строк;
→ у 1984 нет скруглений вообще;
→ у 1995 тень резкая;
→ у 2001 три круглые кнопки правильного порядка;
→ панели читаются на 288 px ширины как три разных стиля.
