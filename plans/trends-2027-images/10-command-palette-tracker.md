# Кадр 10: палитра команд поверх списка задач

| Поле | Значение |
|---|---|
| Раздел | Structure and control, палитра |
| Формат | 16:9, на всю колонку |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/ui-design-trends/command-palette-tracker.webp` |
| Alt | Command palette open over an issue tracker with matching actions listed |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленный трекер задач **Gantry**. Человек набрал `assign`, палитра показала действия и одну найденную задачу. Рядом с первым действием видна клавиша: палитра учит сочетаниям. Окно приложения графитовое, поле вокруг него светлое, чтобы кадр не выглядел чёрной плитой в белой статье.

## 2. Образцы

→ [GitHub, палитра команд](https://github.blog/changelog/2026-12-01-a-rebuilt-command-palette-is-now-generally-available/): общий доступ с 1 декабря 2026, настраиваемые сочетания.

→ [Raycast](https://www.raycast.com/): группы результатов и подсказка действий внизу.

→ [Linear Mobile](https://apps.apple.com/us/app/linear-mobile/id1645587184): тёмный список задач со статусами.

## 3. Сетка

```
┌───────────────────────────────────────┐
│ ┌ Gantry ───────────────────────────┐ │
│ │  ┌ assign| ───────────────────┐   │ │
│ │  │ Actions                    │   │ │
│ │  │▌Assign to me            I  │   │ │
│ │  │ Assign to Priya            │   │ │
│ │  │ Assign to team             │   │ │
│ │  │ Issues                     │   │ │
│ │  │ GAN-218 Assignee resets    │   │ │
│ │  │ Enter to run  Esc to close │   │ │
└───────────────────────────────────────┘
```

## 4. Компоненты

❶ Окно трекера, список за палитрой размыт.

❷ Поле ввода с набранным словом.

❸ Группа Actions из трёх команд, первая выбрана.

❹ Группа Issues с одной задачей.

❺ Подсказка клавиш внизу.

## 5. Палитра

| Роль | Hex |
|---|---|
| Поле | `#EEF0EC` |
| Окно | `#1C1F21` |
| Палитра | `#2A2E31` |
| Лайм | `#C6F135` |
| Текст | `#F4F6F2` |
| Вторичный текст | `#A9B0AC` |

| Пара | Контраст |
|---|---|
| `#F4F6F2` на `#2A2E31` | 12,59:1 |
| `#1C1F21` на `#C6F135` | 12,65:1 |
| `#A9B0AC` на `#2A2E31` | 6,19:1 |

## 6. Шрифты

Гротеск: ввод 52 px, команды 40 px, группы и подсказки 28 px. Клавиши в моноширинном.

## 7. Признаки тренда

→ палитра 1180 px шириной, радиус 24 px

→ активная строка залита лаймом, текст тёмный

→ клавиша в рамке 2 px, 56 на 56 px

→ фон приглушён на 60% и размыт на 10 px

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Gantry` |
| 2 | `assign` |
| 3 | `Actions` |
| 4 | `Assign to me` |
| 5 | `I` |
| 6 | `Assign to Priya` |
| 7 | `Assign to team` |
| 8 | `Issues` |
| 9 | `GAN-218 Assignee resets` |
| 10 | `Enter to run` |
| 11 | `Esc to close` |

Строк на кадре: 11, лимит 20.

Все четыре результата содержат набранное `assign`. Выбрана первая строка, Enter запускает её.

## 9. Промпт

```
Straight-on orthographic screenshot of a desktop issue tracker with an open command palette, 16:9, 2048x1152 pixels, no perspective, no laptop.

Background: light warm grey field #EEF0EC. On it one application window 1880 by 1010 pixels, graphite #1C1F21, corner radius 24 pixels, the wordmark "Gantry" at its upper left in off-white.

Behind the palette the issue list is dimmed by 60 percent and blurred by 10 pixels, so rows are only soft grey shapes with no readable text.

In front, centred, sharp: a command palette panel 1180 by 820 pixels, surface #2A2E31, corner radius 24 pixels, one soft shadow. Top to bottom:
An input row with the typed word "assign" at 52 pixels in off-white #F4F6F2 and a lime text cursor.
A thin divider.
The group name "Actions" at 28 pixels in grey #A9B0AC.
Row "Assign to me", selected: the row is filled with lime #C6F135, text dark #1C1F21, and a small outlined key cap at the right showing "I".
Row "Assign to Priya".
Row "Assign to team".
The group name "Issues" at 28 pixels in grey.
Row "GAN-218 Assignee resets".
A footer line with two hints in grey at 28 pixels: "Enter to run" at the left, "Esc to close" at the right.
Rows are 96 pixels tall, text at 40 pixels.

Light: screen light only, no glow around the lime row.

Palette: #EEF0EC, #1C1F21, #2A2E31, #C6F135, #F4F6F2, #A9B0AC. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ выбрана одна строка

→ за палитрой нет читаемых слов

→ четыре результата, все с `assign`

→ лайм только у строки и курсора

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
