# План: tabs vs segmented control vs chips (Гейт 1)

> Длины description и cardDescription посчитаны вручную. Перед записью во frontmatter их нужно проверить командой.

Статус: ждёт подтверждения автора. Текст статьи не пишется до OK.

Файл статьи: `content/blog/tabs-vs-segmented-control-vs-chips.mdx`
Тип поста по скиллу: гибрид Type A (компонентный гайд) и Type B (пункт ❻ «сравнение соседних паттернов»). Образец сравнительного поста: `liquid-glass-vs-glassmorphism`.

---

## 0. Лимиты в пять строк (сверено с AGENTS.md и тремя скиллами)

1. Em-dash не больше 2 на весь файл, включая frontmatter, заголовки и FAQ. План: 0.
2. Трихолонов не больше 2. Название поста («tabs vs segmented control vs chips») считаю отдельно, это перечисление трёх реальных компонентов. Перечни из трёх объектов фиксирую в отчёте как «перечисления», риторические тройки как «трихолоны».
3. Запрещены «Not X, but Y», любое предложение с «Not», «It's not just», «Whether you're», «From X to Y» как шаблон, банклише из скилла, переходы However/Moreover/Additionally в начале абзаца, blockquote, сырой JSON-LD.
4. Title и metaTitle 60–65 символов, без «:», sentence case, без суффикса бренда. Двоеточий нет и в H2/H3.
5. Description 130–160 символов: первая фраза о пользе, вторая об артефактах. Ничего не выдумывать, непроверенное помечать `[FACT NEEDED]`.

---

## 1. Каннибализация: решение с цифрами

Период GSC: 3 месяца по 2026-12-06. Все выгрузки отфильтрованы по странице, поэтому vs-запросы видны только там, где по ним уже есть показы.

### Tabs vs segmented control

| Запрос | Страница | Показы | Позиция | Прошлые 3 мес. |
|---|---|---|---|---|
| segmented control vs tabs | tabs-ui-design | 2 (1 клик) | 21 | 6 показов, 22,33 |
| tabs vs segmented control | tabs-ui-design | 2 | 14 | 2, 8,5 |
| tab vs segmented control | tabs-ui-design | 0 | — | 1, 15 |

Вне топ-10, объём ничтожный. Каннибализации нет.

Отдельно: анкор `tabs-ui-design#tabs-vs-dropdown-vs-accordion-vs-segmented-control` даёт **806 показов, 0 кликов, позиция 8,39**. Google уже считает этот раздел ответом на сравнительный интент, но клика он не получает. Ссылка из этого раздела на новый пост забирает этот интерес, а не конкурирует с ним.

### Chips

chip-ui-design стоит в топ-10 по vs-запросам, но пары другие:

| Запрос | Показы | Позиция |
|---|---|---|
| chip vs badge | 18 | 6,17 |
| badge vs chip | 14 (1 клик) | 6,21 |
| chip vs tag | 11 | 5,82 |
| chip vs badge ui | 8 | 8,25 |
| остальные chip vs pill/tag/badge/button | 1–4 каждый, всего 24 | 1,5–11 |

Итого около 75 показов, и все про chip против badge, tag, pill, button. Запросов «chips vs tabs» или «chips vs segmented» в выгрузках нет. Формально chip-ui-design в топ-10 по vs-запросу, поэтому по правилу ТЗ решение за автором.

### Три варианта

| Вариант | Что делаем | Плюсы | Минусы |
|---|---|---|---|
| **А. Новый пост плюс перелинковка** (рекомендую) | Пишем новый пост. Пары chip vs badge/tag/pill остаются в chip-ui-design и в новом посте не разбираются, только одна ссылка туда. Входящие ссылки из tabs-ui-design (раздел с 806 показами), chip-ui-design и button-group-guide | Интенты не пересекаются. Новый URL можно цитировать в ИИ-ответах как самостоятельное сравнение. Хаб получает сравнительную страницу | Нужен трафик со ссылок, пока страница не наберёт свои показы |
| Б. Расширить tabs-ui-design | Вырастить раздел `#tabs-vs-…-segmented-control` до 1 500 слов и добавить в него chips | Использует 57 015 показов страницы | tabs-ui-design уже 529 строк, CTR 0,91%. Раздел про chips в посте про tabs размывает тему. Chip-интент туда не придёт |
| В. Новый пост и смена анкоров | Как вариант А, плюс в tabs-ui-design переименовать H2 в «Tabs vs dropdown vs accordion» и убрать segmented control из таблицы | Чёткое разделение тем | Меняется якорь с 806 показами. Старый URL с `#` теряет свои показы, а их возврат не гарантирован |

**Рекомендация: вариант А.** Якорь в tabs-ui-design не трогаем, в его последний абзац добавляем одну ссылку на новый пост.

---

## 2. Карта интентов

Длинных вопросных выгрузок нет (автор их не даст), поэтому интенты собраны из трёх источников: прямые запросы GSC по страницам кластера, ТЗ, пробелы в соседних гайдах.

| # | Запрос или сигнал | Показы | Позиция | Интент | Раздел |
|---|---|---|---|---|---|
| 1 | what is a chip in ui design / what are chips in ui (design) | 137 + 25 + 21 | 9,12 | Определение | Первый экран, H2-1 |
| 2 | tab view ui design / types of tabs | 643 / 508 | 6,84 | Определение tabs | H2-1 |
| 3 | segmented control vs tabs, tabs vs segmented control | 4 | 14–21 | Различие | Первый экран, H2-2 |
| 4 | ИИ-подобные запросы «show examples», «show images» | десятки языков | 1–3 | Визуальный пример трёх компонентов | Первый экран, картинка same-options-three-controls |
| 5 | filter chips / filter chips ux / filter chip ux | 138 / 47 / 36 | 4,76 | Мультивыбор | H2-3 |
| 6 | chat inbox filter … nested dropdown vs flat chips | 79 | 5,06 | Выбор компонента для фильтра | H2-3, H2-9 |
| 7 | inbox filter … checkbox vs chip toggle | 18 | 6,22 | Чип как чекбокс | H2-7 |
| 8 | two options ui / select button ui / button toggle | 3 / 3 / 1 | — | Сегментированный выбор | H2-4 |
| 9 | ios button group / material ui button group / material design tabs | 34 / 37 / 99 | 13,9 / — / 9,03 | Платформы | H2-5 |
| 10 | wai-aria tabs active tab visible horizontally scrollable | 1 (прошлый период) | — | Доступность | H2-7 |
| 11 | material design scrollable tabs selected tab should be visible | 42 (прошлый период) | 6,07 | Мобильные, прокрутка | H2-8 |
| 12 | tabs mobile ui / mobile tabs ui design / mobile app nested tabs usability | 144 / 119 / 3 | — | Мобильные | H2-8 |
| 13 | filter tab ui / filter tab ui design / filter tabs ui | 12 / 12 / 11 | 7,73–8,17 | Серая зона: фильтр в виде табов | H2-9, FAQ |
| 14 | what does a tab pill do / toggle tab ui | 5 / 2 | 1 / 3 | Серая зона: pill-табы | H2-9, FAQ |
| 15 | nested tabs ui | 91 | — | Гибрид | H2-9 (одна фраза), тема для будущего поста |
| 16 | ТЗ: поведение, состояние, URL, история | — | — | Поведение | H2-6 |
| 17 | ТЗ: разбор реальных продуктов | — | — | Примеры | H2-11 |
| 18 | ТЗ: ошибки | — | — | Анти-паттерны | H2-12 |
| 19 | status chips / ux table chips vs colored text | 98 / 15 | 7,2 | Чип как статус | Не берём, это chip-ui-design и badge-ui-design |
| 20 | chip vs badge/tag/pill | около 75 | 5–10 | Другой интент | Не берём, одна ссылка на chip-ui-design |

---

## 3. Расчёт объёма

Простой интент 150–250 слов, сложный 300–500. FAQ живёт в frontmatter (`faq:`), поэтому в счёт слов тела не входит.

| Группа (тип по ТЗ) | Раздел | Сложность | Слов |
|---|---|---|---|
| Определения | Первый экран и H2-1 | сложный: три компонента, AI-цитируемые фразы, таблица | 400 |
| Различия: панель или вид | H2-2 | сложный | 400 |
| Различия: один или много, сколько вариантов | H2-3 | сложный | 400 |
| Правило выбора | H2-4 | сложный, три разобранных кейса | 400 |
| Платформы | H2-5 | сложный, цифры HIG и M3 | 400 |
| Поведение: состояние, URL, история | H2-6 | сложный | 350 |
| Доступность | H2-7 | сложный, три фрагмента кода | 450 |
| Мобильные | H2-8 | простой | 250 |
| Гибриды и серые зоны | H2-9 | сложный | 400 |
| Пример экрана CRM | H2-10 | простой | 200 |
| Разбор реальных продуктов | H2-11 | сложный | 350 |
| Ошибки | H2-12 | простой | 200 |
| Чеклист | H2-13 | простой | 150 |
| **Сумма** | | 13 групп | **4 350** |
| Вступление и закрытие, +10% | | | 435 |
| **Итог** | | | **около 4 550 (цель 4 400–4 600)** |

Первая сумма вышла 4 700 без вступления (больше лимита). Ушло:
- «серые зоны» слиты с гибридами (−200 слов);
- «количество вариантов» слито с «один или много» (−150);
- в будущие посты вынесено то, что ниже.

**Почему не на 500 слов меньше.** Минус 500 означает выбросить целую сложную группу. Кандидаты только два: платформы и доступность. Без платформ пост не отвечает на запросы с 170 показами (material design tabs 99, material ui button group 37, ios button group 34), а соседние гайды дают разные цифры (tabs-ui-design: 2–4 варианта, radio-button: 2–5). Без доступности пропадает единственная часть, которой нет ни в одном соседнем гайде: почему у трёх похожих на вид компонентов разная ARIA. Остальные группы уже стоят на нижней границе своего типа.

### Темы для будущих постов

- **Segmented control UI design** как отдельный гайд с head-термином (по ТЗ).
- Scrollable tabs: видимость выбранного таба при прокрутке (42 показа на позиции 6,07 в прошлом периоде). Это скорее апдейт tabs-ui-design.
- Nested tabs на мобильных (91 показ на nested tabs ui).
- Статус-чип против цветного текста в таблице (15 показов). Это апдейт data-table-ui-design или badge-ui-design.

---

## 4. Title, metaTitle, description

**Title:** `Tabs vs segmented control vs chips, how to pick the right one` (61 символ, без двоеточия).
**metaTitle:** тот же.

**Title с годом не предлагаю.** В выгрузках нет запросов с годом по tabs, segmented или chips. Год есть только в трёх длинных запросах по filter («2025 2026»), там 50 показов на позициях 4–6,2 и 0 кликов. Данных о том, что год повышает CTR, нет.

### Три варианта description

| # | Текст | Символов | Что цепляет |
|---|---|---|---|
| D1 | `Three controls that look alike and break in different ways. A decision table, ARIA for each component and iOS vs Material rules to pick the right one.` | 150 | Проблема, затем артефакты. Ловит запросы по платформам |
| D2 | `Use tabs when the panel changes, a segmented control when the view changes, chips when the set narrows. Decision table, code and FAQ inside.` | 140 | Сам ответ в сниппете, удобен для цитирования ИИ. Параллельная тройка, считаю как трихолон №1 |
| D3 | `Tabs swap content, segmented controls switch views, chips filter. Pick the right one with a three-question rule, ARIA code and a release checklist.` | 151 | Определения плюс конкретный метод |

Рекомендую **D1**: в нём нет риторической тройки, а значит, весь бюджет трихолонов остаётся на тело. Длину проверю командой после записи.

**cardDescription:** `A three-question rule for picking tabs, a segmented control or chips, with iOS and Material examples.` (102 символа)
**subtitle:** `Three controls that look alike on a screen. One question about the panel, one about the count, one about the data decides which to ship.`

---

## 5. Структура H2/H3

Все заголовки в sentence case, без двоеточий и тире. Проверка: `grep -E '^#{2,3} .*:'` должна дать 0.

**Первый экран (без заголовка)**
- Абзац 1 (`blog_big-paragraph`): три самодостаточных предложения, по одному на компонент. Tabs переключают содержимое панели. Segmented control переключает вид или режим тех же данных либо задаёт одну настройку из 2–5 коротких вариантов. Chips уточняют, фильтруют или выбирают, часто несколько сразу, и набор бывает динамическим.
- Абзац 2: правило из трёх вопросов. Меняется ли панель? Сколько вариантов можно выбрать? Набор фиксированный или растёт?
- Таблица выбора в `blog-fit-table`, 4 колонки: Question | Tabs | Segmented control | Chips. Строки: меняется ли содержимое, сколько вариантов выбирается, сколько вариантов помещается, меняется ли URL, ARIA-роль.

**H2-1. What each component actually does**
Расширенные определения с одним реальным экраном на каждый компонент.
- H3 `Tabs change the panel`: настройки биллинга, четыре раздела с разным содержимым.
- H3 `Segmented controls change the view`: те же данные о выручке в трёх масштабах.
- H3 `Chips narrow the set`: фильтры рейсов, где выбираются три фильтра сразу.

**H2-2. Content swap or view switch, the first question**
Главная граница между tabs и segmented control: если под контролом меняется сам контент, это tabs. Если те же записи показаны иначе, это segmented control.
- H3 `Revenue range, same data in three views`: разбор Day / Week / Month на одном графике.

**H2-3. One choice or many, and how many options fit**
Граница между segmented control и chips: один вариант против нескольких, 2–5 фиксированных против динамического набора. Здесь же лимиты длины подписи.
- H3 `Flight filters, where multi-select wins`: почему чипы, а не сегменты.

**H2-4. The three-question rule in practice**
Три вопроса как дерево решений, с тремя пограничными кейсами: «Grid / List» (segmented), «Overview / Activity / Settings» (tabs), «Remote / Full-time / Senior» (chips).

**H2-5. How iOS and Material 3 draw the line**
Что говорит каждая платформа, цифры только из HIG и M3 с источником.
- H3 `Apple HIG segmented controls`: число сегментов, одинаковая ширина, использование в тулбарах. `[FACT NEEDED]` сверить с текущей HIG.
- H3 `Material 3 tabs, segmented buttons and chips`: primary и secondary tabs, segmented buttons на 2–5 вариантов с мультивыбором, четыре типа чипов. `[FACT NEEDED]` сверить с m3.material.io.

**H2-6. State, URL and back button behavior**
Tabs раздела обычно пишут состояние в URL (`?tab=billing`), segmented control хранит режим в настройках, фильтры-чипы пишут в query-параметры и должны переживать кнопку «Назад».

**H2-7. Why each one gets different ARIA**
Вывод, объяснение, пример, код.
- H3 `Tabs with tablist and arrow keys`: `tablist`, `tab`, `tabpanel`, roving tabindex, стрелки, Home/End. Ссылка на WAI-ARIA APG.
- H3 `Segmented control as a radio group`: `radiogroup` и `radio` или группа кнопок с `aria-pressed`. Когда что выбирать.
- H3 `Chips as toggle buttons or checkboxes`: `button` с `aria-pressed` для фильтров, `checkbox` внутри `group` для формы. Удаляемый чип получает отдельную кнопку с `aria-label`.

**H2-8. All three on mobile**
Таб-бар прокручивается и не переносится на вторую строку. Segmented control на всю ширину до 4 сегментов. Чипы в одну прокручиваемую строку или в bottom sheet. Таргеты 44 pt (HIG) и 48 dp (M3).

**H2-9. Hybrids and gray zones**
Чипы в роли табов (лента тем, которая меняет фид), filter tabs, pill-табы, segmented control внутри панели таба, мультивыбор, который маскируется под табы. Одна ссылка на chip-ui-design для тех, кого на самом деле интересует chip vs badge.

**H2-10. Three components in one CRM screen**
Один экран сделки: tabs (Overview / Emails / Files), segmented (List / Timeline), chips (Open, Won, This quarter), и почему каждый стоит на своём месте.

**H2-11. How real products split the job**
Скриншоты снимает автор. Кандидаты, `[FACT NEEDED]`, проверить актуальный интерфейс на 2026-12:
- GitHub, табы репозитория (Code / Issues / Pull requests), каждый таб меняет URL;
- YouTube, строка тематических чипов над фидом: работает как табы, выглядит как чипы;
- iOS Calendar или Apple Maps, segmented control для режима (текстом, без скриншота).

**H2-12. Seven mistakes that mix them up**
❶–❼: табы с мультивыбором, сегменты с 7 вариантами, чипы, которые меняют целую страницу без отражения в URL, сегменты вместо навигации, табы для одного режима графика, фильтр-чипы без кнопки «Clear», чипы с `role="tab"`.

**H2-13. Release checklist**
10 пунктов ❶–❿ для ревью перед релизом.

**FAQ (во frontmatter, 7 вопросов по 40–55 слов, без списков)**
1. Is a segmented control the same as tabs?
2. Can chips be used as tabs?
3. How many options can a segmented control have?
4. Should tabs change the URL?
5. What is the difference between filter chips and filter tabs?
6. Is a segmented control a radio group or a button group?
7. What does a pill tab do?

---

## 6. План изображений

Папка `public/blog/assets/tabs-vs-segmented-control-vs-chips/`, обложка `public/blog/covers/tabs-vs-segmented-control-vs-chips.webp`. Все 2K, WebP. Обтекаемые картинки: плотный кадр, масштаб интерфейса 150–200%, подписи от 16 px, не больше 4 элементов.

### Раскладка (проверка правил)

| # | Файл | Формат | Раздел | Размещение | Текст рядом |
|---|---|---|---|---|---|
| 0 | обложка `tabs-vs-segmented-control-vs-chips.webp` | 16:9 | frontmatter | — | — |
| 1 | `same-options-three-controls.webp` | 16:9 | Первый экран, после таблицы | вся ширина | — |
| 2 | `tabs-billing-panel.webp` | 1:1 | H2-1 / H3 Tabs | float, 40% | ≥100 слов |
| 3 | `tabs-swap-vs-segmented-view.webp` | 3:2 | H2-2 | вся ширина | — |
| 4 | `revenue-chart-range-segmented.webp` | 1:1 | H2-2 / H3 Revenue | float | ≥100 |
| 5 | `pick-one-vs-pick-several.webp` | 3:2 | H2-3 | вся ширина | — |
| 6 | `flight-search-filter-chips.webp` | 3:4 | H2-3 / H3 Flight | float | ≥130 |
| 7 | `how-many-options-fit.webp` | 3:2 | H2-4 | вся ширина | — |
| 8 | `ios-and-material-segmented.webp` | 16:9 | H2-5 | вся ширина | — |
| 9 | `tab-state-in-url.webp` | 3:2 | H2-6 | вся ширина | — |
| 10 | `tab-row-arrow-key-focus.webp` | 1:1 | H2-7 / H3 Tabs | float | ≥100 |
| 11 | `mobile-shop-tabs-chips.webp` | 2:3 | H2-8 | float | ≥160 |
| 12 | `feed-chips-like-tabs.webp` | 3:2 | H2-9 | вся ширина | — |
| 13 | `crm-deal-three-controls.webp` | 16:9 | H2-10 | вся ширина | — |
| 14 | `github-issues-tab-row.webp` (генерация, реконструкция интерфейса) | 16:9 | H2-11 | вся ширина | — |
| 15 | `youtube-feed-chip-row.webp` (генерация, реконструкция интерфейса) | 16:9 | H2-11 | вся ширина | — |
| 16 | `four-common-control-mistakes.webp` | 3:2 | H2-12 | вся ширина | — |
| 17 | `controls-review-checklist.webp` | 3:4 | H2-13 | float | ≥130 |

Итого 17 картинок плюс обложка, все генерируются. Изменения против стартового списка ТЗ: `real-products-teardown` разбит на две реконструкции интерфейса (GitHub и YouTube). В каждом разделе не больше двух картинок, на каждый H2/H3 не больше одной обтекаемой. FAQ без картинок. Существующие файлы не перезаписываются: папка новая.

### Промпты

Каждый промпт заканчивается обязательной строкой. Стиль не описан, по ТЗ.

**0. Cover, 16:9 (переделан по замечанию автора: сравнение, glassmorphism, пастель, фон не белый)**
```
A 16:9 editorial cover illustration in a polished glassmorphism style, 2560 by 1440 pixels. The background is never white: a soft pastel gradient mesh flowing from lavender #e6dcff at the top left through peach #ffe1d2 in the center to mint #d4f5ea at the bottom right, with three large blurred color orbs (violet, coral, aqua) glowing behind the glass. Subtle film grain over the whole image.

Composition: three frosted glass cards of equal size stand side by side across the center, like contestants on a podium, each slightly floating with a soft colored shadow beneath it. The middle card sits 24 px higher than the other two. Every card has a translucent white fill at about 35% opacity, a strong background blur, a 1.5 px bright white inner border, a thin highlight along the top edge, and 32 px rounded corners. Above each card floats a small glass label pill with one word or phrase in clean geometric sans-serif, dark ink #2b2540: "Tabs", "Segmented control", "Chips".

Card 1, tabs, drawn at their best: a horizontal row of three text tabs "Overview", "Files", "Activity". "Files" is active, bold, with a thick rounded violet #7c4dff underline glowing slightly. Under the row, a small glass panel shows three file rows with tiny colored file icons, hinting that the panel content changes.

Card 2, segmented control, drawn at its best: one joined pill-shaped track holding three segments "Day", "Week", "Month". "Week" is a raised solid violet #7c4dff thumb with white text and a soft glow, sliding inside the frosted track. Under it, a tiny smooth bar chart in pastel violet, showing the same data in one view.

Card 3, chips, drawn at their best: a loose wrap of five rounded chips "Remote", "Senior", "Design", "Full-time", "EU". "Remote", "Senior" and "EU" are selected: filled pastel violet with a small check icon. The others are clear glass with a thin outline. A tiny "Clear all" text link sits at the end of the wrap.

Between the cards, two small glowing glass badges with the letters "vs". Below all three cards, centered, one wide frosted glass bar holds a single question in bold dark ink: "Which one fits your screen?" with a small violet arrow icon pointing right. This bar signals that the reader will get help with the choice.

Lighting: soft studio light from the top left, gentle reflections on every glass edge, light refraction where cards overlap the color orbs. Generous empty space around the group, so the composition survives a centered crop to 800 px wide. All text is spelled exactly as given, crisp and legible. Clean, calm, premium, product-design mood.

no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people, no white background, no extra text beyond the words listed
```
Alt: `Tabs, a segmented control and chips compared side by side as three glass cards`

**1. same-options-three-controls, 16:9**
```
Three side-by-side panels of the same mobile-width card, each showing a different control over the same three words "Day", "Week", "Month", labeled above each panel as "Tabs", "Segmented control", "Chips". Panel one: a tab row with "Day", "Week", "Month", "Week" selected with an underline, and below it a content pane showing a list of 4 calendar events for the week of 14–20 December: "Mon 14, Design review, 10:00", "Wed 16, Sprint planning, 11:30", "Thu 17, 1:1 with Ana, 15:00", "Fri 18, Release, 17:00". Panel two: a joined three-segment pill with "Week" filled, and below it a bar chart of the same 7 days, with bar values 3, 0, 2, 1, 1, 0, 0 events labeled Mon to Sun. Panel three: three separate rounded chips "Day", "Week", "Month" with "Week" and "Month" both selected with check icons, and below it a text line "Showing events in 2 ranges, 23 events". Under each panel, one short caption line: "Swaps the panel", "Changes the view", "Selects several". The three panels share one top heading "Same options, three controls". Equal widths, clear gutters between panels, accent color #7c4dff on selected states.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `The same day, week and month options shown as tabs, a segmented control and chips`

**2. tabs-billing-panel, 1:1 (float)**
```
A tightly cropped close-up of an account settings page at 175% interface scale. At the top, four tabs: "Profile", "Billing", "Team", "Security". "Billing" is selected with a thick underline in #7c4dff touching the panel below. The panel shows exactly three items: a card titled "Current plan" reading "Pro, $24 per month, renews 3 January 2027"; a row "Payment method, Visa ending 4417"; and a secondary button "Download invoices". Labels at least 16 px. Only these four elements in frame: the tab row, the plan card, the payment row, the button. One annotation arrow pointing at the underline with the text "Whole panel changes". White background, large padding.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Settings tabs where the billing tab swaps in a different panel`

**3. tabs-swap-vs-segmented-view, 3:2**
```
A two-column comparison on one canvas. Left column heading "Tabs swap content", right column heading "Segmented control switches the view". Left: a project page with tabs "Overview", "Tasks", "Files". Two stacked mini states with a small arrow between them: the first state has "Overview" selected and shows a summary block "Website redesign, due 30 January, 64% done"; the second has "Files" selected and shows a list "brief-v3.pdf, 2.1 MB", "homepage-hero.fig, 14 MB", "copy-deck.docx, 380 KB". The content is completely different between states. Right: a task list of the same project with a segmented control "List" / "Board". Two stacked mini states: "List" shows 4 rows "Write homepage copy", "Export hero assets", "QA on Safari", "Publish sitemap"; "Board" shows the same 4 tasks as cards distributed into columns "To do 2", "In progress 1", "Done 1". Same tasks, different layout. Two annotations total: on the left "New content", on the right "Same 4 tasks". Accent #7c4dff.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Tabs replace the project content while a segmented control rearranges the same tasks`

**4. segmented-revenue-range, 1:1 (float)**
```
A tightly cropped analytics card at 180% interface scale. Card title "Revenue". Under the title, a segmented control with three equal segments "Day", "Week", "Month", where "Month" is filled in #7c4dff with white text. Below it, a line chart with 6 points labeled Jul to Dec and values $41.2k, $43.8k, $39.5k, $47.1k, $52.6k, $58.3k, the last point highlighted with a value label "$58.3k". A small total line under the chart: "Total for 6 months $282.5k". Only four elements in frame: title, segmented control, chart, total. One annotation pointing at the segmented control with the text "Same data, new scale". Labels at least 16 px, wide padding.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Revenue card with a day, week and month segmented control above one chart`

**5. single-vs-multi-select, 3:2**
```
Two cards side by side on a light canvas. Left card heading "Pick one". A segmented control for a delivery speed setting with segments "Standard", "Express", "Same day", "Express" selected. Under it, a line "Express, arrives Thursday 10 December, $9.90". Right card heading "Pick several". A wrap of 6 filter chips for a recipe app: "Vegetarian" selected, "Under 30 min" selected, "Gluten-free" selected, "Spicy", "Dessert", "One pot" unselected. Selected chips show a check icon and #7c4dff tint. Under the chips, a result line "42 recipes match 3 filters" and a text button "Clear all". Two annotations total: on the left "One value at a time", on the right "Any combination". Equal card widths.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `A segmented control for one delivery speed next to chips with three recipe filters`

**6. chips-flight-filters, 3:4 (float)**
```
A tightly cropped vertical crop of a flight search results screen at 160% interface scale. Top: route line "Berlin to Lisbon, 18 Dec". Under it, a horizontal wrap of filter chips: "Nonstop" selected with a check, "Under €150" selected with a check, "Morning" unselected, "Carry-on included" selected with a check. Under the chips, the first result card reading "07:15 to 09:55, nonstop, 3h 40m, €132", with a small generic plane icon instead of an airline logo. Below it, a footer line "9 flights match 3 filters". Exactly four elements in frame: route line, chip row, one result card, footer line. One annotation pointing at the chips: "3 filters at once". Labels at least 16 px.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Flight search with three filter chips selected and nine matching flights`

**7. option-count-limits, 3:2**
```
A horizontal scale from 2 to 12 options drawn as a number line across the canvas. Above the 2–5 zone, a segmented control with segments "1D", "1W", "1M", "1Y", "All" fitting comfortably, labeled "Segmented control, 2 to 5 short labels". Above the 3–7 zone, a tab row "Overview", "Orders", "Customers", "Reports", "Settings", "Integrations" labeled "Tabs, about 6 before scrolling". Above the 6–12 zone, a wrapped set of 10 chips for job filters "Remote", "Hybrid", "Full-time", "Part-time", "Contract", "Senior", "Mid", "Junior", "Design", "Engineering" labeled "Chips, wrap or scroll". Under the 6+ zone of the segmented control, a cramped broken example with 7 segments whose labels are truncated "Overv…", "Analy…", marked with a red cross. Three zone labels plus one red cross annotation, no more.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Scale showing how many options fit in a segmented control, tabs and chips`

**8. ios-vs-material-segmented, 16:9**
```
Two phone-width screens side by side, left styled after native iOS conventions, right after Material 3 conventions, both for the same weather app. Heading above left "iOS segmented control", above right "Material 3 segmented buttons". Left: a navigation title "Forecast", under it a segmented control with "Hourly" and "10-day", "10-day" selected as a raised white segment on a light gray track; below, a list of 4 days "Thu 10, 4°, rain", "Fri 11, 6°, cloudy", "Sat 12, 3°, snow", "Sun 13, 2°, clear". Right: a top app bar "Forecast", under it an outlined segmented button group "Hourly" / "10-day" with "10-day" selected, filled with a tonal color and a leading check icon; the same 4 days below. Then, under the right screen only, a row of Material filter chips "Rain", "Wind" with "Rain" selected. Annotations: "Selected segment lifts" on the left, "Check icon marks selection" on the right. Two annotations only.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `The same forecast switch drawn as an iOS segmented control and Material 3 segmented buttons`

**9. tabs-url-state, 3:2**
```
A desktop browser window, address bar visible, showing an account page of a project tool. The address bar reads "app.example.com/settings?tab=billing". Tabs on the page: "General", "Billing", "Members", "API keys", with "Billing" selected. The panel shows "Next invoice, 1 January 2027, $96.00" and a table of 3 past invoices "Dec 2026, $96.00, Paid", "Nov 2026, $96.00, Paid", "Oct 2026, $72.00, Paid". On the right side of the canvas, two small callout cards: one showing a filter chip row "Paid" selected with the address bar fragment "&status=paid" highlighted, one showing a segmented control "Table" / "Cards" with a note "Stored in user settings, URL unchanged". Three annotations: the "?tab=billing" fragment, the "&status=paid" fragment, the settings note.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Billing tab written into the URL while the view switch stays in user settings`

**10. tabs-keyboard-focus, 1:1 (float)**
```
A tightly cropped tab row at 200% interface scale: four tabs "Overview", "Activity", "Members", "Settings". "Activity" is selected with an underline in #7c4dff. "Members" shows a clearly visible keyboard focus ring, 2 px outline offset from the tab. Under the row, two keycap illustrations "←" and "→" with a small caption "Arrow keys move focus", and one keycap "Enter" with caption "Selects the tab". Exactly four elements: tab row, focus ring, arrow keycaps, Enter keycap. Labels at least 16 px. Plenty of whitespace.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Tab row with a visible focus ring and arrow keys moving between tabs`

**11. mobile-tabs-and-chips, 2:3 (float)**
```
A single phone screen at 160% interface scale, cropped to the top two thirds. A shopping app category page titled "Running shoes". Under the title, a horizontally scrollable tab row "Men", "Women", "Kids", "Trail", with "Trail" partly cut at the right edge to show it scrolls, "Women" selected. Under the tabs, a single row of horizontally scrollable chips "Size 38" selected, "Waterproof" selected, "Under €120", "New", with the last chip cut at the edge. Under the chips, one product card "Ridge Runner 2, €109, 4.6 stars, 212 reviews". Four elements only: title, tab row, chip row, card. One annotation: "Both rows scroll, never wrap". Labels at least 16 px.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Mobile shop page with a scrolling tab row above a scrolling chip row`

**12. chips-acting-as-tabs, 3:2**
```
A video platform home feed on desktop. Above the feed, a row of pill-shaped chips "All", "Design", "Podcasts", "Figma", "Live", "Recently uploaded". "Design" is selected, filled dark. Below, a grid of 6 video cards with titles that all match design: "Grid systems in 12 minutes", "Color contrast, a practical check", "Redesigning a settings page", "Type scale for dashboards", "Icon sizing rules", "Spacing tokens explained", each with a channel name and a view count like "18K views". On the right side, a small callout comparing this row to a proper tab row with the text "Single choice, swaps the feed, behaves like tabs". A second callout pointing to the chips: "Looks like chips". Two annotations total.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `A feed topic row that looks like chips but behaves like tabs`

**13. crm-three-components, 16:9**
```
A CRM deal page on desktop. Header "Northwind Logistics, renewal, $48,000, stage Negotiation". Under the header, tabs "Overview", "Emails 14", "Files 6", "Notes". "Overview" is selected. Inside the Overview panel, an activity section with a segmented control "List" / "Timeline", "Timeline" selected, showing 4 events on a vertical timeline: "2 Dec, proposal sent", "4 Dec, call with Hana Ito, 30 min", "6 Dec, pricing question by email", "7 Dec, legal review started". Above the timeline, chips "Calls" selected, "Emails" selected, "Meetings" unselected. Three numbered annotations, one per component: "1 Tabs, what you look at", "2 Segmented, how you see it", "3 Chips, which events". Accent #7c4dff.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `CRM deal page with tabs, a list or timeline switch and activity type chips`

**16. comparison-mistakes, 3:2**
```
A two-by-two grid of four small interface fragments, each with a red cross badge in the corner and a one-line caption under it. Fragment 1: a segmented control with 7 segments "Overview", "Revenue", "Users", "Retention", "Funnels", "Cohorts", "Exports", labels truncated, caption "7 segments, labels cut". Fragment 2: a tab row "Remote", "Full-time", "Senior" with two tabs both highlighted as selected, caption "Tabs with multi-select". Fragment 3: chips "Inbox", "Sent", "Drafts", "Archive" where clicking swaps the entire page, caption "Chips doing navigation". Fragment 4: a filter chip row with 5 selected chips "Paid", "EU", "Express", "Q4", "Gift" and no clear action, caption "No way to clear 5 filters". One caption per fragment, no other annotations.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Four common mistakes when tabs, segmented controls and chips get mixed up`

**17. release-checklist-task, 3:4 (float)**
```
A tightly cropped vertical crop of a task tracker card at 160% interface scale. Card title "Review controls on Orders page" with a status pill "In review". Under it, a checklist of 4 items: "Tabs change the panel and the URL" checked, "Segmented control has 2 to 5 segments" checked, "Filter chips have Clear all" checked, "Arrow keys move between tabs" unchecked. At the bottom, a line "3 of 4 done, assigned to Dana K." Four elements only: title with status, checklist, progress line, assignee. Labels at least 16 px.
no lorem ipsum, no placeholder text, no gray bars instead of text, no real brand logos, no people
```
Alt: `Review task with a four-item checklist for tabs, segmented controls and chips`

### Реконструкции интерфейсов GitHub и YouTube (H2-11), генерация вместо скриншотов

Решение автора: скриншоты руками не снимаются, обе картинки генерируются и должны быть максимально похожи на реальные интерфейсы. Отсюда три правила:

- **Подпись честная.** Под картинкой нельзя писать «Screenshot», потому что это не скриншот. В статье подписи заменены на `Recreation of the github.com Issues layout, December 2026` и `Recreation of the youtube.com home feed layout, December 2026`.
- **Данные вымышленные.** Репозиторий `northwind-labs/chart-kit`, никнеймы, каналы, счётчики и заголовки видео придуманы. Реальный репозиторий (например, `vercel/next.js`) с выдуманными счётчиками и issues выглядел бы как подделка его данных.
- **Исключение из обязательной строки.** Строка «no real brand logos» здесь не ставится: знак GitHub и логотип YouTube нужны для узнаваемости, это редакционная иллюстрация к разбору интерфейса. Вместо неё строка запрещает лица, фото людей и лишние элементы.

Как проверить результат:
- текст прочитан побуквенно, без искажённых слов (генераторы чаще всего ошибаются на мелком тексте, при ошибке перегенерировать или поправить в Figma);
- активный таб Issues и выбранный чип Design видны с первого взгляда;
- обводок ровно две на картинку.

**14. github-issues-tab-row.webp, 16:9**
```
A photorealistic, pixel-accurate recreation of a GitHub repository Issues page on desktop in late 2026, captured as a flat browser screenshot. No perspective, no tilt, no device frame, no shadow outside the browser window, no desk around it. Aspect ratio 16:9, 2560 by 1440 pixels, 100% browser zoom on a macOS Retina display, every letter crisp. Light theme, page background pure white #ffffff.

Browser chrome. The top 88 pixels show Google Chrome on macOS in light mode, with traffic-light buttons at the top left and one tab with a black GitHub mark favicon titled "Issues · northwind-labs/chart-kit". Below it, back, forward and reload arrows and a rounded light gray address bar reading exactly "github.com/northwind-labs/chart-kit/issues". No bookmarks bar.

GitHub global header. A white bar 64 pixels tall with a 1 px bottom border in #d1d9e0. Left: a hamburger icon, the GitHub mark (black circle with the white cat silhouette), then the breadcrumb "northwind-labs / chart-kit" in 14 px semibold #1f2328. Right: a search field with a 1 px #d1d9e0 border and the placeholder "Type / to search", a few small square outline icon buttons, and a round 32 px avatar that is a plain purple circle with a white letter "R".

Repository header. A title row with a small book icon, the name "chart-kit" in 20 px semibold #1f2328 and a rounded pill "Public" with a 1 px gray border. On the right of the same row, three buttons: "Watch 38", "Fork 214", "Star 2.9k", each light gray #f6f8fa with a 1 px #d1d9e0 border, 6 px radius, a leading icon (eye, fork, star) and a small caret.

Repository tab row, the most important element. Directly under the title row, a horizontal underline navigation. Each item is a 16 px outline icon plus a 14 px label in #1f2328: "Code", "Issues 47", "Pull requests 12", "Discussions", "Actions", "Projects", "Security", "Insights". The counters 47 and 12 sit in small rounded light gray badges. "Issues" is selected: its label is semibold and a 2 px coral underline (#fd8c73) sits right under it, touching the 1 px #d1d9e0 border that runs the full page width beneath the row. No other tab has an underline. The row is clearly text links with an underline, never pills or buttons.

Issues toolbar. 24 px below the tabs: a wide search input prefilled with "is:issue state:open", buttons "Labels" and "Milestones", and a green "New issue" button (#1f883d, white text) at the far right.

Issue list. A box with a 6 px radius and a 1 px #d1d9e0 border. Its header row has a #f6f8fa background. Left side of the header: "Open 47" in semibold black with a green circle-dot icon, and "Closed 1,206" in gray with a check icon. Right side: dropdowns "Author", "Labels", "Projects", "Milestones", "Assignees", "Newest", each with a caret. Below, exactly 5 issue rows separated by 1 px #d1d9e0 lines. Each row has a green open-issue icon at the left, a bold 16 px title, rounded label pills after the title, and a second line of 12 px gray meta text #59636e.
Row 1: "Legend overlaps the x-axis on narrow containers", labels "bug" (red #d73a4a, white text) and "charts" (blue #0075ca, white text), meta "#482 opened 2 hours ago by lena-hoff".
Row 2: "Add tooltip delay prop to BarChart", label "enhancement" (light teal #a2eeef, dark text), meta "#481 opened 5 hours ago by tferreira".
Row 3: "Dark theme tokens missing for gridlines", label "design tokens" (light purple #d4c5f9, dark text), meta "#479 opened yesterday by aiko-t".
Row 4: "Segmented range control example is outdated", label "documentation" (blue #0075ca, white text), meta "#476 opened 2 days ago by jweber".
Row 5: "Animate line chart on data update", label "enhancement", meta "#471 opened 4 days ago by priya-n".
Rows 1, 3 and 4 end with a speech-bubble icon and the counts 7, 3 and 12. Row 5 is cut by the bottom edge just below its title.

Annotations. Exactly two rounded-rectangle outlines in #7c4dff, 3 px stroke, 8 px radius, no fill, no arrows, no labels. The first wraps tightly around the selected "Issues 47" tab with its coral underline. The second wraps around the "/issues" fragment at the end of the address bar. Nothing else is annotated.

Rendering. All GitHub text uses the system sans-serif (SF Pro) at GitHub's real sizes: primary #1f2328, secondary #59636e, issue titles black, not blue. Page content sits in a centered container about 1280 px wide with even white margins, while the global header and the tab row border span the full width. Every word is spelled exactly as given and fully legible, with no garbled letters and no invented tabs, buttons or rows.

no lorem ipsum, no placeholder text, no gray bars instead of text, no photos of real people, no avatars with faces, no UI elements beyond those listed
```
Alt: `GitHub repository tabs, each tab is its own URL`
Подпись в статье: `Recreation of the github.com Issues layout, December 2026`

**15. youtube-feed-chip-row.webp, 16:9**
```
A photorealistic, pixel-accurate recreation of the YouTube home page on desktop in late 2026, captured as a flat browser screenshot. No perspective, no tilt, no device frame, no shadow outside the browser window, no desk around it. Aspect ratio 16:9, 2560 by 1440 pixels, 100% browser zoom on a macOS Retina display, every letter crisp. Light theme, page background pure white #ffffff.

Browser chrome. The top 88 pixels show Google Chrome on macOS in light mode. Red, yellow and green traffic-light buttons at the top left. One open tab with the small red YouTube favicon and the title "YouTube". Below it, back, forward and reload arrows and a rounded light gray address bar reading exactly "youtube.com". No bookmarks bar, one puzzle-piece extension icon.

YouTube masthead. A white bar 56 pixels tall with no bottom border. Left: a hamburger icon, then the YouTube logo, a red #ff0000 rounded rectangle with a white play triangle and the black "YouTube" wordmark. Center: a pill-shaped search box about 640 px wide with a 1 px #d3d3d3 border and the gray placeholder "Search", joined to a light gray #f8f8f8 magnifier button, and a separate round microphone button. Right: a pill button "+ Create" with a #f2f2f2 fill, a bell with a small red badge "9+", and a round 32 px avatar that is a plain teal circle with a white letter "M".

Guide sidebar. The collapsed mini guide 72 px wide along the left edge, each item an icon above a 10 px label: "Home" (selected, filled icon), "Shorts", "Subscriptions", "You". No history, no channel list, no account names.

Topic chip row, the most important element. Directly under the masthead, aligned with the left edge of the feed, one horizontal row of pill chips, each 32 px tall with an 8 px radius, 12 px gaps and 14 px medium-weight text: "All", "Design", "Music", "Podcasts", "Live", "Gaming", "Mixes", "User interface design", "Recently uploaded", "Watched", "New to you". "Design" is selected: filled near-black #0f0f0f with white text. All other chips are light gray #f2f2f2 with black text and no border. Exactly one chip is selected. The row overflows to the right into a white gradient fade with a round chevron-right button, showing that it scrolls. No check icons, no close icons on chips.

Video feed. 24 px under the chips, a grid of video cards in 4 equal columns with 16 px gutters. The first row of 4 cards is fully visible, and the top of the second row's thumbnails is cut by the bottom of the frame. Each card has a 16:9 thumbnail with 12 px rounded corners and a black rounded duration badge in its bottom-right corner. Under it: a 36 px round channel avatar as a flat colored circle with a white initial, a two-line title in 16 px medium #0f0f0f, the channel name and a meta line in 14 px gray #606060, and a vertical three-dot menu right of the title. All thumbnails show interface design artwork, with no people and no faces.
Card 1: a dark dashboard with purple bar charts; duration "14:32"; title "Grid systems for dashboards in 14 minutes"; channel "Layout Lab"; meta "48K views • 3 days ago".
Card 2: a board of pastel color swatches with contrast ratios; duration "9:05"; title "Color contrast, a practical accessibility check"; channel "Pixel Notes"; meta "126K views • 1 week ago".
Card 3: a settings page wireframe on a violet background; duration "22:47"; title "Redesigning a settings page from scratch"; channel "Interface Weekly"; meta "31K views • 5 days ago".
Card 4: a type specimen with large letters "Aa" on cream paper; duration "11:18"; title "Type scale rules for data-heavy apps"; channel "Type and Grid"; meta "73K views • 2 weeks ago".
All four videos match the selected Design topic, which shows that the chip replaced the whole feed.

Annotations. Exactly two rounded-rectangle outlines in #7c4dff, 3 px stroke, 8 px radius, no fill, no arrows, no labels. The first wraps tightly around the selected "Design" chip. The second wraps around the whole first row of four video cards, thumbnails and text included. Nothing else is annotated.

Rendering. YouTube text uses Roboto at real YouTube sizes. Proportions match the real desktop layout at this width: thin masthead, generous white space, thumbnails dominating the frame. Every word is spelled exactly as given and fully legible, with no garbled letters and no invented chips, cards, banners, ads or Shorts shelf.

no lorem ipsum, no placeholder text, no gray bars instead of text, no photos of real people, no faces in thumbnails, no avatars with faces, no UI elements beyond those listed
```
Alt: `YouTube topic chips act as single-select tabs over the feed`
Подпись в статье: `Recreation of the youtube.com home feed layout, December 2026`
- `[FACT NEEDED]` автору проверить, что строка чипов на главной YouTube ещё работает так в декабре 2026. Текст H3 опирается на это поведение.

---

## 7. Исходящие ссылки

Минимум ТЗ: на каждый профильный гайд две ссылки в разных разделах с разными анкорами. Лимит скилла: 4–8 ссылок на посты блога. Получается 8.

| Раздел | Абзац | Ссылка | Анкор |
|---|---|---|---|
| H2-1 / H3 Tabs | после примера с биллингом | `/blog/tabs-ui-design` | `tab anatomy and states` |
| H2-6 | абзац о прокручиваемых табах и URL | `/blog/tabs-ui-design` | `scrollable tabs that keep the selection visible` |
| H2-1 / H3 Chips | после примера с фильтрами | `/blog/chip-ui-design` | `chip anatomy and its five states` |
| H2-9 | абзац о названиях chip и pill | `/blog/chip-ui-design#chip-vs-tag-vs-badge-vs-pill` | `how a chip differs from a tag or a badge` |
| H2-1 / H3 Segmented | фраза о том, что segmented control собран из кнопок | `/blog/button-group-guide` | `button groups` |
| H2-5 / H3 Material 3 | фраза о connected button group | `/blog/button-group-guide` | `grouped buttons for actions rather than choices` |
| H2-3 / H3 Flight | последний абзац | `/blog/filter-ui-design` | `filter layouts for long option lists` |
| H2-7 / H3 Segmented | фраза про `radiogroup` | `/blog/radio-button-ui-design` | `radio group behavior` |

**Внешние (2):**
- H2-7 / H3 Tabs: WAI-ARIA APG, Tabs pattern, анкор `the WAI-ARIA tabs pattern`.
- H2-5 / H3 Apple: Apple HIG, Segmented controls, анкор `Apple's guidance on segmented controls`.
- Material 3 называю источником в тексте без ссылки, чтобы не выйти за 2 внешние. Если автор хочет третью, это `m3.material.io` (лимит скилла 3).

**Продуктовые упоминания (3):**
- H2-5: Material X (`/templates/material-x`), из опыта сборки компонентов tabs и chips в ките.
- H2-8: iOS UI kit (`/templates/ios-ui-kit`), segmented controls в нативном стиле.
- H2-11: AI-галерея `app.setproduct.com`, поиск свежих гибридов чипов и табов.
- segment-ui-kit **не ссылаю**. На превью `freebie-segment.webp` видны только Chips, Dropdowns и Text fields, segmented controls нет. Ссылка обещала бы то, чего в ките нет.

---

## 8. Входящие ссылки (не больше одной на пост)

| Пост | Строка | Правка |
|---|---|---|
| `tabs-ui-design.mdx` | 172, последний абзац раздела `Tabs vs dropdown vs accordion vs segmented control` (806 показов, 0 кликов) | В конец абзаца: `When the choice is between tabs, a segmented control and chips, the [three-way comparison](/blog/tabs-vs-segmented-control-vs-chips) walks through the rule.` |
| `chip-ui-design.mdx` | 86, абзац под таблицей `Chip vs tag vs badge vs pill` | В конец: `If the doubt is chips or tabs, read [when chips should replace tabs](/blog/tabs-vs-segmented-control-vs-chips).` |
| `button-group-guide.mdx` | 131, раздел `Display View` | В конец: `When the buttons switch views of the same data, you are building a segmented control, and [this comparison with tabs and chips](/blog/tabs-vs-segmented-control-vs-chips) shows where it stops.` |
| `radio-button-ui-design.mdx` | 197, пункт ❸ Segmented control | Перед ссылкой на HIG: `For the line between segments, tabs and chips, see [this side-by-side guide](/blog/tabs-vs-segmented-control-vs-chips).` |
| `toggle-switch-ui-design.mdx` | 154, «For multi-choice settings…» | Дописать: `For two to five short options, a [segmented control often beats a dropdown](/blog/tabs-vs-segmented-control-vs-chips).` |
| `filter-ui-design.mdx` | 238, итог раздела Chips | Только если автор согласен: `When one chip must stay selected, the row is really tabs, and [this guide](/blog/tabs-vs-segmented-control-vs-chips) explains the difference.` Текст там описывает чипы, без выбора между компонентами, поэтому это под вопросом |

Обязательные три (tabs, chip, button-group) плюс radio и toggle, где текст уже сравнивает компоненты. По filter решает автор. Каждая правка входящих ссылок в старых постах затрагивает только одну строку. Title Case в старых H2 рядом (например, `### Display View` в button-group-guide) по правилу AGENTS.md исправляю, только если строка попадает в зону правки, и сообщаю отдельно.

---

## 9. Хаб UI guides

Группа `comparisons` одной строкой **не добавляется**. В `data/ui-guides.ts` для неё нужно три правки:
1. добавить `"comparisons"` в тип `UiGuideGroupKey`;
2. добавить объект `{ key: "comparisons", title: "Comparisons" }` в `UI_GUIDE_GROUPS`;
3. добавить строку гайда.

Компоненты ключи групп не используют, `lib/ui-guides/load.ts` строит Map из массива, поэтому другие файлы не трогаем. По ТЗ при таком раскладе пост идёт в `navigation`. Предлагаю два пути:
- **Путь 1 (по ТЗ):** `navigation`, одна строка.
- **Путь 2:** `comparisons` с тремя правками в одном файле. Туда же можно позже перенести `liquid-glass-vs-glassmorphism` из `visual-styles`.

Комментарии «48 guides» в `lib/blog/schema.ts` и `lib/ui-guides/load.ts` обновить на фактическое число после добавления строки.

---

## 10. Порядок работы в Гейте 2

```mermaid
flowchart TD
    A[Автор подтверждает план] --> B[Часть 1 Frontmatter, первый экран, H2-1, H2-2]
    B --> C[Отчёт и промпты 0 to 4]
    C --> D[Часть 2 H2-3, H2-4, H2-5]
    D --> E[Отчёт и промпты 5 to 8]
    E --> F[Часть 3 H2-6, H2-7, H2-8]
    F --> G[Отчёт и промпты 9 to 11]
    G --> H[Часть 4 H2-9 to H2-13 и FAQ]
    H --> I[Self-check командой и npm run lint]
    I --> J[Входящие ссылки, ui-guides.ts, комментарии]
    J --> K[npm run dev и три коммита]
```

После каждой части: прогон self-check по файлу, фактические цифры (слова, em-dash, трихолоны, двоеточия), ожидание OK автора.

Коммиты:
1. `content: add tabs vs segmented control vs chips guide`
2. `feat: link the comparison from component guides`
3. `chore: add comparison to ui guides index`

Push только по команде автора.

---

## 11. Вопросы к автору

1. Каннибализация: вариант А (рекомендую), Б или В?
2. Description: D1 (рекомендую), D2 или D3?
3. Хаб: `navigation` одной строкой или группа `comparisons` тремя правками в `data/ui-guides.ts`?
4. Входящая ссылка из `filter-ui-design`: ставить или нет?
5. Продукты для H2-11: GitHub и YouTube подходят, или есть свои кандидаты для скриншотов?
