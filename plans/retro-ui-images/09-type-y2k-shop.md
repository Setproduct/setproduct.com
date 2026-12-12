# Кадр 08 — тип «Y2K», магазин

| Поле | Значение |
|---|---|
| № | 08 |
| Раздел | The six types that differ in practice → Y2K |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/08-type-y2k-shop.webp` |
| Alt | a shop window in the Aqua and Y2K style with three product tiles, a price badge and a glossy search bar |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4 требует **140 слов** рядом.

## 1. Сценарий

Магазин. Вымышленный бренд **Aero**.

Y2K выбран потому, что это единственный тип, в котором ретро-маркер — не текстура,
а материал: полупрозрачные полосы, глянец, цветные кнопки. Именно поэтому его
труднее всего переносить на плотные экраны, и кадр должен показать его в лучшей
форме, на витрине.

Экран показывает три товара, поиск и бейдж цены.

## 2. Ресёрч образцов

→ [botoxparty/XP.css](https://github.com/botoxparty/XP.css) — 3 172 звезды, push 2025-03-08. Метрики: радиус 6 px, светлая линия 1 px, три круглые кнопки.
→ [poolsuite.net](https://poolsuite.net) — 200 OK. Реальный продукт в Y2K-эстетике; взята яркость акцента и глянцевые пилюли.
→ [teenage.engineering](https://teenage.engineering) — 200 OK. Взят принцип: глянец только на одном элементе, иначе кадр становится шумным.

## 3. Сетка

```
┌────────────────────────────────┐
│ ● ● ●      Aero                │  шапка 9%
├────────────────────────────────┤
│ [ search..................  ⌕ ] │  поиск 10%
├────────────────────────────────┤
│ ┌─────┐  ┌─────┐  ┌─────┐      │
│ │     │  │     │  │     │      │  три плитки
│ └─────┘  └─────┘  └─────┘      │
│  Desk     Lamp     Mug          │
│  49       39       19           │
├────────────────────────────────┤
│ [  Add to bag  ]   199         │
└────────────────────────────────┘
```

## 4. Компоненты

❶ Шапка `#D9E4F5`, три круглые кнопки слева, имя `Aero` гротеском.
❷ Поиск: пилюля `#FFFFFF` с внутренней светлой линией, иконка лупы.
❸ Три плитки: изображение заменено пиксельным силуэтом, скругление 8 px.
❹ Бейдж цены: пилюля `#FF66CC` с белым текстом.
❺ Кнопка `Add to bag`: пилюля `#4A90D9` с глянцевой верхней половиной.

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон кадра | `#FFFFFF` | — |
| Поверхность | `#F0F0F0` | — |
| Шапка | `#D9E4F5` | — |
| Текст | `#333333` | 12,6:1 |
| Акцент кнопки | `#4A90D9` | 3,3:1 — только заливка |
| Акцент бейджа | `#FF66CC` | 2,9:1 — только заливка |
| Светлая линия | `#FFFFFF` | — |

Оба акцента работают только как заливка. Текст на них — белый, 3,3:1 и 2,9:1,
что ниже нормы для текста. Поэтому текст на акцентах набран крупно и полужирно,
и в тексте статьи это отдельно проговаривается как типичная слабость Y2K.

## 6. Шрифты

Сглаженный гротеск в духе Inter, три размера: 13, 17, 22 px. Полужирный только
на цене и кнопке.

## 7. Ретро-маркеры

→ радиус 6–8 px у контролов;
→ внутренняя светлая линия 1 px по верхней кромке;
→ глянцевая верхняя половина только у одной кнопки;
→ три круглые кнопки окна;
→ ни одной жёсткой тени: только мягкая 0 8 16 −6 при 10%.

Мягкая тень здесь разрешена: тип Y2K её и использует.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Шапка | `Aero` |
| Поиск | `Search` |
| Товар 1 | `Desk` `49` |
| Товар 2 | `Lamp` `39` |
| Товар 3 | `Mug` `19` |
| Кнопка | `Add to bag` |
| Итог | `199` |

Семь строк. Для лимита 4–6 много, поэтому:

**Читаемыми остаются:** `Aero`, `Search`, `Desk 49`, `Add to bag`, `199`.
`Lamp 39` и `Mug 19` уходят в серые полоски.

Проверка арифметики: 49 + 39 + 19 = 107, а не 199. Если показывать сумму, она
обязана сходиться. Поэтому `199` — это не сумма трёх плиток, а сумма корзины
из четырёх товаров, три из которых видны. Это надо либо объяснить в тексте,
либо убрать цифру.

**Решение: убираю `199` из кадра**, оставляю кнопку без суммы. Сумма корзины
в кадре не нужна, а несходящееся число — брак приёмки.

Итоговый набор: `Aero`, `Search`, `Desk 49`, `Add to bag`. Четыре строки, ровно
на нижней границе лимита.

## 9. Промпт

```
Straight-on orthographic screenshot of an online shop window in the early 2000s Aqua and Y2K style, 3:4, 1536x2048 pixels, straight-on, no perspective, no device frame.

Background: pure white #FFFFFF.

Subject: one window centred, 88% of the frame width, surface #F0F0F0, 8 pixel corner radius, one thin #C0C0C0 outline, one soft shadow falling 8 pixels down and 16 pixels wide at 10% opacity.

Title bar: #D9E4F5 band, 9% of the window height, with three round buttons at the left, 12 pixels across, filled #FF66CC, #C0C0C0 and #4A90D9 in that order, each with a 1 pixel white highlight along its top. At the right, the word "Aero" in a smooth grotesque at 17 pixels, weight 600, colour #333333. One 1 pixel white inner highlight line runs the full width just under the title bar.

Search row: a white pill 10% of the height, 20 pixel radius, with a 1 pixel #D9E4F5 inner outline, the placeholder "Search" at the left in 13 pixel #8A8A8A grotesque, and a small magnifier glyph at the right in #4A90D9.

Product row: three tiles side by side, each 28% of the window width, 8 pixel radius, filled #FFFFFF with a 1 pixel #E4E4E8 outline and a soft 6 pixel shadow. Inside each tile, a simple plain silhouette in #C8CCD4 instead of a photo: a desk, a lamp, a mug. Under each tile one product name in 13 pixel #333333 grotesque, and under the name one price in 13 pixel #333333 grotesque: "Desk" and "49", "Lamp" and "39", "Mug" and "19".

Bottom row: one pill button 46% of the window width, 24 pixel radius, filled #4A90D9, with a glossy lighter band across its top half at 25% white and the label "Add to bag" in white at 15 pixels, weight 600. No price or total anywhere in the frame.

Material: matte and untextured, with one glossy accent only on the button, one soft shadow per tile, no glass blur, no frosted panels, no gradient mesh.

Palette strictly: #FFFFFF, #F0F0F0, #D9E4F5, #C0C0C0, #E4E4E8, #C8CCD4, #8A8A8A, #333333, #4A90D9, #FF66CC. No other colours.

Avoid: garbled text, lorem ipsum, extra tiles or buttons not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, any basket total, purple, indigo, violet, glass blur, gradient mesh, photographs of real products, shopping cart icons, star ratings, dark background.
```

## 10. Чек-лист приёмки

→ ровно четыре читаемые единицы;
→ ни одной суммы или итога в кадре;
→ глянец только на кнопке;
→ три круглые кнопки в правильном порядке: розовая, серая, синяя;
→ ни одного фото товара, только силуэты;
→ текст на акцентах крупный и полужирный;
→ на 288 px читаются `Aero`, `Search`, `Desk 49`, кнопка.
