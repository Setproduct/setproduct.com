# Кадр 04: диктовка, которую можно исправить

| Поле | Значение |
|---|---|
| Раздел | AI interfaces, голос |
| Формат | 3:2, на всю колонку |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/ui-design-trends/voice-note-review.webp` |
| Alt | Vet clinic app turning a dictated note into editable text |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленная ветклиника **Burrow Vet**. Врач надиктовал осмотр бигля Biscuit, справа готовая заметка. Одно число отмечено для проверки: голос чаще ошибается в числах, и экран прямо просит на него посмотреть. Подписывает заметку человек.

## 2. Образцы

→ [Scribenote](https://apps.apple.com/us/app/scribenote/id6738748386): крупная кнопка записи, таймер, блоки Subjective и Objective с правкой.

→ [VetSpire](https://www.vetspire.ai/): заметка собирается по ходу приёма.

→ [Wispr Flow](https://apps.apple.com/us/app/wispr-flow/id6497229487): волна звука как знак, что запись идёт.

## 3. Сетка

```
┌───────────────────────────────────────┐
│ Burrow Vet        Biscuit, beagle     │
├──────────────┬────────────────────────┤
│   ∿∿∿∿∿∿∿    │ Subjective             │
│    01:48     │ Limping since Sunday   │
│   ( ■ )      │ Objective              │
│  Recorded    │ Temperature 38.6 °C    │
│              │ [Weight 11.4 kg] Check │
│              │ Plan / Rest for 7 days │
│              │ [Sign note] [Re-record]│
└──────────────┴────────────────────────┘
```

## 4. Компоненты

❶ Полоса с клиникой и пациентом.

❷ Панель записи: волна, время, кнопка.

❸ Заметка из трёх блоков, каждая строка редактируется.

❹ Отмеченное число с просьбой проверить.

❺ Подпись и повтор записи.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Панель записи | `#EEF6EA` |
| Травяной | `#2F7D25` |
| Отметка | `#FFF3C4` |
| Текст | `#1A2417` |

| Пара | Контраст |
|---|---|
| `#1A2417` на `#FFFFFF` | 16,05:1 |
| `#FFFFFF` на `#2F7D25` | 5,15:1 |
| `#1A2417` на `#FFF3C4` | 14,42:1 |

## 6. Шрифты

Гротеск: таймер 96 px, строки заметки 42 px, названия блоков 32 px полужирные.

## 7. Признаки тренда

→ волна из 28 столбиков по 10 px

→ строка с отметкой: заливка и рамка 3 px, курсор в конце числа

→ кнопка записи 180 px

→ подпись доступна только после заметки, порядок сверху вниз

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Burrow Vet` |
| 2 | `Biscuit, beagle` |
| 3 | `01:48` |
| 4 | `Recorded` |
| 5 | `Subjective` |
| 6 | `Limping since Sunday` |
| 7 | `Objective` |
| 8 | `Temperature 38.6 °C` |
| 9 | `Weight 11.4 kg` |
| 10 | `Check this number` |
| 11 | `Plan` |
| 12 | `Rest for 7 days` |
| 13 | `Sign note` |
| 14 | `Re-record` |

Строк на кадре: 14, лимит 20.

38,6 °C в норме для собаки, 11,4 кг в норме для бигля. Запись закончена: `Recorded`, а не «идёт».

## 9. Промпт

```
Straight-on orthographic screenshot of a tablet app for a vet clinic, 3:2, 2048x1365 pixels, no device frame, no perspective.

Background: white #FFFFFF.

Top bar 130 pixels tall: "Burrow Vet" in bold dark #1A2417 at the left, "Biscuit, beagle" at the right with a small round photo of a beagle.

Left panel, 34 percent of the width, surface pale green #EEF6EA, corner radius 28 pixels. Centred inside it, top to bottom: a sound waveform of 28 vertical rounded bars in grass green #2F7D25, the timer "01:48" at 96 pixels, a round green button 180 pixels wide with a white square stop icon, and the word "Recorded" at 40 pixels.

Right side, 60 percent of the width, the written note in three blocks. Block names are bold green at 32 pixels, lines are dark at 42 pixels:
"Subjective", under it "Limping since Sunday".
"Objective", under it "Temperature 38.6 °C", then the line "Weight 11.4 kg" sitting in a pale yellow #FFF3C4 field with a 3 pixel dark border and a text cursor after the number, and beside this field the small hint "Check this number".
"Plan", under it "Rest for 7 days".
At the bottom two buttons in one row: "Sign note" solid green with white text, "Re-record" outlined.

Light: clean clinical daylight, no strong shadows.

Palette: #FFFFFF, #EEF6EA, #2F7D25, #FFF3C4, #1A2417. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ отмечена одна строка, и это вес

→ знак градуса на месте

→ три блока по порядку

→ фиолетового из бренда Scribenote нет

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1365
