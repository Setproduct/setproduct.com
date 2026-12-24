# Кадр 05: стеклянная панель над фото

| Поле | Значение |
|---|---|
| Раздел | Visual language, стекло |
| Формат | 3:4, справа с обтеканием, 40% колонки |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/ui-design-trends/glass-tab-bar-photo.webp` |
| Alt | Glass tab bar floating over a mountain photo in a hiking app |
| Модель | nano-banana-2-1, resolution 2K |

Рядом с этой картинкой нужно не меньше **140 слов** текста. Смотреть её надо в ширине 288 px, без увеличения.

## 1. Сценарий

Вымышленное приложение для походов. Стекло здесь на месте: под ним фотография, на нём три вкладки. Текст маршрута стоит на затемнённом участке снимка, без стекла.

## 2. Образцы

→ [AllTrails](https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943): фото тропы сверху, крупное название.

→ [Flighty](https://apps.apple.com/us/app/flighty-live-flight-tracker/id1358823008): плавающая стеклянная панель вкладок.

→ [komoot](https://apps.apple.com/us/app/komoot-hike-bike-run/id447374873): расстояние как главная метрика.

## 3. Сетка

```
┌──────────────────────┐
│     (горы, небо)     │
│                      │
│ Eagle Ridge          │
│ 9.2 km               │
│ ╭──────────────────╮ │
│ │Trails  Map  Saved│ │
│ ╰──────────────────╯ │
└──────────────────────┘
```

## 4. Компоненты

❶ Фото хребта на весь кадр.

❷ Название и длина маршрута на тёмном склоне.

❸ Стеклянная капсула с тремя вкладками.

❹ Активная вкладка отмечена светлой подложкой.

## 5. Палитра

| Роль | Hex |
|---|---|
| Тёмный склон | `#1E2F2A` |
| Небо | `#BFD6E2` |
| Скала | `#8C8577` |
| Текст | `#FFFFFF` |
| Стекло, затемнение | `#24352F` |

| Пара | Контраст |
|---|---|
| `#FFFFFF` на `#1E2F2A` | 14,04:1 |
| `#FFFFFF` на `#24352F` | 12,92:1 |

## 6. Шрифты

Гротеск: название 170 px, длина 120 px, вкладки 88 px (16,5 px при 288).

## 7. Признаки тренда

→ капсула 90% ширины, 260 px высотой

→ размытие фона 40 px и затемнение 45%, чтобы белый текст держал контраст

→ светлая кромка 4 px сверху, преломление у краёв

→ подложка активной вкладки: белый 22%

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Eagle Ridge` |
| 2 | `9.2 km` |
| 3 | `Trails` |
| 4 | `Map` |
| 5 | `Saved` |

Строк на кадре: 5, лимит 6.

Данных для сложения нет. Пять строк при лимите шесть.

## 9. Промпт

```
Straight-on crop of a hiking app screen filled by one photograph, 3:4, 1536x2048 pixels, no phone frame, no status bar.

Background: one sharp realistic photograph of a mountain ridge in early morning, pale blue sky #BFD6E2 in the upper half, grey rock, a dark forested slope #1E2F2A in the lower half. No people.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 88 pixels.

On the dark slope, left aligned, directly on the photograph with no panel behind: "Eagle Ridge" in bold white at 170 pixels, under it "9.2 km" in white at 120 pixels.

Near the bottom one floating glass capsule bar, 90 percent of the frame width, 260 pixels tall, fully rounded ends. Glass treatment: the photo behind it is blurred by 40 pixels and darkened by 45 percent, a 4 pixel bright line follows the top edge, the photo bends slightly along the rim like thick clear glass.
Inside the bar three tab labels in white at 88 pixels, evenly spaced: "Trails", "Map", "Saved". "Trails" is active and sits on a lighter glass pill. No icons.

Light: natural low sun from the left.

Palette: #1E2F2A, #BFD6E2, #8C8577, #FFFFFF, #24352F. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ стекло только у панели вкладок

→ белые подписи вкладок читаются в 288 px

→ через стекло видно размытое фото

→ пять строк

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 1536×2048
