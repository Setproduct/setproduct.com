# Кадр 03: карточка рейса внутри чата

| Поле | Значение |
|---|---|
| Раздел | AI interfaces, generative UI |
| Формат | 3:4, справа с обтеканием, 40% колонки |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/ui-design-trends/generated-flight-card.webp` |
| Alt | Chat reply with a generated flight card and two action buttons |
| Модель | nano-banana-2-1, resolution 2K |

Рядом с этой картинкой нужно не меньше **140 слов** текста. Смотреть её надо в ширине 288 px, без увеличения.

## 1. Сценарий

Вымышленный помощник в поездках. Человек пишет «Lisbon, Friday», ответ приходит готовой карточкой с двумя действиями. Бренда на экране нет: лимит в шесть строк важнее.

## 2. Образцы

→ [KAYAK](https://apps.apple.com/us/app/kayak-flights-hotels-cars/id305204535): белая карточка: время, коды аэропортов, цена справа.

→ [OpenAI, правила интерфейса в чате](https://developers.openai.com/plugins/concepts/ui-guidelines): до двух действий внизу карточки, без вкладок внутри.

→ [Flighty](https://apps.apple.com/us/app/flighty-live-flight-tracker/id1358823008): крупная пара кодов как главный элемент.

## 3. Сетка

```
┌──────────────────────┐
│      (Lisbon, Friday)│
│ ┌──────────────────┐ │
│ │ LHR ───✈─── LIS  │ │
│ │ 08:15 to 11:00   │ │
│ │ £129             │ │
│ │ [ Book ] [Seats] │ │
│ └──────────────────┘ │
└──────────────────────┘
```

## 4. Компоненты

❶ Реплика человека справа.

❷ Карточка: пара кодов с линией маршрута.

❸ Время и цена.

❹ Две кнопки в ряд.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#EFE6D6` |
| Карточка | `#FFFFFF` |
| Морской синий | `#12395B` |
| Текст | `#12263A` |

| Пара | Контраст |
|---|---|
| `#12263A` на `#FFFFFF` | 15,40:1 |
| `#FFFFFF` на `#12395B` | 11,92:1 |
| `#12263A` на `#EFE6D6` | 12,43:1 |

## 6. Шрифты

Гротеск: коды 170 px, цена 150 px, остальное не мельче 90 px. При ширине 288 px это 32, 28 и 17 px.

## 7. Признаки тренда

→ карточка занимает 88% ширины, радиус 56 px

→ линия маршрута 16 px, в 288 px это 3 px

→ кнопки 190 px высотой

→ двух кнопок достаточно, третьей нет

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Lisbon, Friday` |
| 2 | `LHR LIS` |
| 3 | `08:15 to 11:00` |
| 4 | `£129` |
| 5 | `Book` |
| 6 | `Seats` |

Строк на кадре: 6, лимит 6.

Лондон и Лиссабон в одном часовом поясе. 08:15 → 11:00 = 2 ч 45 мин, правдоподобно для этого маршрута.

## 9. Промпт

```
Straight-on orthographic crop of a mobile chat interface, 3:4, 1536x2048 pixels, no phone frame, no status bar, no keyboard.

Background: warm sand #EFE6D6, plain.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 90 pixels.

Top right: one chat bubble in navy #12395B, corner radius 56 pixels, white text "Lisbon, Friday" at 96 pixels.

Below it one large white card, 88 percent of the frame width, corner radius 56 pixels, one very soft shadow. Inside the card, top to bottom:
Two airport codes at 170 pixels, bold, navy: "LHR" at the left and "LIS" at the right, joined by a 16 pixel thick navy line with one simple solid plane icon in its middle.
The line "08:15 to 11:00" at 96 pixels.
The price "£129" at 150 pixels, bold.
Two buttons 190 pixels tall in one row, equal width: "Book" solid navy with white text at 96 pixels, "Seats" outlined with an 8 pixel navy border.

Nothing else on the card: no airline name, no tabs, no small print.

Palette: #EFE6D6, #FFFFFF, #12395B, #12263A. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ шесть строк, не больше

→ две кнопки

→ нет названия авиакомпании

→ в 288 px читаются коды, время и цена

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 1536×2048
