# Кадр 14: карта: четыре продукта, что брать и что пропустить

| Поле | Значение |
|---|---|
| Раздел | Which trends fit your product |
| Формат | 16:9, на всю колонку |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/ui-design-trends/trend-fit-map.webp` |
| Alt | Map matching four product types with trends to adopt or skip |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Четыре типа продукта, у каждого один тренд на внедрение и один на пропуск. Полная матрица остаётся таблицей в тексте, картинка даёт быстрый ответ. Поэтому на кадре восемь плашек: сетку на полсотни ячеек генератор не удержит.

## 2. Образцы

→ [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar): вердикт по каждой технологии вместо длинного описания.

→ [GitHub, палитра команд](https://github.blog/changelog/2026-12-01-a-rebuilt-command-palette-is-now-generally-available/): почему палитра подходит продукту с клавиатурой.

→ [GOV.UK, check answers](https://design-system.service.gov.uk/patterns/check-answers/): проверка данных перед отправкой, как подтверждение суммы в финансах.

## 3. Сетка

```
┌───────────────────────────────────────┐
│                 ● Adopt   ▲ Skip      │
│ SaaS      Fintech    Mobile   Landing │
│ ●Agents   ●Agents+   ●Adapt.  ●Bluep. │
│ ▲Retro    ▲M3 Exp.   ▲Palette ▲Agents │
└───────────────────────────────────────┘
```

## 4. Компоненты

❶ Легенда из двух знаков: форма и цвет вместе.

❷ Четыре столбца с названием продукта и простой иконкой.

❸ Зелёная плашка внедрения сверху.

❹ Янтарная плашка пропуска снизу.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F5F6F4` |
| Графит | `#23282B` |
| Зелёный | `#1F7A4D` |
| Янтарь | `#F0B03F` |

| Пара | Контраст |
|---|---|
| `#23282B` на `#F5F6F4` | 13,74:1 |
| `#FFFFFF` на `#1F7A4D` | 5,32:1 |
| `#23282B` на `#F0B03F` | 7,79:1 |

## 6. Шрифты

Гротеск: продукты 50 px, плашки 36 px, легенда 34 px.

## 7. Признаки тренда

→ плашки 420 на 150 px, радиус 20 px

→ круг у Adopt, треугольник у Skip: смысл не держится на одном цвете

→ столбцы равной ширины, линии 3 px

→ иконки продуктов 110 px, одна толщина линии

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Adopt` |
| 2 | `Skip` |
| 3 | `SaaS` |
| 4 | `Fintech` |
| 5 | `Mobile app` |
| 6 | `Landing page` |
| 7 | `AI agents` |
| 8 | `AI agents, amount check` |
| 9 | `Adaptive layouts` |
| 10 | `Blueprint grid` |
| 11 | `Retro` |
| 12 | `M3 Expressive` |
| 13 | `Command palette` |
| 14 | `AI agents` |

Строк на кадре: 14, лимит 20.

Пары сверены с колонкой «когда не брать»: ретро не для плотного экрана, M3E не для банка, палитра не для телефона, агент не для одного шага. Таблица в тексте обязана совпасть с кадром.

## 9. Промпт

```
Straight-on orthographic infographic, a decision map with four equal columns, 16:9, 2048x1152 pixels, no perspective.

Background: very light grey #F5F6F4. Lines and text graphite #23282B.

Top right: a legend with two items: a green #1F7A4D circle and the word "Adopt", an amber #F0B03F triangle and the word "Skip", at 34 pixels.

Below, four equal columns divided by 3 pixel light grey lines. Each column, top to bottom: one simple line icon 110 pixels wide, the product name at 50 pixels bold, a green rounded tile 420 by 150 pixels with white text and a small white circle, an amber rounded tile 420 by 150 pixels with graphite text and a small graphite triangle. Tile text at 36 pixels.

Column 1: browser window icon, "SaaS", green tile "AI agents", amber tile "Retro".
Column 2: bank card icon, "Fintech", green tile "AI agents, amount check" on two lines, amber tile "M3 Expressive".
Column 3: phone icon, "Mobile app", green tile "Adaptive layouts", amber tile "Command palette".
Column 4: page with a flag icon, "Landing page", green tile "Blueprint grid", amber tile "AI agents".

All green tiles share one row, all amber tiles share the next row. No title, no numbers, no extra cells.

Light: none, plain graphic, no shadows.

Palette: #F5F6F4, #23282B, #1F7A4D, #F0B03F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ четыре столбца, восемь плашек

→ каждая плашка в своём столбце, сверить с набором данных

→ круг и треугольник различимы без цвета

→ совпадает с таблицей в тексте

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
