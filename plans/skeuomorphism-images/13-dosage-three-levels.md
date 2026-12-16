# Кадр 12: три дозы на одном экране

| Поле | Значение |
|---|---|
| № | 12 |
| Раздел | How much to use in 2027 |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/12-dosage-three-levels.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/12-dosage-three-levels.png` |
| Alt | one music player screen shown three times with light, medium and heavy tactile styling |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 14 слов. «light, medium and heavy» — перечисление трёх уровней шкалы, это объекты
сравнения, не риторический трихолон. Учесть при подсчёте в MDX.

## 1. Сценарий

Один и тот же экран музыкального плеера три раза рядом. Слева доза «Trace»:
плоско, только кромка у кнопки Play. В центре «Accent»: объёмные кнопки и
вдавленный слайдер. Справа «Full»: кожаный фон, металлические ручки, как в 2012.
Подписи и дата `Dec 2026` над всеми тремя. Рекомендация раздела — средняя доза
максимум на одном экране, полная только в нишах.

## 2. Ресёрч образцов

→ `refs/ipad2012-*.jpg` — полная доза эпохи iOS 6.

→ Apple Newsroom, WWDC 2026 (apple.com/newsroom) — слайдер от clear до tinted в iOS 27.

→ Playdate (play.date) — ниша, где полная доза оправдана.

## 3. Сетка

```
┌──────────────┬──────────────┬──────────────┐
│ Trace        │ Accent       │ Full         │
│ ┌──────────┐ │ ┌──────────┐ │ ┌──────────┐ │
│ │  cover   │ │ │  cover   │ │ │  cover   │ │
│ │ ──●────  │ │ │ ══●════  │ │ │ ◎    ◎   │ │
│ │  ◁ ▶ ▷   │ │ │  ◁ ▶ ▷   │ │ │  ◁ ▶ ▷   │ │
│ └──────────┘ │ └──────────┘ │ └──────────┘ │
│ Edge only    │ Raised keys  │ Leather, metal│
└──────────────┴──────────────┴──────────────┘
                  Dec 2026
```

Три экрана телефона в прямой проекции, без рамок устройства, высота 75% кадра.

## 4. Компоненты

Общее на всех трёх экранах: обложка альбома (абстрактная оранжевая волна),
трек `Harbor Lights`, исполнитель `June Static`, время `1:24` и `3:52`,
кнопки назад, Play, вперёд.

❶ Trace: белый фон, плоские иконки, у Play только 1 px кромка и тень 2 px.

❷ Accent: белый фон, кнопки выпуклые, дорожка вдавлена.

❸ Full: фон из тёмной кожи со строчкой, дорожка — металлический паз, кнопки металлические.

Материалы: кожа и металл только на правом экране.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#F6F3EE` |
| Экраны 1–2 | `#FFFFFF` |
| Акцент | `#2F9E6E` |
| Обложка | `#F28C28` → `#C8453A` |
| Кожа | `#3B2A20` со строчкой `#C9A77A` |
| Металл | `#C9CCD0` |
| Текст | `#1F1F1F` |

## 6. Шрифты

Гротеск. На кожаном экране текст белый с лёгким вдавливанием.

## 7. Маркеры стиля

→ контент трёх экранов идентичен;

→ доза растёт слева направо, свет везде сверху;

→ подписи доз нейтральные, без оценок «good/bad».

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Доза 1 | `Trace` |
| Доза 2 | `Accent` |
| Доза 3 | `Full` |
| Трек (×3) | `Harbor Lights` |
| Исполнитель (×3) | `June Static` |
| Время (×3) | `1:24` |
| Длина (×3) | `3:52` |
| Подпись 1 | `Edge only` |
| Подпись 2 | `Raised keys` |
| Подпись 3 | `Leather and metal` |
| Дата | `Dec 2026` |

11 уникальных строк, 19 с повторами. До 3 слов. Лимит соблюдён.

## 9. Промпт

```
A 16:9 comparison graphic, 2048x1152 pixels, warm off-white background #F6F3EE. Three identical music player phone screens side by side, straight-on, no device frames, each about 75% of the frame height, evenly spaced. Centred above them the small caption "Dec 2026".

All three screens show identical content: a square album cover with an abstract orange-to-red wave #F28C28 to #C8453A, the track title "Harbor Lights", the artist "June Static", a progress bar with "1:24" on the left and "3:52" on the right, and three playback controls: previous, play, next.

Screen 1, heading "Trace" above it: white background, flat line icons, flat thin progress bar in green #2F9E6E. Only the play button has a 1 px light top edge and a 2 px soft shadow. Caption below: "Edge only".

Screen 2, heading "Accent": white background, the three playback buttons are raised matte plastic with top highlights and short shadows, the progress track is recessed with an inner shadow, green fill. Caption below: "Raised keys".

Screen 3, heading "Full": dark brown leather background #3B2A20 with visible grain and light tan stitching #C9A77A around the edges, the progress track is a brushed metal groove #C9CCD0, the playback buttons are round brushed metal knobs, text is white and slightly debossed. Caption below: "Leather and metal".

Headings and captions in dark #1F1F1F semibold sans serif.

Avoid: garbled text, different content between screens, misspelled titles, real album art, brand logos, purple, indigo, violet, neon, glass, blur, device frames, the words good or bad, checkmarks, crosses.
```

## 10. Чек-лист приёмки

→ контент на трёх экранах совпадает;

→ кожа и металл только на правом экране;

→ подписи доз и `Dec 2026` без опечаток.
