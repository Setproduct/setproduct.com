# Кадр 13: типовой первый экран и экран с характером

| Поле | Значение |
|---|---|
| Раздел | What quietly dies in 2027 |
| Формат | 3:2, на всю колонку |
| Мастер | 2048×1365 |
| Файл | `public/blog/assets/ui-design-trends/default-hero-vs-own-hero.webp` |
| Alt | Generic AI landing hero beside a coffee brand hero with character |
| Модель | nano-banana-2-1, resolution 2K |

## 1. Сценарий

Слева первый экран, каким его отдаёт генератор без указаний: кремовый фон, терракота, надпись капсом, три одинаковые карточки. Его можно приложить к любому товару. Справа вымышленная обжарочная **Halden**: дни обжарки и отправки, сорт, вес и цена. Такой экран другой компании не подойдёт.

## 2. Образцы

→ [Blank Street](https://apps.apple.com/us/app/blank-street/id1525240321): один зелёный цвет бренда, цена прямо на кнопке.

→ [Blue Bottle](https://apps.apple.com/us/app/blue-bottle-coffee/id1440573734): предметная съёмка на ровном фоне, мало элементов.

→ [Скилл frontend-design](https://github.com/anthropics/skills): список признаков типового вида: кремовый фон и терракота.

## 3. Сетка

```
┌──────────────────┬────────────────────┐
│ Default          │ Own character      │
│ ORIGIN AND CRAFT │ Halden             │
│ Coffee, made     │ Roasted Tuesday,   │
│ better           │ posted Wednesday   │
│ [Get started][..]│ (пачка)  Kiambu AA │
│ ▢ ▢ ▢            │ [Add for £13.50]   │
└──────────────────┴────────────────────┘
```

## 4. Компоненты

❶ Подписи над экранами.

❷ Слева: капс-надпись, общий заголовок, две кнопки, три одинаковые карточки.

❸ Справа: бренд, заголовок с днями, пачка кофе во весь рост, сорт и вес.

❹ Справа одна кнопка с ценой.

## 5. Палитра

| Роль | Hex |
|---|---|
| Поле | `#FFFFFF` |
| Типовой крем | `#F4F1EA` |
| Терракота | `#B8532F` |
| Зелёный бренда | `#14532D` |
| Светлый текст | `#F6F3E4` |

| Пара | Контраст |
|---|---|
| `#F6F3E4` на `#14532D` | 8,18:1 |
| `#FFFFFF` на `#B8532F` | 4,87:1 |
| `#14532D` на `#F6F3E4` | 8,18:1 |

## 6. Шрифты

Слева засечки в заголовке и мелкий капс вразрядку. Справа узкий плотный гротеск 110 px, занимает половину экрана.

## 7. Признаки тренда

→ слева три карточки одного размера, радиус 24 px

→ справа радиус 0, пачка обрезана краем экрана

→ над типовым крестик, над вторым галочка, 40 px

→ экраны одинакового размера

## 8. Все видимые строки

| № | Строка |
|---|---|
| 1 | `Default` |
| 2 | `Own character` |
| 3 | `ORIGIN AND CRAFT` |
| 4 | `Coffee, made better` |
| 5 | `Get started` |
| 6 | `Learn more` |
| 7 | `Fresh` |
| 8 | `Simple` |
| 9 | `Honest` |
| 10 | `Halden` |
| 11 | `Roasted Tuesday, posted Wednesday` |
| 12 | `Kiambu AA, 250 g` |
| 13 | `Add for £13.50` |

Строк на кадре: 13, лимит 20.

Отправка в среду идёт после обжарки во вторник. 250 г за £13.50 это £54 за кг, обычный уровень для кенийского лота.

## 9. Промпт

```
Straight-on orthographic comparison of two website first screens side by side, 3:2, 2048x1365 pixels, no browser chrome, no device frame.

Background: white #FFFFFF. Two website screens of equal size, each 940 by 1150 pixels, 48 pixels apart.

Above the left screen a small dark cross icon and the label "Default". Above the right screen a small dark check icon and the label "Own character". Labels at 40 pixels.

Left screen, a deliberately generic template: cream background #F4F1EA. Centred, top to bottom: a tiny letterspaced caps line "ORIGIN AND CRAFT" in terracotta #B8532F, a polite serif headline "Coffee, made better" at 76 pixels, two pill buttons "Get started" solid terracotta and "Learn more" outlined, and a row of three identical white cards with 24 pixel radius, each with the same thin line icon and one word: "Fresh", "Simple", "Honest".

Right screen, a brand with a voice: solid deep green #14532D from edge to edge, zero corner radius. The wordmark "Halden" at the upper left in cream #F6F3E4. A huge condensed bold headline in cream, 110 pixels, three lines, left aligned: "Roasted Tuesday, posted Wednesday". On the lower right a large realistic photograph of one plain cream paper coffee bag with a green stripe, no text on the bag, cropped by the bottom edge of the screen. At the lower left the line "Kiambu AA, 250 g" at 40 pixels and one square cream button with green text "Add for £13.50".

Light: the coffee bag is lit by hard side light with a sharp shadow on the green, the rest is plain screen colour.

Palette: #FFFFFF, #F4F1EA, #B8532F, #14532D, #F6F3E4. Natural photo colours are allowed inside the photograph. No other saturated colours.

Render every quoted string exactly once in each place described, spelled exactly as written. Quotation marks are not part of the text.

Avoid: garbled text, misspelled words, lorem ipsum, any text not listed above, extra UI elements, watermarks, real brand logos, people, hands, neon glow, gradient mesh, purple, indigo, violet.
```

## 10. Приёмка

→ слева три одинаковые карточки, справа ни одной

→ на пачке нет текста

→ справа одна кнопка с ценой

→ фиолетового нет и в плохом примере

→ без опечаток, лишних элементов, реальных логотипов и фиолетового

→ размер не меньше 2048×1365
