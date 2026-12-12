# Кадр 14 — перед публикацией

| Поле | Значение |
|---|---|
| № | 14 |
| Раздел | Before you ship |
| Формат | 3:4, 40% плавающий |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/14-ship-checklist-window.webp` |
| Alt | a small greyscale retro dialogue window with a five-item pre-ship checklist and five empty checkboxes |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

## 1. Сценарий

Раздел закрывает статью: шесть пунктов проверки перед публикацией. Кадр — окно
чеклиста из того же ревью, только нарисованное в стиле System 6: серый рабочий
стол, чёрная обводка окна, полосатая заголовочная строка, пустые квадраты.

Формат 3:4 плавающий, значит рядом нужно минимум 140 слов. В бюджете мастер-плана
раздел «Before you ship» стоит 180 слов, то есть минимум выполняется с запасом
в 40 слов. Ни один другой плавающий кадр в этом H2 не стоит, правило «один
плавающий кадр на H2» соблюдено.

В тексте раздела шесть пунктов, в кадре пять. Расхождение намеренное и объяснено
в тексте: шестой пункт — про тень диода, а не про экран, он идёт последним
абзацем без картинки.

## 2. Ресёрч образцов

→ [sakofchit/system.css](https://github.com/sakofchit/system.css) — 3 955 звёзд,
последний пуш 2023-11-26. Взяты размеры окна, высота заголовочной строки, вид
квадрата чекбокса и полосатый рисунок шапки.

→ [WCAG 2.2, target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — 200. Отсюда пункт про размер цели:
24×24 CSS px по уровню AA, 44×44 по уровню AAA.

→ [WCAG 2.2, contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) — 200. Отсюда пункт про контраст:
4,5:1 для обычного текста.

## 3. Сетка

Окно 84% ширины и 56% высоты кадра, по центру по обеим осям. Сверху и снизу
пустой рабочий стол по 22%.

```
┌──────────────────────┐
│■■ Ship checklist  □  │  шапка 8%
├──────────────────────┤
│ □  Color limits      │
│ □  Contrast pass     │
│ □  Target size       │
│ □  Focus rings       │
│ □  Motion off        │
│                    ▐ │  полоса прокрутки
└──────────────────────┘
```

Внутри шапки слева квадрат закрытия, по центру название. Справа у тела окна —
вертикальная полоса прокрутки.

## 4. Компоненты

**Рабочий стол.** Поле `#DDDDDD` с разреженной точечной сеткой 1 px `#AAAAAA`
каждые 8 px. Это рисунок рабочего стола, а не декор: он даёт масштаб окну.

**Окно.** Корпус `#DDDDDD`, обводка 1 px `#000000`, радиус 0, жёсткая тень 6 px
вправо и вниз, 50% чёрного.

**Шапка.** Высота 56 px, заливка `#FFFFFF` с горизонтальными полосами 1 px
`#AAAAAA` с шагом 2 px. Слева квадрат закрытия 12×12 с обводкой 1 px `#000000`.
Название `Ship checklist` по центру, растровый шрифт 11 px.

**Тело.** `#FFFFFF`, внутренний отступ 32 px. Пять строк с шагом 96 px. В каждой
строке слева квадрат 11×11 с обводкой 1 px `#000000` и заливкой `#FFFFFF`, все
пять пустые. Через 12 px справа подпись растровым шрифтом 10 px. Под подписью
серая плашка 3 px высотой и 55–70% ширины строки: это вторичный текст, который
в кадр не пишется.

**Полоса прокрутки.** Ширина 16 px, во всю высоту тела, дорожка `#DDDDDD`
с обводкой 1 px `#000000`, бегунок `#FFFFFF` с обводкой 1 px `#000000`, занимает
60% высоты дорожки и стоит у верхней кромки. Значит ниже есть ещё строки.

**Угол изменения размера.** Три диагональные линии 1 px `#000000` в правом
нижнем углу окна.

## 5. Палитра

| Роль | Hex |
|---|---|
| Рабочий стол и корпус окна | `#DDDDDD` |
| Тело окна, шапка, бегунок | `#FFFFFF` |
| Полосы шапки, вторичные плашки, точки стола | `#AAAAAA` |
| Текст, обводки, квадраты | `#000000` |

Контраст, расчёт по WCAG:

| Пара | Отношение |
|---|---|
| `#000000` на `#FFFFFF` | 21,00:1 |
| `#000000` на `#DDDDDD` | 15,46:1 |
| `#000000` на `#AAAAAA` | 9,04:1 |
| `#AAAAAA` на `#FFFFFF` | 2,32:1 — только плашки и полосы, не текст |

Пятый цвет классической палитры `#3366CC` в кадре не используется: ничего
не выделено, а выделение — единственное место, где он появлялся. Кадр целиком
серый, насыщенных цветов ноль.

## 6. Шрифты

Растровый UI sans в стиле Chicago: прямые терминалы, широкие буквы, без
сглаживания. Название 11 px, подписи строк 10 px. Пропорциональный, не
моноширинный: чеклист — это список, а не таблица чисел.

## 7. Ретро-маркеры

→ обводка окна 1 px чёрным, без радиуса;
→ полосатая шапка: полосы 1 px с шагом 2 px;
→ квадрат закрытия 12×12 только слева, справа его нет;
→ чекбокс — квадрат 11×11 с обводкой 1 px, без галочки и без внутренней тени;
→ жёсткая тень 6 px, без размытия;
→ бегунок полосы прокрутки занимает 60% дорожки.

## 8. Полный набор данных

| Зона | Строка | Слов |
|---|---|---|
| Шапка | `Ship checklist` | 2 |
| Строка 1 | `Color limits` | 2 |
| Строка 2 | `Contrast pass` | 2 |
| Строка 3 | `Target size` | 2 |
| Строка 4 | `Focus rings` | 2 |
| Строка 5 | `Motion off` | 2 |

Шесть строк, предельные 4–6 и по три слова. Больше ни одной буквы в кадре:
подписи под пунктами и всё, что ниже прокрутки, — серые плашки.

## 9. Промпт

```
Single interface window on a desktop, straight-on orthographic rendering, 3:4 portrait, 1536x2048 pixels, straight-on, no perspective, no device frame, no browser chrome.

Background: a #DDDDDD desktop field, that is #DDDDDD, with a sparse dot grid of 1 pixel #AAAAAA dots every 8 pixels, calm and even, no gradient.

Window: 84% of the frame width and 56% of the frame height, centred both horizontally and vertically, leaving roughly 22% of empty desktop above and below. #DDDDDD body, 1 pixel #000000 outline, zero radius, one hard unblurred shadow 6 pixels to the right and down at 50% black. No other shadow, no glow.

Title bar: 56 pixels tall, #FFFFFF fill with horizontal 1 pixel #AAAAAA pinstripes at a 2 pixel period. At the left end a 12x12 close box with a 1 pixel #000000 outline and #FFFFFF fill. The title "Ship checklist" centred, black bitmap UI sans at 11 pixels, no anti-aliasing, no drop shadow. No zoom box on the right.

Body: #FFFFFF, 32 pixels inner padding. Five rows, each 96 pixels apart, top aligned. Each row begins with an 11x11 checkbox, 1 pixel #000000 outline, #FFFFFF fill, completely empty, no tick, no inner shadow. 12 pixels to the right of the checkbox a label in black bitmap UI sans at 10 pixels, left aligned, in this order from top: "Color limits", "Contrast pass", "Target size", "Focus rings", "Motion off". Under each label a #AAAAAA bar 3 pixels tall covering 55-70% of the row width, standing in for secondary text, never letters.

Right edge of the body: a vertical scrollbar 16 pixels wide, full body height, #DDDDDD track with a 1 pixel #000000 outline, and a #FFFFFF thumb with a 1 pixel #000000 outline occupying the top 60% of the track, so it reads as more content below.

Bottom right corner of the window: a resize grip made of three diagonal 1 pixel #000000 lines.

Material: matte and untextured, zero gradients, zero gloss, zero rounded corners, no anti-aliasing on any edge, no colour anywhere except pure greyscale.

Palette strictly: #DDDDDD, #FFFFFF, #AAAAAA, #000000. Nothing else. No blue, no purple, no accent colour.

Avoid: garbled text, lorem ipsum, extra elements not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, ticks inside the checkboxes, coloured rows, menu bar at the top of the screen, dark desktop, near-black window body.
```

## 10. Чек-лист приёмки

→ окно читается как System 6: полосатая шапка, квадрат закрытия только слева;
→ все пять квадратов пустые, галочек нет;
→ шесть строк, каждая не больше трёх слов;
→ рядом в разделе не меньше 140 слов;
→ кадр целиком серый, ни одного насыщенного цвета;
→ на 288 px читаются название и первые три пункта;
→ тень только жёсткая, размытия нет;
→ разрешение 1536×2048.
