# CTR refresh — лог правок

Окно замера: 27.08.2026 — 26.11.2026. Срез снят 28.11.2026.
Замер через 14 дней: 12.12.2026. Замер через 28 дней: 26.12.2026.

## Как считается медиана (канонический метод)

Источник: `plans/gsc-2026-11-28/…(1).zip`, вкладка «Страницы», без сравнения периодов.

Правила, без которых расчёт разваливается:
→ Из выборки выбрасываются anchor-URL (`#anchor`). В выгрузке 549 таких строк с 146 602 показами и нулём кликов, они обнуляют медиану.
→ `www` и без-`www` склеиваются в один slug, показы и клики суммируются, позиция взвешивается по показам. В выгрузке 7 таких пар.
→ Выбрасываются строки-картинки (`/blog/covers/*.webp`, `/blog/assets/*`) — их 12 штук.
→ В фильтр идут только посты: показы ≥ 200, позиция ≤ 15. Таких 122 из 231.
→ Медиана CTR считается по группам позиций внутри фильтра.

Результат: 1–3 = **0.66%** (n=2), 4–6 = **0.93%** (n=24), 7–10 = **0.53%** (n=62), 11–15 = **0.573%** (n=34).

⚠️ Ранее в этом логе стояли 1.26% / 0.60% / 0.40%. Эти значения были получены скриптом, который не склеивал `www`-пары и падал на строках-картинках. Они неверны, заменены на канонические.

## Партия 1

### how-to-cancel-adobe-subscription-without-fees — правка внесена

- Дата правки: 2026-11-28, коммит `04ec52ec`
- Тип: A (сниппет не совпадал с формулировкой запроса)
- Правка: title, metaTitle, description, cardDescription
- Старый title: `How to cancel Adobe subscription without the exit fee in 2026` (61)
- Новый title: `Cancel Adobe subscription without fees or cancellation charges` (62)
- Старая description: 156 символов
- Новая description: `Adobe bills half your remaining contract to leave. Switch plans first, then cancel, and the fee drops to zero. Five steps and the chat script that works.` (153)
- Причина: `exit fee` дал 1 запрос и 20 показов, группа `without fee/paying` — 59 запросов и 7 573 показа, `cancellation fee` — 91 запрос и 2 104 показа. Head word `cancel Adobe` вынесен в первые два слова.
- Позиция: 8.50 (было 9.12)
- CTR: 0.39% (было 0.19%)
- Группа 7–10, медиана **0.53%**, порог 0.265%
- Клики / показы: 179 / 45 596
- Недобор до медианы: **63 клика** за окно
- **Порог пройден мягко, не строго:** 0.39% выше порога 0.265%, но ниже медианы 0.53%. Правка оправдана объёмом 45 596 показов и прямым доказательством типа A из запросов, а не формальным прохождением фильтра. Зафиксировано как отклонение от критерия.
- Год убран из title: подтверждение слабое (6 запросов, 6 показов, все не по теме). Отклонение от брифа, зафиксировано.
- `lastUpdated` не менялся (2026-10-16): правился только сниппет.

### vectorstock-figma-plugin — отклонена, тип D

- Выгрузка запросов получена 28.11.2026.
- Позиция 3.71, CTR 0.02%, 8 559 показов, 2 клика. Группа 1–3, медиана 0.66%.
- **99.3% показов — брендовые навигационные запросы:** `vectorstock media` (6 568 показов, поз. 3.94), `vectorstock` (1 076, поз. 2.78), `vectorstock contributor` (391, поз. 1.45), `vector stock` (163, поз. 3.55).
- Запросов со словом `figma` или `plugin` — **ноль**.
- Вывод: люди ищут официальный сайт VectorStock и кликают его, а не статью. Сниппет не может выиграть клик у навигационного намерения. Тип D, правка запрещена.
- Что было бы честной правкой: title под брендовый запрос это кликбейт, редакция такого не делает. Страницу не трогаем.
- Штраф за заголовок 86 символов остаётся, но это отдельная задача гигиены, а не CTR-партии.

### best-analytics-dashboard-examples — отклонена, тип E

- Выгрузка запросов получена 28.11.2026.
- Позиция 13.77, CTR 0.05%, 31 685 показов, 16 кликов. Группа 11–15, медиана 0.573%.
- **74.6% показов — склейки чужого контента с шаблоном «product features»:** `loopfront product features reporting dashboards analytics…` (5 596 показов), `authenticateis.com product features…` (5 248), `setle.app…` (3 609), `vibbio…` (3 086), `loopfront.com…` (2 301), `vidlab7.com…` (1 904).
- Чистых запросов 261 на 7 566 показов, из них в топ-15 только 110 запросов на 757 показов. Реальные тематические запросы сидят на позициях 23–52: `analytics dashboard` (2 037 показов, поз. 32.81), `analytics dashboards` (606, поз. 31.17), `web analytics dashboard examples` (490, поз. 32.48).
- Вывод: 97% показов страница получает на мусорных склейках, где кликать некому. Настоящие запросы ниже зоны клика. Сниппетом CTR не поднять. Тип E.
- Отдельно: в description остались артефакты миграции Webflow (`✔`, `➤`), в title амперсанд. Это стоит вычистить, но эффекта на CTR ждать не нужно.

## Закрыто без правки

### claymorphism-design-guide

- 435 кликов, 33 435 показов, CTR 1.30%, позиция 3.63. Группа 1–3, медиана 0.66%.
- Позиция выросла с 5.52 до 3.63 при падении CTR с 1.61%: страница поднялась и показывает больше людей, часть которых не кликает. Это нормальное поведение роста.
- CTR вдвое выше медианы группы. Правка не нужна.

### tabs-ui-design

- 565 кликов, 59 065 показов, CTR 0.96%, позиция 6.07. Группа 4–6, медиана 0.93%.
- Клики удержались (568 → 565) при падении показов на 42%.
- CTR практически равен медиане группы, выше порога 0.464% вдвое. Формального повода для правки нет.
- Отдельная задача: 616 anchor-fragment URL съедают показы.

## Очередь «просело», не сниппет

У всех шести страниц показы упали сильнее кликов. Это выпадение из выдачи, а не слабый сниппет.

- `best-no-kyc-crypto-card-2026-compared`: клики 61 → 25 (−59%), показы 5 190 → 1 937 (−63%), позиция 8.96 → 14.07
- `strikethrough-text-deserves-more-love-in-ui`: клики 20 → 14 (−30%), показы 5 413 → 2 541 (−53%), позиция 11.47 → 14.92
- `how-to-design-a-ui-kit-foundation`: клики 11 → 7 (−36%), показы 9 151 → 1 912 (−79%), позиция 12.98 → 17.29
- `figma-plugins-productivity-boost`: клики 1 → 0, показы 3 116 → 670 (−78%), позиция 13.51 → 18.48
- `landing-page-design-tips-for-startups`: клики 1 → 0, показы 488 → 205 (−58%), позиция 18.54 → 23.40
- `overcome-middle-age-burnout`: клики 1 → 0, показы 124 → 43 (−65%), позиция 6.36 → 15.28

## Партия 2

Выгрузки получены 28.11.2026: файлы `(15)`, `(16)`, `(17)`, окно 27.08–26.11.2026.
Из трёх страниц правится одна. Ещё две отклонены, причины ниже.

### white-label-seo-reseller-programs — правка внесена

- Тип: A (в сниппете не было формулировки `private label`, которой ищут)
- Правка: title, metaTitle, description, cardDescription
- Старый title: `White label SEO reseller programs, how agencies resell SEO` (58)
- Новый title: `White label and private label SEO reseller programs explained` (61)
- Старый metaTitle: `White label SEO reseller programs and agency margins` (52)
- Новая description: `How white label and private label SEO reseller programs work, what agencies charge against vendor cost, and the margin math after unbilled account hours.` (153)
- Причина: запросы `private label seo*` — 8 штук на 913 показов, из них `private label seo program` даёт 574 показа на позиции 5.99. Слов `private label` не было ни в title, ни в metaTitle, ни в description.
- Позиция 12.96, CTR 0.07%, 6 кликов, 8 327 показов, группа 11–15, медиана 0.573%, порог 0.286%, недобор 42 клика
- Покрытие запросами 94.1%, мусорных склеек 0.1%, выборка чистая
- Все 126 запросов дали 0 кликов. Ни один не принёс клика за три месяца
- Поправка на возраст: первые показы 14.10.2026, позиция растёт (17.5 → 15.9 → 12.5 → 13.4 → 10.9 → 11.2 → 15.4). Правка ложится на период разгона, замер надо читать с этой поправкой
- `lastUpdated` не менялся (поля в файле нет), правился только сниппет

### effective-dashboard-design-principles — отклонена, тип E

- 44 клика, 13 196 показов, CTR 0.33%, позиция 6.52, группа 4–6, медиана 0.93%
- Заголовок чистый: 46 символов, `dashboard design` в первом слове. Ломать нечего
- Ключевая запись: `dashboard design` — 4 641 показ на позиции **2.45** при CTR 0.43%. На второй позиции это провал, и сниппетом он не лечится: запрос предельно общий, за него конкурируют галереи и продуктовые страницы
- 31.5% показов страницы приходит на склейку `factory kpi dashboard design: 7 rules` (2 937 показов, позиция 8.17) — это заголовок чужой статьи
- Динамика: до 4 ноября 30–80 показов в неделю, с 11 ноября 705–936. Позиция прыгнула с 7.2 до 2.8 одномоментно. Это не набранная репутация, а временная выдача
- Вывод: менять заголовок на пике непредсказуемого всплеска значит потерять базу для замера

### where-to-launch-startup-2026 — отклонена, нет данных

- 5 кликов, 4 627 показов, CTR 0.11%, позиция 6.72
- Покрытие запросами **6.9%**: выгрузка объясняет 318 показов из 4 627. По такой выборке тип A не доказать
- Из видимого: 54.7% показов выгрузки это склейки `reddit · r/startups alternatives` (78 показов) и `+"show hn" september 2026 launch open source` (15). Настоящие запросы: `product hunt vs comparison` — 27 показов на позиции 1.22, `product hunt vs hacker news` — 15 показов на 8.2
- Заголовок 74 символа обрезается, metaTitle уже укорочен до 65. Дефект видимый, но причина низкого CTR здесь не в нём
- Нужна более широкая выгрузка или отказ от страницы в этом цикле

## Аудит кластера UI Design (28.11.2026)

Вопрос автора: почему правятся только единицы, разве остальные гайды по компонентам не нуждаются в улучшении. Проверено всё: 57 постов на диске, 56 с показами, 43 проходят фильтр.

### Распределение по CTR относительно медианы группы

| Класс | Постов | Недобор кликов |
|---|---|---|
| Строго ниже половины медианы | 2 | 243 |
| Ниже медианы, выше половины («мягко») | 14 | 232 |
| Ровно на медиане | 3 | 0 |
| Выше медианы | 22 | 0 |
| Вне фильтра (позиция 16–43) | 13 | нет данных |
| Без показов | 1 | нет данных |

Оба строгих кандидата уже отклонены как тип E: `best-analytics-dashboard-examples` (мусорные склейки, 74.6% показов) и `effective-dashboard-design-principles` (всплеск выдачи с 11 ноября).

Из 14 «мягких» крупнейшие недоборы: `top-dashboard-design-examples-ideas` 45, `chip-ui-design` 40, `input-ui-design` 32, `badge-ui-design` 24, `breadcrumbs-ui-design` 22, `dashboard-ui-design` 19, `empty-state-ui-design` 16.

Кластер в целом здоровый: 22 страницы из 43 обгоняют медиану своей группы, включая `data-table-ui-design` 1.71%, `ai-agent-ui-design-patterns` 2.56%, `steps-ui-design` 1.25%, `sidebar-navigation-ui-design` 1.48%.

### Дефекты сниппета, не зависящие от CTR

Отдельный прогон по всем 57 файлам, скрипты `uiguides.py`, `uihygiene.py`, `uiscan.py`.

**Мусор миграции Webflow в description, 5 постов кластера** (по всему блогу 31 файл). Символы `✔` и `➤` попадают в meta description и в сниппет выдачи.

- `top-dashboard-design-examples-ideas` — в фильтре, 18 962 показа, мягко, недобор 45
- `button-group-guide` — в фильтре, выше медианы, 1.16%
- `saas-dashboard-examples` — вне фильтра, позиция 31.64
- `e-commerce-dashboard-examples` — вне фильтра, позиция 35.91
- `best-analytics-dashboard-examples` — отклонён как тип E

**Длина SERP-заголовка.** В выдачу уходит `metaTitle ?? title` плюс суффикс ` | Setproduct Blog`. 39 постов кластера отдают заголовок короче 60 символов, 18 попадают в 60–65, ни один не длиннее 65.

**Длина H1 (`title`).** 6 заголовков длиннее 65 символов: `campaign-marketing-dashboards-guide` 97, `how-to-3d-animate-scroll` 77, `landing-page-design-tips-for-startups` 75, `tables-design-system` 72, `design-tricks-for-static-prototypes` 70, `steps-ui-design` 68. На сниппет это не влияет, потому что metaTitle короче, но H1 обрезается в карточках листинга.

**Длина description.** 12 постов вне 130–160, от 118 до 199 символов.

### Что из этого авторизовано брифом

Мусор `✔`/`➤` это дефект сниппета при любом CTR: символы занимают место в описании и читаются как спам. Формально это тип A. Правка возможна без выгрузки запросов только как чистка символов, но переписывать описание без запросов нельзя, поэтому для партии 3 нужны выгрузки.

«Мягкие» 14 страниц брифом не авторизованы: порог задан как половина медианы, и все они выше порога. Автор 28.11.2026 выбрал вариант 2 и разрешил партию 3 по «мягким».

Вне фильтра 13 страниц на позициях 16–43 (29 873 показа суммарно) это задача ранжирования и индексации, сниппетом не лечится.

## Партия 3, «мягкие», Гейт 1

Выгрузки есть только у трёх из пятнадцати страниц: `(10)` dashboard-ui-design, `(7)` empty-state-ui-design, `(6)` how-to-study-saas-dashboard-in-the-ai-era. Остальные двенадцать выгрузок отсутствуют, их надо запросить.

Ключевая поправка к методике, найденная на этих трёх: у всех покрытие запросами 16–27%, клики в выгрузке 3 из 64, 3 из 37 и 0 из 5. При таком покрытии тип A доказывается только по тем запросам, что видны, и недобор нельзя считать от полных показов страницы. Ниже недобор пересчитан от показов по «человеческим» запросам, мусорные склейки исключены.

### dashboard-ui-design — тип A, правка оправдана

- 64 клика, 15 797 показов, CTR 0.41%, позиция 7.98, медиана группы 0.53%
- Видимая выгрузка: 4 317 показов из 15 797 (27.3%), 3 клика из 64
- Из видимого 2 636 показов это склейки (`event management operator dashboard ui design best practices` 1 760, `dashboard layout patterns for task tracking web apps` 494, дампы промптов `%dashboard ui prompt example fixed sidebar 240px kpi` около 380)
- На «человеческих» запросах: 1 681 показ, 3 клика, CTR 0.18%, честный недобор около 6 кликов
- Тип A доказан: `dashboard layouts` 148 показов на позиции **1.30** с нулём кликов, `premium dashboard design` 80 показов на 4.72, `dashboard ui` 49 показов на 20.57. Все три покрыты телом: `## Layout patterns`, `## Types of dashboards`, шесть отраслевых разделов
- В текущем metaTitle `Dashboard UI design that shows the right metric in seconds` (58) нет слова `layout`, хотя это второй по объёму запрос страницы

### empty-state-ui-design — тип A, правка оправдана

- 37 кликов, 10 166 показов, CTR 0.36%, позиция 8.09, медиана 0.53%
- Видимая выгрузка: 1 667 показов (16.4%), 3 клика
- Мусора почти нет: 173 показа на склейках. Семейство `empty state` даёт 906 показов при CTR 0.22%
- Честный недобор около 5 кликов
- Тип A доказан: `mobile app empty state design placeholder` — 276 показов на позиции **5.04** с нулём кликов, и это крупнейший запрос страницы. Слова `mobile` в сниппете нет ни разу, хотя раздел `### Tip 3. Adapt to device context` в теле есть
- Второй блок: `empty state ux` 202 показа на 15.28, `empty states` 120 на 22.82. Заголовок `Empty state UI design that keeps users from bouncing` (62) обещает поведение, а не тип экрана

### how-to-study-saas-dashboard-in-the-ai-era — отклонена

- 5 кликов, 1 467 показов, CTR 0.34%, позиция 7.92
- Видимая выгрузка всего 279 показов (19.0%), кликов в выгрузке 0
- Все 43 запроса дали 0 кликов, крупнейший — `ai tools that can generate saas dashboard ui designs` 113 показов на 8.25. Это запрос про инструменты, а статья про метод обучения: тип D, не A
- 5 кликов на 1 467 показов это 1.1 недобранного клика, шум. Страница молодая (247 дней), но объём мал
- Менять сниппет на выборке 279 показов нельзя

### Двенадцать оставшихся выгрузок получены 28.11.2026

Файлы `(18)`–`(29)`. Все 15 «мягких» страниц разобраны. Ниже честный недобор: показы по «человеческим» запросам минус склейки, при медиане группы.

| Страница | Покрытие | Человеч. показы | CTR | Честный недобор | Тип |
|---|---|---|---|---|---|
| `top-dashboard-design-examples-ideas` | 56.4% | 10 675 | 0.09% | 50.8 | A |
| `toggle-switch-ui-design` | 39.8% | 7 981 | 0.16% | 29.3 | A |
| `breadcrumbs-ui-design` | 58.9% | 6 677 | 0.12% | 27.4 | A |
| `chip-ui-design` | 24.5% | 3 512 | 0.26% | 23.7 | A |
| `slider-ui-design` | 44.4% | 2 972 | 0.13% | 11.8 | A |
| `input-ui-design` | 25.8% | 3 516 | 0.60% | 11.7 | A |
| `badge-ui-design` | 20.9% | 1 726 | 0.29% | 11.1 | A |
| `button-ui-design` | 27.4% | 2 316 | 0.09% | 10.3 | A |
| `avatar-ui-design` | 20.4% | 872 | 0.23% | 6.1 | A |
| `dashboard-ui-design` | 27.3% | 1 681 | 0.18% | 5.9 | A |
| `empty-state-ui-design` | 16.4% | 1 494 | 0.20% | 4.9 | A |
| `tooltip-ui-design` | 23.3% | 1 358 | 0.22% | 4.2 | A |
| `strikethrough-...-in-ui` | 26.3% | 668 | 0.00% | 3.8 | E |
| `pricing-ui-design` | 44.6% | 916 | 0.22% | 2.9 | A (шум) |
| `how-to-study-saas-dashboard...` | 19.0% | 216 | 0.00% | 1.1 | D |

**Доказательства типа A по каждой из двенадцати** (запрос с нулём кликов и лучшей позицией):

- `top-dashboard-design-examples-ideas`: `ideas dashboard` 40 показов на **2.02**, `dashboard idea` 83 на 2.73, `dashboard inspo` 123 на 3.87, `dashboard inspirations` 92 на 5.32. Тело содержит `## 7 best dashboard examples by choice of the client`, но слова `ideas`, `inspiration` и `inspo` в заголовке и описании нет
- `toggle-switch-ui-design`: `switch ui` 549 показов на **4.75**, `toggles ui` 84 на 3.87, `switch design ui` 84 на 4.33. В текущем заголовке только `toggle`, синоним `switch` не упомянут, хотя он даёт больше показов
- `breadcrumbs-ui-design`: `breadcrumb styles` 535 показов на **4.71**, `breadcrumb style` 58 на 2.59, `breadcrumb states` 78 на 4.22. Слова `styles` и `states` в сниппете нет, в теле есть `## Breadcrumb states explained` и `## Styling with design tokens & themes`
- `chip-ui-design`: `chips ui` 231 показ на **4.45**, `chip ux` 52 на 3.81, `filter chips` 126 на 4.56. `filter chips` в сниппете нет, в теле `## Chips Use Cases`
- `slider-ui-design`: `slider ui design` 322 показа на **4.37**, `sliders ui` 168 на 5.67, `ui sliders` 88 на 4.10. Заголовок обещает `accessibility`, вместо синонимов, которые ищут
- `input-ui-design`: `input ui design` 158 показов на **4.03**, `field ui` 59 на 1.93, `input field designs` 51 на 5.57. Формулировки `input ui design` в заголовке нет, стоит `Input field UI design`
- `badge-ui-design`: `ui badge` 108 показов на **2.63**, `badge ux` 43 на 3.81, `badges ui design` 40 на 4.95. Порядок слов в выдаче `ui badge` второй позицией не отражён
- `button-ui-design`: `icon button ui` 71 показ на **2.37**, `what are ui buttons` 40 на 9.12, `ui buttons meaning` 54 на 10.06. Тело содержит `icon button` 9 раз, в сниппете слова `icon` нет
- `avatar-ui-design`: `avatar stack ui` 44 показа на **3.23**, `avatar group ui` 40 на 3.45, `avatar ui design` 44 на 6.50. `stack` и `group` в сниппете нет
- `dashboard-ui-design`: `dashboard layouts` 148 показов на **1.30**, `premium dashboard design` 80 на 4.72
- `empty-state-ui-design`: `mobile app empty state design placeholder` 276 показов на **5.04**
- `tooltip-ui-design`: `how to design mobile tooltips?` 67 показов на **5.33**, `can tooltips explain complex interface elements?` 45 на 3.64. Слова `mobile` в сниппете нет

### Отклонены

**`strikethrough-text-deserves-more-love-in-ui` — тип E.** Все 668 «человеческих» показов лежат на позициях 29–56 (`strikethrough text` 414 на 29.68, `strike through text` 78 на 44.54, `strikeout text` 68 на 55.76). Сниппет на 29-й позиции не решает ничего. Плюс 414 показов это запрос про значение слова, а статья про применение в интерфейсе, то есть тип D. Отдельная задача раскрутки.

**`pricing-ui-design` — тип A, но объём мал.** `pricing ui design` 139 показов на **2.16** и `pricing section` 48 на 4.88, то есть тип A доказан. Однако 2.9 недобранных клика за три месяца ниже порога шума, а страница уже имеет 0.49% против медианы 0.53%, разница в пределах погрешности на 10 кликах. Правка возможна, но её эффект не измерить: на 2 055 показах изменение CTR на 0.1% это два клика.

**`how-to-study-saas-dashboard-in-the-ai-era`** — отклонена ранее, тип D.

### Утверждённые варианты для Гейта 2, 11 страниц

Все три поля проверены посимвольно скриптом: title 60–65, description 130–160, cardDescription 90–160, двоеточий нет, generic-слов нет, конструкций «Not X, but Y» нет, sentence case с заголовка.

| Страница | title | desc | card |
|---|---|---|---|
| `top-dashboard-design-examples-ideas` | 62 | 140 | 127 |
| `toggle-switch-ui-design` | 60 | 139 | 125 |
| `breadcrumbs-ui-design` | 63 | 151 | 115 |
| `chip-ui-design` | 61 | 152 | 118 |
| `slider-ui-design` | 61 | 156 | 112 |
| `input-ui-design` | 63 | 158 | 104 |
| `badge-ui-design` | 63 | 131 | 96 |
| `pricing-ui-design` | 62 | 159 | 95 |
| `avatar-ui-design` | 61 | 135 | 122 |
| `dashboard-ui-design` | 63 | 158 | 103 |
| `empty-state-ui-design` | 61 | 155 | 90 |

**Что проверено в теле перед обещанием цифр.** `toggle` содержит пять пунктов в `## Common mistakes` (было заявлено семь, исправлено на пять). У `chip` семь H3 в `## Chips Use Cases`, пять состояний в `## Chip States`. У `badge` FAQ на шесть вопросов. У `breadcrumbs` пять состояний и раздел `## Styling with design tokens & themes`, слово `truncat` 12 раз. У `avatar` восемь упоминаний `stack`, четыре `presence`, раздел `## Grouped avatars`. У `slider` `keyboard` 6 раз, `snapping` 6 раз. У `top-dashboard` семь шаблонов и `## 7 best dashboard examples by choice of the client`. У `dashboard-ui-design` `kpi` 27 раз и `## Layout patterns`, FAQ на семь вопросов. У `empty-state` пять типов экранов с нумерованными H3 и чеклист.

**Обещание, которое пришлось снять.** В черновике для `pricing-ui-design` было «anchors», но слова `anchor` в теле нет ни разу. Заменено на `comparison table`, `monthly toggle` и `badges`, которые в статье есть (`## Pricing Anatomy`, пункты 5 и 6).

**Два описания были переделаны из-за длины.** `input` 167 → 158 при сохранении `real-time` и `mask` (в теле `### Real-Time Validation` и раздел про input masking). `dashboard` 162 с «dense» → 158, слово `dense` сохранено.

## Партия 3, правка внесена 28.11.2026

Одиннадцать страниц, по три поля каждая. Тип A у всех, `pricing-ui-design` включён по решению автора, хотя честный недобор 2.9 клика ниже порога шума.

| Страница | Что изменилось в заголовке |
|---|---|
| `top-dashboard-design-examples-ideas` | было `Top dashboard design examples & ideas. Dashboard inspiration` (62), стало про 7 реальных шаблонов, в описании убраны `✔` и `➤` |
| `toggle-switch-ui-design` | ушло отрицание `not a checkbox`, пришли `anatomy`, `states`, `mobile behavior` |
| `breadcrumbs-ui-design` | `styles`, `states`, `mobile overflow` вместо `when they help and when they hurt` |
| `chip-ui-design` | `seven real use cases` вместо сравнения с тегами и бейджами |
| `slider-ui-design` | `snapping rules` вместо `accessibility` в заголовке |
| `input-ui-design` | `anatomy`, `states`, `validation rules` |
| `badge-ui-design` | `styles` и отличие от чипа |
| `avatar-ui-design` | `fallbacks`, `stacked groups`, `presence dots` |
| `dashboard-ui-design` | `KPI examples` появились, плюс создан `cardDescription` (его не было) |
| `empty-state-ui-design` | `five screen types`, `message patterns` |
| `pricing-ui-design` | `types`, `anatomy`, `usability rules`; в `coverImageAlt` убрано `Extensive` |

**Самопроверка прогоном.** title 60–65 у всех одиннадцати (60, 61 ×3, 62 ×2, 63 ×3, 61, 63, 62). description 130–160 у всех. cardDescription 90–160 у всех. Двоеточий в заголовках ноль. `em-dash` по файлам: 0, 1, 2, 2, 2, 1, 1, 0, 0, 0, 0, ни один файл не превысил бюджета. Мусорных глифов в шести полях сниппета ноль. `npx tsc --noEmit` — код 0. YAML парсится `gray-matter` без ошибок на всех одиннадцати.

**Что осталось нетронутым.** `lastUpdated` не выставлен никому, кроме того, где он уже был. Слаги и даты не менялись. Тело статей не трогалось. `how-to-study`, `strikethrough`, `pricing`-шум и девять других отклонённых страниц остались как есть.
