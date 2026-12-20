# Mesto — лабораторная работа № 4, вариант 18

Локальная фотогалерея с ES6-модулями, Vite, валидацией форм и экспортом/импортом карточек в JSON. Серверный API и база данных не требуются. Начальные карточки и изображения поставляются в проекте.

## Запуск

Требуется Node.js 20.19+ (для ветки 22 — 22.12+).

```sh
npm ci
npm run dev
```

Vite автоматически откроет страницу в браузере.

## Сборка

```sh
npm run build
npm run preview
```

Готовые статические файлы находятся в `dist/`.

## Вариант 18

Поле артикула карточки имеет формат `RU-1234` (`^[A-Z]{2}-\d{4}$`). Модуль `dataExport.js` экспортирует текущий массив карточек, включая лайки, и импортирует JSON-файл. Импорт проверяет все записи и после подтверждения заменяет текущий список. При ошибке исходные карточки остаются неизменными. Например:

```json
[
  { "name": "Алтай", "link": "https://example.com/altai.jpg", "article": "RU-1234", "liked": true }
]
```

Ссылки на внешние изображения должны использовать HTTP(S); ссылки `./images/...` предназначены для локальных демонстрационных файлов. Поле `liked` необязательное при импорте (по умолчанию `false`). Экспорт содержит ссылки, а не файлы внешних изображений. Изменения хранятся в оперативной памяти страницы; после перезагрузки возвращаются исходные карточки. Для сохранения текущего списка можно использовать экспорт JSON.

## Публикация на GitHub Pages

Сохранена настройка публикации из исходного проекта. Для публикации лабораторной используйте отдельный репозиторий сборки, чтобы не перезаписать предыдущую работу. Перед запуском `npm run deploy` задайте переменную окружения `PUBLIC_PAGES_REPO` с URL нужного репозитория. Например, в PowerShell:

```powershell
$env:PUBLIC_PAGES_REPO = "https://github.com/USERNAME/REPOSITORY.git"
npm run deploy
```

Для GitHub Actions используются секреты `PUBLIC_PAGES_TOKEN`, `PUBLIC_PAGES_REPO` (в формате `owner/repo`) и при необходимости `PUBLIC_PAGES_BRANCH`.

## Демонстрационные изображения

В исходном архиве фотографии отсутствовали. Для автономного запуска добавлены локальные образцы:

- `temple.jpg` — Daniel Buechele, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [источник](https://www.flickr.com/photos/danielbuechele/6061409035/), из набора scikit-learn.
- `flowers.jpg` — vultilion, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [источник](https://www.flickr.com/photos/vultilion/6056698931/), из набора scikit-learn.
- `rocket.jpg` — SpaceX, public domain, образец `rocket` из scikit-image.
- `galaxies.jpg` — NASA/Hubble, public domain, образец `hubble_deep_field` из scikit-image.
- `coffee.jpg` — Rachel Michetti, CC0, образец `coffee` из scikit-image (конвертирован в JPEG).
- `camera.jpg` — Lav Varshney, CC0, образец `camera` из scikit-image (конвертирован в JPEG).
