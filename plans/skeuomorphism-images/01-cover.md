# Обложка: один тумблер в трёх дозах

| Поле | Значение |
|---|---|
| Раздел | обложка статьи |
| Формат | 16:9 |
| Мастер | 2048×1152 |
| Файл | `public/blog/covers/skeuomorphism-design-guide.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/00-cover.png` |
| Alt | three identical toggle switches in a row, gaining brushed metal and leather left to right |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов, sentence case. Конструкция «from X to Y» убрана намеренно (запрещена правилами блога).

## 1. Сценарий

Тезис поста одной картинкой: skeuomorphism возвращается дозами. Один и тот же
тумблер повторён трижды слева направо, и с каждым шагом у него прибавляется
материала. Левый — плоский 2013 года, средний — с мягким светом и кромкой,
правый — полный рецепт 2012 года: металл и кожа. Зритель читает шкалу дозы без
единого слова.

Текста в кадре нет. Обложка уходит в листинг, Open Graph и превью 800 px,
мелкий текст там всё равно не читается.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_calculator_image.jpg` (web.archive.org/web/20121102132415/http://www.apple.com/iphone/built-in-apps/) — глянцевая клавиша с бликом в верхней трети и тёмной кромкой снизу. Отсюда рецепт правого тумблера: блик 1 px сверху, короткая мягкая тень.

→ `refs/iphone2012-more_findmyphone_image.jpg` (там же) — кожа со строчкой вокруг дерева. Отсюда подложка правого тумблера: кожа с видимой строчкой по краю.

→ `refs/ios7-2013-functional1.jpg` (web.archive.org/web/20130613120035/http://www.apple.com/ios/ios7/design/) — тонкие контурные круги в Control Center iOS 7. Отсюда левый тумблер: плоская заливка, без кромки и тени.

## 3. Сетка

```
┌───────────────────────────────────────────────┐
│                                               │
│    [ ●──── ]     [ ●──── ]     [ ●──── ]      │
│      flat         lit          material       │
│                                               │
└───────────────────────────────────────────────┘
   поле 12%   тумблер 20%   зазор 12%   ...
```

Три тумблера на одной горизонтали, по центру кадра по вертикали. Каждый занимает
20% ширины кадра, зазоры между ними равные. Подложка под каждым тумблером —
прямоугольная плашка 26% ширины со скруглением, у левого плашки нет.

## 4. Компоненты

❶ Тумблер 1 (слева): плоская капсула `#2F9E6E`, белый круг-ручка справа, без тени и кромки. Плашки нет.

❷ Тумблер 2 (в центре): та же капсула, к ней добавлены верхний блик 1 px `#FFFFFF` 40%, внутренняя тень снизу и мягкая тень ручки 2 px. Плашка светло-серая матовая без текстуры.

❸ Тумблер 3 (справа): капсула с вдавленным желобом, ручка из шлифованного металла с концентрическим бликом, кромка тёмная снизу. Плашка — коричневая кожа с белой строчкой по периметру в 4% от края.

Материалы: металл и кожа, только на правом тумблере. Больше материалов нет.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F6F3EE` |
| Капсула «включено» | `#2F9E6E` |
| Ручка, блики | `#FFFFFF` |
| Плашка 2 | `#E4E0D8` |
| Кожа | `#7A4A2A` |
| Строчка | `#F1E6D2` |
| Металл | `#C9CCCF` → `#8E9296` |
| Тени | `#2B2520` 25% |

## 6. Шрифты

Нет текста.

## 7. Маркеры стиля

→ правый тумблер похож на реальную вещь, левый — на диаграмму;

→ свет падает сверху во всех трёх, направление одинаковое;

→ тени короткие, до 3 px в масштабе 576 px, никакой «левитации»;

→ никакого стекла и размытия: Liquid Glass в кадре отсутствует намеренно, чтобы не спутать с постом про стекло.

## 8. Полный набор данных

Текстовых строк: 0.

## 9. Промпт

```
Product design illustration, three identical iOS-style toggle switches in a horizontal row, each in the ON position, straight-on front view, no perspective, 16:9, 2048x1152 pixels.

Background: warm off-white #F6F3EE, plain, no texture, soft even studio light from the top.

Layout: three toggles centred vertically, evenly spaced across the width, each toggle about 20% of the frame width. Generous empty margins on the left and right.

Toggle 1 (left): plain pill shape filled solid green #2F9E6E, white circular knob on the right side, zero shadow, zero highlight, zero edge. Sits directly on the background with no plate under it.

Toggle 2 (centre): the same pill and knob, now with a thin 1 pixel white highlight along the top inner edge at 40% opacity, a soft inner shadow along the bottom inside the pill, and a short soft shadow under the knob. It sits on a matte light grey rounded rectangle plate #E4E0D8, plate about 26% of the frame width.

Toggle 3 (right): the same shape built as a physical object. The pill is a recessed groove in green #2F9E6E with a darker inner bottom edge. The knob is brushed aluminium with fine concentric circular brushing and a small specular highlight at the top. It sits on a rounded rectangle plate of brown leather #7A4A2A with visible grain and a cream #F1E6D2 stitched seam running around the plate close to the edge.

Lighting: one light source from the top, identical for all three toggles. Shadows short and soft, never longer than the knob radius.

Materials allowed: brushed aluminium and leather, only on toggle 3. Nothing else.

No text anywhere in the image.

Avoid: any text, letters, numbers, logos, Apple logo, real brand names, purple, indigo, violet, glass, frosted glass, blur, glassmorphism, neon, gradient mesh, dark background, long floating shadows, perspective tilt, extra toggles, hands, people, devices, phone frames.
```

## 10. Чек-лист приёмки

→ ровно три тумблера, все включены, ручка справа;

→ форма одинаковая у всех трёх, меняется только материал;

→ левый без плашки и без тени;

→ на правом видны строчка и шлифовка металла;

→ ни одного символа текста;

→ нет фиолетового и стекла;

→ кадр читается в превью 800 px: три объекта различимы.
