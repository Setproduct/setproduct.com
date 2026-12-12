# Кадр 11 — цена в удобстве

| Поле | Значение |
|---|---|
| № | 11 |
| Раздел | What retro costs in usability |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/11-usability-cost-contrast.webp` |
| Alt | one form screen shown twice, once with low contrast retro colours and once with corrected contrast, the second readable |
| Подпись | не требуется: нейтральный экран |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4 требует **140 слов** рядом.

## 1. Сценарий

Один экран формы, две версии. Верхняя — как часто делают: серый текст на сером,
пиксельный шрифт 9 px, кнопка 20 px высотой. Нижняя — исправленная: тот же ретро-вид,
но текст 6,2:1, шрифт 14 px, цель нажатия 44 px.

Это единственный кадр в наборе, где палитра намеренно нарушает контраст. Иначе
показать проблему нечем.

## 2. Ресёрч образцов

→ [W3C WCAG 2.2, contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) — 200 OK. 4,5:1 для обычного текста.
→ [W3C WCAG 2.2, target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — 200 OK. 24×24 CSS px минимум, 44×44 в усиленном варианте.
→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд. Откуда взят типичный провал: `#808080` на `#C0C0C0` даёт 2,17:1.

## 3. Сетка

Две панели стопкой, верхняя 44% высоты, нижняя 44%, между ними 4%.

```
┌──────────────────────────┐
│  ✗  Email                │
│  [ gray on gray    ]     │  верх: провал
│  [ Send ]                │
├──────────────────────────┤
│  ✓  Email                │
│  [ readable        ]     │  низ: норма
│  [ Send ]                │
└──────────────────────────┘
```

## 4. Компоненты

❶ Метка статуса: крестик `#C24B3A` наверху, галочка `#4A6B5D` внизу.
❷ Поле ввода: рамка 1 px, внутри текст-плейсхолдер.
❸ Кнопка отправки.
❹ Подпись под полем: в верхней панели не читается, в нижней читается.

## 5. Палитра

**Верхняя панель (намеренно плохо):**

| Роль | Hex | Контраст |
|---|---|---|
| Фон | `#C0C0C0` | — |
| Текст | `#808080` | 2,17:1 — провал |
| Рамка поля | `#808080` | 2,17:1 |

**Нижняя панель (норма):**

| Роль | Hex | Контраст |
|---|---|---|
| Фон | `#C0C0C0` | — |
| Текст | `#000000` | 11,54:1 |
| Рамка поля | `#000000` | 11,54:1 |
| Галочка | `#1A6B3A` | 5,2:1 |

Красный крестик `#C24B3A` на `#FFFFFF` — 4,6:1, проходит. Он стоит на белом
фоне подписи, а не на сером.

## 6. Шрифты

Обе панели — растровый UI sans с квадратными окончаниями.

Верхняя: 9 px, шаг строки 11 px.
Нижняя: 14 px, шаг строки 18 px.

Разница в размере и есть половина аргумента.

## 7. Ретро-маркеры

Обе панели сохраняют ретро-вид: фаска 2 px, радиус 0, пиксельный шрифт.
Меняется не стиль, а метрики. Это ключевой момент кадра: исправить контраст
можно, не отказываясь от эстетики.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Верхняя метка | `Email` |
| Верхнее поле | `you@example.com` |
| Верхняя кнопка | `Send` |
| Нижняя метка | `Email` |
| Нижнее поле | `you@example.com` |
| Нижняя кнопка | `Send` |

Шесть строк, по два слова. Лимит выдержан.

## 9. Промпт

```
Two stacked form panels comparing a failing and a fixed retro input, straight-on orthographic rendering, 3:4, 1536x2048 pixels, straight-on, no perspective, white background #FFFFFF.

Layout: two panels of equal width, 86% of the frame width, centred, the top one 44% of the frame height and the bottom one 44%, separated by a 4% gap. Both panels use the same Windows 95 visual language: #C0C0C0 surface, 2 pixel bevels, zero corner radius, bitmap UI sans with squared terminals.

Top panel, the failing version: a small cross mark in #C24B3A at the top left. A label "Email" in #808080 at 9 pixels. A field 1 pixel #808080 border, white inside, with the placeholder "you@example.com" in #808080 at 9 pixels. A button 64x20 pixels with a 2 pixel bevel and the label "Send" in #808080 at 9 pixels. Everything in this panel uses the same low-contrast grey on grey, about 2 to 1, deliberately hard to read.

Bottom panel, the fixed version: a check mark in #1A6B3A at the top left. The same label "Email" but now in #000000 at 14 pixels. The same field with a 1 pixel #000000 border, white inside, placeholder "you@example.com" in #000000 at 14 pixels. The same button, now 96x44 pixels, 2 pixel bevel, label "Send" in #000000 at 14 pixels. This panel is fully readable.

Both panels keep identical retro construction: same bevel thickness, same matte material, same pixel-aligned type. Only size and contrast change between them.

Material: matte and untextured, no gradients, no gloss, no shadows.

Palette strictly: #FFFFFF, #C0C0C0, #808080, #000000, #C24B3A, #1A6B3A. No other colours.

Avoid: garbled text, lorem ipsum, extra fields or labels not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent wording between the two panels, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, annotations, arrows, percentage badges, dark background.
```

## 10. Чек-лист приёмки

→ обе панели в одном стиле, отличаются только метриками;
→ верхняя реально плохо читается, нижняя читается;
→ текст в обеих панелях совпадает по смыслу;
→ кнопка внизу заметно выше;
→ красный и зелёный только на метках;
→ ни одной аннотации и стрелки;
→ на 288 px видно, что нижняя панель читается, а верхняя нет.
