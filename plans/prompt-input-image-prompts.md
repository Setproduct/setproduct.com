# Промпты картинок, prompt input UI design (после первого ревью)

Slug: `prompt-input-ui-design`
Файл статьи: `content/blog/prompt-input-ui-design.mdx`

Этот файл заменяет старый `plans/prompt-input-ui-design-image-prompts.md` в той части, что касается кадров. В нём только три кадра, которые нужны первыми: 2 (анатомия), 8 (состояния карточки файла) и 13 (девять состояний поля). Остальные кадры пишу после вашего OK по этим трём, как договаривались.

Карта кадров на весь пост (0–18, девятнадцать кадров) описана в отчёте и в самом MDX через комментарии `{/* SLOT NN … */}`. Имена файлов смысловые, нумерация `img-N-…` больше не используется.

---

## Правила, общие для всех кадров

**Мастера 2K, без даунскейла:**

| Формат | Мастер |
|---|---|
| 16:9 | 2048×1152 |
| 3:2 | 2048×1365 |
| 1:1 | 2048×2048 |
| 3:4 | 1536×2048 |
| 2:3 | 1365×2048 |

**Текст.** Высота любой надписи не меньше 5% ширины кадра. На мастере 2048 это около 102 px, на 1536 около 77 px, на 1365 около 68 px. Внутри кадра нет ни одной строки, которой нет в справочнике фактов или в макетах Nocra.

**Реконструкции.** Кадр, собранный по чужому продукту, получает подпись «Recreated from the public interface of <product>, December 2026» и никогда не подаётся как скриншот. Кадры в стиле Nocra подписи не получают: это собственный дизайн.

**Вымышленные бренды.** Название модели `Aurora 1.4` из макетов Nocra в кадры не беру. Контрол модели показывается шевроном без имени.

**Стиль Nocra** (для кадров 2 и 13):

→ карточка белая `#ffffff` или почти чёрная `#141414`, радиус около 32 px;
→ поле внутри светло-серое `#ececec` или графитовое `#222222`;
→ шрифт — геометрический гротеск в духе Uncut Sans, без засечек;
→ главная кнопка — чёрная плашка с белой четырёхконечной искрой (большая звезда и маленькая рядом);
→ чип загрузки — тёмная квадратная плашка с белым облаком и стрелкой вверх;
→ у активного поля рамка 2 px с градиентом от сиреневого к розовому;
→ акцент Setproduct `#7c4dff` только там, где это сказано в промпте.

**Чего в кадрах нет:** фото людей, рук, ноутбуков и телефонов, логотипов сторонних продуктов, водяных знаков, шума и текстур, декоративных теней помимо одной мягкой.

---

## Кадр 2, анатомия (полная ширина)

**Модель:** `nano-banana-2-1`
**Формат:** 3:2, мастер 2048×1365
**Место в статье:** сразу после первого абзаца раздела «Anatomy of a prompt input», перед списком из шести зон. Полная ширина, не float.
**Файл:** `public/blog/assets/prompt-input-ui-design/prompt-input-anatomy.webp`
**Подпись:** нет, кадр в стиле Nocra.
**Alt:** a prompt input with six numbered zones, the field, attach button, attachment tray, mode pills, model picker and send button

### Промпт

Clean technical diagram of an AI prompt input, flat interface rendering, 3:2, 2048x1365 pixels, crisp vector edges, no photorealism, no perspective tilt.

Background: pure white (#ffffff) with a very faint lavender wash (#faf8ff) only in the lower right corner. Nothing else on the canvas.

Subject: one white prompt input card, centred, about 72% of the frame width, 32 px corner radius, 1 px light grey (#e8e8e8) outline and one soft shadow falling down and to the right at 12% opacity. Inside the card, arranged in two stacked rows with a 36 px gap:

Top row, the attachment tray: one wide pale grey (#f2f2f2) strip with a 20 px radius, holding two file cards side by side. Each file card is a small white rounded rectangle with a violet (#7c4dff) document icon and two flat grey bars in place of a file name.

Bottom row: on the left, a light grey (#ececec) field with a 24 px radius taking about 76% of the row width, two lines tall. In the field, a single line of placeholder text in a geometric sans-serif, medium grey (#8a8a8a), reading exactly: Type your prompt here...
Inside the field, at its bottom left, a dark square chip (#1a1a1a, 12 px radius) with a white cloud-upload icon, and next to it one small pale violet (#ded2ff) pill with a thin cross on its right side. At the bottom right of the row, outside the grey field, a dark grey chevron-down icon standing alone with no label, and beside it a black (#111111) square button, 20 px radius, with a white four-point sparkle icon. No text on the button.

Annotations: six thin violet (#7c4dff) leader lines, 3 px, each ending in a filled violet dot on its element and a label outside the card. Labels are bold geometric sans-serif, black, text height about 7.5% of the frame width, one or two words each, written exactly as follows:

• Field, above the card at the left, line pointing to the grey text field
• Tray, above the card in the middle, line pointing to the pale grey strip with the two file cards
• Model, above the card at the right, line pointing to the chevron
• Attach, below the card at the left, line pointing to the dark upload chip
• Mode, below the card in the middle, line pointing to the pale violet pill
• Send, below the card at the right, line pointing to the black sparkle button

Text in the whole image: exactly seven strings, Type your prompt here..., Field, Tray, Model, Attach, Mode, Send. No numbers, no captions, no logos, no watermark.

Composition: three labels above and three below, evenly spaced, leader lines straight and never crossing each other or the card. Generous white margins of at least 90 px.

### Критерии приёмки

❶ Ровно семь строк текста: `Type your prompt here...`, `Field`, `Tray`, `Model`, `Attach`, `Mode`, `Send`. Опечаток нет.

❷ Высота букв любой подписи не меньше 150 px на мастере 2048 px (это больше 7% ширины).

❸ Каждая выноска указывает на свой элемент: Tray на полосу с карточками, Attach на тёмный чип, Mode на сиреневую пилюлю, Model на шеврон, Send на чёрную кнопку.

❹ На кнопке нет текста, у шеврона нет названия модели, в поле одна строка плейсхолдера.

❺ Линии выносок не пересекаются между собой и не заходят на карточку.

❻ Мастер не меньше 2048×1365, фон белый.

---

## Кадр 8, состояния карточки файла (float справа)

**Модель:** `nano-banana-2-1`
**Формат:** 3:4, мастер 1536×2048
**Место в статье:** сразу после первого абзаца подраздела «File previews inside the field», справа от текста про четыре состояния карточки. Перед кадром в тексте 148 слов прозы, за кадром идёт только проза: таблицы, кода и следующего H2 рядом нет.
**Файл:** `public/blog/assets/prompt-input-ui-design/prompt-input-file-card-states.webp`
**Подпись:** Recreated from the public interface of Claude, December 2026
**Alt:** four file cards in a prompt input, uploading, ready, failed and a PDF preview

### Промпт

Vertical state sheet of file attachment cards inside an AI chat composer, flat UI illustration, 3:4, 1536x2048 pixels, crisp vector rendering, no photorealism, no devices, no hands.

Background: very light warm grey (#f7f7f5). The canvas holds four equal rows with 56 px gutters and 72 px outer margins. Each row has one short label above its card.

Frame around every card: white (#ffffff), 20 px radius, 1 px light grey (#e6e6e6) outline, and one soft shadow at 10% opacity. Inside every card, from left to right: a square type icon (24 px radius), then two stacked flat bars standing for the file name, then a control on the right. The bars are flat dark grey (#3a3a3a) and medium grey (#b8b8b8), never letters.

Row 1. Label: Uploading
The icon is a violet (#7c4dff) document. On the right, a thin grey progress ring, two thirds complete, drawn as a violet (#7c4dff) arc over a pale grey track. No cross, no retry.

Row 2. Label: Ready
The icon is a violet (#7c4dff) document. On the right, a small grey cross (remove), 24 px, visible and not faded.

Row 3. Label: Failed
The whole card outline turns 2 px red (#e03e3e). The icon is a red (#e03e3e) document with a small red circle-exclamation in its corner. On the right, a small red circular arrow standing for retry, and a grey cross beside it.

Row 4. Label: PDF preview
This row is taller. On the left, a white page thumbnail with a 12 px radius, a 1 px grey outline and four flat grey bars standing for text lines, plus a small red (#e03e3e) PDF tag in its top right corner. To the right of the thumbnail, two stacked flat bars for the file name and one short pale grey bar underneath standing for a page count. No digits anywhere.

Labels: bold geometric sans-serif, black, text height about 5.5% of the frame width, placed at the top left of each row, written exactly as above.

Text in the whole image: exactly four labels, Uploading, Ready, Failed, PDF preview. No digits, no letters inside the cards, no logos, no watermark.

Composition: four rows stacked evenly, the tallest row last, all cards aligned to the same left edge.

### Критерии приёмки

❶ В кадре ровно четыре подписи: `Uploading`, `Ready`, `Failed`, `PDF preview`. Опечаток нет, цифр нет.

❷ Внутри карточек нет букв: имена файлов и счётчик страниц нарисованы плашками.

❸ Красный цвет есть только в строке Failed и в PDF-теге. Фиолетовый акцент только в иконках и прогрессе.

❹ В строке Ready крестик видимый и не меньше 5% ширины кадра по высоте хит-зоны.

❺ Высота букв подписей не меньше 84 px на мастере 1536 px. Подпись «PDF preview» в одну строку.

❻ Мастер не меньше 1536×2048, фон не белый, иначе float сольётся со страницей.

---

## Кадр 13, девять состояний (полная ширина)

**Модель:** `nano-banana-2-1`
**Формат:** 16:9, мастер 2048×1152
**Место в статье:** сразу после абзаца «The prompt input moves through nine states…», перед таблицей состояний. Полная ширина, не float.
**Файл:** `public/blog/assets/prompt-input-ui-design/prompt-input-nine-states.webp`
**Подпись:** нет, кадр в стиле Nocra.
**Alt:** nine prompt input states in a three by three grid, from default and focus to limit reached, error and disabled

### Промпт

State sheet for an AI prompt input, flat UI illustration, 16:9, 2048x1152 pixels, crisp vector rendering, no photorealism.

Background: very light lavender (#f6f3ff). The frame is a 3x3 grid of nine equal cells, 32 px gutters, 48 px outer margins. Each cell holds one short label at its top left and one small prompt input below it. All nine prompt inputs share the same size and the same layout, so only the state changes.

Base prompt input in every cell: a white card, 16 px radius, 1 px light grey (#e8e8e8) outline. Inside, a light grey (#ececec) field with a 12 px radius takes the left 78%, and a square button sits on the right. Any typed text inside the fields is drawn as flat dark grey bars, never as letters.

Labels, exact, bold geometric sans-serif, black, text height about 6.5% of the frame width, one line each, never wrapped:

Cell 1, top left. Label: Default. Empty field with a thin black caret at the left and one pale grey bar for the placeholder. Button pale grey (#d9d9d9) with a white sparkle icon.

Cell 2, top middle. Label: Focus. Empty field, the card outline becomes a 2 px violet (#7c4dff) ring. Button pale grey with a white sparkle icon.

Cell 3, top right. Label: Typing. Two lines of dark grey bars in the field. Button solid black (#111111) with a white sparkle icon.

Cell 4, middle left. Label: Uploading. Field empty, above it one narrow strip holding a single file card with a violet (#7c4dff) progress ring at two thirds. Button pale grey with a white sparkle icon.

Cell 5, centre. Label: Generating. Two lines of dark grey bars, button solid black with a white square stop icon. Card outline a 2 px gradient from lilac (#b9a6ff) to soft pink (#ff8fb8).

Cell 6, middle right. Label: Stopped. Same two lines of bars, button solid black with a white sparkle icon, card outline plain light grey. One short medium grey bar under the field standing for a status line.

Cell 7, bottom left. Label: Limit. Field dimmed to 50% with one pale grey bar. Button pale grey, inactive. One short red (#e03e3e) bar under the field.

Cell 8, bottom middle. Label: Error. Field keeps two lines of dark grey bars. Button solid black. Card outline 2 px red (#e03e3e), one short red bar under the field with a small red circle-exclamation before it.

Cell 9, bottom right. Label: Disabled. Field and button both dimmed to 40%, one pale grey bar in the field, one short grey bar under it.

Text in the whole image: exactly nine labels, Default, Focus, Typing, Uploading, Generating, Stopped, Limit, Error, Disabled. Nothing else. No digits, no logos, no watermark.

Composition: a clean three by three sheet, all nine cards the same width, all labels top-left aligned inside their cells.

### Критерии приёмки

❶ В кадре ровно девять подписей: `Default`, `Focus`, `Typing`, `Uploading`, `Generating`, `Stopped`, `Limit`, `Error`, `Disabled`. Каждая в одну строку, без переносов и без цифр.

❷ Высота букв подписи не меньше 133 px на мастере 2048 px, самая длинная подпись (`Generating`, `Uploading`) целиком помещается в свою ячейку с полями по 24 px.

❸ Все девять карточек одного размера и одной компоновки. Отличаются только рамка, кнопка, содержимое поля и строка под полем.

❹ Квадрат Stop стоит только в Generating, в остальных восьми ячейках на кнопке искра.

❺ Красный цвет есть только в Error и в строке под полем Limit reached. Градиентная рамка есть только в Generating, фиолетовое кольцо только в Focus.

❻ Мастер не меньше 2048×1152, фон светло-сиреневый.

---

## Что дальше

1. Вы генерируете эти три кадра, я проверяю их по критериям приёмки и правлю промпт, если кадр не прошёл.
2. После OK пишу промпты к остальным пятнадцати кадрам (0, 1, 3, 4, 5, 6, 7, 9, 10, 11, 12, 14, 15, 16, 17, 18) в этом же формате.
3. Реконструкции (5, 7, 9, 11, 12, 14, 15, 16, 17) собираются по строкам из справочника фактов, каждая с подписью «Recreated from the public interface of <product>, December 2026».
