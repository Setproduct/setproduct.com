# Обложка: четыре экрана четырёх трендов

| Поле | Значение |
|---|---|
| Раздел | обложка статьи |
| Формат | 16:9, обложка |
| Мастер | 2048×1152 |
| Файл | `public/blog/covers/ui-design-trends-2027.webp` |
| Alt | Four product screens showing different UI design trends for 2027 |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Коллаж из четырёх интерфейсов, каждый показывает один тренд: агент ждёт подтверждения, стеклянная панель над фото, ретро-окно, палитра команд. В каждом окне один крупный элемент, чтобы обложка читалась и в карточке листинга шириной 400 px. Поле графитовое: обложка стоит отдельно от белого текста статьи, и тёмный фон выделяет её в ленте. Внутри статьи тёмных подложек нет.

## 2. Образцы

→ [Linear changelog](https://linear.app/changelog): задача агента с отметкой, что нужно внимание человека.

→ [AllTrails](https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943): фото гор на весь экран, навигация поверх.

→ [98.css](https://github.com/jdan/98.css): фаска 2 px, поверхность #C0C0C0, радиус 0.

## 3. Сетка

```
┌───────────────────────────────────────┐
│  [агент]            [фото + стекло]   │
│        ┌───────────────┐              │
│        │ палитра команд│   [ретро]    │
│        └───────────────┘              │
└───────────────────────────────────────┘
```

## 4. Компоненты

❶ Карточка агента слева вверху: сумма, две кнопки, янтарная точка ожидания.

❷ Экран похода справа вверху: озеро и горы, стеклянная панель с тремя иконками без подписей.

❸ Палитра команд по центру снизу, самое резкое окно: поле и два действия.

❹ Ретро-окно микшера справа внизу: бирюзовая шапка и три фейдера.

## 5. Палитра

| Роль | Hex |
|---|---|
| Поле | `#1F2326` |
| Окна | `#F7F7F5` |
| Янтарь | `#F2A93B` |
| Бирюза | `#0E7C74` |
| Ретро-поверхность | `#C0C0C0` |
| Текст | `#16181A` |

| Пара | Контраст |
|---|---|
| `#16181A` на `#F7F7F5` | 16,60:1 |
| `#16181A` на `#F2A93B` | 8,91:1 |
| `#FFFFFF` на `#0E7C74` | 5,06:1 |

## 6. Шрифты

Нейтральный гротеск во всех окнах, кроме ретро. В ретро-окне растровый UI sans.

## 7. Признаки тренда

→ стекло: размытие фона 24 px, светлая кромка 2 px сверху

→ фаска ретро-окна 6 px в мастере

→ палитра: активная строка залита янтарём, радиус 12 px

→ агент: точка ожидания 28 px, янтарь

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Refund $48.00?` |
| 2 | `Approve` |
| 3 | `Hold` |
| 4 | `assign` |
| 5 | `Assign to Mara` |
| 6 | `Change priority` |
| 7 | `Mixer` |

Строк на кадре: 7, лимит 20.

Суммы не складываются, число одно. `assign` совпадает с первым результатом `Assign to Mara`.

## 9. Промпт

```
Editorial cover composition of four floating application windows on one plain field, 16:9, 2048x1152 pixels. Camera nearly frontal, windows overlap slightly, no perspective tilt above 4 degrees.

Background: solid graphite #1F2326 with a soft falloff of light from the upper left, no gradient colour, no texture.

Window 1, upper left, 640 by 420 pixels, surface #F7F7F5, corner radius 24 pixels. A small amber #F2A93B dot 28 pixels wide, then the line "Refund $48.00?" in dark #16181A grotesque at 64 pixels. Below it two buttons side by side: "Approve" filled #0E7C74 with white text, and "Hold" outlined with a 3 pixel dark border.

Window 2, upper right, 700 by 520 pixels, corner radius 24 pixels, filled edge to edge with a photograph of a mountain lake at dusk, teal water and amber light on the peaks. Near its lower edge floats one glass capsule bar 480 by 100 pixels: background blur 24 pixels, a 2 pixel light line along its top edge, three plain white icons inside: a map pin, a compass, a bookmark. No text in this window.

Window 3, lower centre, 900 by 460 pixels, the sharpest and frontmost window, surface #F7F7F5, corner radius 24 pixels. A search field with the typed word "assign" at 60 pixels and a thin text cursor. Under it two rows 110 pixels tall: "Assign to Mara" on an amber #F2A93B highlight with 12 pixel radius, and "Change priority" on the plain surface.

Window 4, lower right, 520 by 420 pixels, retro desktop style: surface #C0C0C0, zero corner radius, 6 pixel raised bevel, white on the top and left, #808080 on the bottom and right. Solid teal #0E7C74 title bar with the word "Mixer" in white bitmap type. Below it three vertical faders at different heights, no labels.

Light: soft studio light, one shadow under each window, 30 pixels down, 25 percent black.

Palette: #1F2326, #F7F7F5, #F2A93B, #0E7C74, #C0C0C0, #16181A. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ ровно четыре окна, у каждого свой тренд

→ слова `assign` и `Assign to Mara` видны в карточке шириной 400 px

→ в окне с фото нет текста

→ янтарь и бирюза, других насыщенных цветов нет (кроме природных в фото)

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
