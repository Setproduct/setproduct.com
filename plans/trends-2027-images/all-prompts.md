# Промпты изображений, UI design trends 2027

Обложка и 15 кадров. Промпты совпадают с теми, что лежат в досье.

## Как пользоваться

1. Скопировать промпт целиком, в Venice выбрать Nano Banana или GPT Image, формат из таблицы и resolution `2K`.
2. Готовый файл положить в `plans/trends-2027-images/originals/` под именем из колонки «Файл», расширение оставить как есть.
3. Сообщить, что файлы на месте. Сверку с досье, сжатие в WebP (качество 80, до 250 КБ) и раскладку по папкам делает агент.

Удобный порядок: сначала 03, 05, 08, 12 и 15. В них мало текста, и по ним видно, держит ли модель буквы. Затем широкие кадры, обложка последней.

Если формата 3:4 в интерфейсе нет, подойдёт 2:3 с просьбой сохранить поля: обрезать готовый кадр нельзя.

## Состав

| № | Кадр | Формат | Место | Файл |
|---|---|---|---|---|
| Обложка | [Четыре экрана четырёх трендов](00-cover.md) | 16:9 | обложка | `public/blog/covers/ui-design-trends-2027.webp` |
| 01 | [Один возврат: форма 2026 и агент 2027](01-refund-task-2026-vs-2027.md) | 16:9 | на всю колонку | `public/blog/assets/ui-design-trends/refund-task-2026-vs-2027.webp` |
| 02 | [Очередь агентов, один ждёт человека](02-agent-queue-approval.md) | 16:9 | на всю колонку | `public/blog/assets/ui-design-trends/agent-queue-approval.webp` |
| 03 | [Карточка рейса внутри чата](03-generated-flight-card.md) | 3:4 | справа с обтеканием, 40% колонки | `public/blog/assets/ui-design-trends/generated-flight-card.webp` |
| 04 | [Диктовка, которую можно исправить](04-voice-note-review.md) | 3:2 | на всю колонку | `public/blog/assets/ui-design-trends/voice-note-review.webp` |
| 05 | [Стеклянная панель над фото](05-glass-tab-bar-photo.md) | 3:4 | справа с обтеканием, 40% колонки | `public/blog/assets/ui-design-trends/glass-tab-bar-photo.webp` |
| 06 | [Стекло под текстом и стекло в навигации](06-glass-content-vs-navigation.md) | 3:2 | на всю колонку | `public/blog/assets/ui-design-trends/glass-content-vs-navigation.webp` |
| 07 | [Три состояния плеера](07-expressive-player-states.md) | 3:2 | на всю колонку | `public/blog/assets/ui-design-trends/expressive-player-states.webp` |
| 08 | [Окно микшера](08-retro-mixer-window.md) | 1:1 | справа с обтеканием, 40% колонки | `public/blog/assets/ui-design-trends/retro-mixer-window.webp` |
| 09 | [Лендинг API с сеткой](09-blueprint-api-landing.md) | 16:9 | на всю колонку | `public/blog/assets/ui-design-trends/blueprint-api-landing.webp` |
| 10 | [Палитра команд поверх списка задач](10-command-palette-tracker.md) | 16:9 | на всю колонку | `public/blog/assets/ui-design-trends/command-palette-tracker.webp` |
| 11 | [Одна почта на трёх ширинах](11-adaptive-mail-three-widths.md) | 3:2 | на всю колонку | `public/blog/assets/ui-design-trends/adaptive-mail-three-widths.webp` |
| 12 | [Ошибка, которую понятно как исправить](12-accessible-payment-error.md) | 3:4 | справа с обтеканием, 40% колонки | `public/blog/assets/ui-design-trends/accessible-payment-error.webp` |
| 13 | [Типовой первый экран и экран с характером](13-default-hero-vs-own-hero.md) | 3:2 | на всю колонку | `public/blog/assets/ui-design-trends/default-hero-vs-own-hero.webp` |
| 14 | [Карта: четыре продукта, что брать и что пропустить](14-trend-fit-map.md) | 16:9 | на всю колонку | `public/blog/assets/ui-design-trends/trend-fit-map.webp` |
| 15 | [Включить для десяти процентов и вернуть назад](15-feature-flag-rollout.md) | 1:1 | справа с обтеканием, 40% колонки | `public/blog/assets/ui-design-trends/feature-flag-rollout.webp` |

---

## Обложка. Четыре экрана четырёх трендов

Формат 16:9, мастер 2048×1152. Досье: [00-cover.md](00-cover.md)

```
Editorial cover composition of four floating application windows on one plain field, 16:9, 2048x1152 pixels. Camera nearly frontal, windows overlap slightly, no perspective tilt above 4 degrees.

Background: solid graphite #1F2326 with a soft falloff of light from the upper left, no gradient colour, no texture.

Window 1, upper left, 640 by 420 pixels, surface #F7F7F5, corner radius 24 pixels. A small amber #F2A93B dot 28 pixels wide, then the line "Refund $48.00?" in dark #16181A grotesque at 64 pixels. Below it two buttons side by side: "Approve" filled #0E7C74 with white text, and "Hold" outlined with a 3 pixel dark border.

Window 2, upper right, 700 by 520 pixels, corner radius 24 pixels, filled edge to edge with a photograph of a mountain lake at dusk, teal water and amber light on the peaks. Near its lower edge floats one glass capsule bar 480 by 100 pixels: background blur 24 pixels, a 2 pixel light line along its top edge, three plain white icons inside: a map pin, a compass, a bookmark. No text in this window.

Window 3, lower centre, 900 by 460 pixels, the sharpest and frontmost window, surface #F7F7F5, corner radius 24 pixels. A search field with the typed word "assign" at 60 pixels and a thin text cursor. Under it two rows 110 pixels tall: "Assign to Mara" on an amber #F2A93B highlight with 12 pixel radius, and "Change priority" on the plain surface.

Window 4, lower right, 520 by 420 pixels, retro desktop style: surface #C0C0C0, zero corner radius, 6 pixel raised bevel, white on the top and left, #808080 on the bottom and right. Solid teal #0E7C74 title bar with the word "Mixer" in white bitmap type. Below it three vertical faders at different heights, no labels.

Light: soft studio light, one shadow under each window, 30 pixels down, 25 percent black.

Palette: #1F2326, #F7F7F5, #F2A93B, #0E7C74, #C0C0C0, #16181A. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 01. Один возврат: форма 2026 и агент 2027

Формат 16:9, мастер 2048×1152. Досье: [01-refund-task-2026-vs-2027.md](01-refund-task-2026-vs-2027.md)

```
Straight-on orthographic screenshot comparison of two web app panels side by side, 16:9, 2048x1152 pixels, no perspective, no device frame.

Background: pure white #FFFFFF. Two panels of equal size, each 900 by 900 pixels, 64 pixels apart, surface #F3F7F4, corner radius 24 pixels.

Above the left panel the label "2026", above the right panel the label "2027", both in dark #17211B grotesque at 44 pixels, bold.

Left panel, an ordinary support form, top to bottom:
Heading "Refund order 20418" at 48 pixels.
Field label "Item" and an input holding "Linen apron".
Field label "Reason" and an input holding "Wrong size".
Field label "Amount" and an input holding "$38.00".
Inputs are white, 84 pixels tall, 2 pixel #C9D6CE border, 10 pixel radius, text at 34 pixels.
One solid green #1E7A4C button "Submit refund" with white text.

Right panel, a support agent conversation, top to bottom:
A right-aligned white message bubble "Refund the apron".
Two finished steps, each with a 32 pixel green check mark: "Order 20418 found" and "Paid by card 4417".
One white card with a 3 pixel green #1E7A4C border and 20 pixel radius. Inside it "Refund $38.00" at 48 pixels bold, then "Reason: wrong size" at 34 pixels, then two buttons in one row: "Approve refund" solid green with white text, "Edit" outlined.

Light: even, no shadows except one very soft shadow under the white card.

Palette: #FFFFFF, #F3F7F4, #1E7A4C, #17211B, #C9D6CE. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 02. Очередь агентов, один ждёт человека

Формат 16:9, мастер 2048×1152. Досье: [02-agent-queue-approval.md](02-agent-queue-approval.md)

```
Straight-on orthographic screenshot of a desktop logistics web app, 16:9, 2048x1152 pixels, no perspective, no browser chrome, no device frame.

Background: light grey #ECEEF0. White panels #FFFFFF with 16 pixel corner radius.

Top bar, full width, 130 pixels tall: the wordmark "Quayline" in bold dark #1B1F23 at the left, the section name "Agents" next to it, and at the right a solid burnt orange #C2410C pill 64 pixels tall with white text "1 needs you".

Left panel, 55 percent of the width, a list of four rows, each 200 pixels tall, title at 38 pixels at the left and status at 30 pixels at the right:
Row 1, selected, with an 8 pixel #C2410C bar on its left edge: "Rebook SHP 4471" and the status "Waiting" in burnt orange.
Row 2: "Customs form 4468" and "Running" in grey #565E66.
Row 3: "Track delay 4465" and "Running" in grey.
Row 4: "Invoice check 4460" and "Done" in grey.

Right panel, 41 percent of the width, the decision for the selected row, three facts stacked with generous space, 46 pixels, each with a simple line icon: "Port closed 14 Jan", "New sailing 17 Jan", "Extra cost $640".
Under them two buttons 96 pixels tall in one row: "Approve" solid #C2410C with white text, "Decline" outlined in dark grey.
Under the buttons one small line "Undo until 18:00" in grey at 30 pixels.

Light: even daylight interface, very soft panel shadows.

Palette: #ECEEF0, #FFFFFF, #C2410C, #1B1F23, #565E66. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 03. Карточка рейса внутри чата

Формат 3:4, мастер 1536×2048. Досье: [03-generated-flight-card.md](03-generated-flight-card.md)

```
Straight-on orthographic crop of a mobile chat interface, 3:4, 1536x2048 pixels, no phone frame, no status bar, no keyboard.

Background: warm sand #EFE6D6, plain.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 90 pixels.

Top right: one chat bubble in navy #12395B, corner radius 56 pixels, white text "Lisbon, Friday" at 96 pixels.

Below it one large white card, 88 percent of the frame width, corner radius 56 pixels, one very soft shadow. Inside the card, top to bottom:
Two airport codes at 170 pixels, bold, navy: "LHR" at the left and "LIS" at the right, joined by a 16 pixel thick navy line with one simple solid plane icon in its middle.
The line "08:15 to 11:00" at 96 pixels.
The price "£129" at 150 pixels, bold.
Two buttons 190 pixels tall in one row, equal width: "Book" solid navy with white text at 96 pixels, "Seats" outlined with an 8 pixel navy border.

Nothing else on the card: no airline name, no tabs, no small print.

Palette: #EFE6D6, #FFFFFF, #12395B, #12263A. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 04. Диктовка, которую можно исправить

Формат 3:2, мастер 2048×1365. Досье: [04-voice-note-review.md](04-voice-note-review.md)

```
Straight-on orthographic screenshot of a tablet app for a vet clinic, 3:2, 2048x1365 pixels, no device frame, no perspective.

Background: white #FFFFFF.

Top bar 130 pixels tall: "Burrow Vet" in bold dark #1A2417 at the left, "Biscuit, beagle" at the right with a small round photo of a beagle.

Left panel, 34 percent of the width, surface pale green #EEF6EA, corner radius 28 pixels. Centred inside it, top to bottom: a sound waveform of 28 vertical rounded bars in grass green #2F7D25, the timer "01:48" at 96 pixels, a round green button 180 pixels wide with a white square stop icon, and the word "Recorded" at 40 pixels.

Right side, 60 percent of the width, the written note in three blocks. Block names are bold green at 32 pixels, lines are dark at 42 pixels:
"Subjective", under it "Limping since Sunday".
"Objective", under it "Temperature 38.6 °C", then the line "Weight 11.4 kg" sitting in a pale yellow #FFF3C4 field with a 3 pixel dark border and a text cursor after the number, and beside this field the small hint "Check this number".
"Plan", under it "Rest for 7 days".
At the bottom two buttons in one row: "Sign note" solid green with white text, "Re-record" outlined.

Light: clean clinical daylight, no strong shadows.

Palette: #FFFFFF, #EEF6EA, #2F7D25, #FFF3C4, #1A2417. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 05. Стеклянная панель над фото

Формат 3:4, мастер 1536×2048. Досье: [05-glass-tab-bar-photo.md](05-glass-tab-bar-photo.md)

```
Straight-on crop of a hiking app screen filled by one photograph, 3:4, 1536x2048 pixels, no phone frame, no status bar.

Background: one sharp realistic photograph of a mountain ridge in early morning, pale blue sky #BFD6E2 in the upper half, grey rock, a dark forested slope #1E2F2A in the lower half. No people.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 88 pixels.

On the dark slope, left aligned, directly on the photograph with no panel behind: "Eagle Ridge" in bold white at 170 pixels, under it "9.2 km" in white at 120 pixels.

Near the bottom one floating glass capsule bar, 90 percent of the frame width, 260 pixels tall, fully rounded ends. Glass treatment: the photo behind it is blurred by 40 pixels and darkened by 45 percent, a 4 pixel bright line follows the top edge, the photo bends slightly along the rim like thick clear glass.
Inside the bar three tab labels in white at 88 pixels, evenly spaced: "Trails", "Map", "Saved". "Trails" is active and sits on a lighter glass pill. No icons.

Light: natural low sun from the left.

Palette: #1E2F2A, #BFD6E2, #8C8577, #FFFFFF, #24352F. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 06. Стекло под текстом и стекло в навигации

Формат 3:2, мастер 2048×1365. Досье: [06-glass-content-vs-navigation.md](06-glass-content-vs-navigation.md)

```
Straight-on orthographic comparison of two mobile app screens side by side, 3:2, 2048x1365 pixels, no phone hardware, screens shown as rounded rectangles.

Background: pure white #FFFFFF. Two screens of equal size, each 640 by 1130 pixels, corner radius 48 pixels, thin grey outline.

Above the left screen a small dark cross icon and the label "Glass under text". Above the right screen a small dark check icon and the label "Glass on navigation". Labels at 40 pixels, dark brown #2B1A14.

Both screens show the same recipe with the same strings: the title "Tomato galette" in a warm serif at 64 pixels, the line "Serves 4", and three ingredient rows: "250 g flour", "125 g butter", "600 g tomatoes" at 40 pixels.

Left screen, the bad example: a busy close-up photograph of sliced tomatoes fills the whole screen. The title and the ingredient rows are white and sit on a pale translucent glass sheet with a weak 12 pixel blur, so red and white tomato shapes show through and the text is hard to read. Letters stay correctly spelled. A solid cream tab bar at the bottom with "Recipes" and "List".

Right screen, the good example: the photograph of a baked tomato galette fills only the top third. Below it a solid cream #FFF6E9 surface holds the title in tomato red #C8321F and the ingredient rows in dark brown, high contrast. Only the bottom tab bar is glass: a floating capsule with 24 pixel blur and a bright 2 pixel top edge, holding "Recipes" and "List" in dark brown.

Light: warm kitchen daylight in the photographs, neutral outside.

Palette: #FFFFFF, #FFF6E9, #C8321F, #2B1A14. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 07. Три состояния плеера

Формат 3:2, мастер 2048×1365. Досье: [07-expressive-player-states.md](07-expressive-player-states.md)

```
Straight-on orthographic view of three states of one mobile podcast player, side by side, 3:2, 2048x1365 pixels, no phone hardware.

Background: white #FFFFFF. Three identical cards in a row, each 600 by 1080 pixels, corner radius 56 pixels, surface warm apricot tint #FBE7CF.

Every card has the same layout, top to bottom, centred: a state name at 34 pixels, the show title "Soil and Salt" at 56 pixels bold, the line "Episode 42" at 38 pixels, a progress line with the elapsed time at its left and the total "38:00" at its right, and one very large main button 260 pixels wide. Text is dark brown #2E1B06. The button is always in the same position.

Card 1: state name "Paused". Straight progress line filled one third in ochre #8A4B08, the rest pale ochre #F0BE7E. Elapsed "12:40". Main button is a perfect ochre circle with a white play triangle.

Card 2: state name "Playing". The filled part of the progress line is a smooth wave, 10 pixels thick, reaching 64 percent. Elapsed "24:15". Main button is an ochre rounded square with 72 pixel radius and two white pause bars.

Card 3: state name "Finished". The progress line is completely filled. Elapsed "38:00". Main button is an ochre flower-like shape with nine soft scallops and a white circular replay arrow.

No other controls, no album art.

Light: even, no shadows, tonal surfaces only.

Palette: #FFFFFF, #FBE7CF, #8A4B08, #F0BE7E, #2E1B06. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 08. Окно микшера

Формат 1:1, мастер 2048×2048. Досье: [08-retro-mixer-window.md](08-retro-mixer-window.md)

```
Straight-on orthographic screenshot of one desktop window in the late 1990s style, 1:1, 2048x2048 pixels, no perspective, no monitor.

Background: pure white #FFFFFF.

Everything is oversized so it stays readable when the picture is 288 pixels wide. All text is at least 120 pixels tall type.

One window centred, 90 percent of the frame, surface #C0C0C0, zero corner radius, raised bevel 16 pixels thick: white on the top and left edges, #808080 on the bottom and right edges. One hard shadow 24 pixels right and down, no blur.

Title bar: solid teal #006D6D, 220 pixels tall, the word "Mixer" in white bitmap UI sans at the left, two square grey bevelled buttons at the right showing an underscore and an x.

Body: three vertical fader channels, evenly spaced. Each has a sunken track 24 pixels wide and one chunky grey bevelled handle 260 by 120 pixels with a single dark line across it. First handle at 80 percent height, second at 55 percent, third at 30 percent. Under the tracks the labels "Drums", "Bass", "Keys" in black bitmap UI sans.

Bottom: one sunken white field across the window with "124 BPM" in black bitmap UI sans, centred.

Material: matte and untextured, crisp pixel edges, no anti-aliasing, no gradients.

Palette: #FFFFFF, #C0C0C0, #808080, #006D6D, #000000. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 09. Лендинг API с сеткой

Формат 16:9, мастер 2048×1152. Досье: [09-blueprint-api-landing.md](09-blueprint-api-landing.md)

```
Straight-on orthographic screenshot of a developer landing page, 16:9, 2048x1152 pixels, no browser chrome, no perspective.

Background: white #FFFFFF with visible layout lines: 2 pixel pale blue #B9CDE8 vertical and horizontal lines running the full page and dividing it into cells, with small 20 pixel cross marks in blueprint blue #1B4F9C where lines meet. Zero corner radius everywhere.

Header row: the wordmark "Hookyard" at the left, the links "Docs" and "Sign in" at the right, dark navy #0F2A4F.

Main row, left cell, 60 percent of the width: a very large headline "Webhooks that arrive once" at 104 pixels, two lines, dark navy. Under it one rectangular button solid #1B4F9C with white text "Read the docs".

Main row, right cell: a code block in monospaced type at 32 pixels, two lines, exactly:
"curl api.hookyard.example/v1/events \"
"-d @event.json"
and below them, after a thin line, the response "202 Accepted" in blueprint blue.

Bottom row, left cell: the caption "Fig. 1 Retry delay" in monospaced type at the top left corner, and a technical drawing of four outlined vertical bars growing in height, labelled under each bar "1 s", "4 s", "16 s", "64 s".

Bottom row, right cell: the caption "Fig. 2 Replay" and a line drawing of two outlined boxes joined by a straight arrow and a curved return arrow. No text in the boxes.

Drawing style: thin technical linework, no fills except the button, no shadows.

Palette: #FFFFFF, #1B4F9C, #B9CDE8, #0F2A4F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 10. Палитра команд поверх списка задач

Формат 16:9, мастер 2048×1152. Досье: [10-command-palette-tracker.md](10-command-palette-tracker.md)

```
Straight-on orthographic screenshot of a desktop issue tracker with an open command palette, 16:9, 2048x1152 pixels, no perspective, no laptop.

Background: light warm grey field #EEF0EC. On it one application window 1880 by 1010 pixels, graphite #1C1F21, corner radius 24 pixels, the wordmark "Gantry" at its upper left in off-white.

Behind the palette the issue list is dimmed by 60 percent and blurred by 10 pixels, so rows are only soft grey shapes with no readable text.

In front, centred, sharp: a command palette panel 1180 by 820 pixels, surface #2A2E31, corner radius 24 pixels, one soft shadow. Top to bottom:
An input row with the typed word "assign" at 52 pixels in off-white #F4F6F2 and a lime text cursor.
A thin divider.
The group name "Actions" at 28 pixels in grey #A9B0AC.
Row "Assign to me", selected: the row is filled with lime #C6F135, text dark #1C1F21, and a small outlined key cap at the right showing "I".
Row "Assign to Priya".
Row "Assign to team".
The group name "Issues" at 28 pixels in grey.
Row "GAN-218 Assignee resets".
A footer line with two hints in grey at 28 pixels: "Enter to run" at the left, "Esc to close" at the right.
Rows are 96 pixels tall, text at 40 pixels.

Light: screen light only, no glow around the lime row.

Palette: #EEF0EC, #1C1F21, #2A2E31, #C6F135, #F4F6F2, #A9B0AC. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 11. Одна почта на трёх ширинах

Формат 3:2, мастер 2048×1365. Досье: [11-adaptive-mail-three-widths.md](11-adaptive-mail-three-widths.md)

```
Straight-on front view of three generic devices standing in a row, a phone, an unfolded foldable and a laptop, all running one mail app, 3:2, 2048x1365 pixels, no perspective.

Background: plain light warm grey #F4F4F2. Three devices with thin dark 14 pixel bezels, no logos, no notch, bottoms aligned on one line. Left: a phone 330 pixels wide. Centre: an unfolded foldable, almost square, 640 pixels wide, with a faint vertical fold line exactly in the middle. Right: a laptop 860 pixels wide.

All three screens show the same white mail app, text #22201F, accent coral #C93F2B.

Phone, one column: heading "Inbox", then three list rows with the sender names "Mira Holt", "Joss Adler", "Tomas Reyes".

Foldable, two columns, one on each side of the fold: on the left "Inbox" and the same three rows "Mira Holt", "Joss Adler", "Tomas Reyes", with the first row on a pale coral #FCE4DF highlight. On the right the open message with the subject "Venue for March".

Laptop, three columns: a narrow folder column with "Inbox", "Sent", "Drafts"; the list with the same three rows "Mira Holt", "Joss Adler", "Tomas Reyes", first row highlighted; the open message with the subject "Venue for March" and one solid coral button "Reply" with white text.

The message body on the foldable and the laptop is out of focus soft grey lines with no readable letters. Sender names at 32 pixels, headings at 40 pixels.

Light: soft daylight, one light shadow under each device.

Palette: #F4F4F2, #FFFFFF, #C93F2B, #FCE4DF, #22201F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 12. Ошибка, которую понятно как исправить

Формат 3:4, мастер 1536×2048. Досье: [12-accessible-payment-error.md](12-accessible-payment-error.md)

```
Straight-on orthographic crop of a mobile payment form, 3:4, 1536x2048 pixels, no phone frame, no status bar.

Background: pure white #FFFFFF.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 100 pixels.

Top to bottom, left aligned, 110 pixel side margins:
Heading "Water bill" in bold dark navy #0B1B2E at 170 pixels.
A field group with a solid red #B3141D vertical bar 20 pixels wide along its left side. Inside the group: the label "Card number" in bold navy at 110 pixels; under it a round red icon with a white exclamation mark followed by the message "Add 4 digits" in bold red at 110 pixels; under it a white input 230 pixels tall with a 20 pixel red border and square corners, holding "4000 0012 3456" in navy at 120 pixels, with a text cursor after the last digit.
One full width button 240 pixels tall, solid navy #0B2545, white bold text "Pay £64.20" at 120 pixels.

Nothing else: no card logos, no lock icon, no small print.

Light: even, no shadows.

Palette: #FFFFFF, #0B2545, #B3141D, #0B1B2E. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 13. Типовой первый экран и экран с характером

Формат 3:2, мастер 2048×1365. Досье: [13-default-hero-vs-own-hero.md](13-default-hero-vs-own-hero.md)

```
Straight-on orthographic comparison of two website first screens side by side, 3:2, 2048x1365 pixels, no browser chrome, no device frame.

Background: white #FFFFFF. Two website screens of equal size, each 940 by 1150 pixels, 48 pixels apart.

Above the left screen a small dark cross icon and the label "Default". Above the right screen a small dark check icon and the label "Own character". Labels at 40 pixels.

Left screen, a deliberately generic template: cream background #F4F1EA. Centred, top to bottom: a tiny letterspaced caps line "ORIGIN AND CRAFT" in terracotta #B8532F, a polite serif headline "Coffee, made better" at 76 pixels, two pill buttons "Get started" solid terracotta and "Learn more" outlined, and a row of three identical white cards with 24 pixel radius, each with the same thin line icon and one word: "Fresh", "Simple", "Honest".

Right screen, a brand with a voice: solid deep green #14532D from edge to edge, zero corner radius. The wordmark "Halden" at the upper left in cream #F6F3E4. A huge condensed bold headline in cream, 110 pixels, three lines, left aligned: "Roasted Tuesday, posted Wednesday". On the lower right a large realistic photograph of one plain cream paper coffee bag with a green stripe, no text on the bag, cropped by the bottom edge of the screen. At the lower left the line "Kiambu AA, 250 g" at 40 pixels and one square cream button with green text "Add for £13.50".

Light: the coffee bag is lit by hard side light with a sharp shadow on the green, the rest is plain screen colour.

Palette: #FFFFFF, #F4F1EA, #B8532F, #14532D, #F6F3E4. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 14. Карта: четыре продукта, что брать и что пропустить

Формат 16:9, мастер 2048×1152. Досье: [14-trend-fit-map.md](14-trend-fit-map.md)

```
Straight-on orthographic infographic, a decision map with four equal columns, 16:9, 2048x1152 pixels, no perspective.

Background: very light grey #F5F6F4. Lines and text graphite #23282B.

Top right: a legend with two items: a green #1F7A4D circle and the word "Adopt", an amber #F0B03F triangle and the word "Skip", at 34 pixels.

Below, four equal columns divided by 3 pixel light grey lines. Each column, top to bottom: one simple line icon 110 pixels wide, the product name at 50 pixels bold, a green rounded tile 420 by 150 pixels with white text and a small white circle, an amber rounded tile 420 by 150 pixels with graphite text and a small graphite triangle. Tile text at 36 pixels.

Column 1: browser window icon, "SaaS", green tile "AI agents", amber tile "Retro".
Column 2: bank card icon, "Fintech", green tile "AI agents, amount check" on two lines, amber tile "M3 Expressive".
Column 3: phone icon, "Mobile app", green tile "Adaptive layouts", amber tile "Command palette".
Column 4: page with a flag icon, "Landing page", green tile "Blueprint grid", amber tile "AI agents".

All green tiles share one row, all amber tiles share the next row. No title, no numbers, no extra cells.

Light: none, plain graphic, no shadows.

Palette: #F5F6F4, #23282B, #1F7A4D, #F0B03F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

---

## 15. Включить для десяти процентов и вернуть назад

Формат 1:1, мастер 2048×2048. Досье: [15-feature-flag-rollout.md](15-feature-flag-rollout.md)

```
Straight-on orthographic screenshot of one settings card in an admin panel, 1:1, 2048x2048 pixels, no perspective, no device frame.

Background: pale blue grey #E9EFF6. One white card centred, 90 percent of the frame, corner radius 72 pixels, one very soft shadow.

Everything is oversized so it stays readable when the picture is 288 pixels wide. No text smaller than 120 pixels.

Inside the card, top to bottom, left aligned, 130 pixel padding:
First row: "New palette" in bold dark #10202F at 140 pixels, and at the right a large toggle switch 300 by 160 pixels, switched on, solid blue #0B62B8 with a white knob on its right side.
Second row: a giant "10%" in bold blue at 340 pixels with "of users" beside it at 130 pixels on the same baseline.
A horizontal progress bar 70 pixels tall across the card, track #CBD9E8, blue filled exactly one tenth from the left.
The line "Errors 0.2%" at 130 pixels.
One full width button 270 pixels tall, white with a 16 pixel blue border and rounded corners, a simple return arrow icon and the text "Roll back" in blue at 140 pixels.

Nothing else on the card.

Light: even, soft.

Palette: #E9EFF6, #FFFFFF, #0B62B8, #CBD9E8, #10202F. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```
