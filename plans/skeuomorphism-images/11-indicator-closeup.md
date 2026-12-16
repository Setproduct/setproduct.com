# Кадр 10: тактильный индикатор крупно

| Поле | Значение |
|---|---|
| № | 10 |
| Раздел | Tactile details in dashboards, H3 «Build the one tactile widget» |
| Формат | 3:4, плавающий справа |
| Мастер | 1536×2048 |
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
│    Orders    │
│   ◜──────◝   │
│      ╲       │
│    1 248     │
│              │
│ Edge  1 px   │
│ Shadow 3 px  │
└──────────────┘
```

Индикатор занимает верхние 65% кадра. Подписи — нижние 25%.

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
Vertical 3:4 macro shot, 1536x2048 pixels, of a single dashboard widget on a light background #F7F7F5.

The widget is a raised white matte plastic bezel #FFFFFF with a 1 px light highlight on its top edge, a thin warm grey edge #E6E3DE on the bottom and a tight 3 px shadow beneath it. Inside, a semicircular analog scale #F4F1EA behind flat glass with one narrow diagonal reflection, fine tick marks #6B675F and a single orange needle #F28C28 pointing at about two thirds of the scale. Above the scale the label "Orders", below it the large number "1 248" in a tabular sans serif, dark #1F1F1F.

The widget fills the top 65% of the frame. In the bottom 25% two small measurement captions with thin leader lines pointing at the widget: "Edge 1 px" pointing at the top edge and "Shadow 3 px" pointing at the shadow.

Photorealistic, soft studio light from above, sharp focus.

Avoid: garbled text, extra numbers, purple, indigo, violet, neon, rainbow reflections, chrome, wood, leather, device frames, brand logos, hands.
```

## 10. Чек-лист приёмки

→ `1 248` совпадает с кадром 09;

→ две подписи-замера с указателями;

→ стрелка оранжевая, остальное нейтральное.
