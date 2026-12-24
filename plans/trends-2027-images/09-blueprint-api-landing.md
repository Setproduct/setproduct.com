# Кадр 09: лендинг API с сеткой

| Поле | Значение |
|---|---|
| Раздел | Visual language, blueprint |
| Формат | 16:9, на всю колонку |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/ui-design-trends/blueprint-api-landing.webp` |
| Alt | API landing page with visible grid lines and numbered figure labels |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Вымышленный сервис доставки вебхуков **Hookyard**. Линии сетки держат настоящую структуру: слева обещание, справа запрос и ответ, снизу схема повторов. Подписи Fig. относятся к реальным схемам, это и отличает приём от украшения.

## 2. Образцы

→ [Vercel Geist, сетка](https://vercel.com/geist/grid): видимые направляющие и ячейки.

→ [Stripe Dev Blog](https://stripe.dev/): подписи к фигурам в квадратных скобках.

→ [PlanetScale](https://planetscale.com/): инфраструктурный лендинг почти без украшений.

## 3. Сетка

```
┌───────────┬───────────┬───────────────┐
│ Hookyard  │           │ Docs  Sign in │
├───────────┴───────────┼───────────────┤
│ Webhooks that arrive  │ curl …        │
│ once                  │ -d @event.json│
│ [Read the docs]       │ 202 Accepted  │
├───────────────────────┼───────────────┤
│ Fig. 1 Retry delay    │ Fig. 2 Replay │
│ 1 s  4 s  16 s  64 s  │  A → B        │
└───────────────────────┴───────────────┘
```

## 4. Компоненты

❶ Шапка: бренд и две ссылки.

❷ Заголовок, одна кнопка.

❸ Блок запроса и ответ 202.

❹ Fig. 1: четыре столбика повторов, каждый в четыре раза дольше прежнего.

❺ Fig. 2: событие возвращается к получателю по дуге.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FFFFFF` |
| Чертёжный синий | `#1B4F9C` |
| Линии | `#B9CDE8` |
| Текст | `#0F2A4F` |

| Пара | Контраст |
|---|---|
| `#0F2A4F` на `#FFFFFF` | 14,34:1 |
| `#FFFFFF` на `#1B4F9C` | 7,94:1 |
| `#1B4F9C` на `#FFFFFF` | 7,94:1 |

## 6. Шрифты

Гротеск для заголовка 104 px; моноширинный для кода 32 px и подписей Fig. 30 px.

## 7. Признаки тренда

→ линии сетки 2 px на всю ширину страницы

→ крестики 20 px на пересечениях

→ радиус 0

→ подпись Fig. в левом верхнем углу ячейки

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Hookyard` |
| 2 | `Docs` |
| 3 | `Sign in` |
| 4 | `Webhooks that arrive once` |
| 5 | `Read the docs` |
| 6 | `curl api.hookyard.example/v1/events \` |
| 7 | `-d @event.json` |
| 8 | `202 Accepted` |
| 9 | `Fig. 1 Retry delay` |
| 10 | `1 s` |
| 11 | `4 s` |
| 12 | `16 s` |
| 13 | `64 s` |
| 14 | `Fig. 2 Replay` |

Строк на кадре: 14, лимит 20.

Задержки растут в четыре раза: 1, 4, 16, 64. Команда исполнима: `-d` сам делает запрос POST. Домен `.example` зарезервирован, настоящего сайта за ним нет.

## 9. Промпт

```
Straight-on orthographic screenshot of a developer landing page, 16:9, 2048x1152 pixels, no browser chrome, no perspective.

Background: white #FFFFFF with visible layout lines: 2 pixel pale blue #B9CDE8 vertical and horizontal lines running the full page and dividing it into cells, with small 20 pixel cross marks in blueprint blue #1B4F9C where lines meet. Zero corner radius everywhere.

Header row: the wordmark "Hookyard" at the left, the links "Docs" and "Sign in" at the right, dark navy #0F2A4F.

Main row, left cell, 60 percent of the width: a very large headline "Webhooks that arrive once" at 104 pixels, two lines, dark navy. Under it one rectangular button solid #1B4F9C with white text "Read the docs".

Main row, right cell: a code block in monospaced type at 32 pixels, two lines, exactly:
"curl api.hookyard.example/v1/events \"
"-d @event.json"
and below them, after a thin line, the response "202 Accepted" in blueprint blue.

Bottom row, left cell: the caption "Fig. 1 Retry delay" in monospaced type at the top left corner, and a technical drawing of four outlined vertical bars growing in height, labelled under each bar "1 s", "4 s", "16 s", "64 s".

Bottom row, right cell: the caption "Fig. 2 Replay" and a line drawing of two outlined boxes joined by a straight arrow and a curved return arrow. No text in the boxes.

Drawing style: thin technical linework, no fills except the button, no shadows.

Palette: #FFFFFF, #1B4F9C, #B9CDE8, #0F2A4F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ подписи Fig. 1 и Fig. 2 у настоящих схем

→ четыре столбика растут слева направо

→ код дословно, обратная черта в конце первой строки

→ синий без ухода в фиолетовый

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1152
