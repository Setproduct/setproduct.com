# Кадр 10: тактильный индикатор крупно

| Поле | Значение |
|---|---|
| № | 10 |
| Раздел | Tactile details in dashboards, H3 «Build the one tactile widget» |
| Формат | 1:1, плавающий справа |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/10-indicator-closeup.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/10-indicator-closeup.png` |
| Alt | close-up of an analog orders gauge with an orange needle and a raised plastic bezel |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Тот же индикатор `Orders` из кадра 09, вырезанный и снятый крупно. Видно кромку,
стекло шкалы и тень. Под ним три короткие подписи-замера.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_findmyphone_image.jpg` — объёмная рамка с бликом.

→ Teenage Engineering OP-1 (teenage.engineering/products/op-1) — шкалы с одной цветной стрелкой.

## 3. Сетка

```
┌──────────────┐
│     ①       │
│    Orders    │
│   ◜──────◝   │
│      ╲       │
│    1 248     │
│     ②       │
│ ① Edge 1 px  │
│ ② Shadow 3 px│
└──────────────┘
```

Индикатор занимает верхние две трети квадрата. Маркер ❶ стоит на верхней кромке безеля, маркер ❷ на нижней кромке и тени. Легенда — нижняя четверть кадра.

## 4. Компоненты

❶ Рамка-безель из матового пластика с кромкой.

❷ Полукруглая шкала за плоским стеклом, деления, оранжевая стрелка.

❸ Подпись `Orders`, значение `1 248`.

❹ Две подписи-замера: `Edge 1 px`, `Shadow 3 px`.

Материалы: пластик и стекло шкалы.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F7F7F5` |
| Безель | `#FFFFFF` с кромкой `#E6E3DE` |
| Шкала | `#F4F1EA` |
| Деления | `#6B675F` |
| Стрелка | `#F28C28` |
| Текст | `#1F1F1F` |

## 6. Шрифты

Табличный гротеск для `1 248`, обычный для подписей.

## 7. Маркеры стиля

→ блик на стекле одной узкой полосой;

→ тень плотная, 3 px, без ореола;

→ стрелка единственный яркий цвет.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Подпись | `Orders` |
| Значение | `1 248` |
| Замер | `Edge 1 px` |
| Замер | `Shadow 3 px` |

4 строки до 3 слов. Лимит соблюдён.

## 9. Промпт

```
Square 1:1 macro shot, 2048x2048 pixels, of a single dashboard widget on a light background #F7F7F5.

The widget is centred in the upper two thirds of the frame and fills about 72% of the frame width. It is a raised white matte plastic bezel #FFFFFF with a 1 px light highlight along its top edge, a thin warm grey edge #E6E3DE along its bottom edge and a tight 3 px shadow directly beneath it. Inside the bezel, a semicircular analog scale #F4F1EA behind flat glass with one narrow diagonal reflection, fine tick marks #6B675F and a single orange needle #F28C28 pointing at about two thirds of the scale. The label "Orders" is centred above the scale, the large number "1 248" below it in a tabular sans serif, dark #1F1F1F.

Two callout markers pin the measurements. Marker 1: a small white circle, 30 px, thin outline #6B675F, dark digit "1", sitting centred on the top edge of the bezel, above the label "Orders", directly on the 1 px light highlight. Marker 2: the same circle with digit "2", sitting centred on the bottom edge of the bezel, directly on the 3 px shadow.

Below the widget, in the bottom quarter, a two line legend centred, small semibold sans serif, dark #1F1F1F: first line a small circle with "1" followed by "Edge 1 px"; second line a small circle with "2" followed by "Shadow 3 px". Each legend circle matches the marker on the widget exactly.

No arrows, no leader lines, no extra callouts.

Photorealistic, soft studio light from above, sharp focus.

Avoid: garbled text, extra numbers, arrows, leader lines, crossing lines, fabric, cloth, drape, purple, indigo, violet, neon, rainbow reflections, chrome, wood, leather, device frames, brand logos, hands.
```

## 10. Чек-лист приёмки

→ `1 248` совпадает с кадром 09;

→ на кадре ровно два маркера: ❶ на верхней кромке, ❷ на нижней кромке и тени;

→ цифры маркеров совпадают с цифрами легенды `Edge 1 px` и `Shadow 3 px`;

→ стрелок и линий-указателей нет;

→ стрелка оранжевая, остальное нейтральное.
