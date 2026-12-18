# Промпты картинок для guest-post-reseller-chain

Все шесть картинок полностью генерируются по промптам, Figma не нужна. Смысл каждого кадра описан в [`visuals-concept.md`](visuals-concept.md).

Правила для всех промптов:
- в промптах описаны только объекты, композиция, цвета и текст. Стиль, техника, свет и настроение не указаны: автор выбирает их при генерации;
- текст на картинке короткий, строчными буквами, в кавычках, и написан точно так, как в промпте;
- если генератор исказил хоть одно слово или цифру, перегенерировать, а не исправлять руками;
- в денежных диапазонах вместо тире стоит «to», потому что тире генераторы искажают;
- имя файла `ten-deals` пока оставлено как в MDX. Переименование в `buyer-groups` ждёт решения автора.

---

## 1. Обложка, вариант A: вложенные конверты

**Файл:** `/blog/covers/guest-post-reseller-chain.webp`
**Формат:** 16:9, центр должен уцелеть при обрезке до 4:3
**coverImageAlt (уже в frontmatter):** A guest post order passing through an agency and a reseller before it reaches the blog

**Промпт:**

A single compact object sits in the middle of the frame on a smooth pale lavender surface, color close to #f4f0ff: a set of nested envelopes, like a Russian doll made of mail. The outermost envelope is a large cool grey kraft envelope with its flap open, lying slightly rotated. Pulled halfway out of it is a smaller envelope in lighter grey with a blank, slightly crooked shipping label. Pulled halfway out of that is a third, still smaller envelope in pale grey paper. Every layer sticks out a little from the one around it, so all three envelopes and their open flaps are visible at once, stepping down in size toward the center. Inside the smallest envelope lies a folded cream sheet of paper, the article itself, with a thin violet stripe (#7c4dff) along its top edge like a letterhead, and a small violet paperclip on its corner. The cream sheet is the warmest, brightest element in the frame and draws the eye first. The grey layers look neutral and procedural, like packaging other people added along the way; the cream sheet looks personal and carefully made. The idea must read at a glance: the article is buried under layers that were added before it reached its destination. Keep the whole group inside the central third of the frame with wide empty lavender space on every side, so a center crop to 4:3 keeps every envelope edge. Absolutely no text, letters, numbers, logos, stamps or handwriting anywhere. No people, no hands, no money or coins, no warning symbols, no red. Colors limited to lavender, cool greys, cream and one violet accent. Aspect ratio 16:9.

---

## 1b. Обложка: три альтернативные концепции

Все три отличаются от вложенных конвертов и друг от друга метафорой. Каждая показывает обе части заголовка: «resellers» (кто-то забирает свою долю по дороге) и «where your money goes before a link» (деньги убывают ещё до того, как появится ссылка). Года на картинке нет, текста нет. Ссылка во всех трёх кадрах показана буквально, как звено цепи, и это обыгрывает слово «link».

### D. «Шлагбаумы»

**Идея:** деньги идут по дорожке к ссылке, а по пути стоят три шлагбаума, и каждый оставляет себе часть монет. До ссылки доходят единицы.
**Alt:** Violet coins rolling past three grey toll gates, only a few reaching a chain link

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. A narrow cream-colored path runs diagonally from the lower left corner to the upper right corner of the frame. At the lower left start of the path sits a generous heap of violet coins (#7c4dff), plain discs with no symbols or numbers. A stream of the same coins rolls along the path toward the upper right. Along the path stand three small cool grey toll gates, evenly spaced, each a simple booth with a striped grey barrier arm. Beside each gate sits a small grey bucket already holding a pile of violet coins, so at every gate the stream visibly loses part of its coins into the bucket. After the first gate the stream is noticeably thinner, after the second thinner still, and after the third only two or three coins roll on. At the upper right end of the path lies a single large steel chain link, oval and slightly tilted, resting on a small cream pedestal. The few remaining coins stop just in front of it. The story must read in one glance: a lot of money starts the journey, three middlemen each take their share, and very little reaches the link. The decrease of coins from gate to gate must be obvious and steady. Keep the whole diagonal composition inside the central area with calm empty space around it, so a 4:3 center crop still keeps the first heap, all three gates and the chain link. No text, letters, numbers or currency symbols anywhere. No people, faces or hands, no logos, no red. Colors: lavender, cream, cool grey, violet, one steel accent. Aspect ratio 16:9.

### E. «Нарезанная купюра»

**Идея:** одна купюра, от которой ножницы уже отрезали три полосы. Отрезанные полосы уходят в серые конверты посредников, а к звену цепи привязан только оставшийся узкий край.
**Alt:** Banknote cut into strips by scissors, the narrow remainder tied to a chain link

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. In the center lies one large generic paper banknote in shades of violet (#7c4dff) with a fine ornamental pattern, and with no numbers, no portraits, no words and no real currency design. The banknote has been cut lengthwise with clean straight cuts into four vertical strips of unequal width. The three wider strips on the left have been pulled away from the note, and each one is half tucked into its own small cool grey envelope, so three grey envelopes sit in a loose arc around the upper left of the frame, each swallowing a strip of money. Only the last, narrowest strip on the right remains in place. That thin strip is tied with a short piece of fine violet thread to a single steel chain link lying just to its right. A pair of slim silver scissors lies open beside the cut note, blades pointing at the gaps between the strips. The viewer should feel it at once: the money was divided up before anything reached the link, and the link received the smallest piece. The difference in width between the three taken strips and the last thin strip must be obvious. Arrange the banknote, the scissors and the chain link inside the central third of the frame, with the envelopes close around them and wide empty lavender margins, so a 4:3 center crop keeps the note, at least two envelopes and the chain link. No text, letters, numbers or currency symbols anywhere, including on the envelopes. No people, faces or hands, no logos, no red. Colors: lavender, cool grey, violet, silver. Aspect ratio 16:9.

### F. «Цепь с ценниками»

**Идея:** заголовок прочитан буквально. Перепродажа — это цепь, у каждого звена свой ценник. Покупатель платит за всю цепь, а нужна ему только последняя фиолетовая ссылка.
**Alt:** Long steel chain with price tags on every link, only the last link violet

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. A heavy chain stretches horizontally across the frame from the left edge toward the right, made of five large oval links of equal size. The first four links are cool grey steel. From each of those four grey links hangs a small blank cream price tag on a thin grey string, the kind of paper tag used in shops, each tag turned at a slightly different angle. The tags carry no writing, no numbers and no symbols; their presence alone says that every link charges something. The fifth and last link, on the right, is clearly different: it is violet (#7c4dff), clean and bright, and it has no price tag. This violet link sits just right of the frame center and is the main focal point of the image. The four grey links with their tags lead the eye from left to right toward it, so the viewer first notices the row of price tags and then lands on the single violet link. The message must read instantly: you pay for every link in the chain, and the only one you actually need is the last one. The contrast between the four grey tagged links and the one violet untagged link must be obvious. Keep the violet link and at least three tagged grey links inside the central area, so a 4:3 center crop keeps the idea intact, with calm empty space above and below the chain. No text, letters, numbers or currency symbols anywhere. No people, faces or hands, no logos, no red, no rust or dirt. Colors: lavender, cool grey, cream tags, one violet link. Aspect ratio 16:9.

### Сравнение

| | D. Шлагбаумы | E. Нарезанная купюра | F. Цепь с ценниками |
|---|---|---|---|
| Что считывается первым | Деньги тают по дороге | Деньги поделили до ссылки | Каждое звено берёт плату |
| Где посредники | Три шлагбаума с вёдрами | Три серых конверта | Четыре серых звена с ценниками |
| Ссылка | Звено цепи на пьедестале | Звено цепи на нитке | Фиолетовое звено |
| Риск генерации | Число монет в потоке может не убывать | Ножницы и нитка могут спутаться | На ценниках могут появиться надписи |
| Обрезка до 4:3 | Нужна диагональ в центре | Безопасно | Безопасно |

---

## 2. hops

**Файл:** `/blog/assets/guest-post-reseller-chain/guest-post-reseller-chain-hops.webp`
**Формат:** 16:9, во всю ширину
**Alt:** Founder brief turning into a grey sticky note as it passes agency, reseller and site

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. Four paper items lie in one horizontal row from left to right with even spacing, linked by a thin grey thread pinned from one item to the next, so they read as one order being handed along a chain. Each item is smaller, plainer and greyer than the one before it.

Item one, far left and largest: a warm cream sheet with handwriting in dark ink, four short lines reading exactly "product", "goal", "buyer", "anchor", a small pencil sketch of an app screen in the margin, and a violet paperclip (#7c4dff). Under it lies a small printed tag reading "founder".

Item two: a grey photocopy of that same sheet, a bit smaller and lower in contrast, the margin sketch cut off by the copier edge, only three typed lines readable: "goal", "anchor", "URL". Tag under it: "agency".

Item three: a narrow strip torn from a printed spreadsheet in cool grey, one row with two readable cells, "anchor" and "URL", and a third cell too faded to read. Tag under it: "reseller".

Item four, far right and smallest: a small square grey sticky note with only "anchor" and "URL" typed on it. Tag under it: "site".

The message must read at a glance: the brief loses meaning with every handoff, and the warm detailed sheet ends as a tiny grey note. Spell every word exactly as quoted and show no other words. Printed words in lowercase, handwriting only on the first sheet. No logos, no faces, no hands, no drawn arrow icons, no red. Colors: lavender, cream, cool greys, violet only on the first sheet. Generous empty margins around the row. Aspect ratio 16:9.

---

## 3. ten-deals (рабочее имя buyer-groups)

**Файл:** `/blog/assets/guest-post-reseller-chain/guest-post-reseller-chain-ten-deals.webp`
**Формат:** 3:4, обтекание справа 40%
**Alt:** Warm pile of buyer letters above a uniform grey stack of reseller checklist forms

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. The vertical frame is split into an upper half and a lower half with a little empty lavender space between them. Both groups are the same width, so they read as two equal groups and never as a count.

Upper half: a loose, warm pile of letters and envelopes in different sizes and shades of cream and off-white, slightly fanned and overlapping, arranged so the number of letters cannot be counted. One envelope carries a small violet dot sticker (#7c4dff). On top lies an index card with three handwritten questions in dark ink, one per line, reading exactly "where in the list?", "in the newsletter?", "can we edit our line?". A small violet paperclip holds the card.

Lower half: a perfectly squared stack of identical cool grey printed forms, edges aligned like a fresh ream, also impossible to count. The top form shows a typed checklist with three ticked boxes reading exactly "must be indexed", "permanent link", "folder path". In its lower corner, a pale grey rubber stamp reads "for my client".

The contrast must be felt at once: the upper pile is human, varied and a little messy; the lower stack is uniform, procedural and templated. Show no digits anywhere. Spell every quoted phrase exactly, in lowercase and fully legible, and show no other readable words. No logos, no names, no faces or hands, no money, no red. Colors: lavender background, cream and warm white above, cool grey below, violet accents only in the upper half. Keep a quiet margin around both groups so the image works in a narrow text column. Aspect ratio 3:4.

---

## 4. signals-invoice

**Файл:** `/blog/assets/guest-post-reseller-chain/guest-post-reseller-chain-signals-invoice.webp`
**Формат:** 16:9, во всю ширину
**Alt:** Invoice and email with six violet marker circles showing signs of a middleman

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. On the left lies a printed invoice on cool grey paper; on the right lies a printed email on white paper; they overlap slightly in the middle. An editor has reviewed both with a violet felt-tip marker (#7c4dff): six hand-drawn circles or underlines, each with a small hand-written numeral in a circle next to it, numbered 1 to 6.

Invoice, typed in lowercase:
the header "invoice";
the line "bill to: Northline Media Ltd", circled, marked 1;
the line item "content placement" followed by empty topic and URL fields, underlined, marked 2;
the amount field fully covered by a violet sticky note handwritten "ask what the blog got", so no amount is visible.
A small grey checklist page is attached to the invoice edge with a paperclip, circled, marked 3.

Email:
the subject line "reseller rates?", circled, marked 6;
a violet handwritten margin note "edits from the client", marked 4;
one body sentence "my client's budget is limited", underlined, marked 5.
All other email lines are grey bars that cannot be read.

The viewer should be able to put their own invoice next to this one and compare line by line. Spell every quoted phrase exactly and keep everything else unreadable. The fictional company name must be exactly "Northline Media Ltd". The only digits in the image are the six circled marker numerals. No real brands, no logos, no prices, no faces or hands. Colors: lavender, cool grey invoice, white email, violet marker as the only saturated color. Generous empty margins around both documents. Aspect ratio 16:9.

---

## 5. money-split

**Файл:** `/blog/assets/guest-post-reseller-chain/guest-post-reseller-chain-money-split.webp`
**Формат:** 3:4, обтекание слева 40%
**Alt:** Worked example showing how much of 100 dollars reaches the blog after each hop

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. One tall cream card lies centered, like a worked calculation an editor left on the desk. Wide empty lavender margins all around.

At the top of the card, a headline reads exactly "$100 paid by the founder", next to a small grey outline of a banknote.

Below it, three horizontal rows with even spacing. Each row has a short label on the left and a horizontal violet bar (#7c4dff) on the right. All bars start at the same left edge and follow the same hidden scale where the full bar width means 100. Each bar is solid violet up to its lower value, then fades into semi-transparent violet up to its upper value, so the range has a soft, uncertain end. The value is printed right after the bar.

Row one: label "after a marketplace", bar solid to 59 and fading to 77, value "$59 to $77".
Row two: label "after a reseller", bar solid to 50 and fading to 70, value "$50 to $70".
Row three: label "after both", bar solid to 29 and fading to 54, value "$29 to $54".

To the right of the three rows stands a narrow grey hatched block labeled "agency fee: not public".
At the bottom of the card, a small caption reads "calculated from public ranges".

The bars must visibly shrink from row one to row three, so the eye ends on the shortest bar. Spell every quoted phrase and number exactly and show no other numbers or words. No axis ticks, no grid labels, no percent signs. All text in lowercase, dark grey on cream. No logos, no faces or hands, no coins, no red. Colors: lavender, cream, grey, violet. Aspect ratio 3:4.

---

## 6. portal-pricing

**Файл:** `/blog/assets/guest-post-reseller-chain/guest-post-reseller-chain-portal-pricing.webp`
**Формат:** 3:4, обтекание справа 40%
**Alt:** Phone showing the publishing portal pricing page with three plans and public prices

**Промпт:**

A smooth pale lavender surface (#f4f0ff) fills the background. A smartphone with thin neutral bezels lies centered and slightly rotated, about 4 degrees clockwise. No brand, no logo, no visible camera branding. Wide empty lavender margins around the phone.

On the screen is a clean light pricing page on a white background. At the top, a small heading reads exactly "pricing". Below it, three plan cards are stacked vertically with even spacing, rounded corners and thin violet outlines (#7c4dff).

Card one: the name "Accelerate", a large price "$390", one line "1 link, live 24h after your draft".
Card two, highlighted with a solid violet fill and white text: the name "Maximize", a large price "$490", one line "2 links, live 4h after your draft".
Card three: the name "Delegate", a large price "$890", one line "we write it from your brief".
Each card ends with a small rounded button reading "choose".

Next to the phone lies a small cream sticky note with dark handwriting reading exactly "price is on the page".

This is the only frame in the series where everything is open and calm, so it should feel lighter and cleaner than the grey paperwork in the other images: more white, more violet, almost no grey. Spell every name, price and line exactly as quoted and show no other readable text. Prices must be exactly $390, $490 and $890. No browser address bar, no URLs, no status bar icons with numbers, no faces or hands, no red. Aspect ratio 3:4.
