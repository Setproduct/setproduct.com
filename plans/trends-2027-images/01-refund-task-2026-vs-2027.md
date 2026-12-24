# Кадр 01: один возврат: форма 2026 и агент 2027

| Поле | Значение |
|---|---|
| Раздел | The 2027 trend scorecard |
| Формат | 16:9, на всю колонку |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/ui-design-trends/refund-task-2026-vs-2027.webp` |
| Alt | The same refund task as a 2026 form and a 2027 agent |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленный магазин посуды и текстиля **Fernwell**. Сотрудник поддержки возвращает деньги за фартук из заказа 20418. Слева он сам заполняет поля. Справа просит агента, тот находит заказ и предлагает возврат, а решение остаётся за человеком. Данные в двух половинах одинаковые, меняется только способ работы.

## 2. Образцы

→ [Gorgias](https://gorgias.com): заказ и действия с ним прямо внутри диалога.

→ [Intercom Fin](https://www.intercom.com/help/en/articles/7120684-fin-ai-agent-explained): агент выполняет процедуру по шагам.

→ [Stripe, возвраты](https://docs.stripe.com/refunds): возврат идёт на исходный способ оплаты, поэтому в карточке указана карта.

## 3. Сетка

```
┌──────────────────┬────────────────────┐
│ 2026             │ 2027               │
│ Refund order …   │   Refund the apron │
│ Item   [      ]  │ ✓ Order 20418 found│
│ Reason [      ]  │ ✓ Paid by card 4417│
│ Amount [      ]  │ ┌ Refund $38.00 ──┐│
│ [Submit refund]  │ │[Approve] [Edit] ││
└──────────────────┴────────────────────┘
```

## 4. Компоненты

❶ Слева панель формы: три подписанных поля и кнопка.

❷ Справа панель диалога: реплика человека, два выполненных шага с галочками.

❸ Карточка решения: сумма, причина, две кнопки.

❹ Метки 2026 и 2027 над панелями, одинаковый кегль.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Панели | `#F3F7F4` |
| Зелёный | `#1E7A4C` |
| Текст | `#17211B` |
| Линии | `#C9D6CE` |

| Пара | Контраст |
|---|---|
| `#17211B` на `#FFFFFF` | 16,54:1 |
| `#FFFFFF` на `#1E7A4C` | 5,33:1 |
| `#1E7A4C` на `#F3F7F4` | 4,93:1 |

## 6. Шрифты

Гротеск: метки 44 px, заголовок и сумма 48 px, строки 34 px, подписи полей 28 px.

## 7. Признаки тренда

→ поля слева: высота 84 px, рамка 2 px, радиус 10 px

→ карточка агента: рамка 3 px зелёная, радиус 20 px

→ галочки шагов 32 px

→ обе панели одного размера, зазор 64 px

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `2026` |
| 2 | `Refund order 20418` |
| 3 | `Item` |
| 4 | `Linen apron` |
| 5 | `Reason` |
| 6 | `Wrong size` |
| 7 | `Amount` |
| 8 | `$38.00` |
| 9 | `Submit refund` |
| 10 | `2027` |
| 11 | `Refund the apron` |
| 12 | `Order 20418 found` |
| 13 | `Paid by card 4417` |
| 14 | `Refund $38.00` |
| 15 | `Reason: wrong size` |
| 16 | `Approve refund` |
| 17 | `Edit` |

Строк на кадре: 17, лимит 20.

Номер заказа 20418, товар, причина и сумма $38.00 совпадают слева и справа.

## 9. Промпт

```
Straight-on orthographic screenshot comparison of two web app panels side by side, 16:9, 2048x1152 pixels, no perspective, no device frame.

Background: pure white #FFFFFF. Two panels of equal size, each 900 by 900 pixels, 64 pixels apart, surface #F3F7F4, corner radius 24 pixels.

Above the left panel the label "2026", above the right panel the label "2027", both in dark #17211B grotesque at 44 pixels, bold.

Left panel, an ordinary support form, top to bottom:
Heading "Refund order 20418" at 48 pixels.
Field label "Item" and an input holding "Linen apron".
Field label "Reason" and an input holding "Wrong size".
Field label "Amount" and an input holding "$38.00".
Inputs are white, 84 pixels tall, 2 pixel #C9D6CE border, 10 pixel radius, text at 34 pixels.
One solid green #1E7A4C button "Submit refund" with white text.

Right panel, a support agent conversation, top to bottom:
A right-aligned white message bubble "Refund the apron".
Two finished steps, each with a 32 pixel green check mark: "Order 20418 found" and "Paid by card 4417".
One white card with a 3 pixel green #1E7A4C border and 20 pixel radius. Inside it "Refund $38.00" at 48 pixels bold, then "Reason: wrong size" at 34 pixels, then two buttons in one row: "Approve refund" solid green with white text, "Edit" outlined.

Light: even, no shadows except one very soft shadow under the white card.

Palette: #FFFFFF, #F3F7F4, #1E7A4C, #17211B, #C9D6CE. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ 17 строк, все дословно

→ сумма $38.00 одинакова в двух половинах

→ справа ровно два шага и одна карточка

→ панели одного размера

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
