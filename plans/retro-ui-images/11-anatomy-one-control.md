# Кадр 10 — анатомия одного контрола

| Поле | Значение |
|---|---|
| № | 10 |
| Раздел | The anatomy of a retro interface |
| Формат | 1:1, плавающий 40% |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/10-anatomy-one-control.webp` |
| Alt | a close-up of one Windows 95 button with numbered callouts pointing to its bevel, hard shadow, pixel type and focus rectangle |
| Подпись | не требуется: нейтральный контрол |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 1:1 требует **100 слов** рядом. По бюджету на раздел приходится 400 слов,
лимит выдержан с запасом.

## 1. Сценарий

Анатомия. Один контрол, шесть подписей. Всё остальное в разделе описывается текстом.

Выбран именно контрол с фасой, потому что на нём видно сразу четыре решения:
фаску, тень, сетку и типографику. Показывать целый экран для анатомии бессмысленно:
читатель не увидит 2 пикселя на превью.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд. Четырёхслойная фаска собрана из четырёх `inset`-теней по 1 px: тёмная снизу и справа, светлая сверху и слева, затем средняя и почти белая. Именно эти четыре слоя и показаны в кадре.
→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды. Второй слой фаски.
→ [www.w3.org/WAI/WCAG22](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — 200 OK. Значение 24×24 CSS px для минимальной цели нажатия, упоминается в подписях.

Точная формула фаски — четыре слоя по 1 px: внешняя линия `#6B6B66` снизу и справа,
светлая `#ffffff` сверху и слева, затем `#808080` и `#dfdfdf`. Это не «тень в две
стороны», это четыре разные линии.

## 3. Сетка

```
        ┌──────────────┐
        │   [  OK  ]   │   кнопка 40% ширины кадра
        └──────────────┘
   ↑        ↑      ↑        ↑
  bevel  shadow  pixel   focus
```

Кнопка занимает 40% ширины кадра, по центру. Шесть выносок по кругу.

## 4. Компоненты

❶ Кнопка 96×28 px в пересчёте на кадр, увеличенная так, чтобы 1 px решения читался.
❷ Четыре слоя фаски.
❸ Жёсткая тень 2 px вправо и вниз.
❹ Пиксельный шрифт с квадратными окончаниями.
❺ Пунктирная рамка фокуса внутри, 1 px.
❻ Шесть воносок: bevel, shadow, type, grid, focus, radius.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Поверхность кнопки | `#C0C0C0` |
| Слой 1 | `#FFFFFF` |
| Слой 2 | `#DFDFDF` |
| Слой 3 | `#808080` |
| Слой 4 | `#6B6B66` |
| Текст | `#000000` |
| Выноски | `#000000` |

Ни одного насыщенного цвета вообще. Кадр целиком в серой шкале: он про форму,
а не про стиль.

## 6. Шрифты

Текст кнопки — растровый UI sans, высота 8 px. Подписи воносок — тот же шрифт,
на 2 px крупнее, чтобы читались.

## 7. Ретро-маркеры

→ четыре слоя фаски, каждый 1 px, видимые раздельно;
→ тень 2 px, без размытия;
→ радиус 0;
→ пиксельная сетка: все линии совпадают с целыми пикселями;
→ пунктир фокуса 1 px через 1 px.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Кнопка | `OK` |
| Подпись 1 | `Bevel` |
| Подпись 2 | `Shadow` |
| Подпись 3 | `Type` |
| Подпись 4 | `Grid` |
| Подпись 5 | `Focus` |
| Подпись 6 | `Radius` |

Семь строк, по одному слову. Лимит 4–6 строк на плавающий кадр: семь на один
больше. Убираю `Radius`: отсутствие скругления объясняется в тексте одной фразой,
а подпись тратит место.

Итог: шесть строк, ровно в лимите.

## 9. Промпт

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

## 10. Чек-лист приёмки

→ ровно шесть подписей;
→ четыре слоя фаски видны раздельно, не сливаются в градиент;
→ тень только снизу и справа, резкая;
→ пунктир фокуса внутри, на всех четырёх сторонах;
→ ни одного цвета, кроме серой шкалы;
→ буквы `OK` с жёсткими пиксельными краями;
→ выноски не пересекают друг друга.
