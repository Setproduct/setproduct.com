# Кадр 09: дашборд 2027 с одним тактильным индикатором

| Поле | Значение |
|---|---|
| № | 09 |
| Раздел | Tactile details in dashboards |
| Формат | 3:2, полная ширина |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/09-dashboard-one-tactile.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/09-dashboard-one-tactile.png` |
| Alt | flat sales dashboard with one raised analog gauge for orders in the top right corner |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Обычный плоский дашборд интернет-магазина за декабрь 2026. Всё плоское, кроме
одной карточки: стрелочный индикатор заказов с объёмом и кромкой. Глаз сразу
находит его. Это тезис раздела: одна тактильная деталь на экран работает как
указатель важного, десять — превращаются в шум.

## 2. Ресёрч образцов

→ Setproduct Orion / Charts UI kits (setproduct.com/templates) — плоские дашборды-основа.

→ Teenage Engineering OP-1 (teenage.engineering/products/op-1) — индикаторы и ручки
как акцент на плоской панели.

→ NN/g, Flat design (nngroup.com/articles/flat-design/) — слабые сигнификаторы у плоского.

## 3. Сетка

```
┌──────┬─────────────────────────────────────┐
│ nav  │ Sales overview            Dec 2026   │
│      │ ┌──────┐ ┌──────┐ ┌──────┐ ┌───────┐ │
│      │ │Rev   │ │Visits│ │Conv  │ │ ◜◝    │ │
│      │ └──────┘ └──────┘ └──────┘ │ 1 248 │ │
│      │ ┌───────────────────────┐  └───────┘ │
│      │ │ line chart             │ ┌───────┐ │
│      │ └───────────────────────┘  │ table │ │
└──────┴─────────────────────────────────────┘
```

Боковое меню 14% ширины. Четыре KPI сверху, четвёртый — тактильный индикатор.
Ниже график и таблица.

## 4. Компоненты

❶ Боковое меню: `Overview`, `Orders`, `Products`, `Customers`.

❷ Заголовок `Sales overview`, справа `Dec 2026`.

❸ KPI 1 `Revenue` `$84,310`; KPI 2 `Visits` `52,904`; KPI 3 `Conversion` `2.4%`.

❹ KPI 4 тактильный: стрелочный индикатор, подпись `Orders`, значение `1 248`.

❺ Линейный график `Revenue by week`.

❻ Таблица `Top products` с тремя строками: `Linen shirt`, `Canvas tote`, `Wool beanie`.

Материал тактильного индикатора — матовый пластик и стекло шкалы. Остальное плоское.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F7F7F5` |
| Карточки | `#FFFFFF` |
| Линии | `#E6E3DE` |
| Текст | `#1F1F1F` |
| Вторичный текст | `#6B675F` |
| Акцент | `#2F9E6E` |
| Стрелка индикатора | `#F28C28` |

## 6. Шрифты

Гротеск: заголовки полужирные, цифры KPI крупные табличные.

## 7. Маркеры стиля

→ на экране ровно одна объёмная деталь;

→ у индикатора кромка светлая сверху и тень 2–3 px;

→ остальные карточки без теней, только тонкая рамка.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Меню | `Overview` |
| Меню | `Orders` |
| Меню | `Products` |
| Меню | `Customers` |
| Заголовок | `Sales overview` |
| Дата | `Dec 2026` |
| KPI 1 | `Revenue` / `$84,310` |
| KPI 2 | `Visits` / `52,904` |
| KPI 3 | `Conversion` / `2.4%` |
| KPI 4 | `Orders` / `1 248` |
| График | `Revenue by week` |
| Таблица | `Top products` |
| Строка | `Linen shirt` |
| Строка | `Canvas tote` |
| Строка | `Wool beanie` |

17 строк (пары KPI считаются как 2 строки каждая — 20). До 3 слов в строке.
Лимит полноширинного кадра соблюдён.

## 9. Промпт

```
A clean 3:2 desktop dashboard UI screenshot, 2048x1365 pixels, flat-on, no device frame. Background #F7F7F5, white cards #FFFFFF with thin borders #E6E3DE and no shadows. Dark text #1F1F1F, secondary text #6B675F, accent green #2F9E6E.

Left sidebar, 14% width, menu items "Overview" (active, green), "Orders", "Products", "Customers".

Header: title "Sales overview" on the left, "Dec 2026" on the right.

Top row of four KPI cards. Card 1: label "Revenue", value "$84,310". Card 2: label "Visits", value "52,904". Card 3: label "Conversion", value "2.4%". These three are completely flat.

Card 4 is the only tactile element on the screen: a raised matte plastic analog gauge with a semicircular scale behind flat glass, an orange #F28C28 needle, a 1 px light highlight on its top edge and a tight 2 to 3 px shadow under it. Label "Orders" above, large value "1 248" below the gauge.

Below: a wide flat line chart card titled "Revenue by week" with a single green line, and a flat table card titled "Top products" with three rows "Linen shirt", "Canvas tote", "Wool beanie".

Avoid: garbled text, extra numbers, misspelled labels, shadows on any card except the gauge, purple, indigo, violet, neon, glass panels, blur, gradients, brand logos, device frames, 3D perspective.
```

## 10. Чек-лист приёмки

→ объёмный только индикатор `Orders`;

→ число `1 248` совпадает с кадром 10;

→ `Dec 2026` в шапке;

→ остальные карточки без теней.
