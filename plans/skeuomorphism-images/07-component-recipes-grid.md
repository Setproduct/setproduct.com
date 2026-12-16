# Кадр 06: шесть компонентов в одной дозе

| Поле | Значение |
|---|---|
| № | 06 |
| Раздел | Component recipes |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/06-component-recipes-grid.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/06-component-recipes-grid.png` |
| Alt | six tactile interface components on light cards, button, toggle, slider, input, card and tab bar |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Шесть карточек 3×2, в каждой один компонент в «умеренной» тактильной дозе:
кромка, свет и короткая тень, без кожи и дерева. Под компонентом подпись с его
названием. Это витрина к рецептам раздела, где у каждого компонента свой абзац.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_calculator_image.jpg` — выпуклая клавиша.

→ `refs/ipad2012-more_clock_image.jpg` — тумблеры и переключатели эпохи iOS 6.

→ Apple Newsroom, Liquid Glass (www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/) —
современная доза: свет и кромка без текстур.

## 3. Сетка

```
┌────────────┬────────────┬────────────┐
│  [ Save ]  │   (●──)    │  ──●────   │
│  Button    │  Toggle    │  Slider    │
├────────────┼────────────┼────────────┤
│ [ email  ] │ ┌────────┐ │ ◉  ○  ○  ○ │
│  Input     │ │  Card  │ │  Tab bar   │
└────────────┴────────────┴────────────┘
```

Шесть карточек одного размера, зазор 3% ширины. Компонент по центру карточки.
Подпись под ним.

## 4. Компоненты

❶ Button: зелёная кнопка `Save`.

❷ Toggle: тумблер во включённом состоянии, ручка с кромкой.

❸ Slider: дорожка вдавлена, ручка выпуклая, над ручкой значение `72%`.

❹ Input: вдавленное поле с плейсхолдером `Email address`.

❺ Card: приподнятая карточка с заголовком `Weekly plan` и строкой `3 tasks left`.

❻ Tab bar: четыре иконки, активная вдавлена, подписи `Home`, `Search`, `Saved`, `Profile`.

Материал один: матовый пластик. Никаких кожи, дерева, металла.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#F6F3EE` |
| Карточки | `#FFFFFF` |
| Акцент | `#2F9E6E` |
| Вдавленные поверхности | `#ECE7DF` |
| Кромка светлая | `#FFFFFF` |
| Кромка тёмная | `#D3CCC1` |
| Текст | `#1F1F1F` |
| Плейсхолдер | `#8A8379` |

## 6. Шрифты

Гротеск средней жирности для подписей и текста внутри компонентов.

## 7. Маркеры стиля

→ выпуклое и вдавленное различаются направлением кромки;

→ все тени короткие, одного направления, свет сверху;

→ зелёный только на активных элементах.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Кнопка | `Save` |
| Подпись 1 | `Button` |
| Подпись 2 | `Toggle` |
| Значение слайдера | `72%` |
| Подпись 3 | `Slider` |
| Плейсхолдер | `Email address` |
| Подпись 4 | `Input` |
| Заголовок карточки | `Weekly plan` |
| Строка карточки | `3 tasks left` |
| Подпись 5 | `Card` |
| Таб 1 | `Home` |
| Таб 2 | `Search` |
| Таб 3 | `Saved` |
| Таб 4 | `Profile` |
| Подпись 6 | `Tab bar` |

15 строк до 3 слов. Лимит полноширинного кадра соблюдён.

## 9. Промпт

```
A clean 16:9 UI component sheet, 2048x1152 pixels, on a warm off-white background #F6F3EE. Six equal white cards #FFFFFF in a 3 by 2 grid with even gaps, each card with soft rounded corners and a faint shadow. One tactile component centred in each card, and a caption below it in dark #1F1F1F semibold sans serif.

Tactile style for every component: matte plastic, light from the top, a 1 px white highlight on the top edge of raised parts, a 1 px warm grey line #D3CCC1 on their bottom edge, short 2 to 3 px shadows. Recessed parts #ECE7DF have the reverse: dark inner edge at the top, light at the bottom. Accent colour green #2F9E6E only on active elements.

Card 1: a raised green button with the white label "Save". Caption "Button".
Card 2: a toggle switch in the on state, green track, raised white knob with an edge highlight. Caption "Toggle".
Card 3: a recessed horizontal slider track, green fill to about 72%, a raised round knob, a small tooltip above the knob reading "72%". Caption "Slider".
Card 4: a recessed text field with the grey placeholder "Email address" #8A8379. Caption "Input".
Card 5: a small raised card with the title "Weekly plan" and the line "3 tasks left". Caption "Card".
Card 6: a tab bar with four simple line icons and labels "Home", "Search", "Saved", "Profile"; the "Home" tab is pressed in and green. Caption "Tab bar".

Only one material: matte plastic. Crisp, flat-on view, high legibility.

Avoid: garbled text, misspelled labels, leather, wood, metal, glass, blur, gradients in the background, purple, indigo, violet, neon, brand logos, device frames, extra components.
```

## 10. Чек-лист приёмки

→ шесть карточек, шесть подписей без опечаток;

→ `72%` над ручкой слайдера;

→ активный таб `Home` вдавлен;

→ нет кожи, дерева и металла.
