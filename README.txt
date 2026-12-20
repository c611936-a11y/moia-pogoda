МОЯ ПОГОДА — PWA

ВАЖНО: все файлы должны лежать прямо в корне репозитория GitHub Pages, рядом друг с другом. Иконки НЕ нужно помещать в отдельную папку icons/.

Правильная структура:
- index.html
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png
- icon-maskable-512.png
- README.txt, SECURITY-REVIEW.txt, USAGE-COUNTER-SETUP.txt
- usage-counter-worker.js

Чтобы обновить GitHub Pages, распакуй ZIP, открой вложенную папку moia-pogoda-pwa и загрузи ВСЁ ЕЁ СОДЕРЖИМОЕ в корень репозитория. Не загружай саму папку moia-pogoda-pwa как вложенную папку и не создавай папку icons/.

PWA работает только на HTTPS (GitHub Pages подходит). Не запускай index.html через file://.

УСТАНОВКА
Открой https://c611936-a11y.github.io/moia-pogoda/ в Chrome на Android. После исправления Service Worker и доступности иконок Chrome должен предлагать установку приложения. Если ранее открывалась старая версия, очисти данные сайта для c611936-a11y.github.io, затем снова открой адрес в Chrome и дождись загрузки.

ПРОВЕРКА ПОСЛЕ ПУБЛИКАЦИИ
Должны открываться с кодом 200:
- https://c611936-a11y.github.io/moia-pogoda/manifest.webmanifest
- https://c611936-a11y.github.io/moia-pogoda/sw.js
- https://c611936-a11y.github.io/moia-pogoda/icon-192.png
- https://c611936-a11y.github.io/moia-pogoda/icon-512.png
- https://c611936-a11y.github.io/moia-pogoda/icon-maskable-512.png

ОФФЛАЙН
После первого успешного онлайн-открытия кэшируется оболочка приложения. Последний прогноз сохраняется локально и показывается без сети с указанием возраста данных. Новый прогноз и поиск города требуют интернета.

ДАННЫЕ И ПРИВАТНОСТЬ
Прогноз и геокодирование выполняются через Open-Meteo. Выбранное место и последний прогноз хранятся локально на устройстве. Счётчик статистики выключен по умолчанию (USAGE_COUNTER_URL пустой).
