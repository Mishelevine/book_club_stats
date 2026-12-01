# Книжечка редакции

Оригинальный персонаж для сайта. Создан встроенной генерацией изображений, прозрачный PNG: `assets/book-mascot.png`. Используется рядом с названием клуба и как иконка вкладки.

Итоговый запрос:

> A single original adorable little closed hardcover book character, front-facing, a cream page block along its right edge, two dark square eyes, a happy pixel smile, short stubby feet and one arm waving. Crisp square-grid pixel-art sprite aesthetic. Muted sage and forest green cover, warm ivory pages, green-charcoal outline, soft pink cheeks. Full body, centered, transparent background, readable at a small website size. No Claude logo, starburst, asterisk, orange crab, text, watermark, props or background.

## Небольшая анимация

`assets/book-mascot-blink.png` — дополнительный кадр с закрытыми глазами. Создан встроенной генерацией изображений с исходным PNG как редактируемым изображением. Запрос:

> Use case: precise-object-edit. Edit target: the supplied transparent PNG of our green pixel-art book mascot. Make exactly ONE change: CLOSE BOTH EYES for a single blinking animation frame. Replace each open eye with a short horizontal dark pixel line, as a friendly relaxed blink. Preserve the original mascot exactly everywhere else: same book, pose, smiling mouth, cheeks, cover decoration, waving arm, feet, silhouette, colors, texture, crisp square pixels, scale, position and 1280x1280 square canvas. Do not move, reshape, redraw or crop any other part. This will alternate with the original in a GIF, so canvas registration and unchanged silhouette are essential. Background must remain genuinely transparent. No extra objects, text, borders, shadows or backdrop.

`scripts/animate-mascot.py` собирает оба изображения в прозрачный GIF 128×128: плавное по времени смещение на 1–2 пикселя и моргание на 120 мс один раз за цикл. Общая длительность цикла 6,9 с. Палитра единая для всех кадров, масштабирование без сглаживания. Исходные PNG остаются неизменными.

Повторная сборка: `python3 scripts/animate-mascot.py`, требуется Pillow. Для обычной сборки сайта эта зависимость не нужна: готовый GIF хранится в репозитории.

Элемент `picture` включает GIF только при `prefers-reduced-motion: no-preference`. При уменьшении движения остаётся исходный статичный PNG. Иконка вкладки всегда статична.

## Танец в первом экране

`assets/book-mascot-dance.gif` — отдельная прозрачная GIF 400×400 вместо трёх строк справа от слогана. Книжечка покачивается влево и вправо, приседает, подпрыгивает с закрытыми глазами, мягко приземляется и возвращается к спокойной улыбке. На компьютере холст имеет ширину 360 px, на планшете — 260 px, на телефоне — 240 px под текстом.

Цикл длится 6,55 с; `loop=0` означает бесконечное повторение. Первый и последний кадры совпадают. Используются единая палитра, прозрачный индекс и `disposal=2`, чтобы при движении не оставались следы. Повторяющиеся неподвижные кадры объединяются при кодировании. При уменьшении движения показывается `assets/book-mascot-dance-still.png` с той же композицией.

Две попытки встроенной генерации новых поз завершились ошибками соединения и не дали изображений. [Последний запрос генерации](book-mascot-dance-generation-prompt.md) сохранён отдельно. Итоговый танец собран из существующих `book-mascot.png` и `book-mascot-blink.png`: движения задаются преобразованиями canvas, без перерисовки исходных изображений. Независимого движения рук, ног и раскрывающихся страниц в этой версии нет. CLI генерации изображений не использовался.

Повторная сборка требует Playwright, Chromium и Pillow только для разработки:

```sh
node scripts/render-mascot-dance.mjs
python3 scripts/animate-mascot-dance.py
npm run build
```

Если зависимости установлены вне проекта, `PLAYWRIGHT_MODULE` задаёт путь к модулю Playwright, а `CHROME_PATH` — путь к исполняемому Chromium/Chrome. Промежуточные кадры находятся в исключённой из Git папке `.qa/dance-frames/`. Для работы сайта нужны только готовые GIF и PNG; дополнительных зависимостей в браузере нет.
