# Кадр 01 — один экран в двух системах координат

| Поле | Значение |
|---|---|
| № | 01 |
| Раздел | What retro UI and retromorphism actually mean |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/retro-ui-design-guide/01-definition-same-screen.webp` |
| Alt | the same music library screen twice, once in a contemporary minimal layout and once in a bevelled Windows 9x layout |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

---

## 1. Сценарий

Одна и та же функция, два исполнения. Слева современный плоский экран, справа тот же
экран в стиле Windows 9x. Одинаковые данные в обеих половинах: три трека, тот же
выбранный трек, тот же счётчик времени.

Задача кадра: показать, что ретро — это не «другой продукт», а другой набор
решений по глубине и типографике при той же структуре. Поэтому строки обязаны
совпадать буква в букву.

Почему сравнение, а не одиночный экран: определение в тексте строится на паре
«современное против ретро», и картинка должна повторять эту пару, иначе читателю
придётся держать определение в голове без опоры.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд, push 2025-09-07. Метрики правой половины: фаска 2 px, радиус 0, тень без размытия.
→ [teenage.engineering](https://teenage.engineering) — современный приборный минимализм, проверен 200 OK. Оттуда логика левой половины: одна колонка, крупный трек, тонкие разделители.
→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды, push 2025-03-08. Оттуда пропорция строки списка к высоте окна.

## 3. Сетка

Две панели строго равной ширины, 46% каждая, между ними зазор 8% ширины кадра.

```
┌────────────────────┐   ┌────────────────────┐
│ 2026               │   │ 1995               │
│                    │   │                    │
│ Library            │   │ Library            │
│ Slow Dance   3:58  │   │ Slow Dance   3:58  │
│ Night Bus    4:12  │   │ Night Bus    4:12  │
│ Paper Moon   2:47  │   │ Paper Moon   2:47  │
│                    │   │                    │
│ Now playing        │   │ Now playing        │
│ Slow Dance         │   │ Slow Dance         │
│ 01:02 of 03:58     │   │ 01:02 of 03:58     │
└────────────────────┘   └────────────────────┘
```

Подпись года стоит над каждой панелью, выровнена по её левому краю.

## 4. Компоненты

**Левая панель (современная):**

❶ Фон `#F7F7F8`, радиус 14 px, одна мягкая тень 0 24 48 −20 при 8%.
❷ Заголовок `Library` — гротеск 32 px, `#111114`, вес 600.
❸ Три строки списка, высота 44 px, разделитель 1 px `#E8E8EC`, выбранная строка с фоном `#EDEDF1` и радиусом 10 px.
❹ Блок Now playing отделён отступом 36 px, без рамки.
❺ Название трека 40 px, счётчик 15 px `#6B6B73`.

**Правая панель (Windows 9x):**

❻ Фон `#C0C0C0`, радиус 0, жёсткая тень 10 px вправо и вниз `#000000` 55%.
❼ Заголовок `Library` — растровый шрифт, `#000000`, высота 7 px.
❽ Три строки высотой 30 px, разделитель 1 px `#808080`, выбранная строка залита `#000080` с белым текстом.
❾ Блок Now playing с фаской 2 px вокруг всей группы.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| Левая панель | `#F7F7F8` |
| Текст левой | `#111114` |
| Вторичный текст левой | `#6B6B73` |
| Разделитель левой | `#E8E8EC` |
| Правая панель | `#C0C0C0` |
| Светлая фаска | `#FFFFFF` |
| Тёмная фаска | `#808080` |
| Текст правой | `#000000` |
| Выбор правой | `#000080` |

Фиолетового нет. Синий `#000080` — единственный насыщенный цвет, и он принадлежит
эпохе, а не бренду.

## 6. Шрифты

Левая половина — геометрический гротеск в духе Inter, три размера: 15, 32, 40.
Правая — растровый UI sans с квадратными окончаниями, два размера: 7 px и 10 px
по сетке.

Контраст двух типографик — часть смысла кадра, поэтому размеры не выравниваются
между панелями.

## 7. Ретро-маркеры

→ в правой панели фаска 2 px, радиус 0, тень резкая;
→ в левой панели радиус 14 px и мягкая тень (единственное место во всём наборе, где мягкая тень разрешена: она изображает «современную» половину, а не ретро);
→ растровый шрифт правой выровнен по 2 px сетке;
→ ни одного градиента ни в одной половине.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Подпись левой панели | `2026` |
| Подпись правой панели | `1995` |
| Заголовок левой | `Library` |
| Строка 1 левой | `Slow Dance` `3:58` |
| Строка 2 левой | `Night Bus` `4:12` |
| Строка 3 левой | `Paper Moon` `2:47` |
| Блок левой | `Now playing` `Slow Dance` `01:02 of 03:58` |
| Заголовок правой | `Library` |
| Строка 1 правой | `Slow Dance` `3:58` |
| Строка 2 правой | `Night Bus` `4:12` |
| Строка 3 правой | `Paper Moon` `2:47` |
| Блок правой | `Now playing` `Slow Dance` `01:02 of 03:58` |

Уникальных строк 10, повторов 6, всего читаемых вхождений 16. Лимит 15–20, попадаем.

Проверки: обе панели содержат одинаковые треки, одинаковые длительности,
одинаковый счётчик. Если генератор изменит хоть одно число в одной половине,
кадр отклоняется.

## 9. Промпт

```
Side-by-side comparison of one music library screen rendered twice, straight-on orthographic rendering, 16:9, 2048x1152 pixels, straight-on view, no perspective, no device frames, no tilt.

Background: pure white #FFFFFF.

Layout: two panels of exactly equal width, each 46% of the frame, separated by a gap of 8% of the frame width, both vertically centred. Above each panel, left-aligned to the panel edge, a small caption. Left caption reads "2026", right caption reads "1995", both in the same neutral grotesque, 28 pixels, medium grey #6B6B73.

Left panel, the modern one: surface #F7F7F8 with 14 pixel corner radius and one soft shadow falling 24 pixels down and 48 pixels wide at 8% opacity. Content stacked with generous spacing. Heading "Library" in a geometric grotesque, 32 pixels, weight 600, colour #111114. Below it three list rows 44 pixels tall, separated by 1 pixel #E8E8EC lines. Row 1 appears selected with an #EDEDF1 rounded 10 pixel background. Each row has a track name on the left and a duration right-aligned in 15 pixel #6B6B73 type: "Slow Dance" / "3:58", "Night Bus" / "4:12", "Paper Moon" / "2:47". After a 36 pixel gap, a label "Now playing" in 15 pixel #6B6B73, then the track title "Slow Dance" in 40 pixel #111114, then "01:02 of 03:58" in 15 pixel #6B6B73.

Right panel, the Windows 9x one: surface #C0C0C0, zero corner radius, one hard unblurred drop shadow offset 10 pixels right and 10 pixels down at 55% black. Content in a bitmap UI sans with squared stroke terminals, pixel-aligned, no anti-aliasing. Heading "Library" in black. Three list rows 30 pixels tall separated by 1 pixel #808080 lines. Row 1 selected: solid #000080 fill with white text "Slow Dance" left and "3:58" right. Row 2 on #C0C0C0 with black text "Night Bus" and "4:12". Row 3 "Paper Moon" and "2:47". Below, a group with a 2 pixel bevel (white top and left, #808080 bottom and right) containing the label "Now playing", then "Slow Dance", then "01:02 of 03:58", all in black bitmap type, second size slightly larger.

The two panels must show identical data, identical track names and identical durations, character for character.

Light and material: the left panel matte with one soft shadow as described; the right panel entirely matte and hard-edged, with the single hard shadow. No gloss anywhere.

Palette strictly: #FFFFFF, #F7F7F8, #EDEDF1, #E8E8EC, #111114, #6B6B73, #C0C0C0, #808080, #000000, #000080. No other colours.

Avoid: garbled text, lorem ipsum, extra UI elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, gradient mesh, photographs, hands, devices, arrows or annotation lines between the panels, dark background.
```

## 10. Чек-лист приёмки

→ обе панели одной ширины;
→ данные совпадают буква в букву в обеих половинах;
→ левая половина скруглённая, правая нет;
→ только одна мягкая тень, только слева;
→ нет аннотаций и стрелок между панелями;
→ годы читаются на превью 600 px;
→ 16 читаемых вхождений, не больше 20.
