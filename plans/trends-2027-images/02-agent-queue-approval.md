# Кадр 02: очередь агентов, один ждёт человека

| Поле | Значение |
|---|---|
| Раздел | AI interfaces, агенты |
| Формат | 16:9, на всю колонку |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/ui-design-trends/agent-queue-approval.webp` |
| Alt | Logistics agent queue with one task waiting for human approval |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленная логистическая платформа **Quayline**. Четыре задачи агентов, одна остановлена: порт закрыт, агент предлагает другой рейс и просит разрешения на доплату. Видны четыре вещи, о которых говорит раздел: статус, причина, цена решения и срок отмены.

## 2. Образцы

→ [Linear changelog](https://linear.app/changelog): список параллельных агентов, видно, кому нужно внимание.

→ [project44](https://www.project44.com/): агенты разбирают исключения в перевозках.

→ [Flexport](https://www.flexport.com/): словарь отгрузок и таможни.

## 3. Сетка

```
┌───────────────────────────────────────┐
│ Quayline   Agents        ● 1 needs you │
├───────────────────┬───────────────────┤
│▌Rebook SHP 4471   │ Port closed 14 Jan│
│ Customs form 4468 │ New sailing 17 Jan│
│ Track delay 4465  │ Extra cost $640   │
│ Invoice check 4460│ [Approve][Decline]│
│                   │ Undo until 18:00  │
└───────────────────┴───────────────────┘
```

## 4. Компоненты

❶ Верхняя полоса: бренд, раздел, оранжевый счётчик.

❷ Список из четырёх задач со статусами, первая выделена.

❸ Панель решения: причина, замена, цена.

❹ Две кнопки и срок отмены под ними.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#ECEEF0` |
| Панели | `#FFFFFF` |
| Оранжевый | `#C2410C` |
| Текст | `#1B1F23` |
| Вторичный текст | `#565E66` |

| Пара | Контраст |
|---|---|
| `#1B1F23` на `#FFFFFF` | 16,58:1 |
| `#FFFFFF` на `#C2410C` | 5,18:1 |
| `#565E66` на `#FFFFFF` | 6,59:1 |

## 6. Шрифты

Гротеск с табличными цифрами: строки 38 px, статусы 30 px, факты решения 46 px.

## 7. Признаки тренда

→ выделенная строка: полоса слева 8 px, оранжевая

→ счётчик внимания: таблетка 64 px высотой

→ остальные статусы серые, цвет только у ожидания

→ кнопки 96 px высотой

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Quayline` |
| 2 | `Agents` |
| 3 | `1 needs you` |
| 4 | `Rebook SHP 4471` |
| 5 | `Waiting` |
| 6 | `Customs form 4468` |
| 7 | `Running` |
| 8 | `Track delay 4465` |
| 9 | `Running` |
| 10 | `Invoice check 4460` |
| 11 | `Done` |
| 12 | `Port closed 14 Jan` |
| 13 | `New sailing 17 Jan` |
| 14 | `Extra cost $640` |
| 15 | `Approve` |
| 16 | `Decline` |
| 17 | `Undo until 18:00` |

Строк на кадре: 17, лимит 20.

Ожидающих задач одна, счётчик `1 needs you`. Новый рейс 17 января позже закрытия порта 14 января. Номера задач идут по убыванию, новые сверху.

## 9. Промпт

```
Straight-on orthographic screenshot of a desktop logistics web app, 16:9, 2048x1152 pixels, no perspective, no browser chrome, no device frame.

Background: light grey #ECEEF0. White panels #FFFFFF with 16 pixel corner radius.

Top bar, full width, 130 pixels tall: the wordmark "Quayline" in bold dark #1B1F23 at the left, the section name "Agents" next to it, and at the right a solid burnt orange #C2410C pill 64 pixels tall with white text "1 needs you".

Left panel, 55 percent of the width, a list of four rows, each 200 pixels tall, title at 38 pixels at the left and status at 30 pixels at the right:
Row 1, selected, with an 8 pixel #C2410C bar on its left edge: "Rebook SHP 4471" and the status "Waiting" in burnt orange.
Row 2: "Customs form 4468" and "Running" in grey #565E66.
Row 3: "Track delay 4465" and "Running" in grey.
Row 4: "Invoice check 4460" and "Done" in grey.

Right panel, 41 percent of the width, the decision for the selected row, three facts stacked with generous space, 46 pixels, each with a simple line icon: "Port closed 14 Jan", "New sailing 17 Jan", "Extra cost $640".
Under them two buttons 96 pixels tall in one row: "Approve" solid #C2410C with white text, "Decline" outlined in dark grey.
Under the buttons one small line "Undo until 18:00" in grey at 30 pixels.

Light: even daylight interface, very soft panel shadows.

Palette: #ECEEF0, #FFFFFF, #C2410C, #1B1F23, #565E66. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ четыре строки, ждёт ровно одна

→ оранжевый только у ожидания и кнопки Approve

→ видны причина, замена и цена

→ строка `Undo until 18:00` на месте

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
