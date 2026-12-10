# Промпты картинок, prompt input UI design (гейт 2, пробные)

Slug: `prompt-input-ui-design`
Утверждено на гейте 1: title 2, description 3, работаем на имеющихся данных, три входящие ссылки.
Здесь три пробных промпта: обложка, кадр 3 (анатомия, float 2:3) и кадр 11 (состояния, полная ширина). Остальные 10 пишу после вашего OK.

---

## Общие правила для всех трёх

→ Размер мастера 2K по длинной стороне: 16:9 это 2048×1152, 2:3 это 1365×2048. Мастер не уменьшаю. Если генератор отдаёт больше, сохраняю как есть.

→ Размер текста. Высота любой надписи в кадре не меньше 5% ширины кадра. На 2048 по ширине это около 102 px, на 1365 около 68 px. Отсюда два следствия:

  - на float-кадре помещается не больше 40 знаков в строке и 5 строк;
  - в ячейке 1024 px помещается не больше 13–14 знаков.

→ Все строки в кадрах взяты дословно из реального интерфейса Nocra (`public/images/nocra/prompt-input.webp`, `prompt-input-2.webp`): `Type your prompt here...`, `Generate`. Новых строк, которых нет в справочнике или в Nocra, в кадрах нет. Подписи зон и состояний (Field, Attach, Default и т.п.) являются аннотациями к схеме, а не текстом интерфейса.

→ Название модели `Aurora 1.4` из макетов Nocra в кадры не беру. Это вымышленная модель, а бриф запрещает вымышленные бренды. Контрол модели показан шевроном, без имени.

→ Все три кадра нарисованы в стиле Nocra и реконструкцией чужого продукта не являются. Поэтому подписи «Recreated from the public interface of …» у них нет.

→ Стиль Nocra:
  - Карточки белые (#ffffff) или почти чёрные (#141414), радиус около 32 px.
  - Поле внутри карточки светло-серое (#ececec) или графитовое (#222222).
  - Шрифт — геометрический гротеск в духе Uncut Sans, без засечек.
  - Главная кнопка — чёрная плашка с белой иконкой-искрой (большая четырёхконечная звезда и маленькая рядом).
  - Чип загрузки — тёмная квадратная плашка с белым облаком и стрелкой вверх.
  - У активного поля рамка 2 px с градиентом от сиреневого к розовому.
  - Фирменный акцент Setproduct #7c4dff. Используется только там, где сказано в промпте.

→ Плашки, тени и фон без шума. Нет фото людей, рук, ноутбуков, логотипов сторонних продуктов. Нет водяных знаков.

---

## Обложка

**Модель:** `gpt-image-2-5-sunburst`
**Формат:** 16:9, мастер 2048×1152
**Файл:** `public/blog/covers/prompt-input-ui-design.webp`, превью потом `npm run thumbs:blog` → `public/blog/covers/thumbs/prompt-input-ui-design.webp`

### Промпт

Clean product UI illustration for a design article about the prompt input in AI products. 16:9, 2048x1152 pixels, flat modern interface rendering, crisp vector edges, no photorealism.

Background: soft light lavender (#f4f0ff) fading to white at the top, with one large blurred violet (#7c4dff) glow behind the centre at 15% opacity. No pattern, no texture, no other objects.

Subject: one oversized AI prompt input, centred, occupying about 78% of the frame width, tilted back by 6 degrees in perspective so it reads as a physical object resting in space. The outer card is white with a 32 px corner radius and a 2 px gradient border going from lilac (#b9a6ff) on the left to soft pink (#ff8fb8) on the right, which marks it as focused. A long soft shadow falls down and to the right, violet-tinted, 20% opacity.

Inside the card, on the left, a light grey (#ececec) field with a 24 px radius fills most of the width. In the field, one line of placeholder text in a geometric sans-serif, medium grey (#8a8a8a), text height about 6% of the frame width, reading exactly: Type your prompt here...
A thin black text caret stands right before the letter T.
Below the text, at the bottom left of the field, a small dark square chip (#1a1a1a, 12 px radius) with a white cloud-upload icon. At the bottom right of the field, a small chevron-down icon in dark grey, standing alone with no label.

On the right edge of the card, outside the grey field, one tall black (#111111) rounded rectangle button, 24 px radius, with a white four-point sparkle icon (one large star, one small star at its lower right). No text on the button.

Above the card, floating slightly detached at the upper left, one attachment card: a small white rounded rectangle with a violet (#7c4dff) document icon and two flat grey bars in place of a file name. No letters on it.

Text in the whole image: only the single line Type your prompt here... Nothing else is written anywhere. No logos, no watermark, no browser chrome, no hands, no devices.

Composition: keep the prompt input and the attachment card inside the central 1200x630 safe area for social crops. Leave calm empty space above and below.

### Alt text
A focused AI prompt input with a typing caret, an upload chip and a black generate button

### Критерии приёмки
❶ В кадре одна строка текста, ровно `Type your prompt here...`, без опечаток. Других букв нет.

❷ Высота букв строки не меньше 102 px на мастере 2048 px.

❸ Рамка градиентная, сиреневая слева и розовая справа. Кнопка чёрная, с искрой, без текста.

❹ Чип загрузки с облаком стоит внизу слева в поле, шеврон внизу справа, без названия модели.

❺ Поле и карточка вложения целиком лежат в центральной зоне 1200×630.

❻ Мастер не меньше 2048×1152.

---

## Кадр 3, анатомия (float)

**Модель:** `nano-banana-2-1`
**Формат:** 2:3, мастер 1365×2048
**Файл:** `public/blog/assets/prompt-input-ui-design/img-3-anatomy.webp`
**Вставка:** `![alt](/blog/assets/prompt-input-ui-design/img-3-anatomy.webp "float")`

### Промпт

Annotated anatomy diagram of an AI prompt input, flat UI illustration, portrait 2:3, 1365x2048 pixels, crisp vector rendering, white background (#ffffff), no photorealism.

Subject: one compact prompt input card drawn as a near-square block in the vertical centre of the frame, about 86% of the frame width. Card: white, 32 px corner radius, 2 px solid light grey border (#e4e4e4), very soft shadow. Inside it, a light grey (#ececec) text field with a 24 px radius takes the upper two thirds of the card. In the field, at the top left, one line of grey placeholder text in a geometric sans-serif, text height about 5% of the frame width, reading exactly: Type your prompt here...

Along the bottom row of the card, from left to right:
• a small dark square chip (#1a1a1a, 12 px radius) with a white cloud-upload icon
• empty space
• a dark grey chevron-down icon with no text, standing for the model picker
• a black square button (#111111, 20 px radius) with a white four-point sparkle icon, no text

Annotations: four thin violet (#7c4dff) leader lines, 3 px, each ending in a small filled violet dot on the element and a label outside the card. Labels are in a bold geometric sans-serif, black, the same text height as the placeholder (about 5% of the frame width):

• Field, placed above the card at the top left, its line pointing to the grey text field
• Attach, placed below the card at the left, its line pointing to the upload chip
• Model, placed below the card in the middle, its line pointing to the chevron
• Send, placed above the card at the top right, its line pointing to the black sparkle button

Text in the whole image: exactly five strings, Type your prompt here..., Field, Attach, Model, Send. Nothing else is written. No numbers, no captions, no logos, no watermark.

Composition: generous white margins, labels never overlap the card, leader lines never cross each other.

### Alt text
Anatomy of a prompt input with the field, attach chip, model picker and send button labelled

### Критерии приёмки
❶ В кадре ровно пять строк: `Type your prompt here...`, `Field`, `Attach`, `Model`, `Send`. Опечаток и лишних слов нет.

❷ Каждая строка не длиннее 40 знаков, высота букв не меньше 68 px на мастере 1365 px.

❸ Каждая выноска указывает на свой элемент. Model указывает на шеврон, Send на чёрную кнопку. Линии не пересекаются.

❹ На кнопке нет текста, у шеврона нет названия модели.

❺ Мастер не меньше 1365×2048. Фон белый, иначе float на белой странице будет смотреться пятном.

---

## Кадр 11, состояния (полная ширина)

**Модель:** `nano-banana-2-1`
**Формат:** 16:9, мастер 2048×1152
**Файл:** `public/blog/assets/prompt-input-ui-design/img-11-states.webp`

### ☛ Отклонение от плана гейта 1

По плану кадр 11 состоял из 8 ячеек в сетке 4×2. С правилом брифа про текст не меньше 5% ширины кадра такая сетка несовместима:

- ширина одной ячейки 512 px;
- буквы высотой 102 px дают в ней 8–9 знаков;
- подпись «Limit reached» (13 знаков) в ячейку не помещается.

Сделал кадр 2×2 из четырёх состояний, внешний вид поля в которых отличается сильнее всего: Default, Generating, Stopped, Limit reached.

Остальные четыре состояния (Focus, Typing, Uploading, Disabled) описываются в тексте. Если нужны все восемь, предлагаю второй кадр 11b, тоже 2×2: Focus, Typing, Uploading, Disabled. Решение за вами.

### Промпт

State sheet for an AI prompt input, flat UI illustration, 16:9, 2048x1152 pixels, crisp vector rendering, no photorealism.

Background: very light lavender (#f6f3ff). The frame is split into a 2x2 grid of equal cells separated by 48 px gutters, with 64 px outer margins. Each cell holds one state label at the top left and one prompt input below it. All four prompt inputs are the same size and the same layout, so only the state differs.

Base prompt input in every cell: a white card, 28 px corner radius. Inside the card, a light grey (#ececec) field with a 20 px radius fills the left 80%. On the right, a square button, 20 px radius. Any typed text inside the fields is drawn as flat dark grey bars, never as letters.

State labels: bold geometric sans-serif, black, text height about 5% of the frame width, one per cell, written exactly as follows:

Cell 1, top left. Label: Default
The field is empty except for a thin black caret at the left. A short pale grey bar stands for the placeholder. The button is pale grey (#d9d9d9) with a white four-point sparkle icon, which marks it as inactive. The card has a 2 px light grey (#e4e4e4) border.

Cell 2, top right. Label: Generating
The field holds two lines of dark grey bars standing for a sent prompt. The button is solid black (#111111) with a white filled square stop icon in the centre. The card border is a 2 px gradient from lilac (#b9a6ff) to soft pink (#ff8fb8). A short violet (#7c4dff) progress shimmer runs along the bottom edge of the card.

Cell 3, bottom left. Label: Stopped
The field holds the same two lines of dark grey bars as cell 2. The button is back to solid black (#111111) with a white four-point sparkle icon. The card border is a plain 2 px light grey (#e4e4e4). Under the field, one short medium grey bar sits in place of a status line.

Cell 4, bottom right. Label: Limit reached
The field is dimmed to 50% opacity and holds one line of pale grey bars. The card border is 2 px solid red (#e03e3e). The button is pale grey (#d9d9d9) with a grey sparkle icon, inactive. Under the field, one short red (#e03e3e) bar sits in place of an error line, with a small red circle-exclamation icon before it.

Text in the whole image: exactly four labels, Default, Generating, Stopped, Limit reached. Nothing else is written anywhere. No numbers, no logos, no watermark.

### Alt text
Four states of a prompt input, default, generating with a stop button, stopped and limit reached

### Критерии приёмки
❶ В кадре ровно четыре подписи: `Default`, `Generating`, `Stopped`, `Limit reached`. Опечаток нет. Внутри полей букв нет, только плашки.

❷ Высота букв подписей не меньше 102 px на мастере 2048 px. «Limit reached» целиком помещается в свою ячейку.

❸ Все четыре поля одного размера и одной компоновки. Отличаются только рамка, кнопка и строка под полем.

❹ В Generating квадрат Stop стоит на месте искры. В Stopped снова искра. В Default и Limit reached кнопка бледная.

❺ Красный цвет есть только в ячейке Limit reached, градиентная рамка только в Generating.

❻ Мастер не меньше 2048×1152.

---

## Следующие шаги после OK

1. Вы генерируете три пробных кадра. Я смотрю результат по критериям приёмки.
2. Пишу промпты к остальным 10 кадрам. Кадры 2, 5, 6, 7, 8, 9, 10 и 12 — реконструкции интерфейсов ChatGPT, Claude, Grok Build, Gemini, Perplexity и GitHub Copilot. Строки в них берутся дословно из справочника фактов, у каждого кадра будет подпись «Recreated from the public interface of <product>, December 2026».
3. Гейт 3, текст частями, после каждой части отчитываюсь о количестве слов.
