# Фаза 2. План поста о цепочке перепродажи guest posts

Дата: 2026-12-17. Статус: ждёт согласования автора. Текст не начат.

## 0. Лимиты (из трёх скиллов и AGENTS.md)

1. Em-dash: не больше 2 на весь файл, включая frontmatter и FAQ.
2. Двоеточие запрещено в title, metaTitle, H2, H3. Title 60–65 символов, description 130–160.
3. Трихолоны: не больше 2 на статью (уместные перечисления считаются отдельно).
4. Запрещены «Not X, but Y» и всё семейство антитезы (`X, not Y`, `. Not`, `rather than`, `instead of`), «It's not just», «Whether you're», «From X to Y».
5. Без клише, усилителей и оценок без фактов; sentence case везде; без blockquote и JSON-LD в теле.

Решения автора, которые меняют бриф:
- цифры сделок из писем не называем, только доли и паттерны;
- вставку ссылки в существующую статью не упоминаем;
- атрибуты ссылок (dofollow, nofollow, sponsored) в тексте не упоминаем (решение 23.11.2026, PRODUCT.md портала);
- UTM: `?utm_source=setproduct.com&utm_medium=blog&utm_campaign=publish&utm_content=guest-post-reseller-chain`.

## 1. Head-термин

| Кандидат | Показы (3 мес.) | Позиция | Кто сейчас получает | Решение |
|---|---|---|---|---|
| guest post price / prices | 1156 / 1087 | 8–9 | cost-2026 | не трогаем, каннибализация |
| guest posting services / service | 258 / 186 | 1.0–1.7 | cost-2026 | не трогаем |
| buy guest post(s) | 100 + 109 + 88 | 5.7–9.8 | cost-2026 | не трогаем |
| guest posting agency | 13 | 6.9 | cost-2026 | **берём как вторичный** |
| guest post outreach service vs guest post marketplace | 25 | — | cost-2026 | **берём в FAQ** |
| why are guest posts cheaper on marketplaces than from direct sellers | 21 | 4.7 | cost-2026 | **берём в FAQ** |
| guest posting service that writes the article … what should it cost | 50 | — | cost-2026 | в тело (Delegate) |
| guest post reseller | 0 | — | никто | **head-термин нового поста** |

Вывод: у нового поста нет своего объёма в Google. Head-термин «guest post reseller» плюс интент «через посредника или напрямую». Ставка на AI-ответы: ChatGPT в кластере дал 81 key event на 118 просмотров, Google 210 на 1414. Поэтому атомарное определение в hero и FAQ, где каждый ответ работает без контекста.

## 2. Разграничение с кластером

| Пост | Чем владеет | Что новый пост НЕ повторяет |
|---|---|---|
| how-much-does-guest-post-cost-2026 | цены по DR и нишам, наценка маркетплейсов | таблицы цен, тиры DR |
| red-flags-in-guest-post-outreach | признаки плохого сайта и метрик | проверка сайта по Ahrefs |
| guest-posts-vs-niche-edits | выбор типа ссылки | сравнение форматов |
| guest-post-not-ranking | что делать после публикации, $390 против $890 | протокол темы |
| **новый пост** | кто стоит между покупателем и блогом, что добавляет каждый, как увидеть посредника в своей сделке, когда агентство оправдано | — |

relatedSlugs: `how-much-does-guest-post-cost-2026`, `red-flags-in-guest-post-outreach`, `guest-post-not-ranking`.

## 3. Объём

- Топ-10 Google собрать не удалось: из терминала поисковики возвращают пустую выдачу. Медиану не выдумываю.
- Вовлечённость кластера в среднем 31 секунда (GA4, 18.09–16.12). Лучший пост держит 38.7 секунды.
- Бриф требует 7–11 минут. Беру нижнюю часть: тело около 1 800 слов плюс FAQ около 300, итого примерно 2 100 слов, 9 минут.
- Если хотите, чтобы я опирался на медиану топ-10, пришлите скриншот выдачи по запросу «guest post reseller» или «guest posting agency vs direct». Тогда пересчитаю объём.

## 4. Title (60–65) и description (130–160)

| # | Title | Длина | Хук |
|---|---|---|---|
| T1 | Who gets paid when you buy a guest post through an agency, 2027 | 63 | любопытство + head «agency» |
| T2 | Guest post resellers in 2027, where your money goes before a link | 65 | head-термин первым + конкретный вопрос |
| T3 | Guest post resellers in 2027 and what a publisher's inbox shows | 63 | авторитет (взгляд издателя) |

Рекомендую T2: head-термин стоит первым, вопрос о деньгах совпадает с интентом.

| # | Description | Длина |
|---|---|---|
| D1 | I sold ten guest posts this autumn, and half of the buyers were middlemen. See who sits in the resale chain and the signals that show one in your deal. | 151 |
| D2 | Agencies and resellers sit between you and the blog you pay for. A publisher shows what each hop adds to the deal and when an agency still earns its fee. | 153 |
| D3 | Ten paid deals from a publisher's inbox show how a guest post gets resold before it goes live. Includes a 5-step check and six answers buyers ask first. | 152 |

Рекомендую D1: конкретная цифра и личный опыт, у кластера такого нет.

Slug: `guest-post-reseller-chain`. Категория `SEO`. Автор Roman Kamushken.

## 5. Сводка почты (что войдёт в пост, без имён и сумм)

Успешные сделки, сентябрь–декабрь 2026, всего 10:
- напрямую от бренда, 5: основатель продукта, две дизайн-студии, компания по тестированию, основатель SaaS;
- через посредника, 5: маркетплейс, агентство с клиентом из другой ниши, аутрич-специалист, «блогер» для клиента, аутрич-агентство через портал.

Признаки посредника, которые видны в письмах:
❶ счёт просят выставить на третье юрлицо или личный кошелёк;
❷ в счёте просят писать нейтральное «Content placement» без темы;
❸ к письму приложен список технических требований к странице, написанный не для этого блога;
❹ после публикации приходят правки «от клиента», с которым издатель ни разу не говорил (вернуть title, убрать внутренние ссылки);
❺ цена обсуждается как «бюджет клиента»;
❻ первым письмом спрашивают «reseller rates».

Поток отказов (Inbox 2 130 писем, около 150 цепочек за 1–17 декабря): один сценарий из четырёх шагов (шаблонный питч, ответ ссылкой на прайс, торг или обмен, тишина). Доли: на скриншотах посредники просят цену на 23–85% ниже прайса Accelerate. Суммы в пост не идут, только доли.

Прямые покупатели в письмах: сами пишут текст, сами вносят правки, платят со своего аккаунта. За второй сделкой вернулись двое: один прямой покупатель и один маркетплейс. Повторная поку��ка — признак, общий для обеих групп, поэтому в пост как отличие его не ставлю.

## 6. Структура и бюджет слов

| Блок | Содержание | Слов |
|---|---|---|
| Hero (subtitle + лид) | атомарное определение «guest post reseller» в 40–60 слов; факт «половина моих сделок осенью» | 120 |
| H2 How a guest post changes hands four times | цепочка основатель → агентство → реселлер → сайт под продажу ссылок, что каждый добавляет | 280 |
| H2 What ten paid deals showed me this autumn | 5 на 5, чем отличаются прямые сделки | 260 |
| H2 Six signals a middleman sits in your deal | ❶–❻ из сводки, ☞ в конце; **CTA №1 (середина)** | 280 |
| H2 Where the money goes at each hop | доли: маркетплейс 30–70% (userp.io, уже есть в кластере), реселлер 30–50% (ссылка на red-flags), сайт под продажу ссылок получает остаток; ссылка на cost-2026 | 230 |
| H2 When an agency is worth its fee | обязательный раздел: нет времени на бриф, нужны 20+ площадок в месяц, агентство отвечает за отбор и отчёт, в договоре видно имя площадки до оплаты | 250 |
| H2 The pitch I answer with one link | сценарий отказов из 2 130 писем, ☛ | 170 |
| H2 How to buy straight from the publisher | 5 шагов проверки, Accelerate $390 / Maximize $490 / Delegate $890 (один раз), ссылка на submit-a-guest-post; **CTA №2 (финал)** | 220 |
| H2 Frequently asked questions | 6 вопросов, синхронно с `faq:` | 300 |
| Итого | | ≈ 2 110 |

CTA №3: `inlineCta` во frontmatter. Всего три.

FAQ (ответы по 40–55 слов):
❶ What is a guest post reseller?
❷ Why are guest posts cheaper on marketplaces than from direct sellers?
❸ Guest post outreach service vs marketplace, which one is worth it in 2027?
❹ How can I tell if I am talking to the blog owner or a reseller?
❺ What should a guest posting service that writes the article cost? (Delegate без повтора цены, ссылка на тарифы)
❻ Does Google treat a resold guest post differently? (Google Search Central, link spam policies)

## 7. Ссылки

Внутренние (6): how-much-does-guest-post-cost-2026, red-flags-in-guest-post-outreach, guest-posts-vs-niche-edits, guest-post-not-ranking, guest-posting-opportunities, плюс submit-a-guest-post.
Внешние (2): userp.io/link-building-statistics (доля маркетплейсов), developers.google.com/search/docs/essentials/spam-policies (link spam).
Обратные ссылки на новый пост (отдельный коммит, apply_diff, по одной):
- cost-2026, раздел «Direct outreach vs marketplace pricing»;
- red-flags, раздел #3 о реселлере 30–50%;
- link-building-for-startups, строка 107 о дешёвых bulk-ссылках;
- guest-post-not-ranking, раздел «What we guarantee and what we do not» (если формулировка ляжет без натяжки, иначе пропускаю и сообщаю).

## 8. Заглушки изображений (5, ревизия 17.12.2026)

| Имя | Формат | Где | Что | Данные |
|---|---|---|---|---|
| guest-post-reseller-chain-hops.webp | 16:9, во всю ширину | раздел о цепочке | четыре карточки «что знает звено», сужаются слева направо: у сайта остаются только анкор и URL | потеря информации, без цифр |
| guest-post-reseller-chain-ten-deals.webp | 3:4, обтекание справа 40% | раздел о десяти сделках, рядом 186 слов (нужно ≥140) | счёт 5 : 5 точками, ниже две колонки: о чём спрашивали прямые покупатели и что присылали посредники | 5/5, сентябрь–декабрь 2026 |
| guest-post-reseller-chain-signals-invoice.webp | 16:9, во всю ширину | раздел «Six signals» | вымышленные счёт и письмо с отметками ❶–❻ | шесть сигналов, без реальных имён и сумм |
| guest-post-reseller-chain-money-split.webp | 3:4, обтекание слева 40% | раздел о деньгах, рядом 206 слов (нужно ≥140) | расчёт на $100: маркетплейс → $59–77, реселлер → $50–70, оба → $29–54; диапазоны полупрозрачными полосами, слой агентства заштрихован «fee not public» | 30–70% (userp.io), 30–50% (red flags) |
| guest-post-reseller-chain-portal-pricing.webp | 3:4, обтекание справа 40% | раздел «How to buy direct», рядом 272 слова | настоящий скриншот /pricing портала, три плана | цены с живой страницы |

Удалена: inbox-pattern. Она повторяла список ❶–❹, посчитать доли ходов нечем, покупателю она нужна меньше всего.

Расчёт money-split: наценка маркетплейса от суммы издателя, поэтому 100 / 1,7 = 59 и 100 / 1,3 = 77. Реселлер забирает долю от своей цены: 100 × 0,5–0,7 = 50–70. Два звена: 59 × 0,5 = 29, 77 × 0,7 = 54.

Обтекаемые картинки не идут подряд: между ten-deals и money-split стоит signals во всю ширину, между money-split и portal стоят разделы про агентство и про отказы.

Обложка (за автором): один предмет — карточка заказа с тремя штампами пересылки. Схему hops не повторять. Центр композиции должен уцелеть при обрезке превью до 4:3.
