# Material 3 Expressive guide: plan and decisions

## Лимиты из AGENTS.md (5 строк)

1. Em-dash не больше 2 на весь файл, трихолонов (риторических) не больше 2, считаются с frontmatter.
2. Двоеточие запрещено в title, metaTitle, H2, H3; title до 65 символов, description 130–160.
3. Запрещены «Not X, but Y», предложения с «Not», «It's not just», «Whether you're», «From X to Y», blockquote, сырой JSON-LD.
4. Только sentence case везде, стрелочные списки через пустую строку, узкие таблицы в `blog-fit-table`.
5. Замена картинки только под новым именем, проверка картинки по URL из HTML, коммит на каждое логическое изменение, без push.

---

## Гейт 0. Проверка выполнимости (2026-11-29)

### Невыполнимое и ограничения

| Требование | Статус | Что предлагаю |
|---|---|---|
| Выгрузки GSC по фильтрам из 3.2 | нет данных: в `plans/gsc-2026-11-28/` 39 выгрузок, все с фильтром по странице, ни одной по запросам `material\|m3\|expressive`, по `m3e-canvas` или по трём Material-постам | автор выгружает 5 наборов по таблице ниже в `plans/m3e-guide/gsc/` |
| Чтение текста m3.material.io | частично нет доступа: сайт рендерится JavaScript, `curl` отдаёт только `<title>` и JSON-LD (заголовок, дата) | факты о компонентах и API беру из developer.android.com и release notes Compose (рендерятся сервером); m3.material.io даю как ссылку для читателя только там, где факт подтверждён вторым источником, либо автор присылает текст нужных страниц |
| Официальный дизайн-кит M3 в Figma | нет доступа: Figma Community отвечает 403 | автор открывает кит в браузере и подтверждает название и наличие M3E-компонентов, иначе в тексте пишу только то, что подтверждено release notes |

### 3.1. Venice API

| Параметр | Результат |
|---|---|
| ID модели | `nano-banana-2-1` (имя «Nano Banana 2.1»), из `GET /api/v1/models?type=image` |
| Имя стиля | `Flat Papercut`, из `GET /api/v1/image/styles` (76 стилей) |
| Принимает стиль | да: `style_preset` возвращается в эхе запроса, визуально стиль применился (см. тест) |
| Соотношения | все 5 нужных есть: 16:9, 3:2, 1:1, 4:5, 2:3 (плюс 5:4, 4:3, 21:9, 3:4, 9:16 и др.) |
| Разрешения | 1K, 2K, 4K; цена 1K $0.10, 2K $0.14, 4K $0.19 |
| Формат ответа | JSON `{id, images[], request, timing}`, картинка base64; параметр `format`: png / webp / jpeg; заголовок `x-venice-is-content-violation` |
| Ключ | `VENICE_API_KEY` из `.env.local`, в файлы и логи не выводится |
| Баланс | $1208.36 USD + 34.76 DIEM. Пакет 23×3 в 2K = $9.66, с худшим случаем перегенерации всех позиций $19.32 |

**Тест** (промпт: «A single smartphone screen showing a music player, large rounded shapes, one big play button, neutral light background, no people, no logos», 1:1, 1K):
- `plans/m3e-guide/test/test-nostyle.png` — бежевый неоморфный мокап, гладкий пластик, без бумаги;
- `plans/m3e-guide/test/test-style.png` — явная бумажная аппликация: слои с толщиной, мягкие тени между слоями, фактура бумаги.

Вывод: стиль работает, импровизация не нужна. Два риска для гейта 3:
1. Пресет приносит свою палитру (коралл, бирюза, горчица). Фиксированные 6 HEX придётся задавать в якоре явно и проверить на пилоте, перебивает ли их пресет.
2. Пресет добавляет декоративный мусор (ноты, конфетти, обрезки вокруг объекта). Для обтекаемых 288 px это убьёт читаемость, в якорь нужен прямой запрет на рассыпанные декоративные элементы.

### 3.2. Выгрузки GSC (сделать автору)

Все: Веб-поиск, 3 месяца (27 авг – 26 нояб 2026), положить zip в `plans/m3e-guide/gsc/`.

| № | Что | Фильтр | Период | Зачем |
|---|---|---|---|---|
| 1 | Запросы по теме | Запрос, регулярка `material\|m3\|expressive` | 3 мес + сравнение с предыдущими 3 | объём и интенты |
| 2 | Страницы по тем же запросам | тот же фильтр, вкладка Страницы (она в том же zip) | 3 мес | каннибализация |
| 3 | Запросы M3E Canvas | Страница содержит `m3e-canvas` (оператор «содержит» ловит и www, и без) | 3 мес | что ищет аудитория Canvas |
| 4a–4c | Запросы старых Material-постов | Страница содержит `material-design-redesigned`, затем `material-nextjs-ui-kit`, затем `button-group-guide` (3 отдельных zip) | 3 мес | границы кластера |
| 5 | Устройства и страны | из zip №1 (вкладки Устройства и Страны уже внутри) | 3 мес | приоритет мобильной части |
| 6 (доп.) | Запросы `/templates/material-you` и `/templates/material-x` | Страница содержит `material-you`, затем `material-x` | 3 мес | обоснование: без них не решить, куда ставить продуктовые упоминания и не уведёт ли гайд запросы с карточек товаров |

Итого 7 zip (1, 3, 4a, 4b, 4c, 6a, 6b). №2 и №5 приходят внутри №1.

### 3.3. Источники

| Адрес (открыт, HTTP 200) | Что подтверждает |
|---|---|
| developer.android.com/jetpack/androidx/releases/compose-material3 | `material3:1.5.0` стабилен с 18 ноября 2026, следующая ветка 1.6.0-alpha01. В 1.5.0 стабильны: `ToggleButton` с морфингом формы и `ButtonSize`, `SplitButton`, `ButtonGroup`, expressive-чипы, меню и текстовые поля, `WavyLinear/CircularProgressIndicator`, `FloatingToolbar`, сегментированный `ListItem`, `VibrantTimePickerDialog`, expressive-темы (`expressiveLightColorScheme`), flexible app bars. Остаются экспериментальными: `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes` (35 форм как `RoundedPolygon`). Движение: `MotionScheme.standard()` / `MotionScheme.expressive()`, пружины `default-spatial` и `fast-effect`. Типографика: «emphasized type scales» (имена стилей сверить в исходниках) |
| developer.android.com/develop/ui/compose/designsystems/material3 | официальная документация M3 в Compose, подключение темы |
| m3.material.io/blog/building-with-m3-expressive | статья «Start building with Material 3 Expressive», опубликована 2025-05-13 (из JSON-LD); тело недоступно без JS |
| m3.material.io/blog/m3-expressive-motion-theming | существование статьи о новой системе движения; тело недоступно без JS |
| m3.material.io/styles/shape/overview-principles, /styles/motion/overview/how-it-works | разделы формы и движения существуют; тело недоступно без JS |
| design.google/library/expressive-material-design-google-research | исследование Google, на котором основан M3E; нужно проверить, рендерится ли тело |
| github.com/material-components/material-web + discussion #5642 | Material Web Components в режиме поддержки («MWC is in maintenance mode pending new maintainers») |
| material-web.dev/about/intro | описывает Material 3 в общем виде, M3E-компонентов не упоминает |
| исходники Compose Material3 (android.googlesource / cs.android.com) | будут нужны на гейте 2 для сигнатур и дефолтов; ещё не открывал |

**Официальная реализация M3 Expressive для веба:** не нашёл. Официальная веб-библиотека Material Web находится в режиме поддержки (github.com/material-components/material-web/discussions/5642), M3E-компонентов в ней нет. Страница m3.material.io/develop/web существует, но её текст без JS не читается; если на ней есть что-то о M3E для веба, это нужно подтвердить глазами в браузере до гейта 1.

### Решения автора по гейту 0 (2026-11-29)

1. Стиль: `Minimalist` вместо Flat Papercut (в API стиль называется `Minimalist`, «Minimal» нет). Тест: `plans/m3e-guide/test/test-minimalist.png`.
2. Факты: developer.android.com и release notes, m3.material.io только дублирующей ссылкой.
3. Figma-кит не упоминается.
4. GSC: выгрузки в `plans/gsc-2026-11-28/` от 2026-11-29, скопированы в `plans/m3e-guide/gsc/`.

---

## Гейт 1. План

Все числа в этом разделе печатает `python3 plans/m3e-guide/metrics.py [intents|pages|canvas|devices|oldposts|titleev|words|meta]`.

### Что невыполнимо или отличается от брифа

1. **Запросной выгрузки по регулярке нет.** Фильтр в `regex-material.zip` стоит на Странице (`+material|m3|expressive`), не на Запросе. Поэтому строка 1 таблицы 3.2 считается двумя способами: (а) запросы со страниц, чей URL содержит material/m3/expressive (392 запроса); (б) запросы всего сайта, отфильтрованные регуляркой в скрипте (`site-all.zip`, 41 запрос, со сравнением с прошлыми 3 месяцами). Для решений этого хватает.
2. **Отдельных выгрузок по трём старым постам и по material-you / material-x нет.** `material-nextjs-ui-kit`, `material-design-redesigned` и обе карточки товаров попали в страничную регулярку, их цифры есть. По `button-group-guide` есть только старая выгрузка от 2026-10-11 за 6 месяцев, а не за 3.
3. **Стиль картинок.** Стилевой якорь из брифа (5.4) описывает бумажную аппликацию, а при стиле `Minimalist` это противоречие. Якорь перепишу под минимализм на гейте 3. Риск из теста: `Minimalist` обесцвечивает картинку до серого, поэтому 6 HEX придётся задавать жёстко и проверить на пилоте.
4. **Шкала скруглений и иерархия цветовых контейнеров M3E** в release notes не описаны (там есть только `expressiveLightColorScheme` и «expressive design tokens, shapes»). Подразделы останутся, только если факты найдутся в исходниках Compose Material3 на гейте 2. Иначе раздел сокращается до подтверждённого, а картинка 6 снимается (уже снята, см. план картинок).

### Данные (3 месяца, 27 авг – 26 нояб 2026)

| Интент | Запросов | Показы | Клики | Примеры |
|---|---|---|---|---|
| Навигация на M3E Canvas | 48 | 37 308 | 2 240 | m3e canvas, m3e-canvas, m3e canvas github |
| Понятие M3E | 13 | 740 | 12 | m3e (645 показов, позиция 7.1), m3e design, m3e web, material 3 expressive |
| Код и GitHub | 2 | 24 | 0 | m3e github, github m3e |
| Figma / UI-кит Material | 65 | 783 | 3 | material design kit, material 3 figma kit |
| MUI и сравнения с фреймворками | 35 | 5 868 | 0 | material ui best practices, next.js vs material ui |
| Material You | 7 | 36 | 0 | material you design system |

- **Страницы:** `/freebies/m3e-canvas` даёт 44 180 показов и 2 550 кликов. Якоря страницы `#material-3-expressive` и `#what-m3e-canvas-does` набирают от 3 975 до 4 269 показов на позиции 2.4–3.0 при 0–1 клике. Google уже показывает раздел Canvas на запросы о самом M3E, но ответа там нет.
- **Сокращение против полного имени:** `m3e*` — 10 запросов и 755 показов, `material 3 expressive` / `material expressive` — 7 запросов и 23 показа. Запросы с годом, `vs`, `compose` и `figma` вместе дают 9 показов.
- **Устройства:** ПК 59.9% показов, мобильные 39.1%. По кликам Индия 21.3%, США 5.3%.
- **Старые посты:** `material-nextjs-ui-kit` — 467 показов, позиция 10.0, 0 кликов. `material-design-redesigned` — 69 показов, позиция 22.4. По `button-group-guide` из 337 запросов 23 связаны с M3 (material ui button group, split button), все на позициях 13–68.

Честный вывод: спроса на сам M3E у нас пока мало (740 показов). Объём задаёт задача читателя, а не запросы. Ставка в том, чтобы перехватить аудиторию Canvas (около 45k показов) на вопросах «что это и как внедрить» и занять запрос `m3e`.

### Объём

| Раздел | Интент | Слов | Почему не меньше |
|---|---|---|---|
| What Material 3 Expressive is | понятие, m3e | 220 | определение + связь с M3 + чем не является (Material 4) |
| What changed from Material 3 | понятие | 350 | таблица из 5 строк + разбор |
| Shape (H2 + 2 H3) | понятие | 520 | 35 форм `MaterialShapes`, морфинг, статус experimental |
| Color and emphasis | понятие | 300 | expressive-схема, где акцент оправдан |
| Emphasized typography | понятие | 250 | emphasized type scales, когда применять |
| Motion with springs (H2 + 1 H3) | понятие | 450 | `MotionScheme.standard/expressive`, spatial и effects |
| Компоненты, 4 H2 | понятие | 1 020 | около 16 подтверждённых компонентов по 60 слов; если меньше, останется список имён без правил применения |
| Where to spend expressiveness | задача | 350 | главное решение для продуктовой команды |
| Where M3E hurts | задача | 300 | плотные данные, enterprise |
| Jetpack Compose | код, github | 700 | 4 блока кода: тема, motion, компонент, opt-in experimental; меньше — нерабочий фрагмент |
| Web status and M3E Canvas | m3e web | 350 | честный статус веба + Canvas |
| Migrating an M3 app | задача | 450 | 6 шагов, включая ломающие изменения 1.5.0 (Slider) |
| Accessibility | задача | 300 | reduce motion, тач-цели, контраст |
| Anti-patterns | задача | 250 | 6 ошибок |
| Release checklist | задача | 150 | |
| FAQ 7 × 60 | непокрытые | 420 | |
| **Разделы** | | **6 380** | |
| +10% вступление и закрытие | | 638 | |
| **Итого** | | **≈7 000** | |

### Структура

| H2 / H3 | Содержание | Интент |
|---|---|---|
| H2 What Material 3 Expressive is | Определение одним абзацем для цитирования: M3E — расширение M3, в Compose стабильное с `material3` 1.5.0 (18.11.2026); это не Material 4 | m3e, material 3 expressive |
| H2 What changed from Material 3 | Таблица: форма, цвет, типографика, движение, компоненты; в каждой строке M3 → M3E и API | m3e design |
| H2 Shape and the 35-shape library | Библиотека `MaterialShapes`, экспериментальный статус | понятие |
| H3 Shape morphing | Морфинг `RoundedPolygon` в `ToggleButton`, чипах, `LoadingIndicator` | понятие |
| H3 Corner radius scale | Только если источник найдётся в исходниках, иначе раздел убираю | понятие |
| H2 Color and emphasis | `expressiveLightColorScheme`, где тратить акцентный цвет | понятие |
| H2 Emphasized typography | Emphasized type scales и правило «одна акцентная строка на экран» | понятие |
| H2 Motion with springs | `MotionScheme.expressive()` против `standard()`, `MaterialTheme.motionScheme` | понятие |
| H3 Spatial and effects springs | Пружина для положения против пружины для цвета и прозрачности (пример: BottomSheet в release notes) | понятие |
| H2 Expressive buttons and the FAB menu | `ToggleButton` + `ButtonSize`, `SplitButton`, `ButtonGroup` (кратко, ссылка на button-group-guide), `FloatingActionButtonMenu` | компоненты |
| H2 Loading indicators and wavy progress | `LoadingIndicator` (experimental), `WavyLinear/CircularProgressIndicator` | компоненты |
| H2 Floating toolbars and adaptive navigation | `FloatingToolbar`, `ShortNavigationBar`, `WideNavigationRail`, flexible app bars | компоненты |
| H2 Lists, menus and pickers | Сегментированный `ListItem`, `SelectableDropdownMenuItem`, `VibrantTimePickerDialog`, expressive-чипы и поля | компоненты |
| H2 Where to spend expressiveness | Героические моменты против рутинных экранов, правило бюджета | задача |
| H2 Where M3E hurts | Плотные таблицы, enterprise, длинные формы | задача |
| H2 Material 3 Expressive in Jetpack Compose | Зависимость `1.5.0`, тема, motion, компонент, `@OptIn` для experimental | m3e github, compose |
| H2 M3E on the web and M3E Canvas | Официального веба нет (Material Web в режиме поддержки), Canvas как прототип в браузере | m3e web, аудитория Canvas |
| H2 Migrating an existing M3 app | 6 шагов, ломающие изменения 1.5.0 | задача |
| H2 Accessibility | Уменьшение движения, тач-цели, контраст в акцентных схемах | задача |
| H2 Anti-patterns | 6 ошибок | задача |
| H2 Release checklist | 10 пунктов | задача |
| FAQ (поле `faq`) | 7 вопросов ниже | непокрытые |

**FAQ:** ❶ What does M3E stand for? ❷ Is Material 3 Expressive the same as Material 4? ❸ Is Material 3 Expressive stable in Jetpack Compose? ❹ Is there an official Material 3 Expressive library for the web? ❺ Can I use M3E with MUI or React? ❻ Where can I find Material 3 Expressive code on GitHub? ❼ Does M3E work on Wear OS? (ответ: отдельная библиотека Wear Compose Material 3, по release notes)

### Title и description

- **Рабочий title:** `Material 3 Expressive, a practical guide for product teams` (58 символов).
- **Предлагаю альтернативу:** `Material 3 Expressive (M3E), a practical guide for product teams` (64 символа). Обоснование: сокращение `m3e` даёт 755 показов против 23 у полного имени; `m3e` — главный непокрытый запрос (645 показов, позиция 7.1). Год, `vs`, `compose` и `figma` вместе дают 9 показов, их в title не добавляю.
- **Description, на выбор:**
  1. (150) Where Material 3 Expressive pays off and where it hurts dense screens. Shape and motion rules, Compose 1.5 code and a migration checklist for M3 apps.
  2. (149) A product team guide to Material 3 Expressive. Learn which screens deserve springs and morphing shapes, then migrate an M3 app with Compose 1.5 code.
  3. (156) Most Material 3 Expressive APIs went stable in Compose 1.5.0. See what changed from M3, where expressive UI helps or hurts, and how to migrate step by step.

### Ссылки и каннибализация

| Пересечение | Решение |
|---|---|
| `button-group-guide` | `ButtonGroup` и `SplitButton` описываю двумя абзацами, детали отдаю ссылкой из H2 про кнопки. Запросы «material ui button group» остаются за старым постом |
| `/freebies/m3e-canvas` | Гайд не целится в `m3e canvas`. Canvas остаётся инструментом, гайд берёт понятие и внедрение. Ссылка из гайда в H2 про веб, обратная — через `relatedPosts` |
| `material-nextjs-ui-kit` | Другой интент (библиотека MUI). Ссылка из FAQ ❺ |
| `material-design-redesigned` | 69 показов, разные темы. Ссылку не ставлю |
| Карточки `material-you`, `material-x` | Упоминания без конкуренции за запросы |

**Внутренние ссылки:**
- `button-group-guide` — H2 про кнопки, абзац о `ButtonGroup`;
- `button-ui-design` — тот же H2, абзац о `ButtonSize`;
- `chip-ui-design` — H2 про списки и меню, абзац о чипах;
- `slider-ui-design` — миграция, шаг о ломающем изменении Slider;
- `data-table-ui-design` — Where M3E hurts, первый абзац;
- `liquid-glass-vs-glassmorphism` — What is, абзац «чем M3E отличается от визуальных стилей».

**Продуктовые упоминания (3):**
- M3E Canvas — H2 про веб;
- Material You — миграция, абзац о Figma-источнике для M3-компонентов (2600+ компонентов по карточке);
- Material X — Where M3E hurts, абзац о дашбордах.

**relatedSlugs:** `button-group-guide`, `liquid-glass-vs-glassmorphism`, `slider-ui-design`. `claymorphism-design-guide` заменён на `slider-ui-design`, потому что связь по Compose 1.5.0 сильнее стилевой. Если оставить по брифу, верну.

### План картинок (22 позиции, 66 генераций, 2K × $0.14 = $9.24)

Изменения против 5.2:
- −6 (шкала скруглений): нет источника, плюс третья картинка в H2 «Shape»;
- 19: смысл заменён с «уровней токенов» на поток M3E Canvas (браузер → промпт → код), потому что токены без m3.material.io не подтвердить;
- 23: 4:5 → 1:1, у чеклиста мало прозы рядом;
- компоненты разнесены на 4 H2, чтобы на каждый раздел было не больше 2 картинок.

| № | Раздел | Формат | Размещение | Смысл | A схема | B метафора | C интерфейс |
|---|---|---|---|---|---|---|---|
| 1 | обложка | 16:9 | 1600×900 | выразительный экран, крупные формы | экран, разложенный на форму, цвет и движение | крупные формы M3E, собранные в композицию | телефон с выразительным экраном под углом |
| 2 | What is | 1:1 | обтекание | форма, цвет и акцент на одном экране | три выноски на одной карточке | одна фигура с тремя свойствами | экран, где видны все три |
| 3 | What changed | 16:9 | ширина | M3 и M3E бок о бок | два столбца, соединённые стрелками | две версии одного предмета | два телефона с одним экраном |
| 4 | Shape | 3:2 | ширина | библиотека форм сеткой | сетка 4×3 с подписями семейств | формы как набор фишек | формы в аватарах и кнопках |
| 5 | Shape morphing | 2:3 | обтекание | форма в 4 шагах сверху вниз | 4 кадра со стрелкой | одна фигура, перетекающая в другую | кнопка, морфящая при нажатии |
| 7 | Color | 4:5 | обтекание | стопка контейнеров разного акцента | вертикальная шкала силы акцента | стопка плиток от тихой к яркой | экран с одним акцентным контейнером |
| 8 | Typography | 4:5 | обтекание | заголовок обычный и emphasized | две строки с размерной разметкой | тонкое и жирное начертание одного слова | карточка с акцентным заголовком |
| 9 | Motion | 16:9 | ширина | траектории пружин на оси времени | две кривые, standard и expressive | шар с отскоком вдоль оси | лист, выезжающий с перелётом |
| 10 | Springs | 1:1 | обтекание | положение против цвета | две стрелки, два параметра | два объекта, один едет, другой меняет цвет | кнопка, едущая и меняющая цвет |
| 11 | Buttons | 3:2 | ширина | группа кнопок и split button | анатомия split button | соединённые сегменты | панель редактора с группой |
| 12 | FAB menu | 2:3 | обтекание | FAB раскрывается вверх | 4 пункта, растущие из FAB | веер карточек из одной точки | телефон с открытым меню |
| 13 | Indicators | 1:1 | обтекание | loading indicator и волнистый прогресс | 2 индикатора с подписями | морфящаяся фигура и волна | экран загрузки |
| 14 | Toolbars | 4:5 | обтекание | плавающий тулбар | тулбар, отделённый от края | парящая полоска инструментов | телефон с тулбаром над контентом |
| 15 | Navigation | 16:9 | ширина | телефон, складной, планшет | три ширины, три типа навигации | одна полоса, меняющая форму | три устройства в ряд |
| 16 | Where to spend | 3:2 | ширина | 5 экранов, выделен героический | поток с одним цветным экраном | 5 карточек, одна приподнята | реальный поток онбординга |
| 17 | Where M3E hurts | 1:1 | обтекание | таблицу задавила выразительность | таблица против крупных форм | крупная фигура закрывает строки | дашборд с огромными формами |
| 18 | Compose | 1:1 | обтекание | тема → токены → компоненты | 3 слоя сверху вниз | 3 вложенных блока | экран IDE с превью |
| 19 | Web and Canvas | 4:5 | обтекание | браузер → промпт → код | 3 шага вертикально | 3 связанных блока | окно браузера с конструктором |
| 20 | Migration | 2:3 | обтекание | путь из 5 шагов | вертикальная лестница | дорожка из 5 плит | экран, меняющийся по шагам |
| 21 | Accessibility | 4:5 | обтекание | тач-цели и reduce motion | зона касания 48 dp с разметкой | крупная мишень и выключатель | экран настроек с переключателем |
| 22 | Anti-patterns | 3:2 | ширина | сетка 3×2, 6 ошибок | 6 плиток с крестом | 6 предметов не на месте | 6 экранов с ошибкой |
| 23 | Checklist | 1:1 | обтекание | карточка с 6 галочками | список с галочками | стопка отмеченных карточек | экран с чеклистом релиза |

### Решения автора по гейту 1 (2026-11-29)

1. Title: `Material 3 Expressive (M3E), a practical guide for product teams` (64). metaTitle тот же.
2. Description: вариант 1 (150).
3. relatedSlugs: `button-group-guide`, `liquid-glass-vs-glassmorphism`, `slider-ui-design`.
4. План картинок: 22 позиции как есть. Генерация 2K, сильно не уменьшать: WebP quality 80 с исходного 2K-размера (меняет пункт брифа о 576/1440/1600 px). Обложка остаётся 16:9.

## Гейт 2. Текст

### Факты, сверенные по исходникам (androidx-main, compose/material3, 2026-11-29)

| Факт | Файл |
|---|---|
| Шкала скруглений: extraSmall 4, small 8, medium 12, large 16, largeIncreased 20, extraLarge 28, extraLargeIncreased 32, extraExtraLarge 48 dp, full. Новые в M3E — три «Increased/ExtraExtra» | `tokens/ShapeTokens.kt`, `Shapes.kt` |
| Пружины standard: spatial damping 0.9, stiffness 700 / 1400 / 300; effects damping 1.0, 1600 / 3800 / 800 | `tokens/StandardMotionTokens.kt` |
| Пружины expressive: spatial damping 0.8 / 0.6 (fast) / 0.8, stiffness 380 / 800 / 200; effects те же, что у standard | `tokens/ExpressiveMotionTokens.kt` |
| 15 emphasized-стилей, размер как у базового, начертание на ступень жирнее (Regular→Medium, Medium→Bold) | `Typography.kt`, `tokens/TypeScaleTokens.kt` |
| `expressiveLightColorScheme()` = `lightColorScheme` с on*Container на тоне 30 вместо 10; контейнеры остаются на тоне 90; для тёмной темы — обычная `darkColorScheme` | `ColorScheme.kt`, `tokens/ColorLightTokens.kt` |
| `MaterialExpressiveTheme` по умолчанию: `expressiveLightColorScheme()`, `MotionScheme.expressive()`, `Shapes()`, `Typography()` (TODO в коде: expressive-типографики по умолчанию ещё нет) | `MaterialTheme.kt` |
| `ToggleButtonSize`: ExtraSmall 32, Small 40 (по умолчанию), Medium 56, Large 96, ExtraLarge 136 dp; `ToggleButtonShapes(shape, pressedShape, checkedShape)` | `ToggleButton.kt`, `tokens/Button*Tokens.kt` |
| `MaterialShapes`: 35 форм, `toShape()` / `toPath()` под `@ExperimentalMaterial3ExpressiveApi` | `MaterialShapes.kt` |
| `LoadingIndicator`, `ContainedLoadingIndicator` под `@ExperimentalMaterial3ExpressiveApi` | `LoadingIndicator.kt` |
| `vibrantFloatingToolbarColors()` | `FloatingToolbar.kt` |

Вывод: H3 «Corner radius scale» остаётся (источник найден). Картинка 6 по-прежнему снята, план картинок не меняю.

### Части текста

| Часть | Разделы | Статус |
|---|---|---|
| 1 | frontmatter, вступление, What is, What changed, Shape (+2 H3), Color | утверждена автором |
| 2 | Typography, Motion (+H3), 4 H2 компонентов | утверждена автором |
| 3 | Where to spend, Where it hurts, Compose, Web и Canvas | утверждена автором |
| 4 | Migration, Accessibility, Anti-patterns, Checklist, FAQ, faq во frontmatter | утверждена автором |

Часть 3, сверка: `ButtonGroupDefaults.ConnectedSpaceBetween` и `connectedLeading/Middle/TrailingButtonShapes()` (`ButtonGroup.kt`), сигнатура `ToggleButton(checked, onCheckedChange, …, shapes)` (`ToggleButton.kt`), `MaterialShapes.Cookie9Sided` и `toShape()` под opt-in (`MaterialShapes.kt`), `MotionScheme.standard()` / `expressive()` (`MotionScheme.kt`). Цвета в примере темы — baseline-пурпур Material (тоны 40 / 90 / 30). Объём части 3 — 1341 слово при плане 1700 (Compose 498 из 700): ужал, чтобы не повторять раздел Motion.

Часть 4, сверка: Slider break и revert для high-contrast — release notes 1.5.0 (`/tmp/rel.txt`); `Role.RadioButton` у connected group — `samples/ButtonGroupSamples.kt`; `ToggleButton` → `Surface(checked…)` с `minimumInteractiveComponentSize()` (`ToggleButton.kt`, `Surface.kt`). FAQ — 7 вопросов, дублируется в поле `faq:` (JSON-LD строит `buildFaqJsonLd`). Внешних ссылок 3 из 3 (третья — WCAG). `readingTimeText` — в гейте 4 по итоговому числу слов.

Гейт 2 закрыт автором 2026-11-29: все 4 части утверждены, 5714 слов в теле.

## Гейт 3. Картинки

### Якорь Minimalist (2026-11-29)

Лежит в `plans/m3e-guide/prompts.json` (поле `anchor`) и подставляется перед каждым промптом скриптом `plans/m3e-guide/gen.mjs`. Параметры: `nano-banana-2-1`, `style_preset: Minimalist`, 2K, PNG. Палитра из 6 HEX: #FBFAFF фон, #19181B контуры и текст, #7C4DFF единственный акцент, #EBE0FF и #39198F вторичные заливки, #ADADAD для неактивного и «до», #FFFFFF поверхности. Прямые запреты: декоративный мусор, люди, логотипы, градиенты, текстуры. Отдельная строка запрещает пресету обесцвечивать фиолетовый.

### Пилот, позиции 3 и 5 (6 генераций, $0.84)

Замер пикселей: акцент #7446FF / #7C4FFB / #7E54FA при цели #7C4DFF, фон #F7F6FE при цели #FBFAFF, лавандовый #E7DEFD при цели #EBE0FF. Риск обесцвечивания из теста гейта 0 снят: якорь перебивает пресет.

| Кандидат | Оценка | Замечание |
|---|---|---|
| 03-A схема | сильный | M3 / M3E, три ряда со стрелками; в карточке плейсхолдер «Title title» |
| 03-B метафора | слабый для раздела | квадрат → «печенька» со следом, раздел о сравнении систем не раскрывает |
| 03-C интерфейс | сильный | два телефона STANDARD / EXPRESSIVE; на экранах тексты-заглушки («Song Song», «Artist Ae») |
| 05-A схема | сильный | 4 кадра 0–100 %, круг → скруглённый квадрат → cookie → pill |
| 05-B метафора | слабый | стопка из 4 фигур, серый круг вне логики, морфинг не читается |
| 05-C интерфейс | сильный | rest / pressed / checked / released, совпадает с текстом раздела (round → pressed → square при checked) |

Вывод: схемы (A) и интерфейсы (C) получаются стабильно, у метафор (B) обе попытки слабые. Текст на картинках модель пишет без опечаток, но заполняет макеты бессмысленными заглушками.

### Решения автора по пилоту (2026-11-29)

1. Позиция 3: выбран **03-A**.
2. picker.html отменён. Вместо него выбор идёт в самой статье: режим `?review` в `npm run dev` (переключатель A/B/C/R на месте картинки, клавиши 1/2/3/R/J/K, localStorage, кнопка «Скопировать выбор»).
3. Батч 20 позиций с правками промптов: в A и C реальные короткие тексты вместо заглушек, B — один предмет и одно действие.

### Переделка графики, v2 (2026-11-29, по замечанию автора)

Причина провала v1: якорь задавал нашу брендовую палитру и Minimalist, а не язык Material 3 Expressive. Результат читался как flat design 2012 года на Roboto.

Решения:
- Модель `seedream-v5-5` (ByteDance Seedream 5.5), `style_preset: Advertising`, 2K, $0.051 за кадр. Ограничение модели: из форматов только 1:1, 3:2, 4:3, 16:9, 21:9, 9:16, 2:3, 3:4. Прежний 4:5 недоступен, заменён на 3:4.
- Фон всех картинок в теле статьи — чистый белый `#FFFFFF`.
- Палитра — официальные роли M3, не брендовая. Акцент `#7C4DFF` разрешён максимум на одном элементе в кадре.
- Шрифт — Roboto Flex и реальная шкала M3.
- Три style lock, каждый проверяется на одной композиции (мозаика компонентов M3E):
  - A — плоский вектор в духе официального стайлгайда, глубина только за счёт тональных заливок;
  - B — мягкий матовый 3D-клей в духе промо Material You;
  - C — глянцевый студийный рендер с жёстким светом.
- Скрипт v2: `plans/m3e-guide/v2/gen.mjs`, промпты `plans/m3e-guide/v2/prompts.json`.

Выбор автора принят (2026-11-30): 01:B 02:C 03:A 04:C 05:B 07:C 08:C 09:A 10:B 11:A 12:C 13:A 14:A 15:A 16:A 17:A 18:C 19:B 20:C 21:A 22:C 23:C.

Файлы собраны из `plans/m3e-guide/v2/candidates/`: обложка `public/blog/covers/material-3-expressive-guide.webp` и thumb 800px рядом, тело `public/blog/assets/material-3-expressive-guide/img-1…img-21.webp`, q80. Соответствие проверено попиксельно: все 21 кадр совпадают с выбором.

Временный режим ревью удалён: `components/blog/review/`, `public/_review/`, точки подключения в `MDXImage.tsx` и `BlogPostLayout.tsx`, строка в `.gitignore`. Продакшен-рендер картинок вернулся к исходному.

Итог v2: 65 кадров (2 обложки A и B плюс 63 кадра тела), 0 ошибок, $3.315, с пилотом $3.468.

Три ошибки сборки промпта, найденные на первых прогонах и исправленные:
1. Композиция обложки подставлялась в каждый кадр, поэтому модель рисовала мозаику вместо сцены. Теперь она идёт только при флаге `cover`.
2. Служебная шапка промпта и слово FLOAT печатались на самой картинке. Шапка убрана, маркеры раскладки из текста промптов удалены.
3. Описание стиля через «design system documentation page» вызывало редакционную обвязку: заголовок документа, подвал, полосу тегов. Добавлен явный запрет обвязки в `serverRules`.

Обтекания. Причина дырок не в картинках, а в CSS: плавающий блок 40% ширины при формате 2:3 даёт высоту около 590 px, а абзац рядом занимает 80–140 px. Обходят float только H2, поэтому под обтеканием остаются пустоты, а блок кода или таблица после картинки начинаются с новой строки и рвут колонку. Решение: обтекание оставлено только у 4 позиций с длинной прозой (02, 14, 17, 19), все они переведены на 21:9, где высота кадра около 165 px и совпадает с текстом. Остальные 17 позиций идут на всю ширину, разрыв там невозможен. `mdx-components.tsx` теперь читает первый токен маркера, поэтому `"float 21:9"` работает как обтекание, а не как подпись.

### Режим ревью v2 (2026-11-30, рабочий)

Восстановлен по просьбе автора: сравнивать варианты нужно внутри статьи, не уходя в папку с кандидатами.

Как включить:
- `npx next dev` (обязательно dev, в `next build` файлы не попадают).
- Открыть `/blog/material-3-expressive-guide?review`.
- Под каждой картинкой стоят кнопки A B C, точка рядом с буквой означает вариант, который сейчас лежит в статье. Точка при наведении на кадр не нужна, всё видно сразу под ним.
- Кнопка `Выбор картинок` в правом нижнем углу открывает список всех 15 позиций плюс обложку, позволяет выбрать оттуда и скопировать итоговый список одной кнопкой.
- Обложка (поз. 01) переключается прямо в hero: `сейчас` (текущий файл), `v2-A`, `v1-A`, `v1-B`, `v1-C`. Новых обложек v5 нет, выбирать можно только из того, что уже сгенерировано.
- Выбор запоминается в `localStorage` и переживает перезагрузку. Кнопка `Сбросить к тому, что в статье` возвращает исходное.

Устройство:
- `components/blog/review/m3e-review.ts` — манифест: номер `img-N` → позиция плана и текущий вариант; отдельно `M3E_COVER`.
- `components/blog/review/useReviewMode.ts` — флаг режима. Читается в браузере (`window.location.search`), потому что статья статически сгенерирована и сервер строку запроса не видит. Аварийный флаг `NEXT_PUBLIC_M3E_REVIEW_FORCE=1` в `.env.local` включает режим без `?review`.
- `components/blog/review/ImageReview.tsx` — переключатель в слоте картинки, сохраняет выбор и рассылает событие.
- `components/blog/review/CoverReview.tsx` — то же для обложки, в той же рамке hero.
- `components/blog/review/ReviewPanel.tsx` — плавающая панель, ссылки-переходы к позициям, копирование списка.
- `components/blog/review/store.ts` — `localStorage`, ключ `m3e-review-selection`.
- Все четыре точки подключения (`MDXImage`, `BlogHero`, `BlogPostLayout`, `m3e-review.ts`) закрыты статически известным `NODE_ENV !== "production"`, поэтому в прод-сборке нет ни одного упоминания `_review/m3e` (проверено `grep` по `.next/static`).

Проверено Playwright на живой странице: 15 встроенных пикеров, обложка, панель с 15 строками, переключение меняет `src`, `localStorage` пишется, после `reload` выбор сохраняется, на URL без `?review` пикеров и панели нет, обложка идёт через `/_next/image`.

Зачистка выполнена 2026-11-30 после финального отбора автора. Удалены `components/blog/review/`, `public/_review/`, строка `public/_review/` из `.gitignore` и все блоки в `MDXImage.tsx`, `BlogHero.tsx`, `BlogPostLayout.tsx` (импорты, `next/dynamic`, флаг режима, ветки рендера). Исходники шести модулей сохранены архивом в `plans/m3e-guide/v5/review-src/` на случай, если режим понадобится снова.

Проверка после зачистки: `npx tsc --noEmit` — 0 ошибок; `npx next build` — собрано успешно; `grep` по `.next/static` на `ImageReview|CoverReview|ReviewPanel|m3e-review|useReviewMode|_review/m3e` — 0 совпадений; `grep` по `components pages lib hooks styles` — 0 совпадений; чекер статьи: 21 картинка, 6 полных плюс 15 с суффиксом `-r2`, 0 битых.

### Батч и режим ревью v1 (архив, 2026-11-29)

Батч: 60 генераций, 60 ok, 0 FAIL, $8.40. Вместе с пилотом 66 кандидатов, $9.24 (ровно бюджет гейта 1). Конвертация `plans/m3e-guide/to-review.mjs` → `public/_review/m3e/NN-X.webp`, q80, полный 2K, 2.7 МБ; папка в `.gitignore`.

Режим `?review` (только `next dev`):
- `components/blog/review/m3e-review.ts` — манифест: позиция → итоговый путь в MDX (`img-1…img-21`) и обложка (позиция 01); пресет 03 = A.
- `components/blog/review/ImageReview.tsx` — переключатель на месте картинки и панель со счётчиком. Подключается через `next/dynamic` под условием `NODE_ENV !== "production"`, поэтому в прод-сборку не попадает.
- `MDXImage.tsx` и `BlogPostLayout.tsx` — по одной точке подключения; без `?review` рендер не меняется.

В MDX вставлены 21 картинка: 14 с обтеканием, 7 на всю ширину. Нумерация файлов `img-N` идёт по порядку в тексте, позиция плана → `img-N` в манифесте. Обложка (позиция 01) выбирается в блоке над текстом статьи.

После выбора: удалить `components/blog/review/`, две точки подключения и `public/_review/`.

## Отчёт: один экран, шесть частей (2026-11-30)

### 1. Невозможное или удалённое

- **Trendshift** — не подтвердился: `/repositories` отдал 404, страницы со списком дня нет. Фраза «first place among GitHub repositories of the day on Trendshift» удалена из тела. Звёзды оставлены и подкреплены ссылкой на репозиторий (10 990 на 30 ноября).
- **Figma-кит Material 3 Expressive** — Figma Community отдал 403/202 (Cloudflare), состав кита не проверить. Раздел про Figma написан по README и репозиторию Material Theme Builder, без описания содержимого кита.
- **m3.material.io** — страницы отдают JS-оболочку без текста, первоисточник разметки недоступен. Всё, что ссылалось на него как на текст, заменено на исходники AOSP и документацию Android.
- Предложенная замена вместо Trendshift: строка про звёзды уже есть, отдельной цифры не нужно.

### 2. Фактчек

| Проверено | Итог |
|---|---|
| Групп компонентов в release notes | 11, заголовки пересчитаны по разделу `New Material Design 3 Components` |
| Стабильное и экспериментальное в 1.5.0 | прочитан блок `Remaining experimental APIs`, 5 позиций |
| `ExpandedRatio` | 0.15f, `ButtonGroup.kt` |
| Четыре роли тона 30 | `expressiveLightColorScheme()`, `ColorScheme.kt` 1174–1181 |
| Контраст тон 30 на тон 90 | 7.23 / 7.19 / 7.20 / 7.17 : 1, посчитано по hex из `PaletteTokens.kt` |
| Размеры кнопок | 32 / 40 / 56 / 96 / 136 dp, токены `ButtonXSmall…XLarge` |
| Пружины | standard 0.9 / 0.9 / 0.9, expressive 0.6 / 0.8 / 0.8, effects 1.0 у обеих |
| `ANIMATOR_DURATION_SCALE` | читается в `WindowRecomposer.android.kt` через `ContentObserver` |
| Material Web | maintenance с июня 2024, обсуждение #5642; v2.5.0 вышла 14 июля 2026 |
| MUI | цитата с `mui.com/material-ui/getting-started/`: «Material UI supports Material Design 2» |
| M3E Canvas | MIT, 10 990 звёзд, репозиторий `lnkiai/m3e-canvas` |
| Material You / Material X | 2600+ и 1100+ компонентов по `data/` |
| `selectableGroup()` | существует в foundation selection |
| Удалено без источника | Trendshift; фраза про отсутствие веб-аналогов у Compose (в Material Web есть `labs` с expressive-компонентами) |

### 3. Самопроверка файла

| Метрика | Значение | Порог |
|---|---|---|
| Слов в теле | 6960 | — |
| Em-dash | 0 | ≤ 2 |
| Двоеточий в H2/H3 | 0 | 0 |
| Длина title / metaTitle | 64 | ≤ 65 |
| Длина description | 154 | 130–160 |
| Длина cardDescription | 136 | — |
| Вопросов в FAQ | 7, ответы 41–50 слов, обе копии совпадают | 40–55 |
| Alt длиннее 125 | 0 из 20 | 0 |
| `colour` / битые символы | 0 / 0 | 0 |
| Стрелочные списки | 13 стрелок, все через пустую строку | 0 склеек |
| Трихолоны | 2 настоящих, остальные совпадения — перечисления объектов | ≤ 2 |
| Запрещённые конструкции | 0 | 0 |
| `tsc --noEmit` | 0 ошибок | 0 |
| `next build` | собрано, статические страницы на месте | ok |
| `check_images.js` | 1855 проверено, 2 отсутствуют — обе старые, не из этой статьи | 0 новых |

`readingTimeText` = `"35 min read"` — совпадает с автоподсчётом (6960 / 200 = 34.8), поэтому ручное значение ничего не искажает.

### 4. Картинки: смежность и форматы

Раскладка и замеры — в `images.md`, раздел «Правка по брифу от 30 ноября». Кратко: кадров 1:1, 4:5 и 2:3 в статье не было ни одного, шесть кадров были 21:9, три из них обтекаемые при ширине 288 px. Формат новой раскладки выбран по числу слов до ближайшего блока: 1:1 при 100 словах, 4:5 при 130, 2:3 при 160. Двух обтекаемых подряд нет — между ними всегда текст, таблица, код или кадр во всю ширину. Кадр `img-17-r2`, который рисовал интерфейс настоящего продукта, удалён: вместо него плейсхолдер под скриншот автора.

### 5. Генерации и перегенерации

Текстовая правка: 0 генераций.
План графики: 10 позиций под перегенерацию и 10 кадров без изменений (из них 5 только переименовать, 1 заменить скриншотом автора). Генераций ещё не было — жду подтверждения.

### 6. Что осталось автору

1. Подтвердить 10 × 3 = 30 кадров, $0.051 за кадр, примерно $1.53.
2. Дать скриншот M3E Canvas для позиции 17 (`m3e-canvas-editor-screenshot.webp`), иначе там останется плейсхолдер.
3. После генерации: выбрать по одному кадру на позицию, переименовать по схеме из `images.md`, удалить заменённые файлы после переноса ссылок.

## Проход 3: отчёт (2026-11-30)

1. **Невыполнимое или требующее решения.** §3.2 брифа обрывается на фразе «Сейчас обтекаемых три. Этого достаточно», поэтому четвёртый пункт второго абзаца не выполнен: у него нет текста. Предложение: оставить три обтекаемых как есть (поз. 1, 4, 12) и не добавлять четвёртое. Второй пункт — позиция 17 (скриншот M3E Canvas) по-прежнему ждёт настоящий кадр от автора; вместо подделки в веб-раздел поставлена обложка бесплатного ресурса `freebie-m3e-canvas.webp` под именем `m3e-canvas-editor.webp`, и её alt честно описывает редактор, а не выдуманный интерфейс.
2. **§1 факты.** Блок Motion переписан: `WindowRecomposer` читает шкалу через [`getAnimationScaleFlowFor`](https://github.com/androidx/androidx/blob/androidx-main/compose/ui/ui/src/androidMain/kotlin/androidx/compose/ui/platform/WindowRecomposer.android.kt), значение ниже 1 укорачивает анимации, отдельного Android-сигнала «меньше движения» нет (есть шкала и `ValueAnimator.areAnimatorsEnabled()`, который гасится и battery saver). Старый пример кода, абзац «Two things break a naive version» и утверждение «below 1 slows them down» удалены; вместо них появился тумблер «Calmer motion» на `MotionScheme.standard()`. Тон 30 теперь пояснён как значение из `expressiveLightColorScheme()`, а не из обычной `lightColorScheme()`. WCAG: 7.2:1 проходит 4.5:1 по SC 1.4.3 (AA) и 7:1 по SC 1.4.6 (AAA), ссылки на обе страницы Understanding стоят и в Color, и в Accessibility. Веб: официальной стабильной библиотеки нет, но Material Web 2.5.0 несёт экспериментальные expressive-компоненты в папке `labs`, ссылка на release notes вставлена, FAQ ❹ в теле и во frontmatter совпадают. Отличие toggle button от switch изложено как «настройка против состояния инструмента».
3. **§2 правила.** Frontmatter правился только скриптом: title 64, metaTitle 64, description 154, cardDescription 109 и уже в два члена, FAQ без `[`, `](` и бэктиков, U+FFFD нет, двоеточий в title нет. В собранном HTML FAQPage из 7 вопросов: ни одной скобки, ни одной ссылки, ни одного бэктика в ответах. H2 переименован в «M3E on the web, in Figma and in M3E Canvas», якорь обновлён; все четыре якоря таблицы решений найдены в HTML по два раза. `Material3 1.5.0` заменено на `material3` 1.5.0. Лишняя пустая строка под веб-H2 убрана. FAQ ❻ в теле ведёт на репозиторий.
4. **Трихолоны.** Уместных перечислений 9, реальных трихолонов 2. Оставлены «chips, a switch and a slider» в описании обложки и «split buttons, button groups and the wavy progress indicators» в двух местах про стабильные API. Убраны «no account, no server and nothing to install» (дважды) и «color, shape and motion tokens» в alt картинки.
5. **Картинки.** 14 файлов получили смысловые имена, три обтекаемых пересобраны в 864 px с новыми именами (151→46, 190→61, 265→120 КБ), старые удалены, `img-17-r2` удалён как неиспользуемый. В веб-раздел добавлена обложка `m3e-canvas-editor.webp` (1600x919, 41 КБ) с alt «The M3E Canvas editor with one phone screen and the theme panel open». Нужен скриншот 1440x810 от автора, чтобы заменить обложку ресурса на настоящий кадр редактора.
6. **Самопроверка.** Слов в теле 7108, em-dash 0, двоеточий в H2/H3 0, title 64, description 154. `readingTimeText` пересчитан скриптом: 35.55 минуты, в тексте 7111 слов, стоит «36 min read». `check_images.js`: 1855 картинок, 2 пропуска — оба старые и к этой статье не относятся. `npm run thumbs:blog`: 240 превью на месте, пересборка не потребовалась. `tsc --noEmit` чист, `next build` проходит.
7. **Раскладка.** 1440 и 390: 21 картинка, 0 битых, три обтекания 393 и 355 px по ширине, наложений на шесть таблиц и семь блоков кода нет, горизонтального переполнения нет, ошибок в консоли нет.
8. **Git.** Изменения лежат локально и не закоммичены. Готово к двум коммитам — отдельно текст (`content/blog`, `components/blog/review`, `plans/m3e-guide`) и отдельно картинки (`public/blog/assets`, `public/blog/covers`); push только по команде.
