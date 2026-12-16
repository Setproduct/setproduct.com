# Исследование выдачи и сигналов: skeuomorphism-design-guide

Дата сбора: 16.12.2026. Инструменты: curl и headless Chrome for Testing из кеша
playwright. Google отдал выдачу по двум коротким запросам, на третьем включил капчу.
DuckDuckGo lite и Mojeek тоже заблокировали запросы. Поэтому выдача по запросу
«is skeuomorphism coming back» **не снята**. Состав топа по нему ниже собран
по косвенным признакам (страницы со словами comeback/return в заголовке из
выдачи q1 и q2), это гипотеза, а не замер.

Скриншоты выдачи headless Chrome снимает пустыми, а на Wayback падает с
`ERR_BLOCKED_BY_CLIENT`. Вместо скриншотов скачаны оригинальные маркетинговые
картинки Apple 2011–2013 с Wayback Machine, они лежат в `refs/` (см. раздел 4).

## 1. Топ Google

### q1 «skeuomorphism» (en, US, без персонализации)

| № | URL | Тип |
|---|---|---|
| 1 | nngroup.com/articles/skeuomorphism/ | определение, авторитет |
| 2 | en.wikipedia.org/wiki/Skeuomorph | энциклопедия |
| 3 | appleinsider.com/articles/22/08/23/what-apple-learned-from-skeuomorphism-and-why-it-still-matters | история Apple |
| 4 | interaction-design.org/literature/article/skeuomorphism-is-dead-long-live-skeuomorphism | эссе 2015 |
| 5 | justinmind.com/ui-design/skeuomorphic | длинный гайд |
| 6 | bbc.com/news/magazine-22840833 | новость 2013 |
| 7 | blog.prototypr.io/i-know-you-like-skeuomorphism-but-youre-wrong-eab6c0515211 | мнение |
| 8 | medium.com/design-warp/skeuomorphism-design-we-learned-to-outgrow-8a24895a80d0 | мнение |
| 9 | medium.com/@KodkodNapsu/ios-26-and-the-return-of-skeuomorphism-sort-of-5ce69ddba02d | возврат через iOS 26 |
| 10 | aesthetics.fandom.com/wiki/Skeuomorphism, dribbble.com/tags/skeuomorphism | вики эстетик, галерея |

Плюс блок AI Mode и Skillshare «Skeuomorphism: the forgotten design trend».
Порядок 1–10 по позиции в HTML, он близок к выдаче, но не равен ей
(у Google ссылки идут через `/goto?url=`, позиции в разметке не подписаны).

### q2 «skeuomorphism ui design»

justinmind, figma.com/community/file/1526252667314622293/skeuomorphic-ui-pack,
dribbble, medium.muz.li (comeback), shopify.com/partners/blog/skeuomorphism,
blog.logrocket.com/ux-design/skeuomorphism-ux-design-examples/,
medium.com/design-bootcamp/modern-skeuomorphism-8681fc3007a1,
blog.hubspot.com/website/skeuomorphism,
think.design/blog/complete-guide-to-skeumorphic-design/, uistore.design, magnific.

## 2. Метрики конкурентов

Слова посчитаны по `<article>`/`<main>` без навигации, футера и сайдбаров.
В число попадают подписи и CTA-блоки, поэтому у justinmind и logrocket цифра
завышена примерно на 10–15%.

| Страница | Дата | Слова | H2 | Картинки | Что внутри |
|---|---|---|---|---|---|
| justinmind | 03.02.2025 | 5 335 | 13 (4 из них CTA) | 70 | сравнение с flat/material/neumorphism, принципы, плюсы и минусы, 15 примеров, «future trends» |
| wikipedia | — | 3 147 | 8 | 10 | история, Apple, аргументы за и против |
| logrocket | 14.07.2026 | 3 141 | 10 | 23 | эволюция, flat, neumorphism, «где используется сегодня»; автор пишет, что стиль «not coming back anytime soon» |
| shopify | 24.06.2021 | 2 512 | 8 | 15 | история, downsides, падение |
| appleinsider | 23.08.2022 | 1 847 | 5 | 6 | путь iPhone от фото к flat |
| hubspot | 19.05.2025 | 1 245 | 6 | 14 | плюсы и минусы, примеры, таблица стилей |
| nng | 15.03.2024 | 1 226 | 4 | 7 | два значения термина: learning aid и визуальный тренд |
| ixdf | 19.11.2015 | 1 120 | 5 | 3 | «return of skeuomorphism» по версии 2015 года |
| think.design | 19.03.2025 | 1 013 | 1 | 12 | короткий гайд |
| bbc | 12.06.2013 | 878 | 1 | 3 | новость про iOS 7 |

Не прочитаны (Cloudflare и у curl, и у headless): prototypr, design-warp,
muz.li, KodkodNapsu, design-bootcamp. Это Medium-эссе на 800–1 500 слов,
судя по превью в выдаче.

Медиана по 10 прочитанным: **1 546 слов**, по картинкам **11**.
Самая длинная страница (justinmind) — около 4 700 слов чистого текста.
Наш объём 4 600 ±5% ставит пост наравне с самой длинной страницей топа и в три
раза выше медианы. Это согласовано в фазе 2 и оправдано тем, что ни одна
страница топа не закрывает связку «анатомия поверхности + рецепты компонентов +
дозировка в 2027».

### Пробелы топа, которые закрывает пост

❶ **Никто не даёт рецепт.** У всех есть «что такое» и «примеры», ни у кого нет
разбора, из каких слоёв собрана поверхность (база, текстура, свет, кромка, тень)
и как её дозировать в компоненте.

❷ **Возврат описан либо в 2015 (IxDF), либо одной фразой.** Logrocket в июле
2026 прямо пишет, что стиль не вернётся. Ни одна страница не связывает Liquid
Glass, ревизию Liquid Glass в iOS 27 и цену в удобстве. Наш тезис «возвращается
малыми дозами» в топе не занят.

❸ **Нет данных о доступности.** NN/g говорит про слабые сигнификаторы flat,
но никто не считает контраст текстуры и кромки по WCAG 1.4.11 (3:1).

❹ **Нет иконок как отдельной темы.** Иконки упоминаются, но системы
«как нарисовать skeuomorphic иконку в 2027 и не выпасть из сетки» нет.

❺ **Нет дашбордов.** Ни одного примера, где тактильный индикатор живёт в
современном data UI.

## 3. Сигналы возврата: подтверждённые факты

Все факты сверены по первоисточникам, скачанным 16.12.2026. Неподтверждённое
помечено `[FACT NEEDED]` и в текст не идёт.

| Факт | Источник |
|---|---|
| iOS 6 анонсирована 11.06.2012, вышла 19.09.2012, последняя мажорная версия со skeuomorphic-дизайном | en.wikipedia.org/wiki/IOS_6 |
| 29.10.2012 Apple объявила уход Скотта Форстолла; Ив возглавил Human Interface по всей компании | en.wikipedia.org/wiki/Scott_Forstall (пресс-релиз Apple от 29.10.2012) |
| Форстолл описан как «самый громкий и высокопоставленный сторонник» визуального стиля Джобса; Ив «не скрывал неприязни к визуальной орнаментике» | en.wikipedia.org/wiki/Skeuomorph (цитаты NYT) |
| Повод ухода — Apple Maps в iOS 6, Форстолл отказался подписать извинение | en.wikipedia.org/wiki/Scott_Forstall (Fortune) |
| iOS 7 анонсирована 10.06.2013, вышла 18.09.2013; цитата Ива «profound and enduring beauty in simplicity» | en.wikipedia.org/wiki/IOS_7 |
| The Verge: на flat-язык iOS 7 повлияла игра Letterpress (2012) | en.wikipedia.org/wiki/IOS_7 |
| Android 4.0 (2011) пошёл в flat; Матиас Дуарте считал iOS «слишком skeuomorphic» | en.wikipedia.org/wiki/Flat_design |
| 2013, Якоб Нильсен назвал flat design угрозой для удобства планшетов | en.wikipedia.org/wiki/Flat_design |
| В Notes до 2013 был линованный текстурный лист, в Mountain Lion — внутри кожаной папки; шрифт Marker Felt | en.wikipedia.org/wiki/Notes_(Apple) |
| Game Center в релизе получил «game board» с более skeuomorphic элементами | en.wikipedia.org/wiki/Game_Center |
| NN/g: skeuomorphism в двух значениях, learning aid и визуальный тренд; ultra flat даёт «weak signifiers» | nngroup.com/articles/skeuomorphism/ |
| NN/g: главная проблема flat — отсутствие сигнификаторов кликабельности | nngroup.com/articles/flat-design/ |
| Neumorphism: термин Джейсона Келли 2019 года, концепт Александра Плюто на Dribbble; к 2021 спад из-за низкого контраста | en.wikipedia.org/wiki/Neumorphism |
| Liquid Glass анонсирован 09.06.2025 на WWDC; Wikipedia: Apple ушла от flat-сигналов iOS 7 «toward more expressive, skeuomorphic elements» | en.wikipedia.org/wiki/Liquid_Glass |
| Федериги: дизайнеры изготавливали в студиях промдизайна настоящее стекло разной прозрачности, чтобы сверить интерфейс | en.wikipedia.org/wiki/Liquid_Glass |
| Apple Newsroom: Liquid Glass «translucent and behaves like glass in the real world», реагирует на движение бликами | apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/ |
| NN/g о Liquid Glass: «Apple is prioritizing spectacle over usability», текст поверх текста нечитаем | nngroup.com/articles/liquid-glass/ |
| iOS 26 вышла 15.09.2025, первая крупная перерисовка со времён iOS 7 | en.wikipedia.org/wiki/IOS_26 |
| WWDC 08.06.2026: ревизия Liquid Glass в iOS 27, меньше прозрачности по умолчанию, слайдер от clear до tinted/frosted в настройках | en.wikipedia.org/wiki/Liquid_Glass, en.wikipedia.org/wiki/IOS_27 |
| iOS 27 вышла 14.09.2026 | en.wikipedia.org/wiki/IOS_27 |
| Playdate (Panic, с Teenage Engineering): механическая ручка, анонс 05.2019, выход 04.2022, Season Three в 2026 | en.wikipedia.org/wiki/Playdate_(console) |
| Teenage Engineering с 2021 года задаёт эстетику бренда Nothing | en.wikipedia.org/wiki/Teenage_Engineering |
| Исследования: skeuomorphic дизайн предпочитают «digital immigrants», flat — «digital natives»; skeuomorphic иконки распознаются быстрее | en.wikipedia.org/wiki/Skeuomorph (ссылки на исследования) |

`[FACT NEEDED]` (в текст не идёт без проверки):

→ точные цифры роста запросов «skeuomorphism» в Google Trends за 2025–2026;

→ тактильные редизайны крупных продуктов 2025–2026 вне Apple (названия и даты);

→ точный текст критериев WCAG 2.2: страницы w3.org с curl возвращают 5 КБ заглушки.
  Пороги известны (1.4.11 Non-text contrast 3:1, 1.4.3 Contrast minimum 4.5:1,
  2.5.8 Target size minimum 24×24 CSS px), но URL для цитаты надо открыть руками.

## 4. Визуальные образцы эпохи (скачаны, просмотрены глазами)

Файлы в `plans/skeuomorphism-research/refs/`. Оригиналы с серверов
images.apple.com через Wayback Machine, используются только как референс
для досье, на сайт не идут.

| Файл | Что видно | Источник |
|---|---|---|
| `ipad2012-ibooks_hero.jpg` | деревянные полки с книгами, кнопки Store/Collections как деревянные таблички | web.archive.org/web/20121014123500/http://www.apple.com/ipad/built-in-apps/ |
| `ipad2012-more_gamecenter_image.jpg` | зелёное сукно, деревянная рама, бордовый бархат с золотым тиснением, игровые карточки | там же |
| `ipad2012-more_notes_image.jpg` | жёлтый линованный лист, кожаная полоса сверху, шрифт Marker Felt | там же |
| `ipad2012-more_calendar_image.jpg` | разворот с прошивкой, кожаный верх, листы бумаги | там же |
| `ipad2012-more_clock_image.jpg`, `ipad2012-more_contacts_image.jpg` | часы, кожаная записная книжка | там же |
| `iphone2012-more_calculator_image.jpg` | глянцевые чёрные клавиши с бликом, оранжевая «=», LCD-табло с зеленоватым оттенком | web.archive.org/web/20121102132415/http://www.apple.com/iphone/built-in-apps/ |
| `iphone2012-more_findmyphone_image.jpg` | рамка из дерева и кожи вокруг карты, кнопка «Devices» как кожаная вкладка | там же |
| `iphone2012-*_icon.jpg` | иконки калькулятора, календаря, Game Center, контактов | там же |
| `ios6-passbook.jpg` | стопка карточек с перфорацией и тенью | web.archive.org/web/20120911022721/http://www.apple.com/ios/ios6/ |
| `ios5-game_center.jpg`, `ios5-calendar.jpg` | те же экраны в версии iOS 5 | web.archive.org/web/20120910101357/http://www.apple.com/ios/features.html |
| `ios7-2013-functional1.jpg` | iOS 7: погода, Control Center с размытием, вкладки Safari | web.archive.org/web/20130613120035/http://www.apple.com/ios/ios7/design/ |

Наблюдения для промптов:

→ материалов на экране обычно два (дерево + сукно, кожа + бумага), третий
появляется только в мелочах (золотое тиснение). Правило «не больше двух
материалов» совпадает с оригиналом эпохи.

→ кромка у контролов светлая сверху (1 px блик) и тёмная снизу, тень мягкая
и короткая, около 2–3 px.

→ шрифты: Helvetica для системы, Marker Felt и вдавленный текст на табличках.
Вдавленный текст (letterpress) — тень 1 px белым снизу.

→ цвет даёт материал, а не заливка: оранжевая «=» единственная хроматическая
кнопка калькулятора.

## 5. Что из этого берёт пост

→ Хронология 2007–2013–2025–2026 подтверждена датами, её можно давать
точной.

→ Тезис «возвращается малыми дозами» опирается на три подтверждённых факта:
формулировку Wikipedia про Liquid Glass, ревизию iOS 27 со слайдером
прозрачности и критику NN/g. Ревизия iOS 27 и есть «дозировка»: Apple сама
дала пользователю ручку дозы.

→ Внешние авторитетные ссылки (лимит 1–3): nngroup.com/articles/skeuomorphism/,
WCAG 2.2 (1.4.11), developer.apple.com/design/human-interface-guidelines/materials
(URL проверить перед вставкой).
