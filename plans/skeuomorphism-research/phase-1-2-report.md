# Отчёт по пункту 1.1 ревью: GSC, title, год, каннибализация

Дата: 2026-12-16. Пост: `content/blog/skeuomorphism-design-guide.mdx`.

## 1. Какие выгрузки запрошены и получены

Выгрузки автор положил в `plans/gsc-skeuomorphism/` (7 zip от 2026-12-16), распакованы в `plans/gsc-skeuomorphism-extract/0–6`. Все за 3 месяца, веб-поиск.

| # | Фильтр | Режим | Зачем |
|---|---|---|---|
| 0 | Страница `depth-in-ios-design` | 3 мес. | Проверка каннибализации |
| 1 | Страница `depth-in-ios-design` | 3 мес. против предыдущих 3 | Динамика той же страницы |
| 2 | Страница `retro-brutalist-ui-design-2026` | 3 мес. | Контекст кластера стилей |
| 3 | Страница `retro-brutalist-ui-design-2026` | сравнение | Динамика кластера |
| 4 | Запрос по regex `skeuomorph\|skeumorph\|ios 6\|ios 7\|ios6\|ios7\|textured ui\|leather stitch\|felt texture\|real material\|tactile ui\|green felt\|linen background` | 3 мес. | Весь спрос сайта на тему |
| 5 | Тот же regex | сравнение | Растёт ли тема |
| 6 | Тот же regex | 3 мес., с диаграммой | Дубль 4 с графиком |

Чего не было: выгрузок Ahrefs/Semrush. Внешний спрос оценивался по топу Google (`serp-analysis.md`, раздел 1–2).

## 2. Что показали данные

Regex-выгрузка (4/5): весь сайт получил по теме 884 показа и 7 кликов за 3 месяца.

| Запрос | Клики | Показы | Позиция | Динамика |
|---|---|---|---|---|
| liquid glass skeuomorphism | 0 | 217 | 4.62 | было 103 показа, позиция 12.49 |
| skeuomorphism vs neumorphism vs glassmorphism | 6 | 212 | 2.62 | |
| skeuomorphism liquid glass | 0 | 180 | | было 104 |
| glassmorphism vs skeuomorphism | 0 | 70 | | |
| skeuomorphism ui | 0 | 64 | 3.84 | было 0 |
| skeuomorphism vs neumorphism | 0 | 39 | 12.46 | |
| skeuomorphism neumorphism glassmorphism | 0 | 31 | | |
| glass skeuomorphism | 1 | 17 | | |
| is liquid glass skeuomorphic | 0 | 11 | | |
| skeuomorphism ui components | 0 | 5 | 55.4 | |
| modern skeuomorphism / skeuomorphism dashboard | 0 | 2 / 2 | | |

Страницы по этому regex: `liquid-glass-vs-glassmorphism` 858 показов, позиция 5.05, 7 кликов (было 600 показов). Его якорь `#a-13-year-detour-from-skeuomorphism-to-liquid-glass` вырос с 48 до 456 показов.

## 3. Как данные повлияли на решения

**Title.** Запрос `skeuomorphism ui` появился с нуля (64 показа, позиция 3.84) при отсутствии отдельной страницы. Отсюда точная фраза «Skeuomorphism UI design» в начале title. Варианты title и description из фазы 2 в репозитории не сохранились, автор выбрал «title 1 + description 2». Это недочёт процесса: варианты надо было записать в файл.

**Год 2027.** Связка skeuomorphism и liquid glass удвоилась за квартал (103 → 217 и 104 → 180 показов), позиция выросла с 12.49 до 4.62. Люди связывают стекло Apple со скевоморфизмом прямо сейчас. Пост вышел в декабре 2026, поэтому прогноз ставится на 2027. Слова «in small doses» отвечают на то, что спрос идёт через стекло и мелкие детали, полного возврата 2012 года данные не показывают.

**Аналог слова `types`.** В этом кластере типов нет, есть сравнения: запросы «vs» дают 352 показа из 884 (40%) и 6 из 7 кликов. Поэтому в посте таблица пяти стилей и FAQ про neumorphism и glassmorphism. Остальные хвосты превратились в разделы: `ui components` в рецепты компонентов, `dashboard` в раздел дашбордов, `liquid glass skeuomorphism` и `is liquid glass skeuomorphic` в H3 про Apple 2025.

## 4. Каннибализация с depth-in-ios-design

| Показатель | depth-in-ios-design |
|---|---|
| Показы по skeuo-regex | 7 из 884 (0.8%) |
| Клики по skeuo-regex | 0 |
| Позиция по skeuo-regex | 50.29 |
| Всего за 3 мес. | 1 клик, 212 показов, CTR 0.47%, позиция 11.54 |
| Предыдущие 3 мес. | 4 клика, 1 998 показов, позиция 19.84 |
| Свои запросы | solarium ui 10, ios 17 ui 7, liquid glass skeuomorphism 6 (позиция 56.5), ios 17 interface 3, ios 7 shadows 1 |

**Решение:** каннибализации нет. Страница живёт на интенте iOS 17 и глубины, по скевоморфизму её Google почти не показывает. Пост её не трогает и на неё не ссылается в спорных местах.

Реальный сосед по теме — `liquid-glass-vs-glassmorphism` (858 показов, интент сравнения стилей). Разграничение: он отвечает «чем стекло отличается от glassmorphism», новый пост отвечает «что такое скевоморфизм и как его делать в 2027». Сравнения в новом посте закрыты одной таблицей, со ссылкой на сравнительный пост.
