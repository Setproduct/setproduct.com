# Обложка, три концепции на выбор

## Три провала подряд и их общая причина

**Первый кадр**, окно музыкальной библиотеки. В 400 px читается как скриншот старой
программы. Тезис статьи не аргументирует.

**Второй заход**, каталог плашек, три кнопки, окно с рамой. Всё нарисовано ровно и
симметрично, поэтому выглядит как схема из учебника.

**Третий заход**, верстак, плиты, прибор на бетоне. Оптика стала живой, но ушёл предмет
разговора: это фотография предметов, а не дизайн интерфейсов.

Общий вывод: обложка гайда по интерфейсам обязана показывать интерфейс. Динамика берётся
из композиции, света и глубины вокруг экрана, а не из фактуры металла или бумаги.

## Что должна утверждать обложка

Раздел «Why retro UI came back» даёт семь причин, и все они про сегодняшний день:

→ плоский дизайн 2013 года убрал глубину как сигнал клика;
→ на плотных экранах плоская кнопка неотличима от подписи, и это стоит ошибок;
→ железо вернуло пиксель раньше экранов;
→ фаска рисуется двумя строками CSS;
→ библиотеки с десятками тысяч звёзд сделали вид зависимостью;
→ генераторы выдают один и тот же объект, и фаска стала дешёвым способом быть непохожим;
→ ностальгия идёт с задержкой в 25 лет, поэтому 2001 год попадает в текущий момент.

Ни одна из трёх концепций ниже не изображает эпоху как музейный предмет. В каждой в кадре
работает интерфейс, и в каждой видно, почему он выглядит именно так.

## Общая рамка для всех трёх

| Параметр | Значение |
|---|---|
| Формат | 16:9, мастер 2048×1152 |
| Файл | `public/blog/covers/retro-ui-design-guide.webp` |
| Сюжет | интерфейс на экране, реальное содержимое, читаемые строки |
| Глубина | экран стоит в пространстве, есть блик по стеклу и мягкая тень под корпусом |
| Свет | один направленный источник сверху слева, стекло даёт блик, тени под окнами |
| Текст в кадре | не больше пяти коротких строк, все осмысленные |
| Бренды | вымышленные, реальных логотипов нет |
| Запрет | фиолетовый, индиго, неон, тёмный фон, стеклянный блюр, плавающие объекты без экрана |

Отдельный запрет для всех трёх: кадр не может быть натюрмортом из железа, бумаги или
дерева. Если в кадре нет экрана с интерфейсом, кадр не принят.

---

# Концепция A. Глубина окон

## Идея

Три окна одного и того же приложения висят в пространстве друг над другом и уходят в глубину
по диагонали. Переднее, самое крупное, показывает продукт 2027 года. За ним, чуть в стороне
и под углом, продукт 1997 года. Третьим слоем, уже мягко размытым, продукт 1984 года.

Окна наклонены под разными углами, поэтому кромки не параллельны, и кадр читается как
пространство, а не как сетка. Каждое окно бросает тень на то, что за ним.

Главное в этом кадре: снаружи у окон мягкие современные тени, а внутри переднего окна одна
кнопка имеет жёсткую фаску в один пиксель. Один и тот же экран показывает оба языка глубины
одновременно, и это ровно тезис статьи.

## Что доказывает

Глубина вернулась как сигнал, но не целиком. Продукт 2027 года берёт от ретро не весь
фасад, а один контрол, и держит его на современной поверхности. Причина номер два и
причина номер семь из раздела про возвращение.

## Композиция

| Элемент | Геометрия |
|---|---|
| Фон | тёплый `#F4F1EA` без цветных градиентов, мягкое падение света из левого верхнего угла |
| Окно 2027 | 1180×740 px, x=110, y=250, наклон 6°, резкое, главный объект |
| Окно 1997 | 780×520 px, x=880, y=110, наклон −5°, частично перекрыто, резкость 70% |
| Окно 1984 | 620×420 px, x=1170, y=430, наклон 4°, размытие 6 px |
| Тень 2027 | 26 px вниз вправо, 18% `#232326`, мягкая на 20 px |
| Тень 1997 | 18 px, 14%, мягкая на 14 px |
| Блик | диагональная полоса по стеклу переднего окна, 8% белого, от левого верха к правому низу |
| Ободок | 1 px светлая линия по верхней кромке корпуса, 12% белого |

Переднее окно, содержимое:

| Зона | Что видно |
|---|---|
| Левая рельса | 64 px, иконки 20 px, активный пункт `#000080` |
| Заголовок | `Library`, гротеск 34 px, `#111114` |
| Строки | три строки по 56 px, разделитель 1 px `#ECECEF`, названия и длительности |
| Кнопка | `Play`, 132×44 px, `#D8D3C8`, фаска 1 px `#FFFFFF` сверху слева и `#6B6B66` снизу справа, тень 2 px жёсткая |
| Прогресс | 4 px, заливка `#000080` на 38% |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Фон кадра | `#F4F1EA` | — |
| Поверхность окна 2027 | `#FFFFFF` | — |
| Чернила | `#232326` | 13,89:1 к фону, 15,67:1 к белому |
| Заголовок | `#111114` | 18,85:1 к белому |
| Фаска кнопки | `#D8D3C8` | 10,50:1 к `#232326` |
| Тёмная фаска | `#6B6B66` | 4,75:1 к фону |
| Акцент | `#000080` | 14,19:1 к белому |
| Хром 1997 | `#C0C0C0` | 1,82:1 к белому (декор корпуса) |
| Шапка 1997 | `#000080` | 8,80:1 к `#C0C0C0` |

## Промпт

```
High fidelity art direction of three application windows floating in depth, one behind another, for a design magazine cover. 16:9, 2048x1152 pixels. Subject: user interface software. Every object in the frame is a screen showing an application.

Background: solid warm bone #F4F1EA filling the frame, with a soft falloff of light from the upper left, no coloured gradient, no texture, no table, no props.

Scene: three windows of the same fictional music application, receding along a diagonal, each rotated slightly differently so no edges are parallel.

Front window, 1180 by 740 pixels, top left corner at x=110, y=250, rotated 6 degrees clockwise, in sharp focus, the hero object. Its corner radius is 14 pixels. It casts a soft shadow 26 pixels down and right at 18 percent opacity, blurred 20 pixels, and a thin 1 pixel light line of 12 percent white runs along its top edge, reading as a glass highlight.

Front window content, a 2027 product. A 64 pixel navigation rail on the left with three 20 pixel monochrome icons, the active one marked by a 2 pixel #000080 bar. To its right a smooth neutral grotesque heading "Library" at 34 pixels in #111114. Below it three list rows 56 pixels tall, separated by 1 pixel #ECECEF lines, each row carrying a title in #232326 at 20 pixels and a duration in #6A6862 right aligned: "Slow Dance" and "3:58", "Night Bus" and "4:12", "Paper Moon" and "2:47". Under the rows, one button 132 by 44 pixels filled #D8D3C8 with a 1 pixel bevel, #FFFFFF along the top and left, #6B6B66 along the bottom and right, a hard 2 pixel shadow at its lower right, and the word "Play" centred in #232326. Beside the rows, a 4 pixel progress bar filled 38 percent with solid #000080.

A diagonal specular band crosses the front window glass at 8 percent white, from upper left to lower right, and the pixels of the interface stay crisp under it.

Middle window, 780 by 520 pixels, top left corner at x=880, y=110, rotated 5 degrees counter clockwise, overlapping the front window and partly hidden behind it, sharp but slightly less contrasty. This is the 1997 version of the same app: face #C0C0C0, a 2 pixel raised bevel, a solid #000080 title bar 26 pixels tall with three small square buttons on its right, a vertical 16 pixel scrollbar on the right edge with a #C0C0C0 thumb outlined in #000080, and a short list of the same three titles in black bitmap sans. It casts a soft shadow 18 pixels at 14 percent.

Back window, 620 by 420 pixels, top left corner at x=1170, y=430, rotated 4 degrees clockwise, blurred by 6 pixels, the 1984 version: face #F5F2EA, four short lines of monospaced text at 9 pixels, a solid block cursor, 1 pixel scanlines every 4 pixels, a 1 pixel #C8C2B4 frame.

Optical treatment: the front window is razor sharp, the middle window is slightly softer, the back window is out of focus. A faint reflection of the front window glass sits over the middle window, at 6 percent.

Colour: bone, white, warm grey, charcoal, navy. Nothing saturated beyond #000080. No purple, no indigo, no neon.

Mood: a design tool hero shot, editorial and expensive, three generations of one product in one depth stack.

Avoid: table surfaces, wood, metal plates, paper props, hands, faces, phones, laptops, monitors standing on desks, cables, floating icons without windows, orthographic elevation, symmetric grid, dark background, glow, bloom, bokeh balls, gradient mesh, glassmorphism blur, text other than the strings listed, watermarks, purple, indigo, violet.
```

**Alt:** three app windows of different eras stacked in depth on a pale field

**Сильная сторона.** Первое, что видит читатель, это интерфейс. Глубина и наклон дают
движение, тени под окнами читаются в 400 px, а жёсткая фаска внутри переднего окна
объясняет, что ретро вернулось точечно.

**Риск.** Три окна могут слипнуться в одну кашу, если модель не даст разницы в резкости.
Помогает то, что окна разного размера и стоят под разными углами.

---

# Концепция B. Шов внутри экрана

## Идея

Один экран заполняет кадр целиком, снят под небольшим углом, справа видна кромка корпуса
с ободком, по стеклу идёт косой блик. По диагонали кадр делится швом. Слева сегодняшний
продукт: белая поверхность, радиус 14, тонкие линии, кнопка без заливки. Справа тот же
экран, но поверхность переделана: подложка `#D8D3C8`, фаска 1 px, кнопка стала углублением
с выгравированным словом, справа появилась рельса прокрутки.

Шов проходит не по центру, а от x=1290 сверху до x=820 снизу, поэтому правая часть больше.
На стыке видно ребро: правая половина поднята на 1 px над стеклом и даёт собственную тень.

## Что доказывает

Тренд существует в моменте перехода. Читатель видит сегодняшний экран, который получил
глубину, и понимает причину: справа кнопка читается как кнопка, слева она неотличима от
подписи. Это причина номер два, и она же причина номер шесть.

## Композиция

| Элемент | Геометрия |
|---|---|
| Экран | 2048×1152 целиком, поворот 4°, кромка корпуса справа 14 px |
| Фон | нет, кадр занят экраном, по краям мягкое затемнение 6% |
| Шов | от x=1290 у верхнего края до x=820 у нижнего |
| Ребро | 1 px `#B5AFA3` справа от шва, тень 2 px `#232326` 40% |
| Слева | белая поверхность `#FFFFFF`, радиус 14, линии `#ECECEF` 1 px, кнопка только текст |
| Справа | `#D8D3C8`, фаска 1 px, кнопка углубление 1 px, гравировка |
| Блик | полоса 10% белого через весь экран, от левого верха к правому низу |
| Пыль | три пылинки на стекле, отпечаток в правом нижнем углу |
| Заголовок | `Library`, 46 px, слева `#111114`, справа пиксельный `#232326` |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Слева поверхность | `#FFFFFF` | — |
| Справа поверхность | `#D8D3C8` | — |
| Чернила | `#232326` | 15,67:1 к белому, 10,50:1 к `#D8D3C8` |
| Линии строк | `#ECECEF` | 1,18:1 к белому (декор) |
| Темная фаска | `#6B6B66` | 5,36:1 к белому, 3,59:1 к `#D8D3C8` |
| Акцент | `#000080` | 14,57:1 к `#F7F4EC` |
| Вторичный текст | `#6A6862` | 5,57:1 к белому |

## Промпт

```
High fidelity art direction of one full screen application interface photographed at a slight angle, half of it still contemporary and half remade with retro surface treatment. 16:9, 2048x1152 pixels. Subject: a user interface filling the whole frame.

Framing: the screen fills the entire frame edge to edge, rotated 4 degrees clockwise so the content sits very slightly tilted. At the right edge a 14 pixel strip of dark anodised aluminium bezel is visible, with a 1 pixel specular line along its inner edge, so the viewer reads a display and not a sheet of paper. The very edges of the frame darken by 6 percent, like a lens falloff.

Surface: behind the interface there is glass. A diagonal specular band of 10 percent white runs from the upper left to the lower right across the whole screen, brightest in the middle and fading at both ends. Three dust specks sit on the glass, and a faint fingerprint smudge sits in the lower right corner.

The seam: an interface boundary runs from the top edge at x=1290 down to the bottom edge at x=820, splitting the screen into a smaller left region and a larger right region. Along the seam the right side stands 1 pixel proud of the glass and casts a 2 pixel shadow of #232326 at 40 percent, and a 1 pixel line of #B5AFA3 runs down the raised edge.

Left of the seam, the present default: pure #FFFFFF surface with a 14 pixel corner radius, a smooth neutral grotesque heading "Library" at 46 pixels in #111114, three list rows 64 pixels tall separated by 1 pixel #ECECEF hairlines with titles in #232326 at 22 pixels and durations in #6A6862 right aligned reading "Slow Dance" and "3:58", "Night Bus" and "4:12", "Paper Moon" and "2:47", and one button that is only the word "Play" in #232326 with no fill, no border and no shadow.

Right of the seam, the same screen with the surface rebuilt: face #D8D3C8 matte laminate, zero corner radius, a 1 pixel bevel running around the region with #FFFFFF along the top and left and #6B6B66 along the bottom and right. The same heading "Library" at the same 46 pixel cap height, now set in a squared pixel typeface in #232326. The same three rows, now separated by 2 pixel inset grooves, each groove carrying a 1 pixel #FFFFFF highlight above it. The same button, now a 1 pixel deep recess with a reversed bevel, dark inside at the top left and light at the bottom right, holding the word "Play" laser etched in #232326. A 16 pixel vertical scrollbar appears on the right edge of this region, track #C0C0C0, thumb #C0C0C0 outlined in 1 pixel #000080, and a small square resize grip below it.

Consistency rules: the three row titles, the three durations and the heading are identical on both sides of the seam, in the same positions, at the same size. Only the surface language differs. Nothing crosses the seam, no element is split in half.

Colour: white, warm laminate grey, charcoal, navy. Nothing saturated beyond #000080. No purple, no indigo, no neon.

Mood: a screenshot caught halfway through a redesign. Precise, editorial, expensive.

Avoid: paper, tables, wood, metal plates as objects, hands, faces, cables, devices standing on desks, monitors in rooms, straight on elevation view, symmetric split, centred seam, dark background, glow, bloom, bokeh balls, gradient mesh, glassmorphism panels, text other than the strings listed, watermarks, purple, indigo, violet.
```

**Alt:** one app screen split diagonally, modern white half and bevelled grey half

**Сильная сторона.** Один экран, значит читатель сразу понимает, о чём гайд. Шов и
поднятое ребро дают движение, а две половины показывают причину без подписи. В 400 px
крупный заголовок и кнопка на месте.

**Риск.** Модель любит делать шов ровно по центру, и тогда кадр становится учебным
сравнением. Спасают смещение шва, поворот и блик.

---

# Концепция C. Кнопка нажата

## Идея

Крупный план одного контрола внутри работающего интерфейса. Кнопка занимает две трети
кадра, она нажата: фаска перевёрнута, светлая линия ушла на нижнюю и правую кромку, тень
исчезла, внутри появилось тёмное углубление. Вокруг, уже мягко размытые, видны части
настоящего экрана: заголовок сверху, полоса прогресса справа, край списка слева.

На таком масштабе видна пиксельная сетка экрана и подложка субпикселя, поэтому кадр
читается как макро по живому интерфейсу, а не как векторная иконка.

## Что доказывает

Раздел «The anatomy of one control» и вся логика дозировки. Один контрол несёт смысл
целого приёма: ретро работает, когда у кнопки есть физика, и ломается, когда физику
раздувают на весь экран.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | макро 100 мм, f/4, угол 18° к плоскости экрана, лёгкий крен 3° |
| Кнопка | 1320×420 px, центр кадра чуть левее и выше середины |
| Нажатие | углубление 2 px, светлая линия внизу и справа, тень снята |
| Заголовок | `Now playing` вверху, 54 px, размытие 3 px |
| Прогресс | справа, заливка `#000080` на 62%, размытие 4 px |
| Список | слева, край строки, размытие 5 px |
| Стекло | блик 12% белого, две пылинки, отпечаток на нижней кромке кнопки |
| Сетка | видна на кнопке и вокруг, шаг 4 px при мастере |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Поверхность | `#D8D3C8` | — |
| Светлая кромка | `#FFFFFF` | 1,46:1 к `#D8D3C8` (декор) |
| Тёмная кромка | `#6B6B66` | 3,59:1 к `#D8D3C8` |
| Углубление | `#C9C4B6` | — |
| Чернила | `#232326` | 10,50:1 к `#D8D3C8` |
| Акцент | `#000080` | 10,73:1 к `#D8D3C8` |

## Промпт

```
High fidelity macro shot of a single pressed control inside a live application interface. 16:9, 2048x1152 pixels. Subject: one control belonging to a user interface, seen at close range on a screen.

Camera: 100mm macro at f/4, tilted 18 degrees to the screen plane, with a 3 degree roll, so the control fills the frame on a slight diagonal. Focus sits on the control face. The interface around it falls out of focus within 60 pixels of the control edge.

Screen surface: the control is drawn on a #D8D3C8 matte laminate face with a visible 4 pixel pixel grid running through it, and a faint RGB subpixel texture at this magnification. A diagonal specular band of 12 percent white crosses the glass from the upper left, brightest just above the control. Two dust specks and one fingerprint smudge sit on the glass near the lower edge.

The control: a button 1320 by 420 pixels, positioned just left of centre and slightly above the middle, in its pressed state. It is recessed 2 pixels into the surface. Because it is pressed, the bevel is inverted: a 3 pixel #FFFFFF line runs along the bottom and right edges catching the light, a 3 pixel #6B6B66 line runs along the top and left edges, and the interior is a 2 pixel deep well of #C9C4B6. There is no drop shadow at all. Inside the well, in a squared pixel typeface at 96 pixel cap height, the word "Play" is etched in #232326, its glyph edges aligned to the 4 pixel grid with no anti-aliasing.

Interface fragments around the control, all softly out of focus but clearly readable as software:

Above the control, cut by the top edge of the frame, the heading "Now playing" at 54 pixels in a smooth neutral grotesque, colour #232326, blurred by 3 pixels.

To the right, at 4 pixels of blur, a horizontal progress bar 18 pixels tall with a solid #000080 fill at 62 percent and a square thumb with no bevel.

To the left, at 5 pixels of blur, the right edge of a list: two rows of 64 pixel height separated by a 1 pixel #ECECEF line, carrying the partial words "Slow Dance" and "Night Bus" in #232326.

Bottom right corner, out of focus: three small diagonal resize lines and the edge of a 16 pixel scrollbar track.

Colour: warm laminate grey, white, charcoal, navy. Nothing saturated beyond #000080. No purple, no indigo, no neon.

Mood: the anatomy plate of a design system, photographed on a live product. Tactile, precise, one control at a time.

Avoid: physical plastic buttons, metal hardware, paper, tables, wood, hands, fingers, cursors drawn as arrows, faces, cables, whole devices, orthographic vector illustration, perfectly centred symmetric composition, glow, bloom, bokeh balls, gradient mesh, text other than the strings listed, watermarks, purple, indigo, violet.
```

**Alt:** macro of a pressed bevelled play button inside a blurred app interface

**Сильная сторона.** Самый честный кадр про дизайн интерфейса: одна кнопка, видно
состояние и физику. Зерно и пиксельная сетка дают фактуру, размытие вокруг держит контекст.

**Риск.** На обложке в 400 px может прочитаться как текстура, а не как интерфейс. Помогает
то, что заголовок и прогресс остаются в кадре.

---

# Сравнение

| | A, глубина окон | B, шов внутри экрана | C, кнопка нажата |
|---|---|---|---|
| Что изображено | три поколения приложения в пространстве | один экран, переделанный наполовину | макро по нажатой кнопке |
| Что доказывает | глубина вернулась точечно, а не целиком | тренд существует в переходе | приём держится на одном контроле |
| Где динамика | наклон, тень на тень, разная резкость | шов по диагонали, блик, ребро | ракурс и глубина резкости |
| Читается в 400 px | высокая | высокая | средняя |
| Содержимое | три сценария музыки, девять строк | один сценарий в двух языках | один контрол и три обрывка |
| Сложность генерации | высокая | средняя | средняя |
| Главный риск | окна слипнутся | шов встанет по центру | прочитается как текстура |

# Рекомендация

**A.** Полнее всех отвечает на оба вопроса сразу: показывает интерфейс и показывает, что
ретро вернулось точечно. Три поколения в глубине дают движение и смысл, а жёсткая фаска
внутри современного окна говорит за статью без единого слова.

**B** самый простой в генерации и самый однозначный по смыслу.

**C** лучший из трёх как кадр внутри статьи, чем как обложка.

# Что дальше

`01-cover.md` и `all-prompts.md` не изменены, там пока прежняя обложка. После выбора:

→ переписать `01-cover.md` под выбранную концепцию;
→ пересобрать `all-prompts.md` генератором;
→ обновить `coverImageAlt` в шапке поста (сейчас там `A 1995 music library window with a
  bevelled play button and a track list`);
→ прогнать сверку промптов и коммит.
