# Кадр 11: одна почта на трёх ширинах

| Поле | Значение |
|---|---|
| Раздел | Structure and control, раскладки |
| Формат | 3:2, на всю колонку |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/ui-design-trends/adaptive-mail-three-widths.webp` |
| Alt | One mail app shown on phone, foldable and laptop screens |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленная почта. На телефоне один столбец, на складном экране список и письмо, на ноутбуке добавляются папки. Одно и то же письмо открыто на складном экране и на ноутбуке, так что видно, как столбцы появляются по мере роста ширины.

## 2. Образцы

→ [Android, canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts): схема list-detail для почты и чатов.

→ [iPhone Duo](https://www.apple.com/iphone-duo/): складной экран с двумя рабочими ширинами.

→ [Fastmail](https://apps.apple.com/us/app/fastmail-email-calendar/id931370077): список писем: отправитель, дата справа.

## 3. Сетка

```
┌───────────────────────────────────────┐
│ ┌────┐  ┌───────┬──────┐ ┌──┬───┬────┐│
│ │спис│  │список │письмо│ │па│спи│пись││
│ │ок  │  │       │      │ │пк│сок│мо  ││
│ └────┘  └───────┴──────┘ └──┴───┴────┘│
└───────────────────────────────────────┘
```

## 4. Компоненты

❶ Телефон: заголовок Inbox и три отправителя.

❷ Складной экран: тот же список и открытое письмо, сгиб между столбцами.

❸ Ноутбук: папки, список, письмо и кнопка ответа.

❹ Первая строка выделена на двух широких экранах.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F4F4F2` |
| Экраны | `#FFFFFF` |
| Коралловый | `#C93F2B` |
| Выделение | `#FCE4DF` |
| Текст | `#22201F` |

| Пара | Контраст |
|---|---|
| `#22201F` на `#FFFFFF` | 16,22:1 |
| `#FFFFFF` на `#C93F2B` | 4,97:1 |
| `#22201F` на `#FCE4DF` | 13,37:1 |

## 6. Шрифты

Гротеск: Inbox 40 px, отправители 32 px, тема письма 38 px.

## 7. Признаки тренда

→ сгиб проходит по зазору между столбцами и ничего не режет

→ ширина списка на складном экране и ноутбуке одинаковая

→ рамки устройств тонкие, 14 px, без узнаваемых деталей

→ нижние края устройств на одной линии

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Inbox` |
| 2 | `Mira Holt` |
| 3 | `Joss Adler` |
| 4 | `Tomas Reyes` |
| 5 | `Venue for March` |
| 6 | `Sent` |
| 7 | `Drafts` |
| 8 | `Reply` |

Строк на кадре с учётом повторов: 17, лимит 20.

Письмо `Venue for March` открыто у Mira Holt на двух экранах. Порядок отправителей везде один.

## 9. Промпт

```
Straight-on front view of three generic devices standing in a row, a phone, an unfolded foldable and a laptop, all running one mail app, 3:2, 2048x1365 pixels, no perspective.

Background: plain light warm grey #F4F4F2. Three devices with thin dark 14 pixel bezels, no logos, no notch, bottoms aligned on one line. Left: a phone 330 pixels wide. Centre: an unfolded foldable, almost square, 640 pixels wide, with a faint vertical fold line exactly in the middle. Right: a laptop 860 pixels wide.

All three screens show the same white mail app, text #22201F, accent coral #C93F2B.

Phone, one column: heading "Inbox", then three list rows with the sender names "Mira Holt", "Joss Adler", "Tomas Reyes".

Foldable, two columns, one on each side of the fold: on the left "Inbox" and the same three rows "Mira Holt", "Joss Adler", "Tomas Reyes", with the first row on a pale coral #FCE4DF highlight. On the right the open message with the subject "Venue for March".

Laptop, three columns: a narrow folder column with "Inbox", "Sent", "Drafts"; the list with the same three rows "Mira Holt", "Joss Adler", "Tomas Reyes", first row highlighted; the open message with the subject "Venue for March" and one solid coral button "Reply" with white text.

The message body on the foldable and the laptop is out of focus soft grey lines with no readable letters. Sender names at 32 pixels, headings at 40 pixels.

Light: soft daylight, one light shadow under each device.

Palette: #F4F4F2, #FFFFFF, #C93F2B, #FCE4DF, #22201F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ один, два и три столбца слева направо

→ сгиб не проходит по тексту

→ порядок отправителей одинаков

→ устройства без логотипов и узнаваемых вырезов

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1365
