# Промпты картинок, skeuomorphism-design-guide

Все 14 картинок гайда: обложка и 13 картинок в теле поста
[`content/blog/skeuomorphism-design-guide.mdx`](../../content/blog/skeuomorphism-design-guide.mdx:1).
Тексты промптов перенесены из досье без правок. Сценарий, ресёрч образцов, сетка
и обоснование решений остались в досье, ссылки на них стоят у каждого кадра.

## Как пользоваться

1. Взять кадр, скопировать текст промпта целиком, сгенерировать в 2K.
2. Оригинал положить в `plans/skeuomorphism-images/originals/` под именем из досье.
3. Сверить результат с чек-листом приёмки из досье этого кадра.
4. Принятый кадр сжать в WebP q80 до 250 КБ и положить по пути из досье.
5. Когда разложены все кадры: `npm run thumbs:blog`, затем `node check_images.js`.

## Общие правила

Мастер всегда 2K по длинной стороне, даунскейл запрещён.
Публикация: WebP q80, до 250 КБ.

| Формат | Мастер | Публикация |
|---|---|---|
| 16:9 | 2048×1152 | WebP q80 |
| 3:2 | 2048×1365 | WebP q80 |
| 1:1 | 2048×2048 | WebP q80 |
| 3:4 | 1536×2048 | WebP q80 |
| 2:3 | 1365×2048 | WebP q80 |

Запрещено во всех кадрах: реальные логотипы Apple и названия настоящих приложений,
фиолетовый и индиго (hue 220–320° при насыщенности выше 15%), стеклянное размытие,
мягкие современные тени, градиентные сетки, фотографии людей и устройств,
нечитаемый текст.

Замена файла — только под новым именем. Перезапись по тому же пути запрещена:
браузер, CDN Vercel и кеш оптимизатора Next держат старые байты по неизменному адресу.

## Кадры


### Обложка: пять тактильных объектов

Досье: [`01-cover.md`](01-cover.md)

## Промпт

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

### Кадр 01: предмет и его цифровой двойник

Досье: [`02-definition-object-and-twin.md`](02-definition-object-and-twin.md)


```
Clean editorial illustration explaining skeuomorphism, 16:9, 2048x1152 pixels.

Background: plain warm white #FAF8F4, no texture.

Left half: a physical desk calculator shown in a gentle three-quarter top view, about 40% of the frame width. Beige plastic body #E8E1D3, a greenish LCD display #C9D3B8 showing the number "128" in thin dark digits, 20 dark grey keys #3A3A3A in a 4 by 5 grid, labelled exactly: "C", "M+", "M−", "MR", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "+", "=". The "=" key is orange #F28C28. Soft realistic studio shadow under the object.

Right half: the matching calculator app screen from 2012, straight-on flat projection, no phone frame, about 80% of the frame height. Greenish LCD display panel #C9D3B8 at the top showing "128". Below it the same 20 keys in the same grid and the same labels, rendered as glossy black keys #1C1C1E with a soft highlight in the top third and a thin dark bottom edge, white key labels. The "=" key is glossy orange #F28C28.

Three thin dark #1F1F1F arrows run from left object to right screen: from display to display, labelled "Display"; from the "7" key to the "7" key, labelled "Keys"; from the "=" key to the "=" key, labelled "Equals key". Labels in a clean semibold sans serif, small, placed above each arrow.

Under the left object the caption "Desk calculator". Under the right screen the caption "Calculator app, 2012". Same sans serif.

Two materials only: matte beige plastic on the left, glossy black keys on the right.

Avoid: garbled text, misspelled labels, extra keys, device frame, company logos, real app names, purple, indigo, violet, glass blur, neon, dark background, hands, people, perspective on the right screen, text other than listed.
```


### Кадр 02: золотой век, заметки на жёлтом листе

Досье: [`03-golden-age-ledger-notes.md`](03-golden-age-ledger-notes.md)


```
Straight-on screenshot-style illustration of a 2012 notes app, portrait 2:3, 1365x2048 pixels, no device frame, no perspective.

The screen fills the frame with 5% margins on a plain light background #F4F1EC and a thin soft shadow around the screen edge.

Top bar, 13% of the height: brown leather #6B3E22 with visible natural grain. A light cream #E9D9BC stitched seam runs horizontally near the bottom edge of the bar, real individual stitches. On the left a small rounded leather button #8A5734 with a darker edge #3E2414 reading "Notes". In the centre the title "Grocery list". On the right a small leather button reading "+". All bar text is in a semibold sans serif with a letterpress effect: dark text with a 1 pixel light shadow below, looking pressed into the leather.

Below the bar: a sheet of yellow legal pad paper #FFF3A8 with fine paper grain, light blue ruled lines #9CC3DE evenly spaced, and a thin red vertical margin line #E08A8A near the left edge.

At the top right of the paper, small: "Sep 12, 2012".

Handwritten in a rounded felt-marker style font, dark brown #3B2A1E, sitting exactly on the ruled lines, one item per line: "Eggs", then "Rye bread". The rest of the lines are empty.

Lighting from the top. Exactly two materials: leather and paper.

Avoid: garbled text, extra words, more list items than listed, real app names, device frame, purple, indigo, violet, glass, blur, neon, dark mode, hands, pens, coffee cups, perspective, text between lines.
```


### Кадр 03: одно приложение, 2012 и 2013

Досье: [`04-why-dropped-before-after.md`](04-why-dropped-before-after.md)


```
Before and after comparison of the same e-book reading app, 16:9, 2048x1152 pixels, two straight-on app screens side by side, no device frames, no perspective.

Background: pure white #FFFFFF. A thin light grey vertical divider splits the frame into two equal halves. Each screen is about 70% of the frame height, centred in its half.

LEFT SCREEN, 2012 style: top bar in dark wood #5C3A1E with visible grain. On the left a small rounded wooden button with a darker edge reading "Store", in the centre the title "Library", on the right a wooden button reading "Edit". Text on wood has a letterpress effect. Below: two horizontal wooden shelves #B07A45 with natural wood grain #8C5A2E. Three book covers stand on each shelf, each with a soft contact shadow on the shelf. Covers are plain colour blocks with a short title in white serif: top shelf "Salt Roads" #C8453A, "Blue Hour" #2E6E8E, "Paper Moons" #E2B33C; bottom shelf "Fern Atlas" #3F7D4E, "Late Orchard" #E07A3A, "Night Ferry" #2D2D2D.

RIGHT SCREEN, 2013 style: plain white background, a white top bar with a hairline grey divider under it. On the left "Store" and on the right "Edit" as plain blue text #1E7BE0 with no button shape. Title "Library" in a thin sans serif. The same six covers with the same titles and colours in the same order, arranged in a 3 by 2 grid on white, no shelves, no shadows.

Under the left screen the caption "Sep 2012". Under the right screen the caption "Sep 2013". Semibold sans serif, dark #1F1F1F.

Bottom strip, 12% of the frame height, three captions evenly spaced: "Wood → white", "Buttons → text", "Shadows → none".

Only one material in the whole image: wood, on the left screen only.

Avoid: garbled text, misspelled book titles, extra books, real book covers, device frames, purple, indigo, violet, glass, blur, neon, the word "vs", checkmarks, crosses, arrows other than the three in captions, perspective.
```


### Кадр 04: аудиоплагин, где skeuomorphism не умирал

Досье: [`05-never-left-audio-plugin.md`](05-never-left-audio-plugin.md)


```
A vertical 3:4 product shot, 1536x2048 pixels, of a fictional audio plugin window seen straight on, centred on a warm off-white background #F6F3EE with a soft drop shadow under the window.

The window is a brushed aluminium faceplate #C9CCD0 with fine horizontal brushing lines #B4B8BD, framed on the left and right by two walnut side panels #6E4426 with visible grain #4E2E18. The top edge of the faceplate has a 1 px light highlight, the bottom edge a 1 px darker line.

At the top of the faceplate the name "Tape Drive" is debossed into the metal in a narrow uppercase sans serif.

Below it an analog VU meter behind flat glass: cream paper scale #F4E9C8, black needle resting slightly left of centre, scale numbers -20, -10, -5, 0, +3 in small black sans serif, a red zone #C8453A after 0, and the label "VU" printed under the needle pivot.

In the lower half two large round aluminium knobs with knurled edges and a single white index line each. Each knob casts a tight 2 to 3 px shadow downward. Under the left knob the label "Drive", under the right knob the label "Output", and under "Output" the value "72%".

Only two materials: brushed aluminium and walnut. Photorealistic, studio light from above, sharp focus.

Avoid: garbled text, extra labels, extra knobs, brand logos, real plugin names, purple, indigo, violet, neon, RGB lighting, glass reflections with rainbow, cables, a computer screen frame, a keyboard, a mouse, people.
```


### Кадр 05: одна кнопка, пять слоёв

Досье: [`06-anatomy-five-layers.md`](06-anatomy-five-layers.md)


```
Square 1:1 exploded-view diagram, 2048x2048 pixels, on a warm off-white background #F6F3EE.

One rounded rectangular button is separated into five thin floating layers stacked diagonally in isometric view, from the bottom right towards the top left, with equal gaps between them. All five layers have the exact same rounded shape and size.

Layer 1 at the bottom, labelled "Base": a flat solid green plate #2F9E6E.
Layer 2, labelled "Texture": a semi-transparent plate with fine grain noise.
Layer 3, labelled "Light": a vertical gradient from white at 40% opacity at the top to fully transparent at the bottom.
Layer 4, labelled "Edge": only an outline, a thin light green line #7FD1A8 along the top edge and a thin dark green line #1E6B49 along the bottom edge, the inside empty.
Layer 5 at the top, labelled "Shadow": a soft dark shadow shape #1F1F1F at 25% opacity.

Each label sits to the left of its layer in a dark semibold sans serif #1F1F1F, with a thin hairline leader line.

In the bottom right corner the assembled button: green #2F9E6E with subtle grain, a soft top highlight, a 1 px light top edge, a 1 px dark bottom edge, a tight 2 to 3 px shadow below, and the word "Play" in white, slightly debossed.

Clean, precise, soft studio light, no perspective distortion beyond the isometric stack.

Avoid: garbled text, extra layers, numbers, arrows other than leader lines, purple, indigo, violet, neon, glass, blur backgrounds, brand logos, hands, cursor.
```


### Кадр 06: шесть компонентов в одной дозе

Досье: [`07-component-recipes-grid.md`](07-component-recipes-grid.md)


```
A clean 16:9 UI component sheet, 2048x1152 pixels, on a warm off-white background #F6F3EE. Six equal white cards #FFFFFF in a 3 by 2 grid with even gaps, each card with soft rounded corners and a faint shadow. One tactile component centred in each card, and a caption below it in dark #1F1F1F semibold sans serif.

Tactile style for every component: matte plastic, light from the top, a 1 px white highlight on the top edge of raised parts, a 1 px warm grey line #D3CCC1 on their bottom edge, short 2 to 3 px shadows. Recessed parts #ECE7DF have the reverse: dark inner edge at the top, light at the bottom. Accent colour green #2F9E6E only on active elements.

Card 1: a raised green button with the white label "Save". Caption "Button".
Card 2: a toggle switch in the on state, green track, raised white knob with an edge highlight. Caption "Toggle".
Card 3: a recessed horizontal slider track, green fill to about 72%, a raised round knob, a small tooltip above the knob reading "72%". Caption "Slider".
Card 4: a recessed text field with the grey placeholder "Email address" #8A8379. Caption "Input".
Card 5: a small raised card with the title "Weekly plan" and the line "3 tasks left". Caption "Card".
Card 6: a tab bar with four simple line icons and labels "Home", "Search", "Saved", "Profile"; the "Home" tab is pressed in and green. Caption "Tab bar".

Only one material: matte plastic. Crisp, flat-on view, high legibility.

Avoid: garbled text, misspelled labels, leather, wood, metal, glass, blur, gradients in the background, purple, indigo, violet, neon, brand logos, device frames, extra components.
```


### Кадр 07: 12 иконок в сетке 4×3

Досье: [`08-icons-grid-4x3.md`](08-icons-grid-4x3.md)


```
A 16:9 grid of twelve app icons, 2048x1152 pixels, on a warm off-white background #F6F3EE. Four columns, three rows, even spacing. Every icon is the same rounded square shape and size, and each one shows a small physical object rendered with soft volume and a single light source from the top left. Below each icon a one-word label in dark #1F1F1F medium sans serif.

Row 1: "Camera" a lens in a brushed metal ring on a dark grey tile; "Notes" a yellow ruled paper sheet; "Clock" a white analog clock face with hands at 10:10 and an orange #F28C28 second hand; "Mail" a cream paper envelope on a blue #2E6E8E tile.
Row 2: "Music" a black vinyl record with a red #C8453A label; "Maps" a folded paper map with a green #2F9E6E route; "Wallet" a brown leather wallet with a card peeking out; "Books" a stack of three cloth-bound books.
Row 3: "Photos" an instant photo print with a white border; "Voice" a small desk microphone in metal; "Calculator" four raised calculator keys, one orange; "Files" a kraft cardboard folder.

Each icon uses at most two materials. Clean modern rendering: no scratches, no stitching, no dust, no heavy gloss.

Avoid: garbled text, misspelled labels, company logos, real app names, purple, indigo, violet, neon, glass, blur, extra icons, device frames, mismatched light directions.
```


### Кадр 08: построение одной иконки

Досье: [`09-icon-construction.md`](09-icon-construction.md)


```
Square 1:1 diagram, 2048x2048 pixels, warm off-white background #F6F3EE, divided into four equal cells in a 2 by 2 grid by thin light grey lines. Each cell shows the same rounded-square app icon at 60% of the cell size, at a different build stage. A small label in the top left corner of each cell in dark #1F1F1F semibold sans serif.

Cell 1, label "1 Silhouette": a flat light grey rounded square #D9D4CC with thin construction grid lines and circles of an icon template drawn over it.
Cell 2, label "2 Color": a white rounded square with a flat yellow paper sheet #FFE27A on it, no light, no lines.
Cell 3, label "3 Light": the same, plus a soft highlight at the top, horizontal ruled lines #C9B45A and a red #C8453A margin line on the left.
Cell 4, label "4 Final": the same, plus a 1 px light top edge, a tight soft shadow under the sheet and a slightly curled top right corner of the paper.

Light comes from the top left in every cell. Clean, precise, modern.

Avoid: garbled text, extra cells, company logos, real app names, purple, indigo, violet, neon, glass, blur, handwriting, words on the paper.
```


### Кадр 09: дашборд 2027 с одним тактильным индикатором

Досье: [`10-dashboard-one-tactile.md`](10-dashboard-one-tactile.md)


```
A clean 3:2 desktop dashboard UI screenshot, 2048x1365 pixels, flat-on, no device frame. Background #F7F7F5, white cards #FFFFFF with thin borders #E6E3DE and no shadows. Dark text #1F1F1F, secondary text #6B675F, accent green #2F9E6E.

Left sidebar, 14% width, menu items "Overview" (active, green), "Orders", "Products", "Customers".

Header: title "Sales overview" on the left, "Dec 2026" on the right.

Top row of four KPI cards. Card 1: label "Revenue", value "$84,310". Card 2: label "Visits", value "52,904". Card 3: label "Conversion", value "2.4%". These three are completely flat.

Card 4 is the only tactile element on the screen: a raised matte plastic analog gauge with a semicircular scale behind flat glass, an orange #F28C28 needle, a 1 px light highlight on its top edge and a tight 2 to 3 px shadow under it. Label "Orders" above, large value "1 248" below the gauge.

Below: a wide flat line chart card titled "Revenue by week" with a single green line, and a flat table card titled "Top products" with three rows "Linen shirt", "Canvas tote", "Wool beanie".

Avoid: garbled text, extra numbers, misspelled labels, shadows on any card except the gauge, purple, indigo, violet, neon, glass panels, blur, gradients, brand logos, device frames, 3D perspective.
```


### Кадр 10: тактильный индикатор крупно

Досье: [`11-indicator-closeup.md`](11-indicator-closeup.md)


```
Square 1:1 macro shot, 2048x2048 pixels, of a single dashboard widget on a light background #F7F7F5.

The widget is centred in the upper two thirds of the frame and fills about 72% of the frame width. It is a raised white matte plastic bezel #FFFFFF with a 1 px light highlight along its top edge, a thin warm grey edge #E6E3DE along its bottom edge and a tight 3 px shadow directly beneath it. Inside the bezel, a semicircular analog scale #F4F1EA behind flat glass with one narrow diagonal reflection, fine tick marks #6B675F and a single orange needle #F28C28 pointing at about two thirds of the scale. The label "Orders" is centred above the scale, the large number "1 248" below it in a tabular sans serif, dark #1F1F1F.

Two callout markers pin the measurements. Marker 1: a small white circle, 30 px, thin outline #6B675F, dark digit "1", sitting centred on the top edge of the bezel, above the label "Orders", directly on the 1 px light highlight. Marker 2: the same circle with digit "2", sitting centred on the bottom edge of the bezel, directly on the 3 px shadow.

Below the widget, in the bottom quarter, a two line legend centred, small semibold sans serif, dark #1F1F1F: first line a small circle with "1" followed by "Edge 1 px"; second line a small circle with "2" followed by "Shadow 3 px". Each legend circle matches the marker on the widget exactly.

No arrows, no leader lines, no extra callouts.

Photorealistic, soft studio light from above, sharp focus.

Avoid: garbled text, extra numbers, arrows, leader lines, crossing lines, fabric, cloth, drape, purple, indigo, violet, neon, rainbow reflections, chrome, wood, leather, device frames, brand logos, hands.
```


### Кадр 11: цена текстуры для контраста

Досье: [`12-usability-cost-contrast.md`](12-usability-cost-contrast.md)


```
Vertical 3:4 explanatory graphic, 1536x2048 pixels, white background #FFFFFF.

Two identical rounded rectangular cards stacked vertically, each about 70% of the frame width, aligned left with room on the right.

Top card: a clean warm light background #F6F3EE. Inside, the text "Due Friday" in a medium grey sans serif #6B675F.

Bottom card: the same size and the same text "Due Friday" in the same grey #6B675F and the same size, but the card is covered with a visible linen fabric texture #B9AE9C with darker threads #A39784 and uneven lightness, a slight inner shadow at the edges.

To the right of the top card the measurement "5.1:1" with a small green dot #2F9E6E. To the right of the bottom card the measurement "2.6:1" with a small red dot #C8453A. Tabular sans serif, dark #1F1F1F.

At the bottom of the frame the caption "Text needs 4.5:1" in dark semibold sans serif.

Avoid: garbled text, misspelled words, extra numbers, checkmarks, crosses, purple, indigo, violet, neon, glass, blur, brand logos, device frames.
```


### Кадр 12: три дозы на одном экране

Досье: [`13-dosage-three-levels.md`](13-dosage-three-levels.md)


```
A 16:9 comparison graphic, 2048x1152 pixels, warm off-white background #F6F3EE. Three identical music player phone screens side by side, straight-on, no device frames, each about 75% of the frame height, evenly spaced. Centred above them the small caption "Dec 2026".

All three screens show identical content: a square album cover with an abstract orange-to-red wave #F28C28 to #C8453A, the track title "Harbor Lights", the artist "June Static", a progress bar with "1:24" on the left and "3:52" on the right, and three playback controls: previous, play, next.

Screen 1, heading "Trace" above it: white background, flat line icons, flat thin progress bar in green #2F9E6E. Only the play button has a 1 px light top edge and a 2 px soft shadow. Caption below: "Edge only".

Screen 2, heading "Accent": white background, the three playback buttons are raised matte plastic with top highlights and short shadows, the progress track is recessed with an inner shadow, green fill. Caption below: "Raised keys".

Screen 3, heading "Full": dark brown leather background #3B2A20 with visible grain and light tan stitching #C9A77A around the edges, the progress track is a brushed metal groove #C9CCD0, the playback buttons are round brushed metal knobs, text is white and slightly debossed. Caption below: "Leather and metal".

Headings and captions in dark #1F1F1F semibold sans serif.

Avoid: garbled text, different content between screens, misspelled titles, real album art, brand logos, purple, indigo, violet, neon, glass, blur, device frames, the words good or bad, checkmarks, crosses.
```


### Кадр 13: чек-лист как тактильная панель интерфейса

Досье: [`14-ship-checklist-notebook.md`](14-ship-checklist-notebook.md)


```
Vertical 3:4 product illustration, 1536x2048 pixels, of a single tactile ship checklist panel as a UI component, floating on a light background #F7F7F5. Straight-on front view, no perspective, no device frame.

The panel is a tall rounded rectangle, about 76% of the frame width and 80% of the frame height, centred. It is a raised white matte plastic card #FFFFFF with a 1 px light highlight along its top edge, a thin warm grey edge #E6E3DE at the bottom and a tight 3 px shadow under it.

At the top of the panel a brown leather header strip #6B3E22 with visible natural grain, full width of the panel, with a light cream #E9D9BC stitched seam along its bottom edge. Centred on the header, in a semibold sans serif with a letterpress effect, dark text with a 1 px light shadow below: "Before ship".

Below the header, five checklist rows stacked vertically on the white card, each row a tactile rounded square checkbox on the left and one label on the right in dark #1F1F1F semibold sans serif:

Row 1: "Two materials max", checkbox pressed in, green #2F9E6E fill with a cream check mark #F1E6D2.
Row 2: "Light from top", checkbox pressed in, green #2F9E6E fill with a cream check mark.
Row 3: "Text 4.5:1", checkbox pressed in, green #2F9E6E fill with a cream check mark.
Row 4: "Controls 3:1", checkbox pressed in, green #2F9E6E fill with a cream check mark.
Row 5: "Test flat mode", checkbox raised and empty, white #FFFFFF face with a 1 px highlight on the top edge and a 2 px shadow below, no check mark.

Each raised checkbox has a light top edge and a short shadow under it. Each pressed checkbox is inset, with a thin dark top inner shadow. The four checked rows are the same tactile object pressed in, the last row is the same object left raised. That contrast is the point of the image.

Only two materials in the whole image: matte plastic and leather.

Light from the top, soft and even. Photorealistic, sharp focus.

Avoid: paper, ruled lines, spiral binding, desk, wood, plants, shadows of plants, handwriting, pens, pencils, hands, garbled text, misspelled words, extra rows, extra labels, purple, indigo, violet, neon, glass, blur, gradient mesh, dark background, brand logos, real app names, device frames.
```

