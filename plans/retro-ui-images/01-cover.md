# Обложка

| Поле | Значение |
|---|---|
| № | обложка |
| Раздел | обложка статьи |
| Формат | 16:9 |
| Мастер | 2048×1152 |
| Файл | `public/blog/covers/retro-ui-design-guide.webp` |
| Alt | a Windows 9x style music library window with bevelled buttons, a hard shadow and a pixel-aligned UI font |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

---

## 1. Сценарий

Один экран, одна эпоха. Никакого смешения стилей на обложке: смешение допустимо
только в кадре 01 и 14, где оно и есть предмет разговора.

Приложение: **Parlor**, музыкальная библиотека. Вымышленный бренд, выбран потому,
что музыкальный плеер читается мгновенно и допускает плотную сетку без пояснений.

Почему именно этот кадр: обложка гайда про ретро должна показывать ретро-интерфейс
в его сильной форме, а не диаграмму. Читатель в листинге блога видит окно, узнаёт
эпоху за полсекунды и понимает тему до клика.

## 2. Ресёрч образцов

Смотрел три источника одной категории и одного типа (Windows 9x):

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, последний push 2025-09-07. Палитра и метрики контролов взяты оттуда: `#c0c0c0` фон, `#ffffff` светлая фаска, `#808080` тёмная фаска, `#000080` заголовок активного окна.
→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды, push 2025-03-08. Оттуда взята идея двухступенчатой фаски у кнопки: внешняя 1 px белая, внутренняя 1 px серая.
→ [sakofchit/system.css](https://github.com/sakofchit/system.css) — 3 955 звёзд, push 2023-11-26. Оттуда пропорция полосы заголовка и размер контролов относительно окна.

Пропорции окна, ширина полосы заголовка, отступы внутри клиентской области
и порядок зон взяты из этих трёх источников, а не придуманы.

## 3. Сетка

Окно занимает 78% ширины кадра, стоит по центру, чуть выше середины.
Вокруг — светлое тёплое поле `#F0EDE6`, без градиента.

Внутри окна:

```
┌───────────────────────────────────────────────┐
│ Parlor                            _  □  ×     │  полоса заголовка, 8% высоты окна
├───────────────────────────────────────────────┤
│ File   Edit   View                            │  строка меню, 7%
├───────────────────────────────────────────────┤
│ [Play] [Stop]                                 │  панель, 11%
├──────────────────────┬────────────────────────┤
│ Library              │ Now playing            │  две колонки, 62%
│ Slow Dance   3:58    │ Slow Dance             │
│ Night Bus    4:12    │ 01:02 of 03:58         │
│ Paper Moon   2:47    │ [====progress====]     │
├──────────────────────┴────────────────────────┤
│ Volume  3 tracks                              │  статус, 12%
└───────────────────────────────────────────────┘
```

Левая колонка 46%, правая 54%, между ними вертикальный разделитель 2 px.

## 4. Компоненты

❶ Полоса заголовка: сплошная `#000080`, текст белый, три кнопки справа, каждая 22×18 px, с фаской.
❷ Строка меню на `#c0c0c0`, пункты без рамок, между ними 24 px.
❸ Кнопки Play и Stop: 76×26 px, фаска 2 px, у Play рамка фокуса пунктиром внутри.
❹ Левая колонка: список из трёх строк, каждая 30 px высотой, разделитель 1 px `#808080`, выбранная строка инвертирована (`#000080` фон, белый текст).
❺ Правая колонка: название трека крупно, под ним счётчик времени, под ним полоса прогресса 8 px высотой с бегунком 12×16 px.
❻ Статусная строка: две ячейки с разделителем.

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон кадра | `#F0EDE6` | — |
| Поверхность окна | `#C0C0C0` | 11,54:1 к `#000000` |
| Светлая фаска | `#FFFFFF` | 16,01:1 к `#000080` |
| Тёмная фаска | `#808080` | 2,17:1 к `#C0C0C0` (это декор, не текст) |
| Заголовок и выбор | `#000080` | 8,80:1 к `#C0C0C0` |
| Текст | `#000000` | 11,54:1 |
| Акцент прогресса | `#008080` | только заливка полосы |

Насыщенных цветов два: `#000080` и `#008080`. Больше нет.

## 6. Шрифты

Интерфейс — bitmap UI sans, собранный по пиксельной сетке, с квадратными
окончаниями штрихов и высотой строчной около 7 px при мастере 2048. Форму
описываю в промпте, имя проприетарного шрифта не называю.

Заголовок трека в правой колонке — тот же растровый шрифт, но на 2 px крупнее.

## 7. Ретро-маркеры

→ фаска 2 px: сверху и слева `#FFFFFF`, снизу и справа `#808080`;
→ тень окна: жёсткая, без размытия, смещение 12 px вправо и 12 px вниз, цвет `#000000` при 55% непрозрачности;
→ радиус 0: ни одного скругления во всём кадре;
→ пиксельная сетка: все границы кратны 2 px, текст выровнен по целым пикселям;
→ полоса прогресса: заливка `#008080` без градиента, ровная ступенька.

## 8. Полный набор данных

Все видимые строки, дословно:

| Зона | Строка |
|---|---|
| Полоса заголовка | `Parlor` |
| Строка меню | `File` `Edit` `View` |
| Панель | `Play` `Stop` |
| Заголовок левой колонки | `Library` |
| Список, строка 1 | `Slow Dance` `3:58` |
| Список, строка 2 | `Night Bus` `4:12` |
| Список, строка 3 | `Paper Moon` `2:47` |
| Заголовок правой колонки | `Now playing` |
| Название трека | `Slow Dance` |
| Счётчик | `01:02 of 03:58` |
| Статус | `Volume` `3 tracks` |

Проверки целостности:

→ название в правой колонке совпадает с выбранной строкой списка: `Slow Dance`;
→ длительность в счётчике совпадает с длительностью в списке: `3:58`;
→ прогресс `01:02` меньше `03:58`;
→ в списке ровно 3 строки, в статусе `3 tracks`.

Итого 15 читаемых строк. Лимит для полной ширины 15–20, попадаем в нижнюю границу
намеренно: обложка должна читаться в 400 px в листинге.

## 9. Промпт

```
Straight-on orthographic screenshot of a retro desktop music library window, 16:9, 2048x1152 pixels, perfectly straight-on orthographic view, no perspective, no tilt, no device frame.

Background: solid pale warm grey #F0EDE6 filling the frame edge to edge, nothing else on the canvas, no dark field anywhere.

Subject: one Windows 9x style application window, 78% of the frame width, centred, sitting slightly above the vertical middle.

The window is built from these stacked bands, top to bottom:

Band 1, 8% of the window height: solid navy #000080 title bar. At its left, in white pixel-aligned bitmap UI type, the word "Parlor" replaced by exactly "Parlor". At its right, three small square buttons of 22x18 pixels with 1 px white top-left bevel and 1 px black bottom-right bevel, showing an underscore, a square and an x.

Band 2, 7%: #C0C0C0 menu strip with the words "File", "Edit", "View" in black bitmap UI type, 24 pixels apart, no borders around them.

Band 3, 11%: #C0C0C0 toolbar with two bevelled buttons 76x26 pixels, each raised 2 pixels with #ffffff on top and left edges and #808080 on bottom and right edges. Left button reads "Play" and has a dotted focus rectangle just inside its edge. Right button reads "Stop", not focused.

Band 4, 62%: two columns split 46/54 by a 2 px vertical #808080 divider.
Left column header reads "Library" in black bitmap UI type on #C0C0C0. Below it three rows of 30 px height separated by 1 px #808080 lines. Row 1, selected, is filled solid #000080 with white text: "Slow Dance" on the left and "3:58" right-aligned. Row 2, plain #C0C0C0 with black text: "Night Bus" and "4:12". Row 3, plain: "Paper Moon" and "2:47".
Right column on #C0C0C0: header "Now playing" in black, then the track title "Slow Dance" in black at twice the body size, then the counter "01:02 of 03:58" in black, then a plain progress bar 8 pixels tall, full width of the column, 1 px #808080 inset border, filled to 26% with solid teal #008080 and no gradient, with a rectangular 12x16 pixel thumb at the fill edge.

Band 5, 12%: #C0C0C0 status strip split into two cells by a 2 px #808080 divider. Left cell reads "Volume". Right cell reads "3 tracks". Both in black bitmap UI type.

Material and light: every surface matte and untextured, zero gradients, zero gloss, zero anti-aliased softness. One hard drop shadow of the whole window, offset 12 pixels right and 12 pixels down, pure #000000 at 55% opacity, completely unblurred, sharp edge.

Type: all interface text is a bitmap UI sans with squared stroke terminals, aligned to a 2 px pixel grid, no anti-aliasing on glyph edges, no letter-spacing tricks. Two sizes only: body and the larger track title.

Palette strictly: #F0EDE6, #C0C0C0, #FFFFFF, #808080, #000000, #000080, #008080. No other colours.

Avoid: garbled text, lorem ipsum, extra UI elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, rounded corners, icons other than the three window buttons, photographs, hands, devices, near-black or dark background, dark frame field.
```

## 10. Чек-лист приёмки

→ в кадре 15 читаемых строк, ни одной лишней;
→ `Parlor` встречается один раз в полосе заголовка;
→ `Slow Dance` встречается дважды, `3:58` дважды;
→ прогресс визуально около четверти полосы;
→ ни одного скругления;
→ тень резкая, без размытия;
→ нет фиолетового;
→ фаска читается на 400 px ширины.
