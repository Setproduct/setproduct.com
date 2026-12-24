# Кадр 15: включить для десяти процентов и вернуть назад

| Поле | Значение |
|---|---|
| Раздел | How to adopt a trend without a redesign |
| Формат | 1:1, справа с обтеканием, 40% колонки |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/ui-design-trends/feature-flag-rollout.webp` |
| Alt | Feature flag panel with ten percent rollout and a rollback button |
| Модель | nano-banana-2-1, resolution 2K |

Рядом с этой картинкой нужно не меньше **100 слов** текста. Смотреть её надо в ширине 288 px, без увеличения.

## 1. Сценарий

Панель администратора: новая палитра команд включена для 10% пользователей, доля ошибок видна рядом, откат в одно нажатие. Три условия безопасного внедрения на одном экране.

## 2. Образцы

→ [PostHog, feature flags](https://posthog.com/docs/feature-flags/creating-feature-flags): процент раскатки и условия.

→ [LaunchDarkly, percentage rollouts](https://launchdarkly.com/docs/home/releases/percentage-rollouts): раскатка по долям.

→ [GitHub, палитра команд](https://github.blog/changelog/2026-12-01-a-rebuilt-command-palette-is-now-generally-available/): функция, которую долго держали в превью до общего доступа.

## 3. Сетка

```
┌──────────────────────┐
│ New palette     (●)  │
│                      │
│ 10% of users         │
│ ▓░░░░░░░░░           │
│ Errors 0.2%          │
│ [    Roll back     ] │
└──────────────────────┘
```

## 4. Компоненты

❶ Название функции и включённый переключатель.

❷ Доля пользователей и полоса на одну десятую.

❸ Доля ошибок.

❹ Кнопка отката с контуром.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#E9EFF6` |
| Карточка | `#FFFFFF` |
| Синий | `#0B62B8` |
| Дорожка | `#CBD9E8` |
| Текст | `#10202F` |

| Пара | Контраст |
|---|---|
| `#10202F` на `#FFFFFF` | 16,54:1 |
| `#0B62B8` на `#FFFFFF` | 6,08:1 |

## 6. Шрифты

Гротеск: 10% набрано 340 px, остальное 120–140 px. При 288 px это 48 и 17–20 px.

## 7. Признаки тренда

→ полоса 70 px высотой, заполнена ровно на 10%

→ переключатель 300 на 160 px, включён

→ кнопка 270 px высотой, рамка 16 px

→ карточка 90% кадра, радиус 72 px

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `New palette` |
| 2 | `10%` |
| 3 | `of users` |
| 4 | `Errors 0.2%` |
| 5 | `Roll back` |

Строк на кадре: 5, лимит 6.

Полоса заполнена на 10%, как и число. Пять строк при лимите шесть.

## 9. Промпт

```
Straight-on orthographic screenshot of one settings card in an admin panel, 1:1, 2048x2048 pixels, no perspective, no device frame.

Background: pale blue grey #E9EFF6. One white card centred, 90 percent of the frame, corner radius 72 pixels, one very soft shadow.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 120 pixels.

Inside the card, top to bottom, left aligned, 130 pixel padding:
First row: "New palette" in bold dark #10202F at 140 pixels, and at the right a large toggle switch 300 by 160 pixels, switched on, solid blue #0B62B8 with a white knob on its right side.
Second row: a giant "10%" in bold blue at 340 pixels with "of users" beside it at 130 pixels on the same baseline.
A horizontal progress bar 70 pixels tall across the card, track #CBD9E8, blue filled exactly one tenth from the left.
The line "Errors 0.2%" at 130 pixels.
One full width button 270 pixels tall, white with a 16 pixel blue border and rounded corners, a simple return arrow icon and the text "Roll back" in blue at 140 pixels.

Nothing else on the card.

Light: even, soft.

Palette: #E9EFF6, #FFFFFF, #0B62B8, #CBD9E8, #10202F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ полоса заполнена на одну десятую, не больше

→ переключатель включён

→ кнопка отката одна и заметна

→ пять строк, читаются в 288 px

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×2048
