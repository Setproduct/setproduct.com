# Кадр 06 — тип «terminal», деплой-инструмент

| Поле | Значение |
|---|---|
| № | 06 |
| Раздел | The six types that differ in practice → Terminal |
| Формат | 3:4, плавающий 40% |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/retro-ui-design-guide/06-type-terminal-devtool.webp` |
| Alt | a deployment tool on a light paper terminal with build steps, a progress bar and a success line |
| Подпись | не требуется: вымышленный бренд |
| Модель | nano-banana-2-1 |

⚠️ Плавающий 3:4 требует **140 слов** рядом.

## 1. Сценарий

Инструмент деплоя. Вымышленный бренд **Relay**.

Терминальный тип выбран не случайно: это единственный тип, где интерфейс целиком
состоит из текста, и где ретро-решение (моноширинный шрифт, блочный курсор,
светлая бумага вместо тёмного экрана) не мешает работе, а помогает. Разработчики читают такой экран
годами без жалоб на контраст.

Экран показывает четыре шага сборки, три выполненных и один текущий.

## 2. Ресёрч образцов

→ [jdan/98.css](https://github.com/jdan/98.css) — 11 669 звёзд. Не для палитры, а для проверки пропорций моноширинного текста в узком окне.
→ [nostalgic-css/NES.css](https://github.com/nostalgic-css/NES.css) — 21 879 звёзд, push 2024-01-17. Взят принцип «блочный курсор и ступенчатые рамки».
→ [nd-x.app](https://nd-x.app) — 308 (редирект). Реальный продукт в языке retromorphism: моноширинные подписи малыми капителями.

Пропорция: ширина символа к ширине окна даёт около 44 колонки, это классика
терминала 80×25 в уменьшенном виде.

## 3. Сетка

```
┌──────────────────────────────────┐
│ ▮ relay deploy --prod            │  промпт
│ ✓ Build image            12.4s   │
│ ✓ Push registry           3.1s   │
│ ✓ Migrate database        0.8s   │
│ ▸ Restart workers                │
│   [██████░░░░░░░░]  41%          │
│                                  │
│ ▮                                │  курсор
└──────────────────────────────────┘
```

Окно 88% ширины кадра, по центру, вертикальные отступы 28 px.

## 4. Компоненты

❶ Поле экрана: светлый paper `#F5F2EA` с едва заметными сканлайнами.
❷ Строка промпта: символ `▮` тёмно-зелёный, команда `#232326`.
❸ Три выполненных шага: галочка `✓` тёмно-зелёная, текст `#232326`, длительность справа коричневым `#A05A00`.
❹ Текущий шаг: стрелка `▸` коричневая `#A05A00`, текст `#1E6B3C`.
❺ Полоса прогресса: 14 символов, залитая часть `#1E6B3C`, пустая `#E2DCCE`.
❻ Курсор: блок `#1E6B3C`, мигает (в статике показан закрашенным).

## 5. Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон окна | `#F5F2EA` | — |
| Фон пустой части прогресса | `#E2DCCE` | — |
| Основной текст | `#232326` | 14,01:1 |
| Успех и курсор | `#1E6B3C` | 5,82:1 |
| Длительности и ожидание | `#A05A00` | 4,74:1 на `#F5F2EA` |

Три цвета текста, все выше 4,5:1. Светлая поверхность держит зелёный и янтарный
по контрасту, но требует тёмных чернил вместо неоновых.

## 6. Шрифты

Моноширинный без засечек в духе IBM Plex Mono, высота 10 px, шаг строки 16 px.
Кириллица не нужна: все строки латиницей.

## 7. Ретро-маркеры

→ сканлайны: горизонтальные линии 1 px через 3 px, контраст 4%;
→ курсор блочный, не черта;
→ рамка окна 2 px `#C8C2B4`, радиус 0;
→ полоса прогресса набрана символами, не графикой;
→ зелёное свечение отсутствует: только цвет текста.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Промпт | `relay deploy --prod` |
| Шаг 1 | `Build image` `12.4s` |
| Шаг 2 | `Push registry` `3.1s` |
| Шаг 3 | `Migrate database` `0.8s` |
| Шаг 4 | `Restart workers` |
| Прогресс | `41%` |

Шесть строк, по 2–3 слова. Лимит выдержан.

Проверки: три шага завершены, четвёртый в работе, прогресс 41% относится
к четвёртому шагу. Длительности трёх шагов (12,4 + 3,1 + 0,8) не складываются
в общее время, потому что общего времени на экране нет.

## 9. Промпт

```
Straight-on orthographic screenshot of a deployment tool on a light terminal surface, 3:4, 1536x2048 pixels, straight-on, no perspective, no device frame.

Background: pure white #FFFFFF.

Subject: one terminal window centred, 88% of the frame width, filled paper #F5F2EA, zero corner radius, 2 pixel #C8C2B4 border. Across the whole window, faint horizontal scanlines 1 pixel tall every 3 pixels in #EDE8DC.

Content, monospace text in the style of IBM Plex Mono, 10 pixels, line height 16 pixels, left-aligned with 28 pixel padding, top to bottom:

Line 1: a solid dark green #1E6B3C block cursor glyph, then a space, then the command "relay deploy --prod" in #232326.

Lines 2 to 4, completed steps: a dark green #1E6B3C check mark, a space, the step name in #232326, then the duration right-aligned in #A05A00:
"Build image" with "12.4s"
"Push registry" with "3.1s"
"Migrate database" with "0.8s"

Line 5, the running step: an amber #A05A00 right-pointing triangle, a space, the name "Restart workers" in dark green #1E6B3C.

Line 6: an indented progress bar built from fourteen block characters inside square brackets. The first six blocks are filled solid #1E6B3C, the remaining eight are #E2DCCE. After the bracket, two spaces, then "41%" in #232326.

After a two-line gap, a final line: one solid dark green #1E6B3C block cursor at the far left, nothing after it.

Material: matte, untextured, no glow, no bloom around the green, no reflection, no glass, no rounded corners anywhere.

Palette strictly: #FFFFFF, #F5F2EA, #E2DCCE, #C8C2B4, #232326, #1E6B3C, #A05A00. No other colours.

Avoid: garbled text, lorem ipsum, extra lines or panes not listed, watermarks, real brand logos, perspective distortion, blur on readable text, inconsistent numbers, purple, indigo, violet, glass blur, soft modern shadows, gradient mesh, glowing CRT bloom, dark terminal fill, near-black background, window chrome, tabs, skyscraper ASCII art.
```

## 10. Чек-лист приёмки

→ ровно шесть читаемых строк;
→ зелёный без свечения и ореола;
→ прогресс набран блоками, не гладкой полосой;
→ длительности только у трёх завершённых шагов;
→ четвёртый шаг без длительности;
→ `41%` совпадает с заливкой шесть из четырнадцати;
→ сканлайны едва видны, не мешают чтению.
