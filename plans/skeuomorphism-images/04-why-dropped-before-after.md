# Кадр 03: одно приложение, 2012 и 2013

| Поле | Значение |
|---|---|
| № | 03 |
| Раздел | Why Apple dropped it in 2013 |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/03-why-dropped-before-after.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/03-why-dropped-before-after.png` |
| Alt | the same reading app in 2012 with wooden shelves and in 2013 flat |
| Модель | GPT Image (Venice), resolution 2K |

Alt: 13 слов.

## 1. Сценарий

Сравнение «до и после» на одном и том же содержимом. Слева читалка 2012 года
на деревянных полках, справа она же через год: белый фон, тонкий шрифт, кнопки
стали текстом. Шесть книг, одни и те же названия и порядок. Ниже каждой половины
дата релиза, внизу три подписи о том, что изменилось.

Оценки «лучше/хуже» в кадре нет. Текст раздела объясняет, почему Apple
так сделала (уход Форстолла 29.10.2012, iOS 7 18.09.2013, Letterpress, Android
4.0), а кадр показывает только масштаб перемены.

## 2. Ресёрч образцов

→ `refs/ipad2012-ibooks_hero.jpg` (web.archive.org/web/20121014123500/http://www.apple.com/ipad/built-in-apps/) — деревянные полки, кнопки `Store` и `Collections` как деревянные таблички, обложки стоят с тенью на полке.

→ `refs/ios7-2013-functional1.jpg` (web.archive.org/web/20130613120035/http://www.apple.com/ios/ios7/design/) — iOS 7: белый и полупрозрачный фон, тонкий шрифт, кнопки без рамок. Отсюда правая половина.

→ en.wikipedia.org/wiki/IOS_7 и en.wikipedia.org/wiki/Scott_Forstall — даты 10.06.2013 (анонс), 18.09.2013 (выход), 29.10.2012 (уход Форстолла).

## 3. Сетка

```
┌──────────────────────┬──────────────────────┐
│  [Store] Library [≡] │  Store   Library   ≡ │
│  ▓▓ ▓▓ ▓▓  wood      │  ▢ ▢ ▢   white       │
│  ▓▓ ▓▓ ▓▓  shelf     │  ▢ ▢ ▢               │
│                      │                      │
│   Sep 2012           │   Sep 2013           │
├──────────────────────┴──────────────────────┤
│  Wood → white   Buttons → text   Shadow → none │
└──────────────────────────────────────────────┘
```

Две половины по 50%, тонкий вертикальный разделитель. Экраны в прямой проекции
без рамок, высотой 70% кадра. Нижняя полоса 12% высоты — три подписи изменений.

## 4. Компоненты

❶ Левый экран 2012: верхняя полоса из тёмного дерева, кнопки-таблички `Store` и `Edit`, заголовок `Library`. Две деревянные полки, по три книги на каждой, обложки с тенью.

❷ Правый экран 2013: белый фон, верхняя полоса белая с тонкой линией снизу, `Store` и `Edit` синим текстом без рамки, заголовок `Library` тонким шрифтом. Те же шесть обложек в сетке 3×2 без полок, без теней.

❸ Обложки — вымышленные книги, простые плашки цвета с названием.

❹ Подписи дат под экранами и три подписи изменений внизу.

Материалы: дерево только слева. Справа материалов нет. Всего один материал на кадр.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон кадра | `#FFFFFF` |
| Дерево полки | `#B07A45` с волокнами `#8C5A2E` |
| Тёмное дерево полосы | `#5C3A1E` |
| Правая сторона фон | `#FFFFFF` |
| Текст-кнопки 2013 | `#1E7BE0` |
| Обложка 1 | `#C8453A` |
| Обложка 2 | `#2E6E8E` |
| Обложка 3 | `#E2B33C` |
| Обложка 4 | `#3F7D4E` |
| Обложка 5 | `#E07A3A` |
| Обложка 6 | `#2D2D2D` |
| Подписи | `#1F1F1F` |

## 6. Шрифты

Слева: заголовок полужирным гротеском, вдавленный на дереве. Справа: тот же
гротеск в тонком начертании. Подписи внизу: полужирный гротеск.

## 7. Маркеры стиля

→ обложки одинаковые по цвету и порядку слева и справа;

→ слева у обложек тень на полке, справа тени нет;

→ кнопки слева — таблички с кромкой, справа — синий текст;

→ разделитель тонкий, без надписи «vs».

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Левый экран, кнопка | `Store` |
| Левый экран, заголовок | `Library` |
| Левый экран, кнопка | `Edit` |
| Правый экран, кнопка | `Store` |
| Правый экран, заголовок | `Library` |
| Правый экран, кнопка | `Edit` |
| Обложка 1 | `Salt Roads` |
| Обложка 2 | `Blue Hour` |
| Обложка 3 | `Paper Moons` |
| Обложка 4 | `Fern Atlas` |
| Обложка 5 | `Late Orchard` |
| Обложка 6 | `Night Ferry` |
| Под левым экраном | `Sep 2012` |
| Под правым экраном | `Sep 2013` |
| Изменение 1 | `Wood → white` |
| Изменение 2 | `Buttons → text` |
| Изменение 3 | `Shadows → none` |

Уникальных строк: 6 названий книг × 2 стороны считаются одной строкой каждое,
итого 17 строк (с повтором кнопок). Лимит полноширинного кадра 15–20 соблюдён.
Каждая строка до 2 слов.

## 9. Промпт

```
Before and after comparison of the same e-book reading app, 16:9, 2048x1152 pixels, two straight-on app screens side by side, no device frames, no perspective.

Background: pure white #FFFFFF. A thin light grey vertical divider splits the frame into two equal halves. Each screen is about 70% of the frame height, centred in its half.

LEFT SCREEN, 2012 style: top bar in dark wood #5C3A1E with visible grain. On the left a small rounded wooden button with a darker edge reading "Store", in the centre the title "Library", on the right a wooden button reading "Edit". Text on wood has a letterpress effect. Below: two horizontal wooden shelves #B07A45 with natural wood grain #8C5A2E. Three book covers stand on each shelf, each with a soft contact shadow on the shelf. Covers are plain colour blocks with a short title in white serif: top shelf "Salt Roads" #C8453A, "Blue Hour" #2E6E8E, "Paper Moons" #E2B33C; bottom shelf "Fern Atlas" #3F7D4E, "Late Orchard" #E07A3A, "Night Ferry" #2D2D2D.

RIGHT SCREEN, 2013 style: plain white background, a white top bar with a hairline grey divider under it. On the left "Store" and on the right "Edit" as plain blue text #1E7BE0 with no button shape. Title "Library" in a thin sans serif. The same six covers with the same titles and colours in the same order, arranged in a 3 by 2 grid on white, no shelves, no shadows.

Under the left screen the caption "Sep 2012". Under the right screen the caption "Sep 2013". Semibold sans serif, dark #1F1F1F.

Bottom strip, 12% of the frame height, three captions evenly spaced: "Wood → white", "Buttons → text", "Shadows → none".

Only one material in the whole image: wood, on the left screen only.

Avoid: garbled text, misspelled book titles, extra books, real book covers, Apple logo, iBooks name, device frames, iPad, purple, indigo, violet, glass, blur, neon, the word "vs", checkmarks, crosses, arrows other than the three in captions, perspective.
```

## 10. Чек-лист приёмки

→ шесть книг с одинаковыми цветами и названиями на обеих сторонах;

→ слева две полки по три книги, справа сетка 3×2;

→ слева у обложек есть тень, справа нет;

→ `Sep 2012` и `Sep 2013` без опечаток;

→ три подписи внизу, стрелки внутри подписей видны;

→ нет логотипов и рамок устройств.
