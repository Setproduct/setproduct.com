# Кадр 08: окно микшера

| Поле | Значение |
|---|---|
| Раздел | Visual language, ретро |
| Формат | 1:1, справа с обтеканием, 40% колонки |
| Мастер | 2048×2048 |
| Файл | `public/blog/assets/ui-design-trends/retro-mixer-window.webp` |
| Alt | Retro music mixer window with grey bevels and teal title bar |
| Модель | nano-banana-2-1, resolution 2K |

Рядом с этой картинкой нужно не меньше **100 слов** текста. Смотреть её надо в ширине 288 px, без увеличения.

## 1. Сценарий

Вымышленный микшер для музыкантов. Ретро здесь помогает: фейдер с фаской выглядит как предмет, который можно двигать. Три канала и темп, больше ничего.

## 2. Образцы

→ [Webamp](https://webamp.org/): плотное окно плеера с фасками.

→ [98.css](https://github.com/jdan/98.css): поверхность #C0C0C0, фаска, радиус 0.

→ [Koala Sampler](https://apps.apple.com/us/app/koala-sampler-beat-maker/id1449584007): темп и ручки каналов на одном экране.

## 3. Сетка

```
┌──────────────────────┐
│ Mixer            _ × │
├──────────────────────┤
│  ▤       ║       ║   │
│  ║       ▤       ║   │
│  ║       ║       ▤   │
│ Drums   Bass    Keys │
│ [     124 BPM      ] │
└──────────────────────┘
```

## 4. Компоненты

❶ Бирюзовая шапка с названием и двумя кнопками.

❷ Три фейдера на разной высоте.

❸ Подписи каналов.

❹ Утопленное поле темпа.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Поверхность | `#C0C0C0` |
| Тёмная фаска | `#808080` |
| Бирюза | `#006D6D` |
| Текст | `#000000` |

| Пара | Контраст |
|---|---|
| `#000000` на `#C0C0C0` | 11,54:1 |
| `#FFFFFF` на `#006D6D` | 6,16:1 |

## 6. Шрифты

Растровый UI sans, 120 px в мастере, это 17 px при ширине 288.

## 7. Признаки тренда

→ фаска 16 px в мастере, около 2 px в 288

→ радиус 0, сглаживания нет

→ ручка фейдера 260 на 120 px, дорожка 24 px

→ жёсткая тень 24 px без размытия

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Mixer` |
| 2 | `Drums` |
| 3 | `Bass` |
| 4 | `Keys` |
| 5 | `124 BPM` |

Строк на кадре: 5, лимит 6.

Пять строк. Высоты ручек: 80%, 55%, 30%.

## 9. Промпт

```
Straight-on orthographic screenshot of one desktop window in the late 1990s style, 1:1, 2048x2048 pixels, no perspective, no monitor.

Background: pure white #FFFFFF.

Everything is oversized so it stays readable when the picture is 288 pixels wide. All text is at least 120 pixels tall type.

One window centred, 90 percent of the frame, surface #C0C0C0, zero corner radius, raised bevel 16 pixels thick: white on the top and left edges, #808080 on the bottom and right edges. One hard shadow 24 pixels right and down, no blur.

Title bar: solid teal #006D6D, 220 pixels tall, the word "Mixer" in white bitmap UI sans at the left, two square grey bevelled buttons at the right showing an underscore and an x.

Body: three vertical fader channels, evenly spaced. Each has a sunken track 24 pixels wide and one chunky grey bevelled handle 260 by 120 pixels with a single dark line across it. First handle at 80 percent height, second at 55 percent, third at 30 percent. Under the tracks the labels "Drums", "Bass", "Keys" in black bitmap UI sans.

Bottom: one sunken white field across the window with "124 BPM" in black bitmap UI sans, centred.

Material: matte and untextured, crisp pixel edges, no anti-aliasing, no gradients.

Palette: #FFFFFF, #C0C0C0, #808080, #006D6D, #000000. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ три фейдера на разной высоте

→ шапка бирюзовая

→ радиус 0, тень жёсткая

→ нет логотипов Windows и Winamp

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×2048
