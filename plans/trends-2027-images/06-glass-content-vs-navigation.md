# Кадр 06: стекло под текстом и стекло в навигации

| Поле | Значение |
|---|---|
| Раздел | Visual language, стекло |
| Формат | 3:2, на всю колонку |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/ui-design-trends/glass-content-vs-navigation.webp` |
| Alt | Recipe app with glass behind text beside glass used only for navigation |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленные рецепты, галета с помидорами. Слева список продуктов лежит на прозрачной плашке поверх фото, и его трудно прочесть. Справа тот же список на плотном кремовом фоне, а стекло осталось только у панели внизу. Содержание одинаковое, разница лишь в месте стекла.

## 2. Образцы

→ [Mela](https://apps.apple.com/us/app/mela-recipe-manager/id1548466041): томатный цвет, засечки в заголовке, порции.

→ [Paprika 4](https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868): список продуктов как рабочая часть экрана.

→ [Apple HIG, Materials](https://developer.apple.com/design/human-interface-guidelines/materials): правило: стекло не для слоя содержания.

## 3. Сетка

```
┌──────────────────┬────────────────────┐
│ Glass under text │ Glass on navigation│
│ ┌──────────────┐ │ ┌──────────────┐   │
│ │ фото на всё  │ │ │ фото         │   │
│ │ ░список░     │ │ │ список       │   │
│ │ ░на стекле░  │ │ │ на кремовом  │   │
│ │ [панель]     │ │ │ [стекл.панель]   │
│ └──────────────┘ │ └──────────────┘   │
└──────────────────┴────────────────────┘
```

## 4. Компоненты

❶ Подписи над экранами.

❷ Левый экран: фото на весь фон, список на светлом стекле.

❸ Правый экран: фото в верхней трети, список на плотном фоне.

❹ Панель из двух вкладок: слева плотная, справа стеклянная.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Кремовый | `#FFF6E9` |
| Томатный | `#C8321F` |
| Текст | `#2B1A14` |

| Пара | Контраст |
|---|---|
| `#2B1A14` на `#FFF6E9` | 15,56:1 |
| `#FFFFFF` на `#C8321F` | 5,34:1 |
| `#C8321F` на `#FFF6E9` | 4,99:1 |

## 6. Шрифты

Заголовок рецепта с засечками 64 px, список гротеском 40 px, подписи над экранами 40 px.

## 7. Признаки тренда

→ левый экран: белый текст на светлом стекле, размытие 12 px, контраст заметно ниже 3:1, буквы при этом целые

→ правый экран: стекло только у капсулы, размытие 24 px

→ экраны одинакового размера, радиус 48 px

→ над плохим экраном крестик, над хорошим галочка, оба 40 px

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Glass under text` |
| 2 | `Glass on navigation` |
| 3 | `Tomato galette` |
| 4 | `Serves 4` |
| 5 | `250 g flour` |
| 6 | `125 g butter` |
| 7 | `600 g tomatoes` |
| 8 | `Recipes` |
| 9 | `List` |

Строк на кадре с учётом повторов: 16, лимит 20.

Пропорции реальны: 250 г муки и 125 г масла дают песочное тесто 2:1. Список в обеих половинах совпадает.

## 9. Промпт

```
Straight-on orthographic comparison of two mobile app screens side by side, 3:2, 2048x1365 pixels, no phone hardware, screens shown as rounded rectangles.

Background: pure white #FFFFFF. Two screens of equal size, each 640 by 1130 pixels, corner radius 48 pixels, thin grey outline.

Above the left screen a small dark cross icon and the label "Glass under text". Above the right screen a small dark check icon and the label "Glass on navigation". Labels at 40 pixels, dark brown #2B1A14.

Both screens show the same recipe with the same strings: the title "Tomato galette" in a warm serif at 64 pixels, the line "Serves 4", and three ingredient rows: "250 g flour", "125 g butter", "600 g tomatoes" at 40 pixels.

Left screen, the bad example: a busy close-up photograph of sliced tomatoes fills the whole screen. The title and the ingredient rows are white and sit on a pale translucent glass sheet with a weak 12 pixel blur, so red and white tomato shapes show through and the text is hard to read. Letters stay correctly spelled. A solid cream tab bar at the bottom with "Recipes" and "List".

Right screen, the good example: the photograph of a baked tomato galette fills only the top third. Below it a solid cream #FFF6E9 surface holds the title in tomato red #C8321F and the ingredient rows in dark brown, high contrast. Only the bottom tab bar is glass: a floating capsule with 24 pixel blur and a bright 2 pixel top edge, holding "Recipes" and "List" in dark brown.

Light: warm kitchen daylight in the photographs, neutral outside.

Palette: #FFFFFF, #FFF6E9, #C8321F, #2B1A14. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ тексты двух экранов одинаковы

→ слева список трудно читать, но слова без ошибок

→ справа стекло только у панели

→ 16 строк с повторами

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1365
