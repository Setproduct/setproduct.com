# toast-ui-design: план статьи (Гейт 1, на подтверждение)

Дата: 2026-12-06. Рабочий документ. Текст не начат. Версия вторая: пересчитана на выгрузке `plans/gsc-for-toasts/`.

## 0. Лимиты (AGENTS.md и три скилла, пять строк)

1. Em-dash на весь файл, включая frontmatter, alt и FAQ: не больше 2.
2. Двоеточий в title, metaTitle, H2 и H3 нет. Description 130–160 знаков. Sentence case везде, кроме аббревиатур и брендов.
3. Риторических трихолонов не больше 2; уместные перечисления реальных объектов считаются отдельно и лимит не расходуют.
4. Запрещены «Not X, but Y», «It's not just X, it's Y», «Whether you're X or Y», «From X to Y» как шаблон, предложения и фрагменты с «Not» в начале, банклише, blockquote, сырой JSON-LD.
5. Стрелочные списки разделяются пустой строкой, узкие таблицы в `blog-fit-table`, FAQ только в поле `faq`, картинки только с новыми именами.

---

## 1. Недостающее и невыполнимое

| # | Чего нет | Что это ломает | Чем закрыто |
|---|---|---|---|
| 1 | Страниц блога в выгрузке toast вообще нет: все 37 строк `Страницы.csv` это `app.setproduct.com/components/toast/...` и `tag/...` | Каннибализацию измерить нечем | Проверено по выгрузке страницы соседа: там toast-строк нет |
| 2 | Запросов с `snackbar` почти нет: 1 показ за 3 месяца | Интент `snackbar` не измерить | Заявлен как терминологический дубль, отдельного объёма не получает |
| 3 | Выгрузки по `how-to-design-dialogs` нет | Границу с диалогом не измерить | Статус «нет данных», граница описана правилом |
| 4 | Позиций 8–20 с показами от 200 по toast-запросам нет | Недоиспользованных мест нет | Максимум 8 показов, остальное ниже порога |
| 5 | Длинных запросов с `toast\|snackbar` (7+ слов) нет | FAQ не собрать прямыми вопросами | Взяты 7 длинных запросов кластера notifications, только 2 по теме |
| 6 | Внешнего объёма (Ahrefs, Semrush) нет | Точку в диапазоне нельзя защитить цифрой | Точка = рекомендация, обоснована структурой |
| 7 | «Вид в поиске» по toast пустой | Сниппет-нишу не определить | Взято по сайту: «Переведенные результаты» 14 202 показа, 1.04% |

Главный вывод из выгрузки, который меняет постановку задачи: **спрос есть, но он уже приземляется не туда**. 37 страниц получили 280 показов и 1 клик. Всё это продуктовые страницы `app.setproduct.com/components/toast` и `react.setproduct.com/components/toast` с позиций 20.55 и 20.89. Блога в выдаче по этим запросам нет ни строкой.

---

## 2. Все пять выгрузок, разобранные скриптом

Период везде 4.09.2026–4.12.2026 (в архиве `(2)` подписано «последние 3 месяца», те же 3 месяца).

| Архив | Фильтр | Строк | Показы | Клики | Что даёт |
|---|---|---|---|---|---|
| `...(1).zip` | `toast\|snackbar`, без сравнения | 22 | 61 | 0 | главная выгрузка по теме |
| `...(2).zip` | `toast\|snackbar`, со сравнением периодов | 31 / 22 с показами | 59 | 0 | динамика, 46 показов было |
| `...(3).zip` | `notification\|alert\|banner\|undo\|auto.?dismiss` | 180 | 3 508 | 9 | границы с соседями |
| `...(4).zip` | без фильтра, весь сайт | 1 000 | 435 233 | 5 790 | точка отсчёта и позиции 8–20 |
| `...zip` | страница `notifications-ui-design` | 177 | 3 497 | 9 | что держит сосед |

### 2.1. Все toast-запросы за 3 месяца

| Запрос | Клики | Показы | Было показов | Позиция | Было |
|---|---|---|---|---|---|
| `toast ui` | 0 | 8 | 0 | 43.75 | — |
| `success toast` | 0 | 6 | 2 | 10.33 | 11.5 |
| `toaster component` | 0 | 5 | 0 | 49.4 | — |
| `toast ui/ux` | 0 | 2 | 0 | 6 | — |
| `success toast ui` | 0 | 2 | 8 | 9 | 11.62 |
| `react toaster` | 0 | 2 | 0 | 9.5 | — |
| `success toast message` | 0 | 2 | 6 | 16.5 | 28.33 |
| `toast component` | 0 | 2 | 0 | 21.5 | — |
| `toastid` | 0 | 2 | 0 | 40.5 | — |
| `toasts ui` | 0 | 2 | 0 | 45 | — |
| `ui toast` | 0 | 2 | 0 | 47.5 | — |
| `success toast message ui` | 0 | 1 | 1 | 9 | 13 |
| `toast.success` | 0 | 1 | 0 | 9 | — |
| `component toast` | 0 | 1 | 0 | 10 | — |
| `toast ui design` | 0 | 1 | 0 | 17 | — |
| `toast notification ui` | 0 | 1 | 0 | 36 | — |
| `material design toast` | 0 | 1 | 0 | 39 | — |
| `toaster ui` | 0 | 1 | 0 | 72 | — |
| `ios toast` | 0 | 1 | 0 | 100 | — |
| `snackbar notification ui` | 0 | 0 | 1 | — | 17 |
| `toast figma`, `figma toast`, `toast success`, `toast success message`, `toast notification figma`, `success notification ui` | 0 | 0 | 1–3 | 48–59 | 14.67 |

Итого по теме без брендовых запросов: **19 строк, 43 показа, 0 кликов**. Ещё 4 показа и 10 показов — это `site:` операторы, в расчёт интентов не беру.

### 2.2. Группировка по интентам

| Группа | Строк | Показы | Лучшая позиция | Что говорит |
|---|---|---|---|---|
| головной `toast ui` | 8 | 19 | 6.0 | спрашивают определение и дизайн, самый широкий интент |
| `success toast` | 5 | 12 | 9.0 | второй по силе интент, его в плане первого черновика не было |
| фреймворк (`toaster component`, `react toaster`, `toastid`, `toaster ui`) | 4 | 10 | 9.5 | приходят разработчики, а не дизайнеры |
| платформа (`material design toast`, `ios toast`) | 2 | 2 | 39 | Material и iOS как ориентир |
| `snackbar` | 1 | 0 | — | терминологический дубль, объёма нет |

Открытие по сравнению с первым черновиком плана: **`success toast` это 28% показов темы**. Ему нужен отдельный раздел, а не строчка в анатомии. Заголовок при этом не меняется.

Ещё одно: `toaster component`, `react toaster`, `toastid` это поисковый спрос разработчиков. Их лучшая позиция 9.5 при 0 кликов значит, что продуктовая страница ранжируется, но не отвечает. Блог под эти запросы не пишется (это не дизайн), но один абзац про имена в коде и один код-блок на странице закроют часть.

### 2.3. Динамика

| Метрика | 4.09–4.12.2026 | Предыдущие 3 мес |
|---|---|---|
| Показы по теме (без брендовых) | 43 | 29 |
| Строк с показами | 19 | 15 |
| Клики | 0 | 0 |

Рост показов в 1.5 раза при нуле кликов. Позиции у `success toast` и `success toast ui` подтянулись (11.5 → 10.33, 11.62 → 9). Это страницы компонентов подтягиваются, потому что на них есть слова «success» и «toast». Блог с отдельным разбором заберёт эти запросы на нормальной позиции.

### 2.4. Смежные запросы (архив 3)

180 строк, 3 508 показов, 9 кликов. Топ:

| Запрос | Клики | Показы | Позиция |
|---|---|---|---|
| notification ui | 0 | 540 | 3.68 |
| notification ui design | 0 | 257 | 3.04 |
| notification design | 0 | 166 | 3.14 |
| notification design ui | 0 | 152 | 3.35 |
| notifications ui design | 0 | 152 | 3.38 |
| notification ux | 0 | 147 | 18.41 |
| notifications ui | 0 | 136 | 7.32 |
| notification ui for web | 1 | 159 | 8.45 |
| alert notification ui design | 1 | 7 | 3.29 |
| banner ui | 0 | 2 | 4.5 |
| undo design | 0 | 1 | 12 |

Ни одного toast-запроса в этой выгрузке нет. Зато видно, что сосед сидит на позициях 3–3.4 по головным `notification ui` и имеет 0% CTR. Это его проблема и его работа, к этому посту отношения не имеет, но в перелинковке надо не повторять его формулировки.

`banner ui` (2 показа) и `undo design` (1 показ) — это граница, а не объём. Сравнение с баннером и правилом undo идут в этом посте, отдельного объёма не получают.

### 2.5. Позиции 8–20 с показами от 200

| Срез | Совпадений |
|---|---|
| toast-выгрузка | 0 (максимум 8 показов) |
| смежная выгрузка | 0 |
| весь сайт | 57, ни одного про toast или feedback |

Недоиспользованных мест, которые забирает этот пост, нет. Честно пишу это в отчёте.

### 2.6. Длинные запросы

В смежной выгрузке 7 строк с 7+ словами и ненулевыми показами. Из них по теме тостов ровно две:

- `how can i create a persistent message that stays on screen until dismissed by the user?` — 1 показ, позиция 3.0. Это вопрос про баннер, но ответ про то, что тост не должен так себя вести, тоже уместен.
- `common mistakes in notification design and how to avoid them` — из прошлой выгрузки, 19 показов, позиция 9.0.

Остальные пять — про центр уведомлений, фиды и policy changes. Они уходят соседу, не сюда.

### 2.7. Устройства, страны, вид в поиске

| Срез | Данные |
|---|---|
| Toast-выгрузка, устройства | ПК 54 показа / 0 кликов / поз. 42.65; мобильный 5 показов / 0 / поз. 10.2 |
| Toast-выгрузка, страны | США 22 показа, Индия 7, Сингапур 6, Бразилия 4, Индонезия 3, Испания 3. Все позиции 40–66, кроме Индонезии (11.67) и Нидерландов (2) |
| Toast-выгрузка, вид в поиске | пусто |
| Весь сайт, устройства | ПК 1 202 733 показа / 11 769 / 0.98%; мобильный 414 443 / 3 814 / 0.92%; планшет 13 342 / 105 / 0.79% |
| Весь сайт, вид в поиске | «Переведенные результаты» 14 202 / 147 / 1.04%; «Описания товара» 7 279 / 29 / 0.4% / поз. 23.78 |
| Весь сайт, страны | Индия 247 292 / 1.53%; США 571 594 / 0.45%; Пакистан 24 345 / 4.14% |

Мобильный раздел пишется не по данным (5 показов ничего не доказывают), а потому что на телефоне тост конфликтует с нижней навигацией и клавиатурой. Помечу это в тексте как дизайнерский аргумент, а не как вывод из трафика.

---

## 3. Каннибализация

### 3.1. Проверка

В toast-выгрузке 37 страниц, все продуктовые:

| Страница | Показы | Позиция |
|---|---|---|
| `react.setproduct.com/components/toast` | 88 | 20.55 (было 28.89) |
| `app.setproduct.com/components/toast` | 63 | 20.89 (было 18.71) |
| `app.setproduct.com/components/toast/cc0daa9a...` | 35 | 24.91 (было 89 показов) |
| `app.setproduct.com/components/toast/50c75b5d...` | 10 | 8.4 |
| прочие 33 | 84 | 1–48.8 |
| `app.setproduct.com/tag/snackbar` | 2 | 37 (было 21 показ) |
| `app.setproduct.com/tag/toast` | 0 | — (было 53 показа) |

Страниц блога — ноль.

Сосед `notifications-ui-design` за тот же период: 10 750 показов, 53 клика, 0.49%, позиция 9.96. В его строках запросов нет ни одного toast или snackbar. То есть сосед **не держит** тему, он её просто упоминает.

### 3.2. Кому что отходит

| Запрос | Сейчас | Позиция | После публикации | Правка в соседе |
|---|---|---|---|---|
| `toast ui` (8) | продуктовая страница | 43.75 | `toast-ui-design` | нет |
| `success toast` (6) | продуктовая страница | 10.33 | `toast-ui-design` | нет |
| `toast ui/ux` (2) | продуктовая страница | 6.0 | `toast-ui-design` | нет |
| `toast component`, `toaster component` (7) | продуктовая страница | 21.5 / 49.4 | остаётся продукту, блог добавит абзац с кодом | нет |
| `notification ui` (540) | `notifications-ui-design` | 3.68 | остаётся соседу | нет |
| `banner ui` (2) | `notifications-ui-design` | 4.5 | остаётся соседу | нет |
| `undo design` (1) | — | 12 | раздел undo в этом посте | нет |

**Пост не отменяется. Каннибализации нет ни по одной строке.** Пересечения с соседом три (H3 `Toast and snackbar` строка 113, строка таблицы 181, FAQ 549), и ни одно не ранжируется по toast-запросам.

### 3.3. Правки в соседе (отдельный коммит перелинковки)

1. H3 `Toast and snackbar` сократить до двух предложений, ссылку на новый гайд поставить как «полный разбор». Сейчас там определение и совет про undo, которые новый гайд раскрывает на 560 слов.
2. FAQ `Toast vs banner vs dialog` оставить: он про уведомления, а не про тост. Добавить одну ссылку.
3. Таблицу не трогать.

### 3.4. Будущий пост

«Toast vs snackbar vs banner» остаётся отдельным будущим материалом. Здесь сравнение с баннером, inline и диалогом занимает один раздел с таблицей на четыре строки. Слова `vs` и `versus` в заголовках не используются.

---

## 4. Расчёт объёма

Точка: **4 470 слов**. Внутри 3 200–4 600, запас до верхней границы 130.

| # | Блок | Слов | Почему столько |
|---|---|---|---|
| 1 | Вступление и TL;DR | 280 | определение, фраза про snackbar, фраза «когда нельзя», карта статьи |
| 2 | Что такое toast и где он перестаёт им быть | 230 | четыре контейнера на одном сбое, картинка 2 несёт половину смысла |
| 3 | Когда toast не подходит | 220 | не для ошибок поля, не для решения, не для того, что уже на экране |
| 4 | Анатомия | 230 | пять частей и что из них обязательно |
| 5 | Типы и важность | 300 | четыре уровня, и почему success изнашивается быстрее всех: 12 показов из 43 именно про него |
| 6 | Тайминг | 560 | **обещание заголовка**: формула по длине текста, пауза по hover и focus, что не закрывается само, WCAG 2.2.1 |
| 7 | Позиция | 330 | шесть слотов, что нельзя перекрыть, телефон и клавиатура |
| 8 | Стекинг | 530 | **обещание заголовка**: три модели, лимит, порядок и направление, приоритет ошибок, переполнение |
| 9 | Группировка дублей | 170 | `3 invoices archived`, когда склеивать нельзя |
| 10 | Действия и undo | 250 | окно отмены, остаток времени, доступ с клавиатуры |
| 11 | Тексты | 210 | до и после, глагол первым, шесть слов для узкого кадра |
| 12 | Медленная работа | 160 | загрузка → результат, тост не подменяет прогресс |
| 13 | Анимация | 130 | вход и выход, длительности, reduced-motion |
| 14 | Доступность | 280 | `role="status"` против `role="alert"`, live-регион, фокус |
| 15 | Тёмная тема | 100 | контраст, что меняется кроме цвета |
| 16 | Размеры и токены | 110 | таблица чисел, отступ от края |
| 17 | Антипаттерны | 150 | шесть ошибок, каждая одной фразой |
| 18 | Чек-лист | 110 | десять строк |
| 19 | Закрытие | 120 | одна мысль без пересказа |
| | **Итого** | **4 470** | |

Тайминг 560 + стекинг 530 = 1 090, то есть **24% тела**. Самые большие разделы, как требует заголовок.

Проверка: 4 470 внутри диапазона. Факт после текста должен попасть в 4 023–4 600 (10% от расчёта). Если выйдет за 4 600, в FAQ уходят свайп-закрытие, тост и звук, тост в письме. Если ниже 3 200, не доливаю и выношу решение.

`readingTimeText` по факту, ожидаемо 17–19 минут.

---

## 5. Карта интентов

Показы теперь реальные, из раздела 2.1.

| Запрос | Показы | Позиция | Раздел | Слов |
|---|---|---|---|---|
| `toast ui` (8) | 8 | 43.75 | 2, 4 | 460 |
| `toast ui/ux`, `toast ui design`, `ui toast`, `toasts ui` (7) | 7 | 6.0–47.5 | 4, 5 | 230 |
| `success toast` (6) | 6 | 10.33 | 5 | 300 |
| `success toast ui`, `success toast message`, `toast.success` (4) | 4 | 9–16.5 | 5, 11 | внутри 300 |
| `toaster component`, `react toaster`, `toaster ui`, `toastid` (10) | 10 | 9.5–72 | 16 | внутри 110 |
| `toast component`, `component toast` (3) | 3 | 10–21.5 | 4 | внутри 230 |
| `toast notification ui` (1) | 1 | 36 | 2 | внутри 230 |
| `material design toast` (1) | 1 | 39 | 2 | внутри 230 |
| `ios toast` (1) | 1 | 100 | 7 | внутри 330 |
| `how long should a toast stay` | нет данных | — | 6 | 560 |
| `multiple toasts`, `toast stacking` | нет данных | — | 8 | 530 |
| `toast accessibility`, `aria-live toast` | нет данных | — | 14 | 280 |
| `undo design` (1, смежная) | 1 | 12 | 10 | 250 |
| `common mistakes in notification design` (19, смежная) | 19 | 9.0 | 17 | 150 |

Отдельно: центр уведомлений, push, бейджи, настройки уведомлений и фиды в карте отсутствуют намеренно. Это территория `notifications-ui-design`, и в тексте они не разбираются.

---

## 6. Структура H2 и H3

| # | Заголовок (рабочий, sentence case) | Смысл раздела |
|---|---|---|
| — | `TL;DR` во вступлении | что унесёт читатель, если дальше не пойдёт |
| 2 | `## What a toast is and where it stops being one` | один сбой в четырёх контейнерах, тост это временный результат действия поверх интерфейса |
| 3 | `## When a toast is the wrong component` | ошибка поля, решение, то что уже на экране |
| 4 | `## Anatomy` | иконка, текст, действие, закрытие, таймер, что обязательно |
| 5 | `## Types and severity` | успех, инфо, предупреждение, ошибка, и почему success изнашивается |
| 6 | `## Timing` | сколько держать и когда таймер встаёт |
| 6а | `### Duration from text length` | формула, числа, WCAG 2.2.1 |
| 6б | `### Pause on hover and focus` | таймер останавливается, пока читают |
| 6в | `### What never closes itself` | ошибки, undo, длинные операции |
| 7 | `## Placement` | где тост и что он не должен перекрыть |
| 7а | `### Desktop corners` | шесть слотов, конфликт с основной кнопкой |
| 7б | `### Mobile above the navigation` | нижняя навигация, клавиатура, безопасная зона |
| 8 | `## Stacking` | поведение нескольких тостов |
| 8а | `### Three models` | развёрнутый список, свёрнутая стопка, очередь |
| 8б | `### The visible limit` | лимит, счётчик `4 more`, порядок и направление |
| 8в | `### Error priority` | ошибка вытесняет успех |
| 9 | `## Grouping duplicate toasts` | три одинаковых в один со счётчиком |
| 10 | `## Actions and undo` | окно отмены и остаток времени |
| 11 | `## Writing the message` | глагол, конкретика, шесть слов для узкого кадра |
| 12 | `## Toasts for slow work` | загрузка → результат → сбой |
| 13 | `## Motion` | 200–400 мс, reduced-motion |
| 14 | `## Accessibility` | `role="status"` против `role="alert"`, фокус |
| 15 | `## Dark theme` | что меняется кроме цвета заливки |
| 16 | `## Sizes and tokens` | ширина, отступы, радиус, отступ от края |
| 17 | `## Anti-patterns` | шесть ошибок на реальных экранах |
| 18 | `## Ship checklist` | десять строк |
| 19 | `## Frequently asked questions` | из поля `faq` |

---

## 7. Frontmatter

| Поле | Значение | Длина |
|---|---|---|
| `title` | `Toast UI design, timing and the stacking rules that work` | 56, не меняется |
| `slug` | `toast-ui-design` | — |
| `date` | `2026-12-06` | — |
| `author` | `Roman Kamushken` | — |
| `category` | `UI Design` | — |
| `coverImage` | `/blog/covers/toast-ui-design.webp` | — |
| `coverImageAlt` | `Success toast over an invoice list in a billing app` | — |
| `thumbImage` | `/blog/covers/thumbs/toast-ui-design.webp` после `npm run thumbs:blog` | — |
| `canonical` | `https://www.setproduct.com/blog/toast-ui-design` | — |
| `readingTimeText` | по факту, ожидаемо `18 mins read` | — |
| `lastUpdated` | не ставить | — |
| `relatedSlugs` | `notifications-ui-design`, `how-to-design-dialogs`, `empty-state-ui-design` | подтверждено разделом 3 |
| `tags` | `[]` | — |

### 7.1. metaTitle (60–65, без двоеточий)

| # | metaTitle | Знаков | Интент |
|---|---|---|---|
| 1 | Toast UI design, how long each toast stays and how they stack | 61 | `toast ui` + оба обещания заголовка, рекомендую |
| 2 | Toast UI design, duration, stacking and success states that work | 64 | `toast ui` + `success toast` (6 показов) + стекинг |
| 3 | Toast UI design, timing, stacking and what a success toast says | 63 | `toast ui` + `success toast` + тайминг |

Вариант 2 и 3 добавил после выгрузки: `success toast` даёт 6 из 43 показов, и в первом черновике его в метаданных не было. Рекомендация — вариант 1, потому что `duration` в SERP читается как техническое слово, а «how long each toast stays» это ровно то, что человек ищет.

### 7.2. description (130–160, без двоеточий)

| # | description | Знаков | Интент |
|---|---|---|---|
| 1 | Set toast duration by text length, pause the timer on hover, then cap how many stack in one corner. Includes timing numbers, code and a ship checklist. | 151 | тайминг + стекинг, артефакты |
| 2 | Success toasts fade before anyone reads them. Get the duration, the pause on hover, the stack limit and the live-region wiring right, with code. | 144 | `success toast` (6 показов) + тайминг + доступность |
| 3 | Most toasts vanish before anyone reads them. See how to set duration, pause on hover, stack without overlap and keep undo reachable. | 132 | проблемный интент |

Рекомендация: вариант 2. Он единственный держит `success`, самый сильный реальный запрос темы, и при этом не повторяет title.

---

## 8. Внутренние ссылки

Семь ссылок, не в одном абзаце, не больше одной новой на пост.

| Куда | Анкор | Абзац |
|---|---|---|
| `/blog/notifications-ui-design` | центр уведомлений и настройки | раздел 2, «что остаётся за списком уведомлений» |
| `/blog/how-to-design-dialogs` | диалог для решения | раздел 3, после «не для решения» |
| `/blog/empty-state-ui-design` | пустое состояние | раздел 9, после удаления строки остаётся не только тост |
| `/blog/tooltip-ui-design` | подсказка на наведении | раздел 3, граница «короткое пояснение это не тост» |
| `/blog/badge-ui-design` | счётчик непрочитанного | раздел 8б, счётчик тостов против счётчика на иконке |
| `/templates/material-x` | UI kit | раздел 16, «размеры взяты из набора» |
| `app.setproduct.com` | галерея паттернов | раздел 17, после списка ошибок |

---

## 9. FAQ (7 вопросов)

| # | Вопрос | Источник |
|---|---|---|
| 1 | Is a toast the same as a snackbar? | `snackbar notification ui` (1 показ) + терминология Material |
| 2 | What makes a success toast feel like spam? | `success toast` (6 показов), 28% показов темы |
| 3 | How many toasts can show at once? | интент `multiple toasts`, лимит не раскрыт цифрой в теле |
| 4 | Should an error toast close on its own? | `common mistakes` (19 показов, поз. 9) |
| 5 | Where should a toast appear on a phone? | мобильный раздел, дизайнерский аргумент |
| 6 | How do I make a toast readable for screen readers? | `toast accessibility`, `role="status"` |
| 7 | What is the difference between a toast and an inline message? | граница с формой |

---

## 10. План изображений

### 10.1. Продукт и данные

Northbill, вымышленный инвойсинг-SaaS для студий и фрилансеров. Светлая тема везде, кроме кадра 18. Пользователь в шапке Dana Whitfield. Интеграции текстом (Stripe, Gmail), без логотипов. Никаких серых плашек вместо текста, lorem ipsum, `Toast title`, `Message goes here`, John Doe, Acme. Текст на картинках английский, sentence case.

| Инвойс | Клиент | Сумма | Срок | Статус |
|---|---|---|---|---|
| INV-2038 | Tidewater Dental | $1,150.00 | Dec 4, 2026 | Overdue |
| INV-2039 | Marlow Coffee Co. | $640.00 | Dec 12, 2026 | Draft |
| INV-2040 | Brightline Labs | $12,900.00 | Dec 18, 2026 | Paid |
| INV-2041 | Halden Studio | $2,480.00 | Dec 18, 2026 | Sent |
| INV-2044 | Okafor & Reyes | $3,275.50 | Jan 4, 2027 | Draft |

Строки тостов: `Invoice INV-2041 sent to Halden Studio` (View), `Payment of $2,480.00 received`, `Payment link copied`, `Invoice INV-2039 deleted` (Undo), `3 invoices archived` (Undo), `Exporting 214 invoices…` → `Export ready` (Download), `Stripe payout delayed until Dec 14`, `Couldn't send INV-2044` (Retry).

### 10.2. Раскладка и размеры

| Формат | Ширина | Где | Минимум слов |
|---|---|---|---|
| 16:9, 3:2 | вся колонка | ряды, сравнения, последовательности | нет |
| 1:1 | 40%, обтекание справа | один тост крупно | 100 |
| 4:5 | 40%, обтекание справа | стек, телефон | 130 |
| 2:3 | 40%, обтекание справа | длинная вертикаль | 160 |

Обтекаемый кадр около 288 px, тост не меньше 60% ширины кадра, текст до 6 слов и не мельче 16 px, выноски до 3 слов. В широких кадрах тост не уже 30% ширины. Одна обтекаемая картинка на раздел, не больше двух на H2, между двумя обтекаемыми минимум абзац на всю ширину.

Файлы: 1:1 = 576×576, 4:5 = 576×720, 2:3 = 576×864, 16:9 = 1440×810, 3:2 = 1440×960, обложка 1600×900. WebP. Папка `public/blog/assets/toast-ui-design/`. Существующие файлы не перезаписывать.

### 10.3. Список кадров

| № | Раздел | Формат | Файл | Alt |
|---|---|---|---|---|
| 1 | обложка | 16:9 | `toast-ui-design-cover.webp` | Success toast over an invoice list in a billing app |
| 2 | 2 | 16:9 | `toast-banner-inline-dialog.webp` | The same send error shown as a toast, a banner, an inline message and a dialog |
| 3 | 3 | 4:5 | `toast-wrong-for-field-errors.webp` | A field error shown as a toast and then inline under the field |
| 4 | 4 | 1:1 | `toast-anatomy.webp` | Toast anatomy with icon, message, action, close button and timer |
| 5 | 5 | 16:9 | `toast-types-severity.webp` | Success, info, warning and error toasts from a billing app |
| 6 | 6 | 16:9 | `toast-duration-timeline.webp` | Three toasts on a timeline showing how long each stays on screen |
| 7 | 6 | 1:1 | `toast-pause-on-hover.webp` | Toast timer paused while the pointer rests on it |
| 8 | 7 | 16:9 | `toast-position-desktop.webp` | Six toast positions on a desktop screen with one covering the primary button |
| 9 | 7 | 4:5 | `toast-position-mobile.webp` | Toast placed above the bottom navigation on a phone |
| 10 | 8 | 16:9 | `toast-stacking-models.webp` | Expanded, collapsed and queued toast stacks compared |
| 11 | 8 | 4:5 | `toast-stack-limit.webp` | A stack of three toasts with a counter for the hidden ones |
| 12 | 9 | 1:1 | `toast-grouping.webp` | Three duplicate toasts merged into one grouped toast |
| 13 | 10 | 4:5 | `toast-undo-action.webp` | Undo toast shown after an invoice row is deleted |
| 14 | 11 | 2:3 | `toast-copy-before-after.webp` | Three vague toast messages rewritten as specific ones |
| 15 | 12 | 16:9 | `toast-loading-to-result.webp` | Export toast moving from loading to success or failure |
| 16 | 13 | 1:1 | `toast-motion.webp` | Toast enter and exit motion with durations marked |
| 17 | 14 | 4:5 | `toast-screen-reader-focus.webp` | Screen reader announcement and focus order on a toast |
| 18 | 15 | 1:1 | `toast-light-dark.webp` | The same toast on light and dark themes |
| 19 | 16 | 1:1 | `toast-spec.webp` | Toast measurements for width, padding, radius and edge offset |
| 20 | 17 | 3:2 | `toast-anti-patterns.webp` | Six toast design mistakes shown on real screens |

Проверка минимума слов: 3 → 220 (нужно 130), 4 → 230 (100), 7 → 560 (100), 9 → 330 (130), 11 → 530 (130), 12 → 170 (100), 13 → 250 (130), 14 → 210 (160), 16 → 130 (100), 17 → 280 (130), 18 → 100 (100), 19 → 110 (100).

Кадр 14 сидит на самой границе: 210 слов против 160 требуемых. Кадр 18 ровно 100 против 100. Если текст пойдёт короче, эти два уходят первыми вместе с 16 и 19. Кадры 5, 6, 10 не убираются.

### 10.4. Промпты

Префикс для всех, кроме 18:
`Northbill, a fictional invoicing SaaS for studios and freelancers. Light theme, white cards on #f7f7f3 page, 8px grid, Uncut Sans-like grotesque, one purple accent #7c4dff. Header shows user "Dana Whitfield". No grey placeholder blocks, no lorem ipsum, no "Toast title", no "Message goes here", no John Doe, no Acme, no logos.`

Суффикс:
`Style: clean product UI mockup rendered as a real screenshot, crisp 1px borders, 12px card radius, no gradient, no glassmorphism, no 3D. Output WebP.`

**1. Обложка.** Scene: invoice list of Northbill. Columns Number, Client, Amount, Due, Status with rows INV-2038 Tidewater Dental $1,150.00 Dec 4 2026 Overdue / INV-2039 Marlow Coffee Co. $640.00 Dec 12 2026 Draft / INV-2040 Brightline Labs $12,900.00 Dec 18 2026 Paid / INV-2041 Halden Studio $2,480.00 Dec 18 2026 Sent / INV-2044 Okafor & Reyes $3,275.50 Jan 4 2027 Draft. Bottom right: large success toast, check icon, `Invoice INV-2041 sent to Halden Studio`, `View` action, thin timer line, close cross. Composition: table fills the frame, toast in the lower right third and at least 30% of frame width, meaning readable inside the central third. Ratio 16:9. Final size 1600×900. Alt: Success toast over an invoice list in a billing app. Filename: /blog/covers/toast-ui-design.webp.

**2. Четыре контейнера.** Scene: the same failure `Couldn't send INV-2044` for Okafor & Reyes $3,275.50 Jan 4 2027 shown four ways in a 2×2 grid. Top left toast in the bottom right corner with error icon and `Retry`. Top right full width banner under the header with the same text and a `Retry` button. Bottom left inline error under the INV-2044 row with a retry link. Bottom right dialog centred over a dimmed invoice editor, title `Couldn't send INV-2044`, body one line, `Cancel` and `Retry`. Quadrant labels in 10px caps: Toast, Banner, Inline, Dialog. Composition: equal quadrants, 1px dividers, meaning in the central third. Ratio 16:9. Final size 1440×810. Alt: The same send error shown as a toast, a banner, an inline message and a dialog. Filename: toast-banner-inline-dialog.webp.

**3. Ошибка поля.** Scene: payment form of Northbill for INV-2039 Marlow Coffee Co. $640.00, fields Card number, Expiry, CVC, button `Pay $640.00`. Top half: error toast in the screen corner reading `Enter a valid CVC` while the CVC field looks normal. Bottom half: the same form with the error inline under the CVC field, 1px red underline, helper `Enter the 3 digits on the back`. Small labels: `Wrong`, `Right`. Composition: two stacked screens, toast at least 60% of frame width in the upper screen, tight crop on form and corner. Ratio 4:5. Final size 576×720. Alt: A field error shown as a toast and then inline under the field. Filename: toast-wrong-for-field-errors.webp. Annotations max 3 words.

**4. Анатомия.** Scene: single Northbill toast on a light page, `Invoice INV-2039 deleted` with `Undo`, close cross, timer line at the bottom edge, check icon at the left. Annotation lines to five parts with 2-word labels: `Icon`, `Message`, `Action`, `Close`, `Timer`. Composition: toast fills 70% of frame width, page content at 8% behind, 1px annotation lines with 6px dots, 10% empty margin on all sides. Ratio 1:1. Final size 576×576. Alt: Toast anatomy with icon, message, action, close button and timer. Filename: toast-anatomy.webp.

**5. Типы.** Scene: 2×2 grid of four toasts from Northbill screens. Top left success `Payment of $2,480.00 received`, check icon, no action. Top right info `Exporting 214 invoices…`, progress at 62%, no close. Bottom left warning `Stripe payout delayed until Dec 14`, warning icon, `Details`. Bottom right error `Couldn't send INV-2044`, error icon, `Retry`, no timer line. Labels beneath: Success, Info, Warning, Error. Composition: even grid, toasts not narrower than 40% of their cell, meaning in the central third. Ratio 16:9. Final size 1440×810. Alt: Success, info, warning and error toasts from a billing app. Filename: toast-types-severity.webp.

**6. Шкала времени.** Scene: one horizontal timeline from 0 to 12 seconds with tick marks and three bars. Bar one `Payment link copied`, 4 seconds. Bar two `Invoice INV-2039 deleted` with `Undo`, 8 seconds. Bar three runs past the right edge with a broken end, `Couldn't send INV-2044` with `Retry`, no end cap. Labels under the bars: `Read and gone`, `Action needs time`, `Stays until closed`. A vertical marker at 5 seconds labelled `WCAG 2.2.1`. Composition: timeline in the central third, bars at least 30% frame width. Ratio 16:9. Final size 1440×810. Alt: Three toasts on a timeline showing how long each stays on screen. Filename: toast-duration-timeline.webp.

**7. Пауза по наведению.** Scene: single Northbill toast `Payment link copied`, check icon, timer line at the bottom. A cursor arrow rests on the toast, the timer frozen at about 60% with a small pause glyph beside it. Behind, invoice rows INV-2038 Tidewater Dental and INV-2041 Halden Studio, blurred. Composition: toast fills 65% of frame width, cursor visible, 10% margin at the edges. Ratio 1:1. Final size 576×576. Alt: Toast timer paused while the pointer rests on it. Filename: toast-pause-on-hover.webp.

**8. Позиция на десктопе.** Scene: full Northbill invoice list, `Send invoice` primary button in the top right of the content area. Six ghost outlines of the same toast in six slots: top left, top centre, top right, bottom left, bottom centre, bottom right, numbered 1 to 6. Slot 3 filled solid with `Invoice INV-2041 sent to Halden Studio` and visibly covering `Send invoice`, red cross on it. Slot 6 marked with a green check. Composition: screen fills the frame, meaning in the central third. Ratio 16:9. Final size 1440×810. Alt: Six toast positions on a desktop screen with one covering the primary button. Filename: toast-position-desktop.webp.

**9. Позиция на мобильном.** Scene: phone frame with the Northbill mobile payments screen. Header `Payments`, two payments `$12,900.00 Brightline Labs` and `$2,480.00 Halden Studio`, bottom navigation Invoices, Payments, Clients, Settings. Success toast `Payment of $2,480.00 received` sits 12px above the bottom navigation, a thin measurement line shows the gap. Composition: toast at least 60% of frame width, phone edges cropped at the sides, 10% margin top and bottom. Ratio 4:5. Final size 576×720. Alt: Toast placed above the bottom navigation on a phone. Filename: toast-position-mobile.webp.

**10. Модели стека.** Scene: three identical Northbill screens side by side, each showing one corner of the invoice list with rows INV-2039, INV-2040, INV-2041. Left: three toasts fully expanded upward, `Invoice INV-2041 sent to Halden Studio`, `Payment of $2,480.00 received`, `Invoice INV-2039 deleted` with `Undo`. Middle: the same three collapsed into one row with a chevron and the label `3 notifications`. Right: one toast `Invoice INV-2041 sent to Halden Studio` with a queue indicator `1 of 3`. Captions: Expanded, Collapsed, Queued. Composition: three equal columns, toasts at least 30% of column width, meaning in the central third. Ratio 16:9. Final size 1440×810. Alt: Expanded, collapsed and queued toast stacks compared. Filename: toast-stacking-models.webp.

**11. Лимит стека.** Scene: bottom right corner of the Northbill invoice list. Three toasts bottom to top: `Invoice INV-2039 deleted` with `Undo`, `3 invoices archived` with `Undo`, `Payment of $2,480.00 received`. Above the top toast a counter `4 more`. A curved arrow from the page points at where the next toast would land. Composition: stack fills 70% of frame width, page soft, 10% margin at the edges. Ratio 4:5. Final size 576×720. Alt: A stack of three toasts with a counter for the hidden ones. Filename: toast-stack-limit.webp.

**12. Группировка.** Scene: two states stacked vertically. Top: three separate toasts reading `Invoice archived`, one for INV-2038, one for INV-2041, one for INV-2044. Bottom: one toast `3 invoices archived` with `Undo`. An equals sign between the states, labels `Before` and `After`. Composition: single toast fills 70% of frame width, both states visible, 10% margin. Ratio 1:1. Final size 576×576. Alt: Three duplicate toasts merged into one grouped toast. Filename: toast-grouping.webp.

**13. Undo.** Scene: Northbill invoice list where the INV-2039 Marlow Coffee Co. $640.00 row is gone, INV-2038 Tidewater Dental $1,150.00 Overdue and INV-2040 Brightline Labs $12,900.00 Paid sit above and below the gap. Under the table a toast `Invoice INV-2039 deleted` with `Undo` and a timer line marked `8s`. A thin arrow points at the gap. Composition: toast at least 60% of frame width, gap clearly visible, 10% margin. Ratio 4:5. Final size 576×720. Alt: Undo toast shown after an invoice row is deleted. Filename: toast-undo-action.webp.

**14. Тексты.** Scene: three vertical pairs, each a Northbill toast with the vague version above and the rewrite below. Pair one `Success!` above, `Invoice INV-2041 sent to Halden Studio` below. Pair two `Error` above, `Couldn't send INV-2044` with `Retry` below. Pair three `Done` above, `Payment link copied` below. Red cross on each top toast, green check on each bottom one. Composition: three rows evenly spaced, toast fills 80% of frame width, no decoration, 10% margin. Ratio 2:3. Final size 576×864. Alt: Three vague toast messages rewritten as specific ones. Filename: toast-copy-before-after.webp.

**15. Медленная работа.** Scene: three states of one export in the Northbill invoice list, left to right. Left `Exporting 214 invoices…` with an indeterminate bar and no close. Centre `Export ready` with `Download` and a check icon. Right `Couldn't export 214 invoices` with `Retry`. Arrows between states, captions Start, Done, Failed. Composition: three equal panels, toast at least 30% of panel width, meaning in the central third. Ratio 16:9. Final size 1440×810. Alt: Export toast moving from loading to success or failure. Filename: toast-loading-to-result.webp.

**16. Анимация.** Scene: single Northbill toast `Invoice INV-2041 sent to Halden Studio` shown three times as ghosted phases: entering at 92% opacity offset 16px down, settled at full opacity, leaving at 40% opacity offset 12px right. Labels with durations: `180ms in`, `settle`, `140ms out`. Motion arcs between phases. Composition: ghost phases fill 70% of frame width, 10% margin. Ratio 1:1. Final size 576×576. Alt: Toast enter and exit motion with durations marked. Filename: toast-motion.webp.

**17. Доступность.** Scene: Northbill toast `Invoice INV-2039 deleted` with `Undo`. A callout above reads `role="status" aria-live="polite"`. A focus ring sits on `Undo`, and three numbered markers show focus order: 1 the toast region, 2 the `Undo` action, 3 the close cross. Behind, invoice rows INV-2038 Tidewater Dental and INV-2041 Halden Studio. Composition: toast at least 60% of frame width, callout text 12px, 10% margin. Ratio 4:5. Final size 576×720. Alt: Screen reader announcement and focus order on a toast. Filename: toast-screen-reader-focus.webp.

**18. Тёмная тема.** Scene: one Northbill toast `Payment of $2,480.00 received` twice, left on the light payments screen, right on the dark one. Same size, padding, timer line. Dark version uses #232227 surface, #f0eef6 text, the same purple accent, a 1px border to hold its edge. Labels above: `Light`, `Dark`. No purple glow, no blur. Composition: two equal halves, toast fills 70% of each half, 10% margin. Ratio 1:1. Final size 576×576. Alt: The same toast on light and dark themes. Filename: toast-light-dark.webp.

**19. Размеры и токены.** Scene: single Northbill toast `Invoice INV-2041 sent to Halden Studio` with measurement lines: width 360, padding 16, icon 20, gap 12, radius 12, edge offset 24, timer 2. Numbers on 1px lines with 6px dots. Behind, the invoice list at 6%. Composition: toast fills 70% of frame width, numbers legible at the shown size, 10% margin. Ratio 1:1. Final size 576×576. Alt: Toast measurements for width, padding, radius and edge offset. Filename: toast-spec.webp.

**20. Антипаттерны.** Scene: six small Northbill screens in a 3×2 grid, each one mistake with a red cross. One, toast covering `Send invoice`. Two, a toast reading `Success!` over an empty invoice list. Three, five toasts piled in one corner. Four, a toast in the centre blocking the table. Five, an error toast with no action and no close. Six, light grey text on a light grey surface. Captions beneath, two words each: `Blocks action`, `Says nothing`, `No limit`, `Dead centre`, `Dead end`, `Low contrast`. Composition: even grid, each cell a real fragment of the interface, meaning in the central third. Ratio 3:2. Final size 1440×960. Alt: Six toast design mistakes shown on real screens. Filename: toast-anti-patterns.webp.

---

## 11. Что сверю по документации перед текстом

| Источник | Что | Раздел |
|---|---|---|
| Material 3, snackbar | что snackbar называет тот же паттерн, дефолтная длительность | вступление, 2 |
| Material 3, snackbar | лимит одновременно видимых, поведение при переполнении | 8 |
| WCAG 2.2.1 Timing Adjustable | формулировка исключения для времени, которое задаёт контент | 6 |
| WCAG 4.1.3 Status Messages | требование к live-региону | 14 |
| MDN, ARIA live regions | `role="status"` против `role="alert"` | 14 |
| MUI Snackbar, Radix Toast, Sonner | автоскрытие по умолчанию, пауза по наведению | 6, 8 |

Все числа в тексте либо из этих источников, либо прямо названы рекомендацией.

---

## 12. После подтверждения

1. Текст одним проходом по плану.
2. Самопроверка командой проекта, числа в отчёт.
3. `data/ui-guides.ts`: строка `{ slug: "toast-ui-design", label: "Toast", group: "feedback" }` по алфавиту между Notifications и Tooltip. Счётчики в комментариях: `lib/blog/schema.ts` строка 83 говорит «46 links», `lib/ui-guides/load.ts` строка 23 говорит «46 guides», в индексе сейчас 47 строк. Оба станут 48.
4. Коммит `content: add toast ui design guide`.
5. Перелинковка отдельным коммитом `feat: link the toast guide across feedback guides`.
6. Напомнить про `check_images.js` и `npm run thumbs:blog`.
7. `npm run dev`: страница, хаб, чипы, навбар, sitemap. `npm run lint`, `npx next build`.
8. Push только по команде.
