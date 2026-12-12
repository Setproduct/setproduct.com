# Обложка, три концепции на выбор

## Что было не так с предыдущей попыткой

Первая обложка (окно музыкальной библиотеки) и три концепции из первой версии этого файла
провалились по одной причине: промпты были написаны языком схемы. В них стояло
«orthographic», «straight-on», «zero gradients», «symmetric grid», «matte and untextured».
Модель честно нарисовала то, что просили: ровную векторную раскладку при равномерном свете.
Такая картинка читается как техническая иллюстрация, а не как кадр, на который хочется
нажать.

Кликабельность дают другие вещи:

→ глубина: объекты стоят в пространстве, а не лежат на плоскости;
→ свет: один направленный источник, длинные читаемые тени, а не заливка;
→ материал: ворс бумаги, шлифовка металла, пыль, отпечаток пальца, скол краски;
→ ось: диагональ вместо симметрии, кадр срезан по краю;
→ оптика: макро, малая глубина резкости, размытие дальнего плана;
→ действие: кнопка нажата, ползунок сдвинут, прогресс на середине.

## Общая техническая рамка для всех трёх

| Параметр | Значение |
|---|---|
| Формат | 16:9, мастер 2048×1152 |
| Файл | `public/blog/covers/retro-ui-design-guide.webp` |
| Оптика | макро или короткий телеобъектив, 3/4 сверху, наклон 30–38° |
| Свет | один направленный источник сверху слева, тени вправо вниз, слабая подсветка в тенях |
| Глубина | ближний объект резкий, дальний уходит в мягкое размытие |
| Поверхность | тёплая бумага `#F4F1EA` с видимым ворсом и пылью |
| Композиция | диагональ, один объект выходит за край кадра |
| Текст | не больше одного-двух слов, выгравированных или напечатанных |
| Бренды | вымышленные, реальных логотипов нет |
| Запрет | фиолетовый, индиго, неон, градиентные заливки, стеклянный блюр |

Общий запрет для всех трёх промптов: ортогональная проекция, симметричная сетка, равномерный
свет, чистый вектор. Именно они превращали прошлые кадры в диаграмму.

---

# Концепция A. Верстак

## Идея

Интерфейсные детали сделаны как настоящие железные вещи и сфотографированы на верстаке:
кнопка `Save` выфрезерована из алюминиевого бруска, полоса прокрутки прикручена к столу
как реальная рельса, полоса прогресса прорезана в бумажном блоке, пиксельная рамка собрана
из керамических плиток.

Это буквальное прочтение тезиса из FAQ: retromorphism это язык, в котором интерфейс ведёт
себя как физический прибор. Кадр показывает, что будет, если приём довести до материала.

## Что доказывает

Ретро не про ностальгию по картинке. Оно про вес, фаску, шаг и щелчок. Дизайнер, который
понимает, как ведёт себя настоящая фаска под косым светом, нарисует её правильно и на экране.

Кадр цепляет не темой, а фактурой: шлифованный металл, ворс бумаги, стружка от карандаша.
Это то, чего нет ни в одном скриншоте.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 100 мм макро, f/5.6, 3/4, 34° над столом, точка съёмки справа снизу, крен 6° |
| Свет | софтбокс сверху слева, 22° над плоскостью, длинные тени вправо вниз |
| Подсветка | отражение справа, 8%, чтобы тени не проваливались в чёрное |
| Стол | бумага `#F4F1EA`, ворс, пыль, бледное кольцо от стакана в правом верхнем углу |
| Объект 1 | кнопка 340×110×26 мм, передний план слева, резкая |
| Объект 2 | рельса прокрутки 46×420 мм, средний план слева, 60% размера |
| Объект 3 | прогресс 300 мм, справа, мягкое размытие |
| Объект 4 | керамические плитки 18 мм, дальний план, сильно размыты |
| Мелочь | стружка карандаша, отпечаток на металле, алюминиевая пыль, скол синей краски |
| Тень кнопки | 18 мм, край резкий |

Фаска кнопки в кадре состоит из двух ступеней, и это главное: 3 мм светлая `#F2EFE8`
с жёстким бликом по верхней и левой кромке, 3 мм тёмная `#6B6B66` по нижней и правой.
Внутри углубление 4 мм с выгравированным словом.

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Стол | `#F4F1EA` | — |
| Блик на фаске | `#F2EFE8` | 1,02:1 к столу (декор) |
| Шлифованный алюминий | `#D8D3C8` | — |
| Тёмная фаска | `#6B6B66` | 4,75:1 к столу |
| Чернила гравировки | `#232326` | 13,89:1 к столу, 10,50:1 к алюминию |
| Краска ползунка | `#000080` | 14,19:1 к столу |
| Латунь прогресса | `#A89878` | только заливка |
| Тень | `#232326` при 70% | — |

Насыщенных пятен два: синяя краска и латунь.

## Промпт

```
Editorial macro photograph of physical hardware versions of retro user interface parts, arranged on a workbench, shot for a design magazine. 16:9, 2048x1152 pixels.

Camera: 100mm macro lens at f/5.6, three quarter view from 34 degrees above the tabletop, camera placed at the lower right of the scene looking up-table, with a 6 degree roll so all horizontals run slightly diagonal. The nearest object is razor sharp, the far edge of the scene dissolves into soft blur.

Light: one large softbox high at the upper left, 22 degrees above the table plane, raking across the surface so that paper fibre and metal brushing both catch light. Long directional shadows fall to the lower right, their edges visible and crisp. A very dim bounce fill from the right at 8 percent keeps shadow interiors readable. No ambient evenness, no light from the camera.

Surface: warm bone paper #F4F1EA with visible cold pressed fibre, a scatter of fine dust, one faint circular water ring ghost in the upper right corner, and the paper grain standing up under the raking light.

Object 1, front left, largest and in sharp focus: a machined aluminium button, 340 by 110 by 26 millimetres, standing on the table. Its top face is brushed aluminium #D8D3C8 with fine horizontal brush lines. Around the top edge runs a two step bevel milled into the metal: a 3 millimetre bright chamfer #F2EFE8 holding one hard specular line along the top and left, and a 3 millimetre darker chamfer #6B6B66 on the bottom and right. In the centre sits a rectangular recess 4 millimetres deep, and inside it, laser etched in charcoal #232326, the word "Save" set in a squared pixel typeface. Two countersunk screws sit in the near edge. The button throws one hard shadow 18 millimetres long to the lower right.

Object 2, middle left, behind and above object 1 at 60 percent of its visual size: a scrollbar machined as a real rail. A brushed steel channel 46 millimetres wide and 420 millimetres long, screwed to the table with four visible slotted screws, carrying a knurled slider of #C0C0C0 aluminium about one third down its length. The slider is engraved with a 1 millimetre line of #000080 paint around its perimeter and three fine diagonal grip cuts on its lower face.

Object 3, right side, mid ground, in soft focus: a progress bar cut as an inset channel into a block of the same bone paper, 300 millimetres long and 34 millimetres wide, filled exactly 41 percent with a solid brass plate #A89878. The brass edge is one clean vertical step. Fine milling marks run along the floor of the empty part of the channel.

Object 4, far back left, heavily out of focus: a short run of small glazed ceramic tiles 18 millimetres square, matte charcoal #232326, laid in an L shape, reading as a pixel border at close range.

Details at natural scale, scattered without arrangement: three 0.5 millimetre pencil shavings, one fingerprint smudge on the aluminium, a dusting of fine aluminium turnings, one small chip of blue-grey paint #000080.

Colour: everything lives between #F4F1EA and #232326. The only saturated accents are the engraved #000080 paint line and the brass. No purple, no indigo, no neon.

Mood: a toolmaker bench photographed for a print magazine. Weight, precision, real material, visible wear.

Avoid: floating elements, symmetric layouts, straight on elevation views, isometric vector diagrams, even lighting with no shadow, gradients, glow, bokeh balls, hands, faces, screens, laptops, keyboards, text other than the single etched word, watermarks, purple, indigo, violet, glass blur, plastic toy look, cartoon shading, clean new objects with no wear.
```

**Alt:** machined aluminium save button, steel scrollbar and brass progress bar on a workbench

**Сильная сторона.** Единственная концепция, которая переводит тему из «нарисовано» в
«сделано». Макро с ворсом и стружкой невозможно спутать со скриншотом, и в 400 px остаётся
крупная фактура металла и длинная тень.

**Риск.** Модель может сделать из этого продуктовый рендер на белом, с идеальными краями.
Тогда кадр станет похож на рекламу гаджета. Лечится требованиями к износу, пыли и жёсткой
тени, они в промпте прописаны отдельно.

---

# Концепция B. Стопка эпох в глубину

## Идея

Пять интерфейсных панелей существуют как толстые плиты 22 мм с видимым срезом и стоят
стопкой в изометрической глубине. Каждая плита сдвинута назад и вверх, между ними воздух
и падающая тень, ближняя срезана краем кадра.

Срез плиты слоистый, как у фанеры или акрила: видно, что эпоха это слой материала, который
лежит на предыдущем. Это прямая метафора наслоения стилей.

## Что доказывает

Ретро-языки не сменяют друг друга, они накапливаются. Дизайнер 2027 года работает со всеми
шестью сразу и выбирает, какой слой поднять. Раздел «The six types that differ in practice»
и вся логика дозировки.

Глубина и перспектива дают то, чего не было в сетке 3×2: движение взгляда по диагонали
вглубь кадра.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 85 мм, f/4, угол 32° над плоскостью, точка съёмки справа, диагональ стопки уходит влево вверх |
| Плиты | 22 мм толщиной, 620×400 мм лицевая сторона |
| Смещение | каждая следующая на 120 мм назад и 92 мм вверх |
| Поворот | каждая следующая повёрнута на 7° против часовой |
| Ближняя плита | срезана правым и нижним краем кадра |
| Свет | жёсткий, сверху справа, тени падают влево вниз на стол и на соседнюю плиту |
| Срез | слоистый: 1 мм светлый, 2 мм тёмный через каждые 4 мм, как у фанеры |
| Стол | `#F4F1EA`, ворс, длинная тень всей стопки уходит за кадр |

Слои по порядку от ближнего:

| № | Эпоха | Лицо плиты |
|---|---|---|
| 1 | 2027 | белая панель, крупный гладкий заголовок, две линии фаски по краю |
| 2 | 2001 | гель, полупрозрачные вертикальные полосы, скругление 12 мм |
| 3 | 1997 | `#C0C0C0`, фаска 2 мм, синяя шапка `#000080`, бегунок прокрутки |
| 4 | 1991 | белый с полосатым заголовком, рамка 1 мм, чёрно-белый |
| 5 | 1983 | бумага `#F5F2EA`, моноширинный текст, блок-курсор, сканлайны |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Стол | `#F4F1EA` | — |
| Срез, светлый слой | `#E8E3D6` | — |
| Срез, тёмный слой | `#B5AFA3` | 1,93:1 к столу |
| Панель system | `#C0C0C0` | — |
| Чернила | `#232326` | 13,89:1 к столу |
| Шапка и бегунок | `#000080` | 14,19:1 к столу |
| Заголовок 2027 | `#111114` | 16,71:1 к столу |
| Lapis | `#2F6A45` | 5,85:1 (только одна строка на панели 1983) |

## Промпт

```
Editorial photograph of five thick interface panels standing in a receding stack, taken at a low three quarter angle. 16:9, 2048x1152 pixels.

Camera: 85mm lens at f/4, positioned 32 degrees above the table plane, off to the right of the stack, with the stack running diagonally from the near right corner up towards the left background. The nearest panel is cut off by the right and bottom edges of the frame. Focus sits on the second panel from the front; the furthest panel is soft.

Light: one hard directed source high on the right, 28 degrees above the table, throwing long shadows down and to the left. Each panel casts a shadow onto the panel behind it and onto the table, and those shadows are visible as soft edged bands of darkness. A weak fill from the left front at 10 percent stops the shadow side from going solid. Nothing is evenly lit.

Surface: warm bone paper #F4F1EA with visible fibre, a few dust motes, one 2 millimetre dent in the paper near the front edge. The stacked shadow of all five panels runs off the bottom left edge of the frame.

The panels: each is a slab 22 millimetres thick with a visible cut edge, 620 by 400 millimetres on its face. Each slab is offset 120 millimetres deeper into the scene and 92 millimetres higher than the one in front of it, and rotated 7 degrees counter clockwise relative to it, so the stack fans open like a hand of cards. The cut edge of every slab is laminated, alternating 1 millimetre of #E8E3D6 and 2 millimetres of #B5AFA3 every 4 millimetres, so each panel reads as a layer of material sitting on the layer behind it.

Panel 1, nearest, cut by the frame: 2027. Pure white face, one smooth neutral grotesque heading "Now" 64 millimetres tall in #111114, and around the slab edge only two bevel lines, 1 millimetre #FFFFFF on top and left and 1 millimetre #6B6B66 on bottom and right.

Panel 2, sharp: 2001. A gel panel, face ruled with vertical stripes 6 millimetres wide alternating #FFFFFF and #EEF1F8, a 12 millimetre rounded corner, a 2 millimetre inner highlight along the top edge and a wet looking specular streak running down the left side.

Panel 3: 1997. Face of #C0C0C0 with a 2 millimetre raised bevel, a solid #000080 title bar 26 millimetres tall across the top with three tiny square buttons at its right, and a 16 millimetre vertical scrollbar on its right edge with a #C0C0C0 thumb outlined in #000080.

Panel 4: 1991. White face with a pinstriped title band, 1 millimetre #B5AFA3 lines every 4 millimetres, a 1 millimetre black outer frame, and a small square close box at the left of the band.

Panel 5, furthest and softest: 1983. Face of #F5F2EA carrying four short lines of monospaced text at 9 millimetres, a solid 10 by 16 millimetre block cursor, and 1 millimetre scanlines every 4 millimetres.

Colour: the stack stays inside a bone to charcoal range, with #000080 as the only saturated colour and one single line of #2F6A45 text on the furthest panel. No purple, no indigo, no neon.

Mood: five layers of the same material pulled apart to show the construction. Physical, weighty, shot on a real table.

Avoid: orthographic projection, straight on elevation, symmetric grid, floating objects, even studio light, glow, bloom, bokeh balls, reflections of the room, hands, faces, screens, devices, cables, text other than the few words listed, watermarks, purple, indigo, violet, glass blur, plastic toy look.
```

**Alt:** five thick interface slabs fanned in depth, each a different retro era

**Сильная сторона.** Перспектива и слоистый срез сами по себе движение, а не сетка.
Дальний план мягко уходит, взгляд ведут по диагонали. В 400 px читается крупный срез и
тёмная шапка плиты.

**Риск.** Пять плит с разными стилями это плотно. Если модель смешает текстуры между
плитами, кадр развалится в кашу. Помогает то, что палитра узкая, а срез один и тот же
у всех пяти.

---

# Концепция C. Три панели у стены

## Идея

Три интерфейсные плиты прислонены к студийной стене и стоят на полу под небольшими разными
углами, как картины перед развеской. Снято снизу, с уровня колена, длинные косые тени уходят
по полу. На каждой плите одно и то же слово `Save` в своей эпохе.

Свет падает почти параллельно стене, поэтому плиты читаются как объёмные предметы, а не
как картинки. Разные углы наклона дают три разных ракурса одной и той же вещи.

## Что доказывает

Фаска не умерла, она ушла в 2013 и вернулась. Зрелый ответ 2027 года: две линии вместо
четырёх. Это финал статьи и вся логика дозировки, показанная без слов.

Кадр снят как редакционная съёмка, поэтому обложка выглядит дорого, а не как учебная
инфографика.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 50 мм, f/2.8, высота 620 мм от пола, взгляд вверх на 8°, смещение влево от центра |
| Плиты | 520×640 мм, толщина 30 мм, стоят на полу |
| Наклон | к стене 8°, 11° и 14°, третья ближе всех к стене |
| Расстояние | 180 мм между плитами по горизонтали |
| Свет | почти параллельно стене, справа налево, тени уходят по полу влево |
| Пол | `#EDE9DF`, бетон с мелкими точками, видна линия стыка у нижнего края |
| Стена | `#F4F1EA`, штукатурка, лёгкая зернистость |
| Тени | 900 мм длиной, край мягкий на 40 мм |
| Плита 1 | 1995, `#C0C0C0`, четыре линии по 3 мм, тень 8 мм |
| Плита 2 | 2013, белая, рамка 1 мм, скругление 10 мм, глубины нет |
| Плита 3 | 2027, `#EFEDE7`, две линии по 1 мм, тень 3 мм, скругление 6 мм |

Слово `Save` на всех трёх одной высоты, разный только шрифт: растровый без сглаживания
у 1995, гладкий гротеск у остальных.

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Стена | `#F4F1EA` | — |
| Пол | `#EDE9DF` | — |
| Плита 1995 | `#C0C0C0` | — |
| Чернила | `#232326` | 13,89:1 к стене, 10,50:1 к `#C0C0C0` |
| Тёмная линия | `#6B6B66` | 4,75:1 к стене |
| Плита 2027 | `#EFEDE7` | — |
| Светлая линия | `#FFFFFF` | 1,06:1 к стене (декор) |

## Промпт

```
Editorial photograph of three thick interface panels leaning against a studio wall, shot from low down. 16:9, 2048x1152 pixels.

Camera: 50mm lens at f/2.8, lens height 620 millimetres above the floor, aimed 8 degrees upwards, placed 160 millimetres left of the panel group so the whole composition leans. The middle panel is in focus, the left panel is slightly soft, the right panel holds.

Light: one large source placed almost parallel to the wall, high on the right, grazing the wall from the side so that plaster texture and the panel thickness both read. Shadows from each panel run 900 millimetres across the floor to the left with a 40 millimetre soft edge. A 6 percent fill from the camera side keeps the shadow faces open. The wall gets visibly darker towards the left edge of the frame. No even lighting.

Set: floor of warm concrete #EDE9DF with fine aggregate speckles and one hairline joint running across the bottom of the frame. Wall of #F4F1EA plaster with light grain, one thin 1 millimetre crack above the middle panel. Both surfaces are worn and real, with dust in the corner where wall meets floor.

The panels: three rigid boards 520 by 640 millimetres and 30 millimetres thick, standing on the floor and leaning back against the wall at 8 degrees, 11 degrees and 14 degrees respectively, spaced 180 millimetres apart. Because the angles differ, each board presents a slightly different foreshortening, and the light catches each one differently. The cut edges of all three show a 2 millimetre white core beneath a coloured face, like foam board.

Panel 1, left, 1995: face of #C0C0C0 with a raised edge built from four bands of 3 millimetres, #FFFFFF along the top and left, #6B6B66 along the bottom and right, and a hard 8 millimetre shadow painted at its lower right. The word "Save" is centred on the face in black bitmapped sans with squared stroke terminals, no anti-aliasing, aligned to a pixel grid, 46 millimetres tall.

Panel 2, middle, sharp, 2013: face of #FFFFFF with a single 1 millimetre border of #E2E2E6, a 10 millimetre corner radius, no bevel and no shadow of any kind. The word "Save" is centred in a smooth neutral grotesque, 46 millimetres tall, black and anti-aliased.

Panel 3, right, 2027: face of #EFEDE7 with a 6 millimetre corner radius and exactly two edge lines of 1 millimetre, #FFFFFF along the top and left, #6B6B66 along the bottom and right, and a hard 3 millimetre shadow at its lower right. The word "Save" is centred in the same smooth grotesque, black.

Colour: bone, concrete grey, warm off white, charcoal. Nothing saturated. No purple, no indigo, no neon.

Mood: three boards waiting to be hung in a gallery, photographed for a design annual. Quiet, precise, expensive.

Avoid: orthographic projection, straight on elevation, symmetric hanging, floating panels, framed pictures on the wall, galleries with visitors, hands, faces, ladders, tools, even light, glow, bloom, gradient mesh, text other than the single repeated word, watermarks, purple, indigo, violet, glass blur, glossy plastic.
```

**Alt:** three interface boards leaning on a plaster wall, each with a save button

**Сильная сторона.** Самый спокойный из трёх и самый «редакционный». Разные наклоны
дают объём без перспективных искажений, длинные тени читаются в любом размере, а одна и
та же надпись трижды делает аргумент очевидным.

**Риск.** По композиции это всё ещё «три объекта в ряд». Кадр спасают только наклон,
свет и низкая точка. Если модель поставит плиты ровно, получится та же схема, что и в
первой версии, только с тенями.

---

# Сравнение

| | A, верстак | B, стопка в глубину | C, три панели у стены |
|---|---|---|---|
| Что изображено | железные версии контролов на столе | пять плит веером в перспективе | три плиты, прислонённые к стене |
| Материал в кадре | металл, латунь, керамика, бумага | слоистый срез, гель, пластик | штукатурка, бетон, пенокартон |
| Что доказывает | интерфейс как физический прибор | эпохи накапливаются слоями | фаска вернулась, брать две линии |
| Глубина | макро, малая ГРИП | сильная перспектива | низкая точка, длинные тени |
| Читаемость в 400 px | высокая | средняя | высокая |
| Текст в кадре | одно слово | два слова и три подписи | одно слово трижды |
| Сложность генерации | высокая | высокая | средняя |
| Риск | уедет в продуктовый рендер | смешает фактуры плит | встанет ровно и станет схемой |

# Рекомендация

**A.** Он единственный делает то, чего не может скриншот: показывает приём в материале.
Крупная фаска под косым светом, латунь и стружка читаются на любом размере, а тема
«интерфейс как прибор» звучит без единого слова объяснения.

**C** ближе всего к аргументу про 2027 год, и его проще всего спасти: наклон и низкая
точка задают объём сами.

**B** самый красивый, но самый хрупкий: пять разных фактур в одном кадре модель легко
смешает.

# Что дальше

`01-cover.md` и `all-prompts.md` не изменены, там пока прежняя обложка. После выбора:

→ переписать `01-cover.md` под выбранную концепцию;
→ пересобрать `all-prompts.md` генератором;
→ обновить `coverImageAlt` в шапке поста (сейчас там `A 1995 music library window with a
  bevelled play button and a track list`);
→ прогнать сверку промптов и коммит.
