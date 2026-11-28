# CTR refresh — лог правок

Окно замера: 27.08.2026 — 26.11.2026. Срез снят 28.11.2026.
Замер через 14 дней: 12.12.2026. Замер через 28 дней: 26.12.2026.

## Партия 1

### how-to-cancel-adobe-subscription-without-fees

- Дата правки: 2026-11-28
- Тип: A (сниппет не совпадал с формулировкой запроса)
- Правка: title, metaTitle, description, cardDescription
- Старый title: `How to cancel Adobe subscription without the exit fee in 2026` (61)
- Новый title: `Cancel Adobe subscription without fees or cancellation charges` (62)
- Старая description: `Switch plans before you cancel and the early termination fee no longer applies. Exact steps, the chat script, and the timing that got a subscriber out free.` (156)
- Новая description: `Adobe bills half your remaining contract to leave. Switch plans first, then cancel, and the fee drops to zero. Five steps and the chat script that works.` (153)
- Причина: `exit fee` давал 1 запрос и 20 показов за 3 месяца, группа `without fee/paying` — 59 запросов и 7 573 показа. Head word `cancel Adobe` вынесен в первые два слова.
- Базовая позиция: 8.50 (было 9.12)
- Базовый CTR: 0.39% (было 0.19%)
- Медиана группы 7–10: 0.60%, порог 0.30%
- Базовые клики / показы: 179 / 45 596
- Год убран из title: подтверждение слабое (6 запросов, 6 показов за 3 месяца, все не по теме). Отклонение от исходного брифа, зафиксировано.
- lastUpdated не менялся (2026-10-16): правился только сниппет.

### vectorstock-figma-plugin

- Статус: ожидает выгрузку запросов
- Тип: A (title 86 символов, обрезается в выдаче, head word отсутствует в первых словах)
- Базовая позиция: 3.71, CTR 0.02%, 8 559 показов, 2 клика

### best-analytics-dashboard-examples

- Статус: ожидает выгрузку запросов
- Тип: A (мусор миграции Webflow в description: галочки и стрелки, амперсанд в title)
- Базовая позиция: 13.77, CTR 0.05%, 31 685 показов, 16 кликов

## Закрыто без правки

### claymorphism-design-guide

- CTR 1.30% при медиане группы 1.26%, порог 0.63%. Позиция выросла с 5.52 до 3.63.
- Причина закрытия: CTR выше медианы, страница на подъёме, правка заголовка собьёт замер.
- Если вернётся к недобору ниже 1.26%, открыть заново.

### tabs-ui-design

- CTR 0.96% при медиане группы 0.60%, порог 0.30%. Клики удержались (568 → 565) при падении показов на 42%.
- Причина закрытия: CTR почти удвоился, страница в лучшем состоянии, чем в прошлом окне.
- Отдельная задача: 616 anchor-fragment URL съедают показы, см. plans/anchor-url-investigation.md.

## Очередь «просело», не сниппет

Обе страницы потеряли показы сильнее кликов, это выпадение из выдачи, а не слабый сниппет:

- `best-no-kyc-crypto-card-2026-compared`: клики 61 → 25 (−59%), показы 5 190 → 1 937 (−63%), позиция 9.0 → 14.1
- `strikethrough-text-deserves-more-love-in-ui`: клики 20 → 14 (−30%), показы 5 413 → 2 541 (−53%), позиция 11.5 → 14.9
