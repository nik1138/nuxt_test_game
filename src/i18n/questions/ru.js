// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что лучше всего описывает Nuxt в экосистеме Vue?",
    "options": [
      "Мета-фреймворк, добавляющий поверх Vue соглашения, SSR и серверный движок",
      "CSS-фреймворк для стилизации приложений на Vue",
      "Библиотека управления состоянием, похожая на Vuex",
      "Инструмент сборки, создающий только статические HTML-файлы"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt — это мета-фреймворк с чёткими собственными соглашениями, построенный на Vue и предоставляющий файловую маршрутизацию, рендеринг на стороне сервера, автоимпорт и серверный движок Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "В проекте Nuxt 4 по умолчанию компоненты страниц находятся в каком каталоге?",
    "options": [
      "pages/",
      "app/pages/",
      "src/pages/",
      "app/views/"
    ],
    "correctIndex": 1,
    "explanation": "В Nuxt 4 каталог app/ является исходным по умолчанию, поэтому страницы кладут в app/pages/, и они автоматически отображаются на маршруты.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Какой файл используется для настройки приложения Nuxt во время сборки?",
    "options": [
      "vite.config.ts",
      "app.vue",
      "nuxt.config.ts",
      "package.json"
    ],
    "correctIndex": 2,
    "explanation": "Файл nuxt.config.ts (или .js/.mjs) — это главный конфигурационный файл, который Nuxt читает во время сборки и разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Какой раздел runtimeConfig доступен в браузере?",
    "options": [
      "private",
      "secret",
      "client",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Значения из runtimeConfig.public сериализуются в клиентскую полезную нагрузку; приватные значения верхнего уровня остаются только на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какая переменная окружения переопределяет runtimeConfig.public.apiBase во время выполнения?",
    "options": [
      "NUXT_PUBLIC_API_BASE",
      "NUXT_API_BASE",
      "PUBLIC_API_BASE",
      "VITE_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt отображает переменные окружения с префиксом NUXT_ на ключи runtimeConfig; для публичных ключей используется NUXT_PUBLIC_ с последующим путём в верхнем регистре в стиле camelCase.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что Nuxt делает с composable-функциями, помещёнными в app/composables/?",
    "options": [
      "Собирает их как отдельные серверные маршруты",
      "Автоматически импортирует их, чтобы можно было использовать без явных операторов import",
      "Преобразует их в компоненты Vue",
      "Требует ручного импорта в каждом компоненте"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt сканирует app/composables/ и автоматически импортирует их экспорты в приложение, чтобы их можно было напрямую вызывать в компонентах и страницах.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Какая команда генерирует объявления типов .nuxt и tsconfig.json для проекта Nuxt?",
    "options": [
      "nuxi build",
      "nuxi generate",
      "nuxi prepare",
      "nuxi dev"
    ],
    "correctIndex": 2,
    "explanation": "Команда nuxi prepare создаёт каталог .nuxt со сгенерированными типами и tsconfig.json, обеспечивая поддержку TypeScript в редакторе.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Как ведёт себя компонент DevOnly в Nuxt?",
    "options": [
      "Скрывает содержимое от поисковых систем",
      "Рендерит дочерние элементы только на сервере",
      "Добавляет на страницу баннер для разработки",
      "Рендерит дочерние элементы только во время разработки и удаляет их в продакшн-сборках"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly оборачивает контент, который должен показываться только в разработке; этот контент удаляется из продакшн-сборок.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какой режим рендеринга генерирует полный HTML для каждой страницы на сервере во время запроса?",
    "options": [
      "Рендеринг на стороне сервера (SSR)",
      "Рендеринг на стороне клиента (SPA)",
      "Генерация статического сайта",
      "Инкрементальная статическая регенерация"
    ],
    "correctIndex": 0,
    "explanation": "При SSR Nuxt рендерит страницу в HTML при каждом запросе с помощью Nitro, а затем выполняет гидратацию в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "В режиме SSR Nuxt когда создаётся начальный HTML страницы?",
    "options": [
      "Только в браузере после загрузки JavaScript",
      "На сервере для каждого входящего запроса",
      "Один раз во время сборки для всех страниц",
      "Только когда пользователь перемещается на стороне клиента"
    ],
    "correctIndex": 1,
    "explanation": "SSR создаёт HTML на сервере для каждого запроса, что улучшает первую отрисовку и SEO до того, как клиент перехватит управление.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что означает гидратация в приложении Nuxt?",
    "options": [
      "Рендеринг HTML на сервере",
      "Сжатие ресурсов перед деплоем",
      "Привязка Vue интерактивности к HTML, отрендеренному на сервере, в браузере",
      "Кэширование ответов API на сервере"
    ],
    "correctIndex": 2,
    "explanation": "После того как SSR доставил HTML, Vue выполняет гидратацию DOM на клиенте, привязывая обработчики событий и реактивное состояние без пересоздания разметки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Как настроить приложение Nuxt на работу как чистое клиентское SPA?",
    "options": [
      "Установить ssr: true в nuxt.config.ts",
      "Добавить страницу spa.vue",
      "Установить target: spa в nuxt.config.ts",
      "Установить ssr: false в nuxt.config.ts"
    ],
    "correctIndex": 3,
    "explanation": "Установка ssr: false отключает рендеринг на стороне сервера, поэтому Nuxt отдаёт одну HTML-оболочку и рендерит всё в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Какая команда Nuxt предварительно рендерит страницы в статические HTML-файлы?",
    "options": [
      "nuxi generate",
      "nuxi build",
      "nuxi dev",
      "nuxi prepare"
    ],
    "correctIndex": 0,
    "explanation": "Команда nuxi generate собирает приложение и предварительно рендерит маршруты в статические файлы, которые можно отдавать с любого статического хостинга.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Какую роль играет Nitro в приложении Nuxt?",
    "options": [
      "Это препроцессор CSS",
      "Это серверный движок, обрабатывающий серверные маршруты и выходные данные деплоя",
      "Это клиентский роутер",
      "Это сканер автоимпорта компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Nitro — это серверный движок Nuxt: он обеспечивает маршруты server/api, обрабатывает SSR и создаёт переносимую продакшн-сборку сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "В каком каталоге следует создавать файлы, определяющие конечные точки API?",
    "options": [
      "app/api/",
      "app/pages/api/",
      "server/api/",
      "public/api/"
    ],
    "correctIndex": 2,
    "explanation": "Файлы в server/api/ преобразуются Nitro в конечные точки API, например server/api/hello.ts отдаётся по адресу /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Какому URL соответствует app/pages/index.vue?",
    "options": [
      "/index",
      "/home",
      "/app",
      "/"
    ],
    "correctIndex": 3,
    "explanation": "Файловая маршрутизация Nuxt отображает index.vue на корневой путь его каталога, то есть / для корня pages.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Где по умолчанию хранятся компоненты макетов (layouts) Nuxt?",
    "options": [
      "app/layouts/",
      "app/components/layouts/",
      "layouts/",
      "app/pages/layouts/"
    ],
    "correctIndex": 0,
    "explanation": "Макеты находятся в app/layouts/ и ссылаются на них со страниц через параметры layout в definePageMeta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Как Nuxt обрабатывает однофайловые компоненты Vue, помещённые в app/components/?",
    "options": [
      "Рассматривает их как серверные маршруты",
      "Автоматически импортирует их, чтобы можно было использовать по имени файла без ручных импортов",
      "Игнорирует их, если они не зарегистрированы вручную",
      "Преобразует их в страницы"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt сканирует app/components/ и автоматически импортирует каждый компонент, позволяя использовать его напрямую в шаблонах по имени файла.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какой из перечисленных composable в Nuxt предназначен для общего состояния, дружелюбного к SSR?",
    "options": [
      "useRef",
      "useStore",
      "useState",
      "useReactive"
    ],
    "correctIndex": 2,
    "explanation": "useState создаёт реактивное состояние, общее для сервера и клиента, и сериализуемое в полезную нагрузку, чтобы избежать несоответствий гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "В каком каталоге размещают плагины Nuxt, чтобы они запускались до монтирования приложения?",
    "options": [
      "app/utils/",
      "server/plugins/",
      "plugins/",
      "app/plugins/"
    ],
    "correctIndex": 3,
    "explanation": "Клиентские и общие плагины в app/plugins/ загружаются автоматически до создания приложения Vue; серверные плагины помещают в server/plugins/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Где Nuxt ищет локальные модули в проекте?",
    "options": [
      "modules/",
      "app/modules/",
      "server/modules/",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "Локальные модули Nuxt помещают в каталог modules/, и они загружаются автоматически при старте Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какой каталог содержит именованное маршрутное middleware в Nuxt?",
    "options": [
      "app/plugins/",
      "app/middleware/",
      "server/middleware/",
      "app/router/"
    ],
    "correctIndex": 1,
    "explanation": "Именованное маршрутное middleware находится в app/middleware/ и выбирается через definePageMeta; серверное middleware помещают в server/middleware/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Какой composable создаёт ошибку, обрабатываемую Nuxt с полноэкранной страницей ошибки?",
    "options": [
      "useError",
      "throwError",
      "createError",
      "defineError"
    ],
    "correctIndex": 2,
    "explanation": "createError создаёт объект ошибки со statusCode и statusMessage, который Nuxt рендерит через свой слой обработки ошибок.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Какой файл настраивает общеприложенческую страницу ошибки в Nuxt 4?",
    "options": [
      "error.vue в корне проекта",
      "app/pages/error.vue",
      "app/layouts/error.vue",
      "app/error.vue"
    ],
    "correctIndex": 3,
    "explanation": "Размещение app/error.vue переопределяет страницу ошибок Nuxt по умолчанию как для клиентских, так и для серверных ошибок.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Какое имя файла определяет маршрут /users/:id в Nuxt?",
    "options": [
      "users/[id].vue",
      "users/:id.vue",
      "users/id.vue",
      "users/{id}.vue"
    ],
    "correctIndex": 0,
    "explanation": "Квадратные скобки обозначают динамические параметры маршрута, поэтому app/pages/users/[id].vue соответствует /users/123 и открывает параметр id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какой composable в Nuxt получает данные на сервере и сериализует результат в полезную нагрузку?",
    "options": [
      "useState",
      "useAsyncData",
      "useFetchCache",
      "useRoute"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData выполняет асинхронную функцию, дедуплицирует запросы и передаёт разрешённые данные на клиент через полезную нагрузку Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "На чём useFetch внутри себя является обёрткой?",
    "options": [
      "useState и window.fetch",
      "useRoute и axios",
      "useAsyncData и утилита $fetch",
      "defineEventHandler и readBody"
    ],
    "correctIndex": 2,
    "explanation": "useFetch внутри вызывает useAsyncData с $fetch, что даёт учитывающую SSR загрузку данных с реактивной обработкой URL и ключей.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какую проблему решает useState по сравнению с обычным Vue ref в приложении Nuxt?",
    "options": [
      "Автоматически сохраняет состояние в localStorage",
      "Превращает состояние в вычисляемое свойство",
      "Отключает гидратацию для этого состояния",
      "Делит состояние между сервером и клиентом через полезную нагрузку и избегает дублирующей инициализации"
    ],
    "correctIndex": 3,
    "explanation": "useState использует уникальный ключ, чтобы сохранять один экземпляр состояния на запрос, и сериализует его, чтобы клиент гидратировался с идентичными значениями.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какой composable в Nuxt рекомендован для простого глобального реактивного состояния?",
    "options": [
      "useState",
      "useAsyncData",
      "useRuntimeConfig",
      "useHead"
    ],
    "correctIndex": 0,
    "explanation": "useState — это встроенное решение для лёгкого глобального состояния, дружелюбного к SSR и общего для компонентов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Какая функция определяет обработчик событий Nitro для маршрута API?",
    "options": [
      "defineNuxtRouteMiddleware",
      "defineEventHandler",
      "definePageMeta",
      "defineNuxtComponent"
    ],
    "correctIndex": 1,
    "explanation": "defineEventHandler из Nitro и h3 оборачивает функцию, которая получает событие и возвращает ответ для серверного маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Какая утилита читает и разбирает JSON-тело POST-запроса в обработчике Nitro?",
    "options": [
      "getBody(event)",
      "parseRequest(event)",
      "readBody(event)",
      "useBody(event)"
    ],
    "correctIndex": 2,
    "explanation": "Nitro и h3 предоставляют readBody(event) для разбора входящего тела запроса, что обычно используется для обработчиков POST и PUT.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какая опция useFetch не даёт запросу выполняться автоматически во время setup?",
    "options": [
      "lazy: false",
      "server: true",
      "watch: true",
      "immediate: false"
    ],
    "correctIndex": 3,
    "explanation": "Установка immediate: false откладывает выполнение до вызова refresh() или execute(), что полезно для отложенных или управляемых формами запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какая опция useFetch говорит Nuxt повторно выполнять запрос при изменении реактивной зависимости?",
    "options": [
      "watch",
      "immediate",
      "lazy",
      "dedupe"
    ],
    "correctIndex": 0,
    "explanation": "Опция watch принимает реактивные источники, которые запускают повторную загрузку при изменении их значений.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Какой composable в Nuxt задаёт заголовок документа и meta-описание с гарантией типов?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useMeta",
      "useDocument"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta отображает SEO-поля, такие как title и description, на правильные HTML-теги с полной безопасностью типов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Какая команда открывает Nuxt DevTools для проекта?",
    "options": [
      "nuxi inspect",
      "nuxi dev --devtools",
      "nuxi devtools",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "Команда nuxi devtools открывает интерфейс Nuxt DevTools, а DevTools также можно переключать из nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какой каталог содержит выходные данные продакшн-сервера после запуска nuxi build?",
    "options": [
      ".nuxt",
      "dist",
      "build",
      ".output"
    ],
    "correctIndex": 3,
    "explanation": "Команда nuxi build создаёт серверный бандл Nitro в .output, который можно развернуть на Node, serverless или edge-платформах.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Какой тестовый раннер является рекомендуемым по умолчанию для модульного тестирования composable-функций и компонентов Nuxt?",
    "options": [
      "Vitest",
      "Jest",
      "Mocha",
      "Karma"
    ],
    "correctIndex": 0,
    "explanation": "Руководство по тестированию Nuxt рекомендует Vitest вместе с @nuxt/test-utils для быстрых модульных и компонентных тестов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Какой компонент, предоставляемый Nuxt Image, рендерит оптимизированное адаптивное изображение?",
    "options": [
      "NuxtPicture",
      "NuxtImg",
      "img",
      "Image"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt Image предоставляет NuxtImg для оптимизированных одиночных изображений и NuxtPicture для адаптивных элементов picture.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Какой модуль Nuxt может самостоятельно хостить и оптимизировать шрифты Google?",
    "options": [
      "@nuxt/image",
      "@nuxt/icons",
      "@nuxt/fonts",
      "@nuxt/meta"
    ],
    "correctIndex": 2,
    "explanation": "Модуль @nuxt/fonts скачивает и самостоятельно хостит шрифты, автоматически внедряя оптимизированные правила font-face.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Куда следует помещать глобальные CSS-файлы, чтобы Nuxt мог подключить их через nuxt.config?",
    "options": [
      "server/assets/",
      "public/css/",
      "static/css/",
      "app/assets/css/"
    ],
    "correctIndex": 3,
    "explanation": "Распространённое соглашение — app/assets/css/ для глобальных таблиц стилей, на которые ссылаются через массив css в nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Какой модуль обычно используют для добавления интернационализации в приложение Nuxt?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxtjs/auth",
      "@nuxtjs/sitemap",
      "@nuxtjs/robots"
    ],
    "correctIndex": 0,
    "explanation": "Модуль @nuxtjs/i18n предоставляет определение локали, переведённые маршруты и лениво загружаемые файлы сообщений для приложений Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Какая техника уменьшает объём поставляемого JavaScript за счёт откладывания работы во время гидратации?",
    "options": [
      "Отключение всех автоимпортов",
      "Откладывание гидратации некритичных компонентов до необходимости",
      "Полное удаление SSR",
      "Встраивание каждого вызова API в страницу"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt поддерживает стратегии ленивой гидратации, чтобы тяжёлые компоненты гидратировались только когда они видны или в простое, улучшая производительность загрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "hydration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Какая возможность Nuxt помогает держать секреты доступными только на сервере?",
    "options": [
      "runtimeConfig.public",
      "app.vue",
      "Приватные значения runtimeConfig без ключа public",
      "ClientOnly"
    ],
    "correctIndex": 2,
    "explanation": "Ключи runtimeConfig верхнего уровня доступны только на сервере; клиенту передаются только значения, помещённые под public.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Что делает установка server: false в useAsyncData?",
    "options": [
      "Принудительно кэширует данные навсегда",
      "Полностью отключает composable",
      "Заставляет запрос выполняться дважды на сервере",
      "Пропускает загрузку данных во время рендеринга на стороне сервера"
    ],
    "correctIndex": 3,
    "explanation": "При server: false загрузка происходит только на клиенте, поэтому данных нет в HTML, отрендеренном на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какой composable читает runtimeConfig внутри компонента?",
    "options": [
      "useRuntimeConfig",
      "useConfig",
      "useEnv",
      "useAppConfig"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig возвращает объединённую рантайм-конфигурацию, включая публичные значения, доступные на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "В каком каталоге верхнего уровня находится серверный код Nitro в проекте Nuxt?",
    "options": [
      "app/server/",
      "server/",
      "src/server/",
      "nitro/"
    ],
    "correctIndex": 1,
    "explanation": "Каталог server/ содержит маршруты API, серверное middleware и плагины Nitro — всё это обрабатывает серверный движок.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Какая опция nuxt.config.ts регистрирует глобальную таблицу стилей для всего приложения?",
    "options": [
      "styles: []",
      "assets: []",
      "css: []",
      "head: []"
    ],
    "correctIndex": 2,
    "explanation": "Опция css принимает массив путей к файлам, которые Nuxt глобально подключает на каждой странице.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Как применить к странице middleware с именем auth?",
    "options": [
      "defineNuxtConfig({ middleware: \"auth\" })",
      "Добавить компонент Middleware со свойством name",
      "Поместить файл auth.vue в app/pages/",
      "definePageMeta({ middleware: \"auth\" })"
    ],
    "correctIndex": 3,
    "explanation": "definePageMeta регистрирует именованное middleware для страницы, и Nuxt запускает его до завершения навигации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что такое извлечение полезной нагрузки (payload extraction) в Nuxt?",
    "options": [
      "Сериализация серверных данных и состояния в HTML, чтобы клиент мог выполнить гидратацию без повторной загрузки",
      "Извлечение CSS в отдельные файлы",
      "Удаление неиспользуемых серверных маршрутов во время сборки",
      "Разбиение JavaScript на меньшие чанки"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt встраивает полезную нагрузку в отрендеренный HTML, чтобы данные, полученные на сервере, были доступны во время клиентской гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какая ситуация обычно вызывает несоответствие гидратации в Nuxt?",
    "options": [
      "Использование useFetch на сервере",
      "Рендеринг разной разметки на сервере и клиенте, например использование случайного значения во время рендера",
      "Определение макета",
      "Установка заголовка страницы через useSeoMeta"
    ],
    "correctIndex": 1,
    "explanation": "Несоответствия гидратации возникают, когда вывод сервера и клиента различается; для браузерных API используйте ClientOnly или детерминированные значения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n```\n\nЧто будет результатом сборки этого приложения?",
    "options": [
      "Каждая страница предварительно рендерится во время сборки",
      "Сервер рендерит HTML при каждом запросе",
      "Приложение полностью рендерится в браузере как SPA",
      "Nuxt не соберётся, потому что ssr должен быть строкой"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false переключает Nuxt в режим SPA, создавая одну HTML-оболочку с рендерингом на стороне клиента.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n```\n\nКакое значение доступно в браузере?",
    "options": [
      "Только apiSecret",
      "И apiBase, и apiSecret",
      "Ни одно значение",
      "Только apiBase"
    ],
    "correctIndex": 3,
    "explanation": "Клиенту открыты только ключи из runtimeConfig.public; apiSecret остаётся только на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "```\n# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nЧто вернёт useRuntimeConfig().public.apiBase во время выполнения?",
    "options": [
      "https://api.example.com",
      "/api",
      "undefined",
      "NUXT_PUBLIC_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE переопределяет runtimeConfig.public.apiBase во время выполнения, поэтому побеждает значение из окружения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "```\n// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n```\n\nПочему это работает без импорта?",
    "options": [
      "Собирает их как отдельные серверные маршруты",
      "Nuxt автоматически импортирует экспорты из app/composables/",
      "Преобразует их в компоненты Vue",
      "Требует ручного импорта в каждом компоненте"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt сканирует app/composables/ и регистрирует их экспорты для автоимпорта по всему приложению.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "```\n// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n```\n\nДля чего нужно расширять .nuxt/tsconfig.json?",
    "options": [
      "Чтобы отключить проверку TypeScript",
      "Чтобы загрузить CSS-модули Nuxt",
      "Чтобы унаследовать сгенерированные Nuxt пути и типы",
      "Чтобы настроить правила маршрутов SSR"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный .nuxt/tsconfig.json содержит типы автоимпортов и алиасы, которые проекты расширяют для корректного вывода типов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "```\n<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n```\n\nЧто произойдёт в продакшн-сборке?",
    "options": [
      "Этот контент отрендерится только на сервере",
      "Это вызовет ошибку сборки",
      "Он станет компонентом ClientOnly",
      "Содержимое панели отладки не будет отрендерено"
    ],
    "correctIndex": 3,
    "explanation": "Дочерние элементы DevOnly удаляются из продакшн-сборок, поэтому отладочный контент никогда не появится.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n```\n\nПо какому URL отдаётся этот обработчик?",
    "options": [
      "/api/hello",
      "/hello",
      "/server/api/hello",
      "/api/hello.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nitro отображает server/api/hello.ts на конечную точку /api/hello и сериализует возвращаемый объект в JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "```\nconst { data, pending } = await useFetch(\"/api/items\")\n```\n\nЧто в Nuxt показывает pending?",
    "options": [
      "Выполнена ли гидратация компонента",
      "Выполняется ли сейчас запрос загрузки",
      "Находится ли страница в продакшене",
      "Были ли данные закэшированы"
    ],
    "correctIndex": 1,
    "explanation": "useFetch возвращает pending, чтобы отражать текущее состояние выполняющегося запроса, пока он разрешается.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n```\n\nЧто меняет lazy: true?",
    "options": [
      "Данные никогда не загружаются на сервере",
      "Запрос кэшируется навсегда",
      "Навигация не блокируется, пока данные загружаются",
      "Ключ игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "При lazy: true асинхронная функция разрешается после навигации, поэтому данные могут изначально быть null, и это нужно обрабатывать в шаблоне.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "```\nconst user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n```\n\nКакое утверждение верно?",
    "options": [
      "Состояние сбрасывается при каждой навигации",
      "Состояние хранится в localStorage",
      "Состояние доступно только на сервере",
      "Состояние общее для компонентов и сериализуется на клиент"
    ],
    "correctIndex": 3,
    "explanation": "useState хранит один дружелюбный к SSR экземпляр на запрос по ключу \"user\" и передаёт его через полезную нагрузку.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n```\n\nЧто произойдёт при навигации неавторизованного пользователя?",
    "options": [
      "Его перенаправит на /login",
      "Покажется страница ошибки",
      "Навигация продолжится как обычно",
      "На сервере middleware пропускается"
    ],
    "correctIndex": 0,
    "explanation": "Возврат navigateTo из маршрутного middleware перенаправляет навигацию на указанный путь.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "```\n// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n```\n\nКакие две возможности настроены?",
    "options": [
      "Плагин и компонент",
      "Именованное middleware и макет",
      "Серверный маршрут и хранилище",
      "Тег head и CSS-файл"
    ],
    "correctIndex": 1,
    "explanation": "definePageMeta объявляет параметры уровня страницы, такие как middleware и layout, для этого маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "middleware",
      "layouts"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n```\n\nЧто выведет посещение /users/42?",
    "options": [
      "[id]",
      "undefined",
      "42",
      "/users/42"
    ],
    "correctIndex": 2,
    "explanation": "Динамический сегмент [id] доступен как route.params.id, поэтому выведенное значение — строка \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\" })\n```\n\nЧто будет результатом в Nuxt?",
    "options": [
      "Приложение молча проигнорирует ошибку",
      "Будет залогировано предупреждение, но страница всё равно отрендерится",
      "Nuxt перенаправит на главную страницу",
      "Nuxt отрендерит страницу ошибки со статусом 404"
    ],
    "correctIndex": 3,
    "explanation": "createError создаёт объект ошибки, который Nuxt обрабатывает, рендеря страницу ошибки с указанным кодом состояния.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n```\n\nЧто это создаёт?",
    "options": [
      "Тег title и тег meta с описанием",
      "Новый маршрут",
      "Серверный ответ API",
      "Компонент макета"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta отображает свои ключи на соответствующие теги head для SEO.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n```\n\nЧто вернёт отправка POST { \"ok\": true }?",
    "options": [
      "Пустой ответ",
      "{ \"ok\": true } в формате JSON",
      "Ошибка 405",
      "Исходные заголовки запроса"
    ],
    "correctIndex": 1,
    "explanation": "Суффикс .post.ts ограничивает метод POST, readBody разбирает JSON-тело, а его возврат отправляет тело обратно в формате JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n```\n\nЧто доступно вызывающим?",
    "options": [
      "undefined, потому что секреты скрыты",
      "Только публичная конфигурация",
      "Приватное значение apiSecret с сервера",
      "Ошибка, потому что useRuntimeConfig доступен только на клиенте"
    ],
    "correctIndex": 2,
    "explanation": "Серверный код может читать приватные ключи runtimeConfig; они скрыты только от клиентского бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nitro"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n```\n\nЧто делает nuxi generate с /about?",
    "options": [
      "Полностью пропускает /about",
      "Отдаёт /about только во время выполнения",
      "Перенаправляет /about на /",
      "Предварительно рендерит /about в статический HTML-файл"
    ],
    "correctIndex": 3,
    "explanation": "Маршруты предрендера, перечисленные в конфигурации Nitro, генерируются как статический HTML во время nuxi generate.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n```\n\nКакой эффект для страниц /admin?",
    "options": [
      "Они рендерятся только на стороне клиента",
      "Они полностью статические",
      "Они рендерятся на сервере дважды",
      "Они возвращают 404"
    ],
    "correctIndex": 0,
    "explanation": "Правила маршрутов гибридного рендеринга позволяют отключить SSR для совпадающих путей, создавая оболочку SPA для этих маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "```\n<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n```\n\nЗачем здесь нужен ClientOnly?",
    "options": [
      "Чтобы предварительно отрендерить div во время сборки",
      "Чтобы не рендерить на сервере значения, доступные только в браузере",
      "Чтобы закэшировать компонент",
      "Чтобы сделать его серверным компонентом"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly пропускает серверный рендеринг своего содержимого, предотвращая несоответствия для значений, существующих только в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "```\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n```\n\nЧто произойдёт для /blocked?",
    "options": [
      "Пользователя перенаправит домой",
      "Будет выброшена ошибка 500",
      "Навигация будет прервана, и пользователь останется на текущей странице",
      "Маршрут отрендерится как обычно"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation останавливает текущую навигацию без перенаправления на другой маршрут.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "```\n// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n```\n\nКак компоненты получают доступ к greet?",
    "options": [
      "useState(\"greet\")",
      "useRuntimeConfig().greet",
      "useRoute().greet",
      "useNuxtApp().$greet()"
    ],
    "correctIndex": 3,
    "explanation": "Значения, предоставленные плагином, доступны на экземпляре приложения Nuxt через useNuxtApp().$greet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "auto-imports"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtPage />\n</template>\n```\n\nЧто нужно, чтобы страницы рендерились?",
    "options": [
      "app.vue должен содержать NuxtPage для отображения совпадающих маршрутов",
      "Должен существовать каталог layouts/",
      "SSR должен быть отключён",
      "Должен быть определён серверный маршрут"
    ],
    "correctIndex": 0,
    "explanation": "NuxtPage — это компонент, который рендерит текущую совпадающую страницу; без него страницы не появятся.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nЧто делает NuxtLayout?",
    "options": [
      "Регистрирует серверный маршрут",
      "Оборачивает страницу выбранным макетом",
      "Отключает гидратацию",
      "Создаёт новое middleware"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout рендерит активный макет вокруг содержимого своего слота, позволяя создавать общую оболочку страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nКогда это запускается?",
    "options": [
      "Только в браузере",
      "Только во время сборки",
      "При каждом серверном запросе до обработки маршрутами",
      "Только для статических файлов"
    ],
    "correctIndex": 2,
    "explanation": "Серверное middleware в server/middleware/ запускается при каждом входящем запросе до обработчика маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n```\n\nЧто произойдёт?",
    "options": [
      "Оба запроса выполнятся независимо",
      "Будет выброшена ошибка дублирующего ключа",
      "Второй вызов вернёт null",
      "Второй вызов повторно использует результат первого из-за общего ключа"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData дедуплицирует по ключу, поэтому второй вызов с тем же ключом возвращает закэшированный результат первого.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "```\nconst id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n```\n\nЧто сделает изменение id на 2?",
    "options": [
      "Повторно загрузит данные с /api/items/2",
      "Сохранит данные с /api/items/1",
      "Выбросит ошибку гидратации",
      "Перейдёт на новую страницу"
    ],
    "correctIndex": 0,
    "explanation": "Опция watch заставляет useFetch повторно выполняться при изменении id, обновляя data новым ответом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n```\n\nКакой эффект?",
    "options": [
      "Tailwind CSS устанавливается глобально на машину",
      "Nuxt загружает модуль Tailwind при старте",
      "Создаётся новый маршрут API",
      "SSR отключается"
    ],
    "correctIndex": 1,
    "explanation": "Массив modules регистрирует модули Nuxt, расширяющие приложение конфигурацией, плагинами и компонентами.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "```\nexport default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n```\n\nЧто возвращает этот обработчик?",
    "options": [
      "Тело запроса",
      "Код состояния ответа",
      "Значение заголовка запроса x-token",
      "Полный объект заголовков"
    ],
    "correctIndex": 2,
    "explanation": "getHeader читает один заголовок запроса из входящего события; отсутствующий заголовок возвращает undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n```\n\nДля чего используется error?",
    "options": [
      "Это текущий объект маршрута",
      "Это конфигурация Nuxt",
      "Это runtimeConfig",
      "Он открывает statusCode и message из обрабатываемой ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt передаёт объект ошибки в app/error.vue, чтобы вы могли показывать коды состояния и сообщения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "npx nuxi generate\n\nКакое утверждение об этой команде верно?",
    "options": [
      "Она собирает приложение и предварительно рендерит маршруты в статические файлы",
      "Она только запускает сервер разработки",
      "Она генерирует только типы TypeScript",
      "Она автоматически деплоит на Netlify"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate выполняет продакшн-сборку с последующим статическим предрендером маршрутов в .output/public.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nЧто это включает?",
    "options": [
      "Только рендеринг на стороне сервера",
      "Nuxt DevTools во время разработки",
      "Автоматическое тестирование",
      "Статическую генерацию"
    ],
    "correctIndex": 1,
    "explanation": "Опция devtools включает Nuxt DevTools, предоставляющие проверку компонентов и отладку.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "```\n// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n```\n\nДля какого тестового раннера предназначен этот хелпер?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt test-utils предоставляет хелперы, работающие с Vitest для модульного и сквозного тестирования.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n```\n\nКакой модуль предоставляет этот компонент?",
    "options": [
      "@nuxt/fonts",
      "@nuxt/icon",
      "@nuxt/assets",
      "@nuxt/image"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image предоставляет NuxtImg для оптимизации и изменения размера изображений на лету.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nЧто делает эта команда?",
    "options": [
      "Запускает vue-tsc по проекту TypeScript, сгенерированному Nuxt",
      "Только форматирует код",
      "Собирает статический HTML",
      "Запускает dev-сервер"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck запускает проверку типов с использованием сгенерированного .nuxt/tsconfig.json.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n```\n\nКакой эффект?",
    "options": [
      "Обработчик запускается при каждом запросе без кэша",
      "Ответ кэшируется Nitro до 60 секунд",
      "Ответ кэшируется только в браузере",
      "Выбросится ошибка, потому что кэширование требует модуль"
    ],
    "correctIndex": 1,
    "explanation": "defineCachedEventHandler сохраняет результат обработчика в кэше Nitro на maxAge секунд, уменьшая повторяющиеся вычисления.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n```\n\nЕсли runtimeConfig.public.apiBase по умолчанию равен /api, что произойдёт в dev?",
    "options": [
      "Он останется /api, потому что побеждают значения по умолчанию",
      "Он станет undefined",
      "Он разрешится в /dev-api из файла .env",
      "Nuxt игнорирует файлы .env"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt загружает файлы .env в process.env, а переменные с префиксом NUXT_ переопределяют значения runtimeConfig по умолчанию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n```\n\nКак рендерится главная страница?",
    "options": [
      "Только на стороне клиента",
      "На сервере при каждом запросе",
      "Вообще не рендерится",
      "Предварительно рендерится во время сборки"
    ],
    "correctIndex": 3,
    "explanation": "Правило маршрута prerender генерирует главную страницу как статический HTML во время сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation",
      "nuxt-config"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "```\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n```\n\nВо время SSR где загружаются эти данные?",
    "options": [
      "На сервере и внедряются в полезную нагрузку",
      "Только в браузере после гидратации",
      "Только во время сборки",
      "Из localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useFetch запускается на сервере во время SSR и сериализует результат, чтобы клиент гидратировался без дублирующего запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch",
      "payload-extraction"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "```\n// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n```\n\nГде data доступны сразу после гидратации?",
    "options": [
      "Только после новой клиентской загрузки",
      "Из полезной нагрузки Nuxt, встроенной в HTML",
      "Из localStorage",
      "Они всегда undefined"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData сериализует результат в полезную нагрузку, чтобы клиент мог повторно использовать его без повторной загрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "npx nuxi build\n\nВ каком каталоге находится готовый к развёртыванию вывод сервера Nitro?",
    "options": [
      ".nuxt",
      "dist",
      ".output",
      ".next"
    ],
    "correctIndex": 2,
    "explanation": "Продакшн-серверный бандл записывается в .output и может быть развёрнут на Node или serverless-платформах.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n```\n\nКакое утверждение о соглашениях Nuxt верно?",
    "options": [
      "Исходного каталога по умолчанию нет",
      "Весь код должен находиться в корне проекта",
      "srcDir влияет только на CSS-файлы",
      "Страницы по умолчанию находятся в srcDir/pages"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 4 по умолчанию использует srcDir = app/, поэтому страницы, компоненты и composable-функции разрешаются относительно app/.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "app/\n  components/\n  composables/\n  pages/\nserver/\n  api/\n\nКакой путь содержит конечную точку API Nitro?",
    "options": [
      "server/api/",
      "app/components/",
      "app/pages/",
      "app/composables/"
    ],
    "correctIndex": 0,
    "explanation": "Конечные точки API определяются в server/api/, а app/ содержит клиентский и общий код приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n```\n\nКакой модуль читает эту конфигурацию?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/i18n",
      "@nuxt/test-utils",
      "@nuxt/fonts"
    ],
    "correctIndex": 1,
    "explanation": "Ключ конфигурации i18n принадлежит @nuxtjs/i18n, который добавляет маршрутизацию по локалям и поддержку переводов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "nuxt-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n```\n\nПочему databaseUrl не открыт клиенту?",
    "options": [
      "У него пустое значение по умолчанию",
      "Это строка",
      "Он находится вне runtimeConfig.public",
      "Ему нужен плагин"
    ],
    "correctIndex": 2,
    "explanation": "Только значения runtimeConfig.public сериализуются в браузер; ключи верхнего уровня остаются только на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "```\n<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n```\n\nЧто делает префикс Lazy в Nuxt?",
    "options": [
      "Делает компонент серверным маршрутом",
      "Отключает для него автоимпорт",
      "Рендерит его только на сервере",
      "Откладывает загрузку компонента до необходимости"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt автоматически импортирует компоненты с префиксом Lazy как асинхронные компоненты, разделяя их код до момента рендера.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nКакой эффект?",
    "options": [
      "main.css глобально подключается в приложение",
      "Создаётся новая страница",
      "Включается SSR",
      "Регистрируется плагин"
    ],
    "correctIndex": 0,
    "explanation": "Опция css добавляет таблицы стилей в глобальный бандл, применяемый ко всем страницам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n```\n\nКак прочитать это в компоненте?",
    "options": [
      "useRuntimeConfig().theme.primary",
      "useAppConfig().theme.primary",
      "useState(\"theme\")",
      "useRoute().theme"
    ],
    "correctIndex": 1,
    "explanation": "useAppConfig открывает реактивную конфигурацию приложения, определённую в app.config.ts, отличную от основанной на окружении runtimeConfig.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "```\n// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n```\n\nГде выполняется этот код?",
    "options": [
      "В браузере после гидратации",
      "Только во время статической генерации",
      "Внутри сервера Nitro во время рендеринга",
      "В роутере Vue"
    ],
    "correctIndex": 2,
    "explanation": "Плагины Nitro запускаются в серверном движке и могут подключаться к событиям жизненного цикла сервера, таким как render:response.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nЧто вернёт запрос GET /api/items/7?",
    "options": [
      "undefined",
      "Полное тело запроса",
      "Статус 404",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "getRouterParam читает динамический сегмент из маршрута, а .get.ts ограничивает обработчик GET-запросами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какой файл является корневым компонентом Vue, рендеримым Nuxt 4 по умолчанию?",
    "options": [
      "app/app.vue",
      "app/pages/index.vue",
      "app/layouts/default.vue",
      "nuxt.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 4 использует app/app.vue как корневой компонент; NuxtPage внутри него рендерит совпадающую страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Где в проекте Nuxt объявляется настройка compatibilityDate?",
    "options": [
      "package.json",
      "nuxt.config.ts",
      "app/nuxt.ts",
      "server/config.ts"
    ],
    "correctIndex": 1,
    "explanation": "compatibilityDate — это опция верхнего уровня nuxt.config.ts, закрепляющая поведение Nuxt за выбранной датой.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "В каком месте runtimeConfig следует хранить секрет API, который нельзя сериализовать в HTML?",
    "options": [
      "runtimeConfig.public.apiSecret",
      "appConfig.apiSecret",
      "runtimeConfig.apiSecret",
      "Только process.env.NUXT_API_SECRET"
    ],
    "correctIndex": 2,
    "explanation": "Значения runtimeConfig верхнего уровня остаются на сервере и не сериализуются в клиентскую полезную нагрузку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Откуда Nuxt по умолчанию загружает файл .env в разработке?",
    "options": [
      "public/",
      "server/",
      ".nuxt/",
      "корня проекта"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt загружает переменные окружения из файла .env в корне проекта во время разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Какой виртуальный модуль явно импортирует автоматически импортируемые хелперы Nuxt?",
    "options": [
      "#imports",
      "#app",
      "#build",
      "#nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt открывает автоматически импортируемые composable-функции и утилиты через виртуальный модуль #imports, когда предпочтительны явные импорты.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какой сгенерированный файл содержит объявления TypeScript для автоимпортов Nuxt?",
    "options": [
      "nuxt.config.ts",
      ".nuxt/imports.d.ts",
      "app/composables/index.ts",
      "server/tsconfig.json"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt генерирует .nuxt/imports.d.ts, описывающий автоматически импортируемые composable-функции, компоненты и утилиты.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Какой компонент Nuxt предназначен для отладочных панелей, которые не должны попадать к продакшн-пользователям?",
    "options": [
      "ClientOnly",
      "ServerOnly",
      "DevOnly",
      "NoSSR"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly рендерит дочерние элементы только в разработке и удаляет их из продакшн-сборок.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какая опция nuxt.config настраивает поведение рендеринга для каждого маршрута?",
    "options": [
      "serverHandlers",
      "renderModes",
      "pageMeta",
      "routeRules"
    ],
    "correctIndex": 3,
    "explanation": "routeRules отображает шаблоны маршрутов на настройки рендеринга, кэширования и предрендера.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Во время универсального SSR-запроса где composable-функции загрузки данных Nuxt выполняются впервые?",
    "options": [
      "в контексте серверного рендеринга",
      "только в браузере",
      "только в middleware Nitro",
      "в сервис-воркере"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt выполняет setup на сервере, чтобы отрендерить начальный HTML, а затем сериализует загруженные данные для клиентской гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что такое несоответствие гидратации в Nuxt?",
    "options": [
      "Nitro возвращает сжатый HTML",
      "SSR HTML отличается от начального рендера на клиенте",
      "У маршрута нет компонента",
      "Плагин зарегистрирован дважды"
    ],
    "correctIndex": 1,
    "explanation": "Несоответствие гидратации возникает, когда клиентский рендер отличается от HTML, отрендеренного на сервере, что может заставить выполнить повторный рендер на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "В режиме SPA Nuxt что обычно содержится в начальном HTML?",
    "options": [
      "Полностью отрендеренная полезная нагрузка страницы",
      "Статический HTML для каждого маршрута",
      "Только оболочка приложения без предрендеренной разметки страницы",
      "Страница ошибки, отрендеренная на сервере"
    ],
    "correctIndex": 2,
    "explanation": "При ssr: false Nuxt не рендерит страницы на сервере, поэтому браузер монтирует и рендерит приложение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какая возможность предрендера Nitro обнаруживает дополнительные статические маршруты, следуя по ссылкам?",
    "options": [
      "swr",
      "hydrate",
      "redirect",
      "crawlLinks"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate использует предрендер Nitro, а crawlLinks следует по внутренним ссылкам для обнаружения маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Какое соглашение Nitro делает хелперы из server/utils доступными в обработчиках без импортов?",
    "options": [
      "Они автоматически импортируются Nitro",
      "Они регистрируются как компоненты Vue",
      "Они копируются в public/",
      "Они становятся маршрутным middleware"
    ],
    "correctIndex": 0,
    "explanation": "Nitro сканирует server/utils и автоматически импортирует его экспортируемые хелперы для серверного кода.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какое имя файла определяет обработчик API Nitro, принимающий только POST-запросы?",
    "options": [
      "server/api/items.ts",
      "server/api/items.post.ts",
      "server/api/post/items.ts",
      "app/api/items.ts"
    ],
    "correctIndex": 1,
    "explanation": "Nitro использует суффиксы методов, такие как .post.ts, чтобы ограничить обработчик событий одним методом HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что означает кэширование SWR в правилах маршрутов Nitro?",
    "options": [
      "Всегда отдавать только свежий HTML",
      "Отключить всё кэширование для маршрутов API",
      "Отдавать устаревший контент, пока он ревалидируется в фоне",
      "Хранить состояние в localStorage браузера"
    ],
    "correctIndex": 2,
    "explanation": "Stale-while-revalidate позволяет Nitro быстро отдавать закэшированный контент, обновляя кэш для последующих запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какова главная цель извлечения полезной нагрузки в Nuxt?",
    "options": [
      "Удалить весь JavaScript со страницы",
      "Предварительно отрендерить каждый маршрут во время сборки",
      "Преобразовать маршруты API в статические файлы",
      "Переместить данные, нужные для гидратации, в сериализованную полезную нагрузку"
    ],
    "correctIndex": 3,
    "explanation": "Извлечение полезной нагрузки сохраняет загруженные данные в полезной нагрузке Nuxt, чтобы гидратация могла повторно использовать их вместо дублирования серверной работы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Какой файл страницы отображается на URL /products при файловой маршрутизации Nuxt?",
    "options": [
      "app/pages/products/index.vue",
      "app/pages/product.vue",
      "app/pages/products/[id].vue",
      "app/views/products.vue"
    ],
    "correctIndex": 0,
    "explanation": "app/pages/products/index.vue соответствует /products, а файл [id].vue был бы динамическим дочерним маршрутом.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Какое имя файла макета используется автоматически, когда страница не выбирает макет?",
    "options": [
      "app/layouts/main.vue",
      "app/layouts/default.vue",
      "app/layouts/index.vue",
      "app/components/Layout.vue"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt применяет app/layouts/default.vue по умолчанию, и NuxtLayout оборачивает им текущую страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какое имя компонента Nuxt выводит из app/components/User/Card.vue?",
    "options": [
      "Card",
      "ComponentsUserCard",
      "UserCard",
      "User/Card"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt генерирует имена компонентов из вложенных путей, поэтому User и Card объединяются в UserCard.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Какой composable в Nuxt даёт доступ к текущему экземпляру приложения Nuxt и значениям, предоставленным плагинами?",
    "options": [
      "useRuntimeConfig",
      "useAppConfig",
      "useRequestEvent",
      "useNuxtApp"
    ],
    "correctIndex": 3,
    "explanation": "useNuxtApp открывает общий контекст Nuxt, хуки, полезную нагрузку и внедрения плагинов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "plugins"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какое имя файла плагина запускается только в браузере?",
    "options": [
      "app/plugins/api.client.ts",
      "app/plugins/api.server.ts",
      "app/plugins/api.ts",
      "server/plugins/api.ts"
    ],
    "correctIndex": 0,
    "explanation": "Суффикс .client.ts ограничивает плагин приложения Nuxt выполнением на стороне клиента.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Какой хелпер Nuxt Kit регистрирует плагин из локального модуля Nuxt?",
    "options": [
      "addComponent",
      "addPlugin",
      "addRoute",
      "addServer"
    ],
    "correctIndex": 1,
    "explanation": "addPlugin — это утилита Nuxt Kit для регистрации плагина во время настройки модуля.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Какое соглашение об имени файла глобально регистрирует маршрутное middleware в Nuxt?",
    "options": [
      "app/middleware/auth.ts",
      "app/middleware/global-auth.ts",
      "app/middleware/auth.global.ts",
      "server/middleware/auth.global.ts"
    ],
    "correctIndex": 2,
    "explanation": "Суффикс .global.ts заставляет маршрутное middleware запускаться при каждой навигации без definePageMeta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какой composable в Nuxt очищает текущую ошибку и может перенаправить со страницы ошибки?",
    "options": [
      "showError",
      "useError",
      "createError",
      "clearError"
    ],
    "correctIndex": 3,
    "explanation": "clearError сбрасывает состояние ошибок Nuxt и принимает параметры, такие как redirect.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Какое свойство ошибки обычно проверяют, чтобы рендерить особый UI для 404 в app/error.vue?",
    "options": [
      "statusCode",
      "message",
      "statusMessage",
      "stack"
    ],
    "correctIndex": 0,
    "explanation": "Объекты ошибок Nuxt включают statusCode, statusMessage и message, при этом statusCode используется для ветвлений по статусу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какой файл страницы соответствует /posts/123/edit?",
    "options": [
      "app/pages/posts/id/edit.vue",
      "app/pages/posts/[id]/edit.vue",
      "app/pages/posts/edit/[id].vue",
      "app/pages/[posts]/123/edit.vue"
    ],
    "correctIndex": 1,
    "explanation": "Сегмент [id] захватывает один динамический сегмент пути, поэтому posts/[id]/edit.vue соответствует /posts/123/edit.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Для чего в первую очередь используется первый аргумент useAsyncData?",
    "options": [
      "URL запроса",
      "Метод HTTP",
      "Уникальный ключ для кэширования и дедупликации",
      "Сообщение об ошибке"
    ],
    "correctIndex": 2,
    "explanation": "Ключ идентифицирует данные в SSR-полезной нагрузке и клиентских запросах, позволяя Nuxt дедуплицировать и повторно использовать результаты.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Какая опция useFetch меняет разрешённое значение до его сохранения в data?",
    "options": [
      "pick",
      "filter",
      "map",
      "transform"
    ],
    "correctIndex": 3,
    "explanation": "transform получает загруженный результат и возвращает значение, сохраняемое в ref data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Почему ключи useState должны быть уникальными во всём приложении Nuxt?",
    "options": [
      "Потому что ключ идентифицирует общее состояние в полезной нагрузке Nuxt",
      "Потому что ключи становятся именами CSS-классов",
      "Потому что ключи должны совпадать с именами файлов компонентов",
      "Потому что ключи определяют маршруты HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt использует ключ, чтобы разделять один экземпляр состояния и безопасно сериализовать его между сервером и клиентом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какой composable в Nuxt предоставляет учитывающее SSR состояние cookie для простого управления состоянием?",
    "options": [
      "useState",
      "useCookie",
      "useFetch",
      "useStorage"
    ],
    "correctIndex": 1,
    "explanation": "useCookie читает и записывает cookie с учётом Nuxt, в том числе на сервере во время SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какой хелпер Nitro читает параметры запроса из входящего события запроса?",
    "options": [
      "getRouterParam",
      "readBody",
      "getQuery",
      "getHeader"
    ],
    "correctIndex": 2,
    "explanation": "getQuery разбирает строку запроса в обработчике событий Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какой каталог определяет серверные маршруты Nitro вне пространства имён /api?",
    "options": [
      "app/routes/",
      "public/routes/",
      "nuxt/routes/",
      "server/routes/"
    ],
    "correctIndex": 3,
    "explanation": "server/routes отображает файлы на серверные URL, а server/api — файлы под /api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какая опция definePageMeta может отклонить маршрут до завершения навигации?",
    "options": [
      "validate",
      "middleware",
      "layout",
      "key"
    ],
    "correctIndex": 0,
    "explanation": "Хук validate получает маршрут и может вернуть false или ошибку, чтобы заблокировать навигацию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "pages"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Какой результат useFetch полезен для отключения кнопки отправки, пока выполняется запрос формы в Nuxt?",
    "options": [
      "data",
      "pending",
      "refresh",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "pending показывает, выполняется ли запрос сейчас; refresh, data и error служат другим целям.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Какая опция useHead определяет шаблон заголовка документа на страницах Nuxt?",
    "options": [
      "metaTemplate",
      "headTemplate",
      "titleTemplate",
      "ogTemplate"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate глобально форматирует заголовки страниц, часто с суффиксом названия сайта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какая команда CLI Nuxt открывает интерфейс DevTools для работающего проекта?",
    "options": [
      "nuxi dev",
      "nuxi analyze",
      "nuxi info",
      "nuxi devtools"
    ],
    "correctIndex": 3,
    "explanation": "nuxi devtools запускает интерфейс Nuxt DevTools.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какой пресет Nitro обычно используют для деплоя приложения Nuxt на сервер Node.js?",
    "options": [
      "node-server",
      "static",
      "browser",
      "spa"
    ],
    "correctIndex": 0,
    "explanation": "Пресет node-server создаёт совместимый с Node вывод Nitro для развёртывания.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какой хелпер Nuxt Test Utils монтирует компонент с доступным контекстом приложения Nuxt?",
    "options": [
      "mount",
      "mountSuspended",
      "shallowMount",
      "setupNuxt"
    ],
    "correctIndex": 1,
    "explanation": "mountSuspended монтирует компонент, ожидая поведения настройки с учётом Suspense в Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Какой компонент Nuxt Image рендерит адаптивные элементы picture с оптимизированными источниками?",
    "options": [
      "NuxtImg",
      "NuxtImage",
      "NuxtPicture",
      "Picture"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPicture предоставляется Nuxt Image для адаптивной разметки picture.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какой модуль предназначен для самостоятельного хостинга и оптимизации веб-шрифтов в Nuxt?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/robots",
      "@nuxt/schema",
      "@nuxt/fonts"
    ],
    "correctIndex": 3,
    "explanation": "@nuxt/fonts скачивает и отдаёт шрифтовые ресурсы из приложения Nuxt вместо зависимости от внешних CDN шрифтов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какой путь является обычным расположением глобального CSS в приложении Nuxt 4?",
    "options": [
      "app/assets/css/main.css",
      "server/assets/main.css",
      "public/css/main.css",
      "nuxt/assets/main.css"
    ],
    "correctIndex": 0,
    "explanation": "app/assets — это обычный каталог исходных ресурсов, а глобальный CSS можно зарегистрировать из nuxt.config.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какая опция @nuxtjs/i18n объявляет локали, поддерживаемые приложением Nuxt?",
    "options": [
      "languages",
      "locales",
      "translations",
      "supportedLocales"
    ],
    "correctIndex": 1,
    "explanation": "Опция locales перечисляет коды локалей и метаданные, используемые модулем i18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какая возможность Nuxt автоматически создаёт отдельные чанки для каждого компонента страницы?",
    "options": [
      "ручные теги script",
      "предрендер Nitro",
      "файловые страницы с динамическими импортами",
      "компоненты DevOnly"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt превращает файлы страниц в компоненты маршрутов, загружаемые по требованию, обеспечивая разделение кода на уровне маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Какой вызов Nitro помогает защитить сессионную cookie от доступа клиентского JavaScript?",
    "options": [
      "useCookie(\"session\", { client: true })",
      "navigateTo(\"/session\")",
      "setResponseStatus(event, 200)",
      "setCookie(event, \"session\", value, { httpOnly: true })"
    ],
    "correctIndex": 3,
    "explanation": "Флаг httpOnly не даёт JavaScript браузера читать cookie, но при этом cookie отправляется с запросами.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какой корневой каталог содержит статические файлы, отдаваемые Nuxt напрямую по URL, таким как /favicon.ico?",
    "options": [
      "public/",
      "app/assets/",
      "server/public/",
      "static/"
    ],
    "correctIndex": 0,
    "explanation": "Файлы в public/ копируются как есть и отдаются из корня сайта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какая опция nuxt.config добавляет ко всем маршрутам Nuxt и URL ресурсов префикс базового пути?",
    "options": [
      "router.base",
      "app.baseURL",
      "nitro.baseURL",
      "publicPath"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 использует app.baseURL, чтобы монтировать приложение и его сгенерированные ссылки на ресурсы под базовым путём.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Какой хелпер читает значения runtimeConfig внутри обработчика событий Nitro?",
    "options": [
      "useAppConfig",
      "useFetch",
      "useRuntimeConfig",
      "useNuxtApp"
    ],
    "correctIndex": 2,
    "explanation": "useRuntimeConfig доступен как в коде приложения Nuxt, так и в серверных обработчиках Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какой файл Nuxt автоматически загружает для локальных переменных окружения во время разработки?",
    "options": [
      "config.env",
      "nuxt.env",
      "server/.env",
      ".env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt загружает корневой файл .env в разработке и отображает переменные NUXT_ в рантайм-конфигурацию, где это настроено.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Какая возможность Nuxt позволяет компонентам использовать ref и computed без явных импортов?",
    "options": [
      "auto-imports",
      "плагины Nitro",
      "предрендер",
      "извлечение полезной нагрузки"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt автоматически импортирует API Vue, composable-функции Nuxt и утилиты проекта в код приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Какое поле nuxt.config управляет экспериментальным извлечением полезной нагрузки?",
    "options": [
      "nitro.payload",
      "experimental.payloadExtraction",
      "routeRules.payload",
      "app.payload"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt открывает эксперимент извлечения полезной нагрузки под пространством имён experimental в конфигурации.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nПри переходе на /about, когда существует app/pages/about.vue, что рендерится?",
    "options": [
      "Только макет по умолчанию без содержимого страницы",
      "Ошибка 404, поскольку в app.vue нет маршрута",
      "Страница About внутри NuxtLayout",
      "Серверный маршрут Nitro для /about"
    ],
    "correctIndex": 2,
    "explanation": "app.vue — корневой компонент, NuxtPage рендерит совпавшую страницу, а NuxtLayout применяет выбранный макет.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "layouts"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\n// app/pages/products/index.vue\n// app/pages/products/[id].vue\n```\n\nКакой URL обрабатывает app/pages/products/[id].vue?",
    "options": [
      "/products",
      "/products/new/edit",
      "/api/products/42",
      "/products/42"
    ],
    "correctIndex": 3,
    "explanation": "Динамический сегмент [id] совпадает с одним вложенным сегментом URL под /products.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\n// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n```\n\nЧто делает эта настройка метаданных страницы?",
    "options": [
      "Отключает обёртку в макет для этой страницы",
      "Использует app/layouts/false.vue",
      "Перенаправляет на /settings/false",
      "Регистрирует middleware с именем false"
    ],
    "correctIndex": 0,
    "explanation": "Значение layout: false указывает NuxtLayout не оборачивать страницу в макет.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\n// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n```\n\nОткуда Nuxt разрешает FormsTextInput?",
    "options": [
      "app/pages/forms/TextInput.vue",
      "app/components/forms/TextInput.vue",
      "server/components/forms/TextInput.vue",
      "public/forms/TextInput.vue"
    ],
    "correctIndex": 1,
    "explanation": "Вложенные пути компонентов строят имена компонентов путём объединения сегментов каталога и файла.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\n// app/pages/url.vue\nconst url = useRequestURL()\n```\n\nЧто предоставляет useRequestURL во время SSR?",
    "options": [
      "Только событие Nitro",
      "Объект runtimeConfig",
      "Текущий URL запроса с учётом серверного контекста Nuxt",
      "Имя маршрута компонента"
    ],
    "correctIndex": 2,
    "explanation": "useRequestURL возвращает URL входящего запроса в форме, пригодной для использования на сервере и на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\n// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n```\n\nКогда выполняется этот лог?",
    "options": [
      "Только во время серверного рендеринга",
      "В каждом обработчике API Nitro",
      "Только во время пререндеринга",
      "Только в браузере"
    ],
    "correctIndex": 3,
    "explanation": "Плагин .client.ts регистрируется только на клиентской стороне.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n```\n\nЧто происходит при установке этого модуля?",
    "options": [
      "Плагин Nuxt регистрируется во время настройки модуля",
      "Создаётся маршрут страницы /hello",
      "Добавляется обработчик Nitro на /api/hello",
      "Макет становится глобальным"
    ],
    "correctIndex": 0,
    "explanation": "addPlugin регистрирует указанный рантайм-плагин в приложении Nuxt во время настройки модуля.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\n// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n```\n\nЧто запускает перенаправление?",
    "options": [
      "Любой запрос Nitro",
      "Любая страница с requiresAuth в метаданных маршрута",
      "Только API-маршруты с именем login",
      "Только продакшн-сборки"
    ],
    "correctIndex": 1,
    "explanation": "Маршрутное middleware читает метаданные маршрута, а navigateTo перенаправляет навигацию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n```\n\nЧто это делает при рендеринге страницы ошибки?",
    "options": [
      "Показывает страницу ошибки бесконечно",
      "Выбрасывает вторую серверную ошибку",
      "Перенаправляет на главную страницу и сбрасывает состояние ошибки",
      "Отключает все будущие страницы ошибок"
    ],
    "correctIndex": 2,
    "explanation": "clearError сбрасывает текущую ошибку Nuxt и может перенаправить на безопасный маршрут.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n```\n\nЕсли props.error.statusCode равен 404, каково типичное применение в Nuxt?",
    "options": [
      "Начать новый SSR-запрос",
      "Зарегистрировать глобальное middleware",
      "Получить секреты runtimeConfig",
      "Отобразить специальный интерфейс для случая «не найдено»"
    ],
    "correctIndex": 3,
    "explanation": "app/error.vue получает объект ошибки и может ветвиться по statusCode для отображения интерфейса под конкретный статус.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nПри переходе на /docs/a/b что устанавливается в route.params.slug?",
    "options": [
      "[\"a\", \"b\"]",
      "\"a\" только",
      "undefined",
      "\"/docs/a/b\""
    ],
    "correctIndex": 0,
    "explanation": "Параметр универсального маршрута (catch-all) содержит массив совпавших сегментов пути.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n```\n\nЧто сохраняется в data?",
    "options": [
      "Исходный ответ API",
      "Объект, содержащий только title",
      "Промис запроса",
      "Объект маршрута Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "transform применяется до заполнения ссылки data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nconst { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n```\n\nКогда выполняется запрос?",
    "options": [
      "Автоматически во время SSR",
      "Только после завершения гидратации",
      "Только при вызове execute",
      "Никогда, поскольку immediate равен false"
    ],
    "correctIndex": 2,
    "explanation": "Установка immediate в false предотвращает автоматический запрос, а execute запускает его вручную.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\n// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n```\n\nЧто верно после гидратации SSR?",
    "options": [
      "Каждый клиент начинает с пустой корзины независимо от состояния сервера",
      "Nuxt выбрасывает ошибку, поскольку массивы не поддерживаются в useState",
      "Корзина становится глобальным кэшем Nitro",
      "Состояние корзины сериализуется и восстанавливается для клиента"
    ],
    "correctIndex": 3,
    "explanation": "Состояние useState разделяется во время SSR и сериализуется в payload, поэтому клиент продолжает работу со значения сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management",
      "payload-extraction"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n```\n\nЧто происходит для совпадающих API-маршрутов?",
    "options": [
      "Ответы могут отдаваться устаревшими, пока обновляются в фоне",
      "Всё кэширование отключено",
      "Каждый запрос обходит Nitro",
      "Ответы пререндерятся как статические файлы"
    ],
    "correctIndex": 0,
    "explanation": "Правило swr добавляет кэширование stale-while-revalidate через правила маршрутов Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n```\n\nПри useAsyncData на SSR-странице откуда клиент может получить загруженные данные?",
    "options": [
      "Только из localStorage браузера",
      "Из payload Nuxt вместо обязательного повторного запроса",
      "Только из нового запроса к API",
      "Из ресурсов в public/"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение payload сериализует данные, чтобы гидратация могла повторно использовать их без повторного выполнения того же запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\n// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n```\n\nКакой URL обслуживает этот обработчик?",
    "options": [
      "/api/robots.txt",
      "/server/routes/robots.txt",
      "/robots.txt",
      "/public/robots.txt"
    ],
    "correctIndex": 2,
    "explanation": "server/routes отображается напрямую на URL сайта вне префикса /api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\n// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n```\n\nПочему это работает без импорта?",
    "options": [
      "Vue автоматически импортирует все серверные файлы",
      "Файлы из public/ внедряются глобально",
      "Маршрутное middleware регистрирует утилиты",
      "Nuxt автоматически импортирует утилиты сервера в обработчики Nitro"
    ],
    "correctIndex": 3,
    "explanation": "Nitro сканирует server/utils и автоматически импортирует экспортируемые помощники для серверного кода.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n```\n\nКаков эффект для маршрутизации Nuxt?",
    "options": [
      "Страницы обслуживаются под /admin/",
      "Только страница /admin пререндерится",
      "API-маршруты отключены",
      "Приложение рендерится только как SPA"
    ],
    "correctIndex": 0,
    "explanation": "app.baseURL монтирует приложение Nuxt и его сгенерированные ссылки на ресурсы под базовым путём.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n```\n\nЧему равно config.apiSecret в браузере?",
    "options": [
      "\"s3cret\"",
      "undefined",
      "\"/api\"",
      "Пустой объект"
    ],
    "correctIndex": 1,
    "explanation": "Приватные значения runtimeConfig верхнего уровня не раскрываются клиенту; сериализуется только runtimeConfig.public.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n```\n\nЧто должно существовать, чтобы это возвращало abc123?",
    "options": [
      "Только объявленный runtimeConfig.public.apiToken",
      "Плагин с именем token",
      "Объявленный runtimeConfig.apiToken с сопоставлением NUXT_API_TOKEN",
      "Маршрут страницы с именем token"
    ],
    "correctIndex": 2,
    "explanation": "Переменные окружения NUXT_ переопределяют совпадающие ключи runtimeConfig, а приватные ключи остаются на стороне сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n```\n\nЧто делает опция dirs?",
    "options": [
      "Создаёт серверный маршрут с именем shared",
      "Добавляет макет с именем shared",
      "Копирует shared в public/",
      "Добавляет shared в каталоги автоимпорта Nuxt"
    ],
    "correctIndex": 3,
    "explanation": "Опция imports.dirs добавляет пользовательские каталоги, экспорты которых становятся автоимпортированными в коде приложения Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nuxt-config"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nКакую конфигурацию эта команда Nuxt использует для проверки типов?",
    "options": [
      "Сгенерированный .nuxt/tsconfig.json",
      "Только vite.config.ts",
      "Только server/tsconfig.json",
      "Браузерный tsconfig.json"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck использует сгенерированную конфигурацию TypeScript Nuxt, включая объявления автоимпорта.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n```\n\nКакие теги создаёт Nuxt?",
    "options": [
      "Только CSS-переменные",
      "Метаданные title и og:title",
      "Маршрут robots.txt",
      "Компонент макета"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta отображает типизированные ключи, такие как title и ogTitle, на метаданные заголовка документа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\n// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n```\n\nЧто делает переход на /items/abc?",
    "options": [
      "Страница рендерится с id abc",
      "Nuxt перенаправляет на /items",
      "Навигация отклоняется валидацией страницы",
      "Серверное middleware выбрасывает ошибку 500"
    ],
    "correctIndex": 2,
    "explanation": "Функция validate, возвращающая false, блокирует навигацию и позволяет Nuxt обработать неуспешную валидацию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "```\nconst { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n```\n\nЧто показывает pending во время execute?",
    "options": [
      "Только код статуса ответа",
      "Текущие параметры маршрута",
      "Количество зарегистрированных плагинов",
      "Выполняется ли запрос POST"
    ],
    "correctIndex": 3,
    "explanation": "pending отслеживает состояние выполняющегося запроса useFetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\n// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n```\n\nЧто использует Nuxt, когда cookie темы отсутствует?",
    "options": [
      "\"light\"",
      "null",
      "Случайное значение",
      "Секрет из runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "useCookie применяет фабрику значения по умолчанию и поддерживает синхронизацию cookie с SSR и запросами браузера.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nЧто создаёт nuxi build?",
    "options": [
      "Каталог .output/public только со статикой",
      "Серверный вывод Nitro, совместимый с Node",
      "Бандл Vue CLI",
      "Только один HTML-файл"
    ],
    "correctIndex": 1,
    "explanation": "Пресет node-server ориентирован на развёртывание в Node и записывает серверный вывод для деплоя.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nЧто добавляет mountSuspended по сравнению с обычным монтированием?",
    "options": [
      "Отключает все composables Nuxt",
      "Превращает компонент в страницу",
      "Ждёт асинхронный setup и инъекции с учётом Nuxt",
      "Пререндерит компонент"
    ],
    "correctIndex": 2,
    "explanation": "mountSuspended — это помощник Nuxt Test Utils, который монтирует с контекстом приложения и поддерживает асинхронный setup.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n```\n\nЧто делает Nuxt Image?",
    "options": [
      "Создаёт новый маршрут страницы",
      "Добавляет глобальный сброс CSS",
      "Регистрирует обработчик API",
      "Отдаёт оптимизированный источник изображения WebP"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image преобразует и оптимизирует изображения через настроенного провайдера.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n```\n\nКаков основной эффект?",
    "options": [
      "Шрифты обрабатываются через модуль шрифтов Nuxt",
      "Все изображения становятся WebP",
      "Маршруты преобразуются в режим SPA",
      "Страницы ошибок отключены"
    ],
    "correctIndex": 0,
    "explanation": "Регистрация @nuxt/fonts включает оптимизацию шрифтов и функции самостоятельного хостинга в Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "modules"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nuseHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n```\n\nКуда Nuxt помещает эту ссылку?",
    "options": [
      "В маршруты server/api",
      "В заголовок документа, управляемый Unhead",
      "Автоматически в public/",
      "Только в payload Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "useHead управляет тегами заголовка документа, такими как таблицы стилей, через управление заголовком Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "css"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nКакая локаль активна до выбора пользователем другой?",
    "options": [
      "fr",
      "null",
      "en",
      "Обе одновременно"
    ],
    "correctIndex": 2,
    "explanation": "Опция defaultLocale задаёт начальную локаль для @nuxtjs/i18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n```\n\nКак собираются совпадающие страницы?",
    "options": [
      "Рендерятся только в браузере",
      "Отдаются только через обработчики API",
      "Исключаются из сборки",
      "Пререндерятся как статический HTML при генерации"
    ],
    "correctIndex": 3,
    "explanation": "Правило prerender: true указывает Nitro генерировать статический HTML для совпадающих маршрутов во время сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n```\n\nЧто читает getCookie?",
    "options": [
      "Cookie сессии из запроса",
      "Тело JSON-запроса",
      "Параметры маршрута",
      "Публичные значения runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "getCookie читает именованную cookie из входящего события запроса Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\n\n```\npublic/\n  favicon.ico\n```\n\nКакой файл отдаётся по адресу /favicon.ico?",
    "options": [
      "app/pages/index.vue",
      "public/favicon.ico",
      "server/api/health.ts",
      "Никакой; Nuxt возвращает 404"
    ],
    "correctIndex": 1,
    "explanation": "Файлы из public/ отдаются напрямую от корневого URL.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "npx nuxi devtools\n\nКаков прямой результат этой команды Nuxt?",
    "options": [
      "Пререндерит все маршруты",
      "Создаёт новый модуль",
      "Открывает Nuxt DevTools",
      "Удаляет .nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Команда nuxi devtools запускает интерфейс DevTools для проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "npx nuxi@latest init my-app\n\nЧто делает эта команда Nuxt?",
    "options": [
      "Запускает продакшн-сервер",
      "Собирает один маршрут",
      "Публикует у хостинг-провайдера",
      "Создаёт заготовку нового проекта Nuxt"
    ],
    "correctIndex": 3,
    "explanation": "Команда nuxi init создаёт заготовку нового приложения Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\n// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n```\n\nЧто верно в начальном серверном HTML?",
    "options": [
      "Он не запрашивает и не включает данные API на сервере",
      "Он содержит полученное из API время",
      "Он всегда содержит ошибку 500",
      "Он включает только секреты runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "Установка server в false пропускает серверную выборку, поэтому запрос происходит в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n```\n\nЧто происходит при первом запросе страницы?",
    "options": [
      "Nuxt пропускает всю выборку данных",
      "Nuxt рендерит HTML на сервере после выборки данных",
      "Nuxt перенаправляет на /api/hello",
      "Nuxt отключает гидратацию"
    ],
    "correctIndex": 1,
    "explanation": "Универсальный SSR выполняет выборку данных на сервере и включает результат в отрендеренный HTML и payload.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n```\n\nКак рендерится главная страница?",
    "options": [
      "Каждый маршрут становится статическим HTML",
      "Маршруты /api отключены",
      "Только на клиенте, а остальные маршруты могут оставаться SSR",
      "Nuxt возвращает 404 для /"
    ],
    "correctIndex": 2,
    "explanation": "Правила маршрутов допускают гибридный рендеринг, поэтому ssr: false делает только совпадающие маршруты клиентскими.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa",
      "pages"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n```\n\nnpx nuxi generate\n\nЧто делает crawlLinks?",
    "options": [
      "Обходит только внешние ссылки",
      "Отключает весь пререндеринг",
      "Преобразует SSR-страницы в API-маршруты",
      "Следует по внутренним ссылкам для обнаружения маршрутов для пререндеринга"
    ],
    "correctIndex": 3,
    "explanation": "Обход при пререндеринге Nitro обнаруживает связанные внутренние страницы во время статической генерации.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n```\n\nПочему гидратация может повторно использовать серверное значение?",
    "options": [
      "Nuxt сериализует значения useState в payload",
      "Date.now игнорируется во время SSR",
      "Nuxt всегда отключает SSR для Date.now",
      "useState хранится в public/"
    ],
    "correctIndex": 0,
    "explanation": "useState учитывает payload, что позволяет избежать создания различного состояния во время гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration",
      "payload-extraction"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "```\n// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n```\n\nЧему равно $api.base?",
    "options": [
      "undefined",
      "\"/api\"",
      "Секрету runtimeConfig",
      "Текущему пути маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Значения provide плагина внедряются в приложение Nuxt и по соглашению доступны через useNuxtApp с префиксом доллара.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "composables"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n```\n\nМодуль не указан в nuxt.config.ts. Почему Nuxt всё равно может его загрузить?",
    "options": [
      "Все файлы TypeScript являются модулями Nuxt",
      "Nuxt загружает модули только из server/",
      "Nuxt автоматически регистрирует локальные модули из modules/",
      "Этот лог поступает из API-маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt сканирует локальный каталог модулей и автоматически регистрирует найденные там модули.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n```\n\nЧто делает Nuxt?",
    "options": [
      "Создаёт маршрут Nitro",
      "Автоматически устанавливает cookie",
      "Отключает макет",
      "Выбрасывает ошибку приложения, обрабатываемую страницей ошибки"
    ],
    "correctIndex": 3,
    "explanation": "showError создаёт и выбрасывает ошибку, которую Nuxt рендерит через свой механизм обработки ошибок.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n```\n\nКакова цель getCachedData здесь?",
    "options": [
      "Возвращать ранее полученные данные payload до запроса",
      "Заставлять каждый запрос идти в сеть",
      "Регистрировать правило кэширования маршрута",
      "Преобразовывать объекты продуктов"
    ],
    "correctIndex": 0,
    "explanation": "getCachedData позволяет useFetch подставлять кэшированные данные из payload приложения Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "caching",
      "payload-extraction"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n```\n\nЧто попадает в SSR payload для этого ключа?",
    "options": [
      "Полный ответ API",
      "Ничего из этого вызова с отключённым сервером",
      "Только объект ошибки",
      "Кэшированный макет"
    ],
    "correctIndex": 1,
    "explanation": "Установка server в false пропускает серверное выполнение, поэтому вызов не заполняет данные SSR payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "payload-extraction"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\n// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n```\n\nЧто происходит при переходе на /old?",
    "options": [
      "Nuxt рендерит /old и /new вместе",
      "Nuxt создаёт API-маршрут с именем new",
      "Nuxt перенаправляет на /new",
      "Nuxt выбрасывает ошибку гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Опция redirect в definePageMeta задаёт перенаправление на уровне маршрута до отображения страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nКогда выполняется этот обработчик?",
    "options": [
      "Только при клиентской навигации",
      "Только при монтировании макета",
      "Только во время npm install",
      "При каждом входящем запросе Nitro, включая страницы и API-маршруты"
    ],
    "correctIndex": 3,
    "explanation": "server/middleware регистрирует middleware Nitro, которое выполняется для входящих серверных запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "middleware",
      "server-routes"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Какова основная цель composable useState в Nuxt?",
    "options": [
      "Управлять разделяемым реактивным состоянием, совместимым с SSR и сериализуемым в payload",
      "Автоматически сохранять данные в localStorage",
      "Создать хранилище Vuex с модулями",
      "Получать данные из внешнего API"
    ],
    "correctIndex": 0,
    "explanation": "useState создаёт реактивное состояние, разделяемое между компонентами и сериализуемое в payload Nuxt, чтобы оно переживало гидратацию SSR. Оно предназначено для простого глобального состояния, а не для полноценного хранилища в стиле Vuex.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Куда следует поместить файл, чтобы открыть конечную точку API по адресу /api/hello в Nuxt?",
    "options": [
      "app/pages/api/hello.vue",
      "server/api/hello.ts",
      "app/api/hello.ts",
      "plugins/hello.ts"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в server/api/ автоматически регистрируются как обработчики API Nitro, поэтому server/api/hello.ts отображается на /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Какая функция определяет обработчик событий Nitro в маршруте server/api?",
    "options": [
      "defineComponent",
      "defineNuxtConfig",
      "defineEventHandler",
      "definePageMeta"
    ],
    "correctIndex": 2,
    "explanation": "defineEventHandler регистрирует обработчик, который получает событие и возвращает ответ; это стандартный способ создания конечных точек server/api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers",
      "nitro"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Как $fetch ведёт себя в Nuxt, когда сервер отвечает со статусом 4xx или 5xx?",
    "options": [
      "Молча возвращает undefined",
      "Автоматически повторяет запрос три раза",
      "Разрешается объектом ответа с ошибкой",
      "Выбрасывает ошибку"
    ],
    "correctIndex": 3,
    "explanation": "$fetch отклоняется (reject) при неуспешных HTTP-статусах, поэтому ошибки валидации следует обрабатывать через try/catch или через ссылку error, предоставляемую useFetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Какая утилита Nuxt наиболее подходит для отправки формы на конечную точку server/api с клиента?",
    "options": [
      "$fetch",
      "useSeoMeta",
      "defineNuxtRouteMiddleware",
      "useCssModule"
    ],
    "correctIndex": 0,
    "explanation": "$fetch выполняет HTTP-запросы и обычно используется для отправки POST данных формы обработчику server/api из обработчика события компонента.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Какой composable предоставляет типобезопасный способ определять SEO- и социальные метатеги в Nuxt?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useState",
      "useFetch"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta определяет SEO-поля, такие как title, description и ogImage, в виде плоского типобезопасного объекта; useHead — низкоуровневая альтернатива.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Какова цель Nuxt DevTools?",
    "options": [
      "Компилирует продакшн-бандл",
      "Развёртывает приложение у хостинг-провайдера",
      "Предоставляет встроенный инспектор компонентов, данных, маршрутов и производительности",
      "Линтит файлы TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt DevTools — это оверлей только для разработки, позволяющий инспектировать компоненты, composables, маршруты, payload и производительность во время создания приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Каков каталог вывода продакшн-сборки Nuxt по умолчанию?",
    "options": [
      "dist/",
      ".nuxt/",
      "build/",
      ".output/"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build создаёт каталог .output/, содержащий сервер Nitro и клиентские ресурсы, готовые к развёртыванию с соответствующим пресетом.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Какой пакет является официальной библиотекой тестовых утилит Nuxt?",
    "options": [
      "@nuxt/test-utils",
      "@vue/test-utils-nuxt",
      "nuxt-jest",
      "@nuxt/playwright"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/test-utils предоставляет помощники, такие как setup, mountSuspended и renderSuspended, для модульного и сквозного тестирования приложений Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какой компонент @nuxt/image предоставляет для оптимизированных изображений?",
    "options": [
      "<img> (только нативный)",
      "<NuxtImg>",
      "<ImageOptimizer>",
      "<Picture>"
    ],
    "correctIndex": 1,
    "explanation": "@nuxt/image предоставляет <NuxtImg> и <NuxtPicture> для изменения размера, оптимизации и ленивой загрузки изображений через конвейер изображений Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Что модуль @nuxt/fonts делает по умолчанию?",
    "options": [
      "Преобразует шрифты в изображения",
      "Удаляет все объявления шрифтов",
      "Скачивает и размещает у себя шрифты, на которые ссылается приложение",
      "Работает только с системными шрифтами"
    ],
    "correctIndex": 2,
    "explanation": "@nuxt/fonts обнаруживает использования шрифтов и размещает их локально для лучшей приватности и производительности; настройка находится под ключом fonts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Какой ключ nuxt.config регистрирует глобальные CSS-файлы для включения на каждой странице?",
    "options": [
      "styles",
      "assets",
      "globalStyles",
      "css"
    ],
    "correctIndex": 3,
    "explanation": "Массив css в nuxt.config перечисляет пути глобальных таблиц стилей, которые Nuxt внедряет в приложение; стили с областью действия компонента используют <style scoped> в файлах .vue.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Что делает стратегия 'prefix_except_default' в @nuxtjs/i18n с URL?",
    "options": [
      "Автоматически переводит компоненты страниц",
      "Добавляет префикс кода локали, не являющейся умолчанием, к путям, а локаль по умолчанию не префиксирует",
      "Отключает SSR для локализованных маршрутов",
      "Хранит переводы в Pinia"
    ],
    "correctIndex": 1,
    "explanation": "prefix_except_default добавляет префикс только для локалей, отличных от умолчания: локаль по умолчанию остаётся в корне URL.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Какая из этих встроенных функций производительности Nuxt уменьшает начальный вес страницы?",
    "options": [
      "Отключение всего JavaScript",
      "Извлечение payload результатов useAsyncData",
      "Встраивание каждого CSS-файла в HTML",
      "Жадная загрузка всех компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt извлекает payload useAsyncData в отдельный скрипт и поддерживает разбиение кода и ленивые компоненты, чтобы уменьшить начальные HTML и JS.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Где следует хранить секретный ключ API в приложении Nuxt?",
    "options": [
      "В runtimeConfig.public, чтобы он был доступен везде",
      "В app.vue в виде константы",
      "В приватном runtimeConfig верхнего уровня и обращаться к нему только на сервере",
      "В шаблоне .vue"
    ],
    "correctIndex": 2,
    "explanation": "Секреты принадлежат приватным ключам runtimeConfig, доступным только на сервере; всё под runtimeConfig.public сериализуется клиенту.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Какая функция оборачивает объект конфигурации в nuxt.config.ts?",
    "options": [
      "defineConfig",
      "createNuxtApp",
      "defineNuxtModule",
      "defineNuxtConfig"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig предоставляет типизацию и автодополнение для объекта конфигурации Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Какой раздел runtimeConfig безопасно раскрывать браузеру?",
    "options": [
      "public",
      "private",
      "server",
      "secret"
    ],
    "correctIndex": 0,
    "explanation": "Только значения runtimeConfig.public сериализуются в клиентский payload; остальные ключи остаются только на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что позволяет использовать ref() в компоненте Nuxt без импорта из 'vue'?",
    "options": [
      "Глобальный плагин Vue с именем ref",
      "Автоимпорт Nuxt",
      "Каталог components/",
      "Каталог pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt автоматически импортирует API реактивности Vue, composables из app/composables/ и утилиты, чтобы их можно было использовать без явных импортов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Как сторонний модуль Nuxt обычно включается в проект?",
    "options": [
      "Импортом его в app.vue",
      "Помещением его в app/pages/",
      "Добавлением его в массив modules в nuxt.config",
      "Названием файла с суффиксом .module.vue"
    ],
    "correctIndex": 2,
    "explanation": "Модули устанавливаются как пакеты и перечисляются в массиве modules в nuxt.config, где Nuxt загружает их при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что определяет выбор пресета Nitro (например, node-server или cloudflare-pages)?",
    "options": [
      "CSS-фреймворк, используемый в компонентах",
      "Формат серверного вывода и адаптации рантайма под целевую платформу",
      "Базовый путь клиентского роутера",
      "Версию Vue, которую устанавливает Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Пресет настраивает вывод Nitro (сервер Node, статика, edge или serverless) и его адаптации под платформу, не меняя код приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Какой режим рендеринга рендерит HTML на сервере для каждого запроса в Nuxt?",
    "options": [
      "Универсальный (SSR)",
      "SPA",
      "Статическая генерация",
      "Только клиентский"
    ],
    "correctIndex": 0,
    "explanation": "Универсальный рендеринг (SSR) генерирует HTML на сервере для каждого запроса, а затем гидратирует эту разметку на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что означает hydration mismatch в Nuxt?",
    "options": [
      "Когда у компонента нет шаблона",
      "Когда SSR HTML отличается от начального рендера на клиенте",
      "Когда два маршрута имеют одно имя",
      "Когда CSS не загружается"
    ],
    "correctIndex": 1,
    "explanation": "Несоответствие гидратации происходит, когда DOM, созданный на сервере, отличается от рендера на клиенте, часто из-за значений, доступных только в браузере; используйте ClientOnly или детерминированные значения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какая команда пререндерит приложение Nuxt в статические HTML-файлы?",
    "options": [
      "nuxi dev",
      "nuxi build",
      "nuxi generate",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "nuxi generate собирает приложение и пререндерит маршруты в статические файлы, подходящие для статического хостинга.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "В каком каталоге живут общие серверные маршруты (не API) в Nuxt 4?",
    "options": [
      "app/server/",
      "pages/api/",
      ".output/server/",
      "server/"
    ],
    "correctIndex": 3,
    "explanation": "Серверные маршруты и middleware живут в каталоге server/ верхнего уровня, отдельно от исходного каталога app/ в Nuxt 4.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "directory-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Какой помощник Nitro создаёт кэшируемый обработчик событий с поддержкой ревалидации?",
    "options": [
      "defineCachedEventHandler",
      "defineNuxtComponent",
      "useLazyFetch",
      "createError"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler вместе с правилом swr в routeRules позволяет Nitro кэшировать ответы с ревалидацией для ускорения повторных запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какова основная польза извлечения payload в Nuxt?",
    "options": [
      "Устраняет необходимость в сервере",
      "Уменьшает размер HTML, перемещая результаты useAsyncData в отдельный скрипт",
      "Минифицирует CSS",
      "Отключает гидратацию"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение payload перемещает сериализованные данные в отдельный JS-файл payload, уменьшая размер начального HTML-документа и сохраняя доступность данных на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "В Nuxt 4 какой файл отображается на корневой маршрут '/'?",
    "options": [
      "app/index.vue",
      "app/pages/root.vue",
      "app/pages/index.vue",
      "pages/home.vue"
    ],
    "correctIndex": 2,
    "explanation": "Файловая маршрутизация отображает app/pages/index.vue на корневой URL; другие файлы отображаются на пути по их именам.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какой компонент оборачивает содержимое страницы выбранным макетом в Nuxt?",
    "options": [
      "<NuxtPage>",
      "<NuxtLink>",
      "<ClientOnly>",
      "<NuxtLayout>"
    ],
    "correctIndex": 3,
    "explanation": "<NuxtLayout> рендерит макет, выбранный через definePageMeta({ layout }), вокруг текущей страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Куда помещаются автоматически импортируемые компоненты Vue в проекте Nuxt 4?",
    "options": [
      "app/components/",
      "app/pages/",
      "server/components/",
      "static/components/"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt автоматически импортирует компоненты из app/components/, поэтому их можно использовать в шаблонах без явных импортов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Какой каталог Nuxt сканирует для автоимпорта composables?",
    "options": [
      "app/utils/",
      "app/composables/",
      "server/api/",
      "plugins/"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в app/composables/ сканируются, а их экспорты автоматически импортируются по всему приложению.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какова роль файлов в app/plugins/ в Nuxt?",
    "options": [
      "Они определяют новые страницы",
      "Они настраивают вывод сборки",
      "Они выполняются при инициализации приложения для расширения приложения Nuxt",
      "Это статические ресурсы"
    ],
    "correctIndex": 2,
    "explanation": "Плагины в app/plugins/ выполняются один раз при создании приложения Nuxt, на клиенте или сервере, для установки функциональности.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какая функция Nuxt лучше всего подходит для защиты маршрута, требующего аутентификации?",
    "options": [
      "CSS-модуль",
      "Плагин с суффиксом .server",
      "useSeoMeta",
      "Маршрутное middleware"
    ],
    "correctIndex": 3,
    "explanation": "Маршрутное middleware, определённое с помощью defineNuxtRouteMiddleware, выполняется перед навигацией и может перенаправлять неаутентифицированных пользователей с помощью navigateTo.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какой composable отображает полноэкранную страницу ошибки в Nuxt?",
    "options": [
      "showError",
      "useFetch",
      "useSeoMeta",
      "defineNuxtConfig"
    ],
    "correctIndex": 0,
    "explanation": "showError, а также выброс ошибки из createError, запускает страницу ошибки Nuxt; useError читает текущую ошибку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Куда помещается пользовательская страница ошибки в приложении Nuxt 4?",
    "options": [
      "app/pages/error.vue",
      "app/error.vue",
      "server/error.vue",
      "error.html"
    ],
    "correctIndex": 1,
    "explanation": "app/error.vue рендерится для ошибок приложения и получает ошибку и помощник clearError в качестве props.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Какой файл определяет динамический сегмент маршрута для страницы вроде /users/1 в Nuxt?",
    "options": [
      "app/pages/users/:id.vue",
      "app/pages/users/{id}.vue",
      "app/pages/users/[id].vue",
      "app/pages/users/id.vue"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt использует квадратные скобки для динамических параметров маршрута, поэтому [id].vue захватывает сегмент и открывает его через useRoute().params.id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Какой composable Nuxt получает данные способом, совместимым с SSR, и дедуплицирует запросы между сервером и клиентом?",
    "options": [
      "useFetch",
      "useState",
      "useRuntimeConfig",
      "useAsyncData"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData предоставляет выборку данных с учётом SSR с ключами для дедупликации и сериализации в payload; useFetch — удобная обёртка над $fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "use-fetch"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какой composable оборачивает $fetch так, чтобы он работал во время SSR и сериализовал результаты в payload?",
    "options": [
      "useFetch",
      "useAsyncData",
      "useState",
      "useRequestFetch"
    ],
    "correctIndex": 0,
    "explanation": "useFetch объединяет useAsyncData и $fetch, делая запросы зависимыми от SSR и избегая повторных выборок на клиенте после гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что придаёт экземпляру useState стабильную идентичность между компонентами?",
    "options": [
      "Обёртка ref",
      "Уникальная строка-ключ",
      "Импорт плагина",
      "Имя компонента"
    ],
    "correctIndex": 1,
    "explanation": "useState принимает уникальный ключ, хранящийся в payload, поэтому одно и то же состояние разделяется между компонентами; разные ключи создают отдельное состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Какую конвенцию именования переменных окружения Nuxt использует для переопределения значений runtimeConfig?",
    "options": [
      "Префикс APP_",
      "Префикс VITE_",
      "Префикс NUXT_",
      "Префикс PUBLIC_"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt читает переменные с префиксом NUXT_ во время выполнения, чтобы переопределить совпадающие ключи runtimeConfig, включая NUXT_PUBLIC_ для публичных значений.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какая команда выполняет проверку типов TypeScript в проекте Nuxt?",
    "options": [
      "nuxi lint",
      "nuxi compile",
      "tsc --init",
      "nuxi typecheck"
    ],
    "correctIndex": 3,
    "explanation": "nuxi typecheck проверяет типы с помощью сгенерированного .nuxt/tsconfig.json; Nuxt также автоматически генерирует типы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что делает компонент <DevOnly> в Nuxt?",
    "options": [
      "Рендерит дочерние элементы только в режиме разработки",
      "Рендерит дочерние элементы только в продакшене",
      "Скрывает содержимое от поисковых систем",
      "Лениво загружает компонент"
    ],
    "correctIndex": 0,
    "explanation": "<DevOnly> рендерит содержимое своего слота только во время разработки и вырезает его из продакшн-сборок, что полезно для отладочных панелей.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Каков в Nuxt 4 исходный каталог кода приложения по умолчанию?",
    "options": [
      "src/",
      "app/",
      "root/",
      "pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 по умолчанию использует app/ в качестве исходного каталога, а server/, public/ и nuxt.config.ts остаются в корне проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает Nuxt в экосистеме Vue?",
    "options": [
      "Он заменяет Vue другим фреймворком",
      "Это только библиотека UI-компонентов",
      "Это метафреймворк, построенный на Vue, добавляющий маршрутизацию, SSR и серверный двигатель",
      "Это CSS-фреймворк"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt — это метафреймворк с заданными по умолчанию соглашениями поверх Vue, добавляющий файловую маршрутизацию, серверный рендеринг, автоимпорт и Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Как настроить приложение Nuxt на рендеринг полностью в браузере (режим SPA)?",
    "options": [
      "spa: true в nuxt.config",
      "ssr: 'client' в nuxt.config",
      "mode: 'spa' в nuxt.config",
      "ssr: false в nuxt.config"
    ],
    "correctIndex": 3,
    "explanation": "Установка ssr: false отключает серверный рендеринг, поэтому Nuxt выдаёт одну HTML-оболочку и рендерит всё на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какая практика помогает защитить пользовательские сессии в серверном маршруте Nuxt?",
    "options": [
      "Чтение и установка подписанных cookie на сервере с помощью помощников h3",
      "Хранение токенов сессии в runtimeConfig.public",
      "Раскрытие сессии в клиентском payload",
      "Отключение флагов HTTP-only"
    ],
    "correctIndex": 0,
    "explanation": "Сессии следует обрабатывать на стороне сервера с помощью безопасных HTTP-only cookie через помощники h3 или модуль сессий, никогда не раскрывая их через публичный runtimeConfig.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Какой подход улучшает загрузку тяжёлого компонента, нужного только после взаимодействия пользователя?",
    "options": [
      "Жадный импорт на верхнем уровне",
      "Использование ленивого динамического компонента (с префиксом Lazy)",
      "Встраивание его в макет",
      "Отключение разбиения кода"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt поддерживает лениво загружаемые компоненты с префиксом Lazy, разбивая код на отдельные части, которые загружаются только при необходимости.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Какое имя свойства задаёт заголовок Open Graph в useSeoMeta?",
    "options": [
      "openGraphTitle",
      "og_title",
      "ogTitle",
      "metaTitle"
    ],
    "correctIndex": 2,
    "explanation": "useSeoMeta использует ключи в camelCase, такие как ogTitle и ogDescription, отображая их на соответствующие метатеги Open Graph.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Какая команда Nuxt собирает и пререндерит статический сайт для развёртывания на CDN?",
    "options": [
      "nuxi dev",
      "nuxi prepare",
      "nuxi upgrade",
      "nuxi generate"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate создаёт пререндеренный статический вывод через пререндерер Nitro, подходящий для статических хостов и CDN.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Какой помощник из @nuxt/test-utils монтирует компонент в полном контексте приложения Nuxt для модульных тестов?",
    "options": [
      "mountSuspended",
      "createApp",
      "defineComponent",
      "renderPage"
    ],
    "correctIndex": 0,
    "explanation": "mountSuspended монтирует компонент с контекстом Nuxt, таким как автоимпорт и плагины, поэтому composables вроде useRoute работают в модульных тестах.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какой раздел nuxt.config настраивает провайдеров и пресеты @nuxt/image?",
    "options": [
      "images",
      "image",
      "img",
      "assets"
    ],
    "correctIndex": 1,
    "explanation": "Ключ image в nuxt.config настраивает провайдеров, экраны и пресеты, используемые <NuxtImg> для оптимизации изображений.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n```\n\nЧто возвращает GET /api/hello?",
    "options": [
      "Обычный текст \"Hello\"",
      "Ошибка 404",
      "JSON-объект { \"message\": \"Hello\" }",
      "Пустой ответ"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик, возвращающий объект, автоматически сериализуется Nitro в JSON, поэтому конечная точка отвечает JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\n// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n```\n\nЧто происходит, когда один из них увеличивает count?",
    "options": [
      "Обновляется только этот компонент",
      "Значение сбрасывается при каждом рендере",
      "Nuxt выбрасывает ошибку дублирующегося ключа",
      "Оба компонента видят обновление, поскольку разделяют один ключ"
    ],
    "correctIndex": 3,
    "explanation": "Экземпляры useState с общим ключом используют одну ссылку, связанную с payload, поэтому изменения видны всем компонентам, использующим этот ключ.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n```\n\nКакой метатег создаётся для ogTitle?",
    "options": [
      "<meta property=\"og:title\" content=\"Home Page\">",
      "<meta name=\"ogTitle\" content=\"Home Page\">",
      "<title>Home Page</title>",
      "<meta name=\"description\" content=\"Home Page\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta отображает ogTitle на свойство Open Graph og:title, а поле title задаёт заголовок документа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n```\n\nЧто @nuxt/image делает с этим компонентом?",
    "options": [
      "Рендерит нативный img без изменений",
      "Генерирует оптимизированное, изменённое в размере и лениво загружаемое изображение",
      "Преобразует изображение в SVG",
      "Автоматически загружает изображение на CDN"
    ],
    "correctIndex": 1,
    "explanation": "NuxtImg использует настроенных провайдеров, чтобы изменить размер и оптимизировать изображение, и откладывает загрузку с помощью атрибута lazy loading.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nЧто это настраивает?",
    "options": [
      "Только статический вывод",
      "Только клиентский рендеринг",
      "Серверный вывод Node.js для продакшн-сборки",
      "Dev-сервер Vite"
    ],
    "correctIndex": 2,
    "explanation": "Пресет Nitro node-server собирает сервер Node.js в .output/, подходящий для развёртывания на Node-хостинге.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro",
      "nuxt-config"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "```\nasync function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n```\n\nЧто отправляется на сервер?",
    "options": [
      "GET-запрос с параметрами запроса",
      "POST-запрос с данными в кодировке формы",
      "Ничего, поскольку $fetch работает только на сервере",
      "POST-запрос с телом JSON { name: \"Ann\" }"
    ],
    "correctIndex": 3,
    "explanation": "$fetch с методом POST сериализует объект тела как JSON и отправляет его обработчику server/api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\n// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n```\n\nЧто происходит, когда email отсутствует?",
    "options": [
      "Отвечает ошибкой 400",
      "Всё равно возвращает { ok: true }",
      "Перенаправляет на /register",
      "Вызывает ошибку сборки TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "createError со statusCode 400 создаёт ответ 400, который $fetch отклоняет на клиенте и который можно обработать как ошибку валидации.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nКаков эффект во время разработки?",
    "options": [
      "Отключает горячую перезагрузку модулей",
      "Включает оверлей Nuxt DevTools в разработке",
      "Принудительно включает продакшн-режим",
      "Удаляет все компоненты"
    ],
    "correctIndex": 1,
    "explanation": "Опция devtools.enabled включает оверлей Nuxt DevTools, который инспектирует компоненты, маршруты и данные во время разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n```\n\nЧто делает опция families в @nuxt/fonts?",
    "options": [
      "Определяет CSS-переменные цветов",
      "Перечисляет серверные маршруты для пререндеринга",
      "Настраивает, какие семейства шрифтов модуль должен разрешать и загружать",
      "Задаёт пресет развёртывания"
    ],
    "correctIndex": 2,
    "explanation": "Опция families сообщает @nuxt/fonts, какие семейства шрифтов разрешать; затем модуль находит и размещает у себя совпадающие файлы шрифтов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nКаков результат?",
    "options": [
      "Таблица стилей загружается только на главной странице",
      "Nuxt падает, поскольку css должен быть объектом",
      "Файл копируется, но никогда не загружается",
      "Таблица стилей включается глобально на каждой странице"
    ],
    "correctIndex": 3,
    "explanation": "Файлы, перечисленные в массиве css в nuxt.config, внедряются глобально по всему приложению.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nПри установленном @nuxtjs/i18n что делает defaultLocale?",
    "options": [
      "Задаёт английский как локаль по умолчанию для приложения",
      "Отключает локаль fr",
      "Принудительно помещает все маршруты под /fr",
      "Удаляет файлы переводов"
    ],
    "correctIndex": 0,
    "explanation": "defaultLocale указывает локаль, используемую до выбора пользователем другой, а locales перечисляет поддерживаемые языки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nconst { data } = await useLazyFetch(\"/api/slow\")\n```\n\nЧем useLazyFetch отличается от useFetch?",
    "options": [
      "Блокирует навигацию до поступления данных",
      "Не блокирует навигацию, а данные изначально не заданы",
      "Работает только на сервере",
      "Отключает сериализацию в payload"
    ],
    "correctIndex": 1,
    "explanation": "Ленивый вариант немедленно разрешает навигацию и оставляет данные незаданными до завершения запроса, позволяя интерфейсу сначала отрендериться.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "use-fetch"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\n// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n```\n\nГде должен быть определён apiSecret?",
    "options": [
      "В runtimeConfig.public, чтобы обработчик мог его прочитать",
      "В app.vue",
      "В приватном runtimeConfig верхнего уровня, чтобы он оставался только на сервере",
      "В переменной окружения только для клиента"
    ],
    "correctIndex": 2,
    "explanation": "Серверные маршруты читают приватные ключи runtimeConfig; хранение секрета вне public гарантирует, что он никогда не будет отправлен клиенту.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nЧто предоставляет mountSuspended?",
    "options": [
      "Продакшн-сборку",
      "Только сквозную сессию в браузере",
      "Статический сайт",
      "Смонтированный компонент с полным контекстом Nuxt в модульном тесте"
    ],
    "correctIndex": 3,
    "explanation": "mountSuspended из @nuxt/test-utils монтирует компонент с плагинами Nuxt и автоимпортом, доступными в окружении Vitest.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nconst { data, error, pending } = await useFetch(\"/api/items\")\n```\n\nЧто верно, пока запрос выполняется?",
    "options": [
      "pending равен true, а data изначально не заданы",
      "pending равен false, а data заполнены",
      "Ошибка всегда выбрасывается",
      "data является строкой"
    ],
    "correctIndex": 0,
    "explanation": "useFetch возвращает ссылки; pending равен true во время загрузки, а data не заданы до поступления ответа.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n```\n\nЧто такое первый аргумент \"users\"?",
    "options": [
      "HTTP-метод",
      "Ключ, используемый для дедупликации и payload",
      "Базовый URL",
      "Имя компонента"
    ],
    "correctIndex": 1,
    "explanation": "Ключ идентифицирует запрос для дедупликации и сериализации в payload, позволяя повторно использовать его между компонентами и при гидратации SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n```\n\nКак прочитать apiBase в компоненте?",
    "options": [
      "useRuntimeConfig().apiBase",
      "useConfig().apiBase",
      "useRuntimeConfig().public.apiBase",
      "Только process.env.API_BASE"
    ],
    "correctIndex": 2,
    "explanation": "Публичные значения находятся под runtimeConfig.public, поэтому они читаются через useRuntimeConfig().public.apiBase как на сервере, так и на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n```\n\nКогда это выполняется?",
    "options": [
      "Только при каждом серверном ответе",
      "Только после гидратации",
      "Только в продакшене",
      "Перед переходом на маршруты, использующие это middleware"
    ],
    "correctIndex": 3,
    "explanation": "Именованное маршрутное middleware выполняется перед навигацией для страниц, которые его объявляют, или глобально с суффиксом .global.ts, а navigateTo перенаправляет пользователя.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\n// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n```\n\nГде доступно предоставленное значение?",
    "options": [
      "Только на клиенте, через useNuxtApp().$hello",
      "Только на сервере",
      "В обработчиках server/api",
      "Только в nuxt.config"
    ],
    "correctIndex": 0,
    "explanation": "Суффикс .client запускает плагин только на клиенте, а предоставленные значения раскрываются через useNuxtApp() с префиксом $.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n```\n\nЧто делает Nuxt?",
    "options": [
      "Игнорирует ошибку",
      "Рендерит полноэкранную страницу ошибки",
      "Перенаправляет на главную страницу",
      "Только пишет предупреждение в лог"
    ],
    "correctIndex": 1,
    "explanation": "Фатальная ошибка запускает страницу ошибки Nuxt (app/error.vue) вместо рендеринга текущей страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\n```\n\nПри переходе на /users/42 что устанавливается в route.params.id?",
    "options": [
      "undefined",
      "[\"42\"]",
      "\"42\"",
      "\"users\""
    ],
    "correctIndex": 2,
    "explanation": "Файлы с динамическими сегментами захватывают сегмент URL в route.params, поэтому [id].vue открывает id как строку \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\ndefinePageMeta({ layout: \"admin\" })\n```\n\nЧто ищет Nuxt?",
    "options": [
      "app/pages/admin.vue",
      "components/admin.vue",
      "server/layouts/admin.vue",
      "app/layouts/admin.vue"
    ],
    "correctIndex": 3,
    "explanation": "Метаданные страницы выбирают макет по имени из app/layouts/, поэтому layout \"admin\" разрешается в app/layouts/admin.vue.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\n// app/components/AppButton.vue\n```\n\nКак он используется в шаблоне без импорта?",
    "options": [
      "<AppButton>",
      "<button>",
      "Только <app-button>",
      "<NuxtButton>"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt автоматически импортирует компоненты из app/components/ по имени файла в PascalCase, поэтому AppButton.vue доступен как <AppButton>.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\n// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n```\n\nПочему страницы могут вызывать useUser() напрямую?",
    "options": [
      "Это глобальная переменная браузера",
      "Nuxt автоматически импортирует экспорты из app/composables/",
      "Он зарегистрирован как компонент",
      "Для него требуется плагин для установки"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt сканирует app/composables/ и автоматически импортирует экспортируемые функции, поэтому useUser доступен везде.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nconst count = ref(0)\nconst doubled = computed(() => count.value * 2)\n```\n\nПочему в компоненте Nuxt не нужен импорт?",
    "options": [
      "API Vue глобально доступны в браузерах",
      "Nuxt компилирует их в CSS",
      "Nuxt автоматически импортирует помощники реактивности Vue",
      "Их предоставляет Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt автоматически импортирует часто используемые API Vue, такие как ref и computed, поэтому их можно использовать без импорта из 'vue'.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => \"pong\")\n```\n\nКакой слой обрабатывает этот обработчик?",
    "options": [
      "Vite",
      "Браузерный роутер",
      "Конвейер CSS",
      "Серверный двигатель Nitro"
    ],
    "correctIndex": 3,
    "explanation": "Серверные маршруты обрабатывает Nitro, который возвращает строку как обычный текстовый ответ.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n```\n\nЧто происходит при повторных запросах в течение 60 секунд?",
    "options": [
      "Кэшированный ответ повторно используется, поэтому время остаётся тем же",
      "Свежий Date.now() вычисляется каждый раз",
      "Конечная точка возвращает 500",
      "Nuxt отключает обработчик"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler кэширует результат на maxAge секунд, поэтому повторные запросы возвращают кэшированное значение вместо его повторного вычисления.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n```\n\nЧто сделает запуск nuxi generate?",
    "options": [
      "Полностью пропустит /about",
      "Пререндерит /about как статический HTML-файл",
      "Будет отдавать /about только во время выполнения",
      "Упадёт, поскольку routes должны быть объектами"
    ],
    "correctIndex": 1,
    "explanation": "Список nitro.prerender.routes указывает генератору, какие маршруты рендерить в статический HTML во время сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n```\n\nЧто это даёт для начального запроса?",
    "options": [
      "Пустую HTML-оболочку",
      "Только JSON",
      "HTML, отрендеренный на сервере для запрошенной страницы",
      "Перенаправление на /index"
    ],
    "correctIndex": 2,
    "explanation": "При включённом SSR (по умолчанию) Nuxt рендерит страницу в HTML на сервере для начального запроса, а затем гидратирует на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\n<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n```\n\nЗачем здесь использовать ClientOnly?",
    "options": [
      "Чтобы рендерить время только на сервере",
      "Чтобы кэшировать компонент",
      "Чтобы сделать компонент макетом",
      "Чтобы избежать несоответствия гидратации из-за различия времени между сервером и клиентом"
    ],
    "correctIndex": 3,
    "explanation": "Зависящие от времени значения различаются между сервером и клиентом, вызывая несоответствия гидратации; ClientOnly рендерит содержимое только на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", fetchPosts)\n```\n\nГде хранятся полученные данные для гидратации на клиенте?",
    "options": [
      "В payload Nuxt, который извлекается в отдельный скрипт",
      "Только в localStorage",
      "В cookie",
      "Отбрасываются после SSR"
    ],
    "correctIndex": 0,
    "explanation": "Результаты useAsyncData сериализуются в payload, который Nuxt извлекает в скрипт, чтобы клиент мог гидратироваться без повторного запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "```\n// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n```\n\nКаково ограничение этого состояния?",
    "options": [
      "Его нельзя разделять между компонентами",
      "Оно должно содержать сериализуемые данные, чтобы пережить гидратацию SSR",
      "Оно работает только на клиенте",
      "Для него требуется хранилище Vuex"
    ],
    "correctIndex": 1,
    "explanation": "useState сериализуется в payload, поэтому значения должны быть сериализуемыми; сложные классы или DOM-узлы не переживут гидратацию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nЧто возвращает GET /items/7?",
    "options": [
      "undefined",
      "Всё тело запроса",
      "\"7\"",
      "Перенаправление"
    ],
    "correctIndex": 2,
    "explanation": "getRouterParam читает динамический сегмент маршрута, поэтому обработчик возвращает строку \"7\" для /items/7.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api",
      "dynamic-routes"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n```\n\nЧто делает эта конечная точка?",
    "options": [
      "Возвращает строку запроса",
      "Удаляет тело",
      "Принимает только GET-запросы",
      "Возвращает JSON-тело запроса обратно клиенту"
    ],
    "correctIndex": 3,
    "explanation": "readBody разбирает входящее тело запроса, а его возврат отправляет тот же JSON обратно в качестве ответа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n```\n\nКакой тег соответствует ogImage?",
    "options": [
      "<meta property=\"og:image\" content=\"/og.png\">",
      "<meta name=\"ogImage\" content=\"/og.png\">",
      "<img src=\"/og.png\">",
      "<link rel=\"og\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta отображает ogImage на свойство Open Graph og:image, используемое в превью для социальных сетей.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\n// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n```\n\nЧто делает start?",
    "options": [
      "Пересобирает приложение",
      "Запускает собранный продакшн-сервер Nitro",
      "Выполняет модульные тесты",
      "Включает DevTools"
    ],
    "correctIndex": 1,
    "explanation": "После nuxt build входной точкой сервера Nitro является .output/server/index.mjs; его запуск через node стартует продакшн-сервер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nawait $fetch(\"/api/health\")\n```\n\nВнутри e2e-теста @nuxt/test-utils на что нацелен $fetch?",
    "options": [
      "Только на внешний API",
      "На моковую файловую систему",
      "На тестовый сервер Nuxt, запущенный setup()",
      "На DOM браузера"
    ],
    "correctIndex": 2,
    "explanation": "В e2e-тестах @nuxt/test-utils setup() запускает приложение Nuxt на локальном тестовом сервере, и $fetch обращается к нему напрямую.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n```\n\nЧто даёт свойство sizes?",
    "options": [
      "Одно изображение в полном размере",
      "Скачивание только в webp",
      "Ошибку, поскольку sizes не поддерживается",
      "Несколько адаптивных вариантов изображения через srcset"
    ],
    "correctIndex": 3,
    "explanation": "Свойство sizes позволяет NuxtImg генерировать адаптивные варианты и совпадающий srcset, чтобы браузер скачивал изображение подходящего размера.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "body {\n\n```\n  font-family: \"Roboto\", sans-serif;\n}\n```\n\nПри установленном @nuxt/fonts и без дополнительной настройки что происходит при сборке?",
    "options": [
      "Roboto обнаруживается и размещается локально",
      "Объявление игнорируется",
      "CSS преобразуется во встроенные стили",
      "Сборка падает"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/fonts сканирует стили на объявления font-family и автоматически разрешает и размещает у себя указанные веб-шрифты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n```\n\nКогда существует app/assets/css/theme.scss, на что указывает алиас ~?",
    "options": [
      "На каталог server/",
      "На корень исходного каталога app/",
      "Только на node_modules",
      "На каталог public/"
    ],
    "correctIndex": 1,
    "explanation": "В Nuxt 4 алиас ~ указывает на srcDir (app/), поэтому ~/assets/css/theme.scss разрешается в app/assets/css/theme.scss.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nconst { t } = useI18n()\n```\n\nВ компоненте что t(\"welcome\") возвращает при @nuxtjs/i18n?",
    "options": [
      "Исходную строку \"welcome\"",
      "Объект маршрута",
      "Переведённое сообщение для текущей локали",
      "CSS-класс"
    ],
    "correctIndex": 2,
    "explanation": "useI18n предоставляет t(), которая ищет ключ в сообщениях текущей локали и возвращает переведённую строку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nconst heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n```\n\nКакова основная польза в Nuxt?",
    "options": [
      "Рендерит компонент только на сервере",
      "Отключает гидратацию",
      "Кэширует компонент в localStorage",
      "Разбивает компонент на лениво загружаемую часть"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронные и ленивые компоненты разбиваются по коду на отдельные части, которые загружаются по требованию, уменьшая размер начального бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n```\n\nКак сервер читает секрет во время выполнения?",
    "options": [
      "useRuntimeConfig().apiSecret",
      "useRuntimeConfig().public.apiSecret",
      "process.env.NUXT_PUBLIC_API_SECRET",
      "useCookie(\"apiSecret\")"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_API_SECRET переопределяет приватный ключ runtimeConfig.apiSecret, который читается на сервере через useRuntimeConfig().apiSecret.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "```\nconst { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n```\n\nЧто даёт проверка error.value?",
    "options": [
      "Автоматически повторяет запрос",
      "Обрабатывает неудавшийся запрос вместо того, чтобы оставлять страницу сломанной",
      "Проверяет типы TypeScript",
      "Очищает кэш"
    ],
    "correctIndex": 1,
    "explanation": "useFetch предоставляет ссылку error вместо синхронного выброса, поэтому её проверка позволяет обработать неудавшиеся запросы и показать состояние ошибки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "```\n<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n```\n\nЧто делает .prevent в этой форме Nuxt?",
    "options": [
      "Предотвращает рендеринг компонента",
      "Пропускает валидацию",
      "Останавливает стандартную отправку формы браузером, чтобы submit() мог её обработать",
      "Отключает ввод"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор .prevent останавливает нативную отправку формы (перезагрузку страницы), позволяя обработчику submit вместо этого отправлять данные через $fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "npx nuxi devtools\n\nКакова цель этой команды?",
    "options": [
      "Устанавливает TypeScript",
      "Развёртывает приложение",
      "Генерирует статические файлы",
      "Включает и открывает Nuxt DevTools в текущем проекте"
    ],
    "correctIndex": 3,
    "explanation": "Команда nuxi devtools включает Nuxt DevTools для проекта, чтобы оверлей инспектора стал доступен во время разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nЧто возвращает useRuntimeConfig().public.apiBase?",
    "options": [
      "\"https://api.example.com\"",
      "\"/api\"",
      "undefined",
      "\"NUXT_PUBLIC_API_BASE\""
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE переопределяет ключ public.apiBase во время выполнения, поэтому возвращается значение из окружения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n```\n\nКогда загружается этот модуль?",
    "options": [
      "Только в браузере во время выполнения",
      "Nuxt во время запуска и сборки, расширяя приложение",
      "Только при посещении маршрута",
      "Никогда, если не импортирован в компоненте"
    ],
    "correctIndex": 1,
    "explanation": "Модули, перечисленные в nuxt.config, устанавливаются и выполняются Nuxt при запуске, чтобы добавить функции, компоненты и конфигурацию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "i18n",
      "nuxt-config"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "```\n// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n```\n\nЗачем расширять .nuxt/tsconfig.json?",
    "options": [
      "Чтобы отключить проверку TypeScript",
      "Чтобы настроить только CSS",
      "Чтобы унаследовать сгенерированные Nuxt пути и типы автоимпорта",
      "Чтобы убрать поддержку Vue"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный .nuxt/tsconfig.json содержит алиасы и объявления типов автоимпорта, поэтому его расширение даёт редакторам и tsc правильные типы Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\n<DevOnly>\n  <DebugPanel />\n</DevOnly>\n```\n\nЧто происходит в продакшн-сборке?",
    "options": [
      "DebugPanel рендерится только на сервере",
      "В продакшене выбрасывается ошибка",
      "Рендерится только в продакшене",
      "DebugPanel не рендерится и не поставляется в продакшене"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly вырезает содержимое из продакшн-сборок, поэтому отладочные инструменты присутствуют только во время разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Какое утверждение правильно различает модуль Nuxt и плагин Nuxt?",
    "options": [
      "Модуль — это файл CSS, а плагин — маршрут",
      "Модуль расширяет Nuxt во время сборки и может регистрировать плагины, компоненты или серверные обработчики, а плагин выполняется в экземпляре приложения во время выполнения",
      "Плагин можно писать только на JavaScript, а модуль должен использовать TypeScript",
      "И то и другое используется только во время сборки, и ни то, ни другое не добавляет поведение во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Модули выполняются во время настройки экземпляра Nuxt и могут регистрировать множество видов артефактов. Плагины выполняются в универсальном контексте приложения и обычно предоставляют сервисы во время выполнения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Для чего служит сгенерированный каталог .nuxt в проекте Nuxt?",
    "options": [
      "Это папка, куда нужно класть написанные вручную страницы",
      "В ней хранятся продакшн-секреты, которые развёртываются клиентам",
      "В ней содержатся сгенерированные типы, шаблоны и артефакты сборки, которые инструменту следует потреблять, а не редактировать вручную",
      "Это развёртываемый серверный вывод, создаваемый nuxi build"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt генерирует объявления, tsconfig и шаблоны в .nuxt. Ручные правки там перезаписываются при повторной генерации, а развёртываемый сервер — это вместо этого .output.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что в первую очередь даёт обёртка экспорта в defineNuxtConfig?",
    "options": [
      "Она шифрует секретные значения в конфигурационном файле",
      "Она автоматически объединяет конфигурацию с package.json",
      "Она включает серверный рендеринг для всего приложения",
      "Типизированный вывод и автодополнение ключей конфигурации в редакторе"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig — это помощник для типизации. Он даёт IntelliSense и проверку известных опций, тогда как Nuxt всё равно читает обычный возвращаемый объект.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Когда runtimeConfig — лучшее место для значения, чем жёстко зашитый литерал в nuxt.config.ts?",
    "options": [
      "Когда значение нужно менять при каждом развёртывании без пересборки приложения",
      "Когда значение — это шаблон компонента Vue",
      "Когда значение выбирает стратегию маршрутизации",
      "Когда значение нужно скомпилировать в CSS"
    ],
    "correctIndex": 0,
    "explanation": "Значения runtimeConfig можно переопределить переменными окружения при запуске сервера. Жёстко зашитые литералы времени сборки требуют пересборки для изменения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Файл .env определяет NUXT_PUBLIC_SITE_URL. Где это значение может законно появляться?",
    "options": [
      "Только внутри файла плагина Nitro",
      "В payload браузера, поскольку публичные значения 노출ены клиенту",
      "Только в пользовательских свойствах CSS",
      "Нигде, поскольку Nuxt игнорирует файлы .env"
    ],
    "correctIndex": 1,
    "explanation": "Префикс NUXT_PUBLIC_ отображается на runtimeConfig.public, который сериализуется для клиента. Именно поэтому публичные переменные никогда не должны хранить секреты.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что происходит, когда код явно импортирует символ, который Nuxt автоимпортировал бы?",
    "options": [
      "Nuxt всегда падает с ошибкой дублирующегося объявления",
      "Явный импорт удаляется, и сборка завершается ошибкой",
      "Явный импорт работает; автоимпорт — это удобство, а не требование",
      "Всегда можно использовать только автоимпортированную версию"
    ],
    "correctIndex": 2,
    "explanation": "Автоимпорты — это сгенерированные импорты. Явный импорт из настоящего модуля — это корректный JavaScript, который Nuxt не нужно преобразовывать.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Какое утверждение о TypeScript в проекте Nuxt верно?",
    "options": [
      "Каждый файл .vue должен использовать lang=\"ts\", иначе Nuxt отказывается собираться",
      "Проверка типов автоматически выполняется при каждом нажатии клавиши в продакшн-сборках",
      "Типы TypeScript можно использовать только в серверных маршрутах",
      "TypeScript необязателен для компонентов, а сгенерированные объявления делают автоимпорты и алиасы типизированными при его использовании"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt в любом случае генерирует объявления типов для своих соглашений. Проекты могут использовать обычный JavaScript, но пользователи TypeScript получают типизированные автоимпорты и алиасы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Как компонент DevOnly решает, рендерить ли его слот?",
    "options": [
      "Он рендерит слот только в разработке и исключает его из продакшн-сборок",
      "Он рендерит слот только когда маршрут пререндерится",
      "Он рендерит слот только на сервере и никогда в браузере",
      "Он рендерит слот только когда присутствует cookie с именем dev"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly — это встроенная обёртка для UI, нужного только в разработке, такого как отладочные панели. В продакшене обёрнутое содержимое не рендерится.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что позволяет гибридный рендеринг с routeRules в Nuxt?",
    "options": [
      "Только один режим рендеринга для всего приложения",
      "Разным маршрутам использовать разные стратегии рендеринга, например SSR для одного пути и пререндеринг для другого",
      "Маршрутам полностью обходить роутер",
      "Серверным маршрутам напрямую рендерить компоненты Vue"
    ],
    "correctIndex": 1,
    "explanation": "routeRules назначают опции для каждого пути, такие как ssr, prerender или swr. Это позволяет преимущественно статическому сайту сохранять динамические разделы рендерящимися на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что означает термин «универсальный рендеринг» в Nuxt?",
    "options": [
      "Каждый маршрут должен пререндериться во время сборки",
      "Браузер и сервер используют полностью разные деревья компонентов",
      "Один и тот же код компонента может выполняться на сервере для первого рендера, а затем гидратироваться в браузере",
      "Можно использовать только универсальный CSS"
    ],
    "correctIndex": 2,
    "explanation": "Универсальный рендеринг запускает приложение на сервере, чтобы создать HTML, а затем гидратирует то же приложение в браузере. Части только для клиента могут отказаться от этого с помощью ClientOnly.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Когда обычно происходит гидратация на SSR-странице Nuxt?",
    "options": [
      "Во время nuxi build, до поступления любого запроса",
      "Только после того, как пользователь нажмёт кнопку",
      "Когда Nitro перезапускает сервер",
      "После того как браузер загрузит JavaScript-бандл и прикрепит приложение к HTML, отрендеренному на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Сначала приходит HTML, затем клиентский бандл монтируется и повторно использует серверный DOM. Полученные на сервере данные повторно используются из payload на этом шаге.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "В SPA-режиме с отключённым ssr что обслуживает глубокую ссылку, такую как /settings/profile, на статическом хосте?",
    "options": [
      "Клиентский роутер обрабатывает маршрут после того, как хост отдаст запасную оболочку SPA",
      "Nuxt рендерит этот маршрут на сервере при каждом запросе",
      "Маршрут возвращает 404, если он не был пререндерен",
      "Nitro по умолчанию генерирует отдельный HTML-файл для каждой глубокой ссылки"
    ],
    "correctIndex": 0,
    "explanation": "Без SSR есть одна HTML-оболочка. Запасной вариант хоста возвращает её, и Vue Router разрешает глубокий путь полностью в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Какое утверждение о пререндеренных маршрутах в обычной SSR-сборке верно?",
    "options": [
      "Пререндеренные маршруты перегенерируются при каждом запросе",
      "Выбранные маршруты рендерятся заранее в статический HTML, тогда как другие маршруты остаются динамическими",
      "Пререндеринг отключает клиентский бандл для всего приложения",
      "Пререндеринг работает только когда ssr глобально равен false"
    ],
    "correctIndex": 1,
    "explanation": "nuxi build может пререндерить выбранные маршруты, тогда как остальные остаются рендерящимися на сервере. nuxi generate пререндерит всё приложение как статический сайт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что такое пресет Nitro?",
    "options": [
      "Пресет CSS для Tailwind в Nuxt",
      "Список маршрутов по умолчанию для роутера",
      "Цель развёртывания, которая выбирает, как серверный вывод упаковывается и запускается",
      "Пресет типов для сгенерированных файлов tsconfig"
    ],
    "correctIndex": 2,
    "explanation": "Пресет адаптирует вывод Nitro к платформе, например серверу Node, статическому хосту или edge-рантайму, без изменения кода приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Чем файл в server/routes отличается от файла в server/api?",
    "options": [
      "Файлы server/routes не могут экспортировать обработчик",
      "Файлы server/api отдаются как статические ассеты",
      "server/routes предназначен только для middleware",
      "server/routes монтирует обработчики по корневому пути, а server/api — под префиксом /api"
    ],
    "correctIndex": 3,
    "explanation": "Оба каталога определяют обработчики Nitro. Папка api добавляет префикс /api, тогда как routes могут обслуживать пути, такие как /robots.txt или /sitemap.xml.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "В правиле маршрутизации Nitro чего обычно достигает опция cache с включённым swr?",
    "options": [
      "Ответы отдаются из кэша, пока фоновая ревалидация обновляет их после истечения TTL",
      "Каждый запрос обходит сервер и обращается к базе данных",
      "Ответ кэшируется только в localStorage браузера",
      "Заголовки кэша удаляются из всех ответов"
    ],
    "correctIndex": 0,
    "explanation": "Stale-while-revalidate немедленно отдаёт кэшированный ответ и ревалидирует в фоне. Последующие запросы затем видят свежее значение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Какова главная польза извлечения payload для клиентской навигации между пререндеренными страницами?",
    "options": [
      "Оно убирает необходимость в каком-либо JavaScript-бандле",
      "Клиент может загрузить небольшой JSON с payload для следующего маршрута вместо повторной выборки данных страницы",
      "Оно отключает гидратацию для пререндеренных маршрутов",
      "Оно хранит серверные секреты в публичном JSON-файле"
    ],
    "correctIndex": 1,
    "explanation": "При извлечении payload Nuxt записывает данные payload для каждого маршрута. При навигации клиент загружает этот payload вместо повторного выполнения тех же серверных выборок.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "В файловой маршрутизации Nuxt что вместе позволяют app/pages/users.vue и app/pages/users/profile.vue?",
    "options": [
      "Они конфликтуют, и один файл нужно удалить",
      "Они оба отображаются на один и тот же URL",
      "Родительская страница на /users, которая рендерит вложенную дочернюю страницу для /users/profile через NuxtPage",
      "Серверный маршрут на /users/profile/api"
    ],
    "correctIndex": 2,
    "explanation": "Файл страницы с совпадающей папкой создаёт вложенный маршрут. Родитель рендерит дочернюю страницу через вложенную точку выхода NuxtPage.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Какой файл макета применяется автоматически, когда страница не выбирает макет?",
    "options": [
      "app/layouts/base.vue",
      "app/layouts/root.vue",
      "app/layouts/main.vue",
      "app/layouts/default.vue"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt откатывается к default.vue, когда definePageMeta не выбирает другой макет. Страница также может отказаться от макета с помощью layout: false.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Что делает префикс Lazy, когда компонент используется как LazySomeComponent в Nuxt?",
    "options": [
      "Он лениво загружает код компонента только когда компонент рендерится",
      "Он заставляет компонент рендериться только на сервере",
      "Он отключает проверку props для этого компонента",
      "Он превращает компонент в серверный маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt автоматически импортирует компоненты как асинхронные обёртки при наличии префикса Lazy. Это разбивает тяжёлые компоненты по коду до тех пор, пока они действительно не понадобятся.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Какая практика лучше всего описывает корректно оформленный composable Nuxt в app/composables?",
    "options": [
      "Он должен возвращать один необработанный promise и никогда — refs",
      "Он следует соглашению об именовании useX, инкапсулирует повторно используемую логику и возвращает refs или реактивные значения",
      "Он должен быть компонентом Vue с шаблоном",
      "Он может вызывать только useFetch и ничего больше"
    ],
    "correctIndex": 1,
    "explanation": "Composables — это обычные функции, компонующие реактивность Vue. Соглашение useX позволяет Nuxt автоимпортировать их по имени файла.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Как можно контролировать порядок выполнения плагинов для файлов в app/plugins?",
    "options": [
      "Только через порядок маршрутов в роутере",
      "На порядок плагинов вообще нельзя повлиять",
      "Переименованием файлов, например числовыми префиксами, поскольку плагины по умолчанию выполняются в алфавитном порядке",
      "Добавлением плагинов в массив css в nuxt.config"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt сортирует файлы плагинов по алфавиту, а числовые префиксы делают порядок явным. Порядок важен, когда один плагин опирается на значения другого, тогда как порядок роутера и массив css плагины не контролируют.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что идентифицирует поле meta.name в defineNuxtModule?",
    "options": [
      "Имя корневого HTML-файла",
      "Класс CSS, применяемый к корню приложения",
      "Маршрут, используемый страницей администрирования модуля",
      "Идентичность модуля и его ключ конфигурации, под которым пользователи передают опции"
    ],
    "correctIndex": 3,
    "explanation": "meta.name и meta.configKey называют модуль в devtools и решают, откуда в nuxt.config читаются пользовательские опции.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Как файл маршрутного middleware регистрируется как глобальное middleware в Nuxt?",
    "options": [
      "Именованием файла с суффиксом .global, например auth.global.ts",
      "Размещением его в server/middleware вместо app/middleware",
      "Экспортом его из nuxt.config как globalMiddleware",
      "Глобальное middleware в Nuxt не поддерживается"
    ],
    "correctIndex": 0,
    "explanation": "Файлы, заканчивающиеся на .global.ts внутри app/middleware, выполняются при каждой навигации. Именованное middleware вместо этого нужно ссылаться из метаданных страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Когда showError предпочтительнее, чем просто бросать createError и ловить его самостоятельно на странице?",
    "options": [
      "Когда нужно, чтобы ошибка записалась в лог, но текущая страница продолжала рендериться нормально",
      "Когда нужно, чтобы Nuxt немедленно отрендерил полноэкранную страницу ошибки из кода компонента",
      "Когда нужно вернуть JSON-тело из серверного обработчика",
      "Когда нужно полностью подавить ошибку"
    ],
    "correctIndex": 1,
    "explanation": "showError запускает страницу ошибки Nuxt из кода приложения, что полезно на страницах и в компонентах. Серверные обработчики вместо этого должны бросать createError, чтобы Nitro вернул ответ с ошибкой.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что позволяет необязательный динамический сегмент, такой как app/pages/users/[[id]].vue?",
    "options": [
      "Он позволяет два параметра в одном сегменте, разделённые двоеточием",
      "Он делает параметр id доступным только на сервере",
      "Он сопоставляется и с /users, и с /users/42, делая сегмент id необязательным",
      "Он отключает роутер для страницы users"
    ],
    "correctIndex": 2,
    "explanation": "Двойные скобки помечают сегмент как необязательный. Маршрут сопоставляется со значением и без него, в отличие от обычного сегмента [id], которому значение требуется.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Какую информацию app/error.vue обычно получает через свой проп error?",
    "options": [
      "Только класс CSS падающего компонента",
      "Объект query текущего маршрута",
      "Список всех зарегистрированных плагинов",
      "Детали ошибки, такие как statusCode и statusMessage, для рендеринга адаптированного UI"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt передаёт созданную ошибку компоненту страницы ошибки. Проверка statusCode позволяет странице показать макет 404 вместо общего сообщения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Почему ключ, передаваемый в useAsyncData, должен быть стабильным и описательным на сервере и на клиенте?",
    "options": [
      "Он используется для кэширования, дедупликации и передачи полученного результата через payload под этим ключом",
      "Он автоматически становится путём URL запроса",
      "Он задаёт HTTP-метод для обработчика",
      "Это только отладочная метка, и она не влияет на выполнение"
    ],
    "correctIndex": 0,
    "explanation": "Ключ идентифицирует асинхронный результат в payload. Стабильный ключ предотвращает дублирующиеся выборки при гидратации и при повторных вызовах с тем же ключом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Как useFetch реагирует, когда его первый аргумент url — это ref, который меняется?",
    "options": [
      "Он игнорирует изменение после завершения первого запроса",
      "Он по умолчанию выполняет повторную выборку, поскольку реактивный url отслеживается",
      "Он выбрасывает ошибку, поскольку url должны быть строковыми литералами",
      "Он выполняет повторную выборку только если компонент перемонтируется"
    ],
    "correctIndex": 1,
    "explanation": "useFetch отслеживает реактивные зависимости, включая ref url. Изменение значения запускает новый запрос, если только поведение отслеживания не настроено иначе.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Когда выполняется функция-инициализатор, передаваемая в useState?",
    "options": [
      "При каждом вызове компонента, создавая отдельное значение каждый раз",
      "Только во время сборки при пререндеринге",
      "Один раз, когда запись состояния создаётся впервые, после чего сохранённое значение повторно используется",
      "Никогда, если значение позже не присвоить вручную"
    ],
    "correctIndex": 2,
    "explanation": "useState кэширует по ключу, поэтому инициализатор выполняется только при первом создании. Последующие вызовы с тем же ключом возвращают существующее реактивное значение.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Как рекомендации Nuxt позиционируют обычный useState по сравнению с выделенным хранилищем, таким как Pinia?",
    "options": [
      "useState заменяет каждую возможность хранилища, включая путешествие во времени в devtools",
      "Pinia нельзя использовать внутри приложения Nuxt",
      "useState работает только внутри серверных обработчиков",
      "useState подходит для простого разделяемого состояния, а модуль хранилища — для сложного состояния с действиями, геттерами и выделенными инструментами"
    ],
    "correctIndex": 3,
    "explanation": "useState встроен и дружелюбен к SSR для простых разделяемых значений. Более крупные приложения часто добавляют Pinia через модуль для структурированных хранилищ и действий.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state",
      "modules"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Какой помощник Nitro задаёт HTTP-статус ответа в обработчике?",
    "options": [
      "setResponseStatus(event, 201) задаёт статус до того, как обработчик вернёт своё тело",
      "setStatusCode(route, 201) можно использовать только в middleware",
      "setHeader(event, \"status\", 201) — стандартный способ задать статусную строку",
      "Возврат числа из обработчика всегда задаёт статус 201"
    ],
    "correctIndex": 0,
    "explanation": "setResponseStatus записывает статус в ответ события. Обычные заголовки не задают статусную строку, а возврат голого числа рассматривается как содержимое тела.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что представляет объект event внутри defineEventHandler в Nitro?",
    "options": [
      "Экземпляр компонента Vue с props и emits",
      "Контекст запроса и ответа, включая путь, заголовки, cookie и параметры роутера",
      "Только payload Nuxt, без данных запроса",
      "Соединение с базой данных, управляемое Nitro"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики получают событие H3. Помощники, такие как getHeader, getCookie и getRouterParam, все читают из этого контекста события.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Где лучше всего обеспечивать валидацию входных данных для конечной точки API в приложении Nuxt?",
    "options": [
      "Только в браузере, поскольку серверные обработчики доверяют клиентскому payload",
      "Только в CSS, скрывая недействительные поля",
      "На сервере в обработчике перед использованием данных, возвращая ошибку 400 для недействительного ввода",
      "В nuxt.config под ключом validation, который Nuxt всегда применяет"
    ],
    "correctIndex": 2,
    "explanation": "Проверки на клиенте улучшают UX, но их можно обойти. Серверные обработчики должны валидировать тела и параметры и отклонять плохой ввод перед действиями с ним.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers",
      "security"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Какой помощник Nitro предназначен для чтения multipart-данных формы с загрузкой файлов?",
    "options": [
      "readBody, который разбирает каждую multipart-загрузку в обычный объект",
      "getQuery, который извлекает загруженные файлы из url",
      "useFetch с методом POST из самого серверного обработчика",
      "readMultipartFormData(event), который возвращает разобранные поля формы и части файлов"
    ],
    "correctIndex": 3,
    "explanation": "Multipart-тела нельзя читать как JSON. readMultipartFormData разбирает части, включая файлы, тогда как readBody предназначен для тел JSON и urlencoded.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Какая запись useHead создаёт canonical-тег ссылки для текущей страницы?",
    "options": [
      "link: [{ rel: \"canonical\", href: \"https://example.com/page\" }]",
      "meta: [{ name: \"canonical\", content: \"https://example.com/page\" }]",
      "canonical: \"https://example.com/page\" как опция верхнего уровня useHead",
      "script: [{ rel: \"canonical\", href: \"https://example.com/page\" }]"
    ],
    "correctIndex": 0,
    "explanation": "Canonical URL — это элементы link, а не meta. useHead и useSeoMeta оба рендерят записи link с rel canonical в заголовок документа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Что Nuxt DevTools может помочь инспектировать во время разработки?",
    "options": [
      "Только размеры скомпилированных файлов CSS",
      "Маршруты, payload, модули, события временной шкалы и runtime-конфигурацию работающего приложения",
      "Аналитику продакшн-трафика от развёрнутых посетителей",
      "Историю Git репозитория"
    ],
    "correctIndex": 1,
    "explanation": "DevTools интегрируется с dev-сервером и показывает структуру приложения и детали выполнения. Это инструмент разработки, а не сервис продакшн-мониторинга.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Для развёртывания node-server где изменённый NUXT_PUBLIC_API_BASE должен вступить в силу?",
    "options": [
      "Только после повторного запуска nuxi generate",
      "Только после ручного редактирования собранного клиентского бандла",
      "Когда серверный процесс запускается с новым окружением, поскольку runtime-конфигурация читается во время выполнения",
      "Он никогда не может измениться после первой сборки"
    ],
    "correctIndex": 2,
    "explanation": "Собранный сервер читает runtime-конфигурацию из окружения при запуске. Изменение переменной и перезапуск применяют её без пересборки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "В сквозном тесте с @nuxt/test-utils setup() что предоставляет помощник url()?",
    "options": [
      "Адрес продакшн-развёртывания, жёстко зашитый в nuxt.config",
      "Селектор CSS для запроса страницы под тестом",
      "Путь к файлу тестовой фикстуры на диске",
      "Базовый url работающего тестового сервера, чтобы тесты могли вызывать $fetch против него"
    ],
    "correctIndex": 3,
    "explanation": "setup() запускает настоящий сервер Nuxt на случайном порту. url() возвращает его базовый адрес, чтобы e2e-тесты могли запрашивать страницы и маршруты api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что позволяют провайдеры изображений в @nuxt/image?",
    "options": [
      "Отдавать один и тот же источник через разные бэкенды оптимизации, такие как локальные файлы или провайдер CDN",
      "Полностью убрать необходимость в атрибутах width и height",
      "По умолчанию хранить изображения в runtimeConfig",
      "Рендерить изображения только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Провайдеры адаптируются к источникам, таким как локальная файловая система или внешний сервис изображений. API компонента остаётся тем же, тогда как бэкенд обработки меняется.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Почему настройка запасных шрифтов в @nuxt/fonts может влиять на стабильность макета?",
    "options": [
      "Запасные варианты решают HTTP-статус запроса шрифта",
      "Более близкая метрика запасного варианта уменьшает сдвиг макета во время загрузки веб-шрифта",
      "Запасные варианты глобально отключают предзагрузку шрифтов",
      "Запасные варианты автоматически меняют формат файла шрифта на woff2"
    ],
    "correctIndex": 1,
    "explanation": "Запасные варианты с поправкой на размер приближают метрики настоящего шрифта. Это уменьшает совокупный сдвиг макета, когда загруженный шрифт заменяет запасной.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Какова практическая разница между глобальной таблицей стилей, зарегистрированной в css в nuxt.config, и scoped-стилем в компоненте?",
    "options": [
      "Глобальные стили компилируются прочь, scoped — нет",
      "Scoped-стили загружаются до HTML-документа",
      "Глобальные стили после регистрации применяются ко всему приложению, тогда как scoped-стили ограничены разметкой владеющего компонента",
      "Scoped-стили автоматически становятся серверными обработчиками"
    ],
    "correctIndex": 2,
    "explanation": "Массив css в конфигурации внедряет стили на каждую страницу. Scoped-стили Vue вместо этого переписывают селекторы так, что они совпадают только с элементами этого компонента.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что делает стратегия prefix_except_default в @nuxtjs/i18n?",
    "options": [
      "Она добавляет префикс каждой локали, включая локаль по умолчанию, во все URL",
      "Она полностью убирает префиксы локалей из роутера",
      "Она хранит локаль только в cookie и никогда в url",
      "Она добавляет префикс url для не-стандартных локалей, оставляя url локали по умолчанию без префикса"
    ],
    "correctIndex": 3,
    "explanation": "При prefix_except_default локаль по умолчанию сохраняет чистые url, такие как /about, тогда как другие локали используют пути вида /fr/about.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Какой выбор наиболее напрямую уменьшает начальный JavaScript, отправляемый в браузер в Nuxt?",
    "options": [
      "Разбиение тяжёлых компонентов и страниц по коду, чтобы их части загружались по требованию, а не заранее",
      "Отключение SSR для каждого маршрута",
      "Добавление каждой зависимости как плагина",
      "Регистрация всех файлов CSS как глобальных записей css"
    ],
    "correctIndex": 0,
    "explanation": "Ленивое и маршрутное разбиение откладывает загрузку частей до необходимости. Отключение SSR или раздувание глобальных ассетов вместо этого может увеличить начальную работу.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Почему опция httpOnly важна при установке сессионной cookie в обработчике Nitro?",
    "options": [
      "Она делает cookie читаемой клиентским JavaScript",
      "Она не даёт клиентскому JavaScript читать cookie, снижая риск кражи через скрипты",
      "Она шифрует значение cookie с помощью SSL",
      "Она не даёт отправлять cookie по HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly скрывает cookie из document.cookie. Скрипты не могут напрямую её эксфильтрировать, хотя браузер всё равно отправляет её с запросами.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Какой стек правильно называет главные технологии, на которых построен Nuxt?",
    "options": [
      "React, webpack и Express в качестве сервера по умолчанию",
      "Angular, esbuild и отдельный бэкенд на PHP",
      "Vue 3, Vue Router и серверный движок Nitro, собираемые Vite в разработке",
      "SvelteKit, Rollup и обязательный слой базы данных"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt — это метафреймворк Vue. Он компонует Vue Router, рендерит универсально и использует Nitro в качестве серверного движка.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Для чего предназначен каталог shared/ в проекте Nuxt 4?",
    "options": [
      "Публичные статические ассеты, отдаваемые по корневому пути",
      "Только компоненты страниц Vue",
      "Только серверные миграции базы данных",
      "Типы и утилиты, разделяемые между клиентским кодом приложения и серверными обработчиками, во многих случаях без импортов"
    ],
    "correctIndex": 3,
    "explanation": "Каталог shared сканируется на код, пригодный для обеих сторон. Он отличается от публичных ассетов и от утилит только для сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что позволяет поле extends в nuxt.config.ts?",
    "options": [
      "Расширять и наслаивать другую конфигурацию Nuxt или слой, наследуя его структуру и настройки",
      "Расширять интерфейс TypeScript для props Vue",
      "Автоматически расширять схему базы данных",
      "Расширять HTML head тегом script"
    ],
    "correctIndex": 0,
    "explanation": "Слои позволяют проекту повторно использовать базовое приложение или тему. Расширяющая конфигурация наследует и может переопределить наслоенную конфигурацию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что происходит с приватным значением runtimeConfig верхнего уровня при чтении из браузерного кода через useRuntimeConfig?",
    "options": [
      "Оно всегда раскрывается, поскольку весь runtimeConfig сериализуется",
      "В браузере оно равно undefined, поскольку приватные значения существуют только на сервере",
      "Оно читается только после завершения гидратации",
      "Оно появляется в payload под публичным ключом"
    ],
    "correctIndex": 1,
    "explanation": "Клиенту сериализуется только runtimeConfig.public. Приватные значения верхнего уровня остаются на сервере, поэтому чтение из браузера возвращает для них undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Почему файлы .env обычно следует исключать из системы контроля версий?",
    "options": [
      "Nuxt не может читать файлы, отслеживаемые git",
      "Отслеживаемые файлы .env ломают файловую маршрутизацию",
      "Они часто содержат секреты и машинно-специфичные значения, которые нельзя разделять или поставлять",
      "Git автоматически удаляет отслеживаемые файлы .env при push"
    ],
    "correctIndex": 2,
    "explanation": "Файлы окружения обычно хранят учётные данные. Исключение их из git предотвращает утечки, тогда как документированные примеры могут показывать требуемые имена переменных.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { sessionSecret: \"shh\", public: { siteName: \"DocsPortal\" } }\n})\n\n// app/pages/index.vue (браузерный код)\nconst name = useRuntimeConfig().public.siteName\n```\n\nКаково значение name в браузере?",
    "options": [
      "\"DocsPortal\", поскольку значения под public сериализуются для клиента",
      "\"shh\", поскольку каждое значение runtimeConfig отправляется в браузер",
      "undefined, поскольку публичные значения существуют только на сервере",
      "Ошибка, поскольку siteName не был импортирован из конфигурационного файла"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig().public раскрывает публичный раздел в браузере. sessionSecret верхнего уровня остаётся на сервере и не сериализуется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\n// app/pages/blog/index.vue\n// app/pages/blog/[slug].vue\n```\n\nПосетитель запрашивает URL /blog. Какой файл обрабатывает этот запрос?",
    "options": [
      "app/pages/blog/[slug].vue с slug, заданным пустой строкой",
      "Ни один файл, поскольку для /blog нужен серверный маршрут",
      "app/pages/index.vue, поскольку каждый маршрут папки откатывается к корневому index",
      "app/pages/blog/index.vue, поскольку индексная страница отображается на URL своей папки"
    ],
    "correctIndex": 3,
    "explanation": "index.vue внутри папки обслуживает сам путь папки. Родственный [slug].vue обрабатывает только пути с дальнейшим сегментом, такие как /blog/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\n// терминал\nnpx nuxi init storefront\n```\n\nЧто создаёт выполнение этой команды в пустой папке?",
    "options": [
      "Один файл index.html без инструментов сборки",
      "Скаффолд проекта Nuxt с именем storefront со структурой приложения, nuxt.config.ts и package.json",
      "Продакшн-бандл сервера в текущей папке",
      "Библиотеку компонентов Vue, опубликованную в npm"
    ],
    "correctIndex": 1,
    "explanation": "nuxi init скаффолдит новое приложение Nuxt. Он генерирует принятую по умолчанию структуру каталогов и манифест зависимостей, а не собранный вывод.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\n// app/composables/usePrice.ts\nexport function usePrice(amount) {\n  return computed(() => \"$\" + amount.value.toFixed(2))\n}\n\n// app/pages/cart.vue\nconst formatted = usePrice(total)\n```\n\nПочему cart.vue не нужен импорт для usePrice или computed?",
    "options": [
      "Поскольку Nuxt объединяет каждый файл проекта в одну глобальную область",
      "Поскольку импорты в компонентах Nuxt всегда являются ошибками",
      "Поскольку Nuxt автоимпортирует composables из app/composables и помощники реактивности Vue",
      "Поскольку cart.vue наследует их из окружающего HTML-шаблона"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt сканирует app/composables на экспорты с префиксом use и автоимпортирует их. Помощники Vue, такие как computed, тоже автоимпортируются, поэтому явный импорт здесь не требуется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_REGION=eu-west\n\n// nuxt.config.ts (фрагмент)\nruntimeConfig: { public: { region: \"local\" } }\n```\n\nЧто возвращает useRuntimeConfig().public.region во время выполнения?",
    "options": [
      "\"eu-west\", поскольку переменная окружения переопределяет настроенное значение по умолчанию",
      "\"local\", поскольку значения конфигурационного файла всегда побеждают .env",
      "undefined, поскольку region был задан только в текстовом файле",
      "Строку \"NUXT_PUBLIC_REGION\", поскольку имена переменных становятся значениями"
    ],
    "correctIndex": 0,
    "explanation": "Префикс NUXT_PUBLIC_ отображается на runtimeConfig.public.region. Значения окружения переопределяют значение по умолчанию, объявленное в nuxt.config, при запуске сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\n// app/components/Badge.vue\n<script setup lang=\"ts\">\ndefineProps<{ label: string; tone?: \"info\" | \"warn\" }>()\n</script>\n```\n\nКакова польза этой формы TypeScript для пропа label?",
    "options": [
      "Она заставляет компонент рендериться только на сервере",
      "Она убирает необходимость в разделе шаблона",
      "Она автоматически хранит проп в runtimeConfig",
      "Редактор и проверяльщик типов помечают вызывающих, передающих нестроковый label"
    ],
    "correctIndex": 3,
    "explanation": "Типизированное объявление defineProps проверяет типы props во время разработки. Передача числа или пропуск обязательного label сообщается до выполнения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<template>\n  <DevOnly>\n    <p>Диагностика сборки v9</p>\n  </DevOnly>\n  <h1>Статус</h1>\n</template>\n```\n\nЧто происходит с абзацем диагностики в продакшн-сборке?",
    "options": [
      "Он рендерится для каждого посетителя с подписью dev",
      "Он полностью исключается из отрендеренного вывода",
      "Он рендерится только на сервере во время пререндеринга",
      "Он всё ещё находится в HTML, но скрыт с помощью CSS"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly рендерит свой слот только в разработке. Текст диагностики исключается из продакшн-вывода, тогда как заголовок всё равно рендерится нормально.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false,\n  routeRules: { \"/reports/**\": { ssr: true } }\n})\n```\n\nПосетитель открывает /reports/monthly. Как эта страница рендерится изначально?",
    "options": [
      "Полностью в браузере, как и каждый другой маршрут",
      "Как статический файл, сгенерированный во время nuxi generate",
      "Сервером для первого HTML-ответа, поскольку правило маршрута включает для него SSR",
      "Возвращает ошибку, поскольку ssr не может различаться по маршрутам"
    ],
    "correctIndex": 2,
    "explanation": "routeRules могут переопределять рендеринг для каждого пути. Даже при ssr: false глобально правило reports снова включает SSR для совпадающих маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr",
      "nuxt-config"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ Math.random() }}</p></template>\n```\n\nСерверный HTML показывает одно число, а браузер затем показывает другое. Как называется эта проблема?",
    "options": [
      "Несоответствие гидратации, поскольку первые рендеры сервера и клиента различаются",
      "Сбой извлечения payload, поскольку JSON-файл не был записан",
      "Ошибка пресета Nitro, поскольку маршрут не был пререндерен",
      "Сбой ленивого компонента, поскольку шаблон использовал Math"
    ],
    "correctIndex": 0,
    "explanation": "Гидратация ожидает, что первый рендер клиента совпадает с серверным HTML. Вызов Math.random() во время рендеринга даёт разные значения на каждой стороне.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: \"static\" } })\n```\n\nНа статическом хосте с запасным вариантом SPA пользователь обновляет /checkout/payment. Что позволяет этому URL загрузиться?",
    "options": [
      "Серверный рендеринг Nitro для /checkout/payment при обновлении",
      "Пререндеренный HTML-файл с именем checkout/payment.html",
      "Компонент макета, генерирующий отсутствующий маршрут",
      "Хост отдаёт оболочку SPA, а затем клиентский роутер разрешает путь"
    ],
    "correctIndex": 3,
    "explanation": "В SPA-режиме есть один документ-оболочка. Запасной вариант статического хоста возвращает его для глубокой ссылки, и Vue Router затем обрабатывает маршрут в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/pricing\"] } }\n})\n```\n\nПосле nuxi build запрос на /pricing обслуживается как?",
    "options": [
      "Из статического HTML-файла, созданного во время сборки, тогда как другие маршруты остаются динамическими",
      "Повторным выполнением кода страницы pricing при каждом запросе",
      "Из localStorage браузера, поскольку пререндеренные страницы кэшируются там",
      "С ошибкой 404, поскольку пререндеринг работает только с nuxi generate"
    ],
    "correctIndex": 0,
    "explanation": "Перечисление маршрута в prerender рендерит его заранее в обычной сборке. Неперечисленные маршруты всё ещё рендерятся сервером по требованию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"static\" }\n})\n```\n\nЧто создаёт nuxi build с этим пресетом?",
    "options": [
      "Долгоживущую входную точку сервера Node",
      "Образ Docker с миграциями базы данных",
      "Серверу нужны секреты окружения для рендеринга страниц",
      "Статический вывод в .output/public, который статический хост может отдавать напрямую"
    ],
    "correctIndex": 3,
    "explanation": "Статический пресет упаковывает приложение для статического хостинга. Серверного процесса во время выполнения нет, поэтому страницы и payload издаются как файлы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\n// server/routes/sitemap.xml.ts\nexport default defineEventHandler(() => {\n  return \"<urlset></urlset>\"\n})\n```\n\nНа какой URL отвечает этот обработчик?",
    "options": [
      "/sitemap.xml, поскольку server/routes монтирует обработчики в корне",
      "/api/sitemap.xml, поскольку каждый серверный файл живёт под /api",
      "/routes/sitemap.xml, поскольку имя папки становится префиксом",
      "Нигде, поскольку файлы routes должны возвращать компонент Vue"
    ],
    "correctIndex": 0,
    "explanation": "Файлы в server/routes монтируются по своему пути от корня. Имя файла sitemap.xml.ts поэтому обслуживает /sitemap.xml, в отличие от файлов server/api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\n// server/api/tick.get.ts\nexport default defineCachedEventHandler(() => ({ tick: Date.now() }), { maxAge: 10 })\n```\n\nДва запроса приходят с интервалом 3 секунды. Что получает второй?",
    "options": [
      "Свежую метку времени, вычисленную для этого запроса",
      "Ошибку, поскольку кэшированные обработчики нельзя вызывать дважды",
      "Пустое тело, пока кэш прогревается",
      "То же значение tick, отданное из кэша в пределах 10-секундного окна"
    ],
    "correctIndex": 3,
    "explanation": "defineCachedEventHandler кэширует результат обработчика на maxAge секунд. Второй запрос внутри этого окна повторно использует сохранённый ответ.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro",
      "api-handlers"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "```\n// Пререндеренные страницы /guide и /guide/next с включённым извлечением payload\n```\n\nПользователь нажимает ссылку с /guide на /guide/next. Что клиент обычно загружает для данных следующей страницы?",
    "options": [
      "Полный повторный рендеринг /guide/next на сервере",
      "JSON с payload для /guide/next вместо повторения тех же выборок данных",
      "Весь JavaScript-бандл снова",
      "Ничего, поскольку пререндеренные страницы не могут перемещаться на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение payload записывает данные payload для каждого маршрута во время сборки. Клиентская навигация загружает этот payload вместо повторного выполнения тех же серверных выборок.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\n// app/pages/shop/[[category]].vue\nconst route = useRoute()\n```\n\nПосетитель открывает /shop без завершающего сегмента. Что такое route.params.category?",
    "options": [
      "Строка \"shop\"",
      "Массив, содержащий \"shop\"",
      "undefined, поскольку сегмент в двойных скобках необязателен",
      "Обязательная строка, которая выбрасывает ошибку при отсутствии"
    ],
    "correctIndex": 2,
    "explanation": "Двойные скобки делают динамический сегмент необязательным. Одна и та же страница совпадает с /shop без категории и с /shop/books с ней.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\n// app/pages/login.vue\ndefinePageMeta({ layout: \"bare\" })\n\n// существует app/layouts/bare.vue с оболочкой без заголовка\n```\n\nЧто оборачивает содержимое страницы входа?",
    "options": [
      "Макет bare, поскольку definePageMeta выбирает его по имени",
      "Макет по умолчанию, поскольку макеты из метаданных страницы игнорируются",
      "Вообще никакого макета, поскольку bare не является зарезервированным словом",
      "Страница ошибки, поскольку у входа нет заголовка"
    ],
    "correctIndex": 0,
    "explanation": "Значение layout в метаданных страницы выбирает файл из app/layouts по имени. Nuxt рендерит этот макет вокруг страницы через NuxtLayout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\n// app/pages/editor.vue\n<template>\n  <button @click=\"open = true\">Правка</button>\n  <LazyRichEditor v-if=\"open\" />\n</template>\n```\n\nКогда загружается часть RichEditor?",
    "options": [
      "Только во время nuxi build, никогда во время выполнения",
      "Как часть начального бандла для каждого посетителя",
      "Только когда сервер рендерит страницу редактора",
      "Когда open становится true и ленивый компонент впервые рендерится"
    ],
    "correctIndex": 3,
    "explanation": "Префикс Lazy превращает компонент в асинхронную обёртку. Его код загружается, когда компонент действительно рендерится, а не заранее для всех посетителей.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\n// app/composables/useViewport.ts\nexport function useViewport() {\n  const width = ref(0)\n  return { width }\n}\n\n// app/pages/gallery.vue\nconst { width } = useViewport()\n```\n\nПочему gallery.vue компилируется без импорта useViewport?",
    "options": [
      "Поскольку файлы composables копируются в каждый файл страницы",
      "Поскольку Nuxt автоимпортирует экспорты из app/composables по их именам с префиксом use",
      "Поскольку gallery.vue находится в той же папке, что и composable",
      "Поскольку сервер внедряет функцию во время запроса в шаблоны"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в app/composables сканируются на автоимпорты. Вызов useViewport по имени работает без ручного импорта на странице.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\n// app/plugins/01.theme.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { themeName: \"ocean\" } }\n})\n\n// app/pages/index.vue\nconst theme = useNuxtApp().$themeName\n```\n\nЧто такое theme после настройки?",
    "options": [
      "\"default\", поскольку предоставленные значения игнорируются на страницах",
      "undefined, поскольку плагины не могут предоставлять строки",
      "\"ocean\", поскольку плагин предоставил его в экземпляре приложения Nuxt",
      "Функция, поскольку provide всегда оборачивает значения в объект плагина"
    ],
    "correctIndex": 2,
    "explanation": "Предоставленная запись с именем themeName становится $themeName в экземпляре приложения. useNuxtApp() может прочитать её на страницах и в компонентах после выполнения плагинов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/image\"]\n})\n```\n\nЧто регистрация этого модуля делает доступным для приложения?",
    "options": [
      "NuxtImg и связанные компоненты изображений с оптимизацией на основе провайдеров",
      "ORM базы данных для хранения загруженных фотографий",
      "Только автоматическую тему изображений для тёмного режима",
      "Замену каталога pages"
    ],
    "correctIndex": 0,
    "explanation": "Перечисление @nuxt/image в modules загружает его компоненты и конфигурацию. Шаблоны затем могут использовать NuxtImg с адаптивными размерами и провайдерами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "modules",
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "```\n// app/middleware/admin.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!isAdmin()) return navigateTo(\"/denied\")\n})\n\n// app/pages/dashboard.vue\ndefinePageMeta({ middleware: \"admin\" })\n```\n\nЧто происходит при переходе на /dashboard для не-администратора?",
    "options": [
      "Страница рендерится, а middleware записывается в лог как предупреждение",
      "Nuxt выбрасывает ошибку сборки, поскольку admin.ts никогда не ссылался",
      "Серверный маршрут для /dashboard удаляется",
      "Middleware администратора выполняется и перенаправляет навигацию на /denied"
    ],
    "correctIndex": 3,
    "explanation": "Именованное middleware в app/middleware выполняется, когда страница перечисляет его в definePageMeta. Возврат navigateTo из него перенаправляет ожидающую навигацию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\n// app/pages/billing.vue\n<script setup>\nif (!hasActivePlan()) {\n  showError({ statusCode: 402, statusMessage: \"Payment required\" })\n}\n</script>\n```\n\nЧто видит посетитель без активного плана?",
    "options": [
      "Страницу биллинга с пустым заголовком",
      "Страницу ошибки Nuxt со статусом 402 вместо страницы биллинга",
      "Тело JSON-ответа только со statusMessage",
      "Пустую белую страницу, поскольку setup вернулся рано"
    ],
    "correctIndex": 1,
    "explanation": "showError предназначен для кода приложения, такого как страницы и компоненты. Он передаёт управление странице ошибки с заданными деталями статуса.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nПосетитель открывает /docs/guide/install. Что такое route.params.slug?",
    "options": [
      "\"guide/install\" одной обычной строкой",
      "Объект с ключами guide и install",
      "[\"guide\", \"install\"], массив оставшихся сегментов пути",
      "undefined, поскольку сегменты catch-all убирают параметры"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент catch-all собирает каждый оставшийся сегмент в массив. Посещение /docs/guide/install поэтому даёт записи guide и install.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\n// app/components/ProfileCard.vue\nconst { data } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n\n// app/pages/profile.vue\nconst { data: sameProfile } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n```\n\nЧто разделяется между двумя вызовами с одинаковым ключом?",
    "options": [
      "Один кэшированный асинхронный результат для ключа profile-42 вместо двух независимых выборок",
      "Один и тот же экземпляр компонента Vue",
      "Одно HTTP-соединение, повторно используемое для всех последующих запросов",
      "Ничего, поскольку ключи — это только метки для логирования"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData кэширует и дедуплицирует по ключу. Два вызова с одинаственным стабильным ключом разделяют полученный результат, хранящийся в состоянии payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\n// app/pages/search.vue\nconst term = ref(\"shoes\")\nconst { data } = await useFetch(() => `/api/items?q=${term.value}`)\n```\n\nПосле того как term.value установлен в \"hats\" простым присваиванием без watcher, что происходит по умолчанию?",
    "options": [
      "useFetch выполняет повторную выборку, поскольку реактивная функция URL по умолчанию является отслеживаемым источником",
      "Ничего не происходит, пока компонент страницы не перемонтируется в браузере",
      "Запрос повторно отправляется только на серверный маршрут, никогда через кэширование useFetch",
      "Nuxt выбрасывает ошибку, поскольку URL выборок должны быть обычными строковыми литералами"
    ],
    "correctIndex": 0,
    "explanation": "Реактивный источник URL отслеживается useFetch. Изменение term запускает новый запрос по запросу hats без перемонтирования страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\n// app/pages/catalogue.vue\nconst page = ref(1)\nconst { data } = await useFetch(\"/api/products\", { query: computed(() => ({ page: page.value })) })\n```\n\nКогда page.value становится равным 2, какой запрос следует?",
    "options": [
      "Никакого запроса, поскольку опции query читаются только во время начального серверного рендера",
      "Запрос на /api/products?page=2, поскольку вычисляемый query реактивен",
      "Запрос на /api/products/2, поскольку query page превращается в сегмент пути",
      "POST формы, поскольку изменения page отправляются как поля формы"
    ],
    "correctIndex": 1,
    "explanation": "Передача computed как query сохраняет его реактивность. useFetch отслеживает его и повторно выбирает с page=2 при изменении значения.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "composables"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\n// server/api/feedback.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  if (!body.email?.includes(\"@\")) throw createError({ statusCode: 400, statusMessage: \"Bad email\" })\n  return { ok: true }\n})\n\n// страница отправляет { email: \"no-at-sign\" } как JSON. Каков ответ?\n```",
    "options": [
      "200 с { ok: true }, поскольку серверные обработчики доверяют отправленному JSON",
      "200 с email, эхом возвращённым назад, поскольку валидация существует только в браузере",
      "400 со statusMessage \"Bad email\", поскольку обработчик валидирует перед возвратом успеха",
      "405, поскольку POST-обработчики не могут читать JSON-тела в Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик читает JSON-тело и проверяет email перед ответом. Недействительный ввод отклоняется созданной ошибкой 400 вместо тела успеха.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "```\n// app/pages/pricing.vue\nuseSeoMeta({\n  title: 'Pricing plans',\n  description: 'Team and solo plans',\n  ogTitle: 'Pricing plans'\n})\n```\n\nЧто появляется в отрендеренном заголовке документа для этой страницы?",
    "options": [
      "Только тег <title>, поскольку description и ogTitle требуют ручных записей link в useHead",
      "JSON-скрипт с объектом SEO для парсинга краулерами",
      "Метатеги, хранящиеся только в runtimeConfig до развёртывания",
      "Теги заголовка, метаописания и заголовка Open Graph, соответствующие этим значениям"
    ],
    "correctIndex": 3,
    "explanation": "useSeoMeta переводит свои поля в теги title и meta, включая og:title. Значения рендерятся в head для этой страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\n\nРазработчик запускает dev-сервер и открывает проект. Что даёт эта настройка?",
    "options": [
      "Интеграцию Nuxt DevTools в разработке для инспектирования маршрутов, payload и модулей",
      "Продакшн-аналитику на странице живого развёртывания",
      "Второй продакшн-роутер для серверных маршрутов",
      "Автоматическую генерацию компонентов Vue из конфигурационного файла"
    ],
    "correctIndex": 0,
    "explanation": "Включение devtools в разработке раскрывает панель DevTools. Она помогает инспектировать работающее приложение, но не является сервисом продакшн-аналитики.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\n// tests/counter.spec.ts\nimport { mountSuspended } from \"@nuxt/test-utils/runtime\"\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.find(\"button\").trigger(\"click\")\nexpect(wrapper.text()).toContain(\"1\")\n```\n\nПочему здесь используется mountSuspended вместо обычного монтирования Vue?",
    "options": [
      "Он пропускает выполнение setup-кода, чтобы тест был быстрее",
      "Он монтирует с поддержкой Nuxt и Vue Suspense, чтобы асинхронный setup в контексте приложения Nuxt работал",
      "Он монтирует только серверные маршруты и никогда компоненты",
      "Он заменяет библиотеку утверждений утверждениями Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты Nuxt могут опираться на асинхронный setup и контекст приложения Nuxt. mountSuspended из тестовых утилит настраивает это, в отличие от голого монтирования Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"],\n  fonts: { families: [{ name: \"Inter\", provider: \"google\" }] }\n})\n```\n\nЧто происходит при посещении страницы, использующей Inter, с файлами шрифта?",
    "options": [
      "Он загружает Inter у провайдера шрифтов во время выполнения и отдаёт его с запасными вариантами",
      "Он копирует шрифт в каждый шаблон компонента Vue",
      "Он сам размещает Inter, автоматически превращая его в серверный маршрут без провайдера",
      "Ничего, поскольку семейства шрифтов влияют только на типы TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Модуль fonts разрешает названное семейство через настроенного провайдера. CSS шрифта и файлы доставляются страницам, использующим Inter, с запасными вариантами во время загрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ css: [\"~/assets/base.css\", \"~/assets/theme.css\"] })\n\n// у app/components/Card.vue есть <style scoped>.card { border: 0 }</style>\n```\n\nКуда применяется стилизация .card?",
    "options": [
      "К каждому элементу с классом card где угодно на любой странице",
      "Только к серверу, поскольку scoped-стили существуют только во время сборки",
      "К файлам payload _nuxt, а не к отрендеренной разметке",
      "Только к разметке компонента Card, тогда как две записи css применяются ко всему приложению по порядку"
    ],
    "correctIndex": 3,
    "explanation": "Глобальные записи css загружаются на каждой странице в перечисленном порядке. Scoped-стили переписываются так, что совпадают только с элементами, принадлежащими Card.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\n// app/pages/about.vue (настройка i18n с локалями en и fr)\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n```\n\nКакого видимого пользователю эффекта добивается setLocale('fr')?",
    "options": [
      "Переключает активную локаль на французскую, чтобы переведённые строки и маршрутизация отражали fr",
      "Переводит только идентификаторы исходного кода в файле страницы",
      "Меняет язык операционной системы сервера для всех будущих посетителей",
      "Перезагружает шрифты во французских начертаниях букв"
    ],
    "correctIndex": 0,
    "explanation": "setLocale меняет текущий контекст локали i18n. Компоненты, использующие переводы, затем рендерят французские строки для этого посетителя.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\n// server/api/orders.get.ts\nexport default defineEventHandler(async () => {\n  return { total: 42 } satisfies { total: number }\n})\n\n// типизированный клиент\nconst data = await useFetch<{ total: number }>('/api/orders')\n```\n\nЧто generic `<{ total: number }>` даёт клиентскому коду?",
    "options": [
      "Он валидирует серверный ответ во время выполнения и переписывает неправильные типы",
      "TypeScript знает, что data.value имеет числовое свойство total",
      "Он автоматически регистрирует /api/orders как типизированный серверный маршрут",
      "Он превращает JSON-ответ в проп компонента Vue"
    ],
    "correctIndex": 1,
    "explanation": "Generic — это утверждение типа во время компиляции для результата выборки. Редакторы и проверка типов затем рассматривают data.value.total как число.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly><div ref=\"mapEl\">Карта Leaflet</div></ClientOnly>\n</template>\n```\n\nБиблиотека Leaflet при импорте трогает window. Почему здесь полезен ClientOnly?",
    "options": [
      "Он заставляет Leaflet быстрее загружаться с CDN",
      "Он рендерит разметку карты дважды, по разу на каждой стороне",
      "Он не даёт браузерному коду выполняться во время серверного рендеринга, избегая ошибок window",
      "Он превращает div в обработчик серверного маршрута"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly пропускает рендеринг своего слота на сервере. Браузерные библиотеки, обращающиеся к window, поэтому выполняются только после гидратации на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/admin/**\": { ssr: false } }\n})\n```\n\nКак рендерится первое посещение /admin/users?",
    "options": [
      "Пререндерингом Nitro для /admin/users во время сборки",
      "Как серверно отрендеренная страница с полными данными гидратации",
      "Через обработчик server/api, возвращающий HTML шаблона Vue",
      "Как клиентски рендерящаяся страница, поскольку ssr отключён для этого правила маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Правило маршрута отключает SSR для путей администратора. Браузер рендерит эти маршруты после загрузки клиентского бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "```\n// server/routes/robots.txt.ts\nexport default defineEventHandler(() => {\n  return 'User-agent: *\\nAllow: /'\n})\n```\n\nЧто получает GET /robots.txt?",
    "options": [
      "Это тело в обычном тексте, поскольку server/routes монтирует обработчик по корневому пути",
      "Страницу Vue с заголовком robots.txt",
      "Перенаправление на /api/robots.txt",
      "404, поскольку текстовые файлы не могут быть серверными маршрутами"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики в server/routes отдаются по пути имени файла от корня. Возврат строки даёт GET /robots.txt это текстовое тело.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\n// server/api/version.ts\nexport default defineCachedEventHandler(() => ({ v: \"1.4\" }), { maxAge: 60, swr: true })\n```\n\nЗапрос приходит на t=30s, а другой — на t=61s после начала истечения. Чего swr добивается на t=61s?",
    "options": [
      "Блокирует каждый запрос до ручного перезапуска обработчика",
      "Немедленно отдаёт кэшированный ответ v: \"1.4\", ревалидируя в фоне",
      "Удаляет маршрут до следующего развёртывания",
      "Возвращает пустое тело, пока кэш прогревается, без запасного варианта когда-либо"
    ],
    "correctIndex": 1,
    "explanation": "При swr устаревшие кэшированные ответы отдаются, пока выполняется фоновое обновление. Запросы не блокируются в ожидании перегенерации после прохождения maxAge.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-api"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ experimental: { payloadExtraction: true } })\n\n// страницы /a и /b пререндерены. Нажатие с /a на /b в браузере приведёт к...\n```",
    "options": [
      "Всегда полной перезагрузке страницы и серверному рендерингу /b",
      "Повторной загрузке всего клиентского бандла перед маршрутизацией",
      "Загрузке извлечённого payload для /b вместо повторного выполнения его выборок данных на сервере",
      "Сбою, поскольку извлечение payload отключает клиентскую навигацию"
    ],
    "correctIndex": 2,
    "explanation": "Извлечение payload записывает JSON payload для каждого маршрута во время сборки. Клиентская навигация может загрузить этот payload вместо повторного выполнения тех же выборок.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\ndefinePageMeta({ layout: false })\n\n// существует app/layouts/default.vue\n```\n\nЧто оборачивает страницу оформления заказа?",
    "options": [
      "default.vue, поскольку layout:false игнорируется при наличии значения по умолчанию",
      "Только app.vue, поскольку отключение макета убирает и оболочку приложения",
      "Макет bare, выведенный из слова checkout",
      "Никакой компонент макета, поскольку layout:false отказывается от макетов для этой страницы"
    ],
    "correctIndex": 3,
    "explanation": "Установка layout в false в метаданных страницы пропускает обёртку NuxtLayout для этой страницы. Другие страницы всё равно используют default.vue, когда не отказываются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\n// app/middleware/require-user.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!useCookie('session').value) return navigateTo('/login')\n})\n\n// app/pages/account.vue\ndefinePageMeta({ middleware: ['require-user'] })\n```\n\nАнонимный посетитель переходит на /account. Что происходит?",
    "options": [
      "Middleware возвращает перенаправление на вход, поэтому /account не завершает рендеринг для него",
      "Страница аккаунта рендерится, а в консоль пишется предупреждение",
      "Страница входа рендерится внутри /account без изменения URL",
      "Nuxt удаляет маршрут аккаунта для анонимных пользователей"
    ],
    "correctIndex": 0,
    "explanation": "Именованное middleware выполняется до завершения навигации маршрута. Возврат navigateTo вместо этого перенаправляет анонимных посетителей на /login.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\n// app/pages/feed.vue\nconst { data } = await useAsyncData('feed', () => $fetch('/api/feed'), {\n  transform: (raw) => raw.items.map((i) => i.title)\n})\n```\n\nЧто такое data.value после разрешения выборки?",
    "options": [
      "Исходный серверный объект, включая items",
      "Массив строк заголовков элементов, созданный transform",
      "Сама функция transform",
      "Undefined, поскольку transform выполняются только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Опция transform отображает необработанный ответ перед его сохранением. Поэтому data хранит массив заголовков, а не исходный объект items.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\n// app/components/CounterA.vue и CounterB.vue оба вызывают:\nconst count = useState(\"shared-count\", () => 0)\n```\n\nCounterA увеличивает count. Что показывает CounterB?",
    "options": [
      "Его собственный независимый 0, поскольку каждый компонент получает копию",
      "Ошибку сборки, поскольку ключи useState должны быть уникальными для каждого компонента",
      "Увеличенное разделяемое значение, поскольку оба вызова useState ссылаются на одно и то же состояние с ключом",
      "Отрендеренное сервером 0 навсегда, поскольку клиентские увеличения игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "useState дедуплицирует по ключу внутри состояния приложения. Компоненты с общим ключом разделяют одно реактивное значение, поэтому B видит увеличение от A.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\n// server/api/signup.post.ts\nexport default defineEventHandler(async (event) => {\n  const { age } = await readBody(event)\n  if (typeof age !== 'number' || age < 18) {\n    throw createError({ statusCode: 422, statusMessage: 'Adults only' })\n  }\n  return { created: true }\n})\n```\n\nPOST { age: 15 } получает что?",
    "options": [
      "201 Created, поскольку обработчик в любом случае возвращает created true",
      "200 с { created: true }, поскольку age проверяется только в браузере",
      "Перенаправление на страницу только для взрослых, сгенерированную createError",
      "422 \"Adults only\", поскольку обработчик отклоняет ввод младше порога до создания чего-либо"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик валидирует age на сервере перед действиями. Отправка от 15-летнего не проходит проверку и получает ответ с ошибкой 422.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "```\n// app/pages/hero.vue\n<template><NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" /></template>\n```\n\nЧто браузер может делать с densities=\"1x 2x\" на retina-дисплее?",
    "options": [
      "Выбрать вариант изображения 800px с размером 2x, чтобы оно оставалось чётким",
      "Загрузить оба варианта и показать их стопкой",
      "Пропустить загрузку изображения, поскольку retina использует только CSS",
      "Запросить восемь копий, поскольку densities умножают ширину на высоту"
    ],
    "correctIndex": 0,
    "explanation": "Densities генерирует варианты srcset на 1x и 2x. Retina-браузер выбирает вариант 2x, который чётче при том же размере CSS.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\n// app/plugins/auth.ts\nexport default defineNuxtPlugin(() => ({ provide: { authUser: \"marta\" } }))\n\n// app/pages/home.vue\nconst user = useNuxtApp().$authUser\n```\n\nЧто такое user на странице?",
    "options": [
      "undefined, поскольку provide работает только в серверных обработчиках",
      "\"marta\", предоставленная плагином auth в экземпляре приложения Nuxt",
      "Объект плагина, который нужно вызывать как функцию",
      "Строка \"auth\", взятая из имени файла плагина"
    ],
    "correctIndex": 1,
    "explanation": "Предоставленная запись authUser раскрывается как $authUser в экземпляре приложения. Страницы читают её через useNuxtApp после выполнения плагинов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\n// modules/greeting/index.ts\nexport default defineNuxtModule({\n  meta: { name: \"greeting\" },\n  setup() { /* регистрирует компонент */ }\n})\n\n// nuxt.config.ts modules: [\"~/modules/greeting\"]\n```\n\nЧто происходит при запуске dev-сервера?",
    "options": [
      "Файл модуля рассматривается как маршрут страницы на /modules/greeting",
      "Nuxt игнорирует локальные модули не из npm",
      "setup() выполняется во время настройки Nuxt и регистрирует его вклады в приложение",
      "Модуль greeting становится файлом CSS в массиве css"
    ],
    "correctIndex": 2,
    "explanation": "Перечисленные модули загружаются Nuxt, и их хуки setup выполняются. Локальный модуль может регистрировать компоненты, импорты или плагины так же, как опубликованный.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  setCookie(event, 'session', body.token, { httpOnly: true, path: '/' })\n  return { ok: true }\n})\n```\n\nПосле входа что браузерный JavaScript видит в document.cookie относительно session?",
    "options": [
      "Значение токена, поскольку httpOnly делает cookie доступной скриптам для чтения",
      "Токен плюс каждое другое значение cookie расшифрованным",
      "Зашифрованный токен, который скрипты могут расшифровать с помощью флага SSL",
      "Никакого значения session, поскольку httpOnly скрывает его от клиентского JavaScript, тогда как браузер всё равно его отправляет"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly удерживает cookie вне document.cookie. Браузер всё ещё прикрепляет её к запросам, но скрипты не могут напрямую прочитать токен.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\n// app/error.vue\nconst err = useError()\n// кнопка в шаблоне:\n<button @click=\"clearError({ redirect: '/' })\">Главная</button>\n```\n\nЧто делает нажатие этой кнопки после фатальной ошибки?",
    "options": [
      "Оно перезагружает ту же страницу ошибки со свежим статус-кодом",
      "Оно удаляет маршрут, вызвавший ошибку, из роутера",
      "Оно очищает состояние ошибки и переходит на /, перезапуская нормальный рендеринг",
      "Оно отправляет объект ошибки на сервер как отправку формы"
    ],
    "correctIndex": 2,
    "explanation": "clearError сбрасывает состояние ошибки Nuxt. С опцией redirect оно также переходит, позволяя приложению рендериться нормально со стартовой страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Чем app.config.ts отличается по роли от runtimeConfig, когда значение должно различаться между развёртываниями?",
    "options": [
      "app.config хранит настройки приложения времени сборки, читаемые через useAppConfig, тогда как значения runtimeConfig можно переопределять для каждого развёртывания через переменные окружения без пересборки",
      "Значения app.config шифруются, тогда как значения runtimeConfig компилируются в CSS",
      "runtimeConfig можно читать только на сервере, тогда как app.config доступен только в файлах CSS",
      "И то и другое — взаимозаменяемые имена одного объекта, и ни то, ни другое не влияет на сборку"
    ],
    "correctIndex": 0,
    "explanation": "app.config.ts предоставляет настройки уровня приложения, такие как значения темы, которые разрешаются со сборкой и читаются через useAppConfig. runtimeConfig предназначен для значений, меняющихся при каждом развёртывании, поэтому переменные окружения могут переопределять их при запуске без пересборки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Плагин задаёт enforce: 'pre'. Что это объявление гарантирует относительно других плагинов приложения?",
    "options": [
      "Он выполняется только на сервере и никогда в браузере",
      "Он выполняется до плагинов, не объявляющих pre, независимо от имени его файла",
      "Он выполняется после каждого другого плагина и заменяет их предоставленные значения",
      "Он выполняется во время сборки вместо момента создания экземпляра приложения"
    ],
    "correctIndex": 1,
    "explanation": "enforce: 'pre' помещает плагин рано в фазу плагинов. Числовые префиксы имён файлов упорядочивают плагины внутри одной группы enforcement, поэтому pre-плагин может подготовить сервисы, на которые опираются более поздние плагины.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Проект расширяет слой, предоставляющий app/pages/help.vue, и проект также определяет app/pages/help.vue. Какая страница используется?",
    "options": [
      "Nuxt объединяет два шаблона в один компонент страницы",
      "Побеждает унаследованная страница слоя, поскольку слои разрешаются после проекта",
      "Используется страница проекта, поскольку потребляющий слой проекта имеет приоритет над унаследованными слоями",
      "Nuxt завершает сборку ошибкой, поскольку дублирующиеся пути страниц неоднозначны"
    ],
    "correctIndex": 2,
    "explanation": "Слои вносят файлы в проект, но верхний проект имеет наивысший приоритет. Файл с тем же путём в проекте затеняет унаследованный файл слоя, а не объединяется с ним.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Почему Nuxt просит проекты задавать compatibilityDate в nuxt.config?",
    "options": [
      "Это выбирает, из какого npm-реестра проект устанавливает пакеты",
      "Это записывает дату выдачи сертификата домена",
      "Это заставляет каждую зависимость обновляться автоматически в эту дату",
      "Это закрепляет набор значений поведения фреймворка по умолчанию, чтобы последующие обновления молча не меняли, как приложение собирается или рендерится"
    ],
    "correctIndex": 3,
    "explanation": "compatibilityDate говорит Nuxt, какие значения совместимости по умолчанию применять. Его закрепление позволяет проекту осознанно принимать новые ломающие значения по умолчанию, когда он готов, а не получать их через рутинное обновление.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "В nuxt.config routeRules отображает '/guides/**' на перенаправление на '/docs/**' со статусом 308. Что происходит при посещении /guides/intro?",
    "options": [
      "Nuxt отвечает перенаправлением на /docs/intro, сохраняя метод запроса, как того требует 308",
      "Старый URL рендерится с содержимым страницы docs без какого-либо ответа-перенаправления",
      "Nuxt возвращает 404, поскольку routeRules не могут сопоставлять пути с подстановочными символами",
      "Посещение проксируется на внешний хост с именем docs"
    ],
    "correctIndex": 0,
    "explanation": "Перенаправление routeRules переписывает сопоставленный путь на его цель и отвечает настроенным статусом. 308 — это постоянное перенаправление, которое сохраняет метод и тело, в отличие от временного 307.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-config",
      "dynamic-routes",
      "rendering-modes"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Какова определяющая черта файла, помещённого в server/middleware?",
    "options": [
      "Он выполняется в браузере перед монтированием каждого компонента Vue",
      "Он выполняется на серверных запросах перед маршрутами и обработчиками API, поэтому может добавлять заголовки, данные контекста или рано отклонять запрос",
      "Он выполняется только после полной отправки ответа клиенту",
      "Он преобразует шаблоны страниц во время сборки"
    ],
    "correctIndex": 1,
    "explanation": "Серверное middleware стоит перед каждым запросом Nitro. Обработчики там разделяют тот же объект события, что и более поздние обработчики, что делает их подходящими для логирования, заголовков и раннего отклонения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Чем жизненный цикл defineNitroPlugin отличается от плагина приложения в SSR-приложении?",
    "options": [
      "Плагины Nitro выполняются на каждую вкладку браузера, тогда как плагины приложения — один раз при запуске сервера",
      "Оба вида выполняются ровно один раз на клиентский запрос",
      "Плагин Nitro выполняется один раз при запуске серверного процесса, тогда как плагины приложения выполняются в экземпляре приложения, создаваемом для каждого серверного запроса",
      "Плагины Nitro компилируются в CSS и не имеют жизненного цикла во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Плагины Nitro цепляются к долгоживущему серверному процессу и регистрируют поведение при запуске. Плагины приложения выполняются для каждого универсального экземпляра приложения, свежего на сервере на каждый запрос и одного в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Настройка должна переживать перезагрузки страниц и читаться во время SSR на следующем запросе. Какое хранилище подходит лучше, чем только useState?",
    "options": [
      "Обычная переменная уровня модуля в компоненте страницы",
      "Пользовательское свойство CSS, заданное в nuxt.config",
      "localStorage, читаемый во время первого SSR-рендера",
      "Значение, опирающееся на cookie, такое как useCookie, поскольку браузер отправляет его с каждым запросом, и Nuxt может читать и записывать его на сервере"
    ],
    "correctIndex": 3,
    "explanation": "useState — это универсальное состояние в памяти, поэтому перезагрузка начинается заново. useCookie сохраняет значение в cookie, которую браузер отправляет обратно, позволяя и серверу, и клиенту читать одну и ту же настройку.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Что в общих чертах разрешает sameSite: 'lax' для cookie?",
    "options": [
      "Cookie никогда не отправляется ни на какой сервер, включая запросы того же сайта",
      "Cookie отправляется на запросы того же сайта и на переходы верхнего уровня кросс-сайтовых GET-навигаций, но в целом удерживается от кросс-сайтовых POST-запросов",
      "Cookie отправляется на каждый кросс-сайтовый запрос независимо от метода",
      "У cookie убирается значение всякий раз при фокусе вкладки"
    ],
    "correctIndex": 1,
    "explanation": "Lax — это середина: запросы того же сайта всегда несут cookie, и переход верхнего уровня GET с другого сайта тоже может её нести, тогда как кросс-сайтовые POST в целом не несут. Это снижает подверженность CSRF, но само по себе не является полной защитой.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Страница рендерит Math.random() напрямую в шаблоне во время SSR. Какой клиентский результат ожидается?",
    "options": [
      "Серверный HTML и первый клиентский рендер различаются, вызывая несоответствие гидратации и клиентский повторный рендер этого содержимого",
      "Nuxt молча принимает различие и навсегда сохраняет серверное значение",
      "Случайное значение идентично перегенерируется на клиенте",
      "SSR автоматически отключается для всего приложения"
    ],
    "correctIndex": 0,
    "explanation": "Гидратация ожидает, что первый клиентский рендер совпадает с серверным HTML. Свежее случайное значение ломает это совпадение, поэтому Vue сообщает о несоответствии и повторно рендерит затронутое содержимое на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "При включённом извлечении payload какие дополнительные файлы издаются для пререндеренных страниц, использующих выборку данных?",
    "options": [
      "Копии каждого исходного файла в server/api",
      "Печатные таблицы стилей для каждого пререндеренного маршрута",
      "Отдельные JSON-файлы payload, которые клиент может загружать во время навигации вместо встраивания каждого payload инлайн в HTML",
      "Дампы базы данных с полученными строками"
    ],
    "correctIndex": 2,
    "explanation": "Извлечение payload записывает сериализованные данные для пререндеренных страниц в отдельные файлы. Клиентская навигация может загрузить точно нужный payload, а не повторно парсить большой инлайн-скрипт на каждой странице.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "В опциях nitro.prerender что меняет failOnError: true во время продакшн-сборки?",
    "options": [
      "Пререндеренные страницы удаляются после завершения сборки",
      "Ошибки превращаются в перенаправления на страницу ошибки",
      "Пререндерер повторяет каждый падающий маршрут трижды",
      "Сборка завершается ошибкой, когда пререндеренный маршрут выбрасывает ошибку, вместо завершения с отсутствующей или сломанной страницей"
    ],
    "correctIndex": 3,
    "explanation": "Без failOnError сломанный маршрут может проскользнуть в успешную сборку как неполный файл. Его включение превращает ошибки пререндеринга в ошибки сборки, чтобы проблема была поймана до развёртывания.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Что рендерится, пока обёртка ClientOnly ожидает клиентского монтирования, если предоставлен слот fallback?",
    "options": [
      "Обёрнутое содержимое, отрендеренное на сервере с предупреждением",
      "Содержимое fallback, которое заменяется обёрнутым содержимым после монтирования компонента в браузере",
      "Вообще ничего, а предоставление слота fallback — ошибка",
      "Страница ошибки, определённая в app/error.vue"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly пропускает серверный рендеринг своего содержимого. До клиентского монтирования он показывает слот fallback, если он предоставлен, затем подставляет настоящее содержимое.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Как приложение может дать useRuntimeConfig().public.siteName точный строковый тип сверх вывода из настроенных значений по умолчанию?",
    "options": [
      "Приведением каждого доступа к any в каждом компоненте",
      "Переносом siteName в переменную CSS",
      "Расширением типов схемы runtime-конфигурации Nuxt в файле объявлений, чтобы публичные значения были известны TypeScript",
      "Отключением strict-режима в tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "Расширение TypeScript интерфейсов схемы Nuxt позволяет проекту объявить форму своей runtime-конфигурации. Редакторы и проверка типов затем знают, что siteName существует и является строкой, даже там, где вывод неполон.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Команда держит общие помощники форматирования в app/utils/format/. Какая конфигурация регистрирует их для автоимпорта, как composables?",
    "options": [
      "Добавление их в массив css в nuxt.config",
      "Перечисление каталога в routeRules",
      "Перенос их в public/, чтобы они отдавались как ассеты",
      "Перечисление этого каталога в imports.dirs в nuxt.config, чтобы Nuxt сканировал и автоимпортировал его экспорты"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt по умолчанию автоматически импортирует известные каталоги, и imports.dirs расширяет это сканирование на пользовательские папки. Экспорты из зарегистрированного каталога затем можно использовать без явных импортов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Composable читает window.innerWidth во время setup на SSR-странице. Что ломается?",
    "options": [
      "window не определён во время серверного рендеринга, поэтому браузерный доступ нужно отложить до монтирования или защищать",
      "Nuxt автоматически полифилит window на сервере клиентской шириной",
      "innerWidth доступен на сервере через useRuntimeConfig",
      "Страница становится статическим файлом во время сборки"
    ],
    "correctIndex": 0,
    "explanation": "Универсальный код сначала выполняется на сервере, где браузерных глобалов, таких как window, не существует. Composables, которым нужен window, должны читать его после монтирования или за клиентским защитником.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Когда в Nuxt выполняется глобальное маршрутное middleware?",
    "options": [
      "Только на клиентских навигациях после первой загрузки",
      "На начальной навигации, а также на последующих клиентских навигациях, если оно осознанно не отказывается от первой загрузки",
      "Только во время продакшн-сборки",
      "Только когда компонент страницы вызывает его вручную"
    ],
    "correctIndex": 1,
    "explanation": "Глобальное middleware охраняет каждое изменение маршрута, включая первое, поэтому оно подходит для проверок аутентификации. Middleware, которое должно пропускать гидратацию, может проверить контекст приложения Nuxt и вернуться рано.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Макет бросает createError с fatal: true во время SSR. Куда попадает пользователь?",
    "options": [
      "Макет пропускается, и голая страница рендерится без оболочки",
      "Nuxt повторяет запрос один раз и затем рендерит страницу",
      "Ошибка записывается в лог, и отправляется пустой ответ 200",
      "Nuxt рендерит страницу ошибки уровня приложения, используя app/error.vue, когда она определена, вместо обычного макета и страницы"
    ],
    "correctIndex": 3,
    "explanation": "Фатальная ошибка прерывает обычный рендеринг всего дерева приложения, включая макеты. Nuxt откатывается к странице ошибки верхнего уровня, чтобы сбой был представлен согласованно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Почему определение title и meta в setup страницы предпочтительнее добавления их в компонент, монтирующийся после взаимодействия пользователя?",
    "options": [
      "Поздно монтирующиеся компоненты вообще не могут использовать useHead",
      "Записи head во время setup включаются в начальный SSR HTML, тогда как поздно добавленные записи приходят после того, как краулеры и первая отрисовка уже увидели страницу",
      "Метатеги, добавленные поздно, автоматически удаляются браузером",
      "useHead работает только внутри серверного middleware"
    ],
    "correctIndex": 1,
    "explanation": "Записи head, зарегистрированные во время setup, сериализуются в серверно отрендеренный HTML. Записи, добавленные после взаимодействия, пропускают первый ответ, поэтому краулеры и ранняя отрисовка видят страницу без них.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "В Nuxt DevTools что вкладка Modules помогает разработчику проверить?",
    "options": [
      "Какие npm-уязвимости есть в node_modules",
      "Какие страницы пререндерились во время последней сборки",
      "Какие модули загружены и какую конфигурацию каждый модуль разрешил для текущего приложения",
      "Какие маршруты возвращали 500 в продакшене на прошлой неделе"
    ],
    "correctIndex": 2,
    "explanation": "Представление Modules перечисляет модули, активные в работающем приложении, вместе с их разрешёнными опциями. Это делает неправильно настроенные или отсутствующие модули видимыми без чтения всей цепочки конфигурации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что mockNuxtImport из @nuxt/test-utils позволяет модульному тесту делать с автоимпортированным composable?",
    "options": [
      "Заменить его реализацию тестовой заглушкой, поскольку мок поднимается и регистрируется в тестовом окружении Nuxt",
      "Удалить файл composable перед запуском теста",
      "Запустить composable на настоящем продакшн-сервере",
      "Сгенерировать типы TypeScript для composable"
    ],
    "correctIndex": 0,
    "explanation": "mockNuxtImport регистрирует фабричный мок для автоимпортированного помощника, чтобы тесты могли подставлять контролируемое поведение. Поскольку автоимпорты переписываются во время трансформации, мок нужно поднимать, как и другие тестовые моки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что в первую очередь даёт выбор пресета без настройки, такого как vercel или netlify, для сборки Nuxt?",
    "options": [
      "Бесплатные кредиты хостинга для проекта",
      "Автоматическую покупку пользовательского домена",
      "Сборку только для браузера без серверного вывода",
      "Вывод сборки, адаптированный к этой платформе, чтобы развёртыванию не нужен был рукописный серверный адаптер"
    ],
    "correctIndex": 3,
    "explanation": "Пресеты Nitro формируют вывод сборки для целевой платформы, включая её соглашения о serverless или edge-рантайме. Пресет без настройки означает, что вывод уже находится в форме, ожидаемой платформой.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "В @nuxt/fonts почему font-display: swap может вызывать видимую вспышку запасного текста?",
    "options": [
      "Swap загружает шрифт дважды и задерживает первую отрисовку",
      "Swap немедленно показывает запасной текст и заменяет его, когда приходит веб-шрифт, обменивая краткое изменение стиля на более быстрый читаемый текст",
      "Swap полностью отключает шрифт до перезагрузки",
      "Swap заставляет браузер навсегда использовать моноширинный запасной вариант"
    ],
    "correctIndex": 1,
    "explanation": "font-display: swap отдаёт приоритет читаемому тексту над соответствием финальной типографике. Запасной вариант показывается сразу и меняется на веб-шрифт по прибытии, что может кратко изменить макет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Когда NuxtPicture из @nuxt/image предпочтителен NuxtImg?",
    "options": [
      "Когда изображение вообще нельзя оптимизировать",
      "Когда существует только одно изображение фиксированного размера",
      "Когда нужна арт-дирекшн (разные по вьюпорту варианты), поскольку NuxtPicture может отдавать разные кадрирования или изображения через источники picture для условий вьюпорта",
      "Когда изображение ссылается из обработчиков server/api"
    ],
    "correctIndex": 2,
    "explanation": "NuxtImg рендерит один адаптивный элемент изображения. NuxtPicture издаёт элемент picture с несколькими источниками, поэтому разные кадрирования можно отдавать узким и широким вьюпортам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Глобальная таблица стилей, зарегистрированная в nuxt.config, заканчивается на .scss, но её возможности Sass не компилируются. Чего не хватает в типичной настройке Nuxt на базе Vite?",
    "options": [
      "Пакет препроцессора Sass нужно установить, чтобы Vite мог обрабатывать файлы .scss",
      "Файл нужно перенести в server/assets",
      "Sass включается добавлением файла в routeRules",
      "Таблицу стилей вместо этого нужно импортировать из плагина"
    ],
    "correctIndex": 0,
    "explanation": "Vite делегирует обработку .scss пакету sass, когда он присутствует. Без этой зависимости файл не обрабатывается как Sass, хотя Nuxt включает его в массив css.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что изменилось в расположении кода приложения по умолчанию в Nuxt 4 по сравнению с корневым проектом Nuxt 3?",
    "options": [
      "Весь код приложения по-прежнему живёт в корне репозитория, а app/ — только для ассетов",
      "Каталог исходников по умолчанию — app/, тогда как server/ и public/ остаются на верхнем уровне проекта",
      "Страницы, компоненты и composables нужно размещать внутри server/",
      "Nuxt 4 вместо этого требует, чтобы каждый файл жил под src/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 по умолчанию назначает srcDir равным app/, поэтому страницы, макеты, компоненты и composables живут там. server/ для Nitro и public/ для статических ассетов остаются в корне проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "У runtimeConfig.public.api есть вложенное значение baseUrl. Какая переменная окружения переопределяет его во время выполнения?",
    "options": [
      "NUXT_PUBLIC_API.BUEL_URL с точкой в имени",
      "PUBLIC_API_BASEURL",
      "Только NUXT_API_BASEURL, поскольку вложенные ключи нельзя переопределить",
      "NUXT_PUBLIC_API_BASEURL, образованная приведением вложенного пути runtimeConfig к верхнему регистру после префикса NUXT_"
    ],
    "correctIndex": 3,
    "explanation": "Переопределения окружения зеркалят путь runtimeConfig: за префиксом NUXT_ следует PUBLIC, а затем каждый вложенный ключ в верхнем регистре, соединённый подчёркиваниями. Разные развёртывания поэтому могут менять вложенные публичные значения без пересборки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Почему запускать nuxi prepare в CI перед отдельной задачей проверки типов?",
    "options": [
      "Он собирает продакшн-сервер в .output",
      "Он устанавливает пакеты Sass и PostCSS",
      "Он генерирует типы .nuxt и tsconfig, который расширяет tsconfig проекта, чтобы проверка типов могла разрешать типы Nuxt без запуска dev-сервера",
      "Он пререндерит каждый маршрут в routeRules"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare генерирует папку .nuxt, включая tsconfig и объявления типов, которые расширяют другие файлы. Шагу проверки типов в CI нужны эти сгенерированные файлы заранее.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Чем обёртка отладочного UI в DevOnly отличается от проверки import.meta.dev внутри компонента?",
    "options": [
      "DevOnly убирает своё поддерево из продакшн-рендеринга и вывода, тогда как рукописный флаг всё равно нужно вести в каждом компоненте, использующем его",
      "DevOnly — это только визуальный стиль, применяемый в браузерах разработки",
      "Проверки import.meta.dev выполняются на продакшн-сервере для логирования ошибок",
      "Оба утверждения идентичны, поскольку Nuxt автоматически заменяет одно другим"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly — это встроенный защитник, который Nuxt понимает во время сборки, поэтому обёрнутое содержимое исключается из продакшна. Ручные флаги разбрасывают то же решение по компонентам, и его легко забыть во вложенном дочернем компоненте.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Каков главный SEO-компромисс установки ssr: false для публичной маркетинговой страницы?",
    "options": [
      "Начальный HTML — это в основном оболочка приложения, поэтому осмысленное содержимое появляется только после выполнения JavaScript",
      "Поисковые системы получают статический HTML-файл со всем содержимым уже отрендеренным",
      "Метатеги дублируются на каждом маршруте",
      "Страницу больше нельзя развёртывать на CDN"
    ],
    "correctIndex": 0,
    "explanation": "При отключённом SSR сервер отправляет оболочку, а браузер строит страницу. Краулеры, опирающиеся на первый ответ, видят мало содержимого, что ослабляет индексацию и превью для социальных сетей у публичных страниц.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Когда блокирование рендеринга страницы на await useAsyncData предпочтительнее ленивого варианта?",
    "options": [
      "Всякий раз, когда данные используются только для аналитического графика после взаимодействия",
      "Когда рендеринг ни при каких обстоятельствах не должен ждать запрос",
      "Когда обработчик должен выполняться только в браузере",
      "Когда полученные данные должны присутствовать в первом HTML для SEO, превью для шеринга или первой отрисовки"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание универсальной выборки в setup удерживает рендеринг до разрешения данных, поэтому серверный HTML уже их содержит. Ленивые варианты рендерят сначала и заполняют данные позже, что подходит вторичному содержимому.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Чего достигает definePageMeta({ alias: \"/home\" }) на индексной странице?",
    "options": [
      "Оно перенаправляет /home на / и меняет видимый URL",
      "Оно отключает индексный маршрут и заменяет его на /home",
      "Оно регистрирует /home как альтернативный путь, рендерящий тот же компонент страницы без перенаправления",
      "Оно создаёт вторую копию файла страницы в app/pages"
    ],
    "correctIndex": 2,
    "explanation": "Алиас — это дополнительный путь маршрута, указывающий на ту же запись страницы. Адресная строка сохраняет /home, и не нужны ни дополнительный файл страницы, ни правило перенаправления для альтернативного написания.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Корневой компонент рендерит <NuxtLayout name=\"bare\">, тогда как страница задаёт layout: \"docs\" в definePageMeta. Какой макет побеждает?",
    "options": [
      "Явный проп name у NuxtLayout, поскольку он переопределяет макет, выбранный метаданными страницы",
      "Макет из метаданных страницы, поскольку метаданные страницы всегда перевешивают пропы шаблона",
      "Ни один, поскольку смешение двух механизмов — ошибка",
      "Макет по умолчанию, поскольку оба селектора игнорируются вместе"
    ],
    "correctIndex": 0,
    "explanation": "NuxtLayout выбирает макет из своего пропа name, когда он задан. Метаданные страницы поставляют макет только когда компонент не называет его явно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Почему app/error.vue должен избегать повторного использования макета по умолчанию, который мог вызвать сбой?",
    "options": [
      "Nuxt запрещает любую разметку на страницах ошибок",
      "Макеты всегда рендерятся дважды внутри страниц ошибок",
      "Страница ошибки автоматически рендерится внутри макета",
      "Страница ошибки заменяет всё дерево приложения без макета, поэтому намеренное вложение подозрительного макета рискует повторить сбой"
    ],
    "correctIndex": 3,
    "explanation": "Фатальная ошибка показывает компонент ошибки верхнего уровня вместо обычного макета и страницы. Сохранение этого шаблона самодостаточным позволяет избежать повторного входа в только что упавший путь кода.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "В app/pages/ferries/[id].vue посетитель открывает /ferries/07. Какой тип и значение у route.params.id?",
    "options": [
      "Число 7, поскольку динамические сегменты разбираются как целые числа",
      "Undefined, поскольку ведущие нули делают сегмент недействительным",
      "Массив, содержащий строку \"07\"",
      "Строка \"07\", поскольку параметры маршрута всегда являются строками и должны разбираться страницей, если нужно число"
    ],
    "correctIndex": 3,
    "explanation": "Vue Router отдаёт захваченные сегменты как строки. Код, которому нужен числовой идентификатор, должен сам преобразовывать строку, а не предполагать, что роутер её привёл.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что делает вызов функции refresh, возвращаемой useAsyncData, когда значение payload уже существует?",
    "options": [
      "Он удаляет маршрут и переходит на ту же страницу",
      "Он работает только до завершения первой выборки",
      "Он повторно выполняет обработчик и обновляет ссылки data и status, хотя кэшированное значение было доступно",
      "Он записывает текущее значение в cookie для перезагрузок"
    ],
    "correctIndex": 2,
    "explanation": "refresh намеренно обходит кэшированный результат и снова запускает выборку. Это явный способ принудительно получить свежие данные после мутации или когда исходный источник изменился.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Для чего нужны опции useFetch onRequest и onResponse?",
    "options": [
      "Они регистрируют обратные вызовы, выполняющиеся вокруг запроса, чтобы можно было добавить заголовки и проверить ответы до сохранения результата",
      "Они выполняются только во время продакшн-сборки",
      "Они заменяют компонент страницы во время SSR",
      "Это имена для папок вывода сервера и клиента"
    ],
    "correctIndex": 0,
    "explanation": "onRequest выполняется до отправки, где можно подстроить заголовки или значения запроса. onResponse выполняется, когда приходит ответ, до трансформации и присвоения, поэтому статус или заголовки можно централизованно проверить.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Почему useState не утекает значения между двумя одновременными SSR-запросами, обрабатываемыми одним серверным процессом?",
    "options": [
      "Значения useState хранятся в cookie, разделяемых всеми посетителями",
      "Каждый запрос получает собственный экземпляр приложения Nuxt и payload, поэтому состояние, созданное для одного запроса, не видно другому",
      "Nuxt сериализует всё состояние на диск между запросами",
      "Ключи useState удаляются всякий раз при приходе второго запроса"
    ],
    "correctIndex": 1,
    "explanation": "Универсальный рендеринг создаёт свежий экземпляр приложения на каждый запрос. useState регистрирует значения в этом экземпляре и его payload, сохраняя одновременные запросы изолированными друг от друга.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "При установленном @pinia/nuxt как созданное во время SSR состояние хранилища достигает браузера?",
    "options": [
      "Браузер повторно выполняет каждое действие хранилища при загрузке",
      "Состояние записывается сервером в localStorage",
      "Хранилища Pinia превращаются в пользовательские свойства CSS",
      "Модуль сериализует состояние хранилища в payload, чтобы клиентское хранилище регидратировалось серверными значениями"
    ],
    "correctIndex": 3,
    "explanation": "Интеграция Pinia в Nuxt передаёт состояние хранилища через payload подобно другому универсальному состоянию. Клиент гидратирует свои хранилища из этого снимка вместо повторной выборки всего при монтировании.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Для server/api/boats/[id].get.ts какие помощники читают сегмент id и значение query ?units=km?",
    "options": [
      "readBody для id и getHeader для units",
      "getCookie для обоих значений",
      "getRouterParam(event, \"id\") для сегмента и getQuery(event) для строки запроса",
      "useRoute().params работает внутри обработчиков Nitro без события"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики Nitro получают объект события H3. Динамические сегменты имени файла — это параметры роутера, тогда как строка запроса разбирается отдельно с помощью getQuery.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Какой помощник Nitro добавляет ещё одно значение в многозначный заголовок ответа, не заменяя уже установленные значения?",
    "options": [
      "setResponseStatus",
      "appendHeader",
      "getRouterParam",
      "readBody"
    ],
    "correctIndex": 1,
    "explanation": "appendHeader добавляет значение наряду с уже существующими, что нужно заголовкам, таким как Set-Cookie или Cache-Control с несколькими записями. Повторная установка того же заголовка заменила бы ранее заданное значение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что readValidatedBody со схемой Zod добавляет поверх ручного readBody с последующими проверками typeof в обработчике Nitro?",
    "options": [
      "Он рендерит форму Vue для отсутствующих полей",
      "Он хранит тело в useState для клиента",
      "Он пропускает разбор и возвращает необработанный поток",
      "Он разбирает и валидирует тело по схеме, производя сбой запрос с ошибкой валидации до того, как обработчик продолжит работу с недействительными данными"
    ],
    "correctIndex": 3,
    "explanation": "Помощники валидируемого тела объединяют разбор, проверку по схеме и согласованный сбой в стиле 400 в один шаг. Обработчик затем работает с данными, которые уже удовлетворяют схеме, вместо ручной повторной проверки каждого поля.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "При отправке объекта FormData через $fetch почему вызывающему не следует вручную задавать заголовок Content-Type?",
    "options": [
      "$fetch отклоняет каждое тело с прикреплёнными заголовками",
      "Тела FormData могут отправляться только нативными элементами форм",
      "Рантайм должен сгенерировать multipart Content-Type, включая его параметр boundary, который ручное значение опустило бы или испортило",
      "Серверные обработчики не могут читать multipart-тела, отправленные $fetch"
    ],
    "correctIndex": 2,
    "explanation": "Multipart-запросам нужен boundary, совпадающий с разделителями тела. Реализация fetch создаёт этот boundary и заголовок вместе, поэтому ручное переопределение Content-Type ломает разбор на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Что titleTemplate вида '%s | Ferry Tales' в useHead создаёт для страницы с заголовком 'Timetables'?",
    "options": [
      "Заголовок документа \"Timetables | Ferry Tales\"",
      "Буквальный заголовок с неизменённым текстом %s",
      "Два элемента title, по одному на каждый сегмент",
      "Никакого заголовка, поскольку шаблоны отключают заголовок страницы"
    ],
    "correctIndex": 0,
    "explanation": "titleTemplate оборачивает заголовок страницы, заменяя его заполнитель. Страницы продолжают поставлять короткий заголовок, тогда как шаблон последовательно добавляет общий суффикс сайта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Разработчик подозревает устаревшие данные после навигации. Какое представление Nuxt DevTools инспектирует ключи сериализованного payload для текущего маршрута?",
    "options": [
      "Список конфигурации вкладки Modules",
      "Представление Payload с данными, которые Nuxt сериализовал для гидратации и навигации",
      "Список файлов серверных маршрутов",
      "Панель порядка исходников CSS"
    ],
    "correctIndex": 1,
    "explanation": "Payload хранит асинхронные данные по ключам composables, которые их получили. Инспектирование этих ключей показывает, повторно ли навигация использовала кэшированную запись или получила свежую.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Что registerEndpoint из @nuxt/test-utils позволяет делать модульному тесту?",
    "options": [
      "Развернуть новый API-маршрут в продакшен",
      "Сгенерировать схему OpenAPI из обработчиков",
      "Заменить компонент страницы во время SSR",
      "Заглушить серверную конечную точку, чтобы тестируемый код получал контролируемые ответы без настоящего сервера Nitro"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint устанавливает фейковый обработчик для URL внутри тестового окружения Nuxt. Компоненты и composables затем могут упражнять свою логику выборки на детерминированных ответах.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Что возвращает useSwitchLocalePath из @nuxtjs/i18n?",
    "options": [
      "Переведённый текст для имени текущего маршрута",
      "Promise, который немедленно меняет активный язык",
      "Локализованный путь для текущего маршрута в другой локали, подходящий для href ссылки",
      "Список имён cookie, используемых сессией"
    ],
    "correctIndex": 2,
    "explanation": "useSwitchLocalePath строит URL, который текущая страница имела бы в выбранной локали, без навигации. Его рендеринг как href ссылки позволяет браузеру выполнить переключение как обычную навигацию.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Почему внутренне сбой следует отображать в generic statusMessage в createError, записывая подробную ошибку на сервере в лог?",
    "options": [
      "Обобщённые сообщения показываются каждому посетителю, поэтому внутренние детали, такие как трассировки стека и текст запроса, остаются на сервере вместо утечки клиентам",
      "createError автоматически удаляет падающую строку базы данных",
      "Подробные сообщения увеличивают HTTP статус-код",
      "Логирование не даёт Nuxt отправить какой-либо ответ"
    ],
    "correctIndex": 0,
    "explanation": "statusMessage является частью видимого клиенту ответа с ошибкой. Сохранение его generic и логирование подробностей на сервере даёт пользователям безопасное сообщение, сохраняя диагностируемость в серверных логах.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Какое предзагружаение выполняет NuxtLink для видимой внутренней ссылки в продакшн-сборке?",
    "options": [
      "Он немедленно загружает HTML страницы на сервер",
      "Он предзагружает ресурсы целевого маршрута, чтобы последующий клик осуществлял быструю навигацию",
      "Он отключает JavaScript для целевого маршрута",
      "Он рендерит целевую страницу скрытой внутри текущей страницы"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLink отслеживает ссылки, входящие во вьюпорт, и предзагружает payload маршрута и ленивые части. Последующий клик затем показывает назначение с меньшим ожиданием.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Когда SPA-режим с ssr: false — разумный выбор, несмотря на его SEO-стоимость?",
    "options": [
      "Для публичного блога, зависящего от поисковой индексации",
      "Для страниц, чья единственная ценность — карточка превью для социальных сетей",
      "Для пререндеренной лендинг-страницы, отдаваемой с CDN",
      "Для аутентифицированного внутреннего дашборда, где содержимое приватно и краулеры его всё равно никогда не видят"
    ],
    "correctIndex": 3,
    "explanation": "SPA-режим обменивает серверно отрисованный первый HTML на более простое развёртывание только на клиенте. За входом, где каждое представление всё равно требует JavaScript и аутентификации, потеря SEO обычно неважна.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\n// layers/base/pages/help.vue рендерит <h1>Base help</h1>\n// app/pages/help.vue рендерит <h1>Project help</h1>\n```\n\nПосетитель открывает /help. Какой заголовок рендерится?",
    "options": [
      "Base help, поскольку унаследованные слои всегда побеждают проект",
      "Ошибка, поскольку один и тот же путь страницы существует дважды",
      "Project help, поскольку потребляющий слой проекта имеет приоритет над файлами, унаследованными от слоя",
      "Оба заголовка объединены в одну страницу"
    ],
    "correctIndex": 2,
    "explanation": "Слои поставляют файлы по умолчанию, но верхний проект затеняет файл слоя по тому же пути. Поэтому страница проекта заменяет страницу базового слоя для /help.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { '/old-pricing': { redirect: { to: '/pricing', statusCode: 301 } } }\n})\n```\n\nБраузер запрашивает GET /old-pricing. Какой ответ он получает?",
    "options": [
      "Перенаправление 301 на /pricing",
      "HTML страницы цен со статусом 200 и сохранённым старым URL",
      "404, поскольку routeRules применяется только к пререндеренным маршрутам",
      "Тело JSON server/api, описывающее перенаправление"
    ],
    "correctIndex": 0,
    "explanation": "Перенаправления routeRules отвечает сервер перед рендерингом страницы. statusCode 301 делает его постоянным перенаправлением на целевой путь.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-config",
      "dynamic-routes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASEURL=https://ferries.example\n\n// nuxt.config.ts (фрагмент)\nruntimeConfig: { public: { api: { baseUrl: '/local' } } }\n```\n\nЧто возвращает useRuntimeConfig().public.api.baseUrl во время выполнения?",
    "options": [
      "\"/local\", поскольку вложенные значения игнорируют переменные окружения",
      "undefined, поскольку имя переменной не совпадает с вложенным ключом",
      "\"ferries.example\" без схемы",
      "\"https://ferries.example\", поскольку переопределение NUXT_PUBLIC_API_BASEURL отображается на public.api.baseUrl"
    ],
    "correctIndex": 3,
    "explanation": "Каждый вложенный ключ runtimeConfig становится сегментом в верхнем регистре через подчёркивания после префикса NUXT_. Поэтому PUBLIC_API_BASEURL переопределяет public.api.baseUrl для каждого развёртывания.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\n// server/api/session.post.ts задаёт cookie с sameSite: 'lax'.\n// Затем кросс-сайтовая форма делает POST на /api/session (с учётными данными).\n```\n\nЧто обработчик читает из своей сессионной cookie на этом кросс-сайтовом POST?",
    "options": [
      "Значение сессии, поскольку lax отправляет cookie на каждый кросс-сайтовый запрос",
      "Никакого значения сессии, поскольку cookie lax в целом удерживается от кросс-сайтовых POST-запросов",
      "Зашифрованную копию, которую нужно расшифровать с помощью флага SSL",
      "Значение каждой cookie, хранящейся в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Cookie lax ездят с запросами того же сайта и с кросс-сайтовыми навигациями верхнего уровня GET, но кросс-сайтовый POST обычно идёт без них. Поэтому обработчик не видит такой cookie в этом запросе.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({ brand: { name: 'Ferry Tales' } })\n\n// app/pages/index.vue\nconst brand = useAppConfig().brand.name\n```\n\nЧто такое brand на странице?",
    "options": [
      "undefined, поскольку app.config можно использовать только внутри CSS",
      "\"Ferry Tales\" только если переменная окружения переопределит его во время выполнения",
      "\"Ferry Tales\", прочитанное из конфигурации приложения времени сборки через useAppConfig",
      "Функция, получающая имя бренда с /api"
    ],
    "correctIndex": 2,
    "explanation": "app.config.ts определяет настройки уровня приложения, разрешаемые со сборкой. useAppConfig раскрывает объединённые значения компонентам на сервере и на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly>\n    <MapWidget />\n    <template #fallback><p>Loading map...</p></template>\n  </ClientOnly>\n</template>\n```\n\nЧто содержит начальный SSR HTML для этого раздела?",
    "options": [
      "Запасной текст \"Loading map...\", заменяемый MapWidget после клиентского монтирования",
      "Полностью отрендеренную разметку MapWidget с сервера",
      "Ошибку гидратации, поскольку слоты fallback не поддерживаются",
      "Только комментарий, обозначающий, где была бы карта"
    ],
    "correctIndex": 0,
    "explanation": "ClientOnly не рендерит свой слот по умолчанию на сервере. Слот fallback заполняет это место в SSR HTML до клиентского монтирования настоящего компонента браузером.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\n// app/pages/index.vue\n<script setup>\ndefinePageMeta({ alias: '/welcome' })\n</script>\n```\n\nПосетитель переходит на /welcome. Что происходит?",
    "options": [
      "Nuxt возвращает перенаправление 301 на /",
      "Nuxt возвращает 404, поскольку файла welcome.vue не существует",
      "Во время сборки генерируется вторая копия страницы",
      "Индексная страница рендерится на /welcome без перенаправления, поскольку алиас регистрирует альтернативный путь для той же страницы"
    ],
    "correctIndex": 3,
    "explanation": "Алиасы страниц добавляют дополнительные пути к одной и той же записи маршрута. /welcome рендерит компонент index, тогда как URL браузера остаётся /welcome.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template><NuxtLayout name=\"bare\"><NuxtPage /></NuxtLayout></template>\n\n// app/pages/docs.vue\ndefinePageMeta({ layout: 'docs' })\n```\n\nКакой макет оборачивает страницу docs?",
    "options": [
      "Макет docs, поскольку метаданные страницы всегда побеждают",
      "Макет bare, поскольку явный проп name у NuxtLayout переопределяет выбор из метаданных страницы",
      "Ни один макет, поскольку сочетание обоих селекторов — ошибка",
      "Макет по умолчанию, поскольку оба селектора взаимно отменяются"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout использует свой проп name, когда он предоставлен. Метаданные страницы выбирают макет только когда компонент не называет его явно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data, refresh } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n\n// после того как администратор изменил времена через POST /api/times, кнопка вызывает refresh()\n```\n\nЧто происходит с data при нажатии кнопки?",
    "options": [
      "Ничего, поскольку refresh работает только до первого запроса",
      "data очищается и остаётся пустым до полной перезагрузки",
      "Обработчик выполняется снова, и data обновляется изменёнными временами",
      "Страница переходит на /api/times в браузере"
    ],
    "correctIndex": 2,
    "explanation": "refresh повторно выполняет асинхронный обработчик независимо от кэшированного payload. После мутации его вызов заменяет data свежим ответом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\n// app/pages/account.vue\nconst { data } = await useFetch('/api/account', {\n  onResponse({ response }) {\n    if (response.status === 401) navigateTo('/login')\n  }\n})\n```\n\nAPI отвечает 401. Что происходит?",
    "options": [
      "Хук onResponse отправляет браузер на /login",
      "401 молча проглатывается, и data сохраняет предыдущее значение",
      "Nuxt рендерит страницу аккаунта с пустым индикатором корзины",
      "Сервер перезапускается, поскольку был получен необработанный статус"
    ],
    "correctIndex": 0,
    "explanation": "onResponse выполняется после прихода ответа и до сохранения результата. Его навигация поэтому перехватывает неудавшийся запрос аккаунта.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\n// app/pages/visit.vue\nconst visits = useState('visits', () => 0)\nvisits.value++\n<template><p>Посещений в этом запросе: {{ visits }}</p></template>\n```\n\nПриходят два отдельных свежих SSR-запроса. Какое число показывает каждый ответ?",
    "options": [
      "Первый показывает 1, второй — 2, поскольку useState сохраняется в серверном процессе",
      "Оба показывают 0, поскольку инкременты отбрасываются во время SSR",
      "Оба показывают случайное число, поскольку состояние инициализируется на каждый компонент",
      "Каждый показывает 1, поскольку каждый SSR-запрос получает собственный экземпляр приложения и payload"
    ],
    "correctIndex": 3,
    "explanation": "useState живёт на экземпляре Nuxt и payload каждого запроса. Свежий запрос повторно инициализирует его, поэтому инкремент снова заканчивается на 1, а не накапливается между посетителями.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\n// установлен @pinia/nuxt. Действие хранилища выполняется во время SSR и задаёт cart.count равным 3.\n// Компонент читает useCartStore().count после гидратации.\n```\n\nКакое значение читает клиентский компонент?",
    "options": [
      "0, поскольку состояние Pinia никогда не передаётся клиенту",
      "3, поскольку модуль сериализует состояние хранилища в payload, и клиентское хранилище гидратируется из него",
      "undefined, если компонент сам не выполнит повторную выборку корзины",
      "Случайное значение, поскольку каждый экземпляр хранилища расходится"
    ],
    "correctIndex": 1,
    "explanation": "Модуль Pinia для Nuxt включает состояние хранилища в универсальный payload. Браузерное хранилище регидратируется из этого снимка, совпадая с отрендеренным на сервере счётчиком.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\n// server/api/boats/[id].get.ts\nexport default defineEventHandler((event) => {\n  return { id: getRouterParam(event, 'id'), units: getQuery(event).units }\n})\n```\n\nКлиент запрашивает GET /api/boats/07?units=km. Какой JSON возвращается?",
    "options": [
      "{ \"id\": 7, \"units\": \"km\" } с числовым id",
      "{ \"id\": \"07\" } с игнорированием query",
      "{ \"id\": \"07\", \"units\": \"km\" } с обоими значениями как строками",
      "{ \"id\": \"km\", \"units\": \"07\" } со значениями, поменянными местами"
    ],
    "correctIndex": 2,
    "explanation": "Параметры роутера и значения query — это оба строки. getRouterParam читает сегмент [id], а getQuery разбирает units из строки запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\n// server/api/regions.get.ts\nexport default defineEventHandler((event) => {\n  appendHeader(event, 'X-Region', 'eu')\n  appendHeader(event, 'X-Region', 'us')\n  return { ok: true }\n})\n```\n\nЧто содержат заголовки ответа для X-Region?",
    "options": [
      "Оба значения eu и us, поскольку appendHeader добавляет, не заменяя",
      "Только us, поскольку второй вызов заменяет первый",
      "Только eu, поскольку первый вызов фиксирует заголовок",
      "Никакого заголовка X-Region, поскольку appendHeader — это помощник запросов"
    ],
    "correctIndex": 0,
    "explanation": "appendHeader добавляет значение наряду с уже существующими вместо их перезаписи. Многозначные заголовки, такие как этот список пользовательских регионов, поэтому достигают клиента полными.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\n// server/api/bookings.post.ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// обработчик затем вызывает readValidatedBody(event, schema)\n// и только после этого создаёт бронирование\n```\n\nПриходит POST { \"email\": \"not-an-email\", \"seats\": 2 }. Что происходит?",
    "options": [
      "Создаётся бронирование с сохранённым недействительным email",
      "Обработчик получает необработанную строку и сам разбирает JSON",
      "Nuxt перенаправляет браузер на страницу бронирований с query ошибки",
      "Валидация завершается ошибкой с ответом-ошибкой, и бронирование никогда не создаётся"
    ],
    "correctIndex": 3,
    "explanation": "readValidatedBody проверяет разобранное тело по схеме до продолжения обработчика. Недействительный email не проходит валидацию, поэтому следующий за ним код создания не достигается.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "```\n// app/pages/upload.vue\nconst formData = new FormData()\nformData.append('ticket', fileInput.files[0])\nawait $fetch('/api/tickets', { method: 'POST', body: formData })\n\n// server/api/tickets.post.ts читает multipart-данные формы\n```\n\nЧто получает сервер?",
    "options": [
      "Пустое тело, поскольку $fetch не может отправлять файлы",
      "Multipart-тело с полем файла ticket, с boundary, сгенерированным fetch-рантаймом",
      "JSON-строку байтов файла, поскольку FormData сериализуется как JSON",
      "Только имя файла, поскольку содержимое файла убирается $fetch"
    ],
    "correctIndex": 1,
    "explanation": "Передача тела FormData позволяет реализации fetch сериализовать поля и сгенерировать соответствующий multipart Content-Type. Обработчик Nitro затем может прочитать поле файла из разобранных частей.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\n// app/pages/timetables.vue\nuseHead({ title: 'Timetables', titleTemplate: '%s | Ferry Tales' })\n```\n\nКакой заголовок документа показывает вкладка браузера?",
    "options": [
      "\"%s | Ferry Tales\" с видимым оставшимся заполнителем",
      "Никакого элемента title, поскольку шаблоны подавляют заголовок страницы",
      "\"Timetables | Ferry Tales\"",
      "\"Timetables\" с последующим вторым элементом title с шаблоном"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate подставляет заголовок страницы в его заполнитель. Вкладка поэтому показывает заголовок страницы с последующим общим суффиксом сайта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n```\n\nРазработчик открывает Nuxt DevTools при отладке этой страницы. Какой ключ payload хранит полученные времена?",
    "options": [
      "\"ferry-times\" — стабильный ключ, переданный первым аргументом useAsyncData",
      "\"/api/times\", поскольку ключи payload — это URL запросов",
      "\"data\", поскольку каждая выборка хранится под именем возвращённой ссылки",
      "Никакого ключа не существует, поскольку данные payload нельзя инспектировать"
    ],
    "correctIndex": 0,
    "explanation": "Первый аргумент useAsyncData — это ключ payload, разделяемый сервером и клиентом. DevTools перечисляет этот ключ с его сериализованным значением для текущего маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\n// tests/ferries.spec.ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// тестируемый компонент вызывает useFetch('/api/ferries')\n```\n\nКакие данные компонент получает в тесте?",
    "options": [
      "Ошибку соединения, поскольку в проекте нет обработчика server/api/ferries",
      "Пустой массив, поскольку зарегистрированные конечные точки не возвращают тело",
      "Настоящий продакшн-список паромов, полученный по сети",
      "[{ id: 1, name: \"MV Aurora\" }] от зарегистрированной заглушечной конечной точки"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint устанавливает фейковый обработчик для URL в тестовом окружении. Компонент, запрашивающий этот URL, получает заглушечный ответ без настоящего сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\n// nuxt.config i18n: { locales: ['en', 'fr'], defaultLocale: 'en', strategy: 'prefix' }\n// текущий маршрут — /en/about\nconst frPath = useSwitchLocalePath('fr')\n```\n\nЧто такое frPath?",
    "options": [
      "\"/about\", поскольку переключение локали убирает префикс",
      "\"/fr/about\" — тот же маршрут, выраженный с префиксом fr",
      "Переведённое слово для \"about\" по-французски",
      "Promise, который немедленно переходит на французскую страницу"
    ],
    "correctIndex": 1,
    "explanation": "useSwitchLocalePath строит путь текущего маршрута для другой локали и возвращает его как строку. При стратегии prefix французский путь несёт префикс /fr.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\n// server/api/times.get.ts\ntry { return await readTimesFromDb() }\ncatch (e) {\n  console.error(e)\n  throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' })\n}\n```\n\nЗапрос к базе данных завершается ошибкой. Что видит клиент?",
    "options": [
      "Полную ошибку базы данных, включая текст SQL",
      "Пустой ответ 200 с пустым телом",
      "500, чьё сообщение — \"Timetables unavailable\", тогда как деталь остаётся в серверном логе",
      "Перенаправление на путь файла компонента страницы ошибки"
    ],
    "correctIndex": 2,
    "explanation": "createError отправляет клиенту настроенный статус и общее сообщение. Пойманное исключение логируется на сервере вместо раскрытия в ответе.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\n// app/pages/index.vue (продакшн-сборка)\n<NuxtLink to=\"/pricing\">Смотреть цены</NuxtLink>\n```\n\nСсылка прокручивается в видимую область, но никто её не нажимает. Что делает NuxtLink?",
    "options": [
      "Он предзагружает ресурсы маршрута цен, чтобы последующий клик осуществлял быструю навигацию",
      "Он рендерит страницу цен скрытой внутри индексной страницы",
      "Он отключает маршрут цен до нажатия ссылки",
      "Он загружает копию HTML index на сервер"
    ],
    "correctIndex": 0,
    "explanation": "Видимые NuxtLink запускают предзагрузку целевого маршрута в продакшене. Части цен и payload готовы до нажатия.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false })\n\n// app/pages/admin.vue — аутентифицированный дашборд\n```\n\nБраузер напрямую запрашивает /admin. Что содержит первый HTML-ответ?",
    "options": [
      "Полностью отрендеренную таблицу дашборда с сервера",
      "404, поскольку маршрутам администратора нужен серверный рендеринг",
      "Значение сессионной cookie, вставленное в HTML",
      "Только оболочку приложения, при этом дашборд рендерится после выполнения JavaScript и аутентификации в браузере"
    ],
    "correctIndex": 3,
    "explanation": "При отключённом SSR Nuxt отдаёт оболочку для каждого маршрута, а клиент строит представление. Дашборд появляется только после загрузки бандла и аутентификации пользователя там.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-intro",
      "rendering-modes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "```\n// app/composables/useViewportWidth.ts\nexport function useViewportWidth() {\n  const width = ref(0)\n  onMounted(() => { width.value = window.innerWidth })\n  return width\n}\n```\n\nИспользуясь на SSR-странице, когда width впервые получает настоящую ширину вьюпорта?",
    "options": [
      "Во время начального серверного рендера",
      "После монтирования в браузере, оставляя SSR-значение равным 0",
      "Во время сборки, когда Nuxt измеряет экран развёртывающей машины",
      "Никогда, поскольку window недоступен в composables"
    ],
    "correctIndex": 1,
    "explanation": "Обратный вызов onMounted выполняется только в браузере, где window существует. SSR сохраняет начальное 0, а клиент обновляет ссылку после монтирования.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\n// server/middleware/request-id.ts\nexport default defineEventHandler((event) => {\n  event.context.requestId = 'r-42'\n  appendHeader(event, 'X-Request-Id', 'r-42')\n})\n\n// server/api/echo.get.ts возвращает { id: event.context.requestId }\n```\n\nЧто возвращает GET /api/echo и какой заголовок присутствует?",
    "options": [
      "{ \"id\": null } и никакого заголовка X-Request-Id",
      "{ \"id\": \"r-42\" } с отсутствующим заголовком, поскольку middleware выполняется позже",
      "{ \"id\": \"r-42\" } с заголовком ответа X-Request-Id: r-42",
      "404, поскольку серверное middleware не может разделять состояние с обработчиками"
    ],
    "correctIndex": 2,
    "explanation": "Серверное middleware выполняется перед обработчиками API с тем же объектом события. Значения, сохранённые в event.context, и добавленные им заголовки поэтому видны обработчику и клиенту.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\n// layers/base/nuxt.config.ts задаёт app.head.title равным 'Base App'\n// nuxt.config.ts (проект) задаёт extends: ['./layers/base'] и app.head.title равным 'Harbor App'\n```\n\nКакой заголовок использует разрешённая конфигурация?",
    "options": [
      "\"Base App\", поскольку расширенные слои переопределяют проект",
      "Ошибка, поскольку title определён в двух конфигурациях",
      "Оба заголовка, соединённые разделителем",
      "\"Harbor App\", поскольку значения конфигурации проекта побеждают унаследованные значения слоя"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурации слоёв поставляют значения по умолчанию, которые потребляющий проект переопределяет. Скаляр, такой как app.head.title, определённый в проекте, заменяет унаследованное значение.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\n// modules/toast/index.ts\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n// рантайм-плагин предоставляет { toast }\n\n// app/pages/index.vue\nconst { $toast } = useNuxtApp()\n```\n\nЧто такое $toast на странице?",
    "options": [
      "Помощник toast, предоставленный плагином, который модуль зарегистрировал",
      "undefined, поскольку модули не могут регистрировать плагины",
      "Класс CSS, сгенерированный из имени модуля",
      "Объект опций модуля, передаваемый в конфигурацию defineNuxtModule"
    ],
    "correctIndex": 0,
    "explanation": "Локальные модули выполняют свой setup во время инициализации Nuxt и могут регистрировать рантайм-плагины через addPlugin. Предоставленное значение затем доступно через useNuxtApp, как и любой другой сервис плагина.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\n// app/pages/ferry.vue\n<NuxtPicture src=\"/ferry.jpg\" width=\"1200\" height=\"800\">\n  <source media=\"(max-width: 600px)\" srcset=\"/ferry-mobile.jpg\" />\n</NuxtPicture>\n```\n\nТелефонный вьюпорт шириной 390px загружает страницу. Какой источник изображения выбирается?",
    "options": [
      "Десктопный снимок парома на 1200px, поскольку width всегда побеждает",
      "/ferry-mobile.jpg, поскольку его условие media совпадает с узким вьюпортом",
      "Никакого изображения, поскольку источники picture с NuxtPicture не поддерживаются",
      "Только размытый заполнитель, пока пользователь не коснётся изображения"
    ],
    "correctIndex": 1,
    "explanation": "NuxtPicture издаёт элемент picture, чьи источники оцениваются браузером. Источник с max-width 600px совпадает с вьюпортом 390px, поэтому выбирается мобильное изображение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nmodules: ['@nuxt/fonts']\n// app/assets/css/main.css\nbody { font-family: 'Inter', sans-serif; }\n```\n\nЧто модуль fonts делает для Inter в этой настройке?",
    "options": [
      "Он заменяет объявление font-family системным шрифтом",
      "Он загружает Inter во время выполнения с публичной CDN-ссылки в HTML",
      "Он сам размещает и оптимизирует файлы шрифта Inter, чтобы объявленное семейство разрешалось в отдаваемые ассеты шрифтов",
      "Он завершает сборку ошибкой, поскольку Inter нужно перечислить в routeRules"
    ],
    "correctIndex": 2,
    "explanation": "Модуль fonts разрешает семейства шрифтов, используемые приложением, сам размещает файлы и добавляет сгенерированные правила font-face. Объявление CSS затем загружает оптимизированные ассеты Inter.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\n// nuxt.config.ts css: ['~/assets/scss/main.scss']  (установлен пакет sass)\n// main.scss содержит вложенное правило: .card { .title { color: navy; } }\n```\n\nКакой CSS достигает браузера для заголовка внутри карточки?",
    "options": [
      "Необработанный текст вложенного SCSS, отправленный без компиляции",
      "Никакого CSS, поскольку файлы scss нельзя регистрировать глобально",
      "Только правило .card, с отброшенными вложенными правилами",
      "Сплющенное правило, эквивалентное .card .title { color: navy; }"
    ],
    "correctIndex": 3,
    "explanation": "Vite обрабатывает .scss через препроцессор Sass, когда пакет sass присутствует. Вложенность компилируется прочь, создавая плоский селектор потомка, который понимает браузер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\n// nuxt.config.ts i18n: { lazy: true, langDir: 'locales', locales: ['en', 'fr'] }\n```\n\nПользователи переключаются с английского на французский. Когда загружается locales/fr.json?",
    "options": [
      "Когда активируется французский, поскольку ленивая загрузка получает французские сообщения по требованию",
      "Только во время сборки, сливаясь в HTML каждой страницы",
      "Никогда, поскольку lazy-режим отключает французский",
      "При каждом нажатии клавиши в каждом поле ввода"
    ],
    "correctIndex": 0,
    "explanation": "При lazy: true модуль i18n загружает файлы локалей, когда локаль впервые нужна, а не объединяет все сообщения заранее. Переключение на французский запускает выборку французского файла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { preset: 'vercel' }\n\n// терминал\nnpx nuxi build\n```\n\nЧто в первую очередь создаёт сборка?",
    "options": [
      "Один статический HTML-файл без серверных функций",
      "Вывод, адаптированный для платформы Vercel, включая её форму serverless-функций для обработчиков Nitro",
      "Образ Docker, отправляемый в реестр",
      "Только клиентский бандл в dist без папки .output"
    ],
    "correctIndex": 1,
    "explanation": "Пресет vercel формирует вывод Nitro для рантайма этой платформы. Обработчики упаковываются как платформенные функции, тогда как пререндеренные ассеты издаются рядом.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { failOnError: true, routes: ['/times'] } }\n// /times выбрасывает ошибку во время рендеринга\n\n// терминал\nnpx nuxi build\n```\n\nКаков результат сборки?",
    "options": [
      "Сборка успешна, а /times молча пропускается",
      "Сборка успешна с пустым файлом /times.html",
      "Сборка завершается ошибкой, поскольку пререндеренный маршрут дал ошибку при включённом failOnError",
      "Nuxt отдаёт страницу ошибки как /times со статусом 200"
    ],
    "correctIndex": 2,
    "explanation": "failOnError повышает ошибки пререндеринга до ошибок сборки. CI поэтому останавливается вместо развёртывания сборки, содержащей сломанную пререндеренную страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\n// app/middleware/auth.global.ts перенаправляет неаутентифицированных посетителей на /login\n// сессионной cookie нет\n```\n\nБраузер делает свой самый первый запрос на /dashboard. Что происходит?",
    "options": [
      "Дашборд рендерится, а middleware выполняется после монтирования как предупреждение",
      "HTML дашборда отправляется, а затем заменяется клиентским перенаправлением",
      "Запрос зависает, поскольку middleware не может выполняться во время SSR",
      "Посетитель перенаправляется на /login до рендеринга страницы дашборда"
    ],
    "correctIndex": 3,
    "explanation": "Глобальное middleware охраняет также начальную навигацию, включая SSR-запрос. Без сессии оно перенаправляет до рендеринга компонента защищённой страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\n// app/layouts/default.vue бросает фатальный createError во время рендеринга\n// app/error.vue рендерит <h1>Harbor went quiet</h1> со статусом ошибки\n```\n\nЧто видит посетитель?",
    "options": [
      "Заголовок пользовательской страницы ошибки со статусом ошибки вместо сломанного макета и страницы",
      "Макет по умолчанию с пустой областью страницы там, где раньше была документация",
      "Сырой JSON-объект ошибки как всю страницу",
      "Главную страницу, молча отрендеренную со статусом 200"
    ],
    "correctIndex": 0,
    "explanation": "Фатальная ошибка заменяет весь рендеринг приложения компонентом ошибки верхнего уровня. Показывается содержимое пользовательского error.vue вместо повторения падающего макета.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\n// app/pages/region.vue\nconst region = useCookie('region', { default: () => 'eu' })\n```\n\nCookie региона ещё не существует, а страница рендерится на сервере в продакшене по HTTPS. Что верно?",
    "options": [
      "region равен null на сервере, а cookie никогда не записывается",
      "region читается как \"eu\" из значения по умолчанию, и cookie региона записывается с SSR-ответом",
      "SSR завершается ошибкой, поскольку значения по умолчанию useCookie существуют только на клиенте",
      "region читает значение из localStorage во время SSR"
    ],
    "correctIndex": 1,
    "explanation": "useCookie применяет своё значение по умолчанию, когда cookie не приходит, и сохраняет значение, задавая cookie в ответе. Сервер и клиент поэтому согласны о начальном регионе.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\n// app/components/TimesSummary.vue и app/pages/times.vue каждый вызывает\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n// обработчик увеличивает серверный счётчик при каждом выполнении\n```\n\nСколько раз обработчик /api/times выполняется при одной SSR-загрузке страницы?",
    "options": [
      "Дважды, по разу на каждый компонент, вызывающий useAsyncData",
      "Ноль раз, поскольку payload строится во время сборки",
      "Один раз, поскольку оба вызова разделяют один ключ payload и дедуплицируют выборку",
      "Один раз на каждую cookie, которую отправляет посетитель"
    ],
    "correctIndex": 2,
    "explanation": "Вызовы с одинаковым ключом разделяют одну запись payload. Второй вызов повторно использует выполняющийся или завершённый результат вместо выдачи другого запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "composables"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\n// app/pages/boats.vue\nconst { data } = await useFetch('/api/boats', {\n  pick: ['name'],\n  transform: (boats) => boats.map((b) => b.name.toUpperCase())\n})\n```\n\nAPI возвращает [{ name: 'aurora', seats: 40 }]. Что такое data?",
    "options": [
      "Полный объект { name: \"aurora\", seats: 40 } без изменений",
      "undefined, поскольку pick и transform взаимно отменяются",
      "[40], поскольку pick сохраняет только числовые поля",
      "[\"AURORA\"], поскольку transform отображает выбранный список имён в строки верхнего регистра"
    ],
    "correctIndex": 3,
    "explanation": "pick сужает ответ до перечисленных ключей до выполнения transform. Отображение этих имён в верхний регистр даёт массив строк как сохранённые данные.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\n// app/pages/boat.vue\ntry { await $fetch('/api/boats/missing') }\ncatch (e) { console.log(e.statusCode) }\n```\n\nОбработчик отвечает 404 со statusMessage 'No such boat'. Что записывается в лог?",
    "options": [
      "404, поскольку $fetch выбрасывает FetchError со статусом ответа",
      "200, поскольку $fetch разрешается при любом HTTP-статусе",
      "undefined, поскольку у ошибок $fetch нет свойства status",
      "Имя лодки \"missing\", поскольку сегмент URL становится статусом"
    ],
    "correctIndex": 0,
    "explanation": "$fetch отклоняется при ответах 4xx и 5xx объектом ошибки, который раскрывает statusCode и сообщение сервера. Блоки catch могут ветвиться по этому статусу.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\n// app/middleware/guest-guard.ts (глобальное)\nif (!loggedIn) return navigateTo('/login', { replace: true })\n```\n\nНеаутентифицированное посещение /account перенаправляется. Что происходит с историей браузера?",
    "options": [
      "Запись /account остаётся, поэтому Назад возвращается к защитнику и зацикливается",
      "Перенаправление заменяет текущую запись истории, поэтому Назад не попадает на защищённый URL, который никогда не рендерился",
      "История очищается для всей вкладки",
      "Для /login открывается новая вкладка"
    ],
    "correctIndex": 1,
    "explanation": "replace: true меняет текущую запись истории вместо добавления новой. Защищённый URL, который перенаправился прочь, не остаётся записью, к которой вернётся Назад.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\n// app/pages/ferries/[id].vue\nconst next = computed(() => Number(useRoute().params.id) + 1)\n```\n\nПри посещении /ferries/07 чему равно next.value?",
    "options": [
      "\"071\", поскольку строковая конкатенация добавляет цифру",
      "NaN, поскольку параметры маршрута нельзя преобразовывать",
      "8, поскольку Number(\"07\") равен 7, и computed добавляет единицу",
      "undefined, поскольку id отсутствует для двухзначных сегментов"
    ],
    "correctIndex": 2,
    "explanation": "Параметр приходит как строка \"07\". Его преобразование через Number даёт 7, поэтому вычисляемый следующий идентификатор — число 8.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\n// app/nuxt.d.ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { siteName: string }\n}\n\n// компонент читает useRuntimeConfig().public.siteName\n```\n\nЧто меняет это расширение?",
    "options": [
      "Оно создаёт значение siteName во время выполнения из объявления",
      "Оно записывает siteName в каждую cookie ответа",
      "Оно убирает siteName из продакшн-payload",
      "TypeScript знает, что siteName — строка, тогда как значение во время выполнения всё равно приходит из конфигурации или переменных окружения"
    ],
    "correctIndex": 3,
    "explanation": "Расширение модуля — это объявление во время компиляции для редактора и проверяльщика типов. Оно не поставляет значение; сама строка всё равно приходит из runtimeConfig или его переопределения окружением.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\n// nuxt.config.ts imports: { dirs: ['app/utils/format'] }\n// app/utils/format/price.ts экспортирует функцию formatPrice(cents)\n\n// app/pages/cart.vue вызывает formatPrice(1299) без оператора импорта\n```\n\nЧто происходит?",
    "options": [
      "formatPrice разрешается через автоимпортное сканирование зарегистрированного каталога и возвращает отформатированную цену",
      "Вызов завершается ошибкой, поскольку утилиты всегда нужно импортировать явно",
      "Nuxt рассматривает formatPrice как маршрут и переходит на него",
      "Функция доступна только внутри серверных обработчиков"
    ],
    "correctIndex": 0,
    "explanation": "Регистрация каталога в imports.dirs заставляет Nuxt сканировать его экспорты подобно каталогам composables по умолчанию. Страница корзины может вызывать formatPrice без импорта.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<DevOnly><DeepDebugPanel /></DevOnly>\n```\n\nПриложение собирается для продакшена. Что происходит с DeepDebugPanel?",
    "options": [
      "Он рендерится только для вошедших администраторов",
      "Он не рендерится и не поставляется в продакшн-сборке",
      "Он рендерится на сервере во время SSR, но не в браузере",
      "Он выбрасывает ошибку, поскольку DevOnly — синтаксис только для разработки"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly вырезает своё поддерево из продакшн-вывода. Отладочные панели, обёрнутые в него, никогда не достигают продакшн-пользователей или поставляемого бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\n// .env\nNUXT_SESSION_SECRET=s3cret-value\n\n// server/api/session.get.ts возвращает { hasSecret: Boolean(useRuntimeConfig().sessionSecret) }\n\n// runtimeConfig в nuxt.config имеет sessionSecret: '' на верхнем уровне\n```\n\nЧто клиент узнаёт из payload о секрете?",
    "options": [
      "Полное значение секрета, поскольку весь runtimeConfig сериализуется",
      "Секрет, усечённый до восьми символов",
      "Ничего из значения: только серверный обработчик может его прочитать, а конечная точка сообщает лишь, что он существует",
      "Секрет внутри публичного ключа с именем sessionSecret"
    ],
    "correctIndex": 2,
    "explanation": "Значения runtimeConfig верхнего уровня приватны и исключены из клиентского payload. Сервер читает переопределённый секрет, тогда как браузер получает только булево значение, которое обработчик решил вернуть.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ new Date().toISOString() }}</p></template>\n```\n\nСервер рендерит в 10:00:00.100, а клиент гидратируется в 10:00:00.250. Что происходит?",
    "options": [
      "Оба рендера навсегда показывают серверную метку времени",
      "SSR для маршрута автоматически отключается",
      "Серверная метка времени записывается в cookie для повторного использования",
      "Происходит несоответствие гидратации, поскольку текст различается, и клиент повторно рендерит со своим временем"
    ],
    "correctIndex": 3,
    "explanation": "Шаблон генерирует разную строку на каждой стороне. Гидратация обнаруживает несоответствие и повторно рендерит затронутый текст на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\n// Пререндеренные страницы /ferries и /pricing используют useFetch; извлечение payload включено.\n// Посетитель на /ferries нажимает NuxtLink на /pricing (клиентская навигация).\n```\n\nЧто клиент загружает для данных цен?",
    "options": [
      "Извлечённый файл payload для /pricing вместо повторного парсинга полного HTML-документа",
      "Полный HTML-документ /pricing со всей разметкой",
      "Ничего, поскольку клиентская навигация не может загружать пререндеренные данные",
      "Свежий SSR-запрос на исходный сервер по каждому ключу"
    ],
    "correctIndex": 0,
    "explanation": "Извлечение payload хранит данные пререндеренных страниц в отдельных файлах. Клиентская навигация загружает нужный payload без повторной загрузки и парсинга всей страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: { '/api/ferries/**': { swr: 60 } }\n// обработчик возвращает текущее время\n```\n\nЗапросы приходят до и после 60-секундного окна. Какое поведение кэширования следует?",
    "options": [
      "Каждый запрос выполняет обработчик, и кэширования не происходит",
      "Ответы кэшируются и отдаются по stale-while-revalidate вокруг 60-секундного окна свежести",
      "Маршрут пререндерится один раз во время сборки и никогда не меняется",
      "Запросы после 60 секунд получают 404 до повторного развёртывания"
    ],
    "correctIndex": 1,
    "explanation": "swr кэширует ответ на настроенный максимальный возраст. После этого окна устаревший ответ может отдаваться, пока следующее поколение ревалидирует в фоне.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\n// конфигурация i18n: локали en (по умолчанию) и fr, стратегия 'prefix_except_default'\n// активна французская локаль. Шаблон рендерит\n<NuxtLink :to=\"localePath('/about')\">About</NuxtLink>\n```\n\nКуда указывает ссылка?",
    "options": [
      "\"/about\" без какого-либо префикса локали",
      "\"/en/about\" в локали по умолчанию",
      "\"/fr/about\" — путь about, локализованный для активной французской локали",
      "\"about\" как переведённая строка, а не путь"
    ],
    "correctIndex": 2,
    "explanation": "localePath разрешает путь для активной локали при настроенной стратегии. При активной французской и prefix_except_default ссылка на страницу about использует префикс /fr.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\n// modules/ferry-badge/index.ts\nsetup() { addComponentsDir({ path: resolve('./runtime/components') }) }\n// runtime/components/FerryBadge.vue существует в модуле\n\n// app/pages/index.vue использует <FerryBadge /> без импорта\n```\n\nЧто происходит на странице?",
    "options": [
      "Nuxt завершается ошибкой, поскольку компоненты модуля нужно импортировать из npm-пакетов",
      "FerryBadge рендерится в браузере как текст неизвестного элемента",
      "Компонент рассматривается как серверный маршрут и возвращает JSON",
      "FerryBadge разрешается как авторегистрируемый компонент, внесённый модулем"
    ],
    "correctIndex": 3,
    "explanation": "Модули могут вносить каталоги компонентов во время настройки. После регистрации компоненты рантайма модуля автоимпортируются в шаблонах так же, как локально сканируемые.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  }
];
