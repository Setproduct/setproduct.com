# Кадр 04: аудиоплагин, где skeuomorphism не умирал

| Поле | Значение |
|---|---|
| № | 04 |
| Раздел | Where it never left |
| Формат | 3:4, плавающий справа |
| Мастер | 1536×2048 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/04-never-left-audio-plugin.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/04-never-left-audio-plugin.png` |
| Alt | audio plugin window with two metal knobs, an analog VU meter and walnut side panels |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов.

## 1. Сценарий

Окно вымышленного плагина «tape saturation» для музыкальной программы. Две
металлические ручки, стрелочный VU-метр, боковины из ореха. Кадр доказывает тезис
раздела: в аудиософте, камерах и играх тактильный интерфейс никуда не уходил,
потому что пользователь крутит ручку мышью так же, как на реальном пульте.

## 2. Ресёрч образцов

→ Universal Audio UAD plugins (uaudio.com/uad-plugins) — точные копии железа, ручки
с насечкой, стрелочные метры, боковины из дерева.

→ Native Instruments Kontakt / Guitar Rig (native-instruments.com) — металл и пластик,
подсветка шкалы.

→ Playdate (play.date) — механическая ручка как основной контроллер, пример «тактильное
живёт там, где есть физическое действие».

## 3. Сетка

```
┌───────────────────────┐
│ wood │  TAPE DRIVE  │wood│
│      │ ┌──────────┐ │    │
│      │ │  VU  ╲   │ │    │
│      │ └──────────┘ │    │
│      │  (◎)   (◎)   │    │
│      │ Drive  Output│    │
│      │        72%   │    │
└───────────────────────┘
```

Окно занимает 80% кадра по центру, лёгкая тень на светлом фоне.
Боковины по 8% ширины окна. VU-метр сверху, две ручки снизу.

## 4. Компоненты

❶ Шапка окна: название `Tape Drive` тиснением на металлической панели.

❷ VU-метр: кремовая шкала, чёрная стрелка, подпись `VU`, стекло без бликов-радуг.

❸ Две ручки из шлифованного алюминия с насечкой по краю и белой риской.

❹ Подписи под ручками: `Drive` и `Output`, под правой значение `72%`.

Материалы: шлифованный алюминий и орех. Кремовая шкала метра — печать на бумаге,
меньше 5% площади.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#F6F3EE` |
| Панель | `#C9CCD0` с полосами шлифовки `#B4B8BD` |
| Орех | `#6E4426` с волокнами `#4E2E18` |
| Шкала метра | `#F4E9C8` |
| Стрелка и надписи | `#1C1C1C` |
| Красная зона шкалы | `#C8453A` |
| Риска на ручке | `#FFFFFF` |

## 6. Шрифты

Узкий гротеск капителью для `Tape Drive`, тот же гротеск для подписей ручек.
Цифры шкалы мелким гротеском.

## 7. Маркеры стиля

→ кромка панели светлая сверху на 1 px, тёмная снизу;

→ у ручек тень 2–3 px вниз, без размытого ореола;

→ текст на металле вдавлен (letterpress);

→ цвет даёт материал, акцент только красная зона шкалы.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Шапка | `Tape Drive` |
| Метр | `VU` |
| Левая ручка | `Drive` |
| Правая ручка | `Output` |
| Значение | `72%` |

5 строк, каждая до 2 слов. Лимит плавающего кадра 4–6 соблюдён.
Цифры шкалы метра (`-20`, `-10`, `-5`, `0`, `+3`) считаются частью графики.

## 9. Промпт

```
A vertical 3:4 product shot, 1536x2048 pixels, of a fictional audio plugin window seen straight on, centred on a warm off-white background #F6F3EE with a soft drop shadow under the window.

The window is a brushed aluminium faceplate #C9CCD0 with fine horizontal brushing lines #B4B8BD, framed on the left and right by two walnut side panels #6E4426 with visible grain #4E2E18. The top edge of the faceplate has a 1 px light highlight, the bottom edge a 1 px darker line.

At the top of the faceplate the name "Tape Drive" is debossed into the metal in a narrow uppercase sans serif.

Below it an analog VU meter behind flat glass: cream paper scale #F4E9C8, black needle resting slightly left of centre, scale numbers -20, -10, -5, 0, +3 in small black sans serif, a red zone #C8453A after 0, and the label "VU" printed under the needle pivot.

In the lower half two large round aluminium knobs with knurled edges and a single white index line each. Each knob casts a tight 2 to 3 px shadow downward. Under the left knob the label "Drive", under the right knob the label "Output", and under "Output" the value "72%".

Only two materials: brushed aluminium and walnut. Photorealistic, studio light from above, sharp focus.

Avoid: garbled text, extra labels, extra knobs, brand logos, real plugin names, purple, indigo, violet, neon, RGB lighting, glass reflections with rainbow, cables, a computer screen frame, a keyboard, a mouse, people.
```

## 10. Чек-лист приёмки

→ две ручки, один метр, подписи без опечаток;

→ `72%` стоит под правой ручкой;

→ материалов ровно два, дерево только по бокам;

→ нет логотипов и названий реальных плагинов.
