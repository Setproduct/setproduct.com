# Обложка: пять тактильных объектов

| Поле | Значение |
|---|---|
| Раздел | обложка статьи |
| Формат | 16:9 |
| Мастер | 2048×1152 |
| Файл | `public/blog/covers/skeuomorphism-design-guide.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/00-cover.png` |
| Alt | five tactile interface objects in a grid: button, knob, icon, gauge and input well |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 15 слов, sentence case. Конструкция «from X to Y» не используется.

## 1. Сценарий

Тезис поста одной картинкой: skeuomorphism возвращается дозами и живёт в самых разных частях интерфейса. Пять объектов показывают пять тем статьи: кнопку, ручку плагина, иконку, индикатор дашборда и поле ввода. Каждый объект несёт один слой материала, поэтому кадр не сводится к одному переключателю и не читается как рассказ про тумблеры.

Текста в кадре нет. Обложка уходит в листинг, Open Graph и превью 800 px, мелкий текст там всё равно не читается.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_calculator_icon.jpg` (web.archive.org/web/20121102132415/http://www.apple.com/iphone/built-in-apps/) — глянцевая клавиша с бликом в верхней трети. Отсюда рецепт кнопки: блик 1 px сверху, тёмная кромка снизу.

→ `refs/iphone2012-more_findmyphone_image.jpg` (там же) — объёмная рамка с бликом. Отсюда подложка индикатора.

→ `refs/ipad2012-more_notes_image.jpg` (web.archive.org/web/20121014123500/http://www.apple.com/ipad/built-in-apps/) — жёлтый лист с линовкой. Отсюда иконка: плоский лист с двумя линиями и без текста.

→ `refs/ios7-2013-functional1.jpg` (web.archive.org/web/20130613120035/http://www.apple.com/ios/ios7/design/) — плоские контурные элементы. Отсюда левый верхний объект: без кромки и тени, как точка отсчёта.

## 3. Сетка

```
┌───────────────────────────────────────────────┐
│ ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│ │ 1 кнопка │  │ 2 ручка  │  │ 3 иконка │      │
│ └──────────┘  └──────────┘  └──────────┘      │
│      ┌──────────────┐  ┌──────────────┐       │
│      │ 4 индикатор  │  │ 5 поле ввода │       │
│      └──────────────┘  └──────────────┘       │
└───────────────────────────────────────────────┘
```

Кадр 16:9, сетка 3 на 2. Первый ряд занимает три колонки, второй — центральную и правую, левая ячейка второго ряда остаётся пустой. Пустая ячейка задаёт ритм и не считается ошибкой.

Объекты занимают около 75% высоты кадра и почти до краёв по ширине. Поля сверху и снизу — около 6% высоты, слева и справа — около 4% ширины. Это плотный кадр, без широкого воздуха вокруг.

Объекты разного размера: кнопка и ручка мельче, индикатор и иконка крупнее, поле ввода самое широкое. Все объекты стоят на одной подложке `#F6F3EE` и одном направлении света сверху.

## 4. Компоненты

❶ Кнопка (верхний ряд, левая): капсула `#2F9E6E`, над ней белая подпись нет. Блик 1 px сверху, кромка тёмная снизу, тень 2 px.

❷ Ручка (верхний ряд, центр): круглая ручка из шлифованного металла с концентрическим бликом, на тёмном кольце шкалы `#2B2520` 25%.

❸ Иконка (верхний ряд, правая): квадрат со скруглёнными углами, жёлтый лист `#FFE27A`, две линии `#C9B45A` и поле `#C8453A` слева. Без текста и без лого.

❹ Индикатор (нижний ряд, центр): матовый белый корпус `#FFFFFF` с блестящей кромкой, полукруглая шкала, стрелка `#F28C28`. Стекла нет, цифр нет.

❺ Поле ввода (нижний ряд, правая): вдавленная ямка `#F4F0E9` с внутренней тенью сверху, ��елёная рамка фокуса `#2F9E6E`, справа плоская кожа `#7A4A2A` с белой строчкой `#F1E6D2` по краю.

Материалы: металл, кожа и бумага. Больше материалов нет. Стекла, размытия и градиентной сетки нет.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#F6F3EE` |
| Зелёный акцент | `#2F9E6E` |
| Блики и корпус | `#FFFFFF` |
| Жёлтый лист | `#FFE27A` |
| Линовка | `#C9B45A` |
| Поле | `#C8453A` |
| Стрелка | `#F28C28` |
| Кожа | `#7A4A2A` |
| Строчка | `#F1E6D2` |
| Металл | `#C9CCCF` → `#8E9296` |
| Тени | `#2B2520` 25% |

## 6. Шрифты

Нет текста.

## 7. Маркеры стиля

→ каждый объект несёт один слой материала, а не весь набор сразу;

→ свет падает сверху на все пять, направление одинаковое;

→ тени короткие, до 3 px в масштабе 576 px, никакой «левитации»;

→ никакого стекла и размытия: Liquid Glass в кадре отсутствует намеренно, чтобы не спутать с постом про стекло.

## 8. Полный набор данных

Текстовых строк: 0. Объектов: 5. Пустых ячеек: 1.

## 9. Промпт

```
Product design illustration, straight-on front view, no perspective, 16:9, 2048x1152 pixels. Five tactile interface objects arranged in a 3 by 2 grid, tightly packed so the objects fill about 75% of the frame height and nearly reach the edges, margins about 6% top and bottom and 4% left and right. The bottom row has two objects centred under the middle and right columns, the bottom left cell stays empty.

Background: warm off-white #F6F3EE, plain, no texture, one soft even light source from the top, identical direction for all five objects.

Top row, left to right:

Object 1, a button: a solid green #2F9E6E rounded rectangle with a 1 pixel white highlight along its top edge, a darker bottom edge and a tight 2 pixel shadow. Size medium.

Object 2, a knob: a brushed aluminium round knob with fine concentric circular brushing and a small specular highlight at the top, set in a dark ring #2B2520 at 25% opacity. Size small.

Object 3, an app icon: a rounded square tile with a yellow paper sheet #FFE27A, two horizontal ruled lines #C9B45A and a thin red margin line #C8453A on the left. No letters, no logo. Size medium.

Bottom row, left to right:

Object 4, an analog gauge: a matte white rounded housing #FFFFFF with a brighter edge on top, a semicircular scale with tick marks and an orange #F28C28 needle, no numbers. Size large.

Object 5, an input well: a recessed rounded field #F4F0E9 with an inner shadow along its top edge, a green #2F9E6E focus ring, and on the right end a flat brown leather patch #7A4A2A with a cream #F1E6D2 stitched seam near its edge. Size wide.

Materials allowed: brushed aluminium, leather and paper. Nothing else. Shadows short and soft, never longer than the knob radius.

No text anywhere in the image.

Avoid: any text, letters, numbers, logos, company logos, real app names, purple, indigo, violet, glass, frosted glass, blur, glassmorphism, neon, gradient mesh, dark background, long floating shadows, perspective tilt, extra objects, hands, people, devices, phone frames, toggle switches.
```

## 10. Чек-лист приёмки

→ ровно пять объектов, сетка 3 на 2, пустая ячейка слева внизу;

→ каждый объект узнаётся без подписи: кнопка, ручка, иконка, индикатор, поле ввода;

→ у каждого объекта один слой материала, без полного набора;

→ объекты занимают около 75% высоты кадра, поля сверху и снизу не шире 6%;

→ ни одного символа текста;

→ нет фиолетового, стекла и переключателей;

→ кадр читается в превью 800 px: пять объектов различимы.
