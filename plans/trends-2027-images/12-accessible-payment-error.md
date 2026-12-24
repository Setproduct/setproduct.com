# Кадр 12: ошибка, которую понятно как исправить

| Поле | Значение |
|---|---|
| Раздел | Structure and control, доступность |
| Формат | 3:4, справа с обтеканием, 40% колонки |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/ui-design-trends/accessible-payment-error.webp` |
| Alt | Utility payment form with high contrast and a clear error message |
| Модель | nano-banana-2-1, resolution 2K |

Рядом с этой картинкой нужно не меньше **140 слов** текста. Смотреть её надо в ширине 288 px, без увеличения.

## 1. Сценарий

Оплата счёта за воду. В номере карты двенадцать цифр вместо шестнадцати. Ошибка говорит, что сделать, стоит у самого поля и отмечена иконкой и рамкой, а не одним цветом. Введённые цифры остались на месте.

## 2. Образцы

→ [GOV.UK, error message](https://design-system.service.gov.uk/components/error-message/): объяснить, что не так и как исправить; сообщение у поля.

→ [GOV.UK, payment card details](https://design-system.service.gov.uk/patterns/payment-card-details/): подписи полей карты.

→ [Octopus Energy](https://apps.apple.com/us/app/octopus-energy/id1093452209): счёт за коммунальные услуги в мобильном приложении.

## 3. Сетка

```
┌──────────────────────┐
│ Water bill           │
│                      │
│ Card number          │
│ (!) Add 4 digits     │
│ ┏━━━━━━━━━━━━━━━━━━┓ │
│ ┃ 4000 0012 3456   ┃ │
│ ┗━━━━━━━━━━━━━━━━━━┛ │
│ [    Pay £64.20    ] │
└──────────────────────┘
```

## 4. Компоненты

❶ Заголовок счёта.

❷ Подпись поля и ошибка с иконкой.

❸ Поле с толстой красной рамкой и сохранённым вводом.

❹ Кнопка с суммой.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Тёмно-синий | `#0B2545` |
| Красный | `#B3141D` |
| Текст | `#0B1B2E` |

| Пара | Контраст |
|---|---|
| `#0B1B2E` на `#FFFFFF` | 17,35:1 |
| `#B3141D` на `#FFFFFF` | 6,92:1 |
| `#FFFFFF` на `#0B2545` | 15,39:1 |

## 6. Шрифты

Гротеск: заголовок 170 px, остальное 100–120 px. При 288 px это 32 и 19–22 px.

## 7. Признаки тренда

→ рамка ошибки 20 px, в 288 px это почти 4 px

→ иконка с восклицательным знаком рядом с текстом

→ красная полоса слева от группы поля, 20 px

→ кнопка 240 px высотой

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Water bill` |
| 2 | `Card number` |
| 3 | `Add 4 digits` |
| 4 | `4000 0012 3456` |
| 5 | `Pay £64.20` |

Строк на кадре: 5, лимит 6.

В поле 12 цифр, в карте 16, не хватает ровно четырёх. Пять строк при лимите шесть.

## 9. Промпт

```
Straight-on orthographic crop of a mobile payment form, 3:4, 1536x2048 pixels, no phone frame, no status bar.

Background: pure white #FFFFFF.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 100 pixels.

Top to bottom, left aligned, 110 pixel side margins:
Heading "Water bill" in bold dark navy #0B1B2E at 170 pixels.
A field group with a solid red #B3141D vertical bar 20 pixels wide along its left side. Inside the group: the label "Card number" in bold navy at 110 pixels; under it a round red icon with a white exclamation mark followed by the message "Add 4 digits" in bold red at 110 pixels; under it a white input 230 pixels tall with a 20 pixel red border and square corners, holding "4000 0012 3456" in navy at 120 pixels, with a text cursor after the last digit.
One full width button 240 pixels tall, solid navy #0B2545, white bold text "Pay £64.20" at 120 pixels.

Nothing else: no card logos, no lock icon, no small print.

Light: even, no shadows.

Palette: #FFFFFF, #0B2545, #B3141D, #0B1B2E. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ в поле ровно 12 цифр: 4000 0012 3456

→ у ошибки есть иконка, рамка и текст

→ нет логотипов платёжных систем

→ пять строк

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 1536×2048
