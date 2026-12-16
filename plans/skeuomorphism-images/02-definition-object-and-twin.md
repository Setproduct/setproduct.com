# Кадр 01: предмет и его цифровой двойник

| Поле | Значение |
|---|---|
| № | 01 |
| Раздел | What skeuomorphism means |
| Формат | 16:9, полная ширина |
| Мастер | 2048×1152 |
| Файл | `public/blog/assets/skeuomorphism-design-guide/01-definition-object-and-twin.webp` |
| Оригинал | `plans/skeuomorphism-images/originals/01-definition-object-and-twin.png` |
| Alt | desk calculator beside its 2012 app twin, with arrows linking matching keys |
| Модель | Nano Banana (Venice), resolution 2K |

Alt: 12 слов.

## 1. Сценарий

Определение NN/g: skeuomorphism как «learning aid», когда цифровой элемент
повторяет вещь из реального мира. Лучше всего это объясняет пара «вещь слева,
экран справа» и стрелки между совпадающими деталями. Читатель видит, что
скопировано: клавиши, табло, оранжевая клавиша «=», а не просто «похоже».

Калькулятор выбран, потому что это самый честный пример: форма приложения 2012
года почти без изменений повторяет настольный прибор.

## 2. Ресёрч образцов

→ `refs/iphone2012-more_calculator_image.jpg` (web.archive.org/web/20121102132415/http://www.apple.com/iphone/built-in-apps/) — цифровой калькулятор 2012: LCD-табло с зеленоватым оттенком, глянцевые чёрные клавиши, ряд memory-клавиш, одна оранжевая «=». Сетка 4 колонки.

→ en.wikipedia.org/wiki/Skeuomorph — определение и примеры (Rolodex, иконки офисных предметов), которые подтверждают выбор «предмет → экран».

→ nngroup.com/articles/skeuomorphism/ — два значения термина. Кадр иллюстрирует первое, learning aid.

## 3. Сетка

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│   ┌───────────┐                   ┌─────────┐       │
│   │  LCD 0    │ ───────────────►  │ LCD 0   │       │
│   │ [7][8][9] │ ───────────────►  │[7][8][9]│       │
│   │  ...  [=] │ ───────────────►  │ ... [=] │       │
│   └───────────┘                   └─────────┘       │
│   desk object                      2012 app         │
│                                                     │
└─────────────────────────────────────────────────────┘
```

Слева настольный калькулятор под небольшим углом сверху (3/4 вид), занимает 40%
ширины. Справа плоский экран приложения в прямой проекции, без рамки телефона,
высота 80% кадра. Между ними три тонкие стрелки с подписями.

## 4. Компоненты

❶ Предмет: настольный калькулятор, корпус светло-бежевый пластик, LCD-табло, 20 клавиш 4×5, клавиша «=» оранжевая и высокая.

❷ Экран 2012: та же сетка клавиш, глянцевые чёрные клавиши с бликом сверху, оранжевая «=», табло с зеленоватой подложкой.

❸ Три стрелки: от табло к табло, от клавиши «7» к «7», от «=» к «=».

❹ Подписи у стрелок и под объектами.

Материалы: пластик предмета и глянец клавиш экрана. Два.

## 5. Палитра

| Роль | Hex |
|---|---|
| Фон | `#FAF8F4` |
| Корпус предмета | `#E8E1D3` |
| Клавиши предмета | `#3A3A3A` |
| Клавиши экрана | `#1C1C1E` с бликом `#5A5A5E` |
| Клавиша «=» | `#F28C28` |
| Табло | `#C9D3B8` |
| Цифры табло | `#2A2F28` |
| Стрелки и подписи | `#1F1F1F` |

## 6. Шрифты

Подписи — нейтральный гротеск, полужирный, тёмно-серый. Цифры табло — тонкий
гротеск, крупно, как в оригинале 2012.

## 7. Маркеры стиля

→ на экране справа видны блик клавиш и тень под ними, иначе пара не объясняет термин;

→ экран без рамки телефона: устройство отвлекает и тянет к бренду;

→ на обоих табло одна и та же цифра `128`.

## 8. Полный набор данных

| Зона | Строка |
|---|---|
| Табло предмета | `128` |
| Табло экрана | `128` |
| Клавиши (на обоих) | `7` `8` `9` `4` `5` `6` `1` `2` `3` `0` `.` `=` `+` `−` `×` `÷` `C` `M+` `M−` `MR` |
| Подпись под предметом | `Desk calculator` |
| Подпись под экраном | `Calculator app, 2012` |
| Стрелка 1 | `Display` |
| Стрелка 2 | `Keys` |
| Стрелка 3 | `Equals key` |

Строк вне клавиш: 7, каждая до 3 слов. Клавиши — подписи элементов, их считаю
отдельно, это часть объекта. Лимит полноширинного кадра 15–20 строк соблюдён
(7 + 20 односимвольных подписей клавиш на двух объектах).

## 9. Промпт

```
Clean editorial illustration explaining skeuomorphism, 16:9, 2048x1152 pixels.

Background: plain warm white #FAF8F4, no texture.

Left half: a physical desk calculator shown in a gentle three-quarter top view, about 40% of the frame width. Beige plastic body #E8E1D3, a greenish LCD display #C9D3B8 showing the number "128" in thin dark digits, 20 dark grey keys #3A3A3A in a 4 by 5 grid, labelled exactly: "C", "M+", "M−", "MR", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "+", "=". The "=" key is orange #F28C28. Soft realistic studio shadow under the object.

Right half: the matching calculator app screen from 2012, straight-on flat projection, no phone frame, about 80% of the frame height. Greenish LCD display panel #C9D3B8 at the top showing "128". Below it the same 20 keys in the same grid and the same labels, rendered as glossy black keys #1C1C1E with a soft highlight in the top third and a thin dark bottom edge, white key labels. The "=" key is glossy orange #F28C28.

Three thin dark #1F1F1F arrows run from left object to right screen: from display to display, labelled "Display"; from the "7" key to the "7" key, labelled "Keys"; from the "=" key to the "=" key, labelled "Equals key". Labels in a clean semibold sans serif, small, placed above each arrow.

Under the left object the caption "Desk calculator". Under the right screen the caption "Calculator app, 2012". Same sans serif.

Two materials only: matte beige plastic on the left, glossy black keys on the right.

Avoid: garbled text, misspelled labels, extra keys, Apple logo, phone frame, iPhone, real brand names, purple, indigo, violet, glass blur, neon, dark background, hands, people, perspective on the right screen, text other than listed.
```

## 10. Чек-лист приёмки

→ на обоих табло `128`, одинаково;

→ клавиши в одной и той же сетке 4×5 с одинаковыми подписями;

→ «=» оранжевая и на предмете, и на экране;

→ три стрелки, подписи `Display`, `Keys`, `Equals key` без опечаток;

→ на экране справа видны блик и кромка клавиш;

→ нет рамки телефона и логотипов.
