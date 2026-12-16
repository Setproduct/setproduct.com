# Кадр 07: 12 иконок в сетке 4×3

| Поле | Значение |
|---|---|
| № | 07 |
| Раздел | Skeuomorphic icons in 2027 |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/07-icons-grid-4x3.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/07-icons-grid-4x3.png` |
| Alt | twelve app icons drawn as small physical objects with soft light, in a four by three grid |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Двенадцать иконок приложений в сетке 4×3. Каждая — маленький предмет: камера,
блокнот, часы, конверт и так далее. Доза 2027 года: объём и свет есть, мелких
царапин и швов нет. Подписи под иконками. Кадр показывает, что иконки — та
зона, где skeuomorphism сохранился лучше всего.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_*_icon.jpg` (4 файла: calculator, calendar, contacts, gamecenter) — иконки iOS 6: объём, блик, предмет целиком.

→ macOS Big Sur и позже (apple.com/macos) — иконки-предметы в скруглённом квадрате,
мягкий объём.

→ Apple HIG, App icons (developer.apple.com/design/human-interface-guidelines/app-icons).

## 3. Сетка

```
┌────────────────────────────────────┐
│  ▢ Camera  ▢ Notes  ▢ Clock  ▢ Mail │
│  ▢ Music   ▢ Maps   ▢ Wallet ▢ Books│
│  ▢ Photos  ▢ Voice  ▢ Calc   ▢ Files│
└────────────────────────────────────┘
```

Иконки одного размера, 14% высоты кадра каждая. Подпись под иконкой.

## 4. Компоненты

❶ Camera — объектив в металлическом кольце.

❷ Notes — жёлтый лист с линовкой.

❸ Clock — циферблат, стрелки на 10:10.

❹ Mail — бумажный конверт.

❺ Music — виниловая пластинка.

❻ Maps — сложенная карта.

❼ Wallet — кожаный кошелёк с карточкой.

❽ Books — стопка из трёх книг.

❾ Photos — полароидный снимок.

❿ Voice — настольный микрофон.

Ещё две: Calculator — кнопки калькулятора; Files — картонная папка.

На кадр больше двух материалов допустимо как исключение: каждая иконка — отдельный
объект, правило «два материала» действует внутри одной иконки.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#F6F3EE` |
| Подложки иконок | от `#FFFFFF` до `#ECE7DF` |
| Акцент 1 | `#2F9E6E` |
| Акцент 2 | `#F28C28` |
| Акцент 3 | `#C8453A` |
| Акцент 4 | `#2E6E8E` |
| Подписи | `#1F1F1F` |

## 6. Шрифты

Подписи: гротеск средней жирности.

## 7. Маркеры стиля

→ одно направление света для всех двенадцати;

→ у каждой иконки максимум два материала;

→ нет мелких царапин, швов и пыли;

→ формат иконки — скруглённый квадрат одной формы.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| 1 | `Camera` |
| 2 | `Notes` |
| 3 | `Clock` |
| 4 | `Mail` |
| 5 | `Music` |
| 6 | `Maps` |
| 7 | `Wallet` |
| 8 | `Books` |
| 9 | `Photos` |
| 10 | `Voice` |
| 11 | `Calculator` |
| 12 | `Files` |

12 строк по 1 слову. Ниже нижней границы 15 строк: для сетки иконок это допустимо,
лишний текст ухудшит читаемость.

## 9. Промпт

```
A 16:9 grid of twelve app icons, 2048x1152 pixels, on a warm off-white background #F6F3EE. Four columns, three rows, even spacing. Every icon is the same rounded square shape and size, and each one shows a small physical object rendered with soft volume and a single light source from the top left. Below each icon a one-word label in dark #1F1F1F medium sans serif.

Row 1: "Camera" a lens in a brushed metal ring on a dark grey tile; "Notes" a yellow ruled paper sheet; "Clock" a white analog clock face with hands at 10:10 and an orange #F28C28 second hand; "Mail" a cream paper envelope on a blue #2E6E8E tile.
Row 2: "Music" a black vinyl record with a red #C8453A label; "Maps" a folded paper map with a green #2F9E6E route; "Wallet" a brown leather wallet with a card peeking out; "Books" a stack of three cloth-bound books.
Row 3: "Photos" an instant photo print with a white border; "Voice" a small desk microphone in metal; "Calculator" four raised calculator keys, one orange; "Files" a kraft cardboard folder.

Each icon uses at most two materials. Clean modern rendering: no scratches, no stitching, no dust, no heavy gloss.

Avoid: garbled text, misspelled labels, company logos, real app names, purple, indigo, violet, neon, glass, blur, extra icons, device frames, mismatched light directions.
```

## 10. Чек-лист приёмки

→ ровно 12 иконок, одна форма, один размер;

→ свет со всех иконок падает с одной стороны;

→ подписи без опечаток;

→ нет логотипов реальных приложений.
