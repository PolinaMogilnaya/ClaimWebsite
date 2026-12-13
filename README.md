# ClaimWebsite: как запустить

## 1. Положить свои файлы в images/
Имена должны совпадать буква в букву (строчные):
- claim-site-logo.webp (логотип без значка ©, обрезать поля вплотную)
- claim-site-glyph.webp (только ©, прозрачный фон)
- brain-generator-cover.webp (квадрат около 1200×1200)
- polina-360.mp4, sonia-360.mp4 (H.264, белый фон, без звука, желательно до 3–5 МБ)

Проверка: двойной клик по index.html. Все картинки видны. Для мобильного вида сузьте окно браузера и нажмите на ©.

## 2. Купить домен weareclaim.site
Зарегистрируйте его у любого регистратора и подтвердите почту, если попросят.

## 3. Загрузить на GitHub Pages
1. GitHub → New repository → имя ClaimWebsite, Public.
2. Add file → Upload files → перетащите СОДЕРЖИМОЕ папки (не саму папку) → Commit.
3. Settings → Pages → Deploy from a branch → main, / (root) → Save.
4. В поле Custom domain: weareclaim.site → Save.

## 4. Настроить DNS у регистратора
- 4 записи типа A, имя @: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- 1 запись CNAME, имя www: ВАШ_ЛОГИН.github.io
Старые записи A для @ (парковку) удалите. Обновление может занять до суток.
Когда GitHub покажет, что домен проверен, включите Enforce HTTPS.

Проверка: https://weareclaim.site открывается с телефона.

## 5. Индексация
1. Google Search Console → Add property → Domain → weareclaim.site.
2. Добавьте у регистратора TXT-запись, которую покажет сервис → Verify.
3. Sitemaps → добавьте https://weareclaim.site/sitemap.xml
4. URL inspection → для главной и weare.html → Request indexing.
5. Поставьте ссылку на сайт в профилях Instagram, TikTok, YouTube.

## Иконки
Уже лежат в images/ (линейный набор Tabler Icons, tabler.io/icons; для Apple Music — нота).
Свои нарисованные: замените файлы, сохранив имена icon-*.svg (или поменяйте расширение в links.html).

## Шрифт
Helvetica Neue есть на Mac и iPhone. На Windows и Android покажется Arial. Чтобы Helvetica была у всех, нужна купленная веб-лицензия и файл шрифта.

## Где что менять
Тексты: weare.html. Ссылки: links.html. Вид: style.css. Меню: menu.js.
