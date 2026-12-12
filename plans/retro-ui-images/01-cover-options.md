# Обложка, три концепции на выбор

## Где я ошибся дважды

**Первая обложка** показывала окно музыкальной библиотеки. В 400 px это читается как скриншот
старой программы, и тезис статьи такая картинка не аргументирует.

**Вторая попытка** (три концепции с верстаком, стопкой плит и панелями у стены) исправила
оптику, но сохранила главную ошибку: во всех трёх кадрах был только прошлый век. Вещи,
плиты, эпохи. Смотрящий видел музей, а статья про то, почему приём вернулся **сейчас** и
что он делает в продукте 2027 года.

## Что статья утверждает про «сейчас»

Раздел «Why retro UI came back» перечисляет семь причин, и каждая сегодняшняя:

→ в 2013 году плоский дизайн убрал последнюю текстуру, и глубина исчезла как сигнал клика;
→ плотные экраны сделали плоскую кнопку двусмысленной, а ошибка в сорока строках настроек
стоит дорого;
→ железо вернуло пиксель раньше экранов: карманные устройства с одноразрядным дисплеем
доказали, что видимая пиксельная сетка несёт бренд;
→ фаска рисуется двумя строками CSS, а не спрайтом и не nine-slice;
→ сообщество собрало готовые библиотеки с десятками тысяч звёзд, и вид стал зависимостью;
→ генераторы интерфейсов выдают один и тот же объект: белая карточка, радиус 16, тень 8%;
→ ностальгия идёт с задержкой в 25 лет, поэтому 2001 год попадает ровно в текущий момент.

Обложка должна показывать один из этих механизмов в действии, а не предмет из прошлого.

## Общая техническая рамка для всех трёх

| Параметр | Значение |
|---|---|
| Формат | 16:9, мастер 2048×1152 |
| Файл | `public/blog/covers/retro-ui-design-guide.webp` |
| Оптика | макро или 50–85 мм, 3/4, наклон 30–38°, ближний объект резкий |
| Свет | один направленный источник, длинные читаемые тени, слабая подсветка в тенях |
| Материал | видимый ворс бумаги, шлифовка, пыль, отпечаток, скол |
| Композиция | диагональ, один объект выходит за край кадра |
| Сюжет | сегодняшний продукт, в котором прошлое работает как материал |
| Текст | одно-два слова, выгравированные или напечатанные |
| Бренды | вымышленные, реальных логотипов нет |

Запрет для всех трёх: ортогональная проекция, симметричная сетка, равномерный свет, чистый
вектор, фиолетовый, индиго, неон, градиентные заливки, стеклянный блюр. Плюс отдельный
запрет: кадр не может состоять только из предметов прошлого века.

---

# Концепция A. Шов

## Идея

Одна панель интерфейса снята макро в момент превращения. Левая часть кадра это типичный
продукт 2026 года: белая поверхность, радиус 16, мягкая тень 8%, гладкий гротеск. Правая
часть той же панели уже переделана: поверхность приподнята на 1,5 мм, по кромке идёт фаска
2 px, тень стала жёсткой, текст сел на пиксельную сетку.

Граница проходит по диагонали через весь кадр и выглядит как шов или как кромка, с которой
сняли плёнку. По шву видно физическое ребро: 1,5 мм металла поднимаются над бумагой и дают
собственную тень 1 мм.

## Что доказывает

Тренд существует в моменте перехода, а не в готовом виде. Читатель видит не «старый
интерфейс», а «сегодняшний интерфейс, который получил глубину», и понимает, зачем это
делают: справа кнопка читается как кнопка, слева она неотличима от подписи.

Это причина номер два и номер шесть из раздела «Why retro UI came back» в одном кадре.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 100 мм макро, f/5.6, 36° над плоскостью, крен 7°, точка съёмки справа снизу |
| Свет | софтбокс сверху слева, 20°, длинные тени вправо вниз |
| Подсветка | отражение справа 8%, тени не проваливаются |
| Основа | бумага `#F4F1EA`, ворс, пыль, бледное кольцо от стакана в правом верхнем углу |
| Шов | диагональ от x=1180 у верхнего края до x=760 у нижнего |
| Левая зона | плоская панель, радиус 16, тень 24 px при 8%, гротеск сглажен |
| Правая зона | панель поднята на 1,5 мм, фаска 2 px `#FFFFFF` и `#6B6B66`, тень 8 px `#232326` 70% |
| Ребро | 1,5 мм, своя тень 1 мм вдоль шва |
| Мелочь | отпечаток на правой части, стружка карандаша, две пылинки на левой |
| Кнопка | `Save` в правой зоне, углубление 1 мм, гравировка `#232326` |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Бумага | `#F4F1EA` | — |
| Панель слева | `#FFFFFF` | — |
| Рамка слева | `#E2E2E6` | 1,29:1 к белому (декор) |
| Панель справа | `#D8D3C8` | — |
| Светлая фаска | `#FFFFFF` | 1,02:1 к бумаге (декор) |
| Тёмная фаска | `#6B6B66` | 4,75:1 к бумаге |
| Чернила | `#232326` | 13,89:1 к бумаге, 10,50:1 к `#D8D3C8` |
| Акцент | `#000080` | 14,19:1 к бумаге |
| Тень | `#232326` 70% | — |

## Промпт

```
Editorial macro photograph of a single interface panel caught halfway through a change of surface treatment, shot for a design magazine. 16:9, 2048x1152 pixels.

Camera: 100mm macro at f/5.6, three quarter view from 36 degrees above the panel, camera placed at the lower right with a 7 degree roll so the seam runs on a diagonal. The seam is razor sharp; the far left and far right edges of the panel soften out of focus.

Light: one large softbox high at the upper left, 20 degrees above the panel plane, raking across the surface so paper fibre, dust and the raised metal edge all catch light. Long directional shadows fall to the lower right with visible crisp edges. A dim bounce fill from the right at 8 percent keeps the shadow interiors readable. Nothing is evenly lit.

Base: warm bone paper #F4F1EA with visible cold pressed fibre, a scatter of dust, and one faint circular water ring ghost in the upper right corner.

The panel: one rectangular surface 1500 by 900 millimetres, lying on the paper, divided by a diagonal seam that runs from the top edge at x=1180 down to the bottom edge at x=760. The two halves belong to the same interface, with the same layout, the same heading and the same one button, and only the surface language differs.

Left of the seam, the present default: pure white #FFFFFF face, 16 millimetre corner radius, one soft shadow 24 millimetres wide at 8 percent opacity with no visible edge, a single 1 millimetre hairline border of #E2E2E6, a smooth neutral grotesque heading 40 millimetres tall in #232326, and below it one button that is only text on the same white with no fill and no border.

Right of the seam, the same content remade as a solid object: the face is now #D8D3C8 matte laminate, lifted 1.5 millimetres above the paper on a visible cut edge of bare aluminium, with zero corner radius. A 2 millimetre bevel runs around its perimeter, #FFFFFF catching a hard specular line along the top and left, #6B6B66 along the bottom and right. The heading is set in a squared pixel typeface on the same 40 millimetre cap height, and the button is now a 1 millimetre deep recess with the word "Save" laser etched inside it in #232326.

The seam itself: the aluminium edge stands 1.5 millimetres proud of the paper and casts its own 1 millimetre shadow along the full diagonal. A thin line of #000080 paint runs down the cut edge, as if the panel was masked before assembly. Along the seam the white laminate has lifted very slightly, showing a 0.5 millimetre lip, one hair of dust trapped underneath.

Details at natural scale: one fingerprint on the laminate near the right edge, two pencil shavings on the left half, fine aluminium dust along the cut, one small scuff where the corner was handled.

Colour: bone, white, warm grey, charcoal, one line of #000080. No purple, no indigo, no neon.

Mood: a material sample photographed mid-assembly. The past arriving inside a product that already exists.

Avoid: screens, monitors, phones, floating elements, orthographic view, symmetric layout, even lighting with no shadow, gradients, glow, bokeh balls, hands, faces, text other than the heading and the single etched word, watermarks, purple, indigo, violet, glass blur, plastic toy look, retro desktop windows, vintage computers, museum objects.
```

**Alt:** macro of one interface panel, half modern white and half bevelled metal

**Сильная сторона.** Единственная концепция, где тренд происходит на глазах. Шов и поднятое
ребро дают движение без всякой перспективы, а два языка поверхностей рядом объясняют причину
без подписи.

**Риск.** Модель может сделать шов ровным и симметричным, и кадр станет дидактичной
картинкой «до и после». Спасают крен, диагональ и то, что шов не по центру.

---

# Концепция B. Один из тысячи

## Идея

Огромный лист с плотной сеткой одинаковых карточек уходит в глубину кадра под косым светом:
ряды белых плашек с радиусом 16 и мягкой тенью 8%, десятки штук, к дальнему краю размываются.
В переднем плане одна карточка заменена металлической плитой с фаской 2 px и жёсткой тенью.
Она стоит на 2 мм выше листа и физически загораживает три соседние.

## Что доказывает

Причину номер шесть: генераторы выдают один и тот же объект, и на этом фоне фаска становится
самым дешёвым способом выглядеть рукотворным. Кадр показывает не приём, а ситуацию, в которой
приём получил цену.

Повтор и глубина дают динамику: взгляд идёт по рядам вглубь и натыкается на единственную
вещь, которая не повторяется.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 85 мм, f/2.8, 34° над плоскостью, точка съёмки слева, сетка уходит вправо вверх |
| Свет | жёсткий сверху слева, сетка даёт ритм теней, каждая карточка бросает свою |
| Ряды | 9 в глубину, 6 в ширину, шаг 180 мм |
| Основа | плотная бумага `#F4F1EA`, ворс, пыль |
| Карточки | 150×110 мм, белые, радиус 16, мягкая тень 8% |
| Плита | 150×110 мм, `#D8D3C8`, толщина 3 мм, фаска 2 px, жёсткая тень 8 мм |
| Смещение | плита стоит в 3-м ряду от переднего края, слева |
| Плёнка | одна карточка в правом нижнем углу замёта и сдвинута на 4 мм |
| Мелочь | отпечаток на плите, стружка, две пылинки, царапина на одной карточке |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Бумага | `#F4F1EA` | — |
| Карточка | `#FFFFFF` | — |
| Плита | `#D8D3C8` | — |
| Тёмная фаска | `#6B6B66` | 4,75:1 к бумаге |
| Чернила текста | `#232326` | 13,89:1 к бумаге, 10,50:1 к плите |
| Светлая фаска | `#FFFFFF` | 1,02:1 к бумаге (декор) |
| Акцент | `#000080` | 14,19:1 к бумаге |

## Промпт

```
Editorial photograph of a large printed sheet covered in an identical grid of interface cards, with one card replaced by a metal plate, shot at a low angle. 16:9, 2048x1152 pixels.

Camera: 85mm at f/2.8, positioned 34 degrees above the sheet, left of the group, with the grid running away from the camera towards the upper right. The metal plate in the third row is razor sharp. Cards in the nearest row are slightly soft, the farthest rows blur into texture. The grid is cut off by the top and right edges of the frame.

Light: one hard directed source high on the left at 26 degrees, grazing across the sheet so that every card throws its own short shadow to the lower right and the repetition of those shadows becomes a visible rhythm. A 10 percent fill from the right side keeps the shadow faces from going solid. No even lighting, the far corner of the sheet falls off into shade.

Base: heavy warm paper #F4F1EA with visible fibre, a light scatter of dust, and one 2 millimetre crease running out of frame at the bottom edge.

The grid: nine rows receding into the distance and six cards across, step of 180 millimetres both ways, slightly rotated 4 degrees relative to the frame so the rows run diagonal. Every card is 150 by 110 millimetres, pure white #FFFFFF, 16 millimetre corner radius, one hairline border #E2E2E6, and a soft shadow 18 millimetres at 8 percent with no visible edge, exactly like a generated card component. Each card carries the same two lines of grey placeholder bars and one small rounded button, all identical. One card in the lower right has been lifted and shifted 4 millimetres out of register, its shadow detached.

The plate: at row three from the front, on the left, one card in the grid is not paper. It is a machined plate of #D8D3C8 laminate, 150 by 110 millimetres and 3 millimetres thick, standing on the sheet so it physically overlaps the two cards behind it and shades them. Zero corner radius. Around its perimeter runs a 2 millimetre bevel, #FFFFFF along the top and left catching one hard specular line, #6B6B66 along the bottom and right. It throws one hard shadow 8 millimetres long to the lower right with a crisp edge, and it also drops a narrow shadow onto the white card immediately behind it.

On the plate face: a 1 millimetre deep recess holding the single word "Save" laser etched in #232326 at 22 millimetres cap height, and a 1 millimetre line of #000080 paint along the lower edge of the plate.

Details at natural scale: a fingerprint on the plate surface, three pencil shavings in the gap between rows, two dust motes on the white card in front, one fine scratch across the card at the lower left.

Colour: bone, white, warm grey, charcoal, one line of #000080. No purple, no indigo, no neon.

Mood: one real object inside a field of identical generated ones. Quiet, obsessive, slightly unsettling.

Avoid: screens, monitors, phones, floating elements, orthographic view, perfectly symmetric framing, even lighting, gradients, glow, bokeh balls, hands, faces, text other than the single etched word, watermarks, purple, indigo, violet, glass blur, retro desktop windows, vintage computers, cables, keyboards.
```

**Alt:** one bevelled metal card standing out in a field of identical white cards

**Сильная сторона.** Отвечает ровно на вопрос «почему сейчас»: причина в однообразии вокруг,
и это видно без слов. Повтор даёт фактуру и масштаб, плита читается в 400 px как
единственное непохожее пятно.

**Риск.** Много мелких одинаковых карточек модель может превратить в шум. Нужны крупный
передний план и явный ритм теней, иначе кадр станет ковром.

---

# Концепция C. Из железа в стекло

## Идея

Карманный прибор 2025 года и сегодняшний экран рядом на одном столе. Впереди, в резкости,
лежит вымышленный одноразрядный аппарат с корпусом из светлого литого пластика, сегментным
дисплеем и красным светодиодом. Позади, в мягком размытии, наклонённый экран с тем же
интерфейсом, уже перенесённым в продукт: та же сетка, та же фаска, тот же статусный диод.

## Что доказывает

Механизм из статьи: словарь ретро пришёл не из скриншотов, а из железных приборов. У прибора
мало состояний, и он вынужден различать их формой, а не оттенком. Поэтому приём так легко
переехал в интерфейс и стал трендом.

Это единственная концепция, где прошлое является не предметом ностальгии, а источником
инженерного решения для сегодняшнего продукта.

## Композиция

| Элемент | Геометрия |
|---|---|
| Камера | 50 мм, f/2, высота 240 мм над столом, взгляд вниз 24°, смещение вправо |
| Свет | окно слева, 18°, длинные тени вправо, лёгкая цветовая температура в тенях |
| Стол | `#EDE9DF` бетон, мелкие точки, стык плит у нижнего края |
| Прибор | 96×148×18 мм, передний план, резкий, угол 12° к камере |
| Корпус | `#D8D3C8` литой пластик, шов по контуру, 4 винта, кнопки `#C9C4B6` |
| Дисплей | `#E7EBDC`, панель 8 px, текст `#28352B`, солнце `#A8781A` |
| Диод | `#E0453A`, горит, ореол 2 мм |
| Экран позади | 34° наклон, размытие, тот же интерфейс в крупном размере |
| Тень прибора | 40 мм, край мягкий на 6 мм |

## Палитра

| Роль | Hex | Контраст |
|---|---|---|
| Стол | `#EDE9DF` | — |
| Корпус | `#D8D3C8` | — |
| Кнопки | `#C9C4B6` | — |
| Дисплей | `#E7EBDC` | — |
| Текст дисплея | `#28352B` | 10,59:1 к дисплею |
| Солнце | `#A8781A` | только заливка, 3,23:1 |
| Диод | `#E0453A` | только индикатор |
| Тени | `#232326` 60% | — |

## Промпт

```
Editorial photograph of a small handheld device with a segmented display lying on a concrete table, with a tilted screen showing the same interface at a larger size behind it. 16:9, 2048x1152 pixels.

Camera: 50mm at f/2, lens 240 millimetres above the table, aimed 24 degrees downward, placed slightly right of the device so the composition runs on a diagonal. The handheld in the foreground is razor sharp; the screen behind it is 380 millimetres away and falls into soft blur.

Light: window light from the left at 18 degrees above the table, cool in the highlights and slightly green in the shadows, throwing long soft edged shadows to the right. A 6 percent bounce from the right keeps the near shadow edge open. No even studio light.

Table: warm concrete #EDE9DF with fine aggregate, a scatter of grey dust, and one hairline slab joint crossing the lower edge of the frame.

Device, front, sharp: a pocket instrument 96 by 148 by 18 millimetres, lying at 12 degrees to the camera. Its shell is cast light metal #D8D3C8 with a visible moulding seam running around the contour, four tiny torx screws at the corners of the back plate, and a slight radius on every edge from the mould. Two rubber feet sit under the near edge. The housing has one small scuff at the corner where it has been dropped, showing the darker material underneath.

Display of the device: a segmented panel 68 by 46 millimetres, background #E7EBDC, with a visible 8 pixel grid, no backlight glow, no gradient. On it, in dark #28352B segment blocks, a four column weather readout: a pixel sun icon of #A8781A in the upper left, then the word "TUE", then "21", then a row of six small segment bars for a progress value filled to four of six. A block cursor sits after the last line, blinking.

Controls: four round buttons 11 millimetres across on the right side, cast in #C9C4B6, raised 2 millimetres with a chamfered top, each sunk in a shallow 1 millimetre well. One of them is pressed and sits 1 millimetre lower than the others.

Status light: one 3 millimetre red diode #E0453A on the upper left of the panel, lit, with a 2 millimetre warm halo in the plastic around it.

Behind, out of focus: a tablet standing at 34 degrees on the same table, its screen showing the same weather interface carried into a modern product, with the same four columns, the same segment bars, the same single red status indicator, but rendered at four times the size. The blur must still let the grid, the amber sun and the red dot read as the same design.

Details at natural scale: one fingerprint on the display glass, dust in the button wells, a 20 millimetre length of thin cable curled at the right edge of the frame, out of focus.

Colour: bone, light metal, pale LCD green, charcoal, one amber and one red. No purple, no indigo, no neon, no blue glow.

Mood: a tool on a workbench and its descendant on a screen. The same decision at two scales.

Avoid: even lighting, orthographic top down view, symmetric layout, gradients, glow, bloom, bokeh balls, hands, faces, other devices, keyboards, cables other than the one described, brand logos, readable text other than the four short labels, watermarks, purple, indigo, violet, glass blur, retro desktop windows, vintage computers, dark backgrounds.
```

**Alt:** a handheld segmented display device on concrete with its interface repeated on a screen

**Сильная сторона.** Показывает механизм, а не предмет: форма пришла из прибора, потому что
у прибора мало состояний. Объёмный передний план и размытие сзади дают глубину, светодиод
даёт единственное цветное пятно.

**Риск.** Может прочитаться как реклама гаджета, особенно если экран позади окажется
слишком читаемым. Лечится сильным размытием дальнего плана и явным несовпадением масштаба.

---

# Сравнение

| | A, шов | B, один из тысячи | C, из железа в стекло |
|---|---|---|---|
| Что изображено | одна панель в момент переделки | плита в поле одинаковых карточек | прибор и его интерфейс на экране |
| Что доказывает | тренд существует в переходе | причина в однообразии вокруг | форма пришла из железа |
| Где «сейчас» | правая половина кадра | всё поле карточек | оба объекта |
| Глубина | макро, ребро 1,5 мм | повтор рядов вглубь | резкий передний план, размытый задний |
| Читаемость в 400 px | высокая | высокая | средняя |
| Сложность генерации | средняя | высокая | высокая |
| Главный риск | шов сделают симметричным | карточки сольются в шум | прочитается как реклама гаджета |

# Рекомендация

**A.** Он отвечает на вопрос «почему сейчас» точнее всех, потому что показывает не предмет
и не эпоху, а момент, в который сегодняшний продукт получает глубину. Шов и поднятое ребро
дают движение и фактуру, а два языка поверхностей в одном кадре объясняют причину без
единого слова.

**B** сильный второй вариант: причина видна сразу, но кадр сложнее собрать без шума.

**C** самый содержательный и самый рискованный: чуть больше резкости на заднем экране, и
это уже реклама устройства.

# Что дальше

`01-cover.md` и `all-prompts.md` не изменены, там пока прежняя обложка. После выбора:

→ переписать `01-cover.md` под выбранную концепцию;
→ пересобрать `all-prompts.md` генератором;
→ обновить `coverImageAlt` в шапке поста (сейчас там `A 1995 music library window with a
  bevelled play button and a track list`);
→ прогнать сверку промптов и коммит.
