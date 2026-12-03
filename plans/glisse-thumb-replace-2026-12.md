# Замена миниатюры Glisse (декабрь 2026)

## Статус: выполнено

| Шаг | Результат |
|---|---|
| Извлечение из буфера | AppleScript, PNG 1818×1206 (1.507) |
| Миниатюра | `public/freebies/thumbs/freebie-glisse-tabbar-q75.webp`, 800×600, 13 КБ, q86 |
| Данные | `thumb` обновлён, `imageAlt` переписан |
| Старый файл | `thumb`/`freebie-glisse-hd-q75.webp` удалён |
| Промежуточный PNG | удалён (756 КБ) |
| Проверки | `tsc --noEmit` чист, `grep` чист |
| Аудит обрезки | `not a centre crop` — ожидаемо, миниатюра собрана вручную, а не скриптом |

## Что меняем

Только `thumb` ресурса Glisse. Герой страницы ресурса (`image`) не трогаем.

| Поле | Было | Стало |
|---|---|---|
| `thumb` | `/freebies/thumbs/freebie-glisse-hd-q75.webp` | `/freebies/thumbs/freebie-glisse-tabbar-q75.webp` |
| `image` | `/freebies/freebie-glisse-hd-q75.webp` | без изменений |

Новое имя выбрано по правилу проекта: замена картинки всегда получает новый URL,
иначе браузер, CDN Vercel и оптимизатор Next отдают старые байты по тому же адресу.

## Новый кадр: что в нём

Широкая композиция (около 3:2), glass-таббар `Home / Search / Library` по центру
на оранжевом градиенте. Слайдеров `150 / Depth / Bend` и чипа `Code` в кадре нет.

Отсюда два следствия:

1. Центр-кроп в 4:3 безопасен: по краям только градиент, содержание в центре.
2. `imageAlt` в `data/freebies-listing.ts` описывает слайдеры, которых больше нет.
   Его нужно переписать вместе с картинкой, иначе alt врёт скринридеру.

## Шаги

1. Сохранить картинку из буфера как `public/freebies/freebie-glisse-tabbar.png`.
2. Сгенерировать миниатюру 800×600 с центральным кропом.
3. Обновить `thumb` в `data/freebies-listing.ts` (строка 32).
4. Переписать `imageAlt` под новый кадр.
5. Удалить `public/freebies/thumbs/freebie-glisse-hd-q75.webp`.
6. Проверить три поверхности, где Glisse показывается.

## Команда генерации миниатюры

```bash
node -e "require('sharp')('public/freebies/freebie-glisse-tabbar.png')
  .resize(800, 600, { fit: 'cover', position: 'centre' })
  .webp({ quality: 86, effort: 6 })
  .toFile('public/freebies/thumbs/freebie-glisse-tabbar-q75.webp')
  .then(i => console.log('ok', i.width + 'x' + i.height))"
```

Параметры взяты из `scripts/upscale-cover.mjs`: `THUMB = { w: 800, h: 600 }`,
качество 86. Тот же центр-кроп, что у всех остальных миниатюр раздела.

## Проверенные цифры

| Что | Значение |
|---|---|
| Текущий thumb Glisse | 800×600, 4:3, 11 КБ |
| Рамка карточки листинга `.template-list-item-img-wr` | `width: 100%`, `height: 323em` — при трёх колонках в контейнере 1312 это около 431×323, то есть 1.334 |
| Рамка мега-меню `.nav_tabs-list-item-img-wr` | 158×125, соотношение 1.264 |
| Срез в мега-меню из миниатюры 4:3 | 2.6% по бокам, по высоте ноль |
| Срез при кропе 3:2 → 4:3 | около 11% с каждой стороны, только градиент |

## Где Glisse показывается

| Поверхность | Путь к картинке |
|---|---|
| Листинг `/freebies` (`FreebieTemplateCard`) | `item.thumb` |
| Главная (`HOME_FREEBIE_SLUGS` в `data/home.ts`) | `item.thumb` |
| Мега-меню, Resources → Latest | `item.thumb` через `NavThumb` с `sizes="158px"` |
| Страница ресурса `/freebies/glisse` | `item.image`, отдельный файл, не меняется |

Ссылок на старый файл в проекте всего одна — `data/freebies-listing.ts:32`.
Поэтому удаление старой миниатюры ничего не сломает; проверить это повторно
стоит после правки: `grep -rn "freebie-glisse-hd-q75" .`

## Чего делать нельзя

- Перезаписывать `freebie-glisse-hd-q75.webp` теми же байтами нового кадра.
- Трогать `image` (герой страницы ресурса) в рамках этой задачи.
- Менять `imageAlt` под старую сцену со слайдерами.
- Оставлять старый файл миниатюры в `public/` после смены пути: он станет мусором.
