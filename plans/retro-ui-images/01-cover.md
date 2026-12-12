# Обложка

| Поле | Значение |
|---|---|
| № | обложка |
| Раздел | обложка статьи |
| Формат | 16:9 |
| Мастер | 2048×1152 |
| Файл | `public/blog/covers/retro-ui-design-guide.webp` |
| Превью | `public/blog/covers/thumbs/retro-ui-design-guide-4x3.webp`, 800×600 |
| Alt | three generations of a music app window stacked in depth on a pale field |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

---

## 1. Сценарий

Три окна одного приложения висят в пространстве друг над другом и уходят в глубину по
диагонали. Каждое окно повёрнуто под своим углом, поэтому кромки не параллельны и кадр
читается как пространство, а не как сетка.

Приложение: **Parlor**, музыкальная библиотека. Вымышленный бренд, выбран потому, что
музыкальный плеер читается мгновенно и допускает плотный список без пояснений.

Почему этот кадр: обложка должна показывать интерфейс, а не предмет. Три поколения одного
экрана в глубине дают и тему, и ответ на вопрос «почему сейчас»: глубина вернулась, но
взята точечно. Внутри переднего окна только один контрол с жёсткой фаской, всё остальное
остаётся современным. Это причина, по которой приём работает, и она видна до клика.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, последний push 2025-09-07. Отсюда палитра и метрики среднего окна: `#C0C0C0` фон, `#FFFFFF` светлая фаска, `#808080` тёмная фаска, `#000080` заголовок окна.
→ [sakofchit/system.css](https://github.com/sakofchit/system.css) — 3 955 звёзд, push 2023-11-26. Отсюда пропорция полосы заголовка и размер кнопок относительно окна.
→ [Panic Playdate](https://play.date) — одноразрядный экран 400×240. Отсюда третье окно: кремовая подложка, моноширинный текст, блок-курсор.

## 3. Сетка

Окна стоят по диагонали от левого нижнего угла к правому верхнему. Ни одно ребро не
параллельно краю кадра.

```
2027 ┌──────────────────────────┐
     │ ▮  Library            ▓  │
     │ ♪  Slow Dance      3:58  │
     │ ♪  Night Bus       4:12  │
     │ ♪  Paper Moon      2:47  │
     │ [ Play ]    ▬▬▬▬▬──────  │
     └──────────────────────────┘
             1997 ┌───────────────────────┐
                  │ Parlor          _ □ × │
                  │ Slow Dance        3:58│
                  │ Night Bus         4:12│
                  │ Paper Moon        2:47│
                  └───────────────────────┘
                        1984 ┌───────────────┐
                             │ MUSIC.LIB     │
                             │ TRACKLIST     │
                             │ SLOW DANCE 3:58│▮
                             └───────────────┘
```

| Окно | Размер | Позиция | Поворот | Резкость |
|---|---|---|---|---|
| 2027 | 1180×740 | x=110, y=250 | 6° по часовой | резкое, главный объект |
| 1997 | 780×520 | x=880, y=110 | 5° против часовой | 70% |
| 1984 | 620×420 | x=1170, y=430 | 4° по часовой | размытие 6 px |

## 4. Компоненты

Переднее окно, 2027 год:

❶ Левая рельса 64 px: три иконки по 20 px, активный пункт отмечен полосой `#000080`.
❷ Заголовок `Library`, гротеск 34 px, цвет `#111114`.
❸ Три строки по 56 px, разделитель 1 px `#ECECEF`, название слева, длительность справа.
❹ Кнопка `Play` 132×44 px, фаска 1 px, жёсткая тень 2 px.
❺ Полоса прогресса 4 px, заливка `#000080` на 38%.

Среднее окно, 1997 год: шапка `#000080` высотой 26 px, три квадратные кнопки справа,
список из трёх строк растровым шрифтом, полоса прокрутки 16 px с бегунком в обводке `#000080`.

Заднее окно, 1984 год: кремовая подложка, четыре строки моноширинного текста, блок-курсор
`#000080`, сканлайны 1 px через 4 px.

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон кадра | `#F4F1EA` | основа |
| Поверхность 2027 | `#FFFFFF` | основа |
| Чернила | `#232326` | 13,89:1 к фону, 15,67:1 к белому |
| Заголовок | `#111114` | 18,85:1 к белому |
| Подложка кнопки | `#D8D3C8` | 10,50:1 к `#232326` |
| Тёмная фаска | `#6B6B66` | 4,75:1 к фону |
| Акцент | `#000080` | 14,19:1 к белому, 8,80:1 к `#C0C0C0` |
| Хром 1997 | `#C0C0C0` | 1,82:1 к белому, декор корпуса |
| Подложка 1984 | `#F5F2EA` | основа |

Насыщенный цвет один: `#000080`.

## 6. Шрифты

Переднее окно — гладкий гротеск, сглаженный, три размера: заголовок 34 px, строки 20 px,
подпись кнопки 18 px.

Среднее окно — растровый UI sans по пиксельной сетке, без сглаживания.

Заднее окно — моноширинный без засечек, 9 px, выровнен по целым пикселям.

Имена проприетарных шрифтов не называются: форма описана в промпте.

## 7. Ретро-маркеры

→ фаска 1 px внутри переднего окна: сверху и слева `#FFFFFF`, снизу и справа `#6B6B66`;
→ жёсткая тень 2 px под кнопкой `Play`, без размытия;
→ шапка `#000080` и полоса прокрутки в среднем окне;
→ блок-курсор и сканлайны в заднем окне;
→ радиус 14 px у переднего окна и 0 у среднего и заднего: разница радиусов и есть разница эпох;
→ тени окон мягкие, современные: ретро взято точечно, а не на весь фасад.

## 8. Полный набор данных

Все видимые строки, дословно:

| Зона | Строки |
|---|---|
| Переднее, заголовок | `Library` |
| Переднее, список | `Slow Dance` `3:58`, `Night Bus` `4:12`, `Paper Moon` `2:47` |
| Переднее, кнопка | `Play` |
| Среднее, список | `Slow Dance` `3:58`, `Night Bus` `4:12`, `Paper Moon` `2:47` |
| Заднее | `MUSIC.LIB`, `TRACKLIST`, `SLOW DANCE`, `3:58` |

Проверки целостности:

→ названия треков и длительности совпадают во всех трёх окнах;
→ прогресс в переднем окне на 38%, то есть меньше половины;
→ в каждом окне ровно три строки списка;
→ `3:58` стоит первым треком везде, где список виден целиком.

Итого 18 видимых строк с повторами и 10 уникальных. Лимит для полной ширины 15–20, попадаем
в диапазон: обложка читается в 400 px.

## 9. Промпт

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

## 10. Чек-лист приёмки

Принято по факту сгенерированного кадра:

→ в кадре три окна, ни одного лишнего объекта, ни одного предмета на столе: принято;
→ окна повёрнуты под разными углами, рёбра не параллельны краю: принято;
→ разница резкости между передним и задним окном читается: принято;
→ внутри переднего окна фаска только у кнопки `Play`, остальное современное: принято;
→ названия треков и длительности совпадают во всех окнах: принято;
→ нет фиолетового, индиго и неона: принято;
→ тёмной подложки нет, фон светлый: принято;
→ в 400 px читаются заголовок, три строки и кнопка: принято.
