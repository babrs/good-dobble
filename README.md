# Good Dobble «Байкал»

Сайт Добрый Доббль «Байкал» (Babr Games) на SvelteKit. Клон репозитория `babrs/games` без раздела «Байкальская мафия». Публикуется на GitHub Pages: https://babrs.github.io/good-dobble/

## Разделы

| Маршрут | Содержимое |
| :--- | :--- |
| `/` | главная: каталог товаров (карточки), анонсы |
| `/dobble/` | Good Dobble «Байкал»: 57 символов |
| `/dobble/rules/` | правила Good Dobble |

## Структура

- `src/routes/<раздел>/__components/` — компоненты, которые нужны только одной странице.
- `src/lib/content/` — данные (каталог товаров, игры, правила).
- Общие компоненты и стили — из пакета `babrs-ui`.

## Команды

```sh
npm install
npm run dev      # разработка
npm run build    # статическая сборка в build/ (base = /good-dobble)
```

## Публикация

Workflow `.github/workflows/gh-pages.yml` запускается при каждом push в `main` (а также вручную через `workflow_dispatch`), собирает сайт и публикует его в ветку `gh-pages`.
