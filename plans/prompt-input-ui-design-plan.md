# План: prompt input UI design (гейт 1)

Статус: ждёт подтверждения автора. Промпты картинок (гейт 2) и текст (гейт 3) не начаты.

Файл статьи: `content/blog/prompt-input-ui-design.mdx`
Тип поста: Type A, компонентный гайд. Эталон по структуре: `steps-ui-design`. Эталон по голосу: `ai-chat-interface-ui-design`.
Длины title и description посчитаны скриптом (python `len`). Перед записью во frontmatter их ещё раз проверит команда самопроверки.

---

## 0. Лимиты в пять строк (AGENTS.md и три скилла)

1. Em-dash: не больше 2 на весь файл, включая frontmatter, заголовки и FAQ. План: 0.
2. Трихолонов не больше 2. Перечни реальных объектов (кнопки поля, продукты, форматы файлов) считаю отдельно как «перечисления», в отчёте две цифры.
3. Запрещены «Not X, but Y», любое предложение с «Not», «It's not just», «Whether you're», «From X to Y» как шаблон. Также запрещены банклише из скилла, However/Moreover в начале абзаца, blockquote и сырой JSON-LD.
4. Title и metaTitle без «:», sentence case, без суффикса бренда. В бриф заложено 50–65 символов, в seo-скилле 60–65. Двоеточий нет и в H2/H3.
5. Description 130–160 символов: первая фраза о пользе, вторая об артефактах. Факты не выдумываю. Всё, что не подтверждено документацией, помечено «наблюдение» или `[FACT NEEDED]`.

---

## 1. Выгрузки GSC: что есть и чего не хватает

Папка: `plans/gsc-prompt-inputs/` (с «s» на конце, в ответе было без неё). 10 архивов, период 3 месяца по 2026-12-09.

| № | Что в архиве | Годится |
|---|---|---|
| без номера | Весь сайт, фильтр запроса `+prompt`, 39 запросов | Почти весь шум (clean your tv prompt, looksmax). Тематический запрос один |
| (1), (2) | ai-chat-interface-ui-design, в (2) сравнение периодов | Да, основной источник |
| (3), (4) | ai-agent-ui-design-patterns | Да |
| (5), (6) | input-ui-design | Да |
| (7) | command-palette-ui-design-guide | Да |
| (8), (9) | Длинные запросы, regex `+(\S+\s+){6,}\S+$`, 1 930 строк | Да. (9) побайтово совпадает с (8) |

☛ **Пробел.** Выгрузок №1 и №2 из моего списка нет. Это тематический regex по всему сайту (prompt input, chat input, chat box, composer, text box ai) и фильтр chat|prompt|ai. Вместо них выгружен `+prompt`, он ловит только запросы со словом prompt. Последствие: запросы про chat box и composer, которые попадают на страницы вне четырёх выгруженных, я не вижу. Расчёт ниже построен на постраничных выгрузках. Если нужна точность, нужна одна выгрузка: «Поиск → Запросы → фильтр по регулярному выражению `(prompt|chat|composer|text ?box).*(input|box|field|bar|ui|design)`», период 3 месяца. Без неё продолжаю на имеющихся данных.

### Сводка спроса

Спрос на тему на сайте маленький: около 160 тематических показов за 3 месяца, все на ai-chat. Значит, трафик придётся набирать снаружи (Google по новым формулировкам и ИИ-ассистенты). Формулировки с «box» встречаются примерно в 3 раза чаще, чем «composer».

| Запрос | Страница | Показы сейчас | Показы прошлые 3 мес. | Позиция |
|---|---|---|---|---|
| ai chat box ui design | ai-chat | 62 | 0 | 11,45 |
| ai chat box design | ai-chat | 35 | 1 | 10,4 |
| chat input ui | ai-chat | 21 | 3 | 8,29 |
| ai chat box ui | ai-chat | 12 | 4 | 10,5 |
| ai chatbox design | ai-chat | 10 | 0 | 5,8 |
| chat input design | ai-chat | 9 | 2 | 6,89 |
| chat composer ui | ai-chat | 5 | 1 | 5,0 |
| ai chat input ui | ai-chat | 4 | – | 8 |
| floating composer feature messaging ui expansion motion visual styling | ai-chat | 2 | – | 7 |
| chat box ui | ai-chat | 2 | – | 17 |
| ai chat input | ai-chat | 1 | – | 10 |
| who designs ai flows with prompting, confirmation, error recovery, undo, and human handoff? | ai-agent | 12 | – | 7,25 |
| text box ui design | input-ui | 11 | – | 5,36 |
| textbox ui design | input-ui | 10 | – | 3,4 |
| text box ui | input-ui | 4 | – | – |

Длинные запросы (8), которые относятся к теме косвенно: «best practices for displaying document previews in a chat interface,» (195 показов, поз. 8,97, раньше 2 776), «what are the design and ux guidelines to make my chatgpt app feel native to chatgpt s conversation interface» (29, поз. 16,41), «ai writing tool side-by-side chat editor ux patterns» (23, поз. 8,43). Первый запрос касается превью вложений, он даёт вопрос в FAQ и абзац в разделе о вложениях.

Устройства на ai-chat: ПК 14 854, мобильные 3 259 (было 1 883), планшет 111. Мобильные показы почти удвоились, поэтому мобильный раздел оставляю, но короткий, со ссылкой.

---

## 2. Справочник фактов по продуктам

Все страницы открыты и прочитаны 2026-12-09. «Документация» означает, что факт есть в help-центре или docs продукта. «Наблюдение» означает, что источника нет и в тексте это будет подано как наблюдение автора.

### ChatGPT

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| Вход во вложения на вебе | plus icon (+) в message box, затем «Add photos & files» | help.openai.com/en/articles/8555545-file-uploads-faq | Документация |
| Лимит документа | 512 MB на файл, текст до 2 million tokens на файл | там же | Документация |
| Таблицы, CSV | около 50 MB | там же | Документация |
| Картинки | 20 MB на картинку | там же | Документация |
| Частота | до 80 файлов за 3 часа, на Free 3 загрузки в день | там же | Документация |
| Текст ошибки лимита | «upload limit reached», иногда со временем повтора | там же | Документация |
| Mac, чат-бар | Option + Space, отправка Return или send arrow; в + меню «Upload File», «Upload Photo», «Take Photo», «Take Screenshot» | help.openai.com/en/articles/9295241 | Документация |
| Deep research | «Deep research» в tools menu (+) в prompt window; счётчик оставшихся задач, сброс раз в 30 дней | help.openai.com/en/articles/10500283 | Документация |
| Temporary Chat | включается через имя модели в новом чате | help.openai.com/en/articles/8914046 | Документация |
| Enter отправляет, Shift+Enter перенос на вебе | — | статья про шорткаты отдаёт 404 | Наблюдение |

### Claude

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| Вложения | «+» в левом нижнем углу chat box, затем «Add files or photos»; drag and drop; вставка картинок из буфера | support.claude.com/en/articles/8241126 | Документация |
| iOS / Android | «+» → «Camera», «Photos», «Files» | там же | Документация |
| Лимиты | 500MB на файл, до 20 файлов в чате, картинки до 8000x8000 px, PDF до 1000 страниц (визуальный анализ до 100) | там же | Документация |
| Текст ошибки | «Uploaded file is too large» | там же | Документация |
| Research | «+» внизу слева → «Research», на мобильном под «More»; синий индикатор внизу окна | support.claude.com/en/articles/11088861 | Документация |
| Web search | «+» → «Web search», отмечается галочкой | support.claude.com/en/articles/10684626 | Документация |
| Контекст | до 1M токенов у новых моделей, у других 500K или 200K; автоматическое сжатие ранних сообщений у лимита | support.claude.com/en/articles/11647753 | Документация |
| Лимиты использования | пятичасовой лимит плюс недельные | там же | Документация |
| Диктовка | иконка микрофона справа в chat input; стрелка отправляет, «X» отменяет | support.claude.com/en/articles/10065434 | Документация |
| Голос | sound wave icon справа внизу, кнопка «Stop» | support.claude.com/en/articles/11101966 | Документация |

### Gemini

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| Вложения | «Add files» → «Upload Files», «Add from Drive», «More Uploads» → «Import Code» | support.google.com/gemini/answer/14903178 | Документация |
| Лимиты | до 10 файлов в промпте; видео до 2 GB, остальное до 100 MB; код до 5,000 файлов и 100 MB | там же | Документация |
| Deep Research | «Add Files» → «Deep Research», затем «Edit plan» и «Start research»; показывает, сколько запросов осталось | support.google.com/gemini/answer/15719111 | Документация |

### Perplexity

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| Вложения | кнопка «+ Attach» в search bar, drag and drop файлов и папок, лимит 40 MB | perplexity.ai/help-center/en/articles/10354807 | Документация |
| Лимит загрузок | недельная квота, по исчерпании pop-up | там же | Документация |
| Режимы | отдельного переключателя Pro больше нет; меню модели по умолчанию «Best»; «Deep Research» в меню (+) | perplexity.ai/help-center/en/articles/10352903 | Документация |
| Focus mode | убран из search bar | там же | Документация |

### Grok Build (бывший Cursor)

☛ cursor.com/docs редиректит на docs.grok.com/build, в changelog баннер «Cursor is now Grok Build» (запись от 7 декабря 2026). В тексте пишу «Grok Build (formerly Cursor)» при первом упоминании.

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| @-упоминания | `@auth.ts`, `@src/components/`, `@Terminals`, `@Chats`, `@Branch (Diff with Main)`, `@Browser` | docs.grok.com/build/agents-window/agent/prompting (обновлено 23.11.2026) | Документация |
| Скиллы | `/` вызывает skill; Enter прикрепляет к одному сообщению; Option+Enter делает его Custom Mode | там же | Документация |
| Картинки | drag and drop или Cmd+V / Ctrl+V | там же | Документация |
| Context ring | рядом с полем; трей: System prompt, Tools, Rules, Skills, MCP, Subagents, Summarized conversation, Conversation | там же | Документация |
| Модель | dropdown вверху chat input; Cmd / переключает модели | там же | Документация |
| Диктовка | иконка микрофона, Cmd Shift Space в IDE | там же | Документация |

☛ В `ai-chat-interface-ui-design` (строка 140) написано, что Cursor отправляет по `Cmd+Enter`. В свежей документации Grok Build этого нет, страница шорткатов отдаёт 404. Пост не трогаю, сообщаю: возможно, строка устарела.

### GitHub Copilot Chat

| Свойство | Точное значение | Источник | Статус |
|---|---|---|---|
| Название поля | «chat prompt box» | docs.github.com/en/copilot/reference/cheat-sheet | Документация |
| Синтаксис | `/` slash commands (/explain, /fix, /fixTestFailure); `@` chat participants; `#` chat variables (#file, #codebase) | там же | Документация |

### Исключён

v0: документация не описывает поле (Text Prompting, Choosing models без деталей интерфейса). Из таблицы убран, в тексте не используется.

### Веб-стандарты для кода

| Факт | Источник | Статус |
|---|---|---|
| `field-sizing: content`: Baseline 2026, newly available since June 2026. textarea растёт по высоте до ограничения, потом появляется прокрутка; `rows` не действует; работает с `min-height`/`max-height` | developer.mozilla.org/en-US/docs/Web/CSS/field-sizing | Документация |
| `KeyboardEvent.isComposing`: true между compositionstart и compositionend; помечен Limited availability | developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing | Документация. Поэтому в коде будет запасная проверка `keyCode === 229` |
| WCAG 2.2, 4.1.3 Status messages | w3.org/WAI/WCAG22/Understanding/status-messages.html | 200 OK |
| WCAG 2.2, 2.5.8 Target size (minimum) | w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 200 OK |

---

## 3. Карта интентов и расчёт объёма

Правило из брифа: простой интент 150–250 слов, сложный 300–500, плюс 10% на вступление и финал.

| № | Интент | Тип | Слов | Опора в данных |
|---|---|---|---|---|
| 1 | Что такое prompt input и чем он отличается от обычного поля | простой | 200 | chat input ui (21), ai chat box ui (12) |
| 2 | Анатомия: поле, вложения, контекст, режимы, модель, отправка/стоп | сложный | 400 | ai chat box ui design (62), chat composer ui (5) |
| 3 | Высота: auto-grow, потолок, прокрутка, код `field-sizing` с fallback | сложный | 300 | chat input design (9), floating composer…expansion (2) |
| 4 | Enter, Shift+Enter и IME, код с `isComposing` | сложный | 350 | ai chat input (1), интент из брифа |
| 5 | Вложения: точки входа, превью, лимиты шести продуктов (таблица) | сложный | 400 | document previews in a chat interface (195) |
| 6 | Контекст в поле: @-упоминания, `/`, `#`, индикатор контекста | сложный | 300 | — (спрос внешний), пересечение с ai-agent решено ниже |
| 7 | Режимы и модель: + меню, Deep Research, Web search, выбор модели | сложный | 300 | — (спрос внешний) |
| 8 | Состояния поля, 8 штук | сложный | 450 | ai chat box design (35), ai chatbox design (10) |
| 9 | Долгий процесс: Stop, статус для скринридера, код `aria-live` | сложный | 300 | интент из брифа |
| 10 | Голос и диктовка | простой | 150 | — |
| 11 | Мобильный prompt input (коротко, со ссылкой на ai-chat) | простой | 150 | мобильные показы 1 883 → 3 259 |
| 12 | Анти-паттерны | простой | 250 | — |
| 13 | Чек-лист перед запуском | простой | 200 | эталон steps-ui-design |
| | **Итого разделы** | | **3 750** | |
| | Вступление и финал, +10% | | 375 | |
| | FAQ, 7 ответов по ~48 слов | | 336 | |
| | **Всего** | | **≈ 4 460** | Диапазон 3 200–4 600, запас 140 |

### Что ушло в FAQ (и почему)

Первый черновик карты давал 4 880 слов, это выше диапазона. Перенесено:

1. «Сколько символов показывать / счётчик токенов» → FAQ ❺. Счётчик символов уже разобран в input-ui-design (строки 137–147).
2. «Placeholder в поле» → FAQ ❸.
3. «Блокировать ли кнопку отправки на пустом поле» → FAQ ❹.
4. «Чем prompt input отличается от поиска» → FAQ ❻, со ссылкой на search-ui-design.
5. Отдельный раздел «Доступность» убран. Его содержимое разложено по разделам 4, 8 и 9 (код и состояния), вопрос про скринридеры ушёл в FAQ ❼.
6. «Floating или docked» убран из тела полностью: это есть в ai-chat (строки 248–250), в разделе 11 только ссылка.

---

## 4. Каннибализация: решения по каждому пересечению

| Пересечение | Где сейчас | Позиция | Решение |
|---|---|---|---|
| H3 «❻ Input composer» в ai-chat (строки 140–142) | ai-chat | chat input design 6,89; chat composer ui 5,0; ai chatbox design 5,8 | **новый гайд.** Раздел в ai-chat короткий (2 абзаца), не сокращаем. В конец добавляем одну ссылку на новый гайд. Риск: Google временно чередует две страницы по этим запросам. Объём маленький (24 показа), поэтому риск приемлемый |
| Stop button placement (ai-chat, 214–216) | ai-chat | — | **остаётся там, ставим ссылку.** В новом гайде Stop разобран как состояние поля и как статус для скринридера, про размещение в ленте одна фраза со ссылкой |
| Sticky composer, mobile, safe area (ai-chat, 71–74, 242–250, 450) | ai-chat | — | **остаётся там, ставим ссылку.** Раздел 11 нового гайда 150 слов про клавиатуру и вложения на телефоне, без повтора про safe area |
| Клавиатура и фокус (ai-chat, 314–318) | ai-chat | — | **новый гайд** уходит глубже (IME, код). В ai-chat ничего не меняем |
| Queued state, ошибки «Try again» (ai-chat, 166, 182) | ai-chat | — | **остаётся там, ставим ссылку.** Это состояния сообщения, а в новом гайде состояния поля |
| text box ui design, textbox ui design | input-ui | 5,36 и 3,4 | **остаётся там, ставим ссылку.** Это интент обычного поля. Новый гайд эти формулировки в title и H2 не использует |
| Messaging/Comment, auto-resizing (input-ui, 474–486) | input-ui | — | **остаётся там, ставим ссылку** из раздела 3 |
| Pattern 2 «Scope boundary chips» (ai-agent, 162) | ai-agent | — | **остаётся там, ставим ссылку** из раздела 6. В новом гайде только механика ввода `@`, без логики границ агента |
| Interrupt and redirect (ai-agent, 309) | ai-agent | — | **остаётся там, ставим ссылку** из раздела 9 |
| Command palettes for AI-native products (command-palette, 397–409) | command-palette | — | **остаётся там, ставим ссылку** из раздела 6 (меню `/`) |
| AI and natural-language search (search-ui, 309–321) | search-ui | — | **остаётся там, ставим ссылку** из FAQ ❻ |
| Composer Panel, Composer Attachments (agent-ui-vocabulary, 143–171) | vocabulary | — | **остаётся там, ставим ссылку** из раздела 2 |

Варианта «переносим и сокращаем там» нет ни в одном пересечении.

---

## 5. Структура H2/H3

Вступление (без H2): цитируемое определение в первом абзаце. Оно говорит, что это многострочное поле с вложениями и контекстом, которое запускает долгий останавливаемый процесс. Слова composer и chat input упоминаются по одному разу. Дальше TL;DR на 4–5 строк.

```
## What a prompt input is and why it needs its own rules
   Чем поле отличается от обычного input: многострочность, вложения, процесс, который надо остановить.

## Anatomy of a prompt input
   Шесть зон поля с примерами, какая зона где стоит у ChatGPT, Claude и Grok Build.
### Field, placeholder and the send button
   Что всегда видно и почему кнопка отправки превращается в Stop.
### Attachment, mode and model controls
   Где живут + меню и выбор модели, и почему всё прячется за одной кнопкой.

## How tall the field should grow
   Auto-grow до потолка, затем прокрутка, код на field-sizing с запасным вариантом на JS.

## Enter, Shift+Enter and typing in other scripts
   Какая клавиша отправляет, почему без isComposing ломается японский и китайский ввод, код.

## Attachments and context
   Три входа (кнопка, перетаскивание, вставка), превью вложения, таблица лимитов шести продуктов.
### Upload limits in six products
   Таблица: продукт, вход, размер файла, число файлов, текст ошибки.
### File previews inside the field
   Карточка вложения, прогресс загрузки, удаление, ответ на длинный запрос о превью документов.

## Mentions, commands and the context meter
   @ для файлов и источников, / для команд, # для переменных, индикатор заполнения контекста.

## Modes and model choice without clutter
   + меню с Deep Research и Web search, выбор модели и почему режим должен быть виден после выбора.

## States of a prompt input
   Восемь состояний поля с правилами для каждого.
### Default, focus and typing
   Пустое поле, фокус, ввод.
### Uploading, generating and stopped
   Загрузка вложения, идёт ответ (кнопка Stop), остановлено.
### Limit reached, error and disabled
   Исчерпан лимит, ошибка загрузки, недоступно, с реальными текстами ошибок.

## Long runs, the stop button and screen readers
   Как Stop заменяет Send, как объявлять статус через aria-live без спама, код.

## Voice and dictation
   Диктовка в поле и голосовой режим как два разных контрола, на примере Claude и Grok Build.

## Prompt input on mobile
   Что меняется на телефоне: + меню с камерой, клавиатура, ссылка на ai-chat про закрепление.

## Prompt input anti-patterns
   Шесть ошибок, каждая одной фразой с последствием.

## Prompt input ship checklist
   12 пунктов перед запуском.

## Frequently asked questions
   7 вопросов, ответы по 40–55 слов.
```

Проверено: 0 двоеточий в H2/H3, всё в sentence case. Заголовок «Enter, Shift+Enter and typing in other scripts» содержит перечисление клавиш, это не трихолон.

### Code (три блока, только рабочий код)

1. CSS `field-sizing: content` с `min-height`/`max-height` и `@supports not (field-sizing: content)` плюс 8 строк JS для старых браузеров (`style.height = "auto"; style.height = scrollHeight + "px"`).
2. JS `keydown`: `if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); submit(); }`.
3. HTML/JS: `<div role="status" aria-live="polite">`, текст «Generating response» в начале, «Response complete» или «Stopped» в конце, без объявления каждого токена. Ссылка на WCAG 2.2 4.1.3.

Перед гейтом 3 код проверяю в браузере на локальном HTML-файле.

### FAQ (7 вопросов, из длинных запросов и пробелов карты)

1. How tall should an AI chat input box be?
2. Should Enter send the message in a chat input?
3. What should the placeholder in a prompt box say?
4. Should the send button be disabled when the prompt is empty?
5. How do you show a character or token limit in a prompt input?
6. What is the difference between a prompt input and a search bar?
7. How do you make a chat input accessible to screen readers?

---

## 6. Title и description

### Title

| № | Вариант | Символов | Ключ | Хук |
|---|---|---|---|---|
| 1 (базовый) | Prompt input UI design, the most used field in AI products | 58 | prompt input ui design | любопытство, «most used field» |
| 2 | Prompt input UI design for AI chat boxes, with code that works | 62 | prompt input ui design + ai chat box (62+35+12 показов) | польза, рабочий код |
| 3 | AI chat input UI design, with states and limits from 6 products | 63 | ai chat input ui, chat input ui (21) | конкретика, «6 products» |

☛ Базовый вариант укладывается в бриф (50–65), но короче нормы seo-скилла (60–65). Рекомендую **вариант 2**. Он держит основной ключ и забирает формулировку «chat box», у которой самые частые показы на сайте. Вариант 1 тоже допустим, если сохранить формулировку брифа важнее.

Утверждение «the most used field» в варианте 1 нечем подтвердить. В тексте подаю его как мнение автора, без статистики.

### Description

| № | Вариант | Символов |
|---|---|---|
| 1 | Design the prompt input for an AI product. Anatomy, eight states, real upload limits from ChatGPT, Claude and Gemini, auto-grow code and a ship checklist. | 154 |
| 2 | The prompt box is where every AI session starts. Get its anatomy and states, file limits from six products, Enter and IME handling code and a checklist. | 152 |
| 3 | A chat input for AI tools has to grow, attach files and stop a running reply. See how six products do it, with accessible code and a pre-launch checklist. | 154 |

Двоеточий нет. Во всех трёх вторая фраза — перечень артефактов (это перечисление). Вариант 3 содержит в первой фразе тройку действий поля: это функции компонента, а не ритм, но если автор посчитает её трихолоном, она войдёт в лимит 2.
Рекомендую **вариант 3** в паре с title 2: в title «chat box», в description «chat input», ключи не повторяются дословно.

---

## 7. План кадров

Модель: `nano-banana-2-1` для кадров с текстом интерфейса, `gpt-image-2-5-sunburst` для обложки. Мастера 2K (2048 по длинной стороне), без даунскейла. Новые имена файлов, ничего не перезаписывается.
Подпись под каждым кадром, воссозданным по продукту: «Recreated from the public interface of <product>, December 2026». Кадры в стиле Nocra (обложка, 1, 3, 4, 11) подписи не получают: это собственный дизайн, а не реконструкция.
Ограничения для float: не больше 5 строк, до 40 символов в строке. Текст на кадре не меньше 5% ширины кадра.

| № | Раздел | Формат | Что на кадре (точные строки) | Продукт | Файл |
|---|---|---|---|---|---|
| обложка | — | 16:9 | Пустое поле в стиле Nocra, курсор, кнопки + и send, фиолет #7c4dff | Nocra | `/blog/covers/prompt-input-ui-design.webp` |
| 1 | Определение | 16:9 full | Слева однострочный input, справа prompt input на 4 строки с вложением и кнопкой Stop | Nocra | `img-1-plain-vs-prompt.webp` |
| 2 | Анатомия, зоны | 2:3 float | + меню: «Add photos & files», «Deep research» | ChatGPT | `img-2-chatgpt-plus-menu.webp` |
| 3 | Анатомия | 2:3 float | Схема с выносками: Field, Attach, Model, Send | Nocra | `img-3-anatomy.webp` |
| 4 | Высота | 16:9 full | Три высоты: 1 строка, 4 строки, потолок с полосой прокрутки | Nocra | `img-4-auto-grow.webp` |
| 5 | Вложения | 2:3 float | Карточка файла и ошибка «Uploaded file is too large» | Claude | `img-5-claude-file-error.webp` |
| 6 | Упоминания | 2:3 float | Чипы `@auth.ts`, `@Terminals`, `@Browser` в поле | Grok Build | `img-6-mentions.webp` |
| 7 | Контекст | 16:9 full | Трей context ring с 8 строками (System prompt … Conversation) | Grok Build | `img-7-context-ring.webp` |
| 8 | Режимы | 2:3 float | План исследования с кнопками «Edit plan» и «Start research» | Gemini | `img-8-gemini-research-plan.webp` |
| 9 | Режимы | 2:3 float | Кнопка «+ Attach» и меню модели «Best» | Perplexity | `img-9-perplexity-attach.webp` |
| 10 | Команды | 2:3 float | Меню `/` с /explain, /fix, /fixTestFailure | GitHub Copilot | `img-10-copilot-slash.webp` |
| 11 | Состояния | 16:9 full | 8 ячеек 4×2: Default, Focus, Typing, Uploading, Generating, Stopped, Limit reached, Disabled | Nocra | `img-11-states.webp` |
| 12 | Мобильный | 2:3 float | + меню: «Camera», «Photos», «Files» | Claude iOS | `img-12-claude-mobile-menu.webp` |

Пробные промпты на гейте 2: обложка, кадр 3, кадр 11 (как в брифе).
☛ Кадр 7 сделан full width, хотя по смыслу просится float: в трее 8 строк, а лимит float 5. Кадр 11 с 8 подписями при правиле «текст ≥ 5% ширины» на 16:9 проходит только с подписями до 13 символов в ячейке. Все подписи выше укладываются.

---

## 8. Внутренние и внешние ссылки

| Куда | Анкор (черновик) | Раздел и абзац |
|---|---|---|
| /blog/ai-chat-interface-ui-design | the full chat layout around it | Вступление, 2-й абзац |
| /blog/ai-chat-interface-ui-design | stop button placement in the thread | Long runs, 1-й абзац |
| /blog/input-ui-design | plain input field states | What a prompt input is, 2-й абзац |
| /blog/agent-ui-vocabulary-design-system | composer panel naming | Anatomy, последний абзац |
| /blog/ai-agent-ui-design-patterns | scope chips for agents | Mentions, 2-й абзац |
| /blog/command-palette-ui-design-guide | where slash menus came from | Mentions, 3-й абзац |
| /blog/chip-ui-design | chip removal rules | File previews, 2-й абзац |
| /blog/search-ui-design | AI search box | FAQ ❻ |
| /templates/nocra | Nocra prompt input widgets | States, 1-й абзац (кадр 11 собран в его стиле) + inlineCta |
| app.setproduct.com | AI inspiration gallery | Modes, последний абзац |
| MDN field-sizing (внешняя) | field-sizing | How tall, абзац с кодом |
| WCAG 2.2 4.1.3 (внешняя) | status messages | Long runs, абзац с кодом |

Итого: 8 ссылок на блог (ai-chat дважды), 1 на /templates, 1 на app, 2 внешние.

### Входящие ссылки (по одной новой на пост)

| Пост | Куда ставим | Пример анкора |
|---|---|---|
| ai-chat-interface-ui-design | Конец H3 «❻ Input composer» (строка 142) | prompt input guide |
| ai-agent-ui-design-patterns | Pattern 2, после абзаца про пилюли (строка 162) | prompt input |
| input-ui-design | Раздел Messaging/Comment (строки 474–486) | prompt input in AI products |

Дополнительно предлагаю (только с одобрения): command-palette-ui-design-guide, раздел AI-native (строка 397–409); agent-ui-vocabulary-design-system, Composer Panel (строка ~160).

---

## 9. Технические правки после текста

1. `data/ui-guides.ts`: строка `{ slug: "prompt-input-ui-design", label: "Prompt input", group: "screens" }` между «Pricing page» и «Settings». В `UI_GUIDES_BY_READS` slug не добавляю: новый пост без данных сортируется последним.
2. Счётчики гайдов в комментариях. В `lib/ui-guides/load.ts:23` написано «49 guides», сейчас в индексе 52 строки, после добавления будет 53. В `lib/blog/schema.ts` числа гайдов в комментариях не нашёл. Если в брифе имелась в виду другая строка, укажите её.
3. Коммиты в порядке из брифа, push только по команде.

---

## 10. Предложение: состав раздела AI interfaces

Сейчас в группе screens два AI-гайда, новый станет третьим. Отдельную группу не создаю (по брифу). Когда гайдов будет 5–6, предлагаю вынести их в группу «AI interfaces»:

| Гайд | Статус |
|---|---|
| AI chat interface | есть |
| AI agent patterns | есть |
| Prompt input | этот пост |
| Model picker | кандидат, нет данных GSC |
| Streaming response and AI loading states | кандидат, частично есть в ai-chat |
| Citations and sources panel | кандидат, запрос «ai assistant chat ui sources panel design best practices 2024» (41 показ, поз. 10) |

---

## 11. Вопросы автору перед гейтом 2

1. Title: 2 (рекомендую), 1 (базовый) или 3?
2. Description: 3 (рекомендую), 1 или 2?
3. Тематическая выгрузка: даёте или работаю на имеющихся данных?
4. Входящие ссылки: только три из брифа или ещё две предложенные?
