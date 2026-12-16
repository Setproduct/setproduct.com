# Кадр 05: одна кнопка, пять слоёв

| Поле | Значение |
|---|---|
| № | 05 |
| Раздел | Anatomy of a tactile surface |
| Формат | 1:1, плавающий справа |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/05-anatomy-five-layers.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/05-anatomy-five-layers.png` |
| Alt | one tactile button split into five stacked layers of base, texture, light, edge and shadow |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Взрывная схема (exploded view): одна кнопка разобрана на пять прозрачных пластин,
висящих одна над другой в изометрии. Каждая пластина подписана. Справа внизу —
собранная кнопка. Кадр служит картой для текста раздела, где каждый слой разобран
отдельным пунктом ❶–❺.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_calculator_image.jpg` — клавиша калькулятора: база, лёгкий градиент,
светлая кромка сверху, тень снизу.

→ `refs/ipad2012-more_notes_image.jpg` — бумажная текстура поверх базового цвета.

→ Apple HIG, Materials (developer.apple.com/design/human-interface-guidelines/materials) —
современный взгляд на слои материала.

## 3. Сетка

```
┌──────────────────────────┐
│   ▱ Shadow               │
│     ▱ Edge               │
│       ▱ Light            │
│         ▱ Texture        │
│           ▱ Base         │
│                 [ Play ] │
└──────────────────────────┘
```

Пять пластин по диагонали из левого верхнего угла, расстояние между ними равное.
Подписи слева от каждой пластины. Собранная кнопка в правом нижнем углу.

## 4. Компоненты

❶ Base — плоская скруглённая плашка зелёного цвета.

❷ Texture — та же форма с мелким зерном, полупрозрачная.

❸ Light — вертикальный градиент от светлого к прозрачному.

❹ Edge — только контур: светлая линия сверху, тёмная снизу.

❺ Shadow — мягкое пятно тени под формой.

❻ Собранная кнопка со словом `Play` вдавленным текстом.

Материалов нет: кадр схематический, один пластик кнопки.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F6F3EE` |
| База кнопки | `#2F9E6E` |
| Свет | `#FFFFFF` 40% → 0% |
| Кромка светлая | `#7FD1A8` |
| Кромка тёмная | `#1E6B49` |
| Тень | `#1F1F1F` 25% |
| Подписи | `#1F1F1F` |

Зелёный `#2F9E6E` совпадает с обложкой, это сквозной цвет кнопки по статье.

## 6. Шрифты

Подписи слоёв полужирным гротеском. `Play` на кнопке тем же гротеском, белым.

## 7. Маркеры стиля

→ все пять пластин одинаковой формы и размера;

→ кромка показана как отдельный слой, это главный урок кадра;

→ тень короткая, 2–3 px на собранной кнопке.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Слой 1 | `Base` |
| Слой 2 | `Texture` |
| Слой 3 | `Light` |
| Слой 4 | `Edge` |
| Слой 5 | `Shadow` |
| Кнопка | `Play` |

6 строк по 1 слову. Лимит плавающего кадра соблюдён. Число `3:1` из мастер-плана
вынесено в текст раздела: в схему не помещается без перегруза.

## 9. Промпт

```
Square 1:1 exploded-view diagram, 2048x2048 pixels, on a warm off-white background #F6F3EE.

One rounded rectangular button is separated into five thin floating layers stacked diagonally in isometric view, from the bottom right towards the top left, with equal gaps between them. All five layers have the exact same rounded shape and size.

Layer 1 at the bottom, labelled "Base": a flat solid green plate #2F9E6E.
Layer 2, labelled "Texture": a semi-transparent plate with fine grain noise.
Layer 3, labelled "Light": a vertical gradient from white at 40% opacity at the top to fully transparent at the bottom.
Layer 4, labelled "Edge": only an outline, a thin light green line #7FD1A8 along the top edge and a thin dark green line #1E6B49 along the bottom edge, the inside empty.
Layer 5 at the top, labelled "Shadow": a soft dark shadow shape #1F1F1F at 25% opacity.

Each label sits to the left of its layer in a dark semibold sans serif #1F1F1F, with a thin hairline leader line.

In the bottom right corner the assembled button: green #2F9E6E with subtle grain, a soft top highlight, a 1 px light top edge, a 1 px dark bottom edge, a tight 2 to 3 px shadow below, and the word "Play" in white, slightly debossed.

Clean, precise, soft studio light, no perspective distortion beyond the isometric stack.

Avoid: garbled text, extra layers, numbers, arrows other than leader lines, purple, indigo, violet, neon, glass, blur backgrounds, brand logos, hands, cursor.
```

## 10. Чек-лист приёмки

→ ровно пять пластин одной формы;

→ подписи в правильном порядке снизу вверх: Base, Texture, Light, Edge, Shadow;

→ слой Edge показан только контуром;

→ на собранной кнопке слово `Play` без опечаток.
