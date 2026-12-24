# Кадр 07: три состояния плеера

| Поле | Значение |
|---|---|
| Раздел | Visual language, M3 Expressive |
| Формат | 3:2, на всю колонку |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/ui-design-trends/expressive-player-states.webp` |
| Alt | Three podcast player states with expressive shapes and one large button |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленный подкаст «Soil and Salt», эпизод 42. Три состояния одного экрана: пауза, воспроизведение, конец. Форма главной кнопки меняется вместе с состоянием, а место и размер остаются прежними.

## 2. Образцы

→ [Pocket Casts](https://apps.apple.com/us/app/pocket-casts-podcast-player/id414834813): одна крупная кнопка по центру, перемотка по бокам.

→ [Overcast](https://apps.apple.com/us/app/overcast-podcast-app/id888422857): тёплый акцент на белом.

→ [Material 3 в Compose](https://developer.android.com/develop/ui/compose/designsystems/material3): тональные цвета и набор форм.

## 3. Сетка

```
┌────────────┬────────────┬─────────────┐
│ Paused     │ Playing    │ Finished    │
│ Soil and … │ Soil and … │ Soil and …  │
│ 12:40──38  │ 24:15∿∿38  │ 38:00━━38   │
│   ( ▶ )    │   [ ❚❚ ]   │   {✿ ↻ }    │
└────────────┴────────────┴─────────────┘
```

## 4. Компоненты

❶ Три карточки одного размера с названием состояния.

❷ Название подкаста и номер эпизода.

❸ Полоса прогресса: прямая на паузе, волна при воспроизведении, полная в конце.

❹ Главная кнопка 260 px: круг, скруглённый квадрат, фигура с волнистым краем.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Карточки | `#FBE7CF` |
| Охра | `#8A4B08` |
| Светлая охра | `#F0BE7E` |
| Текст | `#2E1B06` |

| Пара | Контраст |
|---|---|
| `#2E1B06` на `#FBE7CF` | 13,67:1 |
| `#FFFFFF` на `#8A4B08` | 6,79:1 |
| `#8A4B08` на `#FBE7CF` | 5,64:1 |

## 6. Шрифты

Округлый гротеск: состояние 34 px, название 56 px, время 38 px табличными цифрами.

## 7. Признаки тренда

→ круг 260 px; квадрат 260 px с радиусом 72 px; фигура с 9 волнами

→ волна прогресса: амплитуда 12 px, толщина 10 px

→ карточки с радиусом 56 px

→ тональная пара из одной охры, без второго цвета

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Paused` |
| 2 | `Playing` |
| 3 | `Finished` |
| 4 | `Soil and Salt` |
| 5 | `Episode 42` |
| 6 | `12:40` |
| 7 | `24:15` |
| 8 | `38:00` |

Строк на кадре с учётом повторов: 16, лимит 20.

Длина 38:00 одна на все карточки. Прогресс: 12:40 = 33%, 24:15 = 64%, 38:00 = 100%.

## 9. Промпт

```
Straight-on orthographic view of three states of one mobile podcast player, side by side, 3:2, 2048x1365 pixels, no phone hardware.

Background: white #FFFFFF. Three identical cards in a row, each 600 by 1080 pixels, corner radius 56 pixels, surface warm apricot tint #FBE7CF.

Every card has the same layout, top to bottom, centred: a state name at 34 pixels, the show title "Soil and Salt" at 56 pixels bold, the line "Episode 42" at 38 pixels, a progress line with the elapsed time at its left and the total "38:00" at its right, and one very large main button 260 pixels wide. Text is dark brown #2E1B06. The button is always in the same position.

Card 1: state name "Paused". Straight progress line filled one third in ochre #8A4B08, the rest pale ochre #F0BE7E. Elapsed "12:40". Main button is a perfect ochre circle with a white play triangle.

Card 2: state name "Playing". The filled part of the progress line is a smooth wave, 10 pixels thick, reaching 64 percent. Elapsed "24:15". Main button is an ochre rounded square with 72 pixel radius and two white pause bars.

Card 3: state name "Finished". The progress line is completely filled. Elapsed "38:00". Main button is an ochre flower-like shape with nine soft scallops and a white circular replay arrow.

No other controls, no album art.

Light: even, no shadows, tonal surfaces only.

Palette: #FFFFFF, #FBE7CF, #8A4B08, #F0BE7E, #2E1B06. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ три разные формы кнопки, одно место и размер

→ заполнение 33, 64 и 100%

→ волна только у Playing

→ всего одна кнопка на карточке

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1365
