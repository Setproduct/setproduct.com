# Кадр 12 — где ретро работает, а где ломается

| Поле | Значение |
|---|---|
| № | 12 |
| Раздел | Where retro works and where it breaks |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/retro-ui-design-guide/12-where-it-breaks-split.webp` |
| Alt | a retro landing screen on the left and a dense analytics dashboard in the same retro style on the right, the dashboard visibly crowded |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

## 1. Сценарий

Слева ретро на лендинге: воздуха много, элементов мало, стиль работает.
Справа ретро на плотном дашборде: те же фаски и тот же шрифт на восьмидесяти
элементах превращают экран в кашу.

Задача кадра: показать, что ретро ломается не по эстетическим причинам,
а по плотности. Один и тот же стиль, разное количество элементов.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд. Метрики правой половины.
→ [are.na](https://are.na) — 308. Взята логика плотного списка без декора: там плотность достигается отсутствием рамок.
→ [best-analytics-dashboard-examples](content/blog/best-analytics-dashboard-examples.mdx) — внутренний пост проекта про плотные дашборды.

## 3. Сетка

Две половины по 46%, между ними 8%.

```
┌────────────────┐  ┌────────────────┐
│                │  │ KPI KPI KPI KPI│
│   Big claim    │  │ ┌──┐┌──┐┌──┐   │
│                │  │ ├──┤├──┤├──┤   │
│  [ Start ]     │  │ ┌──┐┌──┐┌──┐   │
│                │  │ ├──┤├──┤├──┤   │
└────────────────┘  └────────────────┘
```

## 4. Компоненты

**Левая половина:** заголовок, два абзаца-полоски, одна кнопка, много воздуха.

**Правая половина:** четыре KPI-плитки, шесть мини-графиков, таблица на восемь строк, фильтр, пагинация. Всё с фасками.

## 5. Палитра

Обе половины в палитре Windows 9x. Разница только в плотности. Это и есть
доказательство: стиль один, результат разный.

| Роль | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| Поверхность | `#C0C0C0` |
| Шапка | `#000080` |
| Текст | `#000000` |
| Светлая фаска | `#FFFFFF` |
| Тёмная фаска | `#808080` |

## 6. Шрифты

Растровый UI sans, 7 px в обеих половинах. Одинаковый, чтобы разница была
только в количестве.

## 7. Ретро-маркеры

Фаска 2 px на каждом элементе. На левой половине их три, на правой — более
двадцати. Именно накопление фасок и ломает плотный экран.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Левая | `Plan better` |
| Левая кнопка | `Start` |
| Правая, KPI 1 | `Revenue` |
| Правая, KPI 2 | `Churn` |
| Правая, KPI 3 | `MRR` |
| Правая, KPI 4 | `Users` |

Шесть строк. Остальное — серые полоски и мини-графики без подписей.
Полная ширина, лимит 15–20, но здесь намеренно меньше: смысл в плотности
элементов, а не в плотности текста.

## 9. Промпт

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

## 10. Чек-лист приёмки

→ обе половины в одном стиле и одном шрифте;
→ правая заметно плотнее левой;
→ на правой больше двадцати фасок;
→ ни одной подписи «плохо» или «хорошо» в кадре;
→ четыре KPI читаются, остальное нет;
→ на 700 px контраст плотностей очевиден.
