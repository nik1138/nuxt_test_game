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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Какая пара лучше всего описывает две половины универсального приложения Nuxt?",
    "options": [
      "Приложение Vue, отрисовываемое в браузере, плюс отдельный серверный движок Nuxt",
      "Клиент на React плюс бэкенд на PHP",
      "Статическая оболочка HTML плюс только база данных",
      "Мобильное приложение плюс десктопная оболочка"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt объединяет клиентское приложение Vue с Nitro, потому что универсальному рендерингу нужен согласованный рендеринг на сервере и на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Почему принцип «соглашения важнее конфигурации» важен при старте проекта Nuxt?",
    "options": [
      "Он устраняет необходимость в TypeScript",
      "Одни только расположения файлов могут создавать маршруты и общий код без ручного связывания",
      "Он делает каждую страницу статической",
      "Он заменяет компоненты Vue"
    ],
    "correctIndex": 1,
    "explanation": "Известные папки позволяют Nuxt выводить маршруты и импорты, потому что предсказуемая структура убирает повторяющуюся настройку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "В чём основная ценность Nuxt помимо самого Vue?",
    "options": [
      "Только генерация CSS",
      "Замена HTML",
      "Маршрутизация, варианты рендеринга и серверные возможности, интегрированные с Vue",
      "Только модульное тестирование"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt добавляет вокруг Vue системы уровня приложения, потому что страницы, данные и серверные маршруты должны согласованно работать вместе.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Какое утверждение о знании Vue в кодовой базе Nuxt верно?",
    "options": [
      "Vue применяется только к макетам",
      "Vue отбрасывается после создания каркаса",
      "Только серверные файлы используют Vue",
      "Компоненты и реактивность Vue остаются основой внутри страниц Nuxt"
    ],
    "correctIndex": 3,
    "explanation": "Страницы и компоненты Nuxt — это Vue SFC, поэтому навыки Vue переносятся: Nuxt строится на этой модели компонентов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "components"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Почему Nuxt поставляет серверный движок, а не только инструмент сборки?",
    "options": [
      "Чтобы хранить файлы CSS",
      "Для API, мидлвара и обработчиков SSR нужен серверный код времени выполнения",
      "Чтобы заменить браузер",
      "Чтобы компилировать только шаблоны Vue"
    ],
    "correctIndex": 0,
    "explanation": "Nitro выполняет маршруты и обработчики во время запроса, потому что динамические приложения не могут отдавать каждый ответ как статический файл.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Какая характеристика проекта лучше всего подходит Nuxt?",
    "options": [
      "Макрос для табличного редактора",
      "Веб-приложение Vue на полном стеке, которому нужны маршрутизация и серверные эндпоинты",
      "Нативное приложение только для iOS без веб-вывода",
      "Страница с логотипом только на CSS"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt нацелен на веб-приложения, потому что его возможности маршрутизации, SSR и Nitro рассчитаны на страницы и API, доставляемые в браузер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Что команда получает в первую очередь при переходе с обычного Vue SPA на Nuxt?",
    "options": [
      "Удаление JavaScript",
      "Автоматическое проектирование базы данных",
      "Маршрутизацию на основе файлов и варианты SSR без замены компонентов",
      "Нативную мобильную упаковку"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt оборачивает Vue, а не заменяет его, поэтому привычное мышление компонентами сохраняется, а маршрутизация и рендеринг получают соглашения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Чем nuxi CLI в основном управляет в жизненном цикле проекта Nuxt?",
    "options": [
      "Развёртыванием записей DNS",
      "Редактированием изображений",
      "Резервным копированием баз данных",
      "Созданием, разработкой, сборкой и генерацией приложения"
    ],
    "correctIndex": 3,
    "explanation": "nuxi охватывает команды проекта, потому что создание каркаса, серверы разработки и производственные сборки — это разные этапы жизненного цикла.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Почему обновления Nuxt иногда существенны для зрелого приложения?",
    "options": [
      "Соглашения и генерируемая структура меняются между мажорными версиями",
      "Компоненты Vue приходится переписывать на другом языке",
      "Все маршруты становятся статическими",
      "Node перестаёт поддерживаться"
    ],
    "correctIndex": 0,
    "explanation": "Мажорные выпуски могут менять значения по умолчанию и API, потому что соглашения фреймворка входят в состав того, что приходится обновлять.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Какое описание отличает Nuxt от чистой связки Vite и Vue?",
    "options": [
      "Vite вместе с Vue не может использовать компоненты",
      "Nuxt добавляет встроенные маршрутизацию, SSR, автоимпорт и сервер Nitro",
      "Nuxt убирает необходимость в этапе сборки в производственной среде",
      "Чистый Vue не имеет реактивности"
    ],
    "correctIndex": 1,
    "explanation": "Отличие в интеграции, потому что чистый Vue оставляет маршрутизацию, SSR и серверную работу на сборку разработчиком.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "rendering-modes"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Почему Nuxt 4 по умолчанию размещает код приложения в app/?",
    "options": [
      "Потому что этого требует Vue",
      "Чтобы отделить исходный код от конфигурации в корне проекта и серверных папок",
      "Чтобы скрыть страницы от маршрутизации",
      "Чтобы хранить вывод сборки"
    ],
    "correctIndex": 1,
    "explanation": "Папка app ограничивает код браузера, потому что конфигурация, сервер и публичные ресурсы имеют разные роли на уровне корня.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Чем отличаются assets/ и public/ для файла CSS?",
    "options": [
      "Файлы public/ компилируются Vue",
      "assets/ отдаётся по корневым URL",
      "public/ копируется дословно, assets/ обрабатывается сборщиком",
      "Файлы assets/ нельзя импортировать"
    ],
    "correctIndex": 2,
    "explanation": "Ресурсы, обработанные сборщиком, могут преобразовываться и получать хеш, тогда как публичные файлы минуют обработку, потому что копируются как есть.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Где обычно находятся локальные переиспользуемые расширения проекта и слои?",
    "options": [
      "Только в кеше браузера",
      "Только внутри node_modules",
      "Внутри public/ как статические файлы",
      "В папке layers/ верхнего уровня, на которую ссылается конфигурация"
    ],
    "correctIndex": 3,
    "explanation": "Слои — это единицы уровня проекта, поэтому они лежат рядом с кодом приложения: конфигурация проекта расширяется ими во время сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Что относится к корню проекта, а не к app/?",
    "options": [
      "nuxt.config.ts, package.json и папка server/",
      "Компоненты страниц",
      "Компоненты макетов",
      "Композаблы, используемые страницами"
    ],
    "correctIndex": 0,
    "explanation": "Файлы в корне настраивают весь проект и сервер, а app/ хранит исходный код клиентского приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Почему сгенерированные файлы в .nuxt нельзя редактировать вручную?",
    "options": [
      "Они содержат производственные секреты",
      "Они пересоздаются при prepare и запусках dev",
      "Они отдаются как публичные ресурсы",
      "Они заменяют nuxt.config.ts"
    ],
    "correctIndex": 1,
    "explanation": "Сгенерированные объявления перестраиваются Nuxt, поэтому ручные правки исчезают: этой папкой владеет генератор.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Как связаны .nuxt и .output?",
    "options": [
      "Обе папки взаимозаменяемы и являются исходными",
      ".output хранит исходные страницы, .nuxt хранит развёрнутый HTML",
      ".nuxt хранит артефакты разработки и типов, .output хранит производственную сборку",
      ".nuxt — это точка входа производственного сервера"
    ],
    "correctIndex": 2,
    "explanation": "Артефакты разработки и развёртываемый вывод служат разным этапам, потому что именно .output запускает производственный хостинг.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Какая папка хранит код, общий для app и server?",
    "options": [
      ".output/",
      "public/",
      "app/pages/",
      "shared/"
    ],
    "correctIndex": 3,
    "explanation": "shared/ существует для типов и утилит, пригодных для обеих сторон, потому что ни app/, ни server/ по отдельности не подходят для обеих.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Почему app/app.config.ts находится внутри app/, а не в корне?",
    "options": [
      "Это обращённая к среде выполнения конфигурация приложения, которую читает приложение Vue",
      "Чтобы скрыть её от TypeScript",
      "Потому что серверные обработчики должны её импортировать",
      "Чтобы сделать её публичным ресурсом"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация приложения формирует темы и настройки для компонентов, поэтому она лежит вместе с исходным кодом приложения: компоненты её используют.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Что происходит с файлом, добавленным в public/img/logo.png?",
    "options": [
      "Он становится компонентом Vue",
      "Он отдаётся по /img/logo.png без обработки сборщиком",
      "Он автоматически импортируется как композабл",
      "Он появляется только в разработке"
    ],
    "correctIndex": 1,
    "explanation": "Публичные файлы напрямую соответствуют корневым URL, потому что Nuxt копирует дерево public дословно в вывод.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Почему серверный код держат вне app/?",
    "options": [
      "Серверные файлы должны быть CSS",
      "Код приложения не может импортировать Vue",
      "Серверные обработчики выполняются в Nitro/Node, а не в браузерном бандле",
      "Страницы не могут вызывать API"
    ],
    "correctIndex": 2,
    "explanation": "Разделение серверного кода не даёт коду, рассчитанному только на Node, попасть в клиентский граф, потому что эти две среды выполнения различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Когда nuxt.config.ts выполняется в жизненном цикле проекта Nuxt?",
    "options": [
      "Только внутри серверных обработчиков",
      "При каждом клике на странице",
      "При запуске сервера разработки и во время сборки, но не в браузере",
      "После развёртывания браузером"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация формирует саму сборку, поэтому Nuxt читает её до сборки бандла: код страницы не может перезапускать её на каждый запрос.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Почему порядок модулей в массиве modules может иметь значение?",
    "options": [
      "Модули выполняются в браузере в указанном порядке",
      "Порядок алфавитный по имени пакета",
      "Загружается только первый модуль",
      "Более поздние модули могут опираться на хуки и регистрации более ранних"
    ],
    "correctIndex": 3,
    "explanation": "Модули регистрируют хуки во время настройки, поэтому порядок меняет то, какие более ранние регистрации доступны более поздним модулям.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Какую роль играет app.head по сравнению с useHead в компоненте?",
    "options": [
      "app.head задаёт глобальные теги head по умолчанию, useHead переопределяет их для каждой страницы",
      "app.head работает только в продакшене",
      "useHead полностью заменяет nuxt.config",
      "app.head задаёт тела HTTP-ответов"
    ],
    "correctIndex": 0,
    "explanation": "Глобальные значения по умолчанию живут в конфигурации, а компоненты уточняют их, потому что useHead ограничен деревом отрисовываемых компонентов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Для чего используется ключ vite в nuxt.config?",
    "options": [
      "Для стилизации страниц с помощью переменных CSS",
      "Для настройки конфигурации лежащего в основе сборщика Vite",
      "Для определения серверных маршрутов",
      "Для задания секретов времени выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt передаёт сборку Vite, поэтому ключ vite пробрасывает параметры: сам Nuxt не занимается сборкой.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Что позволяет определить опция alias?",
    "options": [
      "Публичные значения времени выполнения",
      "Защитники маршрутов для страниц",
      "Пользовательские псевдонимы путей для импортов сверх значений по умолчанию",
      "TTL кеша для маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Псевдонимы сокращают пути импорта, поэтому их определение в конфигурации делает их доступными во всей сборке: разрешение происходит централизованно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Какая настройка управляет портом сервера разработки?",
    "options": [
      "runtimeConfig.public.port",
      "app.baseURL",
      "nitro.prerender",
      "devServer.port"
    ],
    "correctIndex": 3,
    "explanation": "Опции devServer настраивают локальный сервер, потому что порт относится к разработке, а не к настройке развёрнутого маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Почему к флагам experimental.* относятся осторожно?",
    "options": [
      "Они могут измениться или быть удалены до стабилизации",
      "Они отключают TypeScript",
      "Они влияют только на CSS",
      "Они требуют статического пресета"
    ],
    "correctIndex": 0,
    "explanation": "Экспериментальные API не дают гарантий стабильности, поэтому производственный код зависит от них на свой риск: поведение может измениться.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Что включает typescript.typeCheck в проекте Nuxt?",
    "options": [
      "Автоматическое преобразование файлов JS в TS",
      "Проверку типов во время сборки или разработки в соответствии с конфигурацией",
      "Удаление сгенерированных типов",
      "Проверку props во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Она подключает средство проверки типов в рабочий процесс, потому что сгенерированные типы приложения нужно сверять с кодом проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Чем headers в routeRules отличаются от метаданных страницы?",
    "options": [
      "Проверяет параметры маршрута",
      "Отрисовывает видимый баннер",
      "Задаёт заголовки ответа из серверной конфигурации для подходящих маршрутов",
      "Определяет макет"
    ],
    "correctIndex": 2,
    "explanation": "Правила маршрутов применяет сервер, поэтому заголовки задаются до ответа: это конфигурация уровня маршрутизатора.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "server-routes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Что настраивает опция dir?",
    "options": [
      "Заголовки кеша HTTP",
      "Только имя папки вывода",
      "Порядок файлов CSS",
      "Расположения, отличные от стандартных, например папки app и modules"
    ],
    "correctIndex": 3,
    "explanation": "Соглашения о каталогах можно переместить, поэтому переопределения dir позволяют большим проектам соответствовать своей структуре: Nuxt читает папки из конфигурации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "В чём главное преимущество runtimeConfig перед значениями, зашитыми в nuxt.config?",
    "options": [
      "Они полностью заменяют файлы .env",
      "Они автоматически шифруются",
      "Они существуют только в браузере",
      "Значения можно менять при каждом развёртывании без пересборки"
    ],
    "correctIndex": 3,
    "explanation": "Значения времени выполнения читаются при запуске сервера, поэтому одна сборка обслуживает много окружений: значения поставляет развёртывание.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Где оказываются публичные значения runtimeConfig в SSR-ответе?",
    "options": [
      "Сериализуются в полезную нагрузку, отправляемую в браузер",
      "Только в логах сервера",
      "Только в папке .nuxt",
      "Как тела HTTP-ответов"
    ],
    "correctIndex": 0,
    "explanation": "Публичная конфигурация должна попасть на клиент, поэтому Nuxt сериализует её в полезную нагрузку: гидратации нужны те же значения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "payload-extraction"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Почему приватные ключи runtimeConfig вообще нужно объявлять в nuxt.config?",
    "options": [
      "Чтобы опубликовать их в браузер",
      "Чтобы переопределениям из окружения было на что отображаться — на типизированную, известную структуру",
      "Чтобы хранить их в CSS",
      "Чтобы сделать их пререндеренными"
    ],
    "correctIndex": 1,
    "explanation": "Объявленные ключи задают форму конфигурации: переопределения из окружения сопоставляются с этой структурой при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Что делает useRuntimeConfig(event) внутри серверного обработчика?",
    "options": [
      "Записывает значения в полезную нагрузку",
      "Забирает конфигурацию с клиента",
      "Читает конфигурацию в области текущего события запроса",
      "Возвращает только публичные ключи"
    ],
    "correctIndex": 2,
    "explanation": "Передача event даёт доступ в области запроса: обработчики Nitro работают по запросу, а не в дереве компонентов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Чем runtimeConfig отличается от app.config.ts по моменту применения?",
    "options": [
      "Оба только для продакшена",
      "app.config меняется от запроса к запросу",
      "runtimeConfig работает только в CSS",
      "runtimeConfig может меняться при запуске сервера, а app.config фиксируется при сборке"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация приложения собирается вместе с приложением, а конфигурация времени выполнения внедряется сервером, поэтому только последняя меняется при развёртывании.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Почему публичный базовый URL API стоит держать в runtimeConfig.public, а не в константе?",
    "options": [
      "Тестовое и боевое окружения могут указывать на разные хосты из одной сборки",
      "Константы нельзя импортировать",
      "Публичные значения скрыты от пользователей",
      "Это само по себе включает SSR"
    ],
    "correctIndex": 0,
    "explanation": "Окружения различаются хостом, поэтому внедрение во время выполнения избавляет от пересборки: один и тот же артефакт читает базовый адрес при каждом развёртывании.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Что произойдёт, если браузерный код прочитает приватный ключ runtimeConfig?",
    "options": [
      "Он покажет серверный секрет",
      "На клиенте он undefined, потому что сериализуются только публичные ключи",
      "Это вызовет автоматическое перенаправление",
      "Он лениво загружается из API"
    ],
    "correctIndex": 1,
    "explanation": "Приватные ключи никогда не покидают сервер, поэтому на клиенте ничего не будет: сериализация покрывает только публичную ветку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Какая ветка runtimeConfig безопасна для фича-флагов, отображаемых в интерфейсе?",
    "options": [
      "process.env на странице",
      "Приватный ключ верхнего уровня",
      "public, потому что флаги по определению должны доходить до браузера",
      "Значение в .output"
    ],
    "correctIndex": 2,
    "explanation": "Всё, что отрисовывается в интерфейсе, доставляется на клиент, поэтому флагам место в public: безопасно спрятать их негде.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Зачем задавать разумные значения по умолчанию для ключей runtimeConfig в nuxt.config?",
    "options": [
      "Значения по умолчанию делают ключи публичными",
      "Значения по умолчанию поставляются только в .output",
      "Значения по умолчанию шифруют секреты",
      "Локальная разработка работает без файлов окружения, а развёртывания их переопределяют"
    ],
    "correctIndex": 3,
    "explanation": "Значения по умолчанию дают рабочую основу: при развёртывании переопределения ложатся поверх, а не заменяют всю форму целиком.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "В чём риск хранить URL базы данных в runtimeConfig.public?",
    "options": [
      "Он сериализуется каждому посетителю",
      "Это замедляет гидратацию",
      "Это ломает маршрутизацию",
      "Он пререндерится"
    ],
    "correctIndex": 0,
    "explanation": "Публичная конфигурация отправляется в браузеры, поэтому строки подключения там утекают: сериализация задумана именно так.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "О чём говорит префикс NUXT_ в имени переменной окружения?",
    "options": [
      "Он адресован переопределениям runtimeConfig в Nuxt",
      "Он помечает CSS-переменную",
      "Он включает пререндеринг",
      "Это флаг сборки только для Vite"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt отображает имена с префиксом NUXT_ на runtimeConfig, поэтому префикс и есть правило маршрутизации для переопределений.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Как вложенные ключи runtimeConfig представляются в именах переменных окружения?",
    "options": [
      "Через точки в имени",
      "Через подчёркивания, разделяющие каждый уровень вложенности",
      "Через JSON в значении",
      "Их нельзя переопределить"
    ],
    "correctIndex": 1,
    "explanation": "Подчёркивания кодируют вложенность: имена переменных окружения не могут содержать точки, поэтому каждый уровень становится сегментом.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Почему для конфигурации приложения лучше runtimeConfig, а не import.meta.env?",
    "options": [
      "runtimeConfig работает только в CSS",
      "import.meta.env всегда секретен",
      "Изменения при развёртывании не требуют пересборки, а типы следуют за конфигурацией",
      "Переменные окружения Vite повсюду устарели"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурацию времени выполнения сервер читает при каждом развёртывании, а окружение Vite зашивается при сборке, поэтому изменения на тестовом стенде дешевле с первой.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "В чём главный риск публичной переменной окружения в стиле VITE_, хранящей токен?",
    "options": [
      "Токены должны быть числовыми",
      "Это ломает SSR",
      "Она хранится только в .nuxt",
      "Значения времени сборки встраиваются в клиентские ресурсы, которые может прочитать кто угодно"
    ],
    "correctIndex": 3,
    "explanation": "Значения, собранные в клиентский бандл, отправляются в браузеры, поэтому встроенный туда секрет раскрывается: каждый посетитель скачивает бандл.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Как переопределения из окружения Nuxt соотносятся со значениями по умолчанию из nuxt.config?",
    "options": [
      "Значения окружения побеждают объявленные значения по умолчанию во время выполнения",
      "Значения по умолчанию всегда побеждают",
      "Они объединяются конкатенацией массивов",
      "Окружение применяется только при сборке"
    ],
    "correctIndex": 0,
    "explanation": "Окружение развёртывания говорит последнее слово, поэтому переопределения заменяют значения по умолчанию: они приходят после загрузки конфигурации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Почему в репозитории держат .env.example, а .env исключают?",
    "options": [
      "Он загружается как боевая конфигурация",
      "Он документирует имена переменных без настоящих секретов",
      "Он шифрует настоящий файл",
      "Он заменяет runtimeConfig"
    ],
    "correctIndex": 1,
    "explanation": "Коллегам нужна форма без учётных данных, поэтому файл-пример документирует имена: настоящие значения не попадают в систему контроля версий.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Что публичная переменная окружения гарантирует насчёт видимости?",
    "options": [
      "Она никогда не попадает в HTML",
      "Она шифруется при хранении",
      "Её значение предназначено браузеру и может сериализоваться",
      "Она применима только к CSS"
    ],
    "correctIndex": 2,
    "explanation": "Значения NUXT_PUBLIC_ доставляются на клиент, поэтому по замыслу к ним нужно относиться как к публикуемым данным.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Какое значение место в серверной переменной окружения, а не в клиентской?",
    "options": [
      "Фича-флаг, отображаемый в интерфейсе",
      "Публичный заголовок сайта",
      "Базовый путь API, показываемый в ссылках",
      "Пароль базы данных"
    ],
    "correctIndex": 3,
    "explanation": "Учётные данные никогда не должны сериализоваться в браузеры, поэтому они остаются только на сервере: публичные каналы доступны посетителям на чтение.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Зачем перезапускать сервер Nuxt на Node после изменения переменных окружения во время работы?",
    "options": [
      "RuntimeConfig читается при запуске, а не с диска на каждый запрос",
      "Файлы окружения перечитываются при каждом клике",
      "Перезапуск пересобирает приложение",
      "Публичная конфигурация кэшируется в куки"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация загружается один раз при запуске, поэтому новые значения вступают в силу только после перезапуска: окружение не перечитывается на каждый запрос.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Зачем брать значение в .env-файле в кавычки?",
    "options": [
      "Чтобы зашифровать его",
      "Чтобы сохранить пробелы или спецсимволы в значении",
      "Чтобы сделать его публичным",
      "Чтобы пререндерить его"
    ],
    "correctIndex": 1,
    "explanation": "Кавычки защищают буквальное содержимое, поэтому значения с пробелами переживают разбор: иначе загрузчик обрезал бы или разделил их.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Какой механизм подставляет недостающий импорт, когда страница вызывает композабл без него?",
    "options": [
      "Загрузка файла во время выполнения",
      "Сканирование известных папок и пресетов Unimport при сборке",
      "Vue Router",
      "Только загрузчик модулей браузера"
    ],
    "correctIndex": 1,
    "explanation": "Сканирование при сборке генерирует импорты, поэтому вызов разрешается: Nuxt регистрирует экспорты до сборки бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Откуда TypeScript узнаёт об автоимпортированных именах?",
    "options": [
      "Из текста файла nuxt.config",
      "Только из типов package.json",
      "Из сгенерированных файлов деклараций в .nuxt",
      "Из app.vue"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные типы описывают глобальные сущности, поэтому редактор их разрешает: декларации в .nuxt отражают результат сканирования.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Какой риск возникает, когда две просканированные папки экспортируют одноимённые сущности?",
    "options": [
      "Проверка типов отключается",
      "Файлы объединяются автоматически",
      "Импорты становятся необязательными",
      "Коллизии имён могут перекрывать или конфликтовать при разрешении"
    ],
    "correctIndex": 3,
    "explanation": "Один идентификатор может связываться только с одним экспортом, поэтому дублирующиеся имена создают неоднозначность, которую сканер должен разрешить или о которой должен предупредить.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Как вложенные папки внутри composables/ влияют на автоимпортированные имена?",
    "options": [
      "Экспорты всё равно находятся при сканировании дерева",
      "Сканируется только верхняя папка",
      "Вложенные файлы становятся маршрутами",
      "Их всегда нужно регистрировать вручную"
    ],
    "correctIndex": 0,
    "explanation": "Сканирование рекурсивно заходит в подпапки, поэтому глубина не скрывает экспорты: обходится всё дерево composables.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Что требуется при отключении автоимпортов (imports.autoImport false)?",
    "options": [
      "Никакого Vue вообще",
      "Явные импорты для хелперов вроде ref и useState",
      "Страницы только в .js",
      "Исчезновение серверных маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Отключение трансформации убирает неявные привязки, поэтому код должен импортировать имена: их больше ничто не внедряет.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Почему явный импорт того же символа остаётся допустимым?",
    "options": [
      "Он создаёт вторую копию Vue",
      "Nuxt удаляет явные импорты",
      "Явная привязка имеет приоритет и указывает на тот же модуль",
      "Он отключает сканирование"
    ],
    "correctIndex": 2,
    "explanation": "Явный импорт разрешает тот же экспорт, поэтому поведение не меняется: оба указывают на один источник.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Чем автоимпорт имён компонентов отличается от композаблов?",
    "options": [
      "Обоим нужен только script setup",
      "Компоненты нужно регистрировать в app.vue",
      "Композаблы рендерят разметку",
      "Компоненты разрешаются по имени в PascalCase в шаблонах, а композаблы — это JS-функции"
    ],
    "correctIndex": 3,
    "explanation": "Использование в шаблоне не требует импорта, поэтому Nuxt сопоставляет теги файлам: компоненты разрешаются по имени.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что позволяет вызывать хелперы из server/utils в обработчиках без импортов?",
    "options": [
      "Автоимпорты Nitro из server/utils",
      "Сканирование шаблонов Vue",
      "Метаданные страницы",
      "Регистрация в CSS"
    ],
    "correctIndex": 0,
    "explanation": "Nitro сканирует серверные утилиты так же, как приложение сканирует композаблы, поэтому обработчики находят хелперы: серверный пресет их регистрирует.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nitro"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Зачем запускать nuxi prepare после добавления композабла для поддержки в редакторе?",
    "options": [
      "Он пересобирает CSS",
      "Он перегенерирует типы в .nuxt, чтобы редактор распознал новую глобальную сущность",
      "Он запускает продакшен",
      "Он регистрирует маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Редакторы читают сгенерированные декларации, поэтому prepare их обновляет: результаты сканирования лежат в .nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Для чего нужен виртуальный модуль #imports?",
    "options": [
      "Для определения маршрутов",
      "Для загрузки CSS",
      "Для явного импорта автоимпортированных хелперов из одного источника",
      "Для хранения секретов"
    ],
    "correctIndex": 2,
    "explanation": "Это запасной выход для ясности или для контекстов вне сканирования, поэтому импорт из него даёт те же хелперы, что внедрил бы Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Почему Nuxt генерирует части tsconfig, а не поставляет один фиксированный файл?",
    "options": [
      "Чтобы отключить строгий режим",
      "Чтобы скрыть конфигурацию от пользователей",
      "Сгенерированные пути и настройки модулей должны соответствовать реальному проекту",
      "Потому что TypeScript запрещает один файл"
    ],
    "correctIndex": 2,
    "explanation": "Алиасы, модули и слои различаются от проекта к проекту, поэтому сгенерированная конфигурация адаптируется: один статический файл не может знать об этих выборах.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Что даёт script setup lang=\"ts\" для пропсов в SFC?",
    "options": [
      "Типизацию CSS",
      "Валидацию пропсов только во время выполнения",
      "Автоматическое преобразование в JS",
      "defineProps только на уровне типов с выводом в местах использования"
    ],
    "correctIndex": 3,
    "explanation": "Пропсы, типизированные только на уровне типов, проверяются статически, поэтому вызывающий код получает ошибки: компилятор знает объявленную форму.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Что меняет маркер необязательного пропса (?) для вызывающего кода?",
    "options": [
      "Пропс можно не передавать, а его тип включает поведение undefined",
      "Пропс становится маршрутом",
      "Его нужно передавать как строку",
      "Он всегда обязателен"
    ],
    "correctIndex": 0,
    "explanation": "Необязательность расширяет принимаемый ввод, поэтому пропуск компилируется: объявленный тип допускает отсутствие.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Почему useFetch типизируют дженериком, как в useFetch<T>?",
    "options": [
      "Это меняет URL",
      "data получает T, поэтому шаблон и код безопасно используют форму полезной нагрузки",
      "Это отключает данные SSR",
      "Это кэширует по типу"
    ],
    "correctIndex": 1,
    "explanation": "Дженерик проникает в возвращаемые refs, поэтому последующий код проверяется: data несёт объявленный тип.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Что проверяет satisfies, чего не проверяет обычное утверждение типа?",
    "options": [
      "Он подавляет все ошибки",
      "Он преобразует во время выполнения",
      "Что значение соответствует типу, сохраняя выведенный литеральный тип",
      "Он рендерит значение"
    ],
    "correctIndex": 2,
    "explanation": "satisfies проверяет без расширения типа, поэтому литералы остаются точными: проверка и вывод типа остаются раздельными.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Почему расширяют интерфейсы nuxt/schema для runtimeConfig?",
    "options": [
      "Чтобы определить маршруты",
      "Чтобы сделать ключи публичными",
      "Чтобы хранить CSS",
      "Чтобы дать ключам конфигурации точные типы сверх выведенных значений по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Расширение модуля дополняет сгенерированные интерфейсы, поэтому чтения получают объявленные типы: вывод из значений по умолчанию может быть слишком свободным.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Что нужно псевдонимам путей (~ и @) в tsconfig для поддержки в редакторе?",
    "options": [
      "paths, соответствующие реальным расположениям приложения",
      "Только алиасы времени выполнения",
      "Пресет сервера",
      "Никакой конфигурации вообще"
    ],
    "correctIndex": 0,
    "explanation": "Редакторы разрешают импорты через paths в tsconfig, поэтому они должны повторять алиасы сборки: иначе навигация и проверка расходятся.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "nuxt-config"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Почему файлы .vue проверяются отдельно от обычных файлов .ts?",
    "options": [
      "Файлы Vue не могут содержать типы",
      "Блокам script в SFC нужна проверка с учётом Vue, чтобы валидировать шаблоны и пропсы",
      "tsc обрабатывает SFC нативно",
      "Проверки косметические"
    ],
    "correctIndex": 1,
    "explanation": "Инструменты Vue извлекают скрипты из SFC вместе с контекстом шаблона, поэтому ошибки пропсов и шаблонов всплывают: проверяющий понимает компоненты.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "В чём польза строгого режима в сгенерированном tsconfig?",
    "options": [
      "Он удаляет все дженерики",
      "Сборки становятся только медленнее",
      "Проверяются null и undefined, что ловит ошибки отсутствующих данных раньше",
      "Он отключает автоимпорты"
    ],
    "correctIndex": 2,
    "explanation": "Строгие флаги выявляют небезопасный доступ, поэтому ошибки появляются во время компиляции: значения, которые могут быть undefined, больше не допускаются молча.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Почему параметры маршрута из useRoute следует рассматривать как строки?",
    "options": [
      "Типизированные маршруты убирают эту необходимость",
      "Nuxt автоматически разбирает числа",
      "Параметры всегда объекты",
      "Сегменты URL — это строки, преобразование остаётся выбором разработчика"
    ],
    "correctIndex": 3,
    "explanation": "Маршрутизатор передаёт текстовые сегменты, поэтому для арифметики нужно явное преобразование: семантика строки плюс числа отличается.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Что решает, отрендерит ли DevOnly содержимое своего слота?",
    "options": [
      "Включён ли JS",
      "Достаточно ли широкий вьюпорт",
      "Вошёл ли пользователь в систему",
      "Работает ли приложение в режиме разработки"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly управляется окружением разработки, поэтому в продакшен-сборках содержимое опускается: проверка по сути выполняется во время компиляции.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Почему для отладочной панели в шаблонах предпочитают DevOnly обычному v-if?",
    "options": [
      "Он держит отладочную разметку вне продакшен-рендера без ручных флагов",
      "Он шифрует панель",
      "Он делает панель статической",
      "Он автоматически загружается лениво"
    ],
    "correctIndex": 0,
    "explanation": "Компонент декларативно воплощает проверку на режим разработки, поэтому шаблоны остаются чистыми: условие выражается один раз средствами Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Чем DevOnly отличается от ClientOnly?",
    "options": [
      "Оба идентичны",
      "DevOnly зависит от режима разработки, а ClientOnly — от клиентского рендеринга",
      "ClientOnly зависит от продакшена",
      "DevOnly рендерит только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Эти две обёртки отвечают на разные вопросы, поэтому важно выбрать правильно: контент только для разработки всё равно может рендериться через SSR в режиме разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что происходит с кодом побочных эффектов внутри компонента, обёрнутого только в DevOnly, в продакшене?",
    "options": [
      "Он выполняется дважды",
      "Он выполняется при каждом запросе",
      "Это поддерево не рендерится в продакшене",
      "Он предрендерится"
    ],
    "correctIndex": 2,
    "explanation": "Неотрендеренное поддерево слота никогда не монтируется, поэтому его setup не выполняется в продакшене: Vue создаёт экземпляры только для отрендеренных ветвей.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Когда import.meta.dev всё ещё полезен, несмотря на существование DevOnly?",
    "options": [
      "Для продакшен-аналитики",
      "Для скрытия любой разметки",
      "Для замены ClientOnly",
      "Для условной логики в скриптах, а не в блоках шаблона"
    ],
    "correctIndex": 3,
    "explanation": "Логике в скрипте нужна булева проверка, поэтому import.meta.dev подходит: шаблоны — не единственное место, где нужно условие.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Почему DevOnly всё равно рендерит содержимое при SSR в режиме разработки?",
    "options": [
      "Рендеринг в разработке разрешён, подавляет его только продакшен",
      "SSR всегда показывает отладочный интерфейс",
      "DevOnly работает только на клиенте",
      "Он кэшируется в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Условие зависит от окружения, а не от платформы, поэтому SSR в разработке включает панель: проверка проходит в сборках для разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Что никогда не следует помещать только в DevOnly, рассчитывая на защиту?",
    "options": [
      "Метку времени сборки",
      "Настоящие секреты или механизмы безопасности: безопасность продакшена не должна от него зависеть",
      "Отладочную кнопку",
      "Диагностику в консоли"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly — это вспомогательное средство рендеринга, а не граница безопасности, поэтому полагаться на него для защиты небезопасно: скрытие интерфейса не является авторизацией.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Какой слот рендерит DevOnly?",
    "options": [
      "Только текстовые узлы",
      "Именованный резервный слот",
      "Содержимое своего слота по умолчанию",
      "Цель teleport"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly оборачивает содержимое слота по умолчанию, поэтому использовать его просто: вложить отладочный интерфейс внутрь тегов.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Почему обёртывание тяжёлого дерева диагностики в DevOnly может уменьшить продакшен-вывод?",
    "options": [
      "Его переносят в серверные маршруты",
      "Его кэширует CDN",
      "Он становится CSS",
      "Поддерево исключается из графа продакшен-рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Сборка может отбросить неотрендеренные ветви, поэтому продакшен-бандлы уменьшаются: мёртвый отладочный код не нужен.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Что обычно происходит с разметкой DevOnly в продакшен-HTML?",
    "options": [
      "Для этого поддерева ничего видимого не выводится",
      "Она появляется как HTML-комментарий с полной разметкой",
      "Она отправляется, но скрывается через CSS",
      "Она только предрендерится"
    ],
    "correctIndex": 0,
    "explanation": "Продакшен-рендеринг пропускает слот, поэтому посетители не получают отладочную разметку: ветвь никогда не создаётся.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Что такое универсальный рендеринг Nuxt в одном предложении?",
    "options": [
      "Одно и то же приложение сначала рендерится на сервере, затем гидрируется в браузере",
      "Страницы — это только статический HTML",
      "Браузер рендерит, а сервер только хранит файлы",
      "Каждый маршрут — отдельное приложение"
    ],
    "correctIndex": 0,
    "explanation": "Универсальный означает, что одна кодовая база выполняется в обоих местах, поэтому серверный HTML предшествует гидратации: клиент берёт на себя то же дерево.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Что объединяет гибридный рендеринг?",
    "options": [
      "Две базы данных",
      "Выбор для каждого маршрута, например SSR, SPA и предрендеринг, в одном приложении",
      "Только режимы CSS",
      "Нативные и веб-сборки"
    ],
    "correctIndex": 1,
    "explanation": "Правила маршрутов позволяют разделам отличаться, поэтому маркетинговые страницы могут рендериться через SSR, а админ-зона остаётся клиентской в рамках одного развёртывания.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Какое routeRule делает раздел предрендеренным во время сборки?",
    "options": [
      "swr на маршруте страницы",
      "ssr: false",
      "prerender: true для подходящих маршрутов",
      "runtimeConfig public"
    ],
    "correctIndex": 2,
    "explanation": "Предрендеринг запекает HTML при сборке, поэтому запросы отдают сохранённые файлы: генерация уже произошла.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Какой компромисс определяет выбор SPA-рендеринга для раздела?",
    "options": [
      "JavaScript не отправляется",
      "Больше нагрузки на CPU сервера на запрос",
      "Автоматические статические файлы",
      "Более быстрые переходы на клиенте и более простой хостинг ценой первой отрисовки и SEO"
    ],
    "correctIndex": 3,
    "explanation": "SPA переносит работу в браузер, поэтому первый HTML тоньше: контент ждёт выполнения на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Какой режим отдаёт одинаковый HTML, сгенерированный при сборке, каждому посетителю?",
    "options": [
      "Статическая генерация / предрендеринг",
      "SSR на каждый запрос",
      "Оболочка SPA только на клиенте",
      "Потоковый SSR"
    ],
    "correctIndex": 0,
    "explanation": "Один раз собранные страницы неизменяемы, поэтому каждый посетитель получает один и тот же файл: рендеринг на каждый запрос не выполняется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Почему в гибридном приложении смешивают режимы, а не выбирают один глобально?",
    "options": [
      "Смешивание отключает маршрутизацию",
      "У разных разделов разные потребности в актуальности, приватности и SEO",
      "Это убирает Nitro",
      "Это избегает гидратации везде"
    ],
    "correctIndex": 1,
    "explanation": "Публичному контенту полезны SSR или предрендеринг, а приватные инструменты выигрывают мало, поэтому правила для каждого маршрута подбирают рендеринг под потребность.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Что всё ещё выполняется на сервере в маршруте с ssr: false?",
    "options": [
      "Компоненты страницы рендерят HTML",
      "Ничего, у маршрута нет сервера",
      "Сервер, Nitro и мидлвар всё ещё отдают оболочку и API",
      "Данные запрашиваются на сервере"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false меняет рендеринг страницы, а не хостинг, поэтому сервер Nitro всё ещё отвечает: на клиент переехал только рендер Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa",
      "nitro"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Какая задача больше всего склоняет к предрендерингу раздела документации?",
    "options": [
      "Дашборды с аутентификацией",
      "Персонализация под пользователя",
      "Живые биржевые котировки",
      "Неизменный контент, который должен быть быстрым и индексируемым"
    ],
    "correctIndex": 3,
    "explanation": "Статический текст выигрывает от однократного запекания, поэтому предрендеринг подходит: контент редко меняется между посетителями.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Как предрендеренная страница с извлечением полезной нагрузки переходит на другую предрендеренную страницу?",
    "options": [
      "Клиент запрашивает файл полезной нагрузки для данных целевой страницы",
      "Она заново рендерится на сервере при каждом клике",
      "Она всегда перезагружает весь документ",
      "Она запрашивает напрямую из базы данных"
    ],
    "correctIndex": 0,
    "explanation": "Извлечённые полезные нагрузки передаются рядом с HTML, поэтому клиентская навигация загружает данные из файлов: серверный рендеринг не нужен.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Какое утверждение о выборе рендеринга и первой отрисовке точное?",
    "options": [
      "Все режимы отрисовывают одинаковый первый HTML",
      "SSR и предрендеринг помещают контент в первый HTML, а SPA ждёт JS",
      "SPA всегда отрисовывается быстрее всех",
      "Предрендеринг требует клиентского JS первым"
    ],
    "correctIndex": 1,
    "explanation": "Первая отрисовка зависит от того, где создаётся HTML, поэтому серверные режимы доставляют контент раньше в потоке байтов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "performance"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Каков правильный порядок загрузки страницы с SSR?",
    "options": [
      "Браузер рендерит, сервер гидрирует",
      "Сервер рендерит HTML и данные, браузер показывает их, затем гидрирует",
      "Сначала только данные, HTML позже",
      "Сервер сохраняет файлы, браузер рендерит первым"
    ],
    "correctIndex": 1,
    "explanation": "Вывод сервера приходит первым, поэтому браузер отображает его, а затем улучшает, ведь гидратация подключается к уже существующему DOM.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Почему SSR может установить осмысленный HTTP-статус для отсутствующего ресурса?",
    "options": [
      "Клиенты устанавливают статус после загрузки",
      "Статус всегда угадывает CDN",
      "Рендеринг происходит во время запроса, поэтому статус известен до ответа",
      "Статические хостинги его придумывают"
    ],
    "correctIndex": 2,
    "explanation": "Сервер знает результат, пока обрабатывает запрос, поэтому может ответить 404, ведь рендеринг и маршрутизация происходят в процессе.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Что улучшает потоковый SSR с Suspense?",
    "options": [
      "Маршруты API ускоряются",
      "Все данные становятся статическими",
      "JavaScript удаляется",
      "HTML оболочки может прийти раньше, чем завершатся медленные секции"
    ],
    "correctIndex": 3,
    "explanation": "Постепенная доставка отправляет первые фрагменты, поэтому первая отрисовка ждёт меньше: готовые секции приходят потоком по мере завершения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Почему код setup компонента должен быть безопасен для изоморфности в универсальных приложениях?",
    "options": [
      "Один и тот же setup выполняется на сервере и в клиенте",
      "setup выполняется только в тестах",
      "Сервер запрещает refs",
      "Клиент запрещает функции"
    ],
    "correctIndex": 0,
    "explanation": "Общий код выполняется в обеих средах, поэтому вызовы только для браузера падают на сервере, ведь среды различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Что предотвращает повторную загрузку данных, когда страница гидрирует после SSR?",
    "options": [
      "Клиент всегда запрашивает заново",
      "Сериализованные данные переиспользуются по совпадающим ключам",
      "CSS кешируется",
      "Маршруты предрендерятся"
    ],
    "correctIndex": 1,
    "explanation": "Ключи данных связывают сервер и клиент, поэтому гидратация переиспользует результаты: запрос уже выполнился во время рендеринга.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Какой суффикс плагина запускает код только при рендеринге на сервере?",
    "options": [
      "Компонент страницы",
      "Плагин .client.ts",
      "Плагин .server.ts",
      "Файл CSS"
    ],
    "correctIndex": 2,
    "explanation": "Суффиксы разделяют плагины по среде, поэтому серверные плагины выполняются при SSR: только эта сторона их загружает.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Какова цена SSR на каждый запрос при масштабировании?",
    "options": [
      "Клиенты выполняют всю работу по рендерингу",
      "Хостинг не нужен",
      "HTML замерзает навсегда",
      "Нагрузка на CPU и задержка для каждого некешированного запроса"
    ],
    "correctIndex": 3,
    "explanation": "Рендеринг на каждый запрос расходует серверные вычисления, поэтому популярным динамическим страницам нужно кеширование: каждый запрос рендерит заново.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "caching",
      "performance"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Почему SSR помогает превью ссылок в соцсетях?",
    "options": [
      "Краулеры и сервисы разворачивания ссылок получают контент и метаданные в первом HTML",
      "Превью полностью выполняют JavaScript",
      "Изображения генерируются клиентами",
      "Мета-теги необязательны"
    ],
    "correctIndex": 0,
    "explanation": "Боты превью могут не запускать приложение, поэтому серверный HTML несёт нужные теги: первый ответ уже полный.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "seo-meta"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Что такое предрендеринг по отношению к SSR?",
    "options": [
      "Клиентский рендеринг при сборке",
      "SSR, выполняемый во время сборки для выбранных маршрутов",
      "Резервная копия базы данных",
      "Минификация CSS"
    ],
    "correctIndex": 1,
    "explanation": "Предрендеринг заранее переиспользует серверный рендеринг, поэтому появляются выходные файлы: рендер перенесён в сборку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "static-generation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Какой код уместен только в onMounted в SSR-компоненте?",
    "options": [
      "Чтение useState",
      "Вычисление чистой суммы",
      "Доступ к размерам window после монтирования",
      "Возврат props"
    ],
    "correctIndex": 2,
    "explanation": "Хуки монтирования выполняются только на клиенте, поэтому доступ к window там безопасен: сервер никогда не выполняет onMounted.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Что гидратация на самом деле делает с отрендеренным сервером DOM?",
    "options": [
      "Скачивает HTML заново",
      "Удаляет и перестраивает каждый узел",
      "Прикрепляет реактивность Vue и слушатели к существующим узлам",
      "Преобразует узлы в CSS"
    ],
    "correctIndex": 2,
    "explanation": "Гидратация улучшает существующую разметку, поэтому интерактивность добавляется без замены DOM: клиент перенимает серверное дерево.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Почему в некоторых случаях то же взаимодействие работает до завершения гидратации?",
    "options": [
      "Сервер обрабатывает клики",
      "В HTML уже есть слушатели",
      "CSS обрабатывает клики",
      "Повтор событий и прогрессивное улучшение различаются, но полная интерактивность обычно ждёт гидратации"
    ],
    "correctIndex": 3,
    "explanation": "Статический HTML отображает контент, но слушатели Vue подключаются во время гидратации, поэтому элементы управления становятся полностью интерактивными после этого шага.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Какой источник несовпадений вызван форматированием локали?",
    "options": [
      "Сервер форматирует дату в одной локали, клиент в другой",
      "Отсутствующее изображение",
      "Медленный CSS",
      "Большой бандл"
    ],
    "correctIndex": 0,
    "explanation": "Разные значения локали по умолчанию дают разный текст, поэтому гидратация сравнивает несхожие строки: форматирование выполнялось в двух средах.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Почему генерация UUID в setup без useState грозит несовпадением?",
    "options": [
      "UUID недопустимы в HTML",
      "Клиент создаёт другой id, чем отрендерил сервер",
      "Id не могут появляться в шаблонах",
      "Vue запрещает случайность"
    ],
    "correctIndex": 1,
    "explanation": "Каждая сторона генерирует независимо, поэтому атрибуты различаются: общее состояние не переносит серверное значение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Для чего нужно резервное содержимое ClientOnly?",
    "options": [
      "Интерфейс ошибок продакшена",
      "Серверный текст для SEO",
      "Заглушка, показываемая до монтирования клиентского поддерева",
      "Стили CSS для печати"
    ],
    "correctIndex": 2,
    "explanation": "Резервное содержимое заполняет промежуток до монтирования, поэтому пользователи видят загрузку: настоящий виджет существует только на клиенте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Почему ветвление по localStorage в setup опасно для гидратации?",
    "options": [
      "setup не может использовать хранилища",
      "Хранилище зашифровано",
      "Оно всегда пустое",
      "Сервер не может его прочитать, поэтому первая клиентская отрисовка может отличаться от серверного HTML"
    ],
    "correctIndex": 3,
    "explanation": "Серверной ветви не хватает сохранённого значения, поэтому разметка расходится: одна сторона отрендерила без данных, которые есть у другой.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Что происходит в режиме разработки при обнаружении серьёзного несовпадения гидратации?",
    "options": [
      "Vue предупреждает и может пропатчить или перерендерить затронутое дерево",
      "Сервер перезапускается",
      "Страница становится статической",
      "Маршрутизация отключается"
    ],
    "correctIndex": 0,
    "explanation": "Инструменты разработки сообщают о несовпадениях, чтобы выявить ошибки, поэтому появляются предупреждения: клиент обнаружил несогласованную разметку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Почему чисто презентационная разметка обычно гидрирует без проблем?",
    "options": [
      "Она пропускает JavaScript",
      "Обе стороны рендерят одинаковый детерминированный вывод из одних данных",
      "Она предрендерена",
      "У неё нет props"
    ],
    "correctIndex": 1,
    "explanation": "Детерминированный рендеринг совпадает, поэтому перенимание удаётся: серверное и клиентское деревья согласуются узел за узлом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Как useState снижает несовпадения для значений, сгенерированных сервером?",
    "options": [
      "Он задерживает гидратацию",
      "Он кеширует в куки",
      "Он сериализует серверное значение для переиспользования клиентом",
      "Он скрывает значение"
    ],
    "correctIndex": 2,
    "explanation": "Общее состояние с ключом передаёт выбранное значение, поэтому клиент рендерит то же, что сервер: оба читают один сохранённый результат.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Почему расширение браузера может вызывать кажущиеся предупреждения гидратации?",
    "options": [
      "Nuxt запрещает расширения",
      "Расширения заменяют Vue",
      "HTML зашифрован",
      "Оно изменяет DOM до гидратации Vue, меняя ожидаемое дерево"
    ],
    "correctIndex": 3,
    "explanation": "Внешнее изменение меняет узлы до перенимания, поэтому появляются несовпадения: DOM больше не соответствует серверному выводу.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Что обычно содержит начальный HTML Nuxt SPA?",
    "options": [
      "Предрендеренные статьи",
      "Полную разметку страницы",
      "Ответы JSON API",
      "Оболочку со скриптами и точками монтирования, контент рендерится после JS"
    ],
    "correctIndex": 3,
    "explanation": "Клиентский рендеринг означает, что документ — это загрузчик, поэтому смысл появляется после выполнения скриптов: Vue строит дерево в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Почему прямой перезагрузке глубокой ссылки SPA нужна помощь хостинга на статическом хостинге?",
    "options": [
      "Файла для этого пути не существует, поэтому резервный вариант должен отдать оболочку",
      "Nuxt создаёт файлы для каждого маршрута",
      "Браузеры синтезируют HTML",
      "Роутер работает без документа"
    ],
    "correctIndex": 0,
    "explanation": "Маршрутизация через History API ожидает, что сервер вернёт приложение для неизвестных путей, поэтому статическим хостингам нужна резервная перезапись.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Какая цена для пользовательского опыта следует из глобального отключения SSR?",
    "options": [
      "Больше серверного рендеринга",
      "Пустая или загрузочная первая отрисовка до выполнения JS",
      "Автоматическая индексация",
      "Файлы на каждую страницу"
    ],
    "correctIndex": 1,
    "explanation": "Сначала не приходит ничего содержательного, поэтому браузер показывает оболочку, пока загружаются скрипты: рендеринг переехал на клиент.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Какие страницы лучше всего переносят режим SPA?",
    "options": [
      "Новостные статьи для поиска",
      "Публичные маркетинговые страницы",
      "Аутентифицированные инструменты, где SEO и индексация первой отрисовки мало важны",
      "Лендинги документации"
    ],
    "correctIndex": 2,
    "explanation": "Приватные интерактивные приложения мало выигрывают от SSR-контента, поэтому клиентский рендеринг там дешевле: краулеры не аудитория.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Чем отличается клиентская навигация между маршрутами SPA и SSR после загрузки?",
    "options": [
      "Навигируются только статические маршруты",
      "SPA перезагружается при каждом клике",
      "SSR не может навигироваться на клиенте",
      "Оба навигируются в браузере без полных перезагрузок после запуска"
    ],
    "correctIndex": 3,
    "explanation": "Роутер Nuxt обрабатывает переходы на клиенте в обоих режимах, поэтому клики избегают перезагрузок документа: оболочка приложения сохраняется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Какое следствие для загрузки данных вытекает из ssr: false?",
    "options": [
      "Запросы выполняются в браузере, контент страницы ждёт их",
      "Данные запекаются при сборке",
      "API не нужны",
      "Данные сериализуются на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Без серверного рендеринга нет и серверного запроса, поэтому состояния загрузки обычны: клиент должен запросить данные после запуска.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Почему JavaScript фактически обязателен для Nuxt-приложения в режиме SPA?",
    "options": [
      "CSS нуждается в JS",
      "Vue создаёт дерево страницы в браузере",
      "Ссылки — это изображения",
      "Хостинги блокируют HTML"
    ],
    "correctIndex": 1,
    "explanation": "У оболочки нет содержимого без выполнения, поэтому посетители без JS видят мало: рендеринг — обязанность клиента.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "В чём выгода гибридного маршрута с ssr: false внутри SSR-приложения?",
    "options": [
      "Nitro удаляется",
      "Всё приложение становится статическим",
      "Приватные интерактивные секции могут пропустить серверный рендеринг, а публичные страницы сохранят SEO",
      "Данные исчезают для SSR-маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Выбор на уровне маршрута ограничивает компромисс, поэтому платят за клиентский рендеринг только секции, которым SSR ничего не даёт.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Какая форма хостинга естественно сочетается с чистой сборкой SPA?",
    "options": [
      "Почтовый хостинг",
      "Только долгоживущий SSR-сервер Node",
      "База данных как веб-сервер",
      "Статические файлы с резервной перезаписью SPA на оболочку"
    ],
    "correctIndex": 3,
    "explanation": "Статический пресет выдаёт файлы, поэтому хостинг отдаёт оболочку для глубоких ссылок: во время запроса рендерера нет.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Почему первая отрисовка SPA может быть быстрой, несмотря на пустую оболочку?",
    "options": [
      "Лёгкая оболочка может отрисоваться быстро, контент идёт после скриптов",
      "Контент есть в HTML",
      "JS пропускается",
      "Серверы рендерят мгновенно"
    ],
    "correctIndex": 0,
    "explanation": "Отрисовка оболочки дешева, поэтому воспринимаемый запуск может казаться быстрым, хотя содержательный контент ждёт бандл.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Что замораживается при пререндере маршрута?",
    "options": [
      "Его HTML и данные на момент сборки",
      "Будущие правки в CMS",
      "Данные сессии каждого пользователя",
      "Живые ответы API во время запроса"
    ],
    "correctIndex": 0,
    "explanation": "Генерация фиксирует один рендер, поэтому последующие изменения данных не видны до повторной генерации: файлы не рендерятся заново.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Как обход ссылок расширяет набор пререндеренных страниц?",
    "options": [
      "Он загружает только XML карты сайта",
      "Он переходит по отрендеренным ссылкам и находит новые маршруты",
      "Он читает файл роутера",
      "Он угадывает числовые идентификаторы"
    ],
    "correctIndex": 1,
    "explanation": "Найденные значения href становятся целями генерации, поэтому связанные страницы тоже запекаются: обход выявляет их URL во время сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Почему динамические маршруты обычно нужно перечислить или сделать обнаружимыми для полной генерации?",
    "options": [
      "Маршрутам нужны ресурсы",
      "Динамические страницы не поддаются пререндеру",
      "Сборщик не может выдумать значения параметров",
      "Статические хостинги запрещают скобки"
    ],
    "correctIndex": 2,
    "explanation": "У шаблона вроде [id] нет конкретного URL, поэтому генерации нужны известные экземпляры: файлы создаются для каждого конкретного пути.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Какая структура вывода подходит для папок на статическом хостинге для /about?",
    "options": [
      "Входной файл Node",
      "Всегда только about.html",
      "about.json",
      "about/index.html, отдаваемый по /about"
    ],
    "correctIndex": 3,
    "explanation": "Файлы индексного типа в каталогах напрямую соответствуют URL папок, поэтому статические серверы сопоставляют /about с его индексным файлом.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Чем пререндер отличается от глобальной установки статического пресета?",
    "options": [
      "Пререндер может запечь выбранные маршруты, пока остальные по-прежнему рендерятся на сервере во время выполнения",
      "Они всегда синонимы",
      "Статический пресет сохраняет сервер Node",
      "Пререндер отключает файлы данных"
    ],
    "correctIndex": 0,
    "explanation": "Выборочный пререндер сочетает запечённые и живые маршруты, поэтому SSR-приложение может замораживать только стабильные разделы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Какой контент плохо подходит для пререндера?",
    "options": [
      "Архив списка изменений",
      "Данные аккаунта каждого пользователя",
      "Страница «о проекте»",
      "Документация API"
    ],
    "correctIndex": 1,
    "explanation": "Персонализированные данные не могут быть одним общим файлом, поэтому их пререндер привёл бы к утечке или устареванию: каждому посетителю нужны свои.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "security"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Что даёт извлечение данных для пререндеренных сайтов?",
    "options": [
      "Только встраивание CSS",
      "Куки ответа",
      "Файлы данных, чтобы клиентская навигация не перерендеривала страницы",
      "Серверный мидлвар"
    ],
    "correctIndex": 2,
    "explanation": "Извлечённые файлы данных идут в паре с HTML-файлами, поэтому переходы загружают данные без сервера: генерация сохранила и то и другое.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Зачем пересобирать статический сайт после публикации новых статей?",
    "options": [
      "Файлы данных мгновенно устаревают",
      "CDN блокируют новые файлы",
      "Роутеры компилируются в HTML",
      "Для новых маршрутов нужно сгенерировать новые HTML-файлы"
    ],
    "correctIndex": 3,
    "explanation": "Файлы и есть продукт, поэтому новый контент появляется только после генерации: хостинг отдаёт то, что выдала сборка.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Какую роль играет запасной вариант статического хостинга для непререндеренных путей?",
    "options": [
      "В зависимости от конфигурации он может отдавать оболочку SPA или страницу 404",
      "Он рендерит Vue на сервере",
      "Он придумывает недостающие маршруты",
      "Он обращается к API"
    ],
    "correctIndex": 0,
    "explanation": "Хостинги сопоставляют отсутствующие пути по правилу, поэтому поведение запасного варианта решает, запустит ли неизвестный URL приложение или выдаст ошибку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "spa"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Какое преимущество наиболее значимо для пререндеренных публичных страниц?",
    "options": [
      "Живая персонализация",
      "Быстрая повторная отдача из файлов без затрат на рендеринг",
      "Свежесть данных при каждом запросе",
      "Бессерверные базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Отдача сохранённых байтов обходится дёшево, поэтому популярные статические страницы легко масштабируются: во время запроса никакой работы по рендерингу не остаётся.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "performance"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Что в первую очередь адаптирует пресет Nitro?",
    "options": [
      "Синтаксис компонентов Vue",
      "Результат сборки к среде выполнения хостинга",
      "Именование в CSS",
      "Только имена маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Пресеты нацелены на платформы, поэтому одни и те же обработчики дают сервер Node или edge-функции: среды выполнения различаются наборами API.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Почему обработчики Nitro отделены от страниц Vue?",
    "options": [
      "Они заменяют роутер",
      "Они только стилизуют HTML",
      "Они выполняются в серверной среде без браузерных API",
      "Они запускаются после гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Серверные обработчики напрямую работают с HTTP, поэтому используют утилиты событий: запросы обрабатывает не дерево компонентов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "К чему может подключиться плагин Nitro, чего не может мидлвар?",
    "options": [
      "Браузерное хранилище",
      "Отдельные клики",
      "Каскад CSS",
      "События жизненного цикла приложения, например хуки рендеринга ответа"
    ],
    "correctIndex": 3,
    "explanation": "Плагины наблюдают за точками жизненного цикла всего сервера, поэтому могут реагировать на этапы рендеринга: они регистрируются на хуках движка.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Почему выбор пресета под Cloudflare ограничивает доступные API Node?",
    "options": [
      "Edge-среды выполнения предоставляют меньший набор API, чем Node",
      "Cloudflare запрещает JavaScript",
      "Пресеты убирают маршрутизацию",
      "Workers не могут использовать fetch"
    ],
    "correctIndex": 0,
    "explanation": "Возможности сред выполнения различаются, поэтому платформенные API Node недоступны: пресет нацелен на эту ограниченную среду.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Что Nitro добавляет в процессе разработки помимо продакшен-сборок?",
    "options": [
      "Он только минифицирует CSS",
      "Он запускает серверные маршруты и перезагружает их вместе с приложением",
      "Он заменяет Vite для страниц",
      "Он генерирует изображения"
    ],
    "correctIndex": 1,
    "explanation": "Сервер разработки подключает обработчики с живой перезагрузкой, поэтому изменения на сервере применяются быстро: Nitro обслуживает их в том же процессе.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Как Nitro связан с результатом рендеринга SSR в Nuxt?",
    "options": [
      "Он препроцессор CSS",
      "Он компилирует шаблоны Vue только в статические файлы",
      "Он размещает рендерер, который формирует HTML-ответы",
      "Он хранит маршруты в базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Ответы SSR проходят через сервер Nitro, поэтому рендеринг доставляется по HTTP: обработкой запросов владеет Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "ssr"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Что такое обработчик события в терминах Nitro?",
    "options": [
      "Триггер базы данных",
      "Слушатель клика во Vue",
      "Правило CSS",
      "Функция, принимающая HTTP-событие и возвращающая значение ответа"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики сопоставляют запросы с ответами, поэтому возвращённые данные становятся телом: Nitro сериализует результаты обработчика.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "api-handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Почему Nitro поддерживает пререндер внутри динамической серверной сборки?",
    "options": [
      "Выбранные маршруты можно запечь, пока остальные остаются живыми",
      "Каждый маршрут должен быть статическим",
      "Обработчики удаляются",
      "Пресеты становятся неважными"
    ],
    "correctIndex": 0,
    "explanation": "Гибридный вывод сочетает файлы и обработчики времени выполнения, поэтому стабильные маршруты получают статическую скорость: они генерируются заранее.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Что гарантирует серверный мидлвар относительно маршрутов?",
    "options": [
      "Он выполняется после отправки ответов",
      "Он выполняется до обработчиков маршрутов для подходящих серверных запросов",
      "Он выполняется только в браузере",
      "Он заменяет плагины"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар оборачивает обработку запросов, поэтому подготовка вроде заголовков выполняется первой: обработчики работают ниже по цепочке.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "middleware",
      "server-routes"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Почему одни и те же обработчики Nitro можно развернуть с несколькими пресетами?",
    "options": [
      "Пресеты переписывают бизнес-логику",
      "Обработчики написаны на CSS",
      "Обработчики используют переносимые API событий, а не серверы под конкретный хостинг",
      "Node везде игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "Переносимые обработчики в стиле h3 абстрагируют платформу, поэтому адаптеры меняют форму развёртывания: логика остаётся независимой от хостинга.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что ограничивает суффикс .get в имени файла в server/api?",
    "options": [
      "Файл только страницами",
      "Ответ только JSON",
      "Обработчик только GET-запросами",
      "Маршрут только пререндером"
    ],
    "correctIndex": 2,
    "explanation": "Суффиксы методов привязывают обработчики к глаголам, поэтому другие методы не совпадают: маршрутизация учитывает метод.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Чем файл сегмента-перехватчика вроде [...slug] отличается от [id]?",
    "options": [
      "Он отключает маршрутизацию",
      "Он совпадает ровно с одним сегментом",
      "Это статический файл",
      "Он захватывает один или несколько оставшихся сегментов как параметр, похожий на массив"
    ],
    "correctIndex": 3,
    "explanation": "Перехватчик поглощает остаток пути, поэтому вложенные URL приходят как несколько сегментов: шаблон с подстановкой охватывает слэши.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Что означает [[param]] в имени файла серверного маршрута?",
    "options": [
      "Сегмент необязателен",
      "Параметр числовой",
      "Маршрут пререндерится",
      "Обработчик кэшируется"
    ],
    "correctIndex": 0,
    "explanation": "Двойные скобки обозначают необязательность, поэтому маршрут совпадает и с этим сегментом, и без него: сопоставитель допускает его отсутствие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Почему обработчики robots.txt и sitemap.xml размещают в server/routes?",
    "options": [
      "Они должны быть страницами Vue",
      "Эти корневые пути находятся вне пространства /api",
      "Папки маршрутов отдают только изображения",
      "API не могут возвращать текст"
    ],
    "correctIndex": 1,
    "explanation": "server/routes соответствует корневым URL, поэтому общеизвестные файлы лежат там: /api добавил бы им неправильный префикс.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Что обычно даёт возврат объекта из обработчика?",
    "options": [
      "Редирект",
      "Рендер HTML-страницы",
      "Тело ответа JSON",
      "Файл CSS"
    ],
    "correctIndex": 2,
    "explanation": "Nitro сериализует простые объекты в JSON, поэтому API возвращают данные напрямую: обработчики — это HTTP-эндпоинты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Как папки внутри server/api соответствуют URL?",
    "options": [
      "Папки становятся параметрами запроса",
      "Папки игнорируются",
      "Маршрутизируются только файлы в корне",
      "Вложенные папки становятся вложенными сегментами пути под /api"
    ],
    "correctIndex": 3,
    "explanation": "Дерево повторяет дерево URL, поэтому глубина папок означает глубину путей: сопоставление структурное.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Какова роль event.context в серверных маршрутах?",
    "options": [
      "Контейнер на один запрос, общий для мидлвара и обработчика",
      "Глобальная база данных",
      "Браузерное хранилище",
      "Область действия CSS"
    ],
    "correctIndex": 0,
    "explanation": "Контекст сопутствует одному запросу, поэтому мидлвар может передать данные обработчикам: они делят одно событие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Зачем использовать суффикс метода вроде .delete для эндпоинта удаления?",
    "options": [
      "Он удаляет файл во время выполнения",
      "Он документирует и ограничивает допустимый глагол на уровне файла",
      "Он кэширует ответ",
      "Он делает маршрут статическим"
    ],
    "correctIndex": 1,
    "explanation": "Суффиксы глаголов кодируют контракт, поэтому клиенты совпадают только с задуманным методом: маршрутизация это проверяет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Что отличает server/routes от server/middleware?",
    "options": [
      "Оба одинаковы",
      "Мидлвар отвечает на пути, маршруты перехватывают",
      "Маршруты отвечают на конкретные пути, а мидлвар первым перехватывает все подходящие запросы",
      "Маршруты выполняются в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Мидлвар глобально оборачивает обработку, а маршруты завершают обработку конкретных путей: их задачи различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "middleware"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Зачем явно задавать тип контента для обработчика XML?",
    "options": [
      "Чтобы скрыть обработчик",
      "Чтобы включить маршрутизацию",
      "Чтобы кэшировать навсегда",
      "Чтобы клиенты разбирали тело как XML, а не угадывали"
    ],
    "correctIndex": 3,
    "explanation": "Определение формата важно вне API на JSON, поэтому заголовок сообщает потребителям тип полезной нагрузки: одного тела может быть недостаточно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Что означает maxAge в кэшируемом обработчике Nitro?",
    "options": [
      "Насколько старой может быть страница",
      "Как долго клиенты кэшируют куки",
      "Продолжительность сборки",
      "Как долго сохранённый ответ остаётся свежим до пересчёта"
    ],
    "correctIndex": 3,
    "explanation": "TTL ограничивает свежесть, поэтому после maxAge обработчик пересчитывает результат: сохранённое значение истекло.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Что происходит в момент истечения записи SWR?",
    "options": [
      "Устаревший контент отдаётся, пока регенерируется свежая копия",
      "Запросы блокируются на время регенерации",
      "Маршрут удаляется",
      "Клиенты получают ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Стратегия SWR обменивает мгновенную свежесть на доступность, поэтому первый запоздалый запрос запускает фоновое обновление.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Почему кэшированные ответы API должны исключать приватные данные конкретного пользователя, ориентируясь только на URL?",
    "options": [
      "Приватные данные не могут быть JSON",
      "Общий кэш по URL может отдать данные одного пользователя другому",
      "Кэширование запрещает заголовки",
      "URL зашифрованы"
    ],
    "correctIndex": 1,
    "explanation": "Кэши с ключом по URL общие для всех посетителей, поэтому персонализированные пейлоады там небезопасны: ключи не включают идентичность.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Какая форма routeRules включает SWR для секции GET API?",
    "options": [
      "кеш в definePageMeta",
      "runtimeConfig public swr",
      "swr: секунды в routeRules для паттерна",
      "CSS-класс"
    ],
    "correctIndex": 2,
    "explanation": "Правила маршрутов задают поведение кэша для каждого паттерна, поэтому подходящие GET-ответы отдаются из кэша Nitro в пределах окна.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Чем кэширование пререндеренной страницы отличается от SWR на живом маршруте?",
    "options": [
      "Пререндер обновляется на каждый запрос",
      "Они идентичны",
      "SWR замораживается при сборке",
      "Пререндер замораживается при сборке, а SWR обновляется во время выполнения по истечении срока"
    ],
    "correctIndex": 3,
    "explanation": "Файлы, созданные при сборке, не меняются до пересборки, а записи SWR регенерируются после истечения срока: сервер продолжает работать.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Что добавляет defineCachedEventHandler по сравнению с обычным обработчиком, возвращающим данные?",
    "options": [
      "Он сохраняет и повторно отдаёт ответы с параметрами кэша",
      "Он рендерит в браузере",
      "Он отключает маршрутизацию",
      "Он шифрует тела ответов"
    ],
    "correctIndex": 0,
    "explanation": "Кэширующая обёртка управляет хранилищем и TTL, поэтому повторные вызовы переиспользуют результаты: обёртка перехватывает пересчёт.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Зачем задавать кэшируемому обработчику staleMaxAge отдельно от maxAge?",
    "options": [
      "Чтобы задать время жизни куки",
      "Чтобы ограничить, как долго может продолжаться отдача устаревших данных с фоновым обновлением",
      "Чтобы пререндерить больше маршрутов",
      "Чтобы изменить URL"
    ],
    "correctIndex": 1,
    "explanation": "Допуск на устаревание имеет собственное окно, поэтому клиенты продолжают получать старые данные только на протяжении этого дополнительного промежутка: пределы возраста различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Каков обычный эффект кэширования на нагрузку на источник и API для популярных данных?",
    "options": [
      "Никакого эффекта на нагрузку",
      "Больше выполнений на запрос",
      "Меньше выполнений обработчика для повторных запросов в пределах окна",
      "Нагрузка переходит только на браузеры"
    ],
    "correctIndex": 2,
    "explanation": "Повторные отдачи минуют тело обработчика, поэтому вызовы вышестоящих сервисов сокращаются: кэшированные ответы обходят пересчёт.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Когда TTL кэша должен быть коротким?",
    "options": [
      "Никогда, длинный TTL всегда лучше",
      "Для неизменяемых версионированных ресурсов",
      "Для статической страницы «о проекте»",
      "Когда исходные данные часто меняются, а устаревание обходится дорого"
    ],
    "correctIndex": 3,
    "explanation": "Требования к свежести задают окно, поэтому быстро меняющимся данным нужен короткий TTL: истечение срока запускает обновление.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Что аннулирует запись SWR в Nitro, не дожидаясь TTL?",
    "options": [
      "Истечение срока и ревалидация либо повторное развёртывание, очищающее хранилище",
      "Обновление в браузере",
      "Изменения CSS",
      "Клиентская навигация"
    ],
    "correctIndex": 0,
    "explanation": "Кэши времени выполнения живут в хранилище сервера, поэтому очищают их только истечение срока, ручные пути сброса или повторное развёртывание: клиенты не могут изменять серверный кэш.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Что хранится в пейлоаде Nuxt для страницы, загружающей данные?",
    "options": [
      "Результаты асинхронных данных по ключам (и связанное состояние) для гидратации и навигации",
      "Только текст CSS",
      "Учётные данные базы данных",
      "Исходный код сервера"
    ],
    "correctIndex": 0,
    "explanation": "Пейлоады переносят полученные значения по ключам, поэтому клиентский код находит результаты без повторной загрузки: обе стороны используют одни и те же ключи.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Чем отличается извлечение пейлоада для пререндеренных страниц и живых страниц SSR?",
    "options": [
      "Извлечение работает только в режиме разработки",
      "Пререндеренные страницы создают отдельные файлы пейлоада, а живой SSR встраивает пейлоад в HTML",
      "Живые страницы создают файлы на каждый запрос",
      "У пререндеренных страниц нет пейлоада"
    ],
    "correctIndex": 1,
    "explanation": "Файлы подходят для статической выдачи, а потоковые ответы встраивают данные внутрь, поэтому носитель различается: один вариант генерируется заранее.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Почему отдельные файлы пейлоада удобны для статического хостинга?",
    "options": [
      "Маршруты становятся динамическими",
      "Обработчики работают быстрее",
      "HTML и данные можно кэшировать и переиспользовать независимо как файлы",
      "CSS удаляется"
    ],
    "correctIndex": 2,
    "explanation": "Статическая выдача основана на файлах, поэтому разделение данных и разметки позволяет хостингу кэшировать каждое корректно: они меняются по разным расписаниям.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "caching"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Что должно совпадать между кодом страницы и пейлоадом при гидратации?",
    "options": [
      "Контрольные суммы изображений",
      "Порядок CSS-классов",
      "Имена хостов сервера",
      "Ключи асинхронных данных, используемые для сохранения и чтения результатов"
    ],
    "correctIndex": 3,
    "explanation": "Ключи — это схема адресации, поэтому при несовпадении ключей сохранённые данные не находятся: поиск идёт по ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Почему клиентская навигация между пререндеренными страницами обходится без серверного рендеринга?",
    "options": [
      "Файл пейлоада целевой страницы поставляет её данные",
      "Браузер рендерит сервер",
      "Статические хостинги рендерят Vue",
      "API встроены в ссылки"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированные пейлоады заменяют серверный запрос, поэтому переходы загружают файлы: генерация вычислила ответы заранее.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Что дублируется, когда извлечение отключено на множестве пререндеренных страниц с общими данными?",
    "options": [
      "Ничего не меняется",
      "Один и тот же пейлоад встраивается в каждый HTML-файл",
      "Маршруты размножаются",
      "Дублируется только CSS"
    ],
    "correctIndex": 1,
    "explanation": "Встроенные пейлоады повторяются в каждом документе, поэтому отдельные файлы избавляют от копирования общих данных в каждую страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Какие запросы наполняют пейлоад?",
    "options": [
      "Запросы изображений",
      "Обычный клиентский fetch в onMounted после гидратации",
      "Результаты useFetch и useAsyncData во время рендеринга",
      "Импорты CSS"
    ],
    "correctIndex": 2,
    "explanation": "Универсальные композаблы данных сериализуют результаты, поэтому их ключи наполняют пейлоад: рендеринг дождался их.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Почему пейлоады на клиенте могут содержать публичные значения runtimeConfig?",
    "options": [
      "Серверы прячут их в изображениях",
      "Их загружает CSS",
      "Браузеры угадывают их",
      "Они часть сериализованного состояния приложения, отправляемого для гидратации"
    ],
    "correctIndex": 3,
    "explanation": "Публичная конфигурация путешествует вместе с пейлоадом, поэтому клиентский код читает идентичные значения: сериализация включает публичную ветку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "runtime-config"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Что происходит при переходе на маршрут SSR, не прошедший пререндер, в гибридном приложении?",
    "options": [
      "Серверный рендеринг или запрос данных поставляет данные новой страницы",
      "Загружается его статический файл пейлоада",
      "Навигация тихо завершается ошибкой",
      "Старый пейлоад ошибочно переиспользуется"
    ],
    "correctIndex": 0,
    "explanation": "У живых маршрутов нет заранее встроенного пейлоада, поэтому клиент вынужден получать свежие данные: генерация их никогда не создавала.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Почему важно сохранять ключи пейлоада стабильными между развёртываниями одной и той же страницы?",
    "options": [
      "Ключи — это URL",
      "Сохранённые результаты сопоставляются по ключу во время гидратации",
      "Ключи шифруют данные",
      "Ключи задают заголовки"
    ],
    "correctIndex": 1,
    "explanation": "Стабильность сохраняет контракт поиска, поэтому сериализованные результаты находятся: имена ключей служат индексом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Что делает users.vue вместе с users/profile.vue вложенным маршрутом, а не двумя соседними?",
    "options": [
      "Оба файла имеют общий префикс в файловой системе",
      "Родительская страница рендерит дочернее представление для содержимого profile",
      "Vue Router автоматически вкладывает по имени",
      "profile импортируется из users"
    ],
    "correctIndex": 1,
    "explanation": "Вложение требует, чтобы родитель принимал дочерний компонент, поэтому users.vue выступает оболочкой наподобие лейаута: NuxtPage внутри него рендерит совпавший дочерний маршрут.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Что делает definePageMeta без оператора импорта?",
    "options": [
      "Он регистрирует плагин",
      "Он загружает данные",
      "Это макрос компилятора, который Nuxt превращает в метаданные маршрута",
      "Он создаёт файл лейаута"
    ],
    "correctIndex": 2,
    "explanation": "Макросы удаляются при компиляции фреймворком, поэтому метаданные попадают в роутер: Nuxt распознаёт вызов при сборке.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Почему изменение только динамического параметра по умолчанию не всегда перемонтирует компонент страницы?",
    "options": [
      "NuxtPage отключает реактивность",
      "Параметры кэшируются сервером",
      "Страницы статичны",
      "Vue переиспользует экземпляр компонента, когда запись маршрута остаётся прежней"
    ],
    "correctIndex": 3,
    "explanation": "Навигация внутри одной записи переиспользует экземпляры, поэтому setup не перезапускается без ключа: роутер Vue переиспользует компонент.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Что даёт pageKey на основе fullPath в NuxtPage?",
    "options": [
      "Принудительно создаёт новый экземпляр страницы при изменении полного пути",
      "Шифрует маршрут",
      "Пререндерит страницу",
      "Меняет URL"
    ],
    "correctIndex": 0,
    "explanation": "Ключ по пути делает каждый URL отдельным экземпляром, поэтому изменения параметров перемонтируют страницу: Vue отслеживает идентичность по ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Куда попадает URL без совпадения в стандартном приложении Nuxt?",
    "options": [
      "На сгенерированную пустую страницу",
      "В поток обработки ошибок, обычно на страницу ошибки 404",
      "Содержимое app.vue без изменений",
      "Только в ближайший лейаут"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствие подходящей страницы означает сбой маршрутизации, поэтому срабатывает путь обработки ошибки: рендерить нечего.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Чем pages/index.vue отличается от pages.vue в корне?",
    "options": [
      "pages.vue нужен только для 404",
      "Они идентичны",
      "index.vue — дочерняя страница для /, а pages.vue в корне обернул бы все дочерние маршруты",
      "index.vue не может иметь метаданные"
    ],
    "correctIndex": 2,
    "explanation": "pages.vue в корне становится родительской оболочкой, тогда как index.vue — исключительно домашний маршрут: вложенность определяется структурой.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Зачем размещать файл страницы-джокера для разделов документации?",
    "options": [
      "Он кэширует страницы",
      "Он проверяет идентификаторы",
      "Он делает маршруты статическими",
      "Он захватывает произвольные оставшиеся сегменты пути в одном компоненте"
    ],
    "correctIndex": 3,
    "explanation": "Пути документации различаются по глубине, поэтому их обрабатывает один компонент-джокер: параметр собирает остаток.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Что добавляет alias в definePageMeta?",
    "options": [
      "Ещё один URL, ведущий к тому же маршруту страницы",
      "Ответ-редирект",
      "Вторую копию компонента",
      "Лейаут"
    ],
    "correctIndex": 0,
    "explanation": "Псевдонимы регистрируют дополнительные пути для одной записи, поэтому оба URL рендерят страницу: роутер совпадает с любым из них.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Как Nuxt понимает, что файл в pages/ должен стать маршрутом?",
    "options": [
      "Он указан в манифесте роутера",
      "Его путь относительно pages/ преобразуется в запись маршрута",
      "Его импортирует App.vue",
      "Его объявляют серверные маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Маршрутизация на основе файлов выводит записи из расположения, поэтому достаточно добавить файл: сканирование при сборке создаёт запись.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Каково содержимое NuxtPage по умолчанию, когда ни один дочерний маршрут не совпадает с родительской страницей?",
    "options": [
      "Повторяется лейаут по умолчанию",
      "Обязательно ошибка 404",
      "Родительская страница рендерится с пустым дочерним слотом",
      "Полностью ничего на экране"
    ],
    "correctIndex": 2,
    "explanation": "Родительский маршрут может совпасть без дочернего, поэтому его слот остаётся пустым: вложенная запись не выбрана.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Как содержимое страницы попадает в компонент макета?",
    "options": [
      "Как дочерняя запись маршрута",
      "Через пропс с именем page",
      "Через его слот по умолчанию, отрисовываемый NuxtLayout",
      "Только через Teleport"
    ],
    "correctIndex": 2,
    "explanation": "Макеты — это обёртки со слотом, поэтому сопоставленная страница отрисовывается внутри, так как NuxtLayout передаёт её как содержимое слота.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Почему общий макет обычно сохраняется при клиентской навигации?",
    "options": [
      "Страницы заменяют макеты при каждом клике",
      "Макеты представляют собой статический HTML",
      "Навигация перезагружает всё",
      "Экземпляр компонента макета не перемонтируется для соседних страниц"
    ],
    "correctIndex": 3,
    "explanation": "Одна и та же запись макета повторно использует экземпляр, поэтому состояние шапки сохраняется, так как Vue держит компонент смонтированным.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "performance"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Что даёт принудительная смена ключа макета?",
    "options": [
      "Перемонтирует макет со свежим локальным состоянием",
      "Скрывает макет",
      "Выполняет его предварительную отрисовку",
      "Отключает слот"
    ],
    "correctIndex": 0,
    "explanation": "Новый ключ означает новый экземпляр, поэтому состояние setup сбрасывается, так как Vue считает разные ключи разными компонентами.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Как имена макетов образуются из имён файлов?",
    "options": [
      "Работают только одиночные слова в нижнем регистре",
      "Имена файлов в kebab-case преобразуются в имена макетов в camelCase",
      "Имена берутся из метаданных страницы",
      "Имена файлов становятся URL"
    ],
    "correctIndex": 1,
    "explanation": "Имена файлов преобразуются в идентификаторы, поэтому my-layout разрешается как myLayout, так как Nuxt нормализует базовое имя.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Почему error.vue может избегать макета по умолчанию?",
    "options": [
      "Макеты не могут отрисовывать ошибки",
      "Страницы ошибок запрещают слоты",
      "Сбойный макет сам может быть источником ошибки",
      "SSR требует страниц без обёртки"
    ],
    "correctIndex": 2,
    "explanation": "Повторное использование сломанной оболочки может привести ко второй ошибке, поэтому страницы ошибок отрисовываются отдельно: макету нельзя доверять.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Какова роль NuxtLayout, когда папки layouts не существует?",
    "options": [
      "App.vue обходится",
      "Маршрутизация не работает",
      "Создаётся макет по умолчанию",
      "Страницы отрисовываются без обёртывающего макета"
    ],
    "correctIndex": 3,
    "explanation": "Макеты — необязательные оболочки, поэтому их отсутствие просто означает отрисовку страницы без обёртки: NuxtLayout некуда вставлять содержимое слота.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Почему оболочку интерфейса с проверкой авторизации стоит размещать в макете, а не на каждой странице?",
    "options": [
      "Все страницы, использующие этот макет, получают общую оболочку и её логику в одном месте",
      "Макеты обходят мидлвар",
      "У страниц не может быть шапок",
      "Оболочка интерфейса становится статической"
    ],
    "correctIndex": 0,
    "explanation": "Общая структура существует в одном экземпляре, поэтому страницы наследуют оболочку с проверкой доступа: макет оборачивает каждую из них.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "middleware"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Что означает layout: false в definePageMeta для этой страницы?",
    "options": [
      "Макет по умолчанию дважды",
      "Страницу не оборачивает ни один макет",
      "Требуется пустой файл макета",
      "SSR отключается"
    ],
    "correctIndex": 1,
    "explanation": "Значение false полностью отказывается от обёртывания, поэтому страница отрисовывается отдельно: запись макета не выбрана.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Чем макет отличается от родительской страницы с NuxtPage?",
    "options": [
      "Макеты существуют только на сервере",
      "Это один и тот же тип компонента",
      "Макет оборачивает страницы, не являясь маршрутом, а родительская страница сама является маршрутом",
      "Родительские страницы не могут иметь шаблоны"
    ],
    "correctIndex": 2,
    "explanation": "Макеты отвечают за оболочку интерфейса вне маршрутизации, а родительские страницы сопоставляются с URL, поскольку только страницы являются записями маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Почему состояние макета может быть плохим местом для данных отдельной страницы?",
    "options": [
      "Страницы перезаписывают макеты",
      "Макеты не могут хранить ref-объекты",
      "Там состояние существует только на сервере",
      "Макет сохраняется между страницами, поэтому его состояние живёт дольше них"
    ],
    "correctIndex": 3,
    "explanation": "Сохранение между переходами означает, что устаревшие значения остаются, поэтому данные конкретной страницы должны храниться на странице: макеты не сбрасываются при каждом маршруте.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "state-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Что контролируют суффиксы .client.vue и .server.vue?",
    "options": [
      "Только ленивую загрузку",
      "Область действия CSS",
      "Сопоставление маршрутов",
      "Отрисовывается ли компонент только на клиенте или только на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Суффиксы разделяют отрисовку по окружению, поэтому существуют компоненты только для сервера и только для клиента: некоторый код не может выполняться везде.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Почему компонент .client.vue не появляется в HTML, сформированном при SSR?",
    "options": [
      "Он может монтироваться только в браузере, поэтому серверный результат оставляет заполнитель",
      "Nuxt удаляет клиентские компоненты",
      "Он превращается в CSS",
      "Вместо этого он предварительно отрисовывается"
    ],
    "correctIndex": 0,
    "explanation": "Код только для браузера может обращаться к window, поэтому SSR его пропускает: сервер не может выполнить этот код в браузерном окружении.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Что меняет pathPrefix false для вложенных компонентов?",
    "options": [
      "Папки становятся маршрутами",
      "Имена используют только имя файла без префиксов папок",
      "Компоненты становятся глобальными",
      "Импорты становятся обязательными"
    ],
    "correctIndex": 1,
    "explanation": "Добавление префиксов — необязательная настройка, поэтому их отключение сокращает имена: разрешение больше не добавляет сегменты папок в начало.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Как соотносятся написания тегов в kebab-case и PascalCase в шаблонах?",
    "options": [
      "Kebab-case превращается в маршрут",
      "В Nuxt работает только PascalCase",
      "Оба могут разрешаться в один и тот же автоматически импортированный компонент",
      "Регистр создаёт дубликаты"
    ],
    "correctIndex": 2,
    "explanation": "Разрешение имён в шаблонах Vue не зависит от регистра, поэтому app-button находит AppButton: Nuxt регистрирует нормализованные имена.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Какой риск возникает, если два компонента разрешаются в одно имя?",
    "options": [
      "Пропсы объединяются",
      "Маршруты сливаются",
      "CSS объединяется",
      "Неоднозначное разрешение, при котором приоритет сканирования решает или выдаёт предупреждение"
    ],
    "correctIndex": 3,
    "explanation": "Один тег не может предсказуемо привязываться к двум источникам, поэтому повторные регистрации конфликтуют: идентификаторы должны быть уникальными.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Зачем сканировать пользовательские каталоги компонентов через конфигурацию?",
    "options": [
      "Проекты могут организовывать компоненты вне папки по умолчанию",
      "Папка по умолчанию перестаёт работать",
      "Компоненты становятся маршрутами",
      "Включается SSR"
    ],
    "correctIndex": 0,
    "explanation": "Сканирование зависит от расположения, поэтому дополнительные каталоги расширяют регистрацию: Nuxt автоматически импортирует только то, что просканировал.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Чем жертвует компонент, работающий только на сервере?",
    "options": [
      "Вывод HTML",
      "Клиентскую интерактивность и гидратацию для этого поддерева",
      "Пропсы",
      "Слоты"
    ],
    "correctIndex": 1,
    "explanation": "Серверные компоненты отрисовывают HTML без клиентских экземпляров, поэтому они обменивают реактивность на серверный вывод: гидратация не выполняется.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Почему префикс Lazy полезен для редко открываемого компонента модального окна?",
    "options": [
      "Он удаляет пропсы",
      "Он предварительно отрисовывает модальное окно",
      "Его чанк загружается только при первой отрисовке",
      "Он шифрует код"
    ],
    "correctIndex": 2,
    "explanation": "Ленивое разрешение откладывает загрузку, поэтому пакет ждёт, пока не понадобится: компонент показывается условно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Что означает global: true в записи каталога components?",
    "options": [
      "Они пропускают сканирование",
      "Они становятся маршрутами",
      "Они выполняются только на сервере",
      "Эти компоненты регистрируются глобально для шаблонов"
    ],
    "correctIndex": 3,
    "explanation": "Глобальная регистрация расширяет доступность за пределы локальной области, поэтому использование не требует локального импорта: приложение регистрирует их повсюду.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Как слоты позволяют макетам и обёрткам оставаться универсальными?",
    "options": [
      "Родители предоставляют именованные области содержимого, которые отрисовывает дочерний компонент",
      "Слоты становятся маршрутами",
      "Слоты хранят состояние",
      "Слоты отключают пропсы"
    ],
    "correctIndex": 0,
    "explanation": "Точки вывода слотов принимают внешнюю разметку, поэтому обёртки гибко компонуются: владение содержимым остаётся у родителей.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "С чего обычно начинается удачно названный композабл Nuxt?",
    "options": [
      "use, совпадая с именем экспортируемой функции для автоматического импорта",
      "get, как в глаголах REST",
      "С имени страницы",
      "С префикса компонента"
    ],
    "correctIndex": 0,
    "explanation": "Автоматический импорт опирается на экспортируемые имена, поэтому useX передаёт намерение и регистрируется предсказуемо: соглашение основано на имени.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Почему композабл может надёжно вызывать хуки жизненного цикла только во время setup?",
    "options": [
      "Хуки — это CSS",
      "Хукам нужен контекст активного экземпляра компонента",
      "Композаблы выполняются после монтирования",
      "Nuxt запрещает функции"
    ],
    "correctIndex": 1,
    "explanation": "Vue отслеживает текущий экземпляр во время setup, поэтому хуки регистрируются: контекст существует только синхронно в этот момент.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Что произойдёт, если деструктурировать возвращённые ref-объекты из реактивного результата композабла?",
    "options": [
      "Значения глобально замораживаются",
      "Ref-объекты становятся маршрутами",
      "Реактивность может потеряться, если ref-объекты не сохранить или не развернуть должным образом",
      "Setup повторно выполняется при каждом чтении"
    ],
    "correctIndex": 2,
    "explanation": "Обычная деструктуризация разрывает связь с ref-объектом, поэтому обновления перестают распространяться: привязка больше не отслеживает источник.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Зачем компоновать другие композаблы внутри композабла?",
    "options": [
      "Чтобы пропустить setup",
      "Чтобы создавать маршруты",
      "Чтобы скрыть файлы",
      "Чтобы единообразно повторно использовать общую логику, например состояние и загрузку данных"
    ],
    "correctIndex": 3,
    "explanation": "Многослойные помощники используют общее поведение, поэтому сложные возможности строятся из примитивов: каждый слой остаётся независимо используемым.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Чем состояние модуля-синглтона отличается от состояния композабла, создаваемого при каждом вызове?",
    "options": [
      "Область видимости модуля общая для всех вызывающих сторон, а ref-объекты каждого вызова отдельны",
      "Оба одинаковы",
      "Синглтон существует только на сервере",
      "Состояние каждого вызова глобально"
    ],
    "correctIndex": 0,
    "explanation": "Область видимости определяет совместное использование, поэтому ref-объекты уровня модуля намеренно утекают между компонентами: на модуль существует одна переменная.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Почему асинхронные композаблы нужно ожидать в setup, когда важны данные для SSR?",
    "options": [
      "Асинхронность требуется CSS",
      "Ожидание блокирует отрисовку, пока данные не будут готовы для первого HTML",
      "Сервер пропускает промисы",
      "Клиенты кэшируют промисы"
    ],
    "correctIndex": 1,
    "explanation": "await верхнего уровня приостанавливает компонент, поэтому SSR включает результаты: отрисовка ждёт завершения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr",
      "use-async-data"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Что может предоставить useRequestURL, чего не может относительная информация о маршруте?",
    "options": [
      "Клиентские куки",
      "Строки базы данных",
      "Абсолютный источник текущего запроса во время SSR",
      "Статические ресурсы"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики SSR знают полный URL запроса, поэтому можно строить абсолютные ссылки: сервер видит схему и хост.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Почему несколько экспортов из одного файла композаблов становятся доступны для автоматического импорта?",
    "options": [
      "Nuxt выбирает один случайно",
      "Сканируются только экспорты по умолчанию",
      "Имя файла ограничивает экспорты",
      "Сканирование регистрирует каждый экспорт, а не только имена с префиксом use"
    ],
    "correctIndex": 3,
    "explanation": "Реестр индексирует именованные экспорты, поэтому каждый становится глобальным: сканирование основано на экспортах.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "В чём опасность состояния уровня модуля в композабле для SSR?",
    "options": [
      "Оно может привести к утечке значений между одновременными запросами на одном сервере",
      "Оно всегда сериализуется",
      "Оно отключает setup",
      "Оно предварительно отрисовывает страницы"
    ],
    "correctIndex": 0,
    "explanation": "Серверные процессы обрабатывают множество запросов с общими модулями, поэтому изменяемое состояние верхнего уровня оказывается общим для разных запросов: экземпляры не изолированы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-state"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Когда следует обращаться к браузерным API в композабле?",
    "options": [
      "На верхнем уровне модуля",
      "Внутри onMounted или веток только для клиента",
      "Во время setup при SSR",
      "В серверных обработчиках"
    ],
    "correctIndex": 1,
    "explanation": "Монтирование гарантирует браузерное окружение, поэтому обращение к window там безопасно: setup может выполняться на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Почему значения, предоставляемые плагином, по соглашению начинаются с $?",
    "options": [
      "Чтобы сделать их CSS-классами",
      "Чтобы отделить их пространством имён от свойств приложения и обозначить внедрение",
      "Чтобы зашифровать значения",
      "Чтобы предрендерить плагины"
    ],
    "correctIndex": 1,
    "explanation": "Префикс помечает внедрённые сервисы, поэтому коллизии со свойствами пользователя исключены: пространство имён зарезервировано соглашением.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Что делает parallel: true для промиса плагина при запуске?",
    "options": [
      "Дублирует его настройку",
      "Загружает его только в браузере",
      "Позволяет этому плагину выполняться одновременно с другими параллельными плагинами",
      "Отключает упорядочивание глобально"
    ],
    "correctIndex": 2,
    "explanation": "Параллельные плагины могут перекрываться, поэтому время запуска может сократиться: для независимых плагинов последовательное ожидание убрано.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Что гарантирует dependsOn между плагинами?",
    "options": [
      "Оба становятся доступными только на клиенте",
      "Плагины разделяют состояние",
      "Порядок алфавитный",
      "Именованные плагины завершаются до запуска зависимого плагина"
    ],
    "correctIndex": 3,
    "explanation": "Зависимости сериализуют подграф, поэтому порядок соблюдается даже при параллельном выполнении: зависимые ждут именованных предшественников.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Почему универсальный плагин выполняется дважды при первом SSR-загрузке?",
    "options": [
      "Один раз на сервере, один раз при создании клиентского приложения",
      "Из-за HMR",
      "Дважды на сервере",
      "Только в инструментах разработчика"
    ],
    "correctIndex": 0,
    "explanation": "По обе стороны границы существуют два экземпляра приложения, поэтому универсальная настройка выполняется на каждой стороне: сервер и клиент создают приложение каждый сам.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Как плагин может слушать события жизненного цикла всего приложения?",
    "options": [
      "Через CSS-селекторы",
      "Через nuxtApp.hook для именованных хуков приложения",
      "Только через файлы маршрутов",
      "Через публичные ресурсы"
    ],
    "correctIndex": 1,
    "explanation": "Шина хуков транслирует жизненный цикл, поэтому плагины реагируют на стадии created и mounted: регистрация основана на событиях.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Почему состояние, помещённое в $provides, не передаётся автоматически с сервера клиенту?",
    "options": [
      "Внедрение работает только с CSS",
      "Плагины статичны",
      "Сервер и клиент — отдельные экземпляры приложения с отдельными запусками плагинов",
      "Nuxt клонирует синглтоны"
    ],
    "correctIndex": 2,
    "explanation": "Каждая сторона запускает свои плагины, поэтому значения нужно сериализовать явно: экземпляры не разделяют память.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr",
      "use-state"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "К чему сдвигает плагин enforce: 'post'?",
    "options": [
      "К мидлвару",
      "К выполнению только на клиенте",
      "К предрендеренному выводу",
      "К концу порядка выполнения плагинов"
    ],
    "correctIndex": 3,
    "explanation": "Плагины с post выполняются после остальных, поэтому могут опираться на предоставленные значения: порядок гарантирует предшественников.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Почему глобальные свойства регистрируют через плагины, а не в setup страницы?",
    "options": [
      "Тогда каждый компонент обращается к одному настроенному сервису",
      "Страницы не умеют импортировать",
      "Плагины рендерят разметку",
      "Сервисы становятся статичными"
    ],
    "correctIndex": 0,
    "explanation": "Централизованная настройка внедряет один раз на всё приложение, поэтому потребители разделяют конфигурацию: предоставления живут на экземпляре приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Что происходит, если настройка плагина выбрасывает исключение во время SSR?",
    "options": [
      "Страница рендерится, не замечая этого",
      "Создание приложения для этого запроса завершается ошибкой, и срабатывает обработка ошибок",
      "Клиент повторяет запуск плагина",
      "Затрагивается только CSS"
    ],
    "correctIndex": 1,
    "explanation": "Плагины выполняются до рендеринга, поэтому исключение прерывает запуск: ни одна страница не смонтируется на сломанном экземпляре приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Почему настройку плагина оставляют синхронной для мелких чтений конфигурации?",
    "options": [
      "Синхронность включает SSR",
      "Асинхронные плагины запрещены",
      "Это не задерживает монтирование приложения асинхронной работой, которая не нужна сразу",
      "Это кеширует плагины"
    ],
    "correctIndex": 2,
    "explanation": "Запуск блокируется на промисах плагинов, поэтому лишние await замедляют первый рендер: монтирование ждёт завершения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Почему модули разделяют код на настройку при сборке и папки рантайма?",
    "options": [
      "Этого требует CSS",
      "Чтобы удвоить число файлов",
      "Настройка меняет сборку, рантайм-компоненты работают в приложении",
      "Маршруты нужно копировать"
    ],
    "correctIndex": 2,
    "explanation": "У логики модуля две жизни: регистрация происходит при сборке, а поставляемый код выполняется позже, потому что фазы различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Чем помогает резолвер модуля, созданный через createResolver?",
    "options": [
      "Хеширование паролей",
      "Разрешение DNS",
      "Создание маршрутов из URL",
      "Поиск файлов относительно реализации модуля"
    ],
    "correctIndex": 3,
    "explanation": "Модули переезжают между проектами, поэтому относительное разрешение находит поставляемые файлы: абсолютные пути сломали бы переносимость.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Как опции модуля в nuxt.config обычно объединяются со значениями по умолчанию?",
    "options": [
      "Конфигурация проекта имеет приоритет над значениями по умолчанию модуля",
      "Значения по умолчанию всегда побеждают",
      "Опции игнорируются",
      "Учитываются только переменные окружения"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация пользователя перекрывает поставляемые значения по умолчанию, поэтому проекты настраивают модули: конфигурация применяется последним слоем.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Что делает addImports из модуля?",
    "options": [
      "Добавляет страницы",
      "Регистрирует композаблы и утилиты для автоимпорта",
      "Добавляет только CSS",
      "Создаёт API-маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Хелперы Kit расширяют поверхность приложения, поэтому зарегистрированные хелперы становятся глобальными: модуль сообщает о них Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Почему в метаданных модуля объявляют совместимость с версией Nuxt?",
    "options": [
      "Чтобы включить предрендер",
      "Чтобы задать заголовок приложения",
      "Чтобы явно падать на неподдерживаемых версиях фреймворка",
      "Чтобы кешировать модули"
    ],
    "correctIndex": 2,
    "explanation": "API меняются между мажорными версиями, поэтому объявление поддержки позволяет Nuxt предупредить заранее: иначе несовместимость проявится загадочными ошибками.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Что такое слой по отношению к модулю?",
    "options": [
      "Модули — это папки страниц",
      "Это синонимы",
      "Слои работают только в браузерах",
      "Слой — это переиспользуемая часть проекта, модуль — расширение сборки"
    ],
    "correctIndex": 3,
    "explanation": "Слои добавляют файлы приложения и конфигурацию, а модули программируют сборку, поэтому их точки расширения различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Почему рантайм-плагин регистрируют из модуля, а не копируют в app/plugins?",
    "options": [
      "Модуль поставляет его версионированным вместе с функциональностью",
      "Плагины не могут жить в приложениях",
      "Это прячет плагин в CSS",
      "Это обходит Nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Дистрибутив упаковывает рантайм-части, поэтому пользователи получают поведение, включив модуль: файлы едут вместе с пакетом.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Что позволяет мутация nuxt.options внутри setup модуля?",
    "options": [
      "Редактирование DOM браузера",
      "Чтение и корректировку разрешённой конфигурации проекта",
      "Запись в базу данных",
      "Установку куки"
    ],
    "correctIndex": 1,
    "explanation": "Настройка получает разрешённые опции, поэтому модули могут подстраиваться: решениям сборки нужен контекст проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Почему шаблоны модуля отделяют от написанных вручную рантайм-файлов?",
    "options": [
      "Рантайм-файлы запрещены",
      "Шаблоны — это CSS",
      "Шаблоны генерируются в .nuxt с разрешёнными импортами",
      "Генерация пропускает TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные файлы могут импортировать через границы сборки, поэтому шаблоны связывают setup сборки с рантаймом: пути разрешаются при генерации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Что меняет отключение модуля в конфигурации?",
    "options": [
      "Страницы, использующие его, исправляются автоматически",
      "Его исходные файлы удаляются",
      "Удаляется только CSS",
      "Его setup и регистрации исключаются из сборки"
    ],
    "correctIndex": 3,
    "explanation": "Модули — это расширения по желанию, поэтому удаление из списка убирает их эффекты: больше их никто не регистрирует.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "В каком порядке выполняются именованные мидлвары из массива?",
    "options": [
      "Всегда параллельно",
      "В обратном алфавитном порядке",
      "По времени создания файла",
      "В порядке перечисления в мидлваре definePageMeta"
    ],
    "correctIndex": 3,
    "explanation": "Массивы задают последовательность, поэтому стражи компонуются предсказуемо: каждый выполняется до следующего.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Что представляют аргументы to и from в мидлваре маршрута?",
    "options": [
      "Объекты целевого и текущего маршрута",
      "Тела запроса и ответа",
      "props и emits",
      "Сервер и клиент"
    ],
    "correctIndex": 0,
    "explanation": "Контекст навигации имеет форму маршрута, поэтому стражи смотрят на назначение и источник: эти поля несут параметры и метаданные.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Как возврат ничего из мидлвара маршрута влияет на навигацию?",
    "options": [
      "Навигация молча прерывается",
      "Навигация продолжается как обычно",
      "Происходит редирект на главную",
      "Страница перезагружается"
    ],
    "correctIndex": 1,
    "explanation": "undefined означает разрешение по умолчанию, поэтому стражи включают блокировку, только возвращая редирект или прерывание: иначе поток продолжается.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Когда глобальные мидлвары маршрутов выполняются при прямом SSR-запросе?",
    "options": [
      "Только в продакшене",
      "Только после клика",
      "При начальном разрешении маршрута на сервере, а также при клиентских переходах",
      "Только для API-маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Начальная навигация всё равно навигация, поэтому глобальные стражи выполняются на сервере: первый маршрут разрешается там.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Почему в мидлваре авторизации защищают страницу входа от циклов редиректа?",
    "options": [
      "Редиректы кешируются",
      "Вход запрещает куки",
      "Глобальный мидлвар пропускает страницы входа",
      "Неаутентифицированные пользователи должны иметь возможность дойти до самой страницы входа"
    ],
    "correctIndex": 3,
    "explanation": "Сплошной редирект поймал бы и сам пункт назначения, поэтому исключения предотвращают циклы: стража и цель должны различаться.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Чем уникален встроенный анонимный мидлвар в definePageMeta?",
    "options": [
      "Функцию можно указать напрямую вместо именованного файла",
      "Он выполняется только на сервере",
      "Он пропускает объекты маршрутов",
      "Он становится плагином"
    ],
    "correctIndex": 0,
    "explanation": "Массив метаданных принимает функции, поэтому локальным для страницы стражам не нужен файл мидлвара: определение встроенное.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Почему мидлвар маршрута держат свободным от тяжёлой асинхронной работы?",
    "options": [
      "Асинхронность запрещена",
      "Он задерживает каждую навигацию до своего завершения",
      "Мидлвар обходит отложенный рендеринг",
      "Работа переезжает в CSS"
    ],
    "correctIndex": 1,
    "explanation": "Навигация ждёт стражей, поэтому медленные проверки ощущаются как лаг: роутер ожидает каждый мидлвар.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Чем мидлвар маршрутов отличается от серверного мидлвара Nitro?",
    "options": [
      "Мидлвар маршрутов обрабатывает API",
      "Они идентичны",
      "Мидлвар маршрутов охраняет навигацию Vue, серверный мидлвар перехватывает HTTP-запросы",
      "Серверный мидлвар рендерит страницы"
    ],
    "correctIndex": 2,
    "explanation": "Разные слои носят одно имя, поэтому точки выполнения у них различаются: один оборачивает маршрутизацию, другой — HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "nitro"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Для чего страж может использовать route.meta?",
    "options": [
      "CSS-переменные",
      "Хранение паролей",
      "Предрендер",
      "Чтение флагов, заданных definePageMeta, для принятия решения"
    ],
    "correctIndex": 3,
    "explanation": "Метаданные — это канал конфигурации отдельной страницы, поэтому стражи ветвятся по ним: страницы объявляют там свои требования.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Почему в мидлваре авторизации очищают параметр запроса для обратного редиректа?",
    "options": [
      "Открытые редиректы — это поверхность атаки",
      "Параметры запроса являются типами",
      "Вход игнорирует параметры",
      "Мидлвар не может прочитать параметры запроса"
    ],
    "correctIndex": 0,
    "explanation": "Цели, подставленные пользователем, могут увезти с сайта, поэтому белый список локальных путей предотвращает злоупотребление: редиректы следуют переданному значению.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Какие поля формируют объект createError?",
    "options": [
      "statusCode, statusMessage, fatal и необязательное data",
      "Только CSS-класс",
      "Только параметры маршрута",
      "Значения куки"
    ],
    "correctIndex": 0,
    "explanation": "Эти поля задают статус ответа и его представление, поэтому обработчики передают смысл: объект ошибки несёт метаданные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Чем нефатальная ошибка fetch отличается от фатальной ошибки, выброшенной исключением?",
    "options": [
      "Обе всегда заменяют страницу",
      "Нефатальная попадает в error ref для локальной обработки, фатальная заменяет страницу",
      "Ни одну нельзя поймать",
      "Фатальная только логируется"
    ],
    "correctIndex": 1,
    "explanation": "Серьёзность определяет масштаб, поэтому для ошибок в ref возможна локальная обработка: сама страница сохранилась.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Что меняет fatal: true в createError?",
    "options": [
      "Кэширует страницу",
      "Превращается лишь в предупреждение в консоли",
      "Ошибка переходит на полноэкранную страницу ошибки",
      "Предрендерит ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Фатальные ошибки проходят мимо локальной обработки, поэтому оболочка приложения заменяется: восстановление на месте невозможно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Почему при сбое серверный обработчик возвращает обобщённый statusMessage?",
    "options": [
      "Чтобы включить кэширование",
      "Чтобы ускорить ответ",
      "Чтобы скрыть код статуса",
      "Чтобы не раскрывать клиентам внутренние детали"
    ],
    "correctIndex": 3,
    "explanation": "Сообщения видны клиенту, поэтому внутренние детали остаются на сервере в логах: раскрытие помогает злоумышленникам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Что делает clearError() без перенаправления?",
    "options": [
      "Сбрасывает состояние ошибки, чтобы приложение снова могло отрендериться",
      "Перезагружает документ",
      "Удаляет маршрут",
      "Повторяет неудачный fetch"
    ],
    "correctIndex": 0,
    "explanation": "Сброс обнуляет состояние границы ошибки, поэтому рендеринг возобновляется: Nuxt больше не удерживает сбой.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Когда встроенный интерфейс ошибки предпочтительнее showError?",
    "options": [
      "Для отсутствующих маршрутов",
      "Для восстановимых сбоев, когда оболочка страницы остаётся полезной",
      "Для падений макета",
      "Для фатальных сбоев SSR"
    ],
    "correctIndex": 1,
    "explanation": "Локальная обработка сохраняет контекст, поэтому панель повтора лучше целой страницы, когда каркас уцелел: серьёзность низкая.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Какой HTTP-статус сопровождает выброшенный createError с кодом 404 во время SSR?",
    "options": [
      "Всегда 500",
      "200 с баннером ошибки",
      "404 в ответе",
      "302 на главную"
    ],
    "correctIndex": 2,
    "explanation": "statusCode управляет строкой ответа, поэтому серверы и поисковые роботы видят правду: SSR фиксирует статус.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Почему на сервере логируют подробные ошибки, прежде чем выбросить чистую?",
    "options": [
      "Ошибкам нужны файлы",
      "Логи заменяют ответы",
      "Клиенты читают серверные логи",
      "Операторам нужна диагностика, которую клиенты получать не должны"
    ],
    "correctIndex": 3,
    "explanation": "Двум аудиториям нужны разные подробности, поэтому логи фиксируют причины, а выброшенное сообщение остаётся безопасным: раскрытие контролируется.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Что позволяет поле data в createError?",
    "options": [
      "Структурированные дополнительные сведения для отображения на странице ошибки",
      "Тела запросов",
      "TTL кэша",
      "Псевдонимы маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские данные передаются вместе с ошибкой, поэтому страницы могут объяснить контекст: объект несёт больше, чем просто сообщение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Как странице обрабатывать ошибку fetch с кодом 401 в защищённой области?",
    "options": [
      "Игнорировать и рендерить пустые места",
      "Перенаправить на вход или вызвать showError, а не рендерить пустой приватный контент",
      "Закэшировать как успех",
      "Предрендерить её"
    ],
    "correctIndex": 1,
    "explanation": "Сбой аутентификации — проблема уровня навигации, поэтому обработка уводит пользователя: приватный интерфейс не отрендерится без личности.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Что заменяет обычное дерево приложения в app/error.vue?",
    "options": [
      "Только слот страницы",
      "Весь рендеринг макета и страницы для этого ответа с ошибкой",
      "Только слот заголовка",
      "Ничего, это фрагмент внутри страниц"
    ],
    "correctIndex": 1,
    "explanation": "Страницы ошибок замещают корень приложения, поэтому макеты обходятся: сбой может затрагивать и их.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Как связаны проп error и useError() в error.vue?",
    "options": [
      "Проп — это CSS, композабл — данные",
      "useError возвращает маршрут",
      "Оба предоставляют активный объект ошибки",
      "Это несвязанные системы"
    ],
    "correctIndex": 2,
    "explanation": "Одно состояние ошибки питает оба способа доступа, поэтому работает любой: они отражают один и тот же сбой.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Какие поля ошибки наиболее полезны для условного интерфейса ошибки?",
    "options": [
      "Пути файлов маршрутов",
      "Только трассировки стека",
      "Куки запроса",
      "statusCode и statusMessage"
    ],
    "correctIndex": 3,
    "explanation": "Поля статуса классифицируют сбой для людей, поэтому ветвление по ним рендерит подходящий текст: коды несут смысл.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Почему обычная ссылка NuxtLink на главную внутри error.vue может не сработать после фатальной ошибки?",
    "options": [
      "Состояние фатальной ошибки нужно сбросить, прежде чем возобновится обычная навигация",
      "Ссылки отключены на страницах ошибок",
      "Маршрут главной удалён",
      "NuxtLink нужен SSR"
    ],
    "correctIndex": 0,
    "explanation": "Граница ошибки удерживает рендеринг, поэтому одна навигация может не вывести: сначала clearError освобождает состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "Что объединяет clearError({ redirect: '/' })?",
    "options": [
      "Только очистку логов",
      "Сброс ошибки и переход к цели",
      "Перезапуск сервера",
      "Предрендер главной"
    ],
    "correctIndex": 1,
    "explanation": "Опция сочетает восстановление с навигацией, поэтому один вызов выводит: запрошены и сброс состояния, и переход.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Рендерятся ли JSON-ошибки API Nitro через app/error.vue?",
    "options": [
      "Только в режиме разработки",
      "Да, всегда HTML",
      "Нет, обработчики API возвращают HTTP-ошибки напрямую, error.vue обрабатывает ошибки рендеринга приложения",
      "Через макеты"
    ],
    "correctIndex": 2,
    "explanation": "Разные слои обрабатывают разные сбои, поэтому JSON API остаётся в форме API: error.vue — корневой компонент Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "server-api"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Почему стоит избегать загрузки общих данных макета внутри error.vue?",
    "options": [
      "Загрузка вызывает перенаправления",
      "Страницы ошибок вообще не могут загружать данные",
      "Данные зашифрованы",
      "Сбойное поддерево может быть источником этих данных"
    ],
    "correctIndex": 3,
    "explanation": "Зависимости сломанной оболочки ненадёжны, поэтому автономный статичный интерфейс безопаснее: путь ошибки должен минимизировать предположения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "На что должен опираться блок для 404 в error.vue?",
    "options": [
      "error.statusCode === 404",
      "Длина имени маршрута",
      "Агент пользователя",
      "Наличие изображения"
    ],
    "correctIndex": 0,
    "explanation": "Коды статусов отличают «не найдено» от других сбоев, поэтому ветка опирается на код: текст зависит от причины.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Почему на пользовательской странице ошибки нужен способ восстановления?",
    "options": [
      "Поисковая оптимизация требует ссылок",
      "Пользователям нужен путь назад к рабочему маршруту",
      "Ошибки должны логироваться",
      "Макеты требуют кнопок"
    ],
    "correctIndex": 1,
    "explanation": "Тупик оставляет посетителей в ловушке, поэтому действия clearError восстанавливают поток: они сбрасывают состояние границы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Какая страница ошибки используется по умолчанию, если app/error.vue нет?",
    "options": [
      "Главная страница",
      "Пустая белая страница",
      "Встроенный оформленный рендеринг ошибок Nuxt",
      "JSON-ответ для страниц"
    ],
    "correctIndex": 2,
    "explanation": "Фреймворк поставляется с запасным интерфейсом, поэтому ошибки всё равно показываются осмысленно: Nuxt предоставляет корень по умолчанию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "Как ведут себя несколько динамических сегментов в одном пути?",
    "options": [
      "Они сливаются в одну строку",
      "Захватывается только первый сегмент",
      "Каждый сегмент в скобках становится отдельным именованным параметром",
      "Они становятся параметрами запроса"
    ],
    "correctIndex": 2,
    "explanation": "Каждая пара скобок задаёт захват, поэтому вложенные ресурсы предоставляют каждый id: парсер связывает по сегментам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Чем параметр пути отличается от значения строки запроса?",
    "options": [
      "Значения запроса создают маршруты",
      "Они одинаковы",
      "Параметры зашифрованы",
      "Параметры — структурные сегменты, значения запроса — необязательные дополнения после ?"
    ],
    "correctIndex": 3,
    "explanation": "Позиция сегмента задаёт параметры, а запрос вспомогателен, поэтому сопоставление зависит от параметров: шаблон маршрутизатора включает их.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Почему на странице деталей нужно реактивно следить за route.params?",
    "options": [
      "Экземпляры компонентов переиспользуются при смене параметров",
      "Параметры — статические строки",
      "setup перезапускается при каждой навигации",
      "Vue требует наблюдатели"
    ],
    "correctIndex": 0,
    "explanation": "Навигация внутри той же записи переиспользует setup, поэтому наблюдатели перезагружают данные: одноразовое чтение устаревает при смене идентичности.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Какой тип имеет параметр catch-all в useRoute?",
    "options": [
      "Числовой счётчик",
      "Массив строк оставшихся сегментов (или строка в зависимости от доступа)",
      "Объект файлов",
      "Всегда присутствующий undefined"
    ],
    "correctIndex": 1,
    "explanation": "Оставшиеся сегменты собираются по порядку, поэтому вложенные пути приходят последовательностью: подстановочный знак захватывает каждый фрагмент.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Почему нужно сохранять ведущие нули, если параметр id трактуется как код?",
    "options": [
      "Vue убирает нули",
      "Числа сохраняют нули",
      "Параметры — строки, и ведущие нули значимы как текст",
      "Id в URL — целые числа"
    ],
    "correctIndex": 2,
    "explanation": "Текст сохраняет форматирование, поэтому раннее преобразование теряет информацию: числовой парсинг отбрасывает ведущие нули.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "typescript-support"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Какое имя маршрута обычно выводит файловая маршрутизация для users/[id].vue?",
    "options": [
      "Всегда index",
      "Только безымянные маршруты",
      "Хэш файла",
      "Имя в стиле users-id из сегментов пути"
    ],
    "correctIndex": 3,
    "explanation": "Имена создаются из сегментов, поэтому ссылки могут их использовать: предсказуемые имена помогают программной навигации.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Когда необязательный сегмент лучше обязательного?",
    "options": [
      "Когда базовый путь сам по себе осмысленный маршрут",
      "Когда id обязательны",
      "Никогда, необязательные недопустимы",
      "Когда параметры должны быть числами"
    ],
    "correctIndex": 0,
    "explanation": "Необязательный соответствует обеим глубинам, поэтому страницы списка могут делить компонент деталей: отсутствие — допустимое состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Почему нужно валидировать параметр, прежде чем использовать его как ключ базы данных?",
    "options": [
      "Параметры доверенные",
      "Некорректные значения должны чисто давать 404, а не порождать бессмысленный запрос",
      "Базы данных отвергают строки",
      "Маршруты сами валидируют"
    ],
    "correctIndex": 1,
    "explanation": "Вводу из URL не доверяют, поэтому проверки предотвращают ложные запросы: любой текст может занять сегмент.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Как динамический сегмент взаимодействует со статическими соседними файлами?",
    "options": [
      "Оба рендерятся вместе",
      "Динамический всегда побеждает статический",
      "Статические имена обычно имеют приоритет для своего точного пути",
      "Статические файлы игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "Точные совпадения более конкретны, поэтому маршрутизация предпочитает их: порядок по конкретности разрешает неоднозначность.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Что включает route.fullPath, чего нет в одних лишь params?",
    "options": [
      "Исходный код компонента",
      "Только шаблон",
      "Серверные заголовки",
      "Строку запроса и хэш в том виде, как они посещены"
    ],
    "correctIndex": 3,
    "explanation": "fullPath — это конкретный URL, поэтому он несёт дополнительное сверх захваченных сегментов: он представляет фактическое местоположение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Что сообщает поле status у useAsyncData?",
    "options": [
      "Число попаданий в кэш",
      "HTTP-статус CSS",
      "Качество совпадения маршрута",
      "idle, pending, success или error жизненного цикла запроса"
    ],
    "correctIndex": 3,
    "explanation": "status отражает ход асинхронной операции, поэтому интерфейс может ветвиться: четыре состояния описывают путь запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Что даёт опция default() в useAsyncData?",
    "options": [
      "Значение данных до того, как обработчик завершится",
      "Запасной маршрут",
      "Политику повторных попыток",
      "Ключ кэша"
    ],
    "correctIndex": 0,
    "explanation": "Значение по умолчанию заполняет период ожидания, поэтому шаблоны отрисовывают заглушки: данные начинаются с переданного значения.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "К чему привязывает повторную загрузку опция watch в useAsyncData?",
    "options": [
      "Позицию прокрутки",
      "Выбранные реактивные источники, изменения которых заново выполняют обработчик",
      "CSS-классы",
      "Перезапуски сервера"
    ],
    "correctIndex": 1,
    "explanation": "watch регистрирует зависимости, поэтому изменения сразу вызывают повторный запуск: эти источники объявлены триггерами.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "Чем роль execute отличается от роли refresh?",
    "options": [
      "execute — это CSS",
      "В любой версии они противоположны",
      "execute запускается с учётом опций вроде проверки immediate, а refresh принудительно повторяет активный запрос",
      "refresh только очищает кэш"
    ],
    "correctIndex": 2,
    "explanation": "Оба запускают работу, но с разной семантикой, поэтому выбор важен: execute уважает конфигурацию запроса, а refresh перезапрашивает текущее состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Что предотвращает immediate: false при инициализации?",
    "options": [
      "Гидратацию",
      "Сам SSR",
      "Проверку типов",
      "Автоматический запуск обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Ручное управление откладывает первый запуск, поэтому инициализация завершается в простое: выполнение ждёт явного вызова.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Зачем страницам списков ключ, производный от параметров, в useAsyncData?",
    "options": [
      "Каждый набор параметров получает свою запись в кэше",
      "Ключи становятся URL",
      "Ключи шифруют фильтры",
      "Ключи всегда отключают дедупликацию"
    ],
    "correctIndex": 0,
    "explanation": "Идентичность по ключу разделяет варианты, поэтому при смене параметров показываются верные данные из кэша: записи адресуются по ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "dynamic-routes"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Что меняет lazy: true для блокировки навигации?",
    "options": [
      "Загрузка отключается",
      "Навигация не блокируется в ожидании запроса",
      "SSR пропускается полностью",
      "Данные становятся статическими"
    ],
    "correctIndex": 1,
    "explanation": "lazy отделяет фиксацию маршрута от завершения запроса, поэтому экраны отрисовывают каркас: обработчик завершается в фоне.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Когда выполняется transform относительно сохранения данных?",
    "options": [
      "Только на сервере и только один раз за всё время",
      "После рендера в CSS",
      "На сыром результате обработчика до того, как он сохранён в data",
      "Только на шаблоне"
    ],
    "correctIndex": 2,
    "explanation": "Преобразование формирует то, что сохраняется, поэтому потребители видят уже сопоставленное значение: сырой результат сначала обрабатывается.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Что происходит с ошибкой обработчика во время SSR при использовании useAsyncData?",
    "options": [
      "Она превращается в редирект",
      "Она всегда роняет сервер",
      "Она молча проглатывается в значение по умолчанию",
      "Она фиксируется в error/status и сериализуется для клиента"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки входят в асинхронное состояние, поэтому гидратация знает о сбое: сериализация включает статус ошибки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Почему в useAsyncData лучше передавать функцию-обработчик, а не голый промис?",
    "options": [
      "Nuxt может повторно выполнять, дедуплицировать и сериализовать загрузки на основе функций",
      "Промисы не могут разрешиться",
      "Функции — это CSS",
      "Обработчики пропускают ключи"
    ],
    "correctIndex": 0,
    "explanation": "Для повторного запуска нужен вызываемый код, поэтому refresh работает: в отличие от одноразового промиса, обработчик можно запустить снова.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Что меняет useLazyFetch по сравнению с useFetch?",
    "options": [
      "Навигация не блокируется до завершения первого запроса",
      "Он убирает данные SSR",
      "Он отключает payload",
      "Он загружает только в CSS"
    ],
    "correctIndex": 0,
    "explanation": "Ленивые варианты отделяют фиксацию от завершения, поэтому экраны отрисовываются раньше: данные приходят после навигации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Зачем использовать экземпляр $fetch с baseURL для внешнего API?",
    "options": [
      "Он пререндерит вызовы",
      "Он централизует хост и заголовки для множества вызовов",
      "Он заменяет маршруты",
      "Он шифрует токены"
    ],
    "correctIndex": 1,
    "explanation": "Опции экземпляра применяются к каждому вызову, поэтому повторяющаяся конфигурация хранится в одном месте: фабрика фиксирует значения по умолчанию.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Что обычно делают перехватчики onRequest в useFetch?",
    "options": [
      "Кэшируют ответы навсегда",
      "Отрисовывают страницы ошибок",
      "Добавляют или меняют заголовки до отправки запроса",
      "Меняют маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Хуки запроса выполняются перед отправкой, поэтому можно добавить заголовки авторизации: вызов вот-вот уйдёт.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Что делает pick в опциях useFetch?",
    "options": [
      "Выбирает CSS",
      "Выбирает маршрут",
      "Выбирает сервер",
      "Выбирает подмножество ключей из ответа для сохранения"
    ],
    "correctIndex": 3,
    "explanation": "pick урезает payload, поэтому в data остаются только нужные ключи: сохранение применяет выборку после запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Чем опция query отличается от склейки строк в URL?",
    "options": [
      "Значения кодируются и структурируются слоем запроса",
      "Она дописывает сырой текст без кодирования",
      "Она становится путём",
      "Она отключает реактивность"
    ],
    "correctIndex": 0,
    "explanation": "Структурированная работа с query кодирует значения, поэтому параметры безопасны: сериализация выполняется в одном месте.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Что видит onResponseError, чего не может onResponse?",
    "options": [
      "Только успешные payload",
      "Неудачные ответы с их статусом и телом для побочных эффектов",
      "CSS",
      "Предупреждения сборки"
    ],
    "correctIndex": 1,
    "explanation": "Хуки ошибок срабатывают при отказе, поэтому логирование и редиректы для сбоев возможны: это отдельная ветка.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Зачем передавать заголовки реактивно в useFetch?",
    "options": [
      "Серверы игнорируют заголовки",
      "Заголовки становятся маршрутами",
      "Изменения токена должны применяться к следующему отслеживаемому перезапросу",
      "Это включает пререндер"
    ],
    "correctIndex": 2,
    "explanation": "Реактивные источники заново запускают загрузку, поэтому используются свежие учётные данные: watch включает изменившийся вход.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Чем $fetch отличается от useFetch в контексте обработчика событий?",
    "options": [
      "useFetch работает только в CSS",
      "Оба сериализуют payload",
      "$fetch отрисовывает страницы",
      "$fetch — это обычный запрос без интеграции с payload SSR"
    ],
    "correctIndex": 3,
    "explanation": "Обычный fetch возвращает промисы, а useFetch регистрирует состояние жизненного цикла, поэтому решает контекст: преимущества payload доступны только через композабл.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Что делает method: 'POST' вместе с body в useFetch?",
    "options": [
      "Отправляет клиентский или серверный запрос с сериализованным телом",
      "Пререндерит форму",
      "Создаёт маршрут",
      "Кэширует бессрочно"
    ],
    "correctIndex": 0,
    "explanation": "Опции запроса соответствуют семантике HTTP, поэтому изменения передаются в теле: запрос строится из опций.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Когда useFetch предпочтительнее useAsyncData с $fetch?",
    "options": [
      "Никогда, они не связаны",
      "Когда работа с URL, методом и payload напрямую ложится на опции запроса",
      "Только в файлах CSS",
      "Только для статических ресурсов"
    ],
    "correctIndex": 1,
    "explanation": "useFetch оборачивает useAsyncData с формированием запроса, поэтому выигрыш в удобной работе с URL: обёртка добавляет семантику.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Когда инициализатор useState вызывается на клиенте после SSR?",
    "options": [
      "Всегда, перезаписывая состояние сервера",
      "Не вызывается, если сериализованное значение для ключа уже есть",
      "Только в devtools",
      "После каждой навигации"
    ],
    "correctIndex": 1,
    "explanation": "Состояние из payload важнее клиентской инициализации, поэтому принимается серверное значение: гидратация повторно использует сериализованные записи.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Какое время жизни у обычных данных useState при полных перезагрузках?",
    "options": [
      "Сохраняется в куки",
      "Сохраняется в localStorage",
      "Сбрасывается, в хранилище ничего не сохраняется",
      "Сохраняется в CDN"
    ],
    "correctIndex": 2,
    "explanation": "useState живёт в памяти приложения и в payload, поэтому перезагрузки начинаются заново: за ним нет долговременного хранилища.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Почему useState принимает функцию-инициализатор, а не готовое значение?",
    "options": [
      "Это включает пререндер",
      "Функции сериализуются как состояние",
      "Значения обязаны быть функциями",
      "Создание ленивое и учитывает сервер, что избегает лишней работы и расхождений"
    ],
    "correctIndex": 3,
    "explanation": "Ленивая инициализация выполняется только при первом создании ключа, поэтому неиспользуемые ключи ничего не стоят, а создание на сервере контролируется.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Что произойдёт, если две функции случайно переиспользуют один ключ useState с разными формами?",
    "options": [
      "Они делят и портят один слот",
      "Nuxt разносит по пространствам имён по компонентам",
      "Ключи автоматически получают префикс файла",
      "Типы безопасно объединяются"
    ],
    "correctIndex": 0,
    "explanation": "Ключи — это глобальные адреса, поэтому коллизии создают алиасы хранилища: идентичность определяется только ключом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Как вложенное изменение через массив useState остаётся реактивным?",
    "options": [
      "Массивы копируются при каждом чтении",
      "Сохранённое значение — это реактивный прокси Vue",
      "SSR сериализует при изменении",
      "push обходит реактивность"
    ],
    "correctIndex": 1,
    "explanation": "useState оборачивает значения реактивно, поэтому глубокие изменения уведомляют: ref хранит прокси.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Где данные useState оказываются в документе SSR?",
    "options": [
      "В файлах CSS",
      "Только в куки",
      "В сериализованном payload/state для гидратации",
      "В заголовках ответа"
    ],
    "correctIndex": 2,
    "explanation": "Состояние передаётся вместе с payload, поэтому клиентская гидратация его принимает: сериализация переносит значения с ключами.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "payload-extraction"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Почему useState лучше модульного синглтона для данных отдельного запроса?",
    "options": [
      "SSR запрещает модули",
      "Синглтоны всегда быстрее",
      "Модули не могут хранить ref",
      "Состояние ограничено экземпляром приложения/запроса"
    ],
    "correctIndex": 3,
    "explanation": "Область на запрос предотвращает утечку между запросами, поэтому значения остаются изолированными: каждая отрисовка получает своё хранилище.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Что ломает возврат отсоединённой копии значения useState?",
    "options": [
      "Живую связь с общим реактивным состоянием",
      "Сериализацию",
      "Регистрацию ключей",
      "Ключи гидратации"
    ],
    "correctIndex": 0,
    "explanation": "Копии разрывают связь с ref, поэтому обновления перестают распространяться: потребители держат снимок, а не источник.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Когда хранилище в куки лучше useState для настройки?",
    "options": [
      "Для временного состояния наведения",
      "Когда она должна переживать перезагрузки и быть читаемой во время SSR",
      "Для вычисляемых итогов",
      "Для локальных флагов компонента"
    ],
    "correctIndex": 1,
    "explanation": "Куки приходят вместе с запросами, поэтому SSR может их прочитать, а перезагрузки их сохраняют: данные хранятся в браузерном хранилище куки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Почему ключи useState должны быть описательными и в пространстве имён?",
    "options": [
      "Ключи задают куки",
      "Ключи становятся URL",
      "Склонные к коллизиям глобальные ключи — главный источник сбоев",
      "Ключи — это CSS"
    ],
    "correctIndex": 2,
    "explanation": "Глобальная адресация требует осмысленности, поэтому дисциплина именования предотвращает алиасы: автоматического разделения областей нет.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Какое хранилище подходит для значения, нужного при SSR и после перезагрузок?",
    "options": [
      "Только useState",
      "Обычный локальный ref",
      "Состояние useCookie",
      "Переменная модуля"
    ],
    "correctIndex": 2,
    "explanation": "Куки передаются вместе с запросами и сохраняются в браузере, поэтому SSR читает их после перезагрузок: хранилище куки долговечно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Когда отдельное хранилище Pinia лучше разрозненных ключей useState?",
    "options": [
      "Для переменных CSS",
      "Для одного переключателя",
      "Для серверных данных на каждый запрос",
      "Когда многие компоненты совместно используют структурированное состояние с действиями и нужны инструменты"
    ],
    "correctIndex": 3,
    "explanation": "Хранилища упорядочивают сложное общее состояние, поэтому масштаб их оправдывает: без структуры разрозненные ключи становятся неподдерживаемыми.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Что сохраняет storeToRefs, а обычная деструктуризация теряет?",
    "options": [
      "Реактивность отдельных полей хранилища",
      "Серверную сериализацию",
      "Сохранение куки",
      "Параметры маршрута"
    ],
    "correctIndex": 0,
    "explanation": "ref остаются связанными с состоянием хранилища, поэтому обновления распространяются: toRefs возвращает живые привязки, а не снимки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Как @pinia/nuxt передаёт состояние хранилища при SSR на клиент?",
    "options": [
      "Хранилища синхронизируются через куки",
      "Он сериализует начальное состояние хранилища в полезную нагрузку",
      "Клиенты повторно вызывают все действия",
      "Состояние живёт в CSS"
    ],
    "correctIndex": 1,
    "explanation": "Сериализация полезной нагрузки связывает экземпляры, поэтому при гидратации принимается серверное состояние: модуль его передаёт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "payload-extraction"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Какое состояние должно оставаться локальным для компонента в обычном ref?",
    "options": [
      "Пользователь авторизации между страницами",
      "Итоги корзины, общие для всего приложения",
      "Флаг наведения или открытия, который использует только один компонент",
      "Предпочтение темы"
    ],
    "correctIndex": 2,
    "explanation": "Область видимости должна соответствовать совместному использованию, поэтому интерфейс одного компонента остаётся локальным: более широкий доступ потребовал бы общего источника.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Что даёт default() в useCookie при первом посещении?",
    "options": [
      "Предрендеренный контент",
      "Серверный секрет",
      "Идентификатор сессии",
      "Значение, используемое, пока куки фактически не установлены"
    ],
    "correctIndex": 3,
    "explanation": "Значения по умолчанию заполняют отсутствующие куки, поэтому при первом рендере есть значение: пока ничего не сохранено.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Почему состояние куки видно серверу при последующих запросах?",
    "options": [
      "Браузеры отправляют куки с каждым запросом к источнику",
      "Nuxt читает localStorage на сервере",
      "Куки живут только в полезной нагрузке",
      "Серверы опрашивают браузеры"
    ],
    "correctIndex": 0,
    "explanation": "Передача с запросом и есть механизм куки, поэтому SSR видит предпочтения: браузер их прикрепляет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Какое состояние уместно в useState, а не в хранилище?",
    "options": [
      "Сложные сценарии корзины",
      "Простые общие значения, дружественные к SSR, без действий",
      "Только сохранённые предпочтения",
      "Содержимое серверной базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Для лёгкого совместного использования подходят ключи, поэтому небольшие значения остаются простыми: хранилища добавляют лишнюю церемонию, не оправданную в таком масштабе.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Чем отличаются действия Pinia по их роли при SSR?",
    "options": [
      "Действия это CSS",
      "Они выполняются только в инструментах разработчика",
      "Они могут выполняться на сервере, а их мутации сериализуются на клиент",
      "Действия пропускают состояние"
    ],
    "correctIndex": 2,
    "explanation": "Действия, выполненные на сервере, формируют начальное состояние, поэтому гидратация на клиенте начинается с серверных результатов: сериализация следует за этим.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Какова основная цена чрезмерно глобального состояния?",
    "options": [
      "Типы удаляются",
      "Страницы не могут рендериться",
      "SSR отключается",
      "Устаревшие или связанные значения становятся трудными для понимания"
    ],
    "correctIndex": 3,
    "explanation": "Глобальная область видимости скрывает принадлежность, поэтому ошибки множатся: каждый потребитель может изменить общие значения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Что такое аргумент event в обработчике Nitro?",
    "options": [
      "Правило CSS",
      "Экземпляр компонента Vue",
      "Схема базы данных",
      "Объект контекста HTTP-запроса и ответа для этого вызова"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики получают одно событие на запрос, поэтому помощники читают из него: все данные запроса связаны с этим объектом.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Как Nitro сериализует число, возвращённое из обработчика?",
    "options": [
      "Как текст тела ответа",
      "Как рендер страницы",
      "Как редирект",
      "Всегда как ошибку"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённые примитивы становятся телом, поэтому скалярные эндпоинты работают: Nitro приводит не-объектные значения к строке.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Что делает setResponseStatus(event, 201)?",
    "options": [
      "Создаёт маршрут",
      "Задаёт код статуса HTTP для формируемого ответа",
      "Запускает транзакцию базы данных",
      "Предрендерит обработчик"
    ],
    "correctIndex": 1,
    "explanation": "Статус это метаданные ответа, поэтому эндпоинты создания сигнализируют корректно: итоговый ответ несёт его.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Почему значения в результатах getQuery приходят строками?",
    "options": [
      "Обработчики приводят типы автоматически",
      "Nuxt шифрует числа",
      "URL это текст, парсинг не приводит числа к числу",
      "Строка запроса двоична"
    ],
    "correctIndex": 2,
    "explanation": "Текстовый транспорт сохраняет символы, поэтому числовая интерпретация выполняется явно: типизированного канала не существует.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "typescript-support"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Что даёт повторяющийся ключ в getQuery?",
    "options": [
      "Вложенный объект",
      "Всегда только последнее значение",
      "Ошибку",
      "Массив его значений"
    ],
    "correctIndex": 3,
    "explanation": "Множественность сохраняется как массивы, поэтому сборщики могут прочитать все значения: парсинг сохраняет повторы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Когда возврат обычного объекта предпочтительнее строки в API?",
    "options": [
      "Для контрактов данных JSON, которые клиенты разбирают структурно",
      "Только для скачивания файлов",
      "Никогда для API",
      "Только для страниц HTML"
    ],
    "correctIndex": 0,
    "explanation": "Объекты сериализуются в JSON со структурой, поэтому клиенты используют поля: типизированные данные лучше, чем разбор текста.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Что гарантирует выброс createError в обработчике?",
    "options": [
      "HTML-страницу ошибки Vue",
      "Структурированный ответ с ошибкой HTTP и её статусом",
      "Тихий 200",
      "Повтор от Nitro"
    ],
    "correctIndex": 1,
    "explanation": "Серверные ошибки это ответы протокола, поэтому статус и сообщение передаются: клиенты разветвляют логику по ним.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Зачем отделять кешированный обработчик от обычного для медленного отчёта?",
    "options": [
      "Кеширование рендерит HTML",
      "Обычные обработчики не могут возвращать данные",
      "defineCachedEventHandler воспроизводит дорогие результаты в пределах TTL",
      "Медленным отчётам нужны страницы"
    ],
    "correctIndex": 2,
    "explanation": "Повторное воспроизведение избегает пересчёта, поэтому дорогая работа амортизируется: обёртка хранит ответы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Чем getRouterParams полезнее, чем getRouterParam?",
    "options": [
      "Установка куки",
      "Чтение заголовков",
      "Разбор тела",
      "Чтение всех именованных сегментов сразу как объекта"
    ],
    "correctIndex": 3,
    "explanation": "Доступ во множественном числе возвращает всю карту, поэтому маршруты с несколькими сегментами удобно деструктурировать: один вызов собирает захваты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Почему нужно валидировать входные данные обработчика, а не доверять полям клиента?",
    "options": [
      "Запросы по определению недоверенные входные данные",
      "Валидация улучшает CSS",
      "Обработчики не могут читать тело",
      "Клиенты всегда отправляют правильные типы"
    ],
    "correctIndex": 0,
    "explanation": "Сетевые входные данные враждебны, поэтому проверки защищают логику: значения приходят от посторонних.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Что предоставляет event.context в мидлваре и обработчиках?",
    "options": [
      "Общее хранилище на запрос в объекте события",
      "Глобальное серверное состояние",
      "Хранилище браузера",
      "Область CSS"
    ],
    "correctIndex": 0,
    "explanation": "Контекст привязан к одному запросу, поэтому вышестоящий мидлвар передаёт значения дальше: оба используют одно событие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Чем setHeader отличается от appendHeader?",
    "options": [
      "Они идентичны",
      "set заменяет значение заголовка, append добавляет ещё одно",
      "append удаляет значения",
      "set работает только с запросами"
    ],
    "correctIndex": 1,
    "explanation": "Замена или добавление важны для многозначных заголовков, поэтому правильный выбор сохраняет или перезаписывает: семантика различается.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Почему читать заголовки запроса через помощники, а не через сырой req?",
    "options": [
      "Помощники рендерят HTML",
      "Сырой req нигде недоступен",
      "Помощники нормализуют регистр и обеспечивают безопасный доступ для пресетов",
      "Заголовки это маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Переносимые помощники абстрагируют среды выполнения, поэтому доступ к заголовкам работает во всех пресетах: сырые объекты Node различаются в зависимости от хоста.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Что делает readBody с POST-телом JSON?",
    "options": [
      "Устанавливает куки ответа",
      "Возвращает объединённые параметры запроса",
      "Потоково пишет файл на диск",
      "Разбирает поток запроса в объект"
    ],
    "correctIndex": 3,
    "explanation": "Тело приходит потоком, поэтому разбор материализует поля: обработчикам нужны структурированные входные данные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Почему getHeader сопоставляет имена без учёта регистра?",
    "options": [
      "Имена заголовков HTTP нечувствительны к регистру",
      "Nuxt приводит URL к нижнему регистру",
      "Куки сводят регистр",
      "Методы сводят регистр"
    ],
    "correctIndex": 0,
    "explanation": "Семантика RFC игнорирует регистр, поэтому поиск нормализуется: отправители могут выбрать любой регистр.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Чем полезен event.path в мидлваре?",
    "options": [
      "Чтение POST-данных JSON",
      "Ветвление логики по пути URL запроса",
      "Установка куки",
      "Рендеринг страниц"
    ],
    "correctIndex": 1,
    "explanation": "Путь разбирается из цели запроса, поэтому мидлвар может ограничить поведение: данные маршрутизации есть в событии.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Почему куки устанавливают серверные обработчики, а не JS страницы?",
    "options": [
      "Обработчики рендерят быстрее",
      "JS не может устанавливать куки",
      "Сессионные куки httpOnly недоступны скриптам по замыслу",
      "Куки это CSS"
    ],
    "correctIndex": 2,
    "explanation": "Флаги, установленные сервером, защищают токены, поэтому скрипты не могут их украсть: httpOnly скрывает значения от JS.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Что делает deleteCookie?",
    "options": [
      "Перечисляет все куки",
      "Читает значение куки",
      "Шифрует куки",
      "Делает куки просроченными в ответе браузеру"
    ],
    "correctIndex": 3,
    "explanation": "Удаление это просроченный Set-Cookie, поэтому выход из системы очищает состояние: браузер отбрасывает токен.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Зачем пересылать выбранные заголовки при проксировании к вышестоящему сервису в обработчике?",
    "options": [
      "Вышестоящему сервису может понадобиться контекст авторизации или локали от клиента",
      "Заголовки становятся телом",
      "Проксирование запрещает заголовки",
      "Куки это URL"
    ],
    "correctIndex": 0,
    "explanation": "Выборочная пересылка сохраняет контекст, поэтому логика вышестоящего сервиса работает: метаданные исходного запроса передаются.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Что предоставляет event.node в обработчиках с пресетом Node?",
    "options": [
      "ref Vue",
      "Сырые объекты запроса и ответа Node как лазейку",
      "Окно браузера",
      "Дескрипторы базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Пресеты Node допускают низкоуровневый доступ, поэтому продвинутые случаи могут спуститься к потокам: абстракция их предоставляет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Почему серверная валидация обязательна даже при проверках на клиенте?",
    "options": [
      "Серверы быстрее",
      "Клиента можно обойти, сервер не должен доверять данным запроса",
      "Клиенты не умеют валидировать",
      "Валидация — это только косметика"
    ],
    "correctIndex": 1,
    "explanation": "Граница доверия проходит по сети, поэтому серверные проверки — настоящий контроль: любой клиент может подделать полезную нагрузку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Чем семантическая валидация отличается от валидации формата?",
    "options": [
      "Семантика — это CSS",
      "Они одинаковы",
      "Семантика проверяет смысл в контексте, формат проверяет форму/шаблон",
      "Формат всегда проверяется только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Адрес электронной почты может быть корректно сформирован, но не подходить аккаунту, поэтому контекстные проверки выходят за пределы шаблона: смысл требует правил предметной области.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Когда 422 подходит больше, чем 400, при отклонении запроса обработчиком?",
    "options": [
      "Падение сервера",
      "Некорректный синтаксис JSON",
      "Отсутствующий маршрут",
      "Корректно сформированный запрос, значения которого нарушают бизнес-правила"
    ],
    "correctIndex": 3,
    "explanation": "«Необрабатываемое содержимое» описывает корректный синтаксис с недопустимыми значениями, поэтому статус сообщает причину: клиенты ветвятся по нему.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Что даёт общая схема для клиента и сервера?",
    "options": [
      "Единые правила и типы на обеих сторонах",
      "Автоматический рендеринг",
      "Шифрование",
      "Статические страницы"
    ],
    "correctIndex": 0,
    "explanation": "Одно определение управляет обоими слоями, поэтому расхождение исчезает: единственный источник описывает допустимый ввод.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Что выбрасывает readValidatedBody при несоответствии схеме?",
    "options": [
      "Редирект на главную",
      "Ошибку 400 с описанием проблем валидации",
      "Молчаливое undefined вместо тела",
      "Ответ 200 со значениями по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Валидированное чтение при сбое отклоняет запрос, поэтому обработчики не продолжают работу с плохим вводом: помощник отклоняет его до возврата данных.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "server-api"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Почему строки формы приводят к нужному типу явно перед числовыми проверками схемы?",
    "options": [
      "Схемы отклоняют любой ввод",
      "Числа нельзя отправить",
      "Значения формы приходят строками, числам нужны правила преобразования",
      "Приведение типов происходит автоматически везде"
    ],
    "correctIndex": 2,
    "explanation": "Текст при передаче теряет типы, поэтому явное приведение определяет допустимость: неявные догадки скрывают ошибки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Что даёт функция validate маршрута, возвращающая false?",
    "options": [
      "Пререндеринг",
      "Пустую страницу",
      "Редирект на главную",
      "Ошибку 404 для этого перехода"
    ],
    "correctIndex": 3,
    "explanation": "Неудачная валидация отклоняет запись маршрута, поэтому срабатывает обработка ошибки: страница не должна рендериться с недопустимыми параметрами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Почему стоит ограничивать размер загрузки на сервере независимо от атрибута accept у поля ввода?",
    "options": [
      "Accept — это подсказка для интерфейса, злоумышленник может отправить что угодно",
      "Файлы сжимаются автоматически",
      "Браузеры соблюдают серверные лимиты",
      "Multipart ограничен через CSS"
    ],
    "correctIndex": 0,
    "explanation": "Клиентские подсказки носят рекомендательный характер, поэтому серверные лимиты защищают ресурсы: поддельные запросы игнорируют фильтр выбора файлов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Что предотвращает белый список значений, чего не ловит чёрный список?",
    "options": [
      "Все атаки",
      "Неожиданные значения за пределами известного набора",
      "Ошибки типов",
      "Большие полезные нагрузки"
    ],
    "correctIndex": 1,
    "explanation": "Перечисление заведомо допустимых значений строже, поэтому неожиданности отклоняются: неизвестные значения не проходят по умолчанию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Где должно происходить кодирование, важное для XSS, при выводе пользовательского текста в шаблонах?",
    "options": [
      "В параметрах маршрута",
      "В CSS",
      "Интерполяция Vue экранирует по умолчанию, сырой HTML требует осознанной санитизации",
      "Нигде никогда"
    ],
    "correctIndex": 2,
    "explanation": "Экранирование — это часть контракта рендеринга, поэтому v-html требует осознанного решения: интерполяция уже нейтрализует разметку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security",
      "components"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Зачем отменять стандартное действие при отправке формы в SPA?",
    "options": [
      "Чтобы сделать её статической",
      "Чтобы отключить валидацию",
      "Чтобы остановить нативную отправку с перезагрузкой всей страницы и обработать её в JS",
      "Чтобы пререндерить форму"
    ],
    "correctIndex": 2,
    "explanation": "Нативная отправка перезагружает документ, поэтому перехват сохраняет приложение живым: обработка переходит в функцию отправки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Что даёт pending интерфейсу формы во время отправки?",
    "options": [
      "Куки",
      "Тело ответа",
      "Маршрут",
      "Сигнал отключить элементы управления и показать прогресс"
    ],
    "correctIndex": 3,
    "explanation": "Состояние pending отражает выполняющуюся работу, поэтому дублирующие отправки можно блокировать: интерфейс знает, что запрос идёт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Почему файлы добавляют в FormData, а не в JSON, при загрузке?",
    "options": [
      "Кодирование multipart переносит двоичные части файлов вместе с полями",
      "JSON не может передавать текст",
      "FormData выполняет пререндеринг",
      "Файлы становятся маршрутами"
    ],
    "correctIndex": 0,
    "explanation": "Multipart разделяет файлы и поля, поэтому браузеры безопасно кодируют двоичные данные: текст JSON не может аккуратно переносить сырые байты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Что может пойти не так с fileInput.files[0] при отправке?",
    "options": [
      "Он всегда существует",
      "Он равен undefined, если файл не выбран",
      "Он превращается в JSON",
      "Он дублирует файл"
    ],
    "correctIndex": 1,
    "explanation": "Выбор не обязателен, пока файл не выбран, поэтому код должен проверять его отсутствие: обращение по индексу к пустому списку даёт undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Где должно отображаться сообщение о валидации формы после ответа сервера 400?",
    "options": [
      "В URL",
      "Только в логах сервера",
      "Привязанным к полям рядом с полями ввода",
      "В CSS"
    ],
    "correctIndex": 2,
    "explanation": "Пользователи исправляют поля в контексте, поэтому вывод ошибок рядом с полем ускоряет работу: сообщение привязано к своему полю ввода.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Почему сбрасывают форму или переходят на другой маршрут после успешной отправки?",
    "options": [
      "Чтобы скрыть ошибки",
      "Чтобы очистить сервер",
      "Чтобы перезагрузить CSS",
      "Чтобы отразить завершение и предотвратить случайные повторные отправки"
    ],
    "correctIndex": 3,
    "explanation": "Успешное завершение требует нового состояния, поэтому интерфейс продвигается дальше: прежняя цель формы достигнута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Что даёт v-model на полях ввода обработчику отправки?",
    "options": [
      "Текущие введённые значения в реактивном состоянии формы",
      "Ответ сервера",
      "Разобранное содержимое файлов",
      "Параметры маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Двусторонняя привязка отражает нажатия клавиш, поэтому при отправке читается актуальное состояние: модель отслеживает поля ввода.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Почему обработчики отправки должны защищаться от двойного выполнения?",
    "options": [
      "Формы не могут отправиться дважды",
      "Двойные клики могут создавать дубли записей",
      "Состояние pending — это украшение",
      "Серверы всегда устраняют дубли"
    ],
    "correctIndex": 1,
    "explanation": "Повторные POST дублируют эффекты, поэтому отключение на время pending предотвращает случайности: изменения по умолчанию не идемпотентны.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Какую роль играют атрибуты name при нативном построении FormData?",
    "options": [
      "Они маршрутизируют формы",
      "Они стилизуют поля ввода",
      "Они задают имена полей, которые сервер читает по ключу",
      "Они шифруют значения"
    ],
    "correctIndex": 2,
    "explanation": "Ключи адресуют части, поэтому серверный код находит поля: multipart — это контейнер с ключами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Когда $fetch предпочтительнее нативной отправки формы в Nuxt SPA?",
    "options": [
      "Только без JavaScript",
      "Никогда в SPA",
      "Только для GET-страниц",
      "Когда обработка должна оставаться на клиенте с типизированным состоянием и ошибками"
    ],
    "correctIndex": 3,
    "explanation": "Программная отправка сохраняет состояние приложения, поэтому обратная связь и pending встраиваются естественно: потоком управляет JS.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "О чём просит robots: 'noindex' у поисковых роботов?",
    "options": [
      "Скрыть её от пользователей визуально",
      "Заблокировать сервер",
      "Удалить страницу",
      "Не индексировать страницу в результатах поиска"
    ],
    "correctIndex": 3,
    "explanation": "Директивы индексации — это рекомендательные метаданные, поэтому поисковики исключают URL: тег robots запрашивает исключение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Почему og:url задают вместе с og:title?",
    "options": [
      "Соцсети канонизируют ссылку на нужный URL",
      "Это меняет маршрутизацию",
      "Это устанавливает куки",
      "Это шифрует ссылки"
    ],
    "correctIndex": 0,
    "explanation": "Идентичности Open Graph нужен канонический адрес, поэтому ссылки разрешаются правильно: роботы читают og:url как идентификатор объекта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Что предотвращает каноническая ссылка?",
    "options": [
      "Кэширование страниц",
      "Разделение дублированного контента между вариантами URL",
      "SSR",
      "Клиентскую маршрутизацию"
    ],
    "correctIndex": 1,
    "explanation": "Варианты конкурируют в выдаче, поэтому объявление основного URL объединяет сигналы: роботы следуют этому объявлению.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Почему head, отданный через SSR, важен для поисковых роботов?",
    "options": [
      "Head находится в CSS",
      "Роботы выполняют весь JS",
      "Первый ответ несёт title/meta без выполнения JS",
      "Meta требует гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Многие боты ограничивают JS, поэтому серверный head обеспечивает обнаружение: теги приходят в исходном документе.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Чем управляет htmlAttrs в useHead?",
    "options": [
      "Маршрутами",
      "HTTP-заголовками",
      "Мета-изображениями",
      "Атрибутами корневого элемента html, например lang"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация head доходит до атрибутов элемента документа, поэтому можно объявить язык: useHead описывает всю область head.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Для чего используется JSON-LD в head?",
    "options": [
      "Структурированные данные, описывающие страницу для расширенных результатов",
      "Для стилизации",
      "Для маршрутизации",
      "Для хранения состояния"
    ],
    "correctIndex": 0,
    "explanation": "Машиночитаемые описания обогащают выдачу, поэтому поисковые функции могут их разбирать: для этого есть выделенный тип скрипта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Почему у каждой страницы должен быть уникальный title?",
    "options": [
      "Заголовки маршрутизируют страницы",
      "Поисковая выдача и вкладки различают страницы",
      "SSR требует уникальности",
      "CSS зависит от заголовков"
    ],
    "correctIndex": 1,
    "explanation": "Дублирование путает пользователей и вредит выдаче, поэтому разные заголовки идентифицируют контент: title — главная метка.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Что запрашивает twitter:card summary_large_image?",
    "options": [
      "Noindex",
      "Видеоплеер",
      "Большую карточку предпросмотра с изображением twitter",
      "Статическую страницу"
    ],
    "correctIndex": 2,
    "explanation": "Типы карточек определяют вид встраивания в соцсетях, поэтому выбор summary_large_image запрашивает именно такой макет: платформы учитывают эти метаданные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Почему og:locale задают на многоязычных страницах?",
    "options": [
      "Чтобы менять маршруты",
      "Чтобы переводить Vue",
      "Чтобы устанавливать куки",
      "Чтобы объявить язык контента для роботов соцсетей"
    ],
    "correctIndex": 3,
    "explanation": "Метаданные локали различают варианты, поэтому предпросмотры соответствуют языку: роботы читают это объявление.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Что произойдёт, если вложенные компоненты вызывают useSeoMeta с конфликтующими заголовками?",
    "options": [
      "Побеждает самое внутреннее/последнее применение в пределах области рендеринга",
      "Заголовки объединяются",
      "SSR падает",
      "Оба всегда появляются в дублирующихся тегах"
    ],
    "correctIndex": 0,
    "explanation": "Записи head переопределяются по области, поэтому вызовы на уровне страницы уточняют значения по умолчанию: ближайшие метаданные имеют приоритет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Для какой среды выполнения предназначены Nuxt DevTools?",
    "options": [
      "Локальная разработка проекта Nuxt",
      "Конечные пользователи в продакшене",
      "Сборка образов в CI",
      "Статический хостинг"
    ],
    "correctIndex": 0,
    "explanation": "DevTools исследуют сервер разработки и внутреннее устройство приложения, поэтому им место в разработке: в продакшене они без необходимости раскрывают внутренности.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Что помогает диагностировать представление Payload в DevTools?",
    "options": [
      "Специфичность CSS",
      "Сериализованные ключи и значения асинхронных данных для текущего маршрута",
      "DNS",
      "Схемы базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшие или отсутствующие ключи объясняют поведение гидратации, поэтому просмотр Payload проясняет загадки с данными: там видно состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Почему при отсутствии функции сначала проверяют зарегистрированные модули в DevTools?",
    "options": [
      "Он устанавливает пакеты",
      "Вкладка Modules редактирует код",
      "Он подтверждает, действительно ли модуль загрузился, и показывает его конфигурацию",
      "Он перезапускает Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки регистрации встречаются часто, поэтому проверка наличия модуля отделяет их от ошибок конфигурации: вкладка показывает список загруженных модулей.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Что могут показать представления временной шкалы и производительности?",
    "options": [
      "Историю Git",
      "Пароли пользователей",
      "Трафик в продакшене",
      "Долгие задачи и время рендеринга в процессе разработки"
    ],
    "correctIndex": 3,
    "explanation": "Профилирование выявляет причины подтормаживаний, а замеры времени записываются локально, поэтому удаётся найти медленные участки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Почему в продакшен-развёртываниях отключают доступ к DevTools?",
    "options": [
      "Это может раскрыть внутреннее устройство проекта и отладочные интерфейсы",
      "Это замедляет CSS",
      "Это ломает маршрутизацию",
      "Для этого нужна база данных"
    ],
    "correctIndex": 0,
    "explanation": "Инструменты инспекции расширяют поверхность атаки, поэтому в продакшене их держат закрытыми: внутренности не должны попадать к посетителям.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "security"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Что помогает проверить представление Pages/routes?",
    "options": [
      "Форматы изображений",
      "Сопоставленные записи маршрутов и параметры для текущего URL",
      "Флаги куки",
      "Хеши сборки"
    ],
    "correctIndex": 1,
    "explanation": "Путаница с маршрутизацией проясняется, когда видны записи, поэтому сопоставление можно проверить: DevTools показывает список сопоставленных маршрутов.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "pages"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Как пользовательские вкладки DevTools из модулей вписываются в эту модель?",
    "options": [
      "Пользователи редактируют ядро DevTools",
      "Вкладки сделаны только на CSS",
      "Модули могут добавлять собственные панели инспекции",
      "Вкладки заменяют страницы"
    ],
    "correctIndex": 2,
    "explanation": "Расширяемость позволяет поставлять инструменты вместе с функциями, поэтому модули показывают своё состояние: фреймворк размещает их панели.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Почему в свежем клоне проекта DevTools открывают из CLI?",
    "options": [
      "Это выполняет развёртывание",
      "Это собирает продакшен-сборку",
      "Это проверяет файлы линтером",
      "Это запускает панель для работающего проекта или подключается к ней"
    ],
    "correctIndex": 3,
    "explanation": "Команда связывает интерфейс с контекстом разработки, поэтому инспекция начинается, как только сервер и панель соединяются.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Что помогает исключить обзор версий в DevTools?",
    "options": [
      "Несовпадения версий Nuxt, Vue и модулей",
      "Опечатки на странице",
      "Медленные API",
      "Отсутствующие изображения"
    ],
    "correctIndex": 0,
    "explanation": "Несовместимые версии порождают загадочные ошибки, поэтому их проверка сужает круг причин: окружение видно.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Когда DevTools полезнее, чем вывод в консоль?",
    "options": [
      "При выпуске продуктов",
      "Когда нужно изучать Payload, маршруты, модули или тайминги, структурированные фреймворком",
      "Всегда для вопросов только о CSS",
      "В продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Структурированное внутреннее состояние удобнее разрозненных отладочных выводов, поэтому точечные представления отвечают на вопросы о фреймворке: они читают внутренности Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Что представляет собой артефакт развёртывания, созданный nuxi build?",
    "options": [
      "Исходные файлы, которым нужен сервер разработки",
      "Готовый к запуску или статический вывод, который можно разместить в том виде, как он собран",
      "Дамп базы данных",
      "История Git"
    ],
    "correctIndex": 1,
    "explanation": "Результат сборки — это единица развёртывания, поэтому хостинг запускает именно артефакты: инструменты разработки не входят в продакшен-поставку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Почему один и тот же артефакт сборки развёртывают в стейджинге и продакшене с разными окружениями?",
    "options": [
      "Артефакты различаются для каждого хоста",
      "Переменные окружения компилируются в CSS",
      "Конфигурация времени выполнения разделяет окружения без пересборки",
      "Ветки собираются автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация, внедряемая при запуске, содержит различия окружений, поэтому одни и те же байты подходят обоим: значения приходят при старте.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Что проверяет предварительный просмотр сборки, чего не может режим разработки?",
    "options": [
      "Скорость HMR",
      "Вывод типов",
      "Отслеживание файлов",
      "Поведение продакшен-бандла из .output"
    ],
    "correctIndex": 3,
    "explanation": "Предпросмотр запускает готовый артефакт, поэтому проверяется поведение при развёртывании: преобразования в режиме разработки отличаются от результата сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Почему при размещении по пути /portal/ нужно задавать app.baseURL?",
    "options": [
      "Маршруты и URL ресурсов должны включать этот подпуть",
      "Это меняет порт сервера",
      "Это включает SSR",
      "Это задаёт куки"
    ],
    "correctIndex": 0,
    "explanation": "Размещение по подпути ломает абсолютные URL, поэтому настройка базового пути приводит ссылки в соответствие: префикс входит в каждый путь.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Какому приложению не стоит выбирать статический пресет?",
    "options": [
      "Сайту с документацией",
      "Приложению, которому нужны серверные API-маршруты во время запроса",
      "Лендингу",
      "Пререндеренному блогу"
    ],
    "correctIndex": 1,
    "explanation": "У статического вывода нет обработчиков времени выполнения, поэтому API, работающим во время запроса, нужен серверный пресет: файлы не могут исполнять логику.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Зачем сохранять предыдущий артефакт сборки для отката?",
    "options": [
      "Хосты удаляют только старые сборки",
      "Артефакты автоматически истекают",
      "Повторное развёртывание восстанавливает последнюю заведомо рабочую версию",
      "Для отката нужно править исходники"
    ],
    "correctIndex": 2,
    "explanation": "Неизменяемые артефакты заменяются атомарно, поэтому откат — это повторное развёртывание тех же байтов: прежний результат не менялся.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Зачем нужен эндпоинт проверки работоспособности при развёртывании?",
    "options": [
      "Он заменяет мониторинг",
      "Он рендерит главную страницу",
      "Он только хранит метрики",
      "Пробы проверяют, что сервер отвечает, прежде чем на него пойдёт трафик"
    ],
    "correctIndex": 3,
    "explanation": "Дешёвые проверки готовности служат воротами перед выпуском, поэтому сломанные развёртывания выявляются: проба обращается к серверу.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Почему бессерверные пресеты мирятся с холодными стартами?",
    "options": [
      "Экземпляры запускаются по требованию из артефактов функций",
      "Они всё пререндерят",
      "Они держат Node запущенным вечно",
      "Они пропускают обработчики"
    ],
    "correctIndex": 0,
    "explanation": "Оплата за вызов идёт в обмен на задержку, поэтому первые запросы будят функции: постоянный тёплый сервер не сохраняется.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Какое соответствие важно между сборкой в CI и локальной сборкой?",
    "options": [
      "Одинаковый размер экрана",
      "Одинаковые зафиксированные зависимости и команды создают артефакт",
      "Только одинаковые часовые пояса",
      "Одинаковый браузер"
    ],
    "correctIndex": 1,
    "explanation": "Воспроизводимость выявляет расхождения, поэтому CI повторяет локальные команды, и поставляемые байты совпадают с ожидаемыми: файлы блокировки фиксируют входные данные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Когда в конфигурации для ресурсов стоит указывать URL CDN?",
    "options": [
      "Для серверных обработчиков",
      "Для API-маршрутов",
      "Когда статические ресурсы размещены отдельно от домена приложения",
      "Никогда при использовании Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Отдельные домены для ресурсов снижают задержку, поэтому cdnURL направляет сборки к ним: URL ресурсов генерируются централизованно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Что подготавливает @nuxt/test-utils setup() для сквозных тестов?",
    "options": [
      "Загрузку браузера",
      "Только юнит-моки",
      "Собранный экземпляр сервера Nuxt, к которому могут обращаться тесты",
      "Снимки изображений"
    ],
    "correctIndex": 2,
    "explanation": "Сквозным тестам нужен настоящий сервер, поэтому setup собирает и запускает его: тесты на уровне HTTP требуют работающий артефакт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Чем mountSuspended отличается от обычного монтирования через Vue Test Utils?",
    "options": [
      "Ему всегда нужен браузер",
      "Он пропускает рендеринг",
      "Он работает в продакшене",
      "Он монтирует компонент внутри контекста приложения Nuxt с поддержкой асинхронного setup"
    ],
    "correctIndex": 3,
    "explanation": "Предоставляются контекст Nuxt и механизм ожидания асинхронной загрузки, поэтому композаблы работают: среда тестирования имитирует окружение приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Почему в сквозных тестах используют url(), а не жёстко заданные порты localhost?",
    "options": [
      "Тестовый сервер слушает случайно назначенный порт",
      "Порты держатся в секрете",
      "URL — это маршрут",
      "Хосты запрещают localhost"
    ],
    "correctIndex": 0,
    "explanation": "Временные порты позволяют избежать конфликтов, поэтому помощник возвращает фактический базовый адрес: setup выбрал его динамически.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Что подменяет registerEndpoint в юнит-тестах?",
    "options": [
      "Элементы DOM",
      "Обработчики вызовов $fetch/useFetch внутри замоканного приложения",
      "Файлы CSS",
      "Маршруты к страницам"
    ],
    "correctIndex": 1,
    "explanation": "Поддельные эндпоинты отвечают в том же процессе, поэтому компоненты получают данные без сервера: реестр перехватывает вызовы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Почему в юнит-тестах Nuxt предпочитают Vitest?",
    "options": [
      "Это линтер",
      "Он нативно рендерит браузеры",
      "Он интегрируется с преобразованиями Vite и тестовым окружением Nuxt",
      "Он собирает продакшен"
    ],
    "correctIndex": 2,
    "explanation": "Общий конвейер Vite упрощает работу с однофайловыми компонентами, поэтому тесты выполняются в том же мире преобразований: экосистема согласована.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Что требуется mockNuxtImport, чтобы заменить композабл?",
    "options": [
      "Перезапуск сервера",
      "Заглушка CSS",
      "Переименование маршрута",
      "Явная фабрика, возвращающая мок-реализацию"
    ],
    "correctIndex": 3,
    "explanation": "Поднятые моки требуют фабрик, поэтому форма подмены объявляется явно: импорты переписываются до выполнения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Почему серверные обработчики в сквозных тестах проверяют через HTTP, а не только юнит-тестами?",
    "options": [
      "Маршрутизация, сериализация и поведение статусов проверяются сквозным образом",
      "Юнит-тесты не могут импортировать обработчики",
      "HTTP быстрее",
      "Обработчики являются компонентами"
    ],
    "correctIndex": 0,
    "explanation": "Интеграционные проверки соответствуют реальным клиентам, поэтому ошибки контракта проявляются: участвует весь стек.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Какое соглашение о суффиксах файлов обычно используют в примерах тестов Nuxt?",
    "options": [
      "Компоненты .test.vue",
      "Файлы .spec.ts, которые находит тестовый раннер по маске",
      ".only.ts",
      ".snap.js"
    ],
    "correctIndex": 1,
    "explanation": "Тестовый раннер собирает спецификации по маске, поэтому имя файла определяет обнаружение: шаблоны включения основаны на именах файлов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Почему для компонента, ожидающего useFetch в setup, нужен mountSuspended?",
    "options": [
      "Он пререндерит данные",
      "Обычный mount тоже ожидает выборки верхнего уровня",
      "Он ожидает асинхронный setup внутри контекста Nuxt",
      "Он всегда автоматически подменяет fetch заглушкой"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронный setup приостанавливается до разрешения, поэтому среда тестирования должна обрабатывать промисы: mount возвращается после готовности.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "В чём основная ценность тестирования обработчика Nitro через $fetch(url(...))?",
    "options": [
      "Он всё мокает",
      "Он проверяет CSS",
      "Он пропускает маршрутизацию",
      "Он проверяет реальный статус HTTP и JSON-контракт эндпоинта"
    ],
    "correctIndex": 3,
    "explanation": "Вызовы по принципу чёрного ящика соответствуют поведению потребителей, поэтому регрессии контракта проявляются: участвуют сериализация и маршрутизация.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Что делает провайдер изображений в @nuxt/image?",
    "options": [
      "Компилирует CSS",
      "Хранит пароли",
      "Создаёт маршруты",
      "Выполняет преобразования, такие как resize/format, для платформы-источника"
    ],
    "correctIndex": 3,
    "explanation": "Провайдеры адаптируются к источникам, поэтому локальные файлы или CDN преобразуются единообразно: провайдер реализует сами операции.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Что такое именованный пресет в конфигурации изображений?",
    "options": [
      "Переиспользуемый набор модификаторов, применяемый по имени пресета",
      "Макет страницы",
      "Серверный маршрут",
      "Семейство шрифтов"
    ],
    "correctIndex": 0,
    "explanation": "Пресеты стандартизируют преобразования, поэтому повторяющиеся размеры остаются согласованными: модификаторы задаются один раз в конфигурации.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Зачем указывать одновременно width и height у NuxtImg?",
    "options": [
      "Это включает SSR",
      "Соотношение сторон резервирует место и предотвращает сдвиг макета",
      "Это сжимает дважды",
      "Это задаёт маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Зарезервированные блоки стабилизируют макет, поэтому страница не прыгает при загрузке изображения: размеры фиксируют соотношение сторон.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Когда главное изображение первого экрана не должно загружаться лениво?",
    "options": [
      "Только для иконок",
      "Никогда не загружать изображения лениво",
      "Когда оно находится в первой видимой области и влияет на LCP",
      "В списках ниже первой области"
    ],
    "correctIndex": 2,
    "explanation": "Приоритетная загрузка ускоряет первую отрисовку, поэтому доставка главного изображения ускоряет воспринимаемую загрузку: браузер загружает файл немедленно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Что обычно делает модификатор fit: 'cover'?",
    "options": [
      "Добавляет размытие",
      "Растягивает до точных пикселей",
      "Удаляет фон",
      "Обрезает до заполнения размеров, сохраняя соотношение сторон"
    ],
    "correctIndex": 3,
    "explanation": "Значение cover заполняет блок обрезкой, поэтому макет остаётся точным: лишнее обрезается, а не искажается.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Почему лучше согласование форматов через источники picture?",
    "options": [
      "Браузеры выбирают поддерживаемые современные форматы, с запасным вариантом",
      "Это отключает изображения",
      "Это автоматически меняет размеры",
      "Это шифрует файлы"
    ],
    "correctIndex": 0,
    "explanation": "Выбор источника основан на возможностях браузера, поэтому AVIF/WebP попадают в способные браузеры, а для остальных остаются запасные варианты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Что даёт размытый плейсхолдер во время загрузки?",
    "options": [
      "Полное изображение быстрее",
      "Превью низкого качества, сглаживающее воспринимаемое ожидание",
      "Альтернативный текст",
      "Маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Сглаженные превью маскируют сетевую задержку, поэтому воспринимаемое качество растёт: крошечная заглушка заполняет блок.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Зачем настраивать провайдеров для удалённых изображений?",
    "options": [
      "Провайдеры заменяют src",
      "Удалённые URL автоматически становятся локальными файлами",
      "Преобразования выполняются на удалённой платформе или прокси по правилам провайдера",
      "Домены никогда не нуждаются в проверках"
    ],
    "correctIndex": 2,
    "explanation": "Удалённая оптимизация делегируется, поэтому настройки провайдера адресуют внешние сервисы: локальный IPX не может обрабатывать произвольные хосты так же.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Что включает densities=\"1x 2x\" у NuxtImg?",
    "options": [
      "Ленивую загрузку",
      "Два изображения рядом",
      "Макет двойной ширины",
      "Retina-варианты, отдаваемые под плотность пикселей устройства"
    ],
    "correctIndex": 3,
    "explanation": "Кандидаты по плотности подходят к экранам, поэтому чёткие экраны получают более чёткие файлы: дескрипторы srcset направляют выбор.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Зачем задавать alt-текст даже для оптимизированных изображений?",
    "options": [
      "Доступность и запасной вариант, когда изображения не загрузились",
      "Только для SEO",
      "Это заменяет src",
      "Это включает кэширование"
    ],
    "correctIndex": 0,
    "explanation": "Текстовые эквиваленты обеспечивают невизуальный доступ, поэтому смысл сохраняется при отсутствии изображений: alt и есть контракт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "Что @nuxt/fonts в основном меняет в доставке веб-шрифтов?",
    "options": [
      "Шрифты размещаются у себя и оптимизируются вместо сторонних запросов во время выполнения",
      "CSS удаляется",
      "Шрифты становятся изображениями",
      "Маршруты получают шрифты"
    ],
    "correctIndex": 0,
    "explanation": "Локальная доставка устраняет задержки сторонних сервисов и утечки приватности, поэтому контроль переходит в сборку: ресурсы бандлятся.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "Зачем ограничивать начертания в конфигурации families?",
    "options": [
      "Начертания меняют смысл текста",
      "Загружаются только нужные начертания, уменьшая объём",
      "Это включает SSR для текста",
      "Это задаёт маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Каждое начертание — отдельный файл, поэтому перечисление сокращает байты: неиспользуемые начертания никогда не загружаются.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "Что приоритизирует font-display: swap?",
    "options": [
      "Никогда не загружать шрифты",
      "Пустой текст до идеала",
      "Быстрый показ запасного текста с подменой, когда шрифт готов",
      "Статический рендеринг"
    ],
    "correctIndex": 2,
    "explanation": "swap обменивает вспышку на читаемость, поэтому контент появляется сразу: сначала отрисовывается запасной шрифт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Зачем настраивать метрики запасного шрифта в @nuxt/fonts?",
    "options": [
      "Это предрендерит текст",
      "Это меняет имена семейств",
      "Это шифрует шрифты",
      "Запасные шрифты, ближе к настоящему, уменьшают сдвиг макета при подмене"
    ],
    "correctIndex": 3,
    "explanation": "Согласование метрик сужает перекомпоновку, поэтому скачок при подмене уменьшается: ширины символов приближены к загруженному начертанию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "Что даёт вариативный шрифт по сравнению с дискретными начертаниями?",
    "options": [
      "Диапазон начертаний в одном файле, интерполируемый браузером",
      "Не нужен CSS",
      "Серверный рендеринг",
      "Автоматический перевод"
    ],
    "correctIndex": 0,
    "explanation": "Один вариативный файл покрывает диапазон начертаний, поэтому объём падает: интерполяция заменяет несколько статических файлов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Зачем делать сабсет шрифта для одноязычного сайта?",
    "options": [
      "Сабсеты меняют написание",
      "Меньше глифов — меньше файлы для загрузки",
      "Это включает маршруты",
      "Это убирает запасные шрифты"
    ],
    "correctIndex": 1,
    "explanation": "Неиспользуемые письменности — мёртвые байты, поэтому сабсетинг сокращает объём: покрытие глифов соответствует контенту.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "Что даёт предзагрузка критичного шрифта?",
    "options": [
      "Кэширует маршруты",
      "Рендерит текст на сервере",
      "Запускает загрузку шрифта раньше для текста в первой видимой области",
      "Сжимает CSS"
    ],
    "correctIndex": 2,
    "explanation": "Ранняя загрузка сокращает окно подмены, поэтому первая отрисовка стабилизируется быстрее: браузер приоритизирует файл.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "Зачем держать разумный набор запасных шрифтов в CSS font-family?",
    "options": [
      "Они заменяют @font-face",
      "Запасные шрифты декоративны",
      "Наборы задают маршруты",
      "Если веб-шрифт не загрузится, системное начертание всё равно отрисует текст"
    ],
    "correctIndex": 3,
    "explanation": "Сбой должен деградировать мягко, поэтому вторичные семейства гарантируют читаемый текст: основной шрифт может так и не прийти.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Какое преимущество для приватности даёт самостоятельный хостинг шрифтов?",
    "options": [
      "Посетители больше не обращаются к поставщику шрифтов на каждой странице",
      "Шрифты становятся секретными",
      "IP скрываются Nuxt",
      "CSS шифруется"
    ],
    "correctIndex": 0,
    "explanation": "Сторонние запросы раскрывают IP и рефереры, поэтому локальное размещение убирает этот канал: запросы остаются своими.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "security"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "Когда font-display: optional — разумный выбор?",
    "options": [
      "Всегда для главных заголовков",
      "Когда избежать перекомпоновки при подмене важнее, чем получить брендовый шрифт",
      "Когда шрифты никогда не загружаются",
      "Только для печати"
    ],
    "correctIndex": 1,
    "explanation": "optional может пропустить загрузку после короткого окна, поэтому макет остаётся стабильным: запасной шрифт принимается быстро.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "Как scoped CSS предотвращает протечки между компонентами?",
    "options": [
      "Селекторы удаляются после рендера",
      "К селекторам и элементам добавляется хеш-атрибут для каждого компонента",
      "CSS выполняется только на сервере",
      "Имена классов становятся маршрутами"
    ],
    "correctIndex": 1,
    "explanation": "Хеш-атрибуты привязывают правила к одному компоненту, поэтому протечки прекращаются: для совпадения нужен этот маркер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "Какую проблему решает :deep() в scoped-стилях?",
    "options": [
      "Загрузка шрифтов",
      "Глобальные сбросы",
      "Стилизацию элементов внутри дочерних компонентов за границей их области",
      "Переходы маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Внутренности дочерних компонентов не имеют хеша родителя, поэтому глубокие селекторы проникают туда, куда область иначе бы не пустила.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "Что даёт компоненту привязка класса CSS-модуля?",
    "options": [
      "Состояние, отрендеренное на сервере",
      "Глобальный утилитарный класс",
      "Новый маршрут",
      "Сгенерированное уникальное имя класса, доступное через $style"
    ],
    "correctIndex": 3,
    "explanation": "Модули хешируют имена локально, поэтому коллизии исчезают: привязка разрешает сгенерированный идентификатор.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "Почему порядок глобальных стилей в css nuxt.config имеет значение?",
    "options": [
      "Более поздние таблицы выигрывают при равной специфичности в каскаде",
      "Порядок повышает специфичность",
      "Первый файл блокирует остальные",
      "Nuxt сортирует их по алфавиту"
    ],
    "correctIndex": 0,
    "explanation": "Каскад откатывается к порядку в исходнике, поэтому при равной специфичности ничьи решает последовательность регистрации.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "На что ещё может указывать запись css в конфигурации, кроме файла проекта?",
    "options": [
      "Серверный обработчик",
      "CSS-файл внутри node_modules, указанный путём пакета",
      "Компонент страницы",
      "Таблица базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Разрешение бандлера обрабатывает пути пакетов, поэтому стили библиотеки попадают в бандл: Vite разрешает импорт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "Чем ссылка на таблицу стилей через useHead отличается от записи css в конфигурации?",
    "options": [
      "CSS из конфигурации пропускает каскад",
      "Ссылки в head не могут загружать CSS",
      "Ссылка в head — обычная ссылка документа, а CSS из конфигурации бандлится и обрабатывается",
      "Оба варианта идентичны"
    ],
    "correctIndex": 2,
    "explanation": "Бандлинг преобразует и упорядочивает ресурсы, а ссылка лишь указывает на них, поэтому обработка различается: файлом владеет один конвейер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "Какую часть дочернего компонента может стилизовать scoped CSS родителя?",
    "options": [
      "Ничего вообще",
      "Каждый внутренний элемент",
      "Только текстовые узлы",
      "Корневой элемент дочернего компонента, который наследует атрибут области родителя"
    ],
    "correctIndex": 3,
    "explanation": "Корневые узлы несут область родителя для макета, поэтому внешние стили применяются: Vue помечает корень дочернего компонента.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "Что делает блок style без scoped в любом компоненте?",
    "options": [
      "Применяется глобально везде, где подключён этот компонент",
      "Применяется только на сервере",
      "Удаляет scoped-правила",
      "Становится стилем маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Без атрибута области нет изоляции, поэтому правила протекают на всё приложение: каскад видит обычные селекторы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "Что происходит со ссылками на ресурсы url() внутри бандленного CSS?",
    "options": [
      "Они всегда остаются точно как написано",
      "Они разрешаются, и бандлер может их хешировать и переписывать",
      "Они становятся маршрутами",
      "Они удаляются"
    ],
    "correctIndex": 1,
    "explanation": "Vite обрабатывает ссылки на ресурсы, поэтому итоговые URL надёжны: файлы копируются со сгенерированными именами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "Зачем утилитарному CSS-фреймворку сканирование при сборке?",
    "options": [
      "Сканирование задаёт маршруты",
      "Утилиты — это написанный вручную глобальный CSS",
      "Генерируются только классы, найденные в исходниках и шаблонах",
      "Это заменяет компоненты"
    ],
    "correctIndex": 2,
    "explanation": "Генерация управляется контентом, поэтому существуют только используемые утилиты: сканер читает шаблоны на предмет использования классов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "Чем управляет fallbackLocale в @nuxtjs/i18n?",
    "options": [
      "Язык сервера",
      "Маршрут по умолчанию",
      "Локаль, используемая, когда ключ сообщения отсутствует в активной локали",
      "Семейство шрифтов"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующие ключи откатываются к запасной локали, поэтому пользователи видят осмысленный текст: одна локаль подстраховывает остальные.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "Как работает интерполяция в сообщении вида «Привет, {name}»?",
    "options": [
      "Ключи — это URL",
      "CSS заменяет фигурные скобки",
      "Маршруты заполняют фигурные скобки",
      "Именованные значения, переданные в t(), заменяют плейсхолдеры"
    ],
    "correctIndex": 3,
    "explanation": "Именованное форматирование подставляет значения, поэтому сообщения остаются переиспользуемыми: плейсхолдеры связываются во время вызова.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "Что даёт сообщение о множественном числе, разделённое вертикальной чертой?",
    "options": [
      "Альтернативные формы, выбираемые по количеству во время выполнения",
      "Два маршрута",
      "Запасные шрифты",
      "Значения куки"
    ],
    "correctIndex": 0,
    "explanation": "Варианты множественного числа выбираются по числу, поэтому грамматика подстраивается: количество определяет выбор формы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "Зачем настраивать detectBrowserLanguage?",
    "options": [
      "Он автоматически переводит сообщения",
      "При первых визитах можно перенаправлять на предпочитаемую браузером локаль",
      "Он задаёт шрифты",
      "Он предрендеривает страницы"
    ],
    "correctIndex": 1,
    "explanation": "Сигналы браузера задают начальную локаль, поэтому новые посетители попадают правильно: перенаправление выбирает локаль до первой отрисовки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "seo-meta"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "Что выражают вложенные ключи сообщений, например home.hero.title?",
    "options": [
      "Селектор CSS",
      "Путь маршрута",
      "Иерархию внутри объекта сообщений локали",
      "Путь к файлу"
    ],
    "correctIndex": 2,
    "explanation": "Пути через точку адресуют вложенные объекты, поэтому сообщения организуются по разделам: поиск обходит дерево.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "Зачем определять локали как объекты с code и name?",
    "options": [
      "Имена шифруют сообщения",
      "Имена становятся маршрутами",
      "Коды — это CSS",
      "code управляет маршрутизацией и хранением, а name подписывает переключатель"
    ],
    "correctIndex": 3,
    "explanation": "Машинный код и человекочитаемая подпись служат разным слоям, поэтому существуют оба поля: переключатели показывают имена, а URL используют коды.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "Что оставляет неизменным стратегия no_prefix при переключении локали?",
    "options": [
      "URL-адреса остаются без префикса, меняются только сообщения и контекст",
      "Всё, включая файлы",
      "Маршруты удаляются",
      "Куки очищаются"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствие префикса означает, что локаль контекстна, а не структурна, поэтому пути сохраняются: маршрутизация игнорирует локаль.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "Зачем сохранять выбранную локаль в куки?",
    "options": [
      "Куки переводят текст",
      "Последующие визиты и SSR сразу узнают предпочтение",
      "Маршрутам нужны куки",
      "Иначе SSR вообще никогда не сможет прочитать локаль"
    ],
    "correctIndex": 1,
    "explanation": "Предпочтение, передаваемое с запросом, обеспечивает правильную первую отрисовку, поэтому SSR отрисовывает выбранный язык: куки приходят вместе с запросом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "Каков компромисс при ленивой загрузке сообщений локали?",
    "options": [
      "Нет запасного варианта",
      "Худшие переводы",
      "Меньшие начальные бандлы ценой загрузки при переключении",
      "Статические страницы"
    ],
    "correctIndex": 2,
    "explanation": "Фрагменты по локалям откладывают байты, поэтому первая загрузка уменьшается: неиспользуемые языки ждут запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "Зачем давать каждой локали одинаковые ключи сообщений?",
    "options": [
      "Серверы требуют этого по закону",
      "Ключи становятся маршрутами",
      "CSS нуждается в паритете",
      "Запасной вариант и проверки паритета опираются на общий контракт ключей"
    ],
    "correctIndex": 3,
    "explanation": "Общий контракт делает переключение безопасным, поэтому отсутствующие ключи обнаруживаются: полноту можно измерить для каждой локали.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "Что даёт приложению Nuxt разделение кода на уровне маршрутов?",
    "options": [
      "Статический HTML для API",
      "Весь JS всегда в одном файле",
      "Никакой гидратации вообще",
      "Каждая страница скачивает свой фрагмент по требованию или заранее"
    ],
    "correctIndex": 3,
    "explanation": "Фрагменты по маршрутам откладывают байты, поэтому начальная загрузка уменьшается: неиспользуемые страницы не скачиваются заранее.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "Почему удаление неиспользуемого кода важно для размера клиентского бандла?",
    "options": [
      "Неиспользуемые экспорты удаляются из поставляемого кода",
      "Оно сжимает изображения",
      "Оно предрендеривает маршруты",
      "Оно кэширует куки"
    ],
    "correctIndex": 0,
    "explanation": "Удаление мёртвого кода убирает модули без ссылок, поэтому бандлы уменьшаются: выживают только используемые экспорты.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "typescript-support"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "Что раздувает вес HTML, отданного через SSR, помимо разметки?",
    "options": [
      "Сбросы CSS",
      "Большая сериализованная полезная нагрузка или состояние, встроенные в документ",
      "Имена маршрутов",
      "Альтернативный текст"
    ],
    "correctIndex": 1,
    "explanation": "Дублирование полезной нагрузки увеличивает первый ответ, поэтому важен компактный стейт: каждый байт отправляется до гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "Как предзагрузка видимой NuxtLink помогает навигации?",
    "options": [
      "Она отключает JS",
      "Она видимо отрисовывает целевую страницу",
      "Целевой фрагмент или данные могут прийти до клика",
      "Она предрендерит на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Упреждающая загрузка скрывает задержку, поэтому клики ощущаются мгновенными: работа выполнена, пока пользователь задерживался на странице.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "Зачем предрендерить популярные стабильные страницы ради производительности?",
    "options": [
      "Полезные нагрузки исчезают",
      "Они становятся динамическими",
      "JS удаляется",
      "Статические файлы отдаются с CDN без затрат на рендеринг"
    ],
    "correctIndex": 3,
    "explanation": "Готовые файлы обходят работу на источнике, поэтому повторные запросы дешёвы: доставка чисто статическая.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "Что даёт кэширование SWR при масштабировании?",
    "options": [
      "Меньше рендеров на источнике для повторных запросов в пределах окна",
      "Большие бандлы",
      "Рендеринг только на клиенте",
      "Новые маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Повторная отдача в пределах TTL поглощает трафик, поэтому нагрузка на источник падает: обработчики запускаются реже.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "Зачем лениво загружать изображения ниже первого экрана?",
    "options": [
      "Изображения становятся маршрутами",
      "Байты за пределами экрана не должны конкурировать с первой отрисовкой",
      "Альтернативный текст улучшается",
      "SSR сам по себе быстрее"
    ],
    "correctIndex": 1,
    "explanation": "Откладывание ставит в приоритет видимый контент, поэтому ресурсы LCP получают полосу пропускания: ленивые изображения ждут приближения к экрану.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "Какова цена производительности глобального клиентского плагина, импортирующего большую библиотеку?",
    "options": [
      "Ничего, плагины бесплатны",
      "Платит только страница плагина",
      "Каждая страница платит за его скачивание и разбор",
      "Он предрендерит быстрее"
    ],
    "correctIndex": 2,
    "explanation": "Универсальный клиентский код отправляется везде, поэтому тяжёлые импорты нагружают все маршруты: плагин работает во всём приложении.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "Как извлечение полезной нагрузки помогает при повторной статической навигации?",
    "options": [
      "Оно отключает маршрутизацию",
      "Оно убирает гидратацию",
      "Оно увеличивает HTML",
      "Файлы данных кэшируются отдельно от HTML-оболочек"
    ],
    "correctIndex": 3,
    "explanation": "Отделённые данные кэшируются независимо, поэтому переходы переиспользуют байты: файлы адресуются отдельно.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "Зачем измерять время бандла и маршрута до оптимизации?",
    "options": [
      "Догадки часто нацелены на неверное узкое место",
      "Измерение автоматически меняет код",
      "DevTools требуют чисел",
      "SSR запрещает интуицию"
    ],
    "correctIndex": 0,
    "explanation": "Профилирование находит реальную стоимость, поэтому усилия попадают туда, где живёт задержка: допущения вводят в заблуждение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "devtools"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "Почему интерполяция пользовательского текста безопаснее, чем v-html с тем же текстом?",
    "options": [
      "Интерполяция экранирует разметку, а v-html вставляет её как HTML",
      "v-html шифрует",
      "Интерполяция только быстрее",
      "Оба одинаково выполняют скрипты"
    ],
    "correctIndex": 0,
    "explanation": "Экранирование обезвреживает теги, поэтому внедрённая разметка становится инертным текстом: Vue задаёт текстовое содержимое, а не innerHTML.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "Что обработчик регистрации должен хранить вместо пароля в открытом виде?",
    "options": [
      "Пароль в runtimeConfig",
      "Хэш пароля с солью, сравниваемый при входе",
      "Пароль в куки",
      "Открытый текст в базе данных"
    ],
    "correctIndex": 1,
    "explanation": "Хэши — односторонние проверяющие значения, поэтому утечка базы данных не раскрывает пароли: обратное восстановление невозможно.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "Зачем выдавать новый идентификатор сессии после успешного входа?",
    "options": [
      "Чтобы кэшировать страницы",
      "Чтобы изменить URL",
      "Чтобы предотвратить фиксацию сессии из-за подсадки куки до входа",
      "Чтобы предрендерить панели управления"
    ],
    "correctIndex": 2,
    "explanation": "Ротация идентификаторов ломает фиксацию, поэтому известные атакующему id умирают при аутентификации: сервер заменяет их.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "Что обеспечивает атрибут Secure у куки?",
    "options": [
      "Политику SameSite",
      "Шифрование куки при хранении",
      "Поведение httpOnly",
      "Куки отправляются только по HTTPS"
    ],
    "correctIndex": 3,
    "explanation": "Ограничение транспорта снижает перехват, поэтому токены идут по зашифрованным каналам: открытый HTTP отклоняется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "Зачем вести белый список хостов, когда обработчик загружает URL, предоставленный пользователем?",
    "options": [
      "Чтобы предотвратить SSRF к внутренним сервисам",
      "Чтобы ускорить загрузку",
      "Чтобы включить предрендеринг",
      "Чтобы скрыть URL"
    ],
    "correctIndex": 0,
    "explanation": "Произвольные URL достигают внутренних метаданных, поэтому белые списки хостов ограничивают исходящие запросы: сервер не должен быть открытым прокси.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "Что смягчают заголовки безопасности ответа, такие как X-Content-Type-Options?",
    "options": [
      "Специфичность CSS",
      "Атаки с определением MIME на отдаваемый контент",
      "Путаницу маршрутов",
      "Истечение куки"
    ],
    "correctIndex": 1,
    "explanation": "Объявленные типы останавливают переинтерпретацию, поэтому браузеры следуют замыслу: заголовок отключает определение типа.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-routes"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "Зачем ограничивать частоту попыток входа на сервере?",
    "options": [
      "Кэшировать сессии",
      "Улучшить тексты UX",
      "Притупить перебор учётных данных независимо от поведения клиента",
      "Предрендерить вход"
    ],
    "correctIndex": 2,
    "explanation": "Атакующие игнорируют ограничения интерфейса, поэтому серверные счётчики задают задержки: эндпоинт является узким местом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "Что SameSite=Lax в основном предотвращает для куки?",
    "options": [
      "Истечение сессии",
      "Чтение куки в JS",
      "Перехват HTTPS",
      "Межсайтовые POST, несущие куки во многих случаях"
    ],
    "correctIndex": 3,
    "explanation": "Lax удерживает куки при межсайтовом POST, поэтому поддельные формы теряют учётные данные: исключением является GET верхнего уровня.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "Зачем проксировать сторонний ключ API через обработчик Nitro вместо браузера?",
    "options": [
      "Ключ остаётся только на сервере, пока клиенты обращаются к вашему эндпоинту",
      "Ключи работают быстрее в браузерах",
      "Проксирование скрывает маршруты",
      "Браузеры шифруют ключи"
    ],
    "correctIndex": 0,
    "explanation": "Любой видимый клиенту ключ является публичным, поэтому серверное посредничество защищает его: учётные данные никогда не сериализуются посетителям.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "Каков самый безопасный способ обработки утечки времени при проверке пароля?",
    "options": [
      "Сравнивать строки и выходить досрочно",
      "Сравнивать хэши библиотеками проверки, учитывающими постоянное время",
      "Логировать попытки на клиенте",
      "Кэшировать пароли в куки"
    ],
    "correctIndex": 1,
    "explanation": "Досрочные выходы выдают совпадения префикса, поэтому библиотечные проверки избегают сокращений: время не должно становиться оракулом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "```\napp/pages/settings.vue\napp/components/UserMenu.vue\nserver/api/profile.ts\n```\nНовый сотрудник спрашивает, на какой тип проекта намекает эта структура. Что это?",
    "options": [
      "Обычная CSS-библиотека",
      "Приложение Nuxt со страницами, компонентом и эндпоинтом Nitro",
      "Ненастроенный шаблон Vue с мёртвыми файлами",
      "Папка со статичными изображениями"
    ],
    "correctIndex": 1,
    "explanation": "Страницы вместе с server/api — это и есть облик Nuxt, потому что соглашения маршрутизации и API встроены в эти папки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "```bash\nnpx nuxi@latest init harbour-app\ncd harbour-app\nnpx nuxi dev\n```\nЧто делает вторая команда после входа в папку?",
    "options": [
      "Удаляет сгенерированные типы",
      "Публикует в продакшн",
      "Запускает локальный сервер разработки",
      "Создаёт репозиторий GitHub"
    ],
    "correctIndex": 2,
    "explanation": "nuxi dev запускает сервер разработки, потому что init только создаёт каркас файлов и не запускает сервер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch('/api/clock')\n```\nГде и когда выполняется этот запрос при загрузке страницы через SSR?",
    "options": [
      "Никогда, потому что Nuxt кеширует навсегда",
      "Только после клика по кнопке",
      "Только внутри service worker",
      "Сначала на сервере, затем его результат переиспользуется на клиенте"
    ],
    "correctIndex": 3,
    "explanation": "useFetch универсален, поэтому SSR выполняет его на сервере: первый HTML должен уже содержать данные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "```\napp/pages/catalogue/[sku].vue\n```\nПосетитель открывает /catalogue/A42. Какая возможность Nuxt заставляет этот URL работать без ручной настройки маршрутов?",
    "options": [
      "Маршрутизация на основе файлов",
      "CSS-модули",
      "Оптимизация изображений",
      "Генерация типов"
    ],
    "correctIndex": 0,
    "explanation": "Папка в квадратных скобках становится параметром маршрута, потому что Nuxt автоматически сопоставляет дерево pages с URL.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "dynamic-routes"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({})\n```\nКоллега ожидает, что пустая конфигурация обеспечит маршрутизацию и значения SSR по умолчанию. Он прав?",
    "options": [
      "Нет, пустая конфигурация отключает возможности Nuxt",
      "Да, соглашения Nuxt задают значения по умолчанию, когда опции не указаны",
      "Только если страницы добавлены вручную в маршрутизатор",
      "Только в статическом пресете"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt строится на соглашениях, поэтому пустая конфигурация всё равно включает системы по умолчанию: умолчания заполняют пробелы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nuxt-config"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "```\nserver/api/status.ts returns { ok: true }\napp/pages/status.vue awaits /api/status\n```\nЧто показывает эта пара о Nuxt?",
    "options": [
      "Страницы не могут вызывать серверный код",
      "Nuxt требует отдельный репозиторий для каждого эндпоинта",
      "Клиентские страницы и серверные эндпоинты могут жить в одном проекте",
      "Серверные файлы рендерят шаблоны"
    ],
    "correctIndex": 2,
    "explanation": "Один репозиторий содержит оба слоя, потому что маршруты Nitro находятся рядом со страницами Vue в одном приложении.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "server-api"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n```\nЗатем команда хочет локально попробовать именно этот продакшн-результат. Какой следующий шаг подходит для Nuxt?",
    "options": [
      "Запустить команду preview для собранного приложения",
      "Вернуться только в режим разработки",
      "Удалить папку .output",
      "Снова запустить nuxi init"
    ],
    "correctIndex": 3,
    "explanation": "Preview обслуживает продакшн-сборку, потому что режим разработки отличается по сборке и рендерингу от собранного артефакта.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "deployment"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "```\napp/app.vue contains only <NuxtPage />\napp/pages/help.vue exists\n```\nЗапрос к /help рендерит help.vue. Какая интеграция это объясняет?",
    "options": [
      "NuxtPage отображает маршрут, сопоставленный из директории pages",
      "help.vue импортируется вручную в app.vue",
      "Его рендерит файл серверных маршрутов",
      "Vue Router настроен внутри help.vue"
    ],
    "correctIndex": 0,
    "explanation": "Точка выхода и файловая маршрутизация работают в паре, потому что NuxtPage рендерит ту страницу, которую сопоставил текущий маршрут.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({ ssr: false })\n```\nРуководитель маркетинга всё ещё ожидает индексируемый текст при первой отрисовке. Какая возникает проблема?",
    "options": [
      "SSR false полностью отключает JavaScript",
      "Первый HTML в основном представляет собой клиентскую оболочку, поэтому краулеры могут сразу увидеть меньше контента",
      "Приложение не может иметь страницы",
      "Nuxt отказывается собирать"
    ],
    "correctIndex": 1,
    "explanation": "Отключение SSR меняет HTML первой отрисовки на клиентский рендеринг, потому что браузер должен выполнить приложение, прежде чем появится контент.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "```\nnpx nuxi info\n```\nИнженер поддержки запускает это в сломанной рабочей копии. Что это помогает выявить?",
    "options": [
      "Список продакшн-секретов",
      "Содержимое резервной копии базы данных",
      "Версии и сведения об окружении для диагностики проекта",
      "Каждую пользовательскую сессию"
    ],
    "correctIndex": 2,
    "explanation": "nuxi info сообщает диагностику окружения, потому что несовпадение версий часто становится причиной запутанных сбоев.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "```\npublic/img/ferry.png\napp/pages/index.vue uses src=\"/img/ferry.png\"\n```\nКакой URL отдаёт изображение в продакшне?",
    "options": [
      "/assets/img/ferry.png",
      "/public/img/ferry.png",
      "/img/ferry.png, скопированный из дерева public",
      "Он встраивается как компонент"
    ],
    "correctIndex": 2,
    "explanation": "Папка public сопоставляется с корнем сайта, поэтому её внутренний путь напрямую становится путём URL.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "```\napp/assets/css/main.css\nnuxt.config css: [\"~/assets/css/main.css\"]\n```\nВо что здесь разрешается алиас ~?",
    "options": [
      "node_modules/",
      "Папку public/",
      ".output/",
      "Исходную директорию app/"
    ],
    "correctIndex": 3,
    "explanation": "В Nuxt 4 ~ указывает на исходную директорию приложения, потому что это srcDir по умолчанию для кода приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "```\nshared/types/Booking.ts\nexport interface Booking { id: string }\n```\nСерверный обработчик и страница оба импортируют этот тип. Почему shared/ подходит?",
    "options": [
      "Типы в shared/ становятся маршрутами",
      "Он доступен и из кода app, и из серверного кода",
      "Файлы shared/ выполняются только в браузере",
      "Он копируется в public/"
    ],
    "correctIndex": 0,
    "explanation": "Общий код предназначен для обеих сред выполнения, поэтому тип, используемый клиентом и сервером, должен быть там, а не только на одной стороне.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "```bash\nrm -rf .nuxt\nnpx nuxi dev\n```\nЧто делает Nuxt при запуске?",
    "options": [
      "Падает, потому что .nuxt — это исходный код",
      "Заново создаёт артефакты .nuxt, такие как типы и tsconfig",
      "Удаляет app/pages",
      "Публикует сайт"
    ],
    "correctIndex": 1,
    "explanation": "Папка .nuxt генерируется, поэтому её удаление безопасно: prepare и dev создают её заново.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "typescript-support"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "```\nserver/utils/formatPrice.ts\nserver/api/prices.ts calls formatPrice(100)\n```\nПочему такое размещение работает для вспомогательной функции, используемой только на сервере?",
    "options": [
      "Её отдают как статический ресурс",
      "Она становится маршрутом страницы",
      "server/utils относится к серверной части проекта на Nitro",
      "Она выполняется только после гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Вспомогательные функции для обработчиков находятся на серверной стороне, потому что Nitro автоматически импортирует серверные утилиты в обработчики.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "```\napp/layouts/default.vue\napp/pages/index.vue (no layout meta)\n```\nКакой макет оборачивает главную страницу?",
    "options": [
      "app.vue заменяет макет",
      "Макета нет вообще",
      "error.vue",
      "default.vue, потому что макет не выбран"
    ],
    "correctIndex": 3,
    "explanation": "default является макетом по умолчанию, поэтому страница без указания макета наследует эту оболочку.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "layouts"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "```\n.output/public/index.html exists after build\n.output/server/index.mjs exists\n```\nКаким файлом Node-хост запускает приложение?",
    "options": [
      "app/app.vue",
      ".nuxt/tsconfig.json",
      ".output/server/index.mjs",
      "public/index.html"
    ],
    "correctIndex": 0,
    "explanation": "Точка входа пресета node-server находится в .output/server, потому что это развёртываемый артефакт сервера Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "```\nmodules/badge/index.ts\nnuxt.config modules: [\"~/modules/badge\"]\n```\nКуда разработчик поместил локальный модуль?",
    "options": [
      "Внутрь app/pages/",
      "В папку modules/ проекта в корне",
      "Внутрь public/",
      "Внутрь .nuxt/"
    ],
    "correctIndex": 1,
    "explanation": "Локальные модули живут в корневой директории modules/, потому что модули расширяют сборку, а не рендерят страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */ .hero { color: navy; }\n```\nФайл зарегистрирован в css в nuxt.config. Студент перемещает его в public/main.css и оставляет ту же запись в конфигурации. Что изменится?",
    "options": [
      "NuxtPage перестаёт рендерить",
      "Ничего, public и assets одинаковы",
      "Путь в конфигурации больше не указывает на этот файл в app/assets",
      "Стили становятся изолированными"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация указывает на расположение в assets, поэтому перемещение файла ломает эту ссылку: поиск идёт по пути.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\nlayers/marketing/app/pages/landing.vue\nproject extends ./layers/marketing, project has no landing page\n```\nПосетитель открывает /landing. Что отрендерится?",
    "options": [
      "Страница ошибки",
      "404, слои не могут предоставлять страницы",
      "Только app.vue с пустой точкой выхода",
      "Страница из слоя, унаследованная через extends"
    ],
    "correctIndex": 3,
    "explanation": "Слои добавляют файлы приложения в проект, поэтому страница слоя, которую не переопределили, становится настоящим маршрутом.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ app: { head: { title: 'Harbour' } } })\n```\nНи одна страница не вызывает useHead. Какой заголовок покажет отрендеренная страница?",
    "options": [
      "Имя из package.json",
      "Пустой заголовок",
      "Путь URL",
      "Harbour, из глобального значения app.head по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Глобальные значения head по умолчанию применяются ко всему приложению, поэтому страницы без собственного заголовка наследуют настроенный.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/image', '~/modules/analytics']\n```\nКогда эти модули выполняют свою настройку при запуске в режиме разработки?",
    "options": [
      "При запуске, до отдачи приложения, в порядке регистрации",
      "При первом клике",
      "Только в браузере",
      "После каждой навигации"
    ],
    "correctIndex": 0,
    "explanation": "Модули — это расширения времени сборки, поэтому их настройка выполняется, когда Nuxt загружает конфигурацию, ведь они изменяют конвейер сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```ts\ndevServer: { port: 4000 }\n```\nРазработчик запускает nuxi dev. Где отдаётся сайт?",
    "options": [
      "На порту 443 по умолчанию",
      "На порту 4000 локального сервера разработки",
      "Только внутри .output",
      "Порт игнорируется без модуля"
    ],
    "correctIndex": 1,
    "explanation": "devServer.port переопределяет стандартный порт разработки, потому что CLI читает эту конфигурацию при запуске сервера.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { headers: { 'X-App': 'ferry' } } }\n```\nБраузер обращается к /api/times. Какой заголовок ответа появится?",
    "options": [
      "Принудительно Content-Type text/html",
      "Cache-Control со страницы",
      "X-App: ferry",
      "Никакого заголовка, routeRules не может задавать заголовки"
    ],
    "correctIndex": 2,
    "explanation": "Правила маршрутов для заголовков применяет Nitro, поэтому подходящие ответы несут настроенный заголовок.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "caching"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/a.css', '~/assets/b.css']\n/* both set h1 color */\n```\nКакой файл стилей победит для h1 при равной специфичности?",
    "options": [
      "Применяются только изолированные стили",
      "a.css, первый зарегистрированный всегда побеждает",
      "Ни один, порядок игнорируется",
      "b.css, последний в массиве"
    ],
    "correctIndex": 3,
    "explanation": "Порядок каскада CSS следует порядку регистрации, поэтому при равенстве побеждает более поздний файл: при равной специфичности решает порядок в исходнике.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "```ts\nalias: { '@ui': './app/ui' }\n// page imports @ui/Button.vue\n```\nВо что разрешается этот импорт?",
    "options": [
      "Компонент Button в app/ui",
      "Серверный маршрут",
      "URL публичного ресурса",
      "node_modules/@ui"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские алиасы разрешает сборщик, поэтому @ui сопоставляется с настроенной папкой для всех импортов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "```ts\ntypescript: { typeCheck: true }\n// a page has a type error\nnpx nuxi build\n```\nЧто произойдёт при сборке?",
    "options": [
      "Типы молча игнорируются",
      "Сборка сообщит об ошибке типов",
      "Ошибка станет лишь предупреждением времени выполнения",
      "Nuxt перепишет страницу"
    ],
    "correctIndex": 1,
    "explanation": "Включение typeCheck делает проверку типов частью сборки, поэтому ошибки всплывают: теперь сборка проверяет типы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({\n  vite: { define: { APP_VERSION: '\"1.2\"' } }\n})\n```\nЧто получит код, читающий APP_VERSION в клиентском бандле?",
    "options": [
      "undefined, ключ vite игнорируется",
      "Запрос с сервера во время выполнения",
      "Подставленное литеральное значение 1.2 во время сборки бандла",
      "Версию из package.json автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Vite define выполняет замену во время сборки, поэтому идентификатор подставляется: он разрешается при сборке бандла.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "```ts\nssr: true,\nrouteRules: { '/checkout': { ssr: false } }\n```\nКак рендерится первый визит на /checkout?",
    "options": [
      "Только серверным мидлваром",
      "Полностью на сервере, как и другие маршруты",
      "Пререндерится в статический HTML",
      "Только на клиенте, этот маршрут отказывается от SSR"
    ],
    "correctIndex": 3,
    "explanation": "ssr для отдельного маршрута переопределяет глобальную настройку, поэтому /checkout гидрируется из клиентской оболочки: этот маршрут отказался от SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "rendering-modes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "```ts\ndir: { app: 'client' }\n```\nПроект перемещает pages в client/pages. Что должен помнить разработчик?",
    "options": [
      "Nuxt читает страницы из настроенной директории приложения, а не из app/",
      "Страницы всё равно работают, потому что папки волшебные",
      "Сканируется только nuxt.config",
      "client/ должен находиться внутри public/"
    ],
    "correctIndex": 0,
    "explanation": "Изменение dir.app переносит корень исходников, поэтому страницы обнаруживаются в client/: маршрутизация сканирует это дерево.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "```\n# production server env after build\nNUXT_API_SECRET=prod-secret\n```\nСобранный сервер перезапускается. Что вернёт useRuntimeConfig().apiSecret в обработчике?",
    "options": [
      "prod-secret, прочитанный при старте сервера",
      "Значение, зашитое только на этапе сборки",
      "undefined, пока клиент его не установит",
      "Значение из app.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Переопределения времени выполнения применяются при перезапуске, поэтому побеждает новое значение из окружения: конфигурация читается при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "```ts\n// server/api/me.ts\nexport default defineEventHandler((event) => useRuntimeConfig(event).sessionSecret)\n```\nЗачем здесь передаётся event?",
    "options": [
      "Чтобы получить полезную нагрузку страницы",
      "Чтобы прочитать привязанную к запросу конфигурацию времени выполнения внутри Nitro",
      "Чтобы отдать секрет клиенту",
      "Чтобы включить пререндеринг"
    ],
    "correctIndex": 1,
    "explanation": "У обработчиков нет контекста компонента, поэтому event несёт доступ к конфигурации: Nitro разрешает её для каждого запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { api: { url: '/api' } } }\n// page: useRuntimeConfig().public.api.url\n```\nРазвёртывание задаёт соответствующее переопределение NUXT_PUBLIC_. Что изменится?",
    "options": [
      "CSS-бандл",
      "Таблица маршрутов",
      "Вложенное значение public url во время выполнения",
      "Серверный мидлвар"
    ],
    "correctIndex": 2,
    "explanation": "Вложенные публичные ключи отображаются на имена окружения с подчёркиваниями, поэтому переопределение заменяет вложенное значение при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "```ts\nconst c = useRuntimeConfig()\n// browser console: c.dbPassword\nruntimeConfig: { dbPassword: 'x', public: {} }\n```\nЧто увидит браузер?",
    "options": [
      "Секрет из исходного HTML",
      "x, вся конфигурация публична",
      "Страницу ошибки",
      "undefined, dbPassword приватный"
    ],
    "correctIndex": 3,
    "explanation": "Сериализуется только публичная ветка, поэтому приватный ключ читается как undefined в браузерном коде.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_FEATURE_CHAT=true\nruntimeConfig.public.featureChat default false\n```\nСтраница проверяет флаг во время SSR в продакшене. Что верно?",
    "options": [
      "Она видит true из окружения развёртывания, пересборка не нужна",
      "Она видит false, пока приложение не пересоберут",
      "Ей нужно вызвать API, чтобы узнать флаг",
      "Флаги не могут быть строками"
    ],
    "correctIndex": 0,
    "explanation": "Публичные значения времени выполнения внедряются при старте сервера, поэтому флаг отражает окружение развёртывания: SSR читает текущую конфигурацию.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "```ts\n// app.config.ts brand color blue\n// runtimeConfig.public.brandColor overridden to green\nconst cfg = useRuntimeConfig()\n```\nКакое значение cfg.public.brandColor хранит во время выполнения?",
    "options": [
      "blue из app.config",
      "green из переопределения времени выполнения",
      "Оба, слитые в массив",
      "undefined, они конфликтуют"
    ],
    "correctIndex": 1,
    "explanation": "Конфигурация времени выполнения и конфигурация приложения — отдельные системы, поэтому ключ времени выполнения хранит своё переопределение: у app.config своё пространство имён.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => {\n  return { region: useRuntimeConfig().public.region }\n})\n```\nКлиент вызывает этот эндпоинт дважды в разных развёртываниях. Что отличается?",
    "options": [
      "Путь маршрута",
      "Код обработчика",
      "Настроенная строка region для каждого развёртывания",
      "Ничего, сборки замораживают конфигурацию"
    ],
    "correctIndex": 2,
    "explanation": "Каждое развёртывание предоставляет своё окружение, поэтому один и тот же обработчик возвращает разную конфигурацию: значения читаются во время выполнения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "```\nNUXT_SECRET=topsecret (no matching runtimeConfig key declared)\n```\nЧто вернёт UseRuntimeConfig().secret в обработчике?",
    "options": [
      "Публичную копию значения",
      "topsecret автоматически",
      "Содержимое файла .env",
      "undefined, необъявленные ключи не входят в структуру конфигурации"
    ],
    "correctIndex": 3,
    "explanation": "Переопределения отображаются на объявленные ключи, поэтому у необъявленного имени нет слота: структура конфигурации задаёт отображение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { title: 'Default' } }\n// page sets title from config on server and after hydration\n```\nЗачем использовать одно и то же публичное значение на обеих сторонах?",
    "options": [
      "HTML сервера и клиент должны совпадать, чтобы избежать расхождения при гидратации",
      "Чтобы скрыть заголовок от поисковых систем",
      "Чтобы кэшировать страницу навсегда",
      "Чтобы пропустить SSR"
    ],
    "correctIndex": 0,
    "explanation": "Несовпадающие значения на сервере и клиенте вызывают проблемы гидратации, поэтому общая публичная конфигурация сохраняет первую отрисовку согласованной.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "hydration"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "```\nNUXT_API_BASE=https://internal (runtimeConfig.apiBase declared private)\n```\nСерверный обработчик использует это для вызова вышестоящего сервиса. Где значение может появиться?",
    "options": [
      "В полезной нагрузке каждой страницы автоматически",
      "В результатах серверного обработчика, только если обработчик его вернёт",
      "В CSS-файлах",
      "В публичных ресурсах"
    ],
    "correctIndex": 1,
    "explanation": "Приватная конфигурация остаётся на сервере, поэтому она появляется только там, где код обработчика намеренно её возвращает.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_ASSETS_CDN=https://cdn.example\nruntimeConfig.public.assets.cdn\n```\nЧто вернёт useRuntimeConfig().public.assets.cdn в продакшене?",
    "options": [
      "/local по умолчанию",
      "https://cdn.example из переопределения окружения",
      "undefined, вложенные ключи не могут переопределяться",
      "Имя файла .env"
    ],
    "correctIndex": 1,
    "explanation": "Вложенные ключи отображают подчёркивания на уровни, поэтому ASSETS_CDN попадает в assets.cdn при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "```bash\nNUXT_SESSION_SECRET=abc npx nuxi build\nNUXT_SESSION_SECRET=xyz node .output/server/index.mjs\n```\nОбработчик читает секрет во время выполнения. Какое значение победит?",
    "options": [
      "Оба объединённых",
      "abc со времени сборки",
      "xyz, переданное при старте сервера",
      "Ни одно, сборка его заморозила"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация времени выполнения Nitro читается при старте сервера, поэтому побеждает окружение запуска: окружение времени сборки её не замораживает.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "```\n# .env at project root\nNUXT_PUBLIC_SITE_NAME=Harbour\nsrcDir app/, config default siteName Local\n```\nПри запуске nuxi dev что содержит публичный siteName?",
    "options": [
      "app из имени папки",
      "Local, .env лежит вне app/",
      "undefined, dev игнорирует .env",
      "Harbour из корневого .env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt загружает .env из корня проекта, поэтому переопределение применяется независимо от исходной папки app/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "directory-structure"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_TOKEN=should-not-ship\n```\nРазработчик кладёт API-токен в NUXT_PUBLIC_. Каково последствие?",
    "options": [
      "Токен может попасть в браузеры, и его нужно считать раскрытым",
      "Nuxt шифрует публичные токены",
      "Только сервер может его прочитать",
      "Пререндеринг его скрывает"
    ],
    "correctIndex": 0,
    "explanation": "Публичные значения сериализуются для клиентов, поэтому токен там фактически публикуется для каждого посетителя.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { apiBase: '', public: { apiBase: '/api' } }\nNUXT_API_BASE=https://internal\nNUXT_PUBLIC_API_BASE=https://edge\n```\nЧто читает сервер и что браузер?",
    "options": [
      "Оба читают edge",
      "Приватный apiBase сервера — internal, публичный в браузере — edge",
      "Оба читают internal",
      "Ни один, имена конфликтуют и падают"
    ],
    "correctIndex": 1,
    "explanation": "Приватная и публичная ветки имеют разные имена окружения, поэтому два слота по замыслу хранят разные значения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "```\n# team member clones repo, copies .env.example\nNUXT_DATABASE_URL=postgres://localhost/app\n```\nПочему файл-пример помогает адаптации?",
    "options": [
      "Nuxt загружает его в продакшене",
      "Он содержит продакшен-пароль",
      "Он перечисляет нужные имена с безопасными значениями-заглушками",
      "Он обходит runtimeConfig"
    ],
    "correctIndex": 2,
    "explanation": "Примеры документируют нужные переменные, поэтому новый разработчик может подставить реальные значения: заглушки безопасно коммитить.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "```bash\n# after editing .env in production\ncurl https://app.example/\n```\nСтраница всё ещё показывает старый публичный базовый URL. Какова вероятная причина?",
    "options": [
      "Правки .env требуют пересборки",
      "Браузеры кэшируют файлы окружения навсегда",
      "Значения NUXT_PUBLIC_ существуют только во время сборки",
      "Работающий сервер прочитал конфигурацию при запуске, и нужен перезапуск"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация времени выполнения загружается при запуске, поэтому изменение окружения не действует до перезапуска: процесс сохраняет загруженные значения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "```\nGREETING=\"hello harbour\"\nNUXT_PUBLIC_GREETING=\"hello harbour\"\n```\nПри объявленном публичном ключе greeting что передаёт переопределение из окружения?",
    "options": [
      "Строку hello harbour с пробелом",
      "Только hello, кавычки превращаются в комментарий",
      "undefined, пробелы недопустимы",
      "Сами кавычки как символы"
    ],
    "correctIndex": 0,
    "explanation": "Значения в кавычках сохраняют пробелы, поэтому переопределение приходит целым: загрузчик считает заключённый в кавычки фрагмент одним значением.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "```ts\n// server handler\nreturn process.env.NUXT_API_KEY\n```\nКлюч был объявлен только как приватная запись runtimeConfig и не экспортирован в оболочку сверх загрузки .env. Лучшая практика?",
    "options": [
      "Вернуть его клиенту для отладки",
      "Читать его через useRuntimeConfig(event) для конфигурации, управляемой Nuxt",
      "Захардкодить его в обработчике",
      "Переименовать его в NUXT_PUBLIC_"
    ],
    "correctIndex": 1,
    "explanation": "Конфигурация, управляемая Nuxt, — поддерживаемый канал, поэтому обработчикам следует читать runtimeConfig: прямой доступ к окружению обходит объявленную структуру.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_REGION=eu\n# handler in same deployment computes a signed URL with a private secret\n```\nКакое значение может безопасно появиться в ссылке отрисованной страницы?",
    "options": [
      "Учётные данные базы данных",
      "Приватный секрет подписи",
      "Регион eu, это публичная конфигурация",
      "Значения сессионных куки"
    ],
    "correctIndex": 2,
    "explanation": "Публичная конфигурация предназначена для браузеров, поэтому регион можно отрисовывать, а секреты должны оставаться на сервере: страницы видны посетителям.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "```ts\n// app/composables/cart/useCartTotal.ts\nexport function useCartTotal() { /* ... */ }\n// page calls useCartTotal() with no import\n```\nЧто произойдёт?",
    "options": [
      "Это станет маршрутом",
      "Это не сработает, учитываются только файлы верхнего уровня",
      "Это разрешится, вложенные папки композаблов сканируются",
      "Нужен префикс Lazy"
    ],
    "correctIndex": 2,
    "explanation": "Дерево композаблов сканируется рекурсивно, поэтому вложенные экспорты регистрируются: глубина папки не имеет значения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "```ts\nimport { ref } from 'vue'\nconst n = ref(1)\n```\nНа странице Nuxt чем это отличается от опускания импорта?",
    "options": [
      "Явный импорт дублирует состояние Vue",
      "Явный импорт ломает автоимпорт",
      "Без него проверка типов всегда падает",
      "Оба варианта работают, явный импорт привязывает тот же ref"
    ],
    "correctIndex": 3,
    "explanation": "Явная и неявная привязки указывают на один экспорт, поэтому реактивность общая: экземпляр модуля Vue один.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "```ts\n// app/utils/format-date.ts (not in imports.dirs, not composables/)\nexport function formatDate() {}\n// page calls formatDate()\n```\nЧто скорее всего произойдёт?",
    "options": [
      "Ошибка ссылки, пока папка не зарегистрирована или файл не перемещён",
      "Сработает, сканируется каждый файл приложения",
      "Станет компонентом",
      "Выполнится только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Регистрируются только просканированные места, поэтому утилиты вне этих папок невидимы, пока их не настроят: сканирование основано на папках.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```ts\n// server/api/prices.ts calls getDb() with no import\n// server/utils/db.ts exports getDb\n```\nПочему обработчик разрешает getDb?",
    "options": [
      "Страница импортирует его для сервера",
      "Nitro автоматически импортирует серверные утилиты",
      "app.vue его регистрирует",
      "Разрешение псевдонимов CSS"
    ],
    "correctIndex": 1,
    "explanation": "Серверные утилиты — автоимпорты Nitro, поэтому обработчики могут их вызывать: серверный пресет сканирует эту папку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "server-api"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "```ts\n// app/components/base/Button.vue\n<template><BaseButton /></template>\n```\nКакой файл предоставляет BaseButton?",
    "options": [
      "server/utils/Button.ts",
      "app/pages/base.vue",
      "app/components/base/Button.vue по префиксу плюс имени файла",
      "Вручную зарегистрированный плагин"
    ],
    "correctIndex": 2,
    "explanation": "Имена подпапок становятся префиксом имён компонентов, поэтому base/Button разрешается как BaseButton: Nuxt выводит имена из путей.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "```ts\n// two files both export useUser\n// app/composables/useUser.ts and app/utils/useUser.ts (utils registered)\n```\nКакая проблема может возникнуть?",
    "options": [
      "Генерация типов полностью остановится",
      "Маршруты удвоятся",
      "CSS сольётся",
      "Конфликтующая регистрация автоимпорта для useUser"
    ],
    "correctIndex": 3,
    "explanation": "Повторяющиеся экспортируемые имена конфликтуют в реестре, поэтому разрешение неоднозначно: одно глобальное имя не может привязаться к двум источникам.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "```ts\nimports: { autoImport: false }\nconst s = useState('s', () => 1)\n```\nБез оператора импорта что произойдёт?",
    "options": [
      "useState не определён, пока его не импортируют из #imports или nuxt",
      "Nuxt всё равно его внедрит",
      "Vue Router его предоставит",
      "Он станет глобальным из app.vue"
    ],
    "correctIndex": 0,
    "explanation": "Отключение трансформации убирает внедрение, поэтому идентификатор не разрешён: ничто его не регистрирует.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```ts\nimport { useFetch } from '#imports'\n```\nРазработчик использует это в обычном .ts-хелпере. Почему это полезно?",
    "options": [
      "Он загружает CSS",
      "Он явно получает автоимпортированный композабл вне внедрения в SFC",
      "Он определяет маршрут",
      "Он обходит Nitro"
    ],
    "correctIndex": 1,
    "explanation": "#imports явно предоставляет тот же реестр, поэтому хелперы вне шаблонов могут импортировать: виртуальный модуль существует независимо от внедрения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "use-fetch"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "```ts\n// app/composables/useTime.ts added, editor shows red underline\nnpx nuxi prepare\n```\nЧто редактор после этого должен знать?",
    "options": [
      "CSS-класс",
      "Новый маршрут",
      "Новый глобальный useTime из автоимпорта, полученный из перегенерированных типов",
      "Серверный порт"
    ],
    "correctIndex": 2,
    "explanation": "Команда prepare перегенерирует объявления, поэтому редактор узнаёт об экспорте: файлы типов отражают просканированные папки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst doubled = computed(() => n.value * 2)\n</script>\n```\nНет импортов для computed. В SFC Nuxt это компилируется, потому что...",
    "options": [
      "Это функция CSS",
      "Script setup глобально автоимпортирует всё",
      "Движок шаблонов его внедряет",
      "computed — предустановленный автоимпорт Vue"
    ],
    "correctIndex": 3,
    "explanation": "Хелперы Vue — предустановленные автоимпорты, поэтому computed разрешается: Nuxt регистрирует стандартную поверхность API Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "```ts\ndefineProps<{ tone: 'info' | 'warn' }>()\n// usage <Badge tone=\"error\" />\n```\nЧто сообщает проверка типов?",
    "options": [
      "Оно становится классом CSS",
      "Ничего, пропсы существуют только во время выполнения",
      "Оно автоматически исправляется на warn",
      "Ошибка: error не входит в объединение tone"
    ],
    "correctIndex": 3,
    "explanation": "Литеральные объединения ограничивают допустимые значения, поэтому литерал, которого нет в списке, не проходит проверку: тип пропса перечисляет варианты.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch<{ name: string }>('/api/x')\ndata.value.name.toUpperCase()\n```\nПочему это компилируется без приведений типов?",
    "options": [
      "Обобщённый параметр типизирует data, поэтому name известно как string",
      "Nuxt угадывает полезную нагрузку",
      "useFetch всегда возвращает any",
      "Шаблоны пропускают проверку"
    ],
    "correctIndex": 0,
    "explanation": "Обобщённый параметр передаётся в data, поэтому доступ к свойству проверяется как string: вывод типов использует объявленную структуру.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\nconst id: number = route.params.id\n```\nПри строгой типизации что не так?",
    "options": [
      "Всё в порядке, params хранит числа",
      "params.id имеет тип string, и присваивание его number вызывает ошибку",
      "маршрут не типизирован",
      "Присваивать можно только объекты"
    ],
    "correctIndex": 1,
    "explanation": "Динамические сегменты приходят как строки, поэтому присваивание number не проходит: объявленный тип параметра текстовый.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```ts\ndefineEmits<{ select: [id: string] }>()\nemit('select', 42)\n```\nЧто скажет проверка типов?",
    "options": [
      "42 преобразуется в строку",
      "События emit не проверяются",
      "42 нельзя присвоить полезной нагрузке типа string",
      "Имя emit указано неверно"
    ],
    "correctIndex": 2,
    "explanation": "Типизированные emit проверяют полезную нагрузку, поэтому число там, где объявлен string, даёт ошибку: сигнатура ограничивает аргумент.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "```ts\nconst count = ref(0)\ncount.value = 'two'\n```\nЧто происходит при lang=\"ts\"?",
    "options": [
      "Nuxt перезаписывает значение",
      "Замена во время выполнения молча приводит тип",
      "Ref становится any",
      "Ошибка типа: ref выведен как number и отвергает строку"
    ],
    "correctIndex": 3,
    "explanation": "ref выводит Ref<number> из начального значения, поэтому последующее присваивание проверяется: тип зафиксирован выводом типов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "composables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "```ts\nreturn { total: 42 } satisfies { total: number }\n```\nЧто гарантирует satisfies здесь?",
    "options": [
      "Объект соответствует типу, при этом total сохраняет литеральный тип 42",
      "Он расширяет total только до number",
      "Он приводит тип без проверки",
      "Он сериализует объект"
    ],
    "correctIndex": 0,
    "explanation": "satisfies проверяет соответствие без расширения типа, поэтому литеральный тип сохраняется: вывод и проверка развязаны.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "```ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { region: string }\n}\n```\nПосле повторной генерации типов useRuntimeConfig().public.region будет...",
    "options": [
      "По-прежнему any, расширения игнорируются",
      "Типизирован как string благодаря расширению",
      "Значением времени выполнения, полученным с сервера",
      "Доступен только в CSS"
    ],
    "correctIndex": 1,
    "explanation": "Расширение вливается в сгенерированные интерфейсы, поэтому чтение получает объявленный тип: интерфейс теперь включает region.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```json\n{ \"paths\": { \"~/*\": [\"./app/*\"] } }\n```\nИмпорт ~/components/Menu.vue в редакторе...",
    "options": [
      "Ведёт к /components/Menu.vue",
      "Не работает: paths действуют только при сборке",
      "Разрешается в app/components/Menu.vue для навигации и проверок",
      "Превращается в публичный URL"
    ],
    "correctIndex": 2,
    "explanation": "paths в tsconfig повторяют псевдонимы сборки, поэтому разрешение в редакторе совпадает со сборкой: оба указывают на папку app.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "```ts\ndefineProps<{ label?: string }>()\n// usage omits label\n```\nДопустимо ли такое использование?",
    "options": [
      "Только с defineModel",
      "Нет, все пропсы обязательны",
      "Только если есть значение по умолчанию",
      "Да, маркер необязательности позволяет опустить пропс"
    ],
    "correctIndex": 3,
    "explanation": "Необязательность допускает отсутствие, поэтому пропуск проходит проверку типов: объявленный тип включает этот случай.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "```ts\nconst user = useState<'guest' | 'member'>('user', () => 'guest')\nuser.value = 'admin'\n```\nЧто сообщает проверка типов?",
    "options": [
      "admin не входит в объединение, это ошибка",
      "Ничего, useState не типизирован",
      "Он автоматически сужается до admin",
      "Меняется только хранилище времени выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Обобщённый параметр ограничивает ref, поэтому присваивание литерала, отсутствующего в объединении, не проходит: объединение перечисляет допустимые состояния.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-state"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Debug: api=http://localhost:3000</p></DevOnly>\n```\nСайт развёрнут в продакшене. Что видят посетители?",
    "options": [
      "Ничего на месте этого абзаца",
      "Строку отладки с localhost",
      "Серый неактивный блок",
      "Баннер с ошибкой"
    ],
    "correctIndex": 0,
    "explanation": "В продакшене содержимое DevOnly подавляется, поэтому строка не доходит до посетителей: слот не рендерится.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "```vue\n<DevOnly><SocketProbe /></DevOnly>\n<!-- SocketProbe opens a websocket in setup -->\n```\nОткрывается ли веб-сокет в продакшене?",
    "options": [
      "Да, setup выполняется всегда",
      "Нет, поддерево компонента не рендерится",
      "Только на сервере",
      "Только после гидратации"
    ],
    "correctIndex": 1,
    "explanation": "Нерендеренные ветки не создаются, поэтому побочные эффекты setup не выполняются: Vue создаёт компоненты только при рендеринге.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "composables"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "```ts\nif (import.meta.dev) { console.log('debug endpoint ready') }\n```\nПродакшен-сборка выполняет этот модуль. Что появится в консоли?",
    "options": [
      "Ошибка",
      "Отладочное сообщение",
      "Ничего: ветка dev удаляется при компиляции или пропускается",
      "Сообщение только в исходном коде страницы"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.dev в продакшене равен false, поэтому ветка неактивна: флаг вычисляется при сборке.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "```vue\n<ClientOnly><ClockWidget /></ClientOnly>\n```\nРазработчик ожидал, что это скроет диагностику только в продакшене. Что не так?",
    "options": [
      "Для этого нужен режим разработки",
      "Всё так, это то же самое, что DevOnly",
      "Это показывается на сервере",
      "ClientOnly ограничивает клиентом, и в браузерах продакшена это всё равно показывается"
    ],
    "correctIndex": 3,
    "explanation": "ClientOnly отвечает за платформу, а не за окружение, поэтому продакшен-клиенты всё равно его рендерят: проверка решает, где, а не какая сборка.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "```vue\n<div v-if=\"showDebug\">\n  <table>route internals</table>\n</div>\n<script setup>const showDebug = import.meta.dev</script>\n```\nПо сравнению с DevOnly эта ручная версия...",
    "options": [
      "Работает, но разносит проверку dev в состояние компонента",
      "Не работает в шаблонах",
      "Рендерится в продакшене",
      "Требует плагина"
    ],
    "correctIndex": 0,
    "explanation": "Ручной флаг даёт ту же проверку, поэтому DevOnly — это удобство, а не магия: в конечном счёте оба варианта проверяют режим разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Build diagnostics</p></DevOnly><h1>Status</h1>\n```\nОтвет SSR в режиме разработки запрошен через curl. Что есть в HTML?",
    "options": [
      "Только заголовок",
      "И абзац диагностики, и заголовок",
      "Только диагностика",
      "Ни того ни другого, curl не умеет SSR"
    ],
    "correctIndex": 1,
    "explanation": "SSR в режиме разработки рендерит разрешённый слот, поэтому curl видит диагностику: проверка проходит во время разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "```vue\n<DevOnly>\n  <template #fallback><p>prod</p></template>\n  <p>debug</p>\n</DevOnly>\n```\nДля чего служит шаблон fallback в продакшене?",
    "options": [
      "Индикатор загрузки",
      "Слово prod",
      "Ни для чего стандартного: DevOnly рендерит слот по умолчанию в режиме разработки или ничего",
      "Сообщение об ошибке"
    ],
    "correctIndex": 2,
    "explanation": "У DevOnly нет контракта fallback, как у ClientOnly, поэтому в продакшене содержимое просто опускается: семантики слота fallback не существует.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "```vue\n<DevOnly><AdminTools /></DevOnly>\n// AdminTools performs privileged actions if rendered\n```\nПочему такой обёртки недостаточно для контроля доступа?",
    "options": [
      "SSR всегда открывает его публично",
      "DevOnly шифрует действия",
      "В продакшене это всё равно рендерится",
      "Скрытие интерфейса не является авторизацией: эндпоинты всё равно должны проверять права"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинты может вызвать кто угодно напрямую, поэтому безопасность нужно обеспечивать на сервере: скрытие на клиенте не останавливает запросы.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# open homepage with DevOnly banner\nnpx nuxi build\n# preview production build\n```\nЧто происходит с баннером в предпросмотре?",
    "options": [
      "Он исчезает в продакшен-предпросмотре",
      "Он остаётся, предпросмотр — это разработка",
      "Он появляется дважды",
      "Предпросмотр падает"
    ],
    "correctIndex": 0,
    "explanation": "Предпросмотр отдаёт продакшен-сборку, поэтому проверка dev выключена: режим предпросмотра не является режимом разработки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "deployment"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "```vue\n<DevOnly><HeavyProfiler /></DevOnly>\n```\nПрофайлер тяжело включать в сборку. Зачем оборачивать его так?",
    "options": [
      "Он быстрее загружается в режиме разработки",
      "В продакшене не нужно поставлять или запускать поддерево профайлера",
      "Он становится серверным кодом",
      "Он кэшируется навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Исключение поддеревьев, существующих только для разработки, из продакшен-рендеринга сохраняет диагностику в разработке и избавляет пользователей продакшена от затрат.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "```ts\nrouteRules: {\n  '/': { prerender: true },\n  '/app/**': { ssr: false },\n  '/news/**': { swr: 3600 }\n}\n```\nКак рендерится / при посещении?",
    "options": [
      "Рендерится на сервере по запросу",
      "Из пререндеренного статического HTML, созданного при сборке",
      "Как пустая оболочка SPA",
      "Клиентом только после клика"
    ],
    "correctIndex": 1,
    "explanation": "Корневой маршрут выбирает пререндеринг, поэтому отдаётся HTML, созданный при сборке: он уже сгенерирован.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { ssr: false } }\n```\nПри запросе curl на /app/home что содержит первый ответ?",
    "options": [
      "Только полезную нагрузку JSON",
      "Полный HTML страницы настроек",
      "В основном клиентскую оболочку, а не отрендеренное содержимое страницы",
      "Всегда перенаправление на вход"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты, рендерящиеся на клиенте, сначала отправляют оболочку, поэтому curl видит немного: Vue выполняется в браузере после загрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: true })\n```\nКраулер запрашивает /pricing. Что он получает?",
    "options": [
      "Только скрипты",
      "Пустой div, которому нужен JS",
      "Статическую ошибку",
      "Отрендеренный на сервере HTML страницы pricing с содержимым"
    ],
    "correctIndex": 3,
    "explanation": "Глобальный SSR рендерит страницы на каждый запрос, поэтому краулеры получают содержимое: HTML существует до запуска скриптов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/blog/**': { prerender: true } }\n```\nПосле развёртывания редактор меняет запись в CMS. Когда страница обновится?",
    "options": [
      "Только после пересборки, которая её перегенерирует",
      "Автоматически при следующем запросе",
      "При каждой навигации на клиенте",
      "Когда Nitro сам перезапустится"
    ],
    "correctIndex": 0,
    "explanation": "Пререндеренные файлы зафиксированы при сборке, поэтому правки в CMS ждут перегенерации: рендеринг во время выполнения не происходит.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "```ts\nssr: false,\nrouteRules: { '/landing': { ssr: true } }\n```\nПервый визит на /landing рендерится...",
    "options": [
      "Только в браузере, как и остальное",
      "На сервере: правило маршрута переопределяет глобальный режим SPA",
      "Автоматически пререндерится",
      "Совсем не рендерится"
    ],
    "correctIndex": 1,
    "explanation": "ssr на уровне маршрута важнее глобального значения по умолчанию, поэтому /landing рендерится на сервере: гибридные правила применяются к каждому маршруту отдельно.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "```\nPage A (SSR) links with NuxtLink to Page B (prerendered, payload extraction on)\n```\nЧто загружается при клике по ссылке для данных B?",
    "options": [
      "Ничего, данные невозможны",
      "Весь HTML-документ B",
      "Файл данных payload B, без полного повторного рендеринга B на сервере",
      "Поток веб-сокета"
    ],
    "correctIndex": 2,
    "explanation": "Извлечение payload предоставляет данные для клиентской навигации, поэтому клик загружает извлечённый payload: B был сгенерирован при сборке.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "```vue\n<!-- page uses window.matchMedia in setup, route is SSR -->\n```\nКакая ошибка возникает?",
    "options": [
      "Подразумевается ClientOnly",
      "Ничего, SSR предоставляет window",
      "Это становится пререндеренным",
      "Серверный рендеринг падает или даёт несовпадение: window на сервере отсутствует"
    ],
    "correctIndex": 3,
    "explanation": "Глобальные объекты браузера не существуют во время SSR, поэтому код setup, обращающийся к window, падает: рендеринг происходит на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/prices/**': { swr: 60 } }\n```\nЗапросы сразу после истечения срока получают...",
    "options": [
      "Устаревший кэшированный ответ, пока ревалидация идёт в фоне",
      "Принудительный свежий рендеринг, блокирующий каждый запрос",
      "Оболочку SPA",
      "Ответ 404"
    ],
    "correctIndex": 0,
    "explanation": "SWR ненадолго отдаёт устаревшие данные, поэтому пользователи не блокируются: обновление происходит асинхронно после истечения срока.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "caching"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "```\nSections: public docs (unchanging), account dashboard (private), live ticker (per-second)\n```\nКакое распределение лучше подходит гибридному приложению Nuxt?",
    "options": [
      "Всё пререндерить",
      "Документацию пререндерить, панель аккаунта с ssr false, тикер через SSR или получение данных на каждый запрос",
      "Всё сделать SPA",
      "Всё через статическую генерацию, включая тикер"
    ],
    "correctIndex": 1,
    "explanation": "У каждого раздела разные требования к актуальности, поэтому подбор режима для каждого раздела и есть суть гибридного рендеринга.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\nБез routeRules как обычно создаются страницы?",
    "options": [
      "Клиентские оболочки с сервером Node",
      "Рендерятся Node на каждый запрос",
      "Пререндерятся при generate/build для статического хостинга",
      "Существуют только маршруты API"
    ],
    "correctIndex": 2,
    "explanation": "Пресет static нацелен на файловый вывод, поэтому страницы генерируются заранее: их не рендерит постоянно работающий сервер.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "```bash\ncurl -s https://shop.example/products/7\n```\nСтраница рендерится на сервере и отдаёт товар 7. Что включает вывод curl?",
    "options": [
      "Рукопожатие websocket",
      "Только пустой корневой div",
      "Отрендеренный HTML товара до выполнения любого JavaScript",
      "Только файл JSON"
    ],
    "correctIndex": 2,
    "explanation": "SSR помещает контент в первый ответ, поэтому curl видит разметку: рендеринг произошёл на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "```ts\n// app/plugins/theme.server.ts\nexport default defineNuxtPlugin(() => { /* reads request cookie */ })\n```\nКогда выполняется код этого плагина?",
    "options": [
      "Внутри CSS",
      "Только после клика",
      "Только во время сборки",
      "Во время серверного рендеринга запросов"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс server подключает его только в серверный бандл, поэтому он выполняется при каждом SSR-запросе: рендеринг происходит именно там.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = window.innerWidth\n</script>\n```\nНа SSR-странице этот блок setup выбрасывает ошибку. Почему?",
    "options": [
      "window не существует на сервере",
      "innerWidth всегда равно нулю",
      "Refs запрещены",
      "Nuxt блокирует setup"
    ],
    "correctIndex": 0,
    "explanation": "При серверном рендеринге нет window, поэтому обращение к нему падает: setup выполняется сначала на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = ref(0)\nonMounted(() => { w.value = window.innerWidth })\n</script>\n```\nНа серверно-отрендеренной странице чему равно w при первом отображении?",
    "options": [
      "Сразу настоящая ширина",
      "0 из начального значения, обновляется после монтирования на клиенте",
      "Ошибка 404",
      "Размер экрана сервера"
    ],
    "correctIndex": 1,
    "explanation": "onMounted выполняется только в браузере, поэтому при первом отображении используется начальное значение ref: присваивание ждёт монтирования.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "```ts\n// page throws createError 404 fatal during SSR setup\n```\nЧто получает посетитель?",
    "options": [
      "Обычную страницу с баннером",
      "Пустую оболочку SPA",
      "Страницу ошибки с ответом 404",
      "Только клиентский редирект"
    ],
    "correctIndex": 2,
    "explanation": "Фатальные ошибки SSR прерывают рендеринг, поэтому отвечает страница ошибки: запрос завершился неудачей раньше, чем появилась страница.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "```vue\n<Suspense>\n  <SlowReport />\n  <template #fallback><p>Loading report</p></template>\n</Suspense>\n```\nПри потоковом SSR посетитель сначала видит...",
    "options": [
      "Полную перезагрузку страницы",
      "Ничего, пока не завершится каждая секция",
      "Отчёт мгновенно и всегда",
      "Оболочку и fallback, затем отчёт приходит потоком"
    ],
    "correctIndex": 3,
    "explanation": "Потоковая передача отправляет fallback сразу, а последующие чанки заменяют его: Suspense разрешается постепенно.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/ferry')\n// server rendered once, client hydrates\n```\nСколько раз выполняется /api/ferry при первой загрузке?",
    "options": [
      "Один раз на сервере, его payload переиспользуется при гидратации",
      "Дважды: сервер, затем всегда клиент",
      "Ноль: SSR пропускает загрузку",
      "Один раз за рендер компонента всегда"
    ],
    "correctIndex": 0,
    "explanation": "Совпадающие ключи payload предотвращают повторный запрос на клиенте, поэтому одного серверного запроса хватает и для первого отображения, и для гидратации.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch",
      "payload-extraction"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "```ts\n// server handler sets a session cookie, then page SSRs a redirect target\n```\nПочему здесь безопасная работа с сессией должна выполняться на стороне сервера?",
    "options": [
      "Cookie — это CSS",
      "Обработчики SSR выполняются до того, как браузер получит страницу",
      "Клиенты не могут хранить cookie",
      "Мидлвар работает только на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Серверный код выполняется во время запроса, поэтому cookie и проверки авторизации происходят раньше любого браузерного кода: ответ только формируется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "security"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "```\nTwo users request /account on an ssr:true route\n```\nЧто рендерится для каждого?",
    "options": [
      "Ничего до JS",
      "Один и тот же вырезанный HTML-файл",
      "«Своя» серверно-отрендеренная страница аккаунта на каждый запрос, если данные различаются",
      "Пререндеренная анонимная страница"
    ],
    "correctIndex": 2,
    "explanation": "SSR на каждый запрос вычисляет маршрут и данные заново, поэтому ответы могут различаться: рендеринг не заморожен на этапе сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst items = useState('items', () => expensiveList())\n</script>\n```\nПочему после гидратации клиент не пересчитывает expensiveList?",
    "options": [
      "SSR отключает гидратацию",
      "Клиентский setup никогда не выполняется",
      "useState кэширует в localStorage",
      "Серверное значение было сериализовано, и инициализатор пропускается при переиспользовании"
    ],
    "correctIndex": 3,
    "explanation": "useState переиспользует состояние payload по ключу, поэтому инициализатор выполняется один раз на сервере: гидратация принимает сериализованное значение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-state"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = crypto.randomUUID()\n</script>\n<template><div :id=\"id\">x</div></template>\n```\nСтраница рендерится через SSR. Какую проблему гидратации ожидать?",
    "options": [
      "Изменения маршрутизации",
      "Никакой, UUID синхронизируются",
      "div удаляется",
      "Идентификаторы на сервере и клиенте различаются, несоответствие атрибута"
    ],
    "correctIndex": 3,
    "explanation": "Независимая генерация даёт разные идентификаторы, поэтому атрибут не совпадает: общее состояние не фиксирует одно значение.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = useState('row-id', () => crypto.randomUUID())\n</script>\n<template><div :id=\"id\">x</div></template>\n```\nПо сравнению с генерацией в обычном setup это...",
    "options": [
      "Сериализует серверный id, избегая этого несоответствия",
      "Генерирует два id быстрее",
      "Сохраняет id в cookie",
      "Отключает SSR"
    ],
    "correctIndex": 0,
    "explanation": "useState передаёт серверный выбор клиенту, поэтому обе стороны рендерят один и тот же id: гидратация переиспользует состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst theme = ref('light')\nif (import.meta.client) theme.value = localStorage.getItem('t') || 'light'\n</script>\n<template><p>{{ theme }}</p></template>\n```\nСохранённая тема — dark. Что происходит при первом рендере на клиенте?",
    "options": [
      "Полное совпадение: хранилище читается и на сервере",
      "Текст dark конфликтует с серверно-отрендеренным текстом light",
      "Сервер отправляет dark из-за клиентской проверки",
      "Гидратация пропускается"
    ],
    "correctIndex": 1,
    "explanation": "Хранилище читает только клиент, поэтому его первый рендер может расходиться с серверным HTML: значение существует только в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "```vue\n<ClientOnly>\n  <PayWidget />\n  <template #fallback><p>Loading payments</p></template>\n</ClientOnly>\n```\nЧто содержит SSR HTML для этой секции?",
    "options": [
      "Вообще ничего и никогда",
      "Полный виджет оплаты",
      "Текст fallback, виджет монтируется после гидратации",
      "Исходный код виджета"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly резервирует заглушку на сервере, поэтому отправляется HTML fallback: виджет не может там отрендериться.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "```ts\nconst label = new Intl.DateTimeFormat('de').format(date)\n// server locale default en, client browser de\n```\nОтформатированная метка рендерится в SSR-шаблоне. Какая проблема ожидается?",
    "options": [
      "Клиент преобразует только в UTC",
      "Даты нельзя отформатировать",
      "SSR игнорирует Intl",
      "Текст локали различается на сервере и клиенте, риск несоответствия"
    ],
    "correctIndex": 3,
    "explanation": "Форматирование зависит от окружения и расходится, поэтому текст не совпадает: каждая сторона использовала свою локаль по умолчанию.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "```vue\n<template><p>{{ new Date().getFullYear() }}</p></template>\n```\nСервер рендерит 31 декабря, клиент гидрирует 1 января следующего года. Результат?",
    "options": [
      "Несоответствие текста в этом абзаце",
      "Ничего, годы всегда совпадают",
      "Редирект",
      "Статическая генерация"
    ],
    "correctIndex": 0,
    "explanation": "Вывод, зависящий от времени и пересекающий границу, различается, поэтому гидратация обнаруживает изменённый текст: моменты рендеринга разные.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "```vue\n<button @click=\"count++\">Clicked {{ count }} times</button>\n```\nСерверный HTML показывает 0. После гидратации пользователь кликает. Что увеличивается?",
    "options": [
      "Серверное состояние",
      "Гидратированный ref Vue, обработчики теперь прикреплены",
      "CSS-счётчик",
      "Ничего до перезагрузки"
    ],
    "correctIndex": 1,
    "explanation": "Гидратация привязывает обработчики к принятой кнопке, поэтому клики обновляют реактивность на клиенте: теперь узлом владеет Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "composables"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "```vue\n<template>\n  <div v-if=\"isClient\">browser only banner</div>\n</template>\n<script setup>const isClient = ref(false); onMounted(() => isClient.value = true)</script>\n```\nЭтот паттерн избегает несоответствия тем, что...",
    "options": [
      "Скрывает через CSS",
      "Выполняется на сервере",
      "Рендерит ветку только после монтирования, уже после гидратации",
      "Пререндерит баннер"
    ],
    "correctIndex": 2,
    "explanation": "Изменения после монтирования считаются обычными обновлениями, поэтому несоответствия нет: первый клиентский рендер совпадает с серверной веткой.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "```html\n<!-- extension injects <div id=\"ad\"> before Vue hydrates -->\n```\nVue сообщает о несоответствии гидратации в режиме разработки. Вероятная причина?",
    "options": [
      "Извлечение payload не удалось",
      "Компонент неправильно использовал props",
      "SSR отключён",
      "DOM был изменён извне до принятия"
    ],
    "correctIndex": 3,
    "explanation": "Мутация до гидратации меняет дерево, поэтому Vue видит узлы, которые не рендерил: что-то другое изменило DOM.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "```vue\n<template><h1>{{ title }}</h1></template>\n```\ntitle приходит из payload useAsyncData на SSR-странице. Гидратация?",
    "options": [
      "Чистая: обе стороны рендерят сериализованный title",
      "Несоответствие: заголовки существуют только на клиенте",
      "Заголовок появляется только после клика",
      "Сервер не может рендерить заголовки"
    ],
    "correctIndex": 0,
    "explanation": "Данные payload общие, поэтому клиент и сервер рендерят одинаковый текст: одно полученное значение питает обе стороны.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-async-data"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "```bash\ncurl -s https://app.example/settings/profile\n# app built with ssr: false\n```\nЧто в основном содержит тело ответа?",
    "options": [
      "Клиентскую оболочку и теги script, а не отрендеренную разметку профиля",
      "Полный HTML профиля",
      "JSON-профиль",
      "Серверную страницу ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Режим SPA отправляет документ-загрузчик, поэтому curl видит мало контента: Vue рендерит после загрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "```\nStatic host, SPA build, no fallback rewrite\nUser refreshes /checkout/pay\n```\nЧто возвращает хост?",
    "options": [
      "Отрендеренную страницу оформления заказа",
      "404: по этому пути нет файла, и запасная оболочка не настроена",
      "Редирект на /, сгенерированный Nuxt",
      "Ответ API"
    ],
    "correctIndex": 1,
    "explanation": "Глубоким ссылкам нужен rewrite на оболочку, поэтому без него статический хост не может сопоставить путь с файлом.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "```\nSame static host now rewrites unknown paths to /index.html\nUser refreshes /checkout/pay again\n```\nЧто происходит?",
    "options": [
      "Всё равно 404: правила rewrite игнорируются",
      "Сервер рендерит HTML оформления заказа",
      "Загружается оболочка, роутер рендерит /checkout/pay в браузере",
      "Nuxt перенаправляет на вход"
    ],
    "correctIndex": 2,
    "explanation": "Отдача fallback возвращает документ приложения, поэтому клиентская маршрутизация трактует URL: после запуска роутер читает location.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/admin/**': { ssr: false } }\n// rest of site ssr: true\n```\nАвторизованный пользователь переходит с /home на /admin/users. Какая перезагрузка происходит?",
    "options": [
      "Загрузка статического файла",
      "Полная перезагрузка документа при каждом клике",
      "Серверный рендер разметки админки в первом HTML",
      "Никакой: клиентская навигация внутри запущенного приложения"
    ],
    "correctIndex": 3,
    "explanation": "После запуска роутер меняет страницы на клиенте, поэтому навигация бесшовна: различался только рендер начального маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/me')\n</script>\n```\nВ приложении с ssr: false когда выполняется этот запрос?",
    "options": [
      "В браузере после загрузки приложения",
      "На сервере во время первого ответа",
      "Во время сборки",
      "Никогда, запросы отключены"
    ],
    "correctIndex": 0,
    "explanation": "Рендеринг только на клиенте переносит загрузку данных в браузер, поэтому контент ждёт: перед ним нет серверного рендера.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "```\nVisitor disables JavaScript on an ssr: false marketing page\n```\nЧто они увидят?",
    "options": [
      "Полный текст в равной мере",
      "Мало контента или его совсем нет",
      "Версию для печати со стилями",
      "Серверно-отрендеренный HTML"
    ],
    "correctIndex": 1,
    "explanation": "Оболочка зависит от выполнения кода, поэтому посетители без JS остаются ни с чем: Vue так и не строит дерево.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: 'static' } })\n```\nПользователь открывает /reports/2024 напрямую на этом статическом хосте с fallback. Последовательность?",
    "options": [
      "Node рендерит через SSR",
      "Отдаётся пререндеренный HTML отчёта",
      "Отдаётся оболочка, роутер рендерит отчёт после загрузки JS и данных",
      "404 от NuxtPage"
    ],
    "correctIndex": 2,
    "explanation": "Статические сборки SPA отдают одну оболочку, поэтому глубокие URL разрешаются в клиентском роутере: документ универсальный.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "```\nSearch crawler fetches an ssr: false pricing page without executing JS\n```\nКакой индексируемый контент доступен сразу?",
    "options": [
      "Полная отрендеренная таблица",
      "Весь текст тарифов",
      "Только meta из app.head, если он задан",
      "Очень мало помимо оболочки"
    ],
    "correctIndex": 3,
    "explanation": "Краулеры, пропускающие JS, видят оболочку, поэтому контент тарифов отсутствует: рендеринг так и не выполнился на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/settings\">Settings</NuxtLink>\n```\nВ режиме SPA после первой загрузки клик по этой ссылке...",
    "options": [
      "Меняет страницу на клиенте без перезагрузки документа",
      "Запрашивает новый полный HTML-документ, отрендеренный сервером",
      "Не работает: ссылкам нужен SSR",
      "Скачивает статический файл"
    ],
    "correctIndex": 0,
    "explanation": "Роутер перехватывает внутренние ссылки в обоих режимах, поэтому навигация остаётся внутри приложения: оболочка сохраняется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "```\nSlow device, ssr: false app, bundle is large\n```\nКаково вероятное первое впечатление пользователя?",
    "options": [
      "Мгновенный текст статьи",
      "Пустая или минимальная оболочка, пока скрипты загружаются и выполняются",
      "Сразу серверно-отрендеренный первый экран",
      "Никакой загрузки вообще"
    ],
    "correctIndex": 1,
    "explanation": "Контент ждёт выполнения бандла, поэтому на медленных устройствах оболочка видна дольше: рендеринг отложен на клиент.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/about', '/team'] } }\nnpx nuxi build\n```\nКакие файлы появятся после этого для этих маршрутов?",
    "options": [
      "Только JSON API",
      "Пререндеренный HTML для /about и /team в .output/public",
      "Клиентские оболочки для обоих",
      "Ничего, сборка игнорирует маршруты пререндеринга"
    ],
    "correctIndex": 1,
    "explanation": "Перечисленные маршруты генерируются во время сборки, поэтому появляются статические файлы: Nitro отрисовывает их заранее, до запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { crawlLinks: true } }\n// home links to /post-a and /post-b, no explicit routes\n```\nПосле запуска generate какие страницы будут существовать?",
    "options": [
      "Каждый возможный сегмент URL",
      "Только главная",
      "Главная плюс связанные посты, обнаруженные при обходе",
      "Только посты из карты сайта"
    ],
    "correctIndex": 2,
    "explanation": "Обход следует по ссылкам href, поэтому связанные посты генерируются: их URL встретились во время обхода.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "```ts\n// app/pages/items/[id].vue exists\n// no routes listed, no links to specific items\nnpx nuxi generate\n```\nКакие страницы элементов будут созданы?",
    "options": [
      "Один случайный элемент",
      "Все id от 1 до 1000",
      "Буквально /items/[id]",
      "Ни одной для конкретных id: значения неизвестны сборщику"
    ],
    "correctIndex": 3,
    "explanation": "Параметрам нужны конкретные значения, поэтому генерация не может придумать элементы: не было передано или обнаружено ни одного экземпляра URL.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "```\n.output/public/about/index.html\n.output/public/index.html\n```\nЗапрос к /about на статическом хостинге обслуживается...",
    "options": [
      "about/index.html",
      "Содержимое главной из index.html",
      "Ошибка 404",
      "app.vue"
    ],
    "correctIndex": 0,
    "explanation": "Индексные файлы в папках обслуживают URL каталогов, поэтому /about отображается на собственный index: хостинг придерживается этого соглашения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "```\nCMS title edited after deployment, page was prerendered\n curl shows old title\n```\nПочему?",
    "options": [
      "CDN навсегда игнорирует CMS",
      "Запечённый файл всё ещё содержит HTML времени сборки",
      "Пререндер запрашивает данные вживую при каждом запросе",
      "Заголовки существуют только на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Пререндеренный результат заморожен, поэтому изменения ждут пересборки: файл был создан раньше.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "```ts\n// /landing prerendered with payloadExtraction\n// visitor clicks NuxtLink to /pricing (also prerendered)\n```\nЧто клиент запрашивает для данных о ценах?",
    "options": [
      "Ничего, у статических сайтов нет данных",
      "Свежий SSR-рендер из Node",
      "Извлечённый файл полезной нагрузки с ценами",
      "Всегда напрямую API CMS"
    ],
    "correctIndex": 2,
    "explanation": "Файлы полезной нагрузки идут вместе с пререндеренным HTML, поэтому при переходе данные загружаются из сгенерированных файлов: сервер их не отрисовывает.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "```bash\nnpx nuxi generate\n# deploy .output/public to a plain static host\n```\nКакие запросы не нуждаются в сервере Node?",
    "options": [
      "Изменения конфигурации во время выполнения",
      "Обработчики API в server/api",
      "Логика серверного мидлвара",
      "Все сгенерированные страницы и ресурсы"
    ],
    "correctIndex": 3,
    "explanation": "Сгенерированные сайты состоят из файлов, поэтому для выдачи страниц рендерер не нужен: HTML был подготовлен при сборке.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/docs/**': { prerender: true } }\n// app remains ssr: true overall\n```\nURL документации запрашивается после сборки. Как он обслуживается?",
    "options": [
      "Из пререндеренного файла, остальные маршруты по-прежнему через SSR",
      "Отрисовывается заново при каждом запросе, как остальные",
      "Как оболочка SPA",
      "Из базы данных"
    ],
    "correctIndex": 0,
    "explanation": "Выборочный пререндеринг замораживает подходящие маршруты, поэтому документация статична, а остальное отрисовывается вживую: правила задаются для каждого маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/launch'] } }\n// /launch throws during generate\n```\nПри обработке ошибок по умолчанию каким будет результат сборки?",
    "options": [
      "Пустой файл молча попадает в сборку",
      "Ошибка сообщается, и генерация этого маршрута завершается неудачей",
      "Маршрут launch пропускается, а успех гарантирован",
      "Nuxt придумывает запасной текст"
    ],
    "correctIndex": 1,
    "explanation": "Неудачный пререндер не может дать валидный HTML, поэтому сборка сообщает об ошибке: запекание сломанной страницы выпустило бы бессмыслицу.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "```\nStatic host has no prerendered file for /missing\n```\nЧто получит посетитель?",
    "options": [
      "Всегда HTML главной страницы",
      "Серверный рендер Nuxt, придуманный хостингом",
      "Ответ, настроенный на хостинге, обычно его страница 404",
      "Ошибка JSON от API Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Статические хостинги отвечают по файлам и правилам, поэтому для отсутствующих путей отдаётся настроенный запасной вариант: их не перехватывает рендерер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ nitro: { preset: 'node-server' } })\n```\nПосле nuxi build сервер Node запускает...",
    "options": [
      ".nuxt/tsconfig.json",
      "Напрямую app/app.vue",
      ".output/server/index.mjs как точку входа сервера",
      "Только public/index.html"
    ],
    "correctIndex": 2,
    "explanation": "Пресет node-server выдаёт готовый к запуску серверный бандл, поэтому хостинг запускает эту точку входа: Nitro упаковал среду выполнения.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "```ts\n// server/middleware/auth-ctx.ts\nreturn (event) => { event.context.user = 'marta' }\n// handler reads event.context.user\n```\nЧто увидит обработчик?",
    "options": [
      "Тело запроса",
      "undefined, контекст существует только на клиенте",
      "Реактивную обёртку Vue",
      "marta, мидлвар выполнился до обработчика маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Мидлвар заполняет контекст события раньше по цепочке, поэтому обработчики его читают: оба используют один и тот же объект события.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'cloudflare-pages' }\n// handler uses Node fs.readFileSync\n```\nПочему это рискованно на таком пресете?",
    "options": [
      "В среде выполнения Edge нет API fs из Node",
      "Cloudflare запрещает обработчики",
      "fs нужен только для CSS",
      "Пресет Pages удаляет серверный код"
    ],
    "correctIndex": 0,
    "explanation": "Цели пресета ограничивают доступные API, поэтому вызовы, рассчитанные только на Node, падают: среда выполнения Workers их не предоставляет.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "```ts\n// server/plugins/timing.ts\nhook('request', (event) => { event.context.start = Date.now() })\n```\nГде выполняется код этого хука?",
    "options": [
      "В каждом компоненте страницы",
      "В сервере Nitro при входящих запросах",
      "Только в браузере",
      "Во время сборки CSS"
    ],
    "correctIndex": 1,
    "explanation": "Плагины Nitro регистрируют хуки движка, поэтому колбэк выполняется на сервере при каждом запросе: движку принадлежит обработка запросов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => '<h1>Hi</h1>')\n```\nМаршрут Nitro возвращает эту строку. Что попадёт в тело ответа?",
    "options": [
      "Массив JSON",
      "Рендер компонента Vue",
      "Сама HTML-строка в качестве тела",
      "Перенаправление"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики сериализуют возвращённые значения, поэтому строка становится телом как есть: Nitro отправляет её без изменений.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\nЧто происходит с обработчиками server/api в таком результате?",
    "options": [
      "Они отдаются как CSS",
      "Они выполняются в Node при каждом запросе",
      "Они становятся страницами Vue",
      "Долгоживущего сервера нет, маршруты API не отрисовываются по запросу"
    ],
    "correctIndex": 3,
    "explanation": "У статического результата нет сервера во время выполнения, поэтому динамическим обработчикам негде работать: развёртывание состоит только из файлов.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "```ts\n// server/routes/health.ts returns { ok: true }\n```\nКакой URL отвечает?",
    "options": [
      "/health",
      "/api/health",
      "/server/health",
      "/routes/health"
    ],
    "correctIndex": 0,
    "explanation": "server/routes отображает пути без префикса /api, поэтому health находится в корне: у этого дерева нет пространства имён.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "```ts\n// server/api/clock.get.ts returns Date.now()\n```\nДва вызова с интервалом в секунду вернут...",
    "options": [
      "Всегда метку времени сборки",
      "Разные метки времени: обработчик выполняется при каждом запросе",
      "Одно и то же пререндеренное значение, если оно не закешировано",
      "Ошибку: GET не поддерживается"
    ],
    "correctIndex": 1,
    "explanation": "Живые обработчики выполняются при каждом запросе, поэтому значения времени меняются: функция снова запускается на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "caching"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/status'] } }\n// rest of app is a normal SSR server\n```\nЗапрос /status после сборки...",
    "options": [
      "Вернёт 404, потому что серверы не выполняют пререндеринг",
      "Отрисует заново, как любой маршрут",
      "Отдаст запечённый файл, остальные маршруты по-прежнему отрисовываются вживую",
      "Запустит оболочку SPA"
    ],
    "correctIndex": 2,
    "explanation": "Пререндеренные маршруты становятся файлами внутри работающего сервера, поэтому /status быстр, а остальные остаются динамическими: правила выборочны.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "```ts\n// server/utils/log.ts exports logRequest\n// server/api/a.ts and b.ts call it\n```\nПочему этот помощник доступен без импорта в каждом обработчике?",
    "options": [
      "Псевдонимы CSS разрешают функции",
      "Vue регистрирует серверные файлы",
      "Страницы импортируют обработчики",
      "Nitro автоматически импортирует серверные утилиты в обработчики"
    ],
    "correctIndex": 3,
    "explanation": "Серверные утилиты сканируются для обработчиков, поэтому обе конечные точки видят помощник: Nitro регистрирует эту папку.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "auto-imports"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "```\nserver/api/users/[id].delete.ts\n```\nКлиент отправляет DELETE /api/users/9. Какой обработчик выполнится?",
    "options": [
      "Никакой: удалениям нужны страницы",
      "Компонент страницы",
      "Только серверный мидлвар как конечная точка",
      "Обработчик .delete с id 9"
    ],
    "correctIndex": 3,
    "explanation": "Метод вместе с параметром в имени файла соответствует запросу, поэтому id читается из сегмента: маршрутизация привязывает его.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "```\nserver/api/docs/[...slug].get.ts returns getRouterParam(event, 'slug')\nGET /api/docs/guide/install\n```\nЧто будет возвращено?",
    "options": [
      "Оставшиеся сегменты пути для guide/install",
      "Только guide",
      "install как число",
      "Всегда 404"
    ],
    "correctIndex": 0,
    "explanation": "Универсальный маршрут захватывает остаток, поэтому вложенные сегменты приходят вместе: подстановочный знак охватывает слэши.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "```\nserver/routes/sitemap.xml.ts sets Content-Type application/xml\nGET /sitemap.xml\n```\nЧто получит клиент?",
    "options": [
      "JSON по пути /api",
      "Тело XML с типом содержимого XML по корневому пути",
      "Страницу Vue",
      "Двоичное изображение"
    ],
    "correctIndex": 1,
    "explanation": "server/routes отображается в корень, а явно заданный тип помечает полезную нагрузку: обработчики управляют заголовками ответа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "```\nserver/api/reports/monthly.get.ts\n```\nКакой URL обслуживает этот файл?",
    "options": [
      "/monthly",
      "/reports/monthly",
      "/api/reports/monthly",
      "/api/monthly/reports"
    ],
    "correctIndex": 2,
    "explanation": "Вложенные папки api продолжают префикс /api, поэтому monthly находится под reports: дерево повторяет путь.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "```ts\n// server/api/region.ts\nexport default defineEventHandler(() => ({ region: 'eu' }))\n```\nGET /api/region отвечает при запросе через curl. Тело...",
    "options": [
      "Всегда пустое",
      "Отрисованный HTML",
      "Перенаправление",
      "JSON { \"region\": \"eu\" }"
    ],
    "correctIndex": 3,
    "explanation": "Возвращённые объекты сериализуются в JSON, поэтому API отвечает данными: Nitro так обрабатывает простые объекты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "```\nserver/api/shop/[[category]].get.ts\nGET /api/shop\n```\nЧему равен параметр category?",
    "options": [
      "Отсутствует/undefined: сегмент необязателен",
      "'shop'",
      "Ошибка пустого совпадения маршрута",
      "Весь URL"
    ],
    "correctIndex": 0,
    "explanation": "Двойные скобки допускают пропуск, поэтому базовый путь совпадает и без category: сегмент необязателен.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "```ts\n// server/middleware/trace.ts sets event.context.traceId\n// server/api/ping.ts returns { trace: event.context.traceId }\n```\nGET /api/ping вернёт...",
    "options": [
      "Всегда undefined: контекст не разделяется",
      "Идентификатор trace, заданный мидлваром для этого запроса",
      "Клиентские куки",
      "Путь к файлу мидлвара"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар и обработчик используют одно событие, поэтому значение передаётся дальше: контекст хранится отдельно для каждого запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "```\nserver/routes/robots.txt.ts returns plain text\n```\nGET /robots.txt получит...",
    "options": [
      "Рендер компонента страницы",
      "JSON с ключом robots",
      "Тело в виде обычного текста от обработчика корневого маршрута",
      "404, потому что txt не является маршрутом"
    ],
    "correctIndex": 2,
    "explanation": "Корневые серверные маршруты могут имитировать статические файлы, поэтому тело обработчика отдаётся по этому пути: маршрутизация его сопоставляет.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "```ts\n// server/api/items/[id].put.ts reads body and returns updated id\nPUT /api/items/4 { \"name\": \"rope\" }\n```\nКакой файл его обработал?",
    "options": [
      "server/middleware",
      "items/[id].get.ts",
      "Страница в app/pages",
      "items/[id].put.ts в server/api"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс метода выбирает обработчик, поэтому PUT соответствует файлу .put: маршрутизация учитывает метод.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setHeader(event, 'Content-Type', 'text/plain')\n  return 'ok'\n})\n```\nВ server/routes/ping.ts запрос GET /ping даёт...",
    "options": [
      "Тело ok с типом text/plain",
      "JSON { ok: true }",
      "Страница ошибки HTML",
      "Ничего: строки недопустимы"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики управляют заголовками и телом, поэтому явный тип помечает возвращённую строку: Nitro отправляет и то и другое как задано.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "```ts\nexport default defineCachedEventHandler(() => ({ n: ++counter }), { maxAge: 30 })\n```\nЗапросы при t=0, t=10, t=31 получают значения n...",
    "options": [
      "1, 1, 2: после истечения срока значение пересчитывается",
      "1, 2, 3 на каждый запрос",
      "1, 1, 1 навсегда",
      "0, 0, 0: пустой результат из кеша"
    ],
    "correctIndex": 0,
    "explanation": "В пределах TTL хранилище отдаёт сохранённое значение, а после истечения срока тело выполняется снова: maxAge прошёл.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => ({ v: 'new' }), { maxAge: 10, swr: true })\n// underlying source flipped to 'newer' at t=5\n```\nЗапрос при t=12 (срок только что истёк, swr) получает...",
    "options": [
      "'newer' с блокировкой, устаревшее не допускается",
      "Устаревшее 'new', пока идёт перегенерация; следующий запрос увидит 'newer'",
      "Ошибку",
      "Значение на момент сборки"
    ],
    "correctIndex": 1,
    "explanation": "SWR отдаёт устаревшее значение при истечении срока, поэтому t=12 запускает обновление без ожидания: ревалидация выполняется в фоне.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/menu': { swr: 300 } }\n```\nДвадцать посетителей обратились к /api/menu за пять минут. Сколько раз выполнится обработчик?",
    "options": [
      "Триста",
      "Двадцать: кеш у каждого посетителя свой",
      "Примерно один раз на окно 300 с, в остальных случаях отдаётся сохранённое",
      "Ноль: SWR отключает обработчики"
    ],
    "correctIndex": 2,
    "explanation": "SWR с ключом по URL отдаёт сохранённое значение внутри окна, поэтому число выполнений резко падает: первый ответ заполняет кеш.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "```ts\n// cached handler returns session-specific greeting by URL only\n/day endpoint cached 600s\n```\nДва пользователя запрашивают в пределах окна. В чём риск?",
    "options": [
      "Обработчики не умеют читать сессии",
      "Риска нет: для этого обработчика ключи кеша по умолчанию учитывают куки",
      "Куки истекают мгновенно",
      "Второй пользователь может получить приветствие первого"
    ],
    "correctIndex": 3,
    "explanation": "Общий кеш по URL игнорирует личность, если ключ не задан иначе, поэтому персональные данные утекают: сохранённое значение отдаётся по URL, а не по пользователю.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(handler, { maxAge: 60, staleMaxAge: 600, swr: true })\n```\nПри t=120, после окна свежести, но внутри staleMaxAge, запрос получает...",
    "options": [
      "Устаревшие данные, пока идёт ревалидация",
      "Только принудительный синхронный пересчёт",
      "Ошибку 504",
      "Ничего: окно устаревших данных относится к куки"
    ],
    "correctIndex": 0,
    "explanation": "staleMaxAge продлевает отдачу устаревших данных за пределы свежести, поэтому t=120 отдаёт старые данные: SWR по-прежнему разрешён.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "```ts\n// upstream price changes every second\nrouteRules swr: 3600 on /api/prices\n```\nКакая проблема станет заметна пользователю?",
    "options": [
      "Цены всё равно обновляются на каждый запрос",
      "Цены могут отставать до часа",
      "Маршрут ломается",
      "Кеш удаляет сам себя"
    ],
    "correctIndex": 1,
    "explanation": "Большой TTL замораживает сохранённые значения, поэтому быстро меняющиеся данные выглядят устаревшими: пересчёт ждёт истечения срока.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => ({ t: Date.now() }))\n// same route under routeRules { swr: 60 }\n```\nДва запроса с интервалом 5 с возвращают метки времени...",
    "options": [
      "Обе нулевые",
      "Разные: обработчик выполняется всегда",
      "Одинаковые: второй ответ взят из кеша",
      "Один из них — ошибка"
    ],
    "correctIndex": 2,
    "explanation": "SWR отдаёт сохранённое тело, поэтому время внутри окна не меняется: обработчик повторно не выполнялся.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "```\nA prerendered /about page was generated Monday.\nA normal SSR /api/clock route has swr: 60.\n```\nВ пятницу что отображает контент понедельника?",
    "options": [
      "Часы: SWR замораживает сборки",
      "Оба заморожены с понедельника",
      "Ни то ни другое: файлы обновляются вживую",
      "/about: это замороженный файл; часы обновляются по окну кеша"
    ],
    "correctIndex": 3,
    "explanation": "Файлы пререндера сохраняются до пересборки, а записи SWR истекают во время работы: только первые являются результатом сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => expensiveReport(), { maxAge: 120 })\n```\nВсплеск трафика приходится на первые две минуты. Что будет с expensiveReport?",
    "options": [
      "Выполнится один раз, всплеск обслужат сохранённые ответы",
      "Выполняется на каждый запрос, несмотря на кеш",
      "Выполняется в каждом браузере",
      "Не выполняется после деплоя"
    ],
    "correctIndex": 0,
    "explanation": "Отдача из TTL-кеша поглощает всплески, поэтому дорогое тело выполняется один раз на окно: на повторные запросы отвечает хранилище.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { swr: 60 } }\n// POST /api/orders handler creates an order\n```\nПочему создание заказа не должно полагаться на это правило кеширования?",
    "options": [
      "Маршруты POST не могут существовать",
      "Изменяющие операции должны выполняться на каждый запрос, а кеширование рассчитано на безопасную повторную отдачу GET",
      "SWR шифрует заказы",
      "Кеш делает POST статическими"
    ],
    "correctIndex": 1,
    "explanation": "Повторная отдача из кеша пропустила бы побочные эффекты, поэтому записи нуждаются в некешируемых обработчиках: каждый POST должен выполняться.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "```ts\n// pages A and B prerendered, extraction on\n// A uses useFetch('menu', ...), B does not\n```\nПри переходе из A в B в браузере данные B берутся из...",
    "options": [
      "Живого SSR-рендера",
      "Файла данных B, сгенерированного при сборке",
      "Переиспользованных данных страницы A",
      "Запроса к базе данных из браузера"
    ],
    "correctIndex": 1,
    "explanation": "У каждой пререндеренной цели свои данные, поэтому при навигации загружается этот файл: данные были встроены рядом с HTML.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/menu', { key: 'menu' })\n```\nПосле гидратации SSR откуда берутся данные?",
    "options": [
      "Из локального хранилища",
      "Всегда из второго идентичного запроса с клиента",
      "Из сериализованной записи данных для ключа menu",
      "Из пользовательского свойства CSS"
    ],
    "correctIndex": 2,
    "explanation": "Поиск данных по ключу даёт результат сервера, поэтому гидратация переиспользует его: запрос был сериализован.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "```\n/pricing prerendered without extraction\n/shared nav data is sizeable\n```\nВ чём цена на каждой пререндеренной странице?",
    "options": [
      "Данные превращаются в CSS",
      "Ничего: HTML не содержит данных",
      "Маршруты не могут пререндериться",
      "Общие данные повторно встраиваются в каждый HTML-файл"
    ],
    "correctIndex": 3,
    "explanation": "Встроенная сериализация копирует данные в каждый файл, поэтому и существует извлечение: иначе статические страницы дублировали бы их.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "```ts\n// live SSR route /search, not prerendered\n// user navigates client-side from a prerendered page\n```\nКак /search получает данные?",
    "options": [
      "Через новый запрос к серверу или данным в момент навигации",
      "Из заранее собранного файла данных",
      "Из данных предыдущей страницы",
      "Он не может переходить на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "У непререндеренных маршрутов нет файлов, поэтому при навигации приходится запрашивать данные вживую: сгенерированных данных не существует.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "```ts\n// page calls useAsyncData('ferries', ...)\n// payload key renamed to 'boats' in code only\n```\nС устаревшими пререндеренными данными гидратация может...",
    "options": [
      "Найти их независимо от ключей",
      "Не найти сохранённую запись ferries при новом поиске",
      "Автоматически переименовать ключи данных",
      "Всегда полностью игнорировать данные"
    ],
    "correctIndex": 1,
    "explanation": "Поиск идёт по ключу, поэтому переименование ломает совпадение: сериализованные результаты индексируются по исходным именам.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "```\nStatic host serves /guide/index.html and its payload file\n```\nПереход на /guide/next требует данные next. Клиент запрашивает...",
    "options": [
      "Снова HTML-страницу guide",
      "Эндпоинт SSR на Node",
      "Файл данных страницы next, затем рендер без сервера",
      "Подписку через WebSocket"
    ],
    "correctIndex": 2,
    "explanation": "Навигация по пререндеренным страницам сочетает HTML с файлами данных, поэтому клиент получает данные как файл: генерация уже подготовила их.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "```ts\n// two useFetch calls keys 'a' and 'b' on one SSR page\n```\nЧто содержат данные после рендера?",
    "options": [
      "Ничего до клика",
      "Только последний запрос",
      "Только CSS",
      "Записи для результатов и a, и b"
    ],
    "correctIndex": 3,
    "explanation": "Каждый универсальный запрос сериализуется под своим ключом, поэтому данные собирают все результаты: гидратации могут понадобиться все.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "```ts\nuseFetch('/api/x', { server: false })\n```\nНа SSR-странице что содержат первоначальные данные для этого ключа?",
    "options": [
      "Нет результата сервера: запрос выполняется на клиенте после загрузки",
      "Результат API с сервера",
      "Пререндеренный файл",
      "HTML страницы"
    ],
    "correctIndex": 0,
    "explanation": "server:false пропускает выполнение при SSR, поэтому для этого ключа ничего не сериализуется: клиент запрашивает позже.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "```ts\nexperimental: { payloadExtraction: true }\n// pages prerendered in a normal build\n```\nГде находятся полученные результаты после сборки?",
    "options": [
      "Только в памяти браузера",
      "В отдельных файлах данных рядом с HTML",
      "Только в хранилище Nitro во время работы",
      "Внутри бандла CSS"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение записывает данные рядом с разметкой, поэтому статическая навигация может их загрузить: файлы сохраняются после сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "```vue\n<!-- page reads useState('cart') set during SSR -->\n```\nПосле гидратации значение корзины берётся из...",
    "options": [
      "Куки автоматически",
      "Повторного запуска серверного инициализатора в браузере",
      "Сериализованного состояния в данных",
      "Всегда нового вызова API"
    ],
    "correctIndex": 2,
    "explanation": "Состояние сериализуется вместе с данными, поэтому клиент принимает значение сервера: ключи useState связывают два рендера.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-state"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue -->\n<template><section>Users shell <NuxtPage /></section></template>\n<!-- app/pages/users/profile.vue -->\n```\nПри посещении /users/profile отображается...",
    "options": [
      "404: для вложенности нужна настройка",
      "Только profile без оболочки",
      "Оболочка users с profile внутри её слота",
      "users.vue дважды"
    ],
    "correctIndex": 2,
    "explanation": "Записи родителя и потомка вкладываются, поэтому дочерняя страница рендерится в слоте родителя: NuxtPage там принимает совпавшие дочерние страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue without NuxtPage -->\n<!-- app/pages/users/profile.vue exists -->\n```\nПри посещении /users/profile показывается...",
    "options": [
      "Всегда страница ошибки",
      "Страница profile автоматически заменяет родителя",
      "Оба накладываются Nuxt",
      "Содержимое родителя: дочерней странице некуда рендериться, нет слота"
    ],
    "correctIndex": 3,
    "explanation": "Дочернему маршруту нужен слот родителя, поэтому без NuxtPage ему негде появиться: вложенность задаётся шаблоном.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "```vue\n<NuxtPage :page-key=\"(route) => route.fullPath\" />\n<!-- navigating /items/1 to /items/2 -->\n```\nЧто происходит с компонентом страницы?",
    "options": [
      "Он монтируется заново для нового полного пути",
      "Он переиспользует состояние setup от страницы /items/1",
      "Он пререндерится",
      "Маршрутизация отключена"
    ],
    "correctIndex": 0,
    "explanation": "Ключ по полному пути делает каждый URL новым экземпляром, поэтому setup выполняется заново: идентичность Vue следует за ключом.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/[[tab]].vue -->\n```\nПри посещении / (без сегмента) эта страница рендерится с tab...",
    "options": [
      "Как строку \"index\"",
      "Как undefined или отсутствующий: сегмент необязателен",
      "Как 404",
      "Всегда как пустой массив"
    ],
    "correctIndex": 1,
    "explanation": "Необязательные параметры допускают отсутствие, поэтому корень соответствует этой странице без значения tab: сегмент можно опустить.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ alias: ['/home', '/start'] })\n// on app/pages/index.vue\n```\nПри посещении /start отображается...",
    "options": [
      "404",
      "Цепочка перенаправлений на /, заблокированная Nuxt",
      "Страница index: URL-псевдонимы используют тот же маршрут",
      "Страница ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Псевдонимы — это альтернативные совпадения для одной записи, поэтому /start рендерит index: роутер разрешает его в ту же страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "```\napp/pages/docs/[...slug].vue\nGET /docs/a/b/c\n```\nroute.params.slug равно...",
    "options": [
      "Числу 3",
      "Только a",
      "Только c",
      "Сегменты a, b, c, собранные универсальным сегментом"
    ],
    "correctIndex": 3,
    "explanation": "Параметры универсального сегмента собирают остаток, поэтому вложенные пути docs приходят вместе: подстановочный знак охватывает сегменты.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/index.vue -->\n<script setup>definePageMeta({ layout: 'bare' })</script>\n```\nНет импорта definePageMeta. Почему это компилируется?",
    "options": [
      "Это макрос компилятора Nuxt, преобразуемый при сборке",
      "Vue импортирует все макросы глобально",
      "Его предоставляет движок шаблонов",
      "Это функция CSS"
    ],
    "correctIndex": 0,
    "explanation": "Макросы метаданных страницы — это преобразования фреймворка, поэтому вызов переписывается Nuxt: импорт во время выполнения не нужен.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "```\nNo app/pages file matches /no-such-thing\n```\nПосетитель получает...",
    "options": [
      "Содержимое главной страницы без предупреждения",
      "Поток ошибки 404 или страницу 404",
      "Пустой макет с гарантированным статусом 200",
      "Сгенерированный маршрут"
    ],
    "correctIndex": 1,
    "explanation": "У несовпавших путей нет записи страницы, поэтому срабатывает обработка ошибок: маршрутизация не нашла что рендерить.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/products/[id].vue setup reads param once -->\n<!-- navigate /products/1 -> /products/2 same component -->\n```\nБез изменения page-key setup...",
    "options": [
      "Отключается при навигации на клиенте",
      "Полностью выполняется заново при каждом изменении параметра",
      "Не выполняется заново, но реактивные параметры маршрута обновляются",
      "Выполняется только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Vue Router переиспользует экземпляр при навигации по той же записи, поэтому одноразовый setup читает устаревшие значения, если они не реактивны: идентичность сохраняется.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/account.vue -->\n<template><main>Account <NuxtPage /></main></template>\n<!-- no account/ children -->\n```\nПри посещении /account показывается...",
    "options": [
      "Ничего: страницам нужны дочерние",
      "Ошибка 404 для дочерней",
      "Макет по умолчанию, вложенный дважды",
      "Оболочка account с пустым слотом"
    ],
    "correctIndex": 3,
    "explanation": "Родительский маршрут совпадает сам по себе, поэтому рендерится его собственный шаблон, а пустой слот ждёт дочернюю страницу: ни одна не совпала.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "```vue\n<!-- app/layouts/default.vue -->\n<template><header>Nav</header><slot /><footer>Foot</footer></template>\n<!-- app/pages/about.vue, no meta -->\n```\nПри посещении /about отображается...",
    "options": [
      "Ошибка: макетам нужен meta",
      "Только содержимое about",
      "Только футер",
      "Шапка Nav, содержимое about в слоте, затем футер"
    ],
    "correctIndex": 3,
    "explanation": "Макет по умолчанию оборачивает страницы без настройки, поэтому его слот размещает страницу между шапкой и футером.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```vue\n<!-- layouts/default.vue counter in setup -->\n<!-- navigate /a -> /b, both use default -->\n```\nСчётчик макета после навигации...",
    "options": [
      "Сохраняется, экземпляр макета переиспользуется",
      "Сбрасывается в ноль на каждой странице",
      "Становится заголовком страницы",
      "Хранится в куки"
    ],
    "correctIndex": 0,
    "explanation": "Соседние страницы используют общий смонтированный макет, поэтому локальное состояние сохраняется: Vue не перемонтирует тот же макет.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "```vue\n<NuxtLayout :key=\"route.fullPath\">\n  <NuxtPage />\n</NuxtLayout>\n```\nЧто делает переход с /a на /b с макетом?",
    "options": [
      "Ничего, ключи на макетах игнорируются",
      "Перемонтирует его при каждом полном пути благодаря ключу",
      "Удаляет маршрутизатор",
      "Переключается на error.vue"
    ],
    "correctIndex": 1,
    "explanation": "Смена ключа пересоздаёт экземпляры, поэтому setup макета выполняется заново для каждого пути: идентичность привязана к ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "```\napp/layouts/admin-panel.vue\ndefinePageMeta({ layout: 'adminPanel' })\n```\nКакой макет оборачивает страницу?",
    "options": [
      "Вместо него default.vue",
      "Никакой: имена должны совпадать точно, в нижнем регистре",
      "admin-panel.vue: kebab-имя файла соответствует adminPanel",
      "Серверный маршрут"
    ],
    "correctIndex": 2,
    "explanation": "Нормализация имён файлов преобразует kebab в camel, поэтому adminPanel выбирает этот файл: имена макетов — производные идентификаторы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue has its own full markup, no NuxtLayout -->\n```\nПочему отсутствие макета там безопаснее?",
    "options": [
      "SSR снимает макеты только при ошибках",
      "Страницы ошибок не могут использовать слоты",
      "Макеты запрещают props ошибки",
      "Макет по умолчанию может быть тем самым компонентом, который выбросил ошибку"
    ],
    "correctIndex": 3,
    "explanation": "Отказ от возможно сломанной оболочки предотвращает каскадный сбой, поэтому error.vue остаётся автономным: макет под подозрением.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "```vue\n<!-- checkout.vue definePageMeta({ layout: false }) -->\n<!-- layouts/default.vue exists -->\n```\nЧто оборачивает checkout?",
    "options": [
      "Ничего: значение false для layout полностью отключает обёртку",
      "Всё равно default.vue",
      "error.vue",
      "app.vue как запись макета"
    ],
    "correctIndex": 0,
    "explanation": "Значение false означает отсутствие макета, поэтому страница рендерится без обёртки: макет можно отключить для каждой страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "```vue\n<!-- layouts/bare.vue: <main><slot /></main> -->\n<!-- login.vue definePageMeta({ layout: 'bare' }) -->\n```\nСтруктура страницы login такова...",
    "options": [
      "Шапка по умолчанию плюс login",
      "Пустая обёртка main вокруг содержимого login",
      "login вообще без обёртки",
      "Страница ошибки"
    ],
    "correctIndex": 1,
    "explanation": "Выбор именованного макета заменяет оболочку по умолчанию, поэтому bare оборачивает страницу: так указано в meta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "```vue\n<!-- app/app.vue has no NuxtLayout, only NuxtPage -->\n<!-- layouts/default.vue exists -->\n```\nПолучают ли страницы макет по умолчанию?",
    "options": [
      "Только в продакшене",
      "Да, макеты применяются автоматически",
      "Нет: чтобы отрисовать макет, нужен NuxtLayout",
      "Только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "NuxtLayout — это точка вывода макетов, поэтому без него нет слота для страниц: обёртка отсутствует.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "```vue\n<!-- layouts/docs.vue fetches nav in setup -->\n<!-- two docs pages share it, client navigation -->\n```\nСколько раз загружается nav за навигацию?",
    "options": [
      "Дважды на каждый клик",
      "Всегда один раз на страницу",
      "Никогда: макеты не умеют делать fetch",
      "Один раз: макет сохраняется, и fetch не повторяется на каждой странице"
    ],
    "correctIndex": 3,
    "explanation": "Постоянный макет выполняет setup один раз, поэтому при навигации используется уже загруженный nav: экземпляр остаётся смонтированным.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "composables"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "```vue\n<template><div><aside>Side</aside><slot /></div></template>\n<!-- page content -->\n```\nГде в этом макете появляется содержимое страницы?",
    "options": [
      "После aside, на месте слота",
      "Всегда перед aside",
      "Внутри элемента aside",
      "Как отдельный маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Положение слота определяет размещение, поэтому содержимое попадает туда, где стоит слот: макеты — обычные компоненты-обёртки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Map.client.vue uses window.L -->\n<template><div ref=\"el\" /></template>\n```\nНа SSR-странице поддерево карты изначально...",
    "options": [
      "Отсутствует или является заглушкой до монтирования на клиенте, поэтому window не используется на сервере",
      "Полностью рендерится на сервере",
      "Выбрасывает ошибку, потому что client-файлы запрещены",
      "Становится статическим HTML"
    ],
    "correctIndex": 0,
    "explanation": "Суффикс .client откладывает рендеринг до браузера, поэтому SSR не трогает код с window: на сервере его нет.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Price.server.vue pure formatting -->\n```\nНа гидрированной странице этот компонент...",
    "options": [
      "Гидрируется с обработчиками кликов",
      "Рендерит HTML только на сервере, без клиентского экземпляра",
      "Выполняет код с window",
      "Нуждается в префиксе Lazy"
    ],
    "correctIndex": 1,
    "explanation": "Суффикс .server означает негидрируемый вывод, поэтому интерактивности нет: клиент никогда не создаёт экземпляр.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "```ts\ncomponents: [{ path: '~/components/ui', prefix: 'Ui', pathPrefix: false }]\n// ui/Button.vue\n```\nТег в шаблоне...",
    "options": [
      "Только <Button />",
      "<UiUiButton />",
      "<UiButton /> благодаря явному префиксу без пути папки",
      "Маршрут /ui/Button"
    ],
    "correctIndex": 2,
    "explanation": "Явный префикс и отключённый pathPrefix дают UiButton, поэтому имя папки не добавляется: правило именования управляет формированием имени.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "```vue\n<template><app-button label=\"Save\" /></template>\n<!-- app/components/AppButton.vue -->\n```\nРазрешится ли это?",
    "options": [
      "Компонент загружается лениво",
      "Нет, шаблоны требуют только PascalCase",
      "Это всегда становится обычным HTML-элементом",
      "Да, kebab-тег соответствует компоненту в PascalCase"
    ],
    "correctIndex": 3,
    "explanation": "Vue сопоставляет варианты регистра, поэтому kebab-тег находит зарегистрированный компонент: имена в Nuxt нормализуются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "```vue\n<button @click=\"show = true\">Open</button>\n<LazyReportPanel v-if=\"show\" />\n```\nКогда загружается чанк ReportPanel?",
    "options": [
      "Когда show впервые становится true и компонент рендерится",
      "Всегда при начальной загрузке страницы",
      "Никогда: Lazy означает неиспользуемый",
      "Только во время пререндера"
    ],
    "correctIndex": 0,
    "explanation": "Ленивые компоненты загружаются при первом рендеринге, поэтому условие откладывает загрузку: поддерево монтируется по требованию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "```vue\n<!-- components/forms/EmailField.vue and components/EmailField.vue both exist -->\n<template><EmailField /></template>\n```\nКакая возникает неоднозначность?",
    "options": [
      "Маршруты конфликтуют",
      "Два кандидата на одно имя: разрешение может выдать предупреждение или выбрать по приоритету",
      "Свойства (props) объединяются автоматически",
      "SSR дублирует тег"
    ],
    "correctIndex": 1,
    "explanation": "Одинаковые производные имена конфликтуют, поэтому один тег не может однозначно привязаться: на него претендуют оба файла.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "```ts\n// nuxt.config components dirs includes ~/shared-ui global\n// shared-ui/Badge.vue used by a page with no import\n```\nПочему Badge там разрешается?",
    "options": [
      "Страницы неявно импортируют все компоненты",
      "Сканируется каждая папка в репозитории",
      "Настроенная папка сканируется и регистрируется",
      "Серверные utils регистрируют компоненты"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательские папки расширяют сканирование, поэтому Badge известен: конфигурация указала Nuxt, где лежат компоненты.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "```vue\n<!-- wrapper with <slot name=\"header\" /> -->\n<template><TimesCard><template #header>Times</template></TimesCard></template>\n```\nГде появляется \"Times\"?",
    "options": [
      "В слоте footer",
      "Как заголовок маршрута",
      "Только в CSS",
      "На месте слота header обёртки"
    ],
    "correctIndex": 3,
    "explanation": "Именованные слоты направляют содержимое родителя в точки вывода, поэтому разметка header попадает на это место: дочерний компонент рендерит её там.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "```vue\n<!-- app/components/ui/Button.vue, default pathPrefix -->\n<template><UiButton /></template>\n```\nПравильно ли UiButton?",
    "options": [
      "Да, папка ui добавляет префикс к Button в производном имени",
      "Нет, работает только Button",
      "Всегда нужен явный импорт",
      "Это становится серверным маршрутом"
    ],
    "correctIndex": 0,
    "explanation": "Имена подпапок становятся префиксами компонентов, поэтому ui/Button даёт UiButton: при формировании имени сегменты пути склеиваются.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "```vue\n<LazyChart v-if=\"opened\" />\n<!-- button sets opened=true -->\n```\nЧто даёт первый клик для сети?",
    "options": [
      "Chart уже был загружен при загрузке",
      "Загружается чанк Chart, затем монтируется график",
      "Ничего не загружается: Lazy работает только в SSR",
      "Происходит полная перезагрузка страницы"
    ],
    "correctIndex": 1,
    "explanation": "Условный ленивый рендеринг запускает загрузку по требованию, поэтому клик оплачивает стоимость загрузки: монтирование ждало.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "```ts\n// app/composables/useTotals.ts\nexport function useTotals() { const t = ref(0); return { t } }\nexport function formatTotal(n) { /* ... */ }\n```\nСтраница вызывает formatTotal(3) без импорта. Почему?",
    "options": [
      "Регистрируются только экспорты, начинающиеся с use",
      "Все экспорты из файлов composables импортируются автоматически",
      "formatTotal становится компонентом",
      "Это встроенная функция Vue"
    ],
    "correctIndex": 1,
    "explanation": "Сканирование индексирует каждый именованный экспорт, поэтому вспомогательные функции разрешаются: регистрация не ограничена именами с use.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "```ts\nfunction useBad() {\n  setTimeout(() => onMounted(() => {}), 100)\n}\n```\nПочему регистрация onMounted внутри setTimeout ненадёжна?",
    "options": [
      "Nuxt не нужен экземпляр",
      "Таймауты запрещены",
      "Контекст жизненного цикла теряется, когда асинхронность нарушает синхронность setup",
      "Хуки выполняются на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Хуки должны регистрироваться синхронно во время setup, поэтому отложенная регистрация теряет экземпляр: контекст уже завершён.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "```ts\nconst state = reactive({ count: 0 })\nconst { count } = useCounter(state) // returns destructured count\n```\nУвеличение state.count не обновляет деструктурированный count, потому что...",
    "options": [
      "Счётчики — это серверное состояние",
      "Реактивные объекты замораживаются",
      "Vue запрещает деструктуризацию",
      "Обычная деструктуризация копирует примитивное значение"
    ],
    "correctIndex": 3,
    "explanation": "Деструктуризация реактивного объекта берёт снимок значения, поэтому последующие изменения не видны: привязка отсоединена.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "```ts\nconst { total } = useCart() // useCart returns { total: ref } via toRefs-safe object\n```\nШаблон показывает устаревший total после добавления товара. Вероятная причина?",
    "options": [
      "При деструктуризации ref потерялась его реактивная связь в скрипте",
      "Состояние корзины сбрасывается при каждом рендеринге",
      "Шаблоны не умеют читать ref",
      "SSR сериализовал устаревшие данные"
    ],
    "correctIndex": 0,
    "explanation": "Потеря объекта ref ломает отслеживание, поэтому отображение замирает: обновления пишут в другой объект.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "```ts\nasync function load() {\n  await someDelay()\n  return useFetch('/api/x') // after await, in an event handler\n}\n```\nПочему здесь может быть недоступен контекст Nuxt?",
    "options": [
      "useFetch работает только на клиенте",
      "Контекст экземпляра Nuxt не переживает произвольные асинхронные границы",
      "Обработчики не умеют делать fetch",
      "await очищает ref"
    ],
    "correctIndex": 1,
    "explanation": "Контекст асинхронно-локальный во время setup, поэтому вызовы после await могут его потерять: экземпляр не передаётся неявно.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-fetch"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "```ts\n// app/utils/useTheme.ts not registered in imports.dirs\nconst t = useTheme()\n```\nЧто произойдёт без регистрации?",
    "options": [
      "Это станет компонентом",
      "utils всегда импортируются автоматически",
      "useTheme не определён, пока папка не просканирована или нет импорта",
      "NuxtPage его предоставляет"
    ],
    "correctIndex": 2,
    "explanation": "Регистрируются только просканированные папки, поэтому utils вне них невидимы: автоимпорт зависит от расположения.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "```ts\n// composable caches last user in module variable\nlet cachedUser = null\n```\nДва SSR-запроса на одном сервере могут...",
    "options": [
      "Отключить setup",
      "Автоматически изолироваться по запросам",
      "Всегда безопасно сериализоваться",
      "Увидеть закэшированного пользователя из другого запроса, то есть утечку между запросами"
    ],
    "correctIndex": 3,
    "explanation": "Область модуля на сервере глобальна для процесса, поэтому конкурентные запросы делят её: для изоляции нужно состояние на запрос.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-state",
      "security"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "```ts\nconst url = useRequestURL()\n// SSR page builds canonical link\n```\nПочему здесь это лучше, чем location.origin?",
    "options": [
      "В SSR нет location, но URL запроса доступен",
      "location работает на серверах",
      "URL-адреса — это куки",
      "SSR запрещает строки"
    ],
    "correctIndex": 0,
    "explanation": "При рендеринге на сервере нет браузерных глобальных объектов, поэтому origin берётся из объекта запроса: Nuxt явно его предоставляет.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/report')\n</script>\n```\nawait на верхнем уровне в setup при SSR означает, что первый HTML...",
    "options": [
      "Мгновенно показывает заглушку без данных",
      "Ждёт отчёт, поэтому содержимое уже в первом ответе",
      "Пропускает fetch на сервере",
      "Рендерится только после клика"
    ],
    "correctIndex": 1,
    "explanation": "Ожидаемый setup приостанавливает рендеринг, поэтому SSR завершается после прихода данных: компонент не может завершиться без них.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr",
      "use-fetch"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "```ts\nexport function useWindowWidth() {\n  const w = ref(0)\n  if (import.meta.client) { onMounted(() => w.value = window.innerWidth) }\n  return w\n}\n```\nПервый рендер SSR показывает ширину...",
    "options": [
      "Страницу ошибки",
      "Реальную ширину с сервера",
      "0, затем обновление после монтирования на клиенте",
      "Область просмотра монитора сервера"
    ],
    "correctIndex": 2,
    "explanation": "Присваивание только на клиенте ждёт монтирования, поэтому начальный рендер использует значение по умолчанию: на сервере нет window.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "```ts\n// app/plugins/analytics.ts (universal)\nconsole.log('analytics ready')\n```\nПри первой загрузке с серверным рендерингом сколько раз запишется лог?",
    "options": [
      "Один раз, только на сервере",
      "Один раз, только в браузере",
      "Дважды: сначала запуск плагина на сервере, затем на клиенте",
      "Никогда, универсальные плагины пропускаются"
    ],
    "correctIndex": 2,
    "explanation": "Универсальные плагины выполняются в обоих экземплярах приложения, поэтому логи дублируются на границе: сервер и клиент запускают плагины каждый в своём экземпляре.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'theme', parallel: true,\n  async setup() { /* fetch remote theme */ }\n})\n// page reads $theme in setup\n```\nЧто может задержать монтирование при parallel и ожидаемом удалённом запросе?",
    "options": [
      "Сервер повторяет попытку автоматически",
      "Ничего, parallel пропускает setup",
      "Монтирование задерживает только CSS",
      "setup страницы ждёт цепочку промисов асинхронного плагина"
    ],
    "correctIndex": 3,
    "explanation": "Опция parallel разрешает параллельность, но монтирование всё равно ждёт завершения, поэтому медленный запрос может задерживать страницы: плагины завершаются до рендеринга.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'reports', dependsOn: ['auth']\n})\n```\nКакая очерёдность гарантируется?",
    "options": [
      "Плагин с именем auth завершается до запуска reports",
      "Reports запускается первым по алфавиту",
      "Оба всегда выполняются параллельно",
      "auth загружается в браузере"
    ],
    "correctIndex": 0,
    "explanation": "dependsOn выстраивает именованных предшественников последовательно, поэтому reports может использовать то, что предоставляет auth: завершение зависимости гарантировано.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "```ts\nconst nuxtApp = useNuxtApp()\nnuxtApp.hook('app:mounted', () => trackReady())\n```\nКогда срабатывает trackReady?",
    "options": [
      "Во время компиляции CSS",
      "После монтирования клиентского приложения",
      "Только на каждом серверном запросе",
      "Во время сборки"
    ],
    "correctIndex": 1,
    "explanation": "Хуки жизненного цикла рассылают события монтирования, поэтому колбэк выполняется на этом этапе: шина хуков испускает его.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "```ts\n// plugin A provides { $mode: 'a' }\n// plugin B (later) provides { $mode: 'b' }\n```\nЧто увидят компоненты, читающие $mode...",
    "options": [
      "Массив [a, b]",
      "a, всегда побеждает первый",
      "b, более поздний provide перезаписывает тот же ключ",
      "Ошибку, потому что дубликаты всегда фатальны"
    ],
    "correctIndex": 2,
    "explanation": "Значения provide сливаются в один экземпляр, поэтому более позднее присваивание заменяет ключ: свойства перезаписываются по порядку.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "```ts\n// app/plugins/broken.ts throws in setup\n// SSR request arrives\n```\nОжидаемый результат?",
    "options": [
      "Клиент отрендерит страницу с предупреждением",
      "Страница отрендерится, игнорируя плагины",
      "Только этот плагин бесконечно и молча повторяется",
      "Запрос завершится ошибкой вместо рендеринга страницы"
    ],
    "correctIndex": 3,
    "explanation": "Сбой плагина прерывает создание приложения, поэтому рендеринг не может продолжиться: setup предшествует любому монтированию страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "```ts\n// server-only values set in universal plugin on server: secretToken\n// client logs $secretToken\n```\nЧто по умолчанию хранит клиентский экземпляр плагина?",
    "options": [
      "Своё значение, полученное при запуске на клиенте, а не секрет серверного экземпляра",
      "Ту же самую ссылку на серверный объект",
      "Автоматически сериализованную копию",
      "Память сервера"
    ],
    "correctIndex": 0,
    "explanation": "Раздельные экземпляры не делят память, поэтому клиентские плагины повторно выполняют setup: через границу передаётся только сериализация.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'late', enforce: 'post',\n  setup(nuxtApp) { return { provide: { late: nuxtApp.$early + 1 } } }\n})\n```\nПочему enforce post здесь помогает?",
    "options": [
      "Он делает плагин только клиентским",
      "Он гарантирует, что более ранние плагины сначала предоставили $early",
      "Он предрендерит late",
      "Он отключает режим parallel"
    ],
    "correctIndex": 1,
    "explanation": "Порядок post выполняется после плагинов по умолчанию, поэтому зависимости уже существуют: более ранние provide уже сработали.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```ts\n// 10. reports.ts with dependsOn none, parallel: true\n// startup on slow network\n```\nВ чём выгода при запуске по сравнению с последовательным ожиданием?",
    "options": [
      "Сетевые запросы становятся локальными",
      "Плагины полностью пропускаются",
      "Независимые плагины перекрываются, а не ждут последовательно",
      "Монтирование никогда не ждёт плагины"
    ],
    "correctIndex": 2,
    "explanation": "Параллельность перекрывает ожидания, поэтому общий запуск сокращается: независимые промисы продвигаются вместе.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "```ts\nreturn { provide: { greet: () => 'hi' } }\n// template {{ $greet() }} in a page\n```\nКак обращаются к greet в шаблонах?",
    "options": [
      "Через CSS",
      "Как к параметру запроса маршрута",
      "Импортируя файл плагина в шаблоне",
      "Как к свойству приложения $greet, предоставленному плагином"
    ],
    "correctIndex": 3,
    "explanation": "Значения provide прикрепляются к экземпляру приложения, поэтому шаблоны получают их как свойства: Vue делает provide приложения доступными.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "components"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "```ts\n// modules/chart/index.ts\nsetup() { addImports({ name: 'useChartTheme', from: resolve('./runtime/composables/useChartTheme') }) }\n```\nПосле его включения страницы могут...",
    "options": [
      "Пропустить nuxt.config",
      "Перейти по маршруту /useChartTheme",
      "Загружать только CSS графика",
      "Вызывать useChartTheme() без импорта"
    ],
    "correctIndex": 3,
    "explanation": "addImports регистрирует помощник глобально, поэтому страницы его находят: модуль сообщил сканеру его расположение.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "```ts\nsetups: { /* module defaults */ }\n// nuxt.config sets myModule: { color: 'navy' }, default color red\n```\nКакая опция цвета побеждает внутри модуля?",
    "options": [
      "navy, конфигурация проекта переопределяет значения по умолчанию",
      "всегда red",
      "Оба объединяются",
      "undefined, значения по умолчанию блокируют конфигурацию"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательские опции наслаиваются поверх значений по умолчанию, поэтому побеждают значения проекта: при слиянии конфигурации приоритет у применяющего проекта.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "```ts\n// module runtime/components/Chart.vue\nsetup() { addComponentsDir({ path: resolve('./runtime/components'), prefix: 'Ui' }) }\n```\nИспользование в шаблоне...",
    "options": [
      "Только <Chart>, префикс игнорируется",
      "<UiChart /> согласно настроенному префиксу",
      "Маршрут /runtime/components/Chart",
      "Серверный импорт"
    ],
    "correctIndex": 1,
    "explanation": "Регистрация каталога компонентов применяет префикс, поэтому теги разрешаются по производному имени: модуль открыл свою папку.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "```ts\nconst resolver = createResolver(import.meta.url)\naddPlugin(resolver.resolve('./runtime/plugin'))\n```\nЗачем здесь resolver.resolve?",
    "options": [
      "Он создаёт маршрут",
      "Он разрешает адрес во время выполнения",
      "Он находит плагин относительно этого файла модуля",
      "Он хеширует плагин"
    ],
    "correctIndex": 2,
    "explanation": "Проекты перемещают модули, поэтому относительное разрешение привязывает пути к модулю: абсолютные догадки сломались бы.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "```ts\n// nuxt.config modules array no longer lists 'my-module'\n```\nПосле перезапуска его предоставляемый $helper станет...",
    "options": [
      "Только CSS",
      "По-прежнему доступен из кеша",
      "Маршрутом страницы",
      "Недоступным, модуль не загружен"
    ],
    "correctIndex": 3,
    "explanation": "Регистрация происходит при запуске из списка модулей, поэтому удаление модуля убирает provide: их больше ничто не регистрирует.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "```ts\nmeta: { name: 'legacy-ui', compatibility: { nuxt: '^3.0.0' } }\n// project on Nuxt 4\n```\nЧто может сигнализировать Nuxt?",
    "options": [
      "Предупреждение о совместимости для неподдерживаемой мажорной версии",
      "Автоматический откат Nuxt",
      "Молчаливую гарантированную поддержку",
      "Удаление файлов модуля"
    ],
    "correctIndex": 0,
    "explanation": "Объявленные диапазоны позволяют Nuxt предупредить, поэтому несоответствие заметно: поддержку нельзя предполагать между мажорными версиями.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "```ts\n// module setup logs nuxt.options.app.baseURL\n// project sets app.baseURL '/portal/'\n```\nЗалогированный baseURL...",
    "options": [
      "Пустая строка по умолчанию из модуля",
      "/portal/, конфигурация разрешается до setup модуля",
      "Сгенерированный браузером",
      "CSS-переменная"
    ],
    "correctIndex": 1,
    "explanation": "Модули читают объединённые опции, поэтому конфигурация проекта видна: разрешение предшествует setup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "```ts\naddTemplate({ filename: 'chart-theme.mjs', getContents: () => 'export default \"navy\"' })\n```\nГде находится сгенерированный файл?",
    "options": [
      "В app/pages/",
      "Внутри public/",
      "В сгенерированном выводе .nuxt, который импортирует код времени выполнения",
      "В исходниках node_modules"
    ],
    "correctIndex": 2,
    "explanation": "Шаблоны генерируют артефакты сборки, поэтому они попадают в .nuxt: генерация — это вывод этапа сборки.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "```ts\n// layer provides app/components/Card.vue\n// module flag disables layer components via config attempt\n```\nИстинное соотношение: слои и модули различаются тем, что...",
    "options": [
      "Слои выполняются только во время работы",
      "Слои — это плагины",
      "Модули — это папки страниц",
      "Слои поставляют файлы проекта, модули программно расширяют сборку"
    ],
    "correctIndex": 3,
    "explanation": "Слои — это композиция проектов, модули — расширения кода, поэтому их механизмы различаются: одни сливают файлы, другие выполняют логику setup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "```ts\n// module ships runtime/plugin.ts providing $toast\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n```\nВключение модуля в конфигурации даёт страницам...",
    "options": [
      "$toast через useNuxtApp, из поставляемого плагина времени выполнения",
      "Маршрут /toast",
      "Только CSS уведомлений без поведения",
      "Ничего, пока не скопировать в app/plugins"
    ],
    "correctIndex": 0,
    "explanation": "Зарегистрированные плагины времени выполнения предоставляют сервисы, поэтому включение модуля их активирует: setup поставил регистрацию.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: ['track', 'auth', 'feature'] })\n```\nПорядок навигации...",
    "options": [
      "track, затем auth, затем feature",
      "feature, auth, track",
      "Параллельно, порядок игнорируется",
      "По алфавиту: auth, feature, track"
    ],
    "correctIndex": 0,
    "explanation": "Массивы мидлваров выполняются в указанном порядке, поэтому защитники выполняются последовательно: маршрутизатор ждёт каждый по очереди.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === '/login') return\n  if (!loggedIn.value) return navigateTo('/login?redirect=' + encodeURIComponent(to.fullPath))\n})\n```\nНеаутентифицированный визит на /login...",
    "options": [
      "Зациклится навсегда",
      "Пройдёт, ранний возврат освобождает страницу входа",
      "Покажет страницу ошибки",
      "Перенаправит на /register"
    ],
    "correctIndex": 1,
    "explanation": "Явное исключение разрывает цикл, поэтому вход достижим: защитник возвращается до перенаправления на собственную цель.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(() => abortNavigation())\n```\nПользователь кликает ссылку, защищённую так. Результат?",
    "options": [
      "Произойдёт полная перезагрузка",
      "Он попадёт на пустую страницу",
      "Он останется на текущей странице, навигация отменяется",
      "Покажется страница ошибки"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation отменяет переход, поэтому маршрутизатор остаётся: защитник наложил вето на перемещение.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(async (to) => {\n  await checkAccess(to.params.id)\n})\n```\nПока checkAccess не завершился, навигация...",
    "options": [
      "Перезагружает документ",
      "Завершается сразу и отбрасывает результат",
      "Показывает целевую страницу, затем откатывается",
      "Ждёт, страница пока не переходит"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный мидлвар ожидается маршрутизатором, поэтому переход приостанавливается: защитники должны завершиться до фиксации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: [function () { /* inline guard */ }] })\n```\nЧто это за мидлвар?",
    "options": [
      "Анонимный встроенный мидлвар, определённый в meta страницы",
      "Файл серверного мидлвара",
      "Хук плагина",
      "Макет"
    ],
    "correctIndex": 0,
    "explanation": "Функции разрешены в meta, поэтому локальные для страницы защитники работают встроенно: именованный файл не требуется.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "```ts\n// global middleware checks to.meta.requiresPlan\n// pricing page sets requiresPlan true, plan missing\n```\nПереход на страницу pricing...",
    "options": [
      "Отрендерит pricing независимо от meta",
      "Перенаправит или заблокирует согласно логике защитника для отсутствующего плана",
      "Предрендерит pricing",
      "Полностью пропустит meta"
    ],
    "correctIndex": 1,
    "explanation": "Флаги meta управляют решениями защитника, поэтому проверка плана срабатывает: страница объявила это требование.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "```ts\nreturn navigateTo('/login', { replace: true })\n// in auth middleware for /account\n```\nПосле успешного входа пользователь нажимает «Назад». Эффект на историю?",
    "options": [
      "История полностью очищается",
      "«Назад» всегда возвращает к заблокированной записи /account",
      "Попытка /account была заменена, «Назад» не возвращается к заблокированной записи тем же способом",
      "Replace отключает кнопку «Назад»"
    ],
    "correctIndex": 2,
    "explanation": "Replace подменяет запись истории, поэтому неудачная попытка не накапливается: перенаправление заменило, а не добавило.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```ts\nconst next = sanitizeRedirect(route.query.redirect)\nreturn navigateTo(next || '/dashboard')\n```\nЗачем здесь очищать значение?",
    "options": [
      "Чтобы закешировать цель",
      "Чтобы ускорить вход",
      "Чтобы типизировать запрос",
      "Чтобы отклонить внешние адреса, подставленные злоумышленниками"
    ],
    "correctIndex": 3,
    "explanation": "Открытые перенаправления уводят пользователей на фишинговые сайты, поэтому важен белый список локальных адресов: значения запроса контролирует злоумышленник.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "```ts\n// route middleware reads useCookie('session') on first SSR load of /dashboard\n```\nКогда выполняется защитник?",
    "options": [
      "На сервере для первоначального запроса и снова при клиентских переходах",
      "Только по кликам после гидратации",
      "Только в продакшн-сборках",
      "Только внутри обработчиков Nitro"
    ],
    "correctIndex": 0,
    "explanation": "Первоначальное разрешение маршрута выполняется на стороне сервера, поэтому защитники срабатывают там: серверный рендеринг фиксирует и первый переход.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "```ts\n// api route /api/orders exists, route middleware named auth\nexport default defineNuxtRouteMiddleware(/* ... */)\n```\nСрабатывает ли этот защитник для прямых вызовов $fetch('/api/orders')?",
    "options": [
      "Да, для всех серверных запросов",
      "Нет, мидлвар маршрутов охраняет навигацию по страницам, а не API-запросы",
      "Только для POST-вызовов",
      "Он заменяет обработчик"
    ],
    "correctIndex": 1,
    "explanation": "Мидлвар маршрутов живёт на уровне маршрутизатора, поэтому API-запросы его обходят: на них отвечают только обработчики Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "server-api"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useFetch('/api/report')\nif (error.value) { /* show inline retry panel with refresh() */ }\n```\nПочему здесь уместна локальная обработка ошибки?",
    "options": [
      "Все ошибки должны быть фатальными",
      "Оболочка страницы загрузилась, упал только этот запрос, и его можно повторить",
      "Для 404 интерфейс не нужен",
      "Повторный запрос сам чинит серверы"
    ],
    "correctIndex": 1,
    "explanation": "Восстановимые ошибки данных сохраняют каркас страницы, поэтому локальный интерфейс повторной попытки уместен: сбой ограничен одним запросом.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 410, statusMessage: 'Gone', fatal: true })\n```\nПри настройке страницы во время SSR посетитель видит...",
    "options": [
      "Только пустую область вывода",
      "Обычную страницу с всплывающим уведомлением",
      "Страницу ошибки со статусом 410",
      "Всегда перенаправление на главную"
    ],
    "correctIndex": 2,
    "explanation": "Фатальные ошибки заменяют отрисовку приложения, поэтому отвечает страница ошибки: от локального восстановления отказались.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "```vue\n<!-- error.vue button @click clearError() with no options -->\n```\nЧто отрисуется после такого сброса фатальной ошибки?",
    "options": [
      "Только CSS",
      "Перезапуск сервера",
      "Ту же ошибку навсегда по определению",
      "Снова приложение на разрешённом маршруте, как только причина исправлена или обойдена"
    ],
    "correctIndex": 3,
    "explanation": "Сброс освобождает состояние ошибки, поэтому Nuxt отрисовывает заново: граница больше не удерживает сбой.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 422, statusMessage: 'Invalid seats', data: { field: 'seats' } })\n```\nError.vue может прочитать data.field, чтобы...",
    "options": [
      "Точечно подсветить проблему в поле seats",
      "Автоматически отправить форму",
      "Удалить бронирование",
      "Закэшировать ответ"
    ],
    "correctIndex": 0,
    "explanation": "Структурированные данные доходят до страницы ошибки, поэтому интерфейс может быть конкретным: полезная нагрузка описывает проблемное поле.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "```ts\n// server handler: try DB catch (e) { console.error(e); throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' }) }\n```\nКлиент получает...",
    "options": [
      "Сырой стек-трейс БД",
      "500 с общим сообщением, подробности только в серверных логах",
      "200 с пустыми данными",
      "Перенаправление на /error"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики переводят сбои в понятный вид, поэтому клиент получает безопасное сообщение: внутренности попали в лог, а не наружу.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "api-handlers",
      "security"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "```ts\nconst { error } = await useFetch('/api/account')\nif (error.value?.statusCode === 401) navigateTo('/login')\n```\nИстёкшая сессия даёт...",
    "options": [
      "Закэшированную страницу с 200",
      "Пустую разметку аккаунта",
      "Перенаправление на вход вместо сломанного приватного интерфейса",
      "Пререндеренные данные аккаунта"
    ],
    "correctIndex": 2,
    "explanation": "Статус авторизации управляет навигацией, поэтому проверка уводит на другой маршрут: без аутентификации страница не может выполнить своё обещание.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/ferries/missing') } catch (e) { log(e.statusCode, e.statusMessage) }\n// handler threw 404 No such ferry\n```\nЧто попадёт в лог?",
    "options": [
      "Ничего, $fetch проглатывает ошибки",
      "200 и OK",
      "Только URL",
      "404 и сообщение о том, что такого парома нет, из клиентского объекта ошибки"
    ],
    "correctIndex": 3,
    "explanation": "$fetch отклоняет промис с ошибкой, несущей статус, поэтому код в catch читает их: клиентская ошибка повторяет ответ.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "```ts\nshowError({ statusCode: 403, statusMessage: 'Forbidden' })\n```\nВызванный на странице при провале проверки роли, даёт в результате...",
    "options": [
      "Полную страницу ошибки для 403",
      "Только встроенное всплывающее уведомление",
      "Тихую навигацию",
      "Пререндеренную страницу"
    ],
    "correctIndex": 0,
    "explanation": "showError переводит обработку в общий сценарий ошибки, поэтому запрещённый доступ получает отдельную страницу: маршрут не может продолжиться.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "```vue\n<!-- layout throws fatal error while rendering a page -->\n```\nКуда в итоге попадает пользователь?",
    "options": [
      "На ту же страницу с баннером",
      "В error.vue, минуя сломанную оболочку макета",
      "На страницу по умолчанию /",
      "На пустой документ"
    ],
    "correctIndex": 1,
    "explanation": "Фатальные сбои макета не могут отрисоваться внутри себя, поэтому отвечает отдельная страница ошибки: пострадала сама оболочка.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "```ts\n// plugin registers nuxtApp.hook('app:error', handler) logging failures\n```\nКогда срабатывает handler?",
    "options": [
      "Только во время сборки",
      "При каждом клике",
      "Когда возникают ошибки уровня приложения на разных страницах",
      "Внутри CSS"
    ],
    "correctIndex": 2,
    "explanation": "Хук ошибок рассылает сбои, поэтому централизованное логирование их получает: приложение отправляет событие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "plugins"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue -->\n<script setup>const err = useError()</script>\n<template><h1>{{ err.statusCode }} {{ err.statusMessage }}</h1></template>\n```\nБыла выброшена фатальная 404. Заголовок показывает...",
    "options": [
      "Всегда путь маршрута",
      "Только общий заголовок о падении",
      "404 и её сообщение статуса",
      "Ничего, useError падает в error.vue"
    ],
    "correctIndex": 2,
    "explanation": "useError отдаёт активную ошибку, поэтому поля статуса отрисовываются: граница передала их на страницу.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "```vue\n<template>\n  <p v-if=\"error.statusCode === 404\">That crossing does not exist.</p>\n  <p v-else>Something went wrong.</p>\n</template>\n```\nФатальная ошибка 500 отрисует...",
    "options": [
      "Компонент, который выбросил ошибку",
      "Текст про несуществующий переезд для 404",
      "Пустую страницу",
      "Общий текст о том, что что-то пошло не так"
    ],
    "correctIndex": 3,
    "explanation": "Ветвление по statusCode разделяет причины, поэтому 500 попадает в ветку else: первому условию соответствует только 404.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "```vue\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\nПосле фатальной ошибки клик...",
    "options": [
      "Сбрасывает состояние ошибки и переходит на главную",
      "Только логирует клик",
      "Обязательно перезагружает страницу с сервера",
      "Удаляет страницу ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Совмещённый вызов сбрасывает состояние и выполняет переход, поэтому восстановление — одно действие: clearError принимает цель перенаправления.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/\">Home</NuxtLink>\n<!-- inside error.vue after fatal error, no clearError -->\n```\nПочему пользователь может застрять?",
    "options": [
      "Ссылки никогда не работают на страницах ошибок",
      "Состояние фатальной ошибки держится, пока не выполнится clearError",
      "Отсутствует маршрут главной",
      "SSR блокирует ссылки"
    ],
    "correctIndex": 1,
    "explanation": "Граница держится до сброса, поэтому обычная навигация её не освобождает: состояние ошибки отдельно от маршрутизации.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "```vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n<template><p>{{ error.statusMessage }}</p></template>\n```\nСвойство error здесь — это...",
    "options": [
      "Тело запроса",
      "Объект маршрута",
      "Выброшенная ошибка, которую Nuxt передаёт в корневой компонент ошибки",
      "Переменная CSS"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt передаёт сбой как входное свойство, поэтому отрисовка его читает: контракт границы определяет этот вход.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 404, data: { path: '/ferries/9' } })\n```\nError.vue выводит data.path, чтобы показать...",
    "options": [
      "Классы CSS",
      "Файловую систему сервера",
      "Пароли пользователей",
      "Какой запрошенный путь не найден"
    ],
    "correctIndex": 3,
    "explanation": "Свои данные идут вместе с ошибкой, поэтому контекст можно отрисовать: полезная нагрузка входит в выброшенный объект.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue renders header/footer itself, no NuxtLayout -->\n```\nПочему это правильно при падении, вызванном макетом?",
    "options": [
      "Сломанный макет полностью обходится",
      "Макеты запрещены законом",
      "Страницам ошибок нужны только заголовки",
      "Слоты не могут выводить текст"
    ],
    "correctIndex": 0,
    "explanation": "Самостоятельная разметка обходит упавшую оболочку, поэтому страница ошибки может отрисоваться: она ничего не ждёт от макетов.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "```ts\n// no app/error.vue in the project, fatal 500 in dev\n```\nЧто увидит разработчик?",
    "options": [
      "Пустую вкладку браузера",
      "Стандартную страницу ошибки Nuxt с подробностями",
      "Главную страницу с всплывающим уведомлением",
      "Только тело JSON"
    ],
    "correctIndex": 1,
    "explanation": "Встроенная отрисовка ошибок есть по умолчанию, поэтому сбои всё равно видны: Nuxt подставляет запасной корень.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "```ts\n// $fetch('/api/missing') throws 404 JSON from a handler\n```\nОтрисуется ли app/error.vue для этого catch?",
    "options": [
      "Только если в $fetch задан fatal",
      "Да, HTML-страница ошибки заменяет catch",
      "Нет, ошибку API обрабатывают в коде; error.vue нужен для сбоев отрисовки приложения",
      "Через макет"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки API проявляются как отклонённые промисы, поэтому error.vue не участвует: ни одна отрисовка Vue не падала.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "api-handlers"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "```vue\n<template v-if=\"error.statusCode === 500\">\n  <p>Reference shown to support: {{ error.data?.ref }}</p>\n</template>\n```\nЗачем включать ссылку для поддержки?",
    "options": [
      "Чтобы пререндерить страницу",
      "Чтобы раскрыть стек-трейсы",
      "Чтобы установить куки",
      "Пользователи могут назвать отслеживаемый идентификатор, не видя внутренностей"
    ],
    "correctIndex": 3,
    "explanation": "Безопасная ссылка помогает поддержке, поэтому детали передают как идентификатор: сырые внутренности остаются на сервере.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "security"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "```\napp/pages/users/[userId]/posts/[postId].vue\nGET /users/7/posts/9\n```\nroute.params содержит...",
    "options": [
      "Только postId",
      "Один объединённый параметр \"7/9\"",
      "Числа 7 и 9",
      "userId \"7\" и postId \"9\" как строки"
    ],
    "correctIndex": 3,
    "explanation": "Каждый сегмент привязывается к своему имени, поэтому вложенные идентификаторы приходят отдельно: скобки задают захваты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst route = useRoute()\nconst item = ref(null)\nwatch(() => route.params.id, loadItem, { immediate: true })\n</script>\n```\nПри переходе с /items/1 на /items/2...",
    "options": [
      "Наблюдатель подгружает элемент 2 в переиспользованный компонент",
      "setup автоматически выполняется заново с нуля",
      "Ничего не меняется, параметры замораживаются",
      "Принудительно выполняется полная перезагрузка"
    ],
    "correctIndex": 0,
    "explanation": "Переиспользованным экземплярам нужно реактивное отслеживание параметров, поэтому наблюдатель перезагружает данные: setup выполнился лишь один раз.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "```ts\nconst slug = useRoute().params.slug\nconst path = Array.isArray(slug) ? slug.join('/') : slug\n```\nДля /docs/guide/install с [...slug] path равен...",
    "options": [
      "Только guide",
      "guide/install",
      "Только install",
      "Ошибка, slug всегда число"
    ],
    "correctIndex": 1,
    "explanation": "Универсальный маршрут собирает сегменты, поэтому склейка восстанавливает вложенный путь: массив сохраняет порядок.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "```\napp/pages/shop/[[category]].vue\nGET /shop\n```\nroute.params.category — это...",
    "options": [
      "Всегда пустая строка",
      "\"shop\"",
      "undefined, необязательного сегмента нет",
      "Триггер 404"
    ],
    "correctIndex": 2,
    "explanation": "Необязательные сегменты можно опустить, поэтому базовый маршрут совпадает без значения: отсутствие допустимо.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "```ts\n// pages menu.vue static and [name].vue dynamic\nGET /menu\n```\nКакая страница отрисуется?",
    "options": [
      "Страница ошибки",
      "[name].vue, где name всегда равно menu",
      "Обе вложенно",
      "menu.vue, побеждает точный статический сегмент"
    ],
    "correctIndex": 3,
    "explanation": "Статические соседи конкретнее, поэтому совпадают первыми: маршрутизация ставит точные сегменты выше.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "```ts\nconst name = useRoute().name\n// from app/pages/users/[id].vue\n```\nТипичное сгенерированное имя...",
    "options": [
      "users-id",
      "index",
      "users/[id]",
      "Хеш файла компонента"
    ],
    "correctIndex": 0,
    "explanation": "Имена маршрутов выводятся из пути к файлу, поэтому сегменты становятся именем: Nuxt создаёт записи предсказуемо.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "```ts\nconst code = useRoute().params.code // /ferries/007\n```\nЕсли использовать как код отображения до преобразования, code равен...",
    "options": [
      "7",
      "\"007\" с сохранёнными ведущими нулями",
      "undefined",
      "007 как числовой литерал"
    ],
    "correctIndex": 1,
    "explanation": "Параметры — строки, поэтому форматирование сохраняется до намеренного преобразования: разбор остаётся выбором разработчика.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "```ts\nif (!/^\\d+$/.test(String(route.params.id))) throw createError({ statusCode: 404 })\n```\nДля /items/abc эта проверка...",
    "options": [
      "Перенаправляет на главную",
      "Всё равно запрашивает базу данных с abc",
      "Выдаёт чистый 404 до любого поиска",
      "Пререндерит элементы"
    ],
    "correctIndex": 2,
    "explanation": "Проверка формы рано отбрасывает бессмыслицу, поэтому ошибка намеренная: недоверенные сегменты нужно проверять.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\n// at /items/5?tab=crew#top\n```\nroute.fullPath — это...",
    "options": [
      "Только хеш",
      "Только /items/5",
      "Шаблон items-[id]",
      "/items/5?tab=crew#top"
    ],
    "correctIndex": 3,
    "explanation": "fullPath — это конкретный посещённый URL, поэтому параметры запроса и хеш тоже входят: он фиксирует адрес как есть.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "```\napp/pages/blog/[slug].vue\nNuxtLink built with { name: 'blog-slug', params: { slug: 'hello' } }\n```\nПолучившийся href...",
    "options": [
      "/blog/hello из именованного маршрута",
      "/blog-slug/hello",
      "Только строка запроса",
      "Ошибка, имена не принимают параметры"
    ],
    "correctIndex": 0,
    "explanation": "Именованные маршруты принимают параметры, поэтому ссылка строит конкретный путь: шаблон записи заполняет сегмент.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "```ts\nconst { data, status } = await useAsyncData('report', () => $fetch('/api/report'))\n```\nПосле успеха status.value равен...",
    "options": [
      "\"success\"",
      "\"pending\"",
      "\"idle\"",
      "\"error\""
    ],
    "correctIndex": 0,
    "explanation": "Завершение устанавливает success, поэтому status стабилизируется: жизненный цикл достиг конечного успешного состояния.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "```ts\nconst { data } = useAsyncData('menu', () => $fetch('/api/menu'), { default: () => [] })\n```\nДо разрешения data.value равен...",
    "options": [
      "всегда null",
      "[] из опции default",
      "угаданный ответ API",
      "undefined, значения по умолчанию игнорируются"
    ],
    "correctIndex": 1,
    "explanation": "default задаёт начальное значение ref, поэтому шаблоны могут безопасно перебирать данные: начальное значение существует до завершения.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "```ts\nconst id = ref(1)\nconst { data } = useAsyncData('item', () => $fetch(`/api/items/${id.value}`), { watch: [id] })\nid.value = 2\n```\nИзменение id запускает...",
    "options": [
      "смену маршрута",
      "ничего, watch чисто декоративен",
      "повторную загрузку для элемента 2",
      "перезапуск сервера"
    ],
    "correctIndex": 2,
    "explanation": "Объявленные источники watch повторно запускают обработчик, поэтому новые параметры загружают свежие данные: зависимости отслеживаются явно.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "```ts\nconst { data, execute } = useAsyncData('search', () => $fetch('/api/search'), { immediate: false })\n```\nКаков status до вызова execute()?",
    "options": [
      "pending навсегда",
      "success с пустыми данными",
      "error",
      "idle, ничего ещё не запускалось"
    ],
    "correctIndex": 3,
    "explanation": "immediate false оставляет запрос незапущенным, поэтому status остаётся в idle: выполнение не запрашивалось.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "```ts\n// key computed from route param: `item-${route.params.id}`\n// navigate /items/1 -> /items/2\n```\nПочему новый ключ важен?",
    "options": [
      "Для элемента 2 загружается отдельная запись кеша",
      "ключи заставляют перезагружать документ",
      "старые данные перезаписываются глобально",
      "SSR отключается"
    ],
    "correctIndex": 0,
    "explanation": "Ключи, производные от параметров, разделяют кеш, поэтому каждый элемент использует собственную запись: адресация следует за ключом.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "caching"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "```ts\nconst { data } = await useAsyncData('lazy-feed', () => $fetch('/api/feed'), { lazy: true })\n```\nПри клиентской навигации фиксация маршрута...",
    "options": [
      "всё равно ждёт каждого байта",
      "не ждёт завершения загрузки ленты",
      "завершается ошибкой без данных",
      "пререндерится"
    ],
    "correctIndex": 1,
    "explanation": "Ленивая загрузка разблокирует навигацию, поэтому оболочка появляется первой: разрешение продолжается в фоне.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "```ts\n// handler returns { users: [{name:'Ada'}] }\n// transform: (r) => r.users.map(u => u.name)\n```\ndata.value после разрешения равен...",
    "options": [
      "undefined, transform отбрасывает данные",
      "{ users: [...] } без изменений",
      "[\"Ada\"]",
      "строка \"Ada\""
    ],
    "correctIndex": 2,
    "explanation": "transform заменяет сохранённые данные, поэтому потребители получают преобразованный массив: хранилище содержит результат трансформации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useAsyncData('times', fetchTimes)\n// server fixed; button calls refresh()\n```\nПосле неудачной первой попытки refresh...",
    "options": [
      "только перечитывает кеш",
      "очищает маршрут",
      "пересобирает приложение",
      "повторно запускает fetchTimes и обновляет data/error"
    ],
    "correctIndex": 3,
    "explanation": "refresh повторно выполняет обработчик, поэтому восстановление возможно: загрузка через функцию может запуститься снова.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "```ts\nawait useAsyncData('profile', () => $fetch('/api/bad'))\n// handler responds 500\n```\nПри гидрации на клиенте запрос виден как...",
    "options": [
      "состояние ошибки, переданное в payload/status",
      "успех с пустым профилем",
      "редирект на главную",
      "ничего, ошибки исчезают"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки SSR сериализуются в асинхронное состояние, поэтому клиент узнаёт о сбое: error входит в результат.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "```ts\nconst results = []\n// two components call useAsyncData same key different handlers in one setup pass\n```\nРезультат дедупликации обычно...",
    "options": [
      "две независимые записи под одним ключом",
      "один общий результат для ключа, оба обработчика не выполняются до конца",
      "падение из-за дублирующихся ключей",
      "объединение CSS"
    ],
    "correctIndex": 1,
    "explanation": "Вызовы с одинаковым ключом разделяют состояние, поэтому реестр переиспользует один запрос: идентичность перекрывает повторные регистрации.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "```ts\nconst { data } = await useLazyFetch('/api/slow-report')\n```\nПри навигации страница...",
    "options": [
      "блокируется до завершения отчёта",
      "фиксируется, не дожидаясь slow-report, данные подставляются позже",
      "завершается ошибкой, так как ленивая загрузка недопустима",
      "пререндерит отчёт"
    ],
    "correctIndex": 1,
    "explanation": "Ленивая загрузка завершается после навигации, поэтому оболочка фиксируется: блокировка была отключена.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "```ts\nconst api = $fetch.create({ baseURL: 'https://cms.example', headers: { 'x-locale': 'en' } })\nawait api('/pages/home')\n```\nЗапрос направляется...",
    "options": [
      "на маршрут с именем pages-home",
      "/pages/home только на сервере Nuxt",
      "https://cms.example/pages/home с заголовком x-locale",
      "никуда, экземпляры нельзя вызывать"
    ],
    "correctIndex": 2,
    "explanation": "Значения по умолчанию экземпляра добавляют базовый URL и заголовок, поэтому вызовы наследуют конфигурацию: фабрика их захватила.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/items', { query: { tags: ['a', 'b'], page: 2 } })\n```\nСтрока запроса URL формируется как...",
    "options": [
      "игнорируется, query требует строк",
      "tags=a,b-page2 как есть",
      "только тело JSON",
      "tags повторяется для a и b, плюс page=2, с кодированием на уровне слоя"
    ],
    "correctIndex": 3,
    "explanation": "Значения-массивы в query сериализуются по элементам, поэтому кодирование выполняется автоматически: параметры передаются структурированными данными.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/boats/1', { pick: ['name', 'seats'] })\n// API returns { name, seats, secretInternal }\n```\ndata.value содержит...",
    "options": [
      "только name и seats",
      "все поля, включая secretInternal",
      "только secretInternal",
      "ничего, pick очищает данные"
    ],
    "correctIndex": 0,
    "explanation": "pick выделяет подмножество сохранённого ответа, поэтому лишние поля отбрасываются: хранилище сохраняет только выбранные ключи.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/me', {\n  onRequest({ options }) { options.headers = { Authorization: `Bearer ${token.value}` } }\n})\n```\nЦель перехватчика...",
    "options": [
      "отрендерить ответ",
      "прикрепить текущий токен перед отправкой",
      "закешировать токен",
      "изменить путь URL"
    ],
    "correctIndex": 1,
    "explanation": "Хуки запроса изменяют исходящие параметры, поэтому учётные данные прикрепляются: перехват происходит до отправки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/orders', { method: 'POST', body: { seats: 2 }, immediate: false })\n// later: execute()\n```\nКогда выполняется POST?",
    "options": [
      "во время сборки",
      "сразу при setup",
      "только при вызове execute()",
      "никогда, POST требует формы"
    ],
    "correctIndex": 2,
    "explanation": "immediate false откладывает выполнение, поэтому мутация ждёт: setup не запустил запрос.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "```ts\n// page SSR calls internal /api/clock via useFetch\n```\nКак серверный вызов попадает в Nitro?",
    "options": [
      "он всегда падает на сервере",
      "через прокси браузера посетителя",
      "обязательно через DNS-запрос к самому себе",
      "Nuxt выполняет его внутри процесса, не нуждаясь в публичном URL источника"
    ],
    "correctIndex": 3,
    "explanation": "Внутренние вызовы при SSR идут по короткому пути, поэтому относительные URL работают: композабл знает локальный сервер.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/x', { onResponseError({ response }) { trackError(response.status) } })\n```\nОтвет 500 запускает...",
    "options": [
      "trackError(500), затем ошибка передаётся вызывающему коду",
      "ничего, хуки ошибок поглощают сбои",
      "автоматический редирект на главную",
      "успешное значение данных"
    ],
    "correctIndex": 0,
    "explanation": "Перехватчики ошибок наблюдают сбои, поэтому побочные эффекты выполняются: отклонение проходит через хук.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "```ts\nconst token = useCookie('session')\nconst { data } = await useFetch('/api/me', { headers: computed(() => ({ Authorization: token.value })) })\n```\nПосле того как вход обновляет cookie (повторная загрузка по отслеживаемому URL), заголовки...",
    "options": [
      "навсегда остаются с первым токеном",
      "используют новое значение токена при повторной загрузке",
      "становятся параметром маршрута",
      "удаляются Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Реактивные заголовки пересчитываются при каждом запросе, поэтому применяются свежие учётные данные: источник отслеживается.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => $fetch('/upstream/report'))\n```\nПочему в этом обработчике используется $fetch, а не useFetch?",
    "options": [
      "обработчики не умеют делать запросы",
      "useFetch рендерит там HTML",
      "обработчикам нужны обычные промисы, композаблы payload предназначены для setup приложения",
      "$fetch является компонентом"
    ],
    "correctIndex": 2,
    "explanation": "Серверные обработчики выполняются вне жизненного цикла компонента, поэтому подходит обычный fetch: состояние payload SSR там не имеет значения.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "```ts\nlet calls = 0\n// setup SSR and hydration both call useState('n', () => ++calls)\n```\nПосле гидрации итоговое значение calls равно...",
    "options": [
      "0, инициализаторы не выполняются",
      "2, инициализатор выполнился на обеих сторонах",
      "1, клиент переиспользует сериализованное серверное значение",
      "calls не определён на клиенте"
    ],
    "correctIndex": 2,
    "explanation": "Сериализованное состояние пропускает инициализацию на клиенте, поэтому фабрика выполнилась один раз на сервере: переиспользование идёт по ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "```ts\n// CompA: useState('shared', () => 'from-a')\n// CompB: useState('shared', () => 'from-b')\n```\nОба компонента отображают...",
    "options": [
      "ошибку из-за дублирующихся ключей",
      "каждый свой результат инициализатора",
      "массив из обоих значений",
      "первое созданное значение для 'shared'"
    ],
    "correctIndex": 3,
    "explanation": "Один ключ соответствует одному ref, поэтому последующие инициализаторы игнорируются: идентичность уже существует.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "```ts\nconst cart = useState('cart', () => [])\ncart.value.push({ id: 1 })\n```\nДругой компонент, читающий cart, увидит...",
    "options": [
      "добавленный элемент, тот же реактивный массив",
      "пустой массив до перезагрузки",
      "только серверный снимок",
      "копию, замороженную при создании"
    ],
    "correctIndex": 0,
    "explanation": "Общие ref предоставляют один прокси, поэтому мутация видна: оба держат один и тот же реактивный массив.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "```ts\nconst user = useState('user', () => null)\nuser.value = { name: 'Ada' }\n// full page reload, no persistence configured\n```\nПосле перезагрузки user равен...",
    "options": [
      "{ name: 'Ada' } восстановлен",
      "снова null из свежего инициализатора",
      "пользователь из прошлой сессии",
      "undefined навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Состояние в памяти не переживает перезагрузку, поэтому инициализатор задаёт значение заново: хранилище никогда не было постоянным.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "```ts\n// SSR sets useState('visits', () => 0), increments during render\n// second concurrent request renders same page\n```\nЗначение visits во втором ответе...",
    "options": [
      "глобальный счётчик модуля",
      "продолжение счётчика первого запроса",
      "его собственный счётчик, начиная с 0, запросы изолированы",
      "общее для всех пользователей"
    ],
    "correctIndex": 2,
    "explanation": "Экземпляры приложения на каждый запрос изолируют состояние, поэтому параллельные рендеры не протекают: у каждого своё хранилище.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "```ts\nconst copied = useState('theme', () => 'light').value\n// elsewhere theme changes to dark\n```\nКомпонент, отображающий copied, покажет...",
    "options": [
      "undefined",
      "dark, строки синхронизируются волшебным образом",
      "ошибку",
      "light, хранится отдельный снимок"
    ],
    "correctIndex": 3,
    "explanation": "Чтение .value в обычную переменную создаёт снимок примитива, поэтому последующие изменения ref не видны: связь разорвана.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "```ts\n// feature X: useState('data', () => ({total: 1}))\n// feature Y: useState('data', () => ({name: 'x'}))\n```\nФича Y, читая data, обнаружит...",
    "options": [
      "форму объекта фичи X, коллизию ключей",
      "свой объект, ключи разделены по фичам",
      "автоматически объединённую форму",
      "пустой объект"
    ],
    "correctIndex": 0,
    "explanation": "Ключи без пространства имён ссылаются на один слот, поэтому формы конфликтуют: идентичность глобальна по ключу.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "```ts\nconst prefs = useState('prefs', () => ({ lang: 'en' }))\nprefs.value.lang = 'fr'\n```\nКомпонент заголовка, читающий prefs.value.lang, покажет...",
    "options": [
      "en до повторного монтирования",
      "fr, глубокая мутация через прокси",
      "только серверный en навсегда",
      "ошибку, вложенные присваивания заблокированы"
    ],
    "correctIndex": 1,
    "explanation": "Реактивные прокси отслеживают глубокие записи, поэтому читатели обновляются: общий объект один и тот же.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "```ts\n// page A sets useState('draft', () => 'hello')\n// navigate (no reload) to page B with no such key yet\nconst d = useState('draft', () => 'empty')\n```\nСтраница B читает d.value как...",
    "options": [
      "undefined",
      "empty, состояние сбрасывается на каждой странице",
      "hello, клиентская навигация сохраняет состояние приложения",
      "значение, повторно полученное с сервера"
    ],
    "correctIndex": 2,
    "explanation": "Клиентская навигация сохраняет экземпляр приложения, поэтому состояние переживает переходы между страницами: его сбрасывают только перезагрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "pages"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "```ts\n// SSR payload contains useState('cart-count', 3)\n// client setup: useState('cart-count', () => 0)\n```\nГидратированное значение...",
    "options": [
      "undefined до клика",
      "0 из клиентского инициализатора",
      "оба, в зависимости от порядка чтения",
      "3 из серверного payload"
    ],
    "correctIndex": 3,
    "explanation": "Сериализованные записи перекрывают клиентские инициализаторы, поэтому гидрация принимает серверное состояние: ключи совпадают.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "```ts\nconst lang = useCookie('lang', { default: () => 'en' })\n// user sets lang to fr, reloads\n```\nПри серверном рендеринге после перезагрузки lang читается как...",
    "options": [
      "Свежее случайное значение",
      "en, значения по умолчанию всегда побеждают",
      "undefined, куки существуют только на клиенте",
      "fr, кука приходит вместе с запросом"
    ],
    "correctIndex": 3,
    "explanation": "Состояние куки сохраняется и передаётся, поэтому серверный рендеринг выводит fr: запрос несёт сохранённую настройку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = storeToRefs(store)\n// another component calls store.setTheme('dark')\n```\ntheme обновляется реактивно, потому что...",
    "options": [
      "storeToRefs вернул живой ref, связанный с хранилищем",
      "Копии при деструктуризации всё равно реактивны",
      "Pinia опрашивает компоненты",
      "Серверный рендеринг сериализовал dark"
    ],
    "correctIndex": 0,
    "explanation": "Связанные ref отслеживают поля хранилища, поэтому внешние действия доходят до компонента: привязка сохранилась.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = store // plain destructure\n// store.setTheme('dark') elsewhere\n```\nЛокальная theme после действия...",
    "options": [
      "Обновляется автоматически",
      "Остаётся устаревшей: обычная деструктуризация делает снимок значения",
      "Выбрасывает ошибку",
      "Становится dark через куку"
    ],
    "correctIndex": 1,
    "explanation": "Обычная деструктуризация отрывает примитивы, поэтому отслеживание теряется: копия не является ref.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "```ts\n// @pinia/nuxt installed, action during SSR sets cart.count = 2\n// client component reads store after hydration\n```\nКлиент читает count...",
    "options": [
      "undefined, пока действие не выполнится заново",
      "0, хранилища сбрасываются при гидратации",
      "2, сериализовано модулем Pinia для Nuxt",
      "Значение, доступное только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Начальное состояние сериализуется в полезную нагрузку, поэтому клиентское хранилище стартует уже гидрированным: модуль связывает экземпляры.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "```vue\n<!-- page A local ref open=false, navigates to B and back -->\n```\nЛокальный ref после возврата...",
    "options": [
      "Сериализуется в полезную нагрузку",
      "Сохраняется, как useState",
      "Хранится в куке",
      "Сбрасывается: компонент страницы смонтировался заново"
    ],
    "correctIndex": 3,
    "explanation": "Локальное состояние компонента умирает вместе с экземпляром, поэтому переход отбрасывает его: никто общий это значение не хранит.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "```ts\nconst drawer = useState('drawer', () => false)\n// page A opens drawer, navigate to B (no reload)\n```\nСтраница B видит drawer...",
    "options": [
      "true, useState переживает клиентскую навигацию",
      "false, состояние сбрасывается на каждой странице",
      "undefined",
      "Только после серверного рендеринга"
    ],
    "correctIndex": 0,
    "explanation": "Состояние уровня приложения переживает маршрутизацию, поэтому B его наследует: экземпляр приложения Nuxt сохраняется.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "```ts\n// preference must render correctly in SSR after reload\nconst theme = useCookie('theme', { default: () => 'light' })\n```\nУ вернувшегося пользователя кука dark: первая тема в HTML будет...",
    "options": [
      "light, затем переключается после JavaScript",
      "dark, кука прочитана при серверном рендеринге",
      "Пусто до гидратации",
      "light навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Куки являются данными запроса, поэтому серверный рендеринг выводит сохранённый выбор: сервер их получает.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "```ts\n// simple shared counter composable wrapping useState('count')\n// two components increment via the composable\n```\nОба отображения остаются синхронными, потому что...",
    "options": [
      "Серверный рендеринг объединит их позже",
      "Каждый получил свою копию счётчика",
      "Они читают один и тот же ref useState по ключу",
      "Куки синхронизируют счётчики"
    ],
    "correctIndex": 2,
    "explanation": "Один ключ — один ref, поэтому приращения общие: оба потребителя держат один реактивный источник.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "```ts\nconst region = useCookie('region', { default: () => 'eu', maxAge: 60 * 60 * 24 * 30 })\n```\nmaxAge здесь означает, что кука...",
    "options": [
      "Обновляется при каждом чтении",
      "Действует 30 серверных запросов",
      "Пререндерится на месяц",
      "Истекает через 30 дней в браузере"
    ],
    "correctIndex": 3,
    "explanation": "maxAge задаёт время жизни в секундах, поэтому хранение заканчивается по расписанию: истечение срока проверяет браузер.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "```ts\n// server action in Pinia store fetches user during SSR setup of a page\n```\nЧто должно существовать, чтобы клиентские компоненты могли это переиспользовать?",
    "options": [
      "Сериализация начального состояния в полезную нагрузку модулем @pinia/nuxt",
      "Кука на каждое поле",
      "Всегда повторная выборка на клиенте при монтировании",
      "Ручной код, зеркалящий данные в localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Сериализация, которой управляет модуль, переносит состояние, поэтому переиспользование работает: гидратация принимает снимок хранилища из полезной нагрузки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "plugins"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "```ts\n// server/api/tickets/[id].get.ts\nreturn { id: getRouterParam(event, 'id') }\n// GET /api/tickets/007\n```\nВ ответе id равен...",
    "options": [
      "\"007\" как строка с ведущими нулями",
      "7 как число",
      "undefined до разбора",
      "Всему пути"
    ],
    "correctIndex": 0,
    "explanation": "Сегменты пути являются текстом, поэтому ведущие нули сохраняются: числового приведения не происходит.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "```ts\nconst q = getQuery(event)\n// GET /api/items?tag=a&tag=b&page=2\nreturn { tags: q.tag, pageType: typeof q.page }\n```\nРезультат...",
    "options": [
      "tags \"a\", а page числом 2",
      "tags ['a','b'], а pageType \"string\"",
      "tags undefined, повторы недопустимы",
      "page как логическое true"
    ],
    "correctIndex": 1,
    "explanation": "Повторяющиеся ключи превращаются в массив, а скаляры остаются строками, поэтому оба наблюдения верны: разбор URL текстовый.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setResponseStatus(event, 201)\n  return { id: 42 }\n})\n```\nКлиент получает...",
    "options": [
      "Редирект на /42",
      "Всегда статус 200",
      "Статус 201 с JSON { id: 42 }",
      "HTML-страницу"
    ],
    "correctIndex": 2,
    "explanation": "setResponseStatus проставляет статус исходящего ответа, поэтому семантика создания сочетается с телом JSON: и то и другое задаётся на событии.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "```ts\n// GET /api/users/7/posts/9\nreturn getRouterParams(event)\n```\nВозвращаемый объект...",
    "options": [
      "Объект заголовков",
      "{ id: '7/9' } объединённые",
      "Только значения строки запроса",
      "Захваты вида { userId: '7', postId: '9' }"
    ],
    "correctIndex": 3,
    "explanation": "Множественные параметры собирают каждый именованный сегмент, поэтому вложенные id деструктурируются: карта хранит каждый захват.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => { throw createError({ statusCode: 409, statusMessage: 'Seat taken' }) })\n```\nВызывающий $fetch перехватывает ошибку с...",
    "options": [
      "statusCode 409 и сообщением Seat taken",
      "Разрешённым пустым объектом",
      "Успехом 200",
      "Только общей сетевой ошибкой"
    ],
    "correctIndex": 0,
    "explanation": "Выброшенные серверные ошибки отклоняют клиентские запросы с метаданными, поэтому вызывающий может ветвиться: статус передаётся в ошибке.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => 42)\n// GET that route\n```\nТело ответа...",
    "options": [
      "Ошибка JSON",
      "42 как обычное текстовое/числовое тело",
      "Всегда пустое",
      "Отрендеренный компонент"
    ],
    "correctIndex": 1,
    "explanation": "Примитивы сериализуются напрямую, поэтому скалярный эндпоинт отвечает значением: Nitro отправляет его как тело.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "```ts\nconst { seats } = await readBody(event)\nif (typeof seats !== 'number') throw createError({ statusCode: 400 })\n```\nКлиент отправляет POST { \"seats\": \"two\" }. Результат?",
    "options": [
      "201 создано",
      "Бронирование на двоих",
      "400, валидация отклоняет строковые seats",
      "Тихое приведение к 2"
    ],
    "correctIndex": 2,
    "explanation": "Проверки типов защищают логику, поэтому некорректный ввод падает сразу: обработчик не должен доверять данным запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "```ts\n// cached expensive report handler, maxAge 120\n// 100 requests arrive in one minute\n```\nДорогие вычисления отчёта выполняются примерно...",
    "options": [
      "Обязательно один раз на IP клиента",
      "Сто раз",
      "Ноль: кешированный обработчик пропускает и первый вызов",
      "Один раз в пределах окна TTL"
    ],
    "correctIndex": 3,
    "explanation": "В пределах TTL повторные запросы получают закешированный ответ, поэтому вычисления схлопываются: обёртка кеширует по маршруту.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "```ts\nreturn { q: getQuery(event).q, id: getRouterParam(event, 'id') }\n// GET /api/items/9?q=hat\n```\nОтвет...",
    "options": [
      "{ q: 'hat', id: '9' } из разных источников",
      "{ q: '9', id: 'hat' } перепутаны",
      "{ q: undefined, id: undefined }",
      "Ошибка: источники конфликтуют"
    ],
    "correctIndex": 0,
    "explanation": "Параметры приходят из пути, а значения строки запроса из ?, поэтому каждый читает свой канал: помощники обращаются к разным частям URL.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  const body = await readBody(event)\n  return body.name\n})\n```\nДля POST { \"name\": \"Aurora\" } при корректном await возвращает...",
    "options": [
      "Строку запроса",
      "\"Aurora\" из разобранного тела JSON",
      "Значение заголовка",
      "Всегда undefined"
    ],
    "correctIndex": 1,
    "explanation": "readBody разбирает полезную нагрузку JSON, поэтому поля доступны: тело запроса было прочитано.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "```ts\n// middleware: event.context.requestId = 'r-7'\n// handler returns { id: event.context.requestId }\n```\nGET возвращает...",
    "options": [
      "{ id: undefined }: контекст локален для обработчика",
      "{ id: 'r-7' } из общего контекста события",
      "Значение куки",
      "Имя файла мидлвара"
    ],
    "correctIndex": 1,
    "explanation": "Контекст сохраняется на всём конвейере запроса, поэтому нижестоящий код читает то, что записал вышестоящий: оба делят одно событие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "server-routes"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "```ts\nsetHeader(event, 'X-Mode', 'a')\nsetHeader(event, 'X-Mode', 'b')\nreturn {}\n```\nЗаголовок X-Mode в ответе...",
    "options": [
      "a и b вместе",
      "a, b добавлены списком",
      "b: установка заменяет предыдущее значение",
      "Отсутствует: установка действует только для запроса"
    ],
    "correctIndex": 2,
    "explanation": "setHeader перезаписывает по имени, поэтому побеждает последний вызов: при семантике установки заголовок имеет одно значение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "```ts\nappendHeader(event, 'Set-Cookie', 'a=1')\nappendHeader(event, 'Set-Cookie', 'b=2')\nreturn {}\n```\nОтвет несёт...",
    "options": [
      "Одну объединённую некорректную куку",
      "Только b=2: append заменяет",
      "Никаких кук: append работает на стороне запроса",
      "Оба заголовка кук как отдельные значения"
    ],
    "correctIndex": 3,
    "explanation": "Append сохраняет многозначные заголовки, поэтому отправляются обе куки: каждый вызов добавляет значение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "```ts\nreturn getHeader(event, 'X-Request-Trace')\n// client sent x-request-trace: t-9\n```\nОбработчик возвращает...",
    "options": [
      "t-9: поиск заголовка нечувствителен к регистру",
      "undefined: регистр должен совпадать точно",
      "Строку запроса",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Имена заголовков HTTP не различают регистр, поэтому поиск находит значение: регистр не важен.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "```ts\nconst headers = readHeaders(event)\nreturn headers['accept-language']\n```\nКлиент отправил Accept-Language: fr. Результат...",
    "options": [
      "undefined: readHeaders работает на стороне ответа",
      "fr из нормализованной карты заголовков",
      "Полное тело запроса",
      "Всегда en"
    ],
    "correctIndex": 1,
    "explanation": "readHeaders приводит имена к нижнему регистру в объекте, поэтому согласование языка может их читать: ключи нормализованы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "```ts\n// logout handler\ndeleteCookie(event, 'session')\nreturn { ok: true }\n```\nЭффект в браузере...",
    "options": [
      "Удаляются все куки в браузере",
      "Кука навсегда становится сессионной",
      "Сессионная кука истекает и удаляется, следующий запрос её не содержит",
      "Ничего: удаление затрагивает только память сервера"
    ],
    "correctIndex": 2,
    "explanation": "Удаление отправляет истёкшую куку, поэтому браузер стирает это имя: истечение срока предписывает удаление.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'prefs', 'dark', { path: '/', maxAge: 60 * 60 * 24 * 7 })\n```\nКука...",
    "options": [
      "Становится параметром запроса",
      "Живёт только во время этого рендеринга ответа",
      "По умолчанию считается httpOnly",
      "Хранится в браузере неделю на корневом пути"
    ],
    "correctIndex": 3,
    "explanation": "Set-Cookie с maxAge с сервера сохраняется на клиенте, поэтому следующие запросы её читают: браузер её удерживает.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "state-management"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "```ts\n// middleware branches: if (event.path.startsWith('/api/')) { /* api logic */ }\n```\nКакие запросы попадают в эту ветку?",
    "options": [
      "Только пути под /api/, остальные проходят дальше",
      "Каждый запрос, включая страницы",
      "Только запросы POST",
      "Никакие: путь недоступен"
    ],
    "correctIndex": 0,
    "explanation": "event.path содержит путь URL, поэтому проверка по префиксу ограничивает мидлвар: данные маршрутизации доступны для чтения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "```ts\nconst body = await readBody(event)\nreturn { echoed: body.title }\n// POST { \"title\": \"Aurora\" }\n```\nОтвет...",
    "options": [
      "{ echoed: undefined }: body — это строка запроса",
      "{ echoed: 'Aurora' }",
      "Редирект",
      "{ echoed: '' }: пустой разбор"
    ],
    "correctIndex": 1,
    "explanation": "readBody разбирает JSON на поля, поэтому title отражается в ответе: полезная нагрузка была материализована.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' })\n```\nЗачем сочетать эти флаги для сессии?",
    "options": [
      "Они кешируют токен",
      "Они делают куку публичной",
      "Они ограничивают доступ из скриптов, передачу только по HTTPS и межсайтовую отправку",
      "Они пререндерят вход"
    ],
    "correctIndex": 2,
    "explanation": "Сочетание флагов укрепляет сессии, поэтому кража и злоупотребление сокращаются: каждый атрибут закрывает один канал.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "```ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// POST { email: 'nope', seats: 2 } via readValidatedBody\n```\nРезультат обработчика...",
    "options": [
      "Значение seats приводится к числу, а email игнорируется",
      "201, и неверный email сохраняется",
      "Ошибка валидации 400, бронирование не создано",
      "Перенаправление на регистрацию"
    ],
    "correctIndex": 2,
    "explanation": "Сбой схемы отклоняет запрос ещё до бизнес-логики, поэтому неверный email останавливает создание: валидированное чтение выбрасывает исключение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "```ts\nz.coerce.number().int().min(1)\n// form sends seats as \"3\"\n```\nРазобранное значение seats...",
    "options": [
      "Логическое true",
      "Строка \"3\" отклонена",
      "Всегда NaN",
      "Число 3 после приведения типа"
    ],
    "correctIndex": 3,
    "explanation": "Приведение типа явно преобразует текст, поэтому дальше арифметика числовая: схема задала это преобразование.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ validate: (route) => /^\\d+$/.test(route.params.id) })\n// visit /items/abc\n```\nНавигация...",
    "options": [
      "Не проходит валидацию с ошибкой 404",
      "Всё равно рендерится с id abc",
      "Перенаправляет на /items",
      "Пререндерит abc"
    ],
    "correctIndex": 0,
    "explanation": "Валидация вернула false и отклоняет запись маршрута, поэтому отвечает страница ошибки: недопустимые параметры не должны приводить к рендеру страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "```ts\nconst { age } = await readBody(event)\nif (age === undefined) throw createError({ statusCode: 400, statusMessage: 'Age required' })\n```\nВызов POST {} даёт вызывающему $fetch...",
    "options": [
      "Успех 201 с age равным undefined",
      "Перехваченная ошибка 400 Age required",
      "Только тихое падение сервера",
      "Рендер страницы"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствующие поля сразу дают ошибку с видимым клиенту статусом, поэтому вызывающий код может показать сообщение: отказ передаётся дальше.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "```ts\n// client form validates email, attacker posts directly with curl bypassing UI\n```\nЧто защищает эндпоинт?",
    "options": [
      "Состояние отключённой кнопки",
      "Скрытые поля формы",
      "Проверки схемой или вручную на сервере для каждого запроса",
      "Атрибут type=email в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Прямые запросы обходят правила интерфейса, поэтому считается только серверная валидация: именно граница сети является точкой принуждения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "```ts\nif (file.size > 5_000_000) throw createError({ statusCode: 413, statusMessage: 'Too large' })\n```\nПопытка загрузки файла на 8 МБ получает...",
    "options": [
      "Частичный успех 200",
      "Сохраняется, а потом выдаётся предупреждение",
      "Принимается с автосжатием",
      "Отказ 413 до продолжения работы с хранилищем"
    ],
    "correctIndex": 3,
    "explanation": "Проверка размера рано отклоняет слишком большие данные, поэтому ресурсы защищены: проверка выполняется до обработки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "```ts\nconst level = z.enum(['basic', 'pro'])\n// POST { level: 'enterprise' }\n```\nРезультат валидации...",
    "options": [
      "Отказ: enterprise вне перечисления",
      "Приведение к pro",
      "Принятие как пользовательского уровня",
      "Тихое использование значения по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Перечисления задают белый список значений, поэтому неизвестные уровни не проходят: разбираются только именованные варианты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "```ts\n// shared schema used in page for instant feedback and in handler via readValidatedBody\n// rule changes in one place only\n```\nЭффект...",
    "options": [
      "Обновляется только клиент",
      "Оба слоя обновляются согласованно",
      "Обновляется только сервер",
      "Страницы перестают компилироваться"
    ],
    "correctIndex": 1,
    "explanation": "Общее определение не может разойтись, поэтому подсказки совпадают с проверкой: оба слоя питаются из одного источника.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "```vue\n<p>{{ userComment }}</p>\n<!-- comment text is <script>alert(1)</script> -->\n```\nОтрисованная страница показывает...",
    "options": [
      "Пустой комментарий",
      "Выполняющийся alert",
      "Экранированный текст как есть, без выполнения скрипта",
      "Скрипт как компонент"
    ],
    "correctIndex": 2,
    "explanation": "Интерполяция экранирует HTML, поэтому разметка становится текстом: по умолчанию Vue трактует значения как текст.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "```ts\n// handler checks seats > availableSeats and throws 422 'Not enough seats'\n```\nПочему здесь 422, а не 400?",
    "options": [
      "Статусы взаимозаменяемы как ярлыки",
      "422 означает падение сервера",
      "400 предназначен для маршрутов",
      "Синтаксис в порядке, но запрос конфликтует с текущим состоянием или правилами"
    ],
    "correctIndex": 3,
    "explanation": "Семантический конфликт соответствует статусу необрабатываемого содержимого, поэтому клиент может показать причину нехватки мест: ошибка относится к предметной области.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "```vue\n<form @submit.prevent=\"save\"><input v-model=\"form.title\" /><button>Save</button></form>\n```\nОтправка формы...",
    "options": [
      "Всегда отправляет GET на тот же URL",
      "Нативно перезагружает страницу",
      "Пререндерит заголовок",
      "Вызывает save в JS без перезагрузки документа"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор prevent останавливает нативную отправку, поэтому транспортом управляет обработчик: приложение остаётся смонтированным.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "```ts\nconst { pending, execute } = useFetch('/api/booking', { method: 'POST', body: form, immediate: false })\n// button :disabled=\"pending\" @click=\"execute()\"\n```\nВо время запроса кнопка...",
    "options": [
      "Отключена, пока pending равен true",
      "Отправляет снова и снова без эффекта",
      "Превращается в ссылку",
      "Навсегда скрывает форму"
    ],
    "correctIndex": 0,
    "explanation": "pending привязан к состоянию элемента управления, поэтому дубли блокируются: интерфейс отражает выполняющийся запрос.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "```ts\nconst fd = new FormData()\nfd.append('title', 'Aurora')\nfd.append('ticket', file)\nawait $fetch('/api/tickets', { method: 'POST', body: fd })\n```\nЧтение multipart на сервере находит...",
    "options": [
      "Только ключи JSON",
      "Поле title со значением Aurora и часть ticket с файлом",
      "Только параметры запроса",
      "Ничего: FormData требует JSON"
    ],
    "correctIndex": 1,
    "explanation": "Части multipart несут и поля, и файлы, поэтому сервер читает и то и другое: кодирование разделяет части по именам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "```ts\nconst file = input.files[0]\nawait $fetch('/api/upload', { method: 'POST', body: { file } })\n// user chose no file\n```\nРиск в этом коде...",
    "options": [
      "Сервер угадывает файл",
      "Нет риска: files[0] существует всегда",
      "file равно undefined, и загрузка бессмысленна или падает",
      "Он превращается в текст Aurora"
    ],
    "correctIndex": 2,
    "explanation": "Пустой выбор даёт undefined, поэтому незащищённая загрузка ломается: отправлять нечего.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/bookings', { method: 'POST', body: form }) }\ncatch (e) { fieldError.value = e.data?.message }\n```\nОтвет 422 от сервера отображает...",
    "options": [
      "Обязательно пререндеренную страницу ошибки",
      "Пустое состояние успеха",
      "Только лог в консоли, невидимый пользователям",
      "Сообщение сервера рядом с обработкой соответствующего поля"
    ],
    "correctIndex": 3,
    "explanation": "Перехваченные ошибки попадают в состояние интерфейса, поэтому пользователи видят причину: обработчик выводит сообщение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "error-handling"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "```vue\n<form @submit=\"save\">\n```\nБез .prevent в SPA на Nuxt отправка...",
    "options": [
      "Вызывает нативную отправку или перезагрузку браузера вместо работы внутри приложения",
      "Всегда автоматически перехватывается роутером Nuxt",
      "Не делает вообще ничего",
      "Пререндерит форму"
    ],
    "correctIndex": 0,
    "explanation": "Без prevent поведение по умолчанию остаётся за браузером, поэтому документ перезагружается: ни один обработчик не перехватил событие.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "```ts\n// after successful POST\nform.title = ''; form.seats = 1; saved.value = true\n```\nЗачем здесь сбрасывать поля?",
    "options": [
      "Чтобы удалить данные на сервере",
      "Чтобы показать чистую форму для следующего ввода и состояние успеха",
      "Чтобы очистить куки",
      "Чтобы отключить валидацию"
    ],
    "correctIndex": 1,
    "explanation": "Завершение меняет состояние интерфейса, поэтому устаревшие значения не провоцируют повторную отправку: успех подтверждён.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "```ts\nfd.append('email', form.email)\nfd.append('note', form.note)\n// server reads multipart fields\n```\nСервер может прочитать note, потому что...",
    "options": [
      "Файлы переносят текстовые поля",
      "Примечания становятся параметрами запроса",
      "Именованные части имеют ключи в теле multipart",
      "JSON создаётся автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Имена частей адресуют значения, поэтому поля переживают передачу: multipart — это контейнер с метками.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "```vue\n<input v-model=\"form.email\" type=\"email\" required>\n```\nВвод, а затем чтение form.email при отправке даёт...",
    "options": [
      "Сам элемент input",
      "Адрес, проверенный сервером",
      "Всегда пустую строку",
      "Текущее введённое значение из реактивного состояния"
    ],
    "correctIndex": 3,
    "explanation": "v-model синхронизирует состояние на каждое нажатие, поэтому отправка читает актуальный текст: привязка отражает содержимое поля.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "```ts\nawait $fetch('/api/contact', { method: 'POST', body: { name: 'Ann', msg: 'Hi' } })\n```\nСерверный readBody получает...",
    "options": [
      "Объект { name: 'Ann', msg: 'Hi' }",
      "Параметры запроса",
      "Части файлов FormData",
      "Только строку name"
    ],
    "correctIndex": 0,
    "explanation": "Тела JSON разбираются в объекты, поэтому поля приходят структурированными: кодировка содержимого была JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Timetable', robots: 'noindex' })\n```\nОтрисованный head включает...",
    "options": [
      "Заголовок Timetable и мета-тег robots noindex",
      "Только заголовок, robots игнорируется",
      "Автоматически каноническую ссылку",
      "JSON-LD по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta выводит каждое сопоставленное поле, поэтому robots тоже рендерится: композабл переводит опции в мета-теги.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogType: 'article', ogTitle: 'Harbour news', ogUrl: 'https://example/news' })\n```\nКраулер соцсетей читает...",
    "options": [
      "Только заголовок документа",
      "Теги og:type article, og:title и og:url",
      "Карточку Twitter, выведенную по умолчанию",
      "Параметры маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Опции с префиксом og становятся свойствами Open Graph, поэтому type, title и url появляются: сопоставление прямое.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "```ts\nuseHead({ htmlAttrs: { lang: 'fr' } })\n```\nОтрисованный документ начинается с...",
    "options": [
      "Мета-тега с именем lang",
      "<html только в браузере после гидрации",
      "<html lang=\"fr\" ...>",
      "Без изменений элемента html"
    ],
    "correctIndex": 2,
    "explanation": "htmlAttrs применяются к корневому элементу, поэтому SSR-вывод содержит lang: конфигурация head действует на весь документ.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "```ts\nuseHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@type': 'Article' }) }] })\n```\nЭто внедряет...",
    "options": [
      "Определение маршрута",
      "Исполняемый скрипт отслеживания",
      "Таблицу стилей",
      "Скрипт структурированных данных JSON-LD в head"
    ],
    "correctIndex": 3,
    "explanation": "Записи script с типом ld+json встраивают блоки данных, поэтому парсеры расширенных результатов могут их прочитать: тип помечает содержимое.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ twitterCard: 'summary_large_image', twitterTitle: 'Ferries' })\n```\nhead содержит...",
    "options": [
      "Мета-тег twitter:card large-image и twitter:title",
      "og:type, принудительно равный website",
      "Только description",
      "Канонический тег"
    ],
    "correctIndex": 0,
    "explanation": "Поля Twitter сопоставляются со своими мета-именами, поэтому карточки рендерятся большими: композабл переводит их.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'canonical', href: 'https://example.com/pricing' }] })\n```\nНа /pricing?plan=pro это объявляет...",
    "options": [
      "Перенаправление на plan=pro",
      "Чистый URL pricing как канонический, несмотря на вариант с параметром запроса",
      "Путь с параметром запроса как основной",
      "Канонического тега нет: параметр запроса его блокирует"
    ],
    "correctIndex": 1,
    "explanation": "href канонического тега задан явно, поэтому варианты сводятся к объявленному URL: краулеры уважают эту ссылку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Guide', description: 'Install steps' })\n// page is SSR\n```\nВывод curl для страницы показывает...",
    "options": [
      "Комментарии CSS",
      "Только после выполнения JS",
      "title и meta description в head первого ответа",
      "JSON API"
    ],
    "correctIndex": 2,
    "explanation": "SSR рендерит head во время серверного рендеринга, поэтому curl видит теги: они часть документа.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "```vue\n<!-- layout useSeoMeta title 'Site', page useSeoMeta title 'Pricing' -->\n```\nВкладка браузера показывает...",
    "options": [
      "Пустой заголовок из-за конфликта",
      "Site: макеты всегда побеждают",
      "Site | Pricing через конкатенацию",
      "Pricing: вызов уровня страницы побеждает в своей области"
    ],
    "correctIndex": 3,
    "explanation": "Вложенные вызовы head переопределяют внешние значения по умолчанию, поэтому побеждает заголовок страницы: приоритет решает близость области видимости.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "layouts"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "```ts\nuseHead({ titleTemplate: (t) => `${t} - Ferry Tales` })\n// page title Timetables\n```\nЗаголовок документа становится...",
    "options": [
      "Timetables - Ferry Tales",
      "Ferry Tales - Timetables",
      "Только Timetables: функции игнорируются",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Функциональные шаблоны получают исходный заголовок, поэтому применяется пользовательское форматирование: шаблон является колбэком.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogImage: '/og-ferries.jpg', ogImageAlt: 'Ferry at pier' })\n```\nСоциальный предпросмотр получает...",
    "options": [
      "Сгенерированный файл изображения",
      "URL og:image и текст og:image:alt",
      "Автоматически большую карточку Twitter",
      "Остаётся только заголовок"
    ],
    "correctIndex": 1,
    "explanation": "Поля изображения выводят соответствующие теги, поэтому предпросмотр показывает картинку правильно: альтернативный текст идёт вместе с метаданными изображения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "```ts\ndevtools: { enabled: false }\n// developer runs npx nuxi devtools\n```\nВ чём смысл отключать его здесь?",
    "options": [
      "Продакшен-сборки ускоряются уже от одного этого",
      "Панель не будет доступна в этой среде разработки",
      "Маршруты скрываются от роутера",
      "Модули перестают загружаться"
    ],
    "correctIndex": 1,
    "explanation": "Флаг enabled управляет отдачей панели, поэтому отключение скрывает инструмент: доступ к нему включается явно.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# terminal prints a DevTools URL\n```\nОткрытие этого URL...",
    "options": [
      "Собирает продакшен-артефакт",
      "Разворачивает превью",
      "Показывает панель DevTools, подключённую к приложению в режиме разработки",
      "Открывает админку базы данных"
    ],
    "correctIndex": 2,
    "explanation": "Сервер разработки выводит адрес панели, поэтому осмотр начинается с него: инструмент отдаётся локально.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "```\n# DevTools Payload view for /times shows key ferry-times = [...]\n```\nРазработчик использует это, чтобы проверить...",
    "options": [
      "Состояние Git",
      "Содержимое CSS-бандла",
      "Нагрузку на процессор сервера",
      "Что сериализованные данные times действительно дошли до клиента"
    ],
    "correctIndex": 3,
    "explanation": "Ключи Payload можно просмотреть, поэтому поток данных подтверждается: DevTools читает сериализованное состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "```\n# @nuxt/image expected but <NuxtImg> is unresolved\n# developer opens Modules tab\n```\nЧто они проверяют?",
    "options": [
      "Зарегистрирован и загружен ли модуль изображений",
      "Есть ли изображения в каталоге public",
      "Кэш браузера",
      "Параметры маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Неразрешённые компоненты часто означают незагруженные модули, поэтому вкладка подтверждает регистрацию: загруженные модули в ней перечислены.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules",
      "image-module"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "```\n# /users/7 renders the wrong page\n# developer opens Pages/routes view\n```\nЭтот экран отвечает на вопрос...",
    "options": [
      "Какой CSS-файл победил",
      "Какая запись маршрута совпала и с какими параметрами",
      "Какие куки были установлены",
      "Какой провайдер изображений загрузился"
    ],
    "correctIndex": 1,
    "explanation": "Просмотр маршрутов показывает совпавшую запись, поэтому путаница с параметрами или файлами разрешается: сопоставление отображается.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "dynamic-routes"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n# production preview\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\nПочему оставлять это включённым в продакшене сомнительно?",
    "options": [
      "Это меньше минифицирует",
      "Это отключает SSR",
      "Это может раскрыть посетителям внутренности отладки",
      "Это ломает ассеты"
    ],
    "correctIndex": 2,
    "explanation": "Доступ к инструментам разработки в продакшене расширяет поверхность атаки, поэтому разумное значение по умолчанию — выключено: инструменты раскрывают внутренности.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "security",
      "deployment"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "```\n# After navigation data looks stale\n# developer inspects payload keys in DevTools instead of adding logs\n```\nОни рассчитывают найти...",
    "options": [
      "Секреты конфигурации сборки",
      "Исходный код сервера",
      "Пароли пользователей",
      "Свежие или старые сериализованные данные лежат под ожидаемым ключом"
    ],
    "correctIndex": 3,
    "explanation": "Просмотр Payload отделяет проблемы с получением данных от проблем с рендерингом: сохранённые значения видны.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "```\n# Timeline view shows a long task on page load\n```\nСледующий шаг диагностики...",
    "options": [
      "Определить, какая работа блокирует главный поток в режиме разработки",
      "Глобально отключить SSR",
      "Удалить компоненты",
      "Быстрее выкатить в продакшен"
    ],
    "correctIndex": 0,
    "explanation": "Тайминги указывают на тяжёлые фазы, поэтому профилирование направляет оптимизацию: виновник локализован.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "```ts\n// module contributes a custom DevTools tab showing its cache\n```\nГде появляется эта панель?",
    "options": [
      "Как публичный маршрут страницы",
      "Внутри DevTools рядом со встроенными вкладками",
      "Только в CSS-инструментах разработчика браузера",
      "В .output"
    ],
    "correctIndex": 1,
    "explanation": "Вкладки модулей размещаются в той же панели, поэтому состояние функции можно просмотреть: вкладки встраиваются в оболочку.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "```\n# Versions in DevTools overview mismatch docs (Nuxt 3 vs project 4)\n```\nРазработчик понимает...",
    "options": [
      "Маршруты нужно переименовать",
      "CSS сломан",
      "Подозреваемых API может не быть в этой мажорной версии",
      "База данных недоступна"
    ],
    "correctIndex": 2,
    "explanation": "Видимость версий объясняет отсутствующие возможности, поэтому расхождение с документацией подтверждается или исключается: мажорные версии различаются.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "```bash\nPORT=8080 node .output/server/index.mjs\n```\nНа Node-хосте этот сервер слушает...",
    "options": [
      "Всегда порт 443",
      "Порт 3000, жёстко заданный Nuxt",
      "Порт 8080 из переменной окружения",
      "Без порта, только бессерверный режим"
    ],
    "correctIndex": 2,
    "explanation": "Node-сборка Nitro учитывает PORT, поэтому назначение платформы работает: среда исполнения читает окружение при запуске.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "```\nApp served under https://example.com/portal/ but built with default baseURL\nAssets request /_nuxt/... and 404\n```\nИсправление — пересобрать с...",
    "options": [
      "Серверным маршрутом",
      "Только изменением CSS",
      "Удалением .output",
      "app.baseURL '/portal/' и соответствующей настройкой префикса ассетов"
    ],
    "correctIndex": 3,
    "explanation": "Пути с префиксом должны быть зашиты в генерируемые URL, поэтому пересборка с нужной конфигурацией исправляет ситуацию: ссылки на ассеты генерируются.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "```ts\n// server/api/health.get.ts returns { ok: true }\n```\nПроверка /api/health после развёртывания подтверждает...",
    "options": [
      "Что сервер Nitro отвечает, а обработчики работают",
      "Текст HTML главной страницы",
      "Содержимое базы данных",
      "Git-коммит"
    ],
    "correctIndex": 0,
    "explanation": "Простейший обработчик доказывает работу среды исполнения, поэтому готовность проверяется: запрос проходит по серверным путям кода.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "```bash\n# same .output artifact to staging and prod\nNUXT_PUBLIC_API_BASE=https://staging-api.example node .output/server/index.mjs\n```\nПубличный базовый адрес API различается, потому что...",
    "options": [
      "Артефакт пересобирался под каждый хост",
      "Окружение внедряется при старте сервера для каждого развёртывания",
      "Браузеры угадывают хост",
      "CSS-переменные переопределяют конфигурацию"
    ],
    "correctIndex": 1,
    "explanation": "Один артефакт читает разное окружение, поэтому поведение различается по развёртываниям: конфигурация времени выполнения — это данные на старте.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "```bash\nnpx nuxi preview\n```\nЭта команда...",
    "options": [
      "Только пререндерит",
      "Запускает сервер разработки с HMR",
      "Локально отдаёт продакшен-сборку для финальной проверки",
      "Публикует автоматически"
    ],
    "correctIndex": 2,
    "explanation": "preview работает с .output, поэтому всплывают проблемы, характерные только для продакшена: артефакт запускается так, как при развёртывании.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "```\nLatest deploy is broken; previous .output artifact retained\n```\nСамый быстрый откат...",
    "options": [
      "Пересобрать в режиме разработки",
      "Поправить исходники и понадеяться",
      "Удалить переменные окружения",
      "Заново развернуть предыдущий артефакт без изменений"
    ],
    "correctIndex": 3,
    "explanation": "Неизменяемые артефакты откатываются чисто, поэтому повторное развёртывание прежних байтов восстанавливает сервис: никто их не менял.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n// app relies on POST /api/bookings at runtime\n```\nНа статическом хосте бронирования...",
    "options": [
      "Не имеют живого обработчика: пресет не подходил этому приложению",
      "Выполняются в браузере как серверный код",
      "Становятся статическими файлами на каждый POST",
      "Работают через резервные перезаписи"
    ],
    "correctIndex": 0,
    "explanation": "Статический хостинг не выполняет обработчики, поэтому API времени выполнения исчезают: пресет выдаёт только файлы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "```bash\nnpm ci && npm run build\n# in CI, lockfile mismatched\n```\nОжидаемое поведение CI с npm ci...",
    "options": [
      "Автоматически обновить файл блокировки",
      "Явно упасть вместо тихой установки других версий",
      "Пропустить сборку",
      "Всё равно развернуть"
    ],
    "correctIndex": 1,
    "explanation": "Чистая установка соблюдает файл блокировки, поэтому ошибка несовпадения проявляется: воспроизводимость и есть цель.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "```ts\napp: { cdnURL: 'https://cdn.example/assets/' }\n```\nСобранные страницы ссылаются на JS/CSS-ассеты из...",
    "options": [
      "Серверных маршрутов",
      "Только корня источника приложения",
      "Настроенного для ассетов источника CDN",
      "URL базы данных"
    ],
    "correctIndex": 2,
    "explanation": "cdnURL переписывает сгенерированные URL ассетов, поэтому статические файлы загружаются с CDN: сборка выдаёт абсолютные ссылки.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "```\nDeployed serverless function: first request after idle is slow\n```\nВероятная причина...",
    "options": [
      "Именование файлов маршрутов",
      "Истечение срока пререндеренного HTML",
      "Размер куки",
      "Холодный старт, будящий экземпляр функции"
    ],
    "correctIndex": 3,
    "explanation": "Экземпляры по требованию инициализируются на первом запросе, поэтому задержка подскакивает: тёплой среды исполнения не было.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "```ts\nimport { setup, url } from '@nuxt/test-utils/e2e'\nawait setup({})\nconst data = await $fetch(url('/api/health'))\n```\nurl() даёт...",
    "options": [
      "Замоканный ответ",
      "Продакшен-URL",
      "Путь к файлу обработчика",
      "Базовый URL временного тестового сервера"
    ],
    "correctIndex": 3,
    "explanation": "Функция setup назначает случайный порт, поэтому url() разрешает его: тесты должны обращаться к реальному слушателю.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "```ts\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.get('button').trigger('click')\nexpect(wrapper.text()).toContain('1')\n```\nУтверждение доказывает...",
    "options": [
      "Что обработка клика обновила реактивный текст в контексте Nuxt",
      "Что в SSR-выводе была 1",
      "Что серверный маршрут работает",
      "Что CSS применился"
    ],
    "correctIndex": 0,
    "explanation": "Взаимодействие со смонтированным компонентом проверяет реактивность, поэтому изменение текста подтверждает поведение: тестовая обвязка запустила компонент.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "```ts\nmockNuxtImport('useRoute', () => () => ({ params: { id: '7' } }))\n```\nТестируемые компоненты, вызывающие useRoute, видят...",
    "options": [
      "Всегда реальные параметры роутера",
      "params.id '7' из фабрики мока",
      "undefined: мокам нужны серверы",
      "Компонент страницы"
    ],
    "correctIndex": 1,
    "explanation": "Фабричные моки заменяют композабл, поэтому тесты управляют состоянием маршрута: импорт перехватывается.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// component useFetch('/api/ferries')\n```\nДанные компонента...",
    "options": [
      "Пусты, потому что сервер не запущен",
      "Живой продакшен-ответ",
      "Зарегистрированный поддельный список паромов",
      "CSS-ассет"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация перехватывает запросы внутри процесса, поэтому поддельный ответ проходит: тестовое приложение его отдаёт.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "```ts\nconst res = await $fetch(url('/api/missing'), { catch: true })\n```\nС fetch, перехватывающим ошибки, тест может утверждать...",
    "options": [
      "Замоканный 200",
      "Только HTML-содержимое",
      "Ничего о статусе",
      "Статус 404 от реальной маршрутизации тестового сервера"
    ],
    "correctIndex": 3,
    "explanation": "Реальные HTTP-ответы несут статус, поэтому утверждения проверяют контракты: сервер действительно ответил.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "```ts\n// Counter needs useState in setup\nconst wrapper = await mountSuspended(Counter)\n```\nПо сравнению с обычным mount это добавляет...",
    "options": [
      "Контекст приложения Nuxt, чтобы работал useState",
      "Настоящее окно браузера",
      "Результат продакшен-сборки",
      "Обязательный перехват сети"
    ],
    "correctIndex": 0,
    "explanation": "Монтирование с учётом Nuxt предоставляет сервисы приложения, поэтому композаблы разрешаются: обвязка поднимает экземпляр приложения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-state"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/prices', { method: 'POST', handler: () => ({ saved: true }) })\n```\nPOST-запрос $fetch в тесте получает...",
    "options": [
      "405, потому что эндпоинты только для GET",
      "{ saved: true } от зарегистрированного обработчика",
      "Живые данные вышестоящего сервиса",
      "Ничего: регистрация только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "Регистрация с учётом метода эмулирует маршруты, поэтому POST-заглушки отвечают: обработчики задают поведение.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "```ts\n// spec file named ferry.spec.ts in tests/\n```\nОбнаружение тестов Vitest...",
    "options": [
      "Требует ручной регистрации в приложении",
      "Игнорирует его, пока он не переименован в .test.vue",
      "Подхватывает его по шаблону .spec.ts",
      "Запускается только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Включение по шаблону glob основано на соглашениях, поэтому имя имеет значение: раннер собирает совпадающие пути.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "```vue\n<!-- component awaits useFetch in setup -->\nconst wrapper = await mountSuspended(Report)\n```\nСразу после того, как mountSuspended завершится...",
    "options": [
      "Сначала должен выполниться SSR",
      "Запрос навсегда остаётся в ожидании",
      "Существует только запасной вариант",
      "Асинхронный setup завершился, и данные отрисованы"
    ],
    "correctIndex": 3,
    "explanation": "mountSuspended дожидается завершения setup, поэтому утверждения видят готовые данные: промис разрешился.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "```ts\nconst html = await $fetch(url('/'))\nexpect(html).toContain('Harbour Ferries')\n```\nЭто e2e-утверждение проверяет...",
    "options": [
      "Что SSR-HTML тестового сервера содержит заголовок",
      "Только клиентскую гидратацию",
      "Замоканный рендер компонента",
      "CSS-классы"
    ],
    "correctIndex": 0,
    "explanation": "Запрос документа проверяет серверный рендеринг, поэтому наличие контента доказано: ответ пришёл по HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "ssr"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "```ts\nimage: { presets: { card: { modifiers: { width: 640, format: 'webp' } } } }\n// <NuxtImg src=\"/x.jpg\" preset=\"card\" />\n```\nКомпонент запрашивает...",
    "options": [
      "Вариант WebP шириной 640px из именованного пресета",
      "Исходный нетронутый файл",
      "Маршрут с именем card",
      "CSS из пресета"
    ],
    "correctIndex": 0,
    "explanation": "Модификаторы пресета применяются по имени, поэтому вывод преобразуется, так как конфигурация определяет набор один раз.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1200\" height=\"600\" fetchpriority=\"high\" />\n```\nПочему здесь fetchpriority high?",
    "options": [
      "Это глобально отключает ленивую загрузку",
      "Главное изображение, вероятно, является элементом LCP и должно загружаться раньше",
      "Это сильнее сжимает",
      "Это задаёт alt-текст"
    ],
    "correctIndex": 1,
    "explanation": "Подсказки приоритета упорядочивают конкурирующие запросы, поэтому главное изображение получает пропускную способность в первую очередь, так как браузеру сообщили, что оно важно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/team.jpg\" width=\"400\" height=\"400\" loading=\"lazy\" />\n<!-- below the fold in a long page -->\n```\nПоведение загрузки...",
    "options": [
      "Блокируется до клика",
      "Немедленно с высоким приоритетом",
      "Откладывается до приближения к вьюпорту благодаря ленивой загрузке",
      "Блокируется на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Ленивые изображения экономят начальную пропускную способность, поэтому файлы ниже первого экрана ждут, так как браузер снижает приоритет загрузок за пределами экрана.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "```vue\n<NuxtPicture src=\"/banner.jpg\" width=\"1600\" height=\"900\">\n  <source media=\"(max-width: 700px)\" srcset=\"/banner-mobile.jpg\">\n</NuxtPicture>\n```\nТелефон шириной 390px показывает...",
    "options": [
      "Только заглушку",
      "Десктопный баннер, обрезанный только средствами CSS",
      "Оба изображения друг над другом",
      "Мобильный источник, выбранный по медиаусловию"
    ],
    "correctIndex": 3,
    "explanation": "Источники Picture подбирают кадрирование под каждый вьюпорт, поэтому телефон получает свою обрезку, так как её выбирает сопоставление медиазапросов.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/photo.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" />\n```\nНа 2x-дисплее Retina браузер может загрузить...",
    "options": [
      "Вариант плотности 2x для чёткости",
      "Только увеличенный файл 1x",
      "Две копии, показанные одновременно",
      "Ленивую миниатюру"
    ],
    "correctIndex": 0,
    "explanation": "Кандидаты плотности позволяют подходящим дисплеям выбрать лучший вариант, поэтому чёткость соответствует железу, так как srcset предлагает варианты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/card.jpg\" width=\"600\" height=\"300\" fit=\"cover\" />\n```\nКвадратное исходное изображение в этом блоке будет...",
    "options": [
      "Искажено ровно до 2:1",
      "Обрезано для заполнения 2:1, а не растянуто",
      "Всегда показано с широкими чёрными полями",
      "Отклонено как неправильное соотношение"
    ],
    "correctIndex": 1,
    "explanation": "Поведение cover обрезает излишки, поэтому блок заполняется без искажений, так как обработка соотношения сторон задана явно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/logo.png\" alt=\"\" />\n<!-- decorative divider -->\n```\nПустой alt корректно обозначает...",
    "options": [
      "Сломанное изображение",
      "Всегда ошибку отсутствия alt",
      "Декоративное изображение, которое вспомогательные технологии игнорируют",
      "Провал в SEO"
    ],
    "correctIndex": 2,
    "explanation": "Пустой alt — соглашение для декоративных изображений, поэтому скринридеры их пропускают, так как смысл не передаётся.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/missing.jpg\" alt=\"Ferry timetable chart\" />\n```\nЕсли файл отдаёт 404, пользователи с выключенными изображениями всё равно увидят...",
    "options": [
      "Фоновое изображение CSS",
      "Совсем ничего",
      "Страницу ошибки маршрута",
      "Alt-описание отсутствующей диаграммы"
    ],
    "correctIndex": 3,
    "explanation": "Alt-текст служит запасным отображением, поэтому смысл сохраняется, так как текст заменяет не загрузившиеся изображения.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" format=\"avif\" />\n```\nКогда NuxtImg генерирует запасные варианты Picture, старые браузеры...",
    "options": [
      "Всё ещё могут получить совместимый формат из источников",
      "Не смогут отобразить ни одно изображение",
      "Получат AVIF-байты в любом случае",
      "Всегда видят только alt-текст"
    ],
    "correctIndex": 0,
    "explanation": "Согласование форматов сохраняет запасные варианты, поэтому решают возможности браузера, так как источники перечисляют альтернативы по порядку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/gallery.jpg\" placeholder />\n```\nПока загружается полноразмерное изображение, пользователи видят...",
    "options": [
      "Пустое «прыгающее» место",
      "Размытую миниатюрную заглушку, заполняющую зарезервированный блок",
      "Только alt-текст",
      "Страницу ошибки"
    ],
    "correctIndex": 1,
    "explanation": "Заглушки сглаживают воспринимаемую загрузку, поэтому зарезервированный по соотношению сторон блок показывает превью, так как размеры объявлены.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', weights: [400, 700] }] }\n```\nСтраницы, использующие полужирный Inter, загрузят...",
    "options": [
      "Все когда-либо созданные начертания Inter",
      "Нужны только обычное и полужирное начертания, а не все",
      "Только системный запасной шрифт",
      "Шрифт со стороннего CDN во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Объявленные начертания ограничивают сгенерированные варианты, поэтому браузер скачивает нужные файлы, так как перечисление отсекло остальные.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "```css\nbody { font-family: 'Inter', Arial, sans-serif; }\n```\nЕсли @nuxt/fonts регистрирует Inter, а Inter не загрузился, что увидят пользователи?",
    "options": [
      "Шрифт serif, навязанный модулем",
      "Ничего, пустую страницу",
      "Arial, затем общий запасной sans-serif",
      "Страницу ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Стек шрифтов опускается по цепочке при сбое, поэтому читаемый текст сохраняется, так как запасные варианты упорядочены.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', display: 'swap' }] }\n```\nПри медленной сети заголовки сначала отрисовываются...",
    "options": [
      "Растровым изображением текста",
      "Невидимыми, пока не загрузится Inter",
      "Inter сразу из серверного текста",
      "Запасным шрифтом, затем заменой на Inter после загрузки"
    ],
    "correctIndex": 3,
    "explanation": "Режим swap сначала показывает запасной шрифт, поэтому чтение не блокируется, так как шрифт приходит асинхронно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/fonts']\nfonts: { families: [{ name: 'Roboto', provider: 'google' }] }\n```\nПри сборке с самохостингом файлы Roboto...",
    "options": [
      "Скачиваются и собираются локально для сайта",
      "Загружаются с Google при каждом запросе посетителя",
      "Игнорируются, если CSS на них не ссылается",
      "Преобразуются в изображения"
    ],
    "correctIndex": 0,
    "explanation": "Провайдер разрешается во время сборки, а ресурсы локализуются, поэтому сторонние вызовы во время выполнения исчезают, так как доставка идёт с собственного домена.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "```ts\nfonts: { adjustFontFallbacks: false }\n// Inter used in hero heading\n```\nПринятый здесь компромисс...",
    "options": [
      "Полное отсутствие шрифтов",
      "Больше сдвига макета при замене запасного шрифта на Inter",
      "Более быстрый SSR-текст",
      "Меньший HTML"
    ],
    "correctIndex": 1,
    "explanation": "Нескорректированные запасные шрифты не совпадают по метрикам, поэтому перекомпоновка усиливается, так как размеры не выровнены под реальное начертание.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "```ts\nfamilies: [{ name: 'Fraunces', styles: ['normal', 'italic'] }]\n```\nКурсивный заголовок...",
    "options": [
      "Перейдёт на системный курсивный serif",
      "Всегда синтезирует наклон из обычного",
      "Использует курсивное начертание, если оно сгенерировано или загружено",
      "Не отрисуется"
    ],
    "correctIndex": 2,
    "explanation": "Объявленные стили генерируют соответствующие начертания, поэтому стилизованный текст использует настоящий курсив, так как семейство его включает.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "```css\nh1 { font-family: 'Fraunces', Georgia, serif; font-weight: 700; }\n```\nЕсли настроено только начертание 400, жирные заголовки...",
    "options": [
      "Блокируют отрисовку",
      "Автоматически загрузят 700 с Google во время выполнения",
      "Отрисуются тонкими как 400",
      "Могут синтезировать полужирный или откатиться на запасной с заметным несовпадением веса"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствующие начертания не скачиваются, поэтому браузер подделывает их или переходит на запасной, так как существуют только объявленные начертания.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "```\nSite is French-only, font configured with latin subset only\n```\nНеожиданный кириллический символ кавычки...",
    "options": [
      "Перейдёт на другой системный шрифт для этого глифа",
      "Сломает всю строку",
      "Обязательно отрисуется как «тофу» в брендовом шрифте",
      "Вызовет сбой SSR"
    ],
    "correctIndex": 0,
    "explanation": "Запасной шрифт для каждого глифа заполняет пробелы, поэтому отсутствующее покрытие деградирует локально, так как стеки шрифтов применяются по символам.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "```ts\n// variable font family configured, CSS uses font-weight 100..900 range via one face\n```\nСмена начертания в интерфейсе стоит...",
    "options": [
      "Нового файла на каждое начертание",
      "Без лишней загрузки файла, интерполяция в браузере",
      "Повторного рендера на сервере",
      "Смены маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Вариативные шрифты интерполируют оси, поэтому начертания бесплатны после единственной загрузки, так как файл содержит весь диапазон.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "```css\n@font-face { font-family: 'Inter'; src: url(/fonts/inter.woff2) format('woff2'); }\n```\nКогда Inter управляет @nuxt/fonts, рукописный @font-face...",
    "options": [
      "Отключает самохостинг",
      "Обязателен для работы модуля",
      "Является ненужным дублированием: модуль уже выдаёт начертания",
      "Только глобально задаёт имя семейства"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированные модулем начертания покрывают регистрацию, поэтому ручные правила дублируют их, так как вывод @font-face принадлежит конвейеру.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "```vue\n<!-- Parent.vue scoped -->\n<style scoped>.title { color: red; }</style>\n<!-- Child.vue renders <span class=\"title\"> internally -->\n```\nВнутренний span дочернего компонента...",
    "options": [
      "Красный только на сервере",
      "Красный, так как классы глобальны",
      "Не становится красным из-за scoped CSS родителя",
      "Скрыт scoped CSS"
    ],
    "correctIndex": 2,
    "explanation": "Внутренние элементы дочернего компонента не имеют хеша родителя, поэтому правило не срабатывает, так как атрибуты области видимости привязаны к компоненту.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "```vue\n<style scoped>\n.panel :deep(.inner) { border: 1px solid navy; }\n</style>\n```\nЭто стилизует...",
    "options": [
      "Переходы маршрутов",
      "Только сам элемент .panel",
      "Глобальный .inner везде",
      "Элементы .inner внутри дочерних компонентов в пределах .panel"
    ],
    "correctIndex": 3,
    "explanation": ":deep пробивает границу области видимости, поэтому вложенные внутренние элементы совпадают, так как требование хеша снимается после комбинатора.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "```vue\n<style module>.btn { padding: 8px; }</style>\n<template><button :class=\"$style.btn\">Go</button></template>\n```\n$style.btn разрешается в...",
    "options": [
      "Сгенерированный хешированный класс для .btn",
      "Глобальный класс с буквальной строкой \"btn\"",
      "Маршрут с именем btn",
      "Объект inline-стилей"
    ],
    "correctIndex": 0,
    "explanation": "Привязки модуля сопоставляют имена со сгенерированными классами, поэтому коллизии исключены, так как идентификатор переписывается.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/base.css', '~/assets/theme.css']\n/* both: h1 { font-size: ... } equal specificity */\n```\nПобеждающее правило h1 берётся из...",
    "options": [
      "base.css, первый зарегистрированный всегда побеждает",
      "theme.css, более позднего в массиве",
      "Ни из чего, порядок игнорируется",
      "Scoped-стилей компонента"
    ],
    "correctIndex": 1,
    "explanation": "При равной специфичности решает порядок в исходнике, поэтому побеждает более поздняя таблица, так как каскад последователен.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "```ts\ncss: ['some-lib/dist/lib.css', '~/assets/main.css']\n```\nПервая запись...",
    "options": [
      "Создаёт маршрут для lib.css",
      "Загружает её во время выполнения с CDN",
      "Собирает эту таблицу стилей библиотеки из node_modules",
      "Завершается ошибкой, так как разрешены только файлы проекта"
    ],
    "correctIndex": 2,
    "explanation": "Пути пакетов разрешаются через сборщик, поэтому CSS библиотеки встраивается в каскад, так как Vite импортирует его.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */\n.hero { background-image: url('../img/hero.png'); }\n```\nПосле сборки сгенерированный URL фона...",
    "options": [
      "Удаляется Nuxt",
      "Остаётся ../img/hero.png и буквально не работает",
      "Становится серверным маршрутом",
      "Указывает на обработанную и хешированную копию ресурса"
    ],
    "correctIndex": 3,
    "explanation": "Сборщики переписывают ссылки url(), поэтому сгенерированные пути корректны, так как ресурсы копируются и переименовываются.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'stylesheet', href: '/vendor.css' }] })\n```\nОткуда берётся /vendor.css?",
    "options": [
      "Публичный файл, отдаваемый как есть, не собираемый конфигурацией css",
      "Из конвейера обработки массива css",
      "Из блока стилей компонента",
      "Из хранилища Nitro"
    ],
    "correctIndex": 0,
    "explanation": "Ссылки в head напрямую указывают на документы, поэтому сборка не происходит, так как href отдаётся дословно.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "```vue\n<style lang=\"scss\">\n$brand: navy;\n.title { color: $brand; }\n</style>\n```\nЕсли установлен sass, отрисованный цвет заголовка...",
    "options": [
      "Буквальный текст $brand",
      "navy из скомпилированной переменной",
      "Красный по умолчанию",
      "Без стилей, scss не поддерживается"
    ],
    "correctIndex": 1,
    "explanation": "Компиляция Sass разрешает переменные, поэтому вывод CSS содержит значение, так как предобработка выполнилась.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "```vue\n<!-- Parent scoped: .card { margin: 12px; } -->\n<!-- Child root element has class card -->\n```\nКорневой элемент дочернего компонента...",
    "options": [
      "Становится обёрткой маршрута",
      "Игнорирует его, как внутренние элементы",
      "Получает отступ, так как корень наследует область видимости родителя",
      "Теряет собственные классы"
    ],
    "correctIndex": 2,
    "explanation": "Корни дочерних компонентов несут id области видимости родителя для внешней раскладки, поэтому .card применяется, так как корень помечен.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "```css\n/* public/print.css linked via useHead */\n@page { margin: 2cm; }\n```\nЭтот файл...",
    "options": [
      "Хешируется сборщиком",
      "Автоматически компилируется Sass",
      "Ограничен областью видимости компонента",
      "Отдаётся дословно из public без обработки"
    ],
    "correctIndex": 3,
    "explanation": "Публичные ресурсы обходят обработку, поэтому правила доходят до браузера как написаны, так как копирование дословное.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "```ts\n// en message: greeting: \"Hello {name}\"\nconst { t } = useI18n()\nt('greeting', { name: 'Marta' })\n```\nРезультат...",
    "options": [
      "\"Marta Hello\" с переставленными словами",
      "\"Hello {name}\" без изменений",
      "Только предупреждение об отсутствующем ключе",
      "\"Hello Marta\""
    ],
    "correctIndex": 3,
    "explanation": "Именованная интерполяция заполняет плейсхолдеры, поэтому в итоговую строку попадает значение: подстановка происходит при вызове.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "```ts\n// message items: \"1 item | {count} items\"\nt('items', { count: 1 })\nt('items', { count: 5 })\n```\nНа выходе...",
    "options": [
      "Форма единственного числа для 1, форма множественного с 5 для пяти",
      "Один и тот же текст дважды",
      "Ошибки: для множественного числа нужны модули",
      "Счётчики игнорируются в выводе"
    ],
    "correctIndex": 0,
    "explanation": "Выбор формы множественного числа зависит от счётчика, поэтому грамматика меняется: варианты, разделённые вертикальной чертой, выбираются по числу.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "```ts\n// fr lacks key 'tagline', en defines it, fallbackLocale en\n// active locale fr, template {{ t('tagline') }}\n```\nПользователь видит...",
    "options": [
      "Сырой ключ tagline",
      "Английский tagline через резервную локаль",
      "Пустой заголовок",
      "Страница ошибки сервера"
    ],
    "correctIndex": 1,
    "explanation": "Резервная локаль заполняет пробелы, поэтому недостающие переводы деградируют, а не ломаются: поиск продолжается.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "```ts\n// current /en/about?from=nav, strategy prefix\nconst fr = useSwitchLocalePath('fr')\n```\nПуть для fr...",
    "options": [
      "/en/about без изменений",
      "Только /fr, маршрут отброшен",
      "/fr/about с сохранением маршрута, обработка строки запроса зависит от того, как используется ссылка",
      "Объект имени маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Пути переключения локали перестраивают тот же маршрут в целевой локали, поэтому назначение остаётся эквивалентным: меняется только сегмент локали.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "```ts\n// prefix_except_default, locales en default and fr\nlocalePath('product', { id: 5 })\n// active locale fr\n```\nПостроенный путь...",
    "options": [
      "/product/5 буквально",
      "/products/5 без французского префикса, хотя активна fr",
      "Строка запроса ?id=5",
      "Локализованный путь вида /fr/products/5 с подставленным параметром"
    ],
    "correctIndex": 3,
    "explanation": "Хелперы локализованных путей соединяют префикс стратегии с параметрами, поэтому появляются французские URL: активная локаль добавляет префикс.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "```ts\n// detectBrowserLanguage true, browser prefers fr, strategy prefix_except_default\n// first visit to /\n```\nОжидаемое поведение...",
    "options": [
      "Редирект или предпочтение приводит пользователя во французскую локаль",
      "Английский всегда при первом визите",
      "Принудительный показ страницы выбора языка",
      "404 для корня"
    ],
    "correctIndex": 0,
    "explanation": "Определение читает предпочтение браузера, поэтому первая отрисовка уже локализована: модуль договаривается до рендеринга.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "```ts\n// messages: { home: { hero: { title: 'Welcome aboard' } } }\nt('home.hero.title')\n```\nРезультат...",
    "options": [
      "\"home.hero.title\" как вывод об отсутствующем ключе",
      "\"Welcome aboard\" из вложенного объекта",
      "Маршрут /home/hero/title",
      "Выброшенная ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Точечная нотация обходит вложенные сообщения, поэтому конечная строка находится: ключи являются путями внутрь объекта.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "```ts\nlocales: [{ code: 'en', name: 'English' }, { code: 'fr', name: 'Français' }]\n// switcher iterates locales\n```\nПоказанные подписи...",
    "options": [
      "Пути маршрутов",
      "Только en и fr, имена игнорируются",
      "English и Français из name, коды управляют маршрутизацией",
      "CSS-классы"
    ],
    "correctIndex": 2,
    "explanation": "Объекты локалей несут отображаемые имена, поэтому переключатели подписываются читаемо: интерфейс использует name, а ссылки — code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "```ts\n// strategy no_prefix, active en at /about, setLocale('fr')\n```\nURL после переключения...",
    "options": [
      "Главная /",
      "/fr/about с префиксом",
      "Обязательный /about?locale=fr",
      "Всё ещё /about, сообщения и контекст переключаются на французский"
    ],
    "correctIndex": 3,
    "explanation": "Стратегия без префикса отвязывает локаль от URL, поэтому пути не меняются: маршрутизация не несёт сегмента локали.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "```ts\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n// strategy prefix_except_default, was /about in en\n```\nВидимый пользователю эффект включает...",
    "options": [
      "Французские сообщения и URL /fr/about",
      "Только смена куки, интерфейс остаётся английским",
      "Полный перезапуск сервера",
      "Английские сообщения на французском URL"
    ],
    "correctIndex": 0,
    "explanation": "setLocale обновляет реактивную локаль и локализованную маршрутизацию, поэтому текст и путь согласуются: оба следуют за новой локалью.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/reports\">Reports</NuxtLink>\n<!-- visible in viewport in production build, not clicked yet -->\n```\nЧто NuxtLink может сделать до любого клика?",
    "options": [
      "Предзагрузить чанк и данные reports, когда ссылка попадает в область видимости",
      "Отрисовать страницу reports невидимо на месте",
      "Пререндерить reports на сервере",
      "Ничего, предзагрузка только вручную"
    ],
    "correctIndex": 0,
    "explanation": "Видимые ссылки предзагружаются в продакшене, поэтому задержка навигации скрывается: загрузка начинается, пока пользователь задерживается на странице.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "```ts\nimport _ from 'lodash'\n// client plugin uses _.capitalize once\n```\nБолее точечный импорт для размера бандла...",
    "options": [
      "Импорт из серверного файла",
      "Импортировать только нужную утилиту, чтобы сборщик отбросил остальное",
      "Встроить всю библиотеку в CSS",
      "Лениво загружать плагин на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Именованные импорты позволяют сборщику отсекать лишнее, поэтому поставляемый код уменьшается: неиспользуемые функции удаляются.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/below-fold-1.jpg\" loading=\"lazy\" />\n<NuxtImg src=\"/below-fold-2.jpg\" loading=\"lazy\" />\n```\nПервичная загрузка страницы должна...",
    "options": [
      "Блокировать отрисовку на всех изображениях",
      "Сначала скачать все изображения одинаково",
      "Отдать приоритет ресурсам первого экрана, отложить эти изображения",
      "Полностью пропустить изображения"
    ],
    "correctIndex": 2,
    "explanation": "Ленивая загрузка освобождает пропускную способность для первой отрисовки, поэтому видимый контент выигрывает: файлы вне экрана ждут.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "```ts\n// page payload embeds a 200KB product catalogue in __NUXT_DATA__ though only 5 items render\n```\nВероятный симптом по производительности...",
    "options": [
      "Лучшие позиции в поисковой выдаче напрямую",
      "Всегда более быстрая гидратация",
      "Автоматически меньший бандл",
      "Раздутый HTML от SSR и более медленные первый байт и парсинг"
    ],
    "correctIndex": 3,
    "explanation": "Раздутое сериализованное состояние увеличивает документ, поэтому доставка и парсинг замедляются: полезная нагрузка едет вместе с ним.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "```vue\nconst Report = defineAsyncComponent(() => import('~/components/Report.vue'))\n<!-- shown only after a filter button -->\n```\nЧанк Report скачивается...",
    "options": [
      "Когда компонент впервые отрисован",
      "Всегда вместе с начальным входным бандлом",
      "Только при сборке",
      "Никогда, async значит неиспользуемый"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронные компоненты разделяют чанки, поэтому условный интерфейс откладывает скачивание до показа: монтирование запускает импорт.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/top-stories': { swr: 300 } }\n```\nВсплеск трафика в течение пяти минут приводит примерно к такому числу запусков обработчика...",
    "options": [
      "Один на посетителя",
      "Один на окно, повторы обслуживают всплеск",
      "Триста в минуту",
      "Ноль после первого деплоя навсегда"
    ],
    "correctIndex": 1,
    "explanation": "Повторное использование SWR поглощает всплески, поэтому выполнения на сервере-источнике резко падают: повторные запросы получают кэшированные ответы.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "```\n/output chunk for /admin is 900KB, initial route is 120KB\n```\nРазделение admin на собственный чанк маршрута означает...",
    "options": [
      "Страница admin становится статической",
      "Все всё равно скачивают всё",
      "Посетители, попадающие на главную, избегают скачивания admin",
      "Гидратация отключается"
    ],
    "correctIndex": 2,
    "explanation": "Чанки маршрутов загружаются по назначению, поэтому несвязанные тяжёлые страницы не входят в стоимость входа: разделение изолирует их.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "```vue\n<!-- heavy globe widget behind a tab -->\n<LazyGlobe v-if=\"tab === 'globe'\" />\n```\nПервая отрисовка на вкладке по умолчанию...",
    "options": [
      "Падает без WebGL на сервере",
      "Включает код globe в любом случае",
      "Пререндерит globe",
      "Исключает чанк globe, пока вкладка не открыта"
    ],
    "correctIndex": 3,
    "explanation": "Условный ленивый рендеринг откладывает чанк, поэтому отрисовка по умолчанию остаётся лёгкой: виджет монтируется по требованию.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "```ts\n// /about prerendered and served by a CDN in front of the app\n```\nПовторные визиты на /about стоят серверу-источнику...",
    "options": [
      "Ничего за визит, отвечают файлы и CDN",
      "Полный SSR-рендер каждый раз",
      "Запрос к базе данных каждый раз",
      "Перегенерацию данных гидратации"
    ],
    "correctIndex": 0,
    "explanation": "Статическая доставка обходит сервер, поэтому повторы бесплатны: генерация произошла при сборке.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1600\" height=\"900\" fetchpriority=\"high\" />\n```\nПодсказка приоритета говорит браузеру...",
    "options": [
      "Лениво загрузить его ниже экрана",
      "Загрузить это вероятное LCP-изображение раньше остальных",
      "Пропустить сжатие",
      "Отрисовать его на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Порядок приоритетов поднимает критичные ресурсы, поэтому главное изображение получает полосу первой: браузер планирует по подсказке.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "```vue\n<div v-html=\"userBio\" />\n<!-- userBio contains <img src=x onerror=alert(1)> -->\n```\nОтрисовка этого...",
    "options": [
      "Безопасна, потому что Vue санитизирует v-html",
      "Дыра XSS: разметка и обработчики выполняются",
      "Экранируется как интерполяция",
      "HTML только для сервера"
    ],
    "correctIndex": 1,
    "explanation": "v-html доверяет своему входу, поэтому несанитизированная разметка выполняется: вставка по замыслу сырая.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "```ts\n// signup stores: await hashPassword(password) in users.passwordHash\n// login verifies against the hash\n```\nУтечка базы данных теперь раскрывает...",
    "options": [
      "Сессионные куки",
      "Пароли в открытом виде для мгновенного входа",
      "Хэши, а не обратимые пароли в открытом виде",
      "Секреты времени выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Хэши с солью устойчивы к обратному преобразованию, поэтому утёкшие строки не дают напрямую подставлять учётные данные: проверка односторонняя.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "```ts\n// proxy handler reads user-supplied ?target= URL and $fetches it\n```\nРиск в SSRF, потому что атакующий может направить его на...",
    "options": [
      "CSS-файлы",
      "Только публичные сайты по необходимости",
      "Свой собственный браузер",
      "Внутренние хосты метаданных и администрирования, доступные с сервера"
    ],
    "correctIndex": 3,
    "explanation": "Исходящие запросы сервера достигают доверенных сетей, поэтому произвольные цели опасны: загрузчик находится внутри периметра.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { headers: { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' } } }\n```\nОтветы в этом разделе получают...",
    "options": [
      "Заголовки против сниффинга и ограничения реферера",
      "Аутентификацию автоматически",
      "Пререндеринг",
      "Шифрование куки"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки правил маршрутов проставляются в ответы, поэтому защиты браузера применяются: метаданные отправляются с каждым совпадением.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "nuxt-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', id, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 })\n```\nПо обычному HTTP (не localhost) браузер...",
    "options": [
      "Отправляет его всё равно, игнорируя secure",
      "Не отправляет куки с флагом Secure, вход будто не сохраняется",
      "Обновляет страницу до HTTPS",
      "Хранит его на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Куки с флагом Secure требуют транспорта HTTPS, поэтому при развёртывании по HTTP они отбрасываются: флаг ограничивает канал.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "```ts\n// browser code: useRuntimeConfig().public.weatherKey used to call provider directly\n```\nПочему стоит переделать это в серверный прокси?",
    "options": [
      "Провайдеры запрещают fetch",
      "Браузеры не могут вызывать API",
      "Публичная часть конфига видна каждому посетителю, включая ключ",
      "SSR нуждается в ключе"
    ],
    "correctIndex": 2,
    "explanation": "Сериализованные публичные значения публикуются, поэтому ключ нужно перенести на сервер за обработчик: раскрытие полное.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "```ts\n// login handler counts failures per account and returns 429 after threshold\n```\nСкрипт атакующего, перебирающий тысячи паролей, получает...",
    "options": [
      "Сессионные куки на каждую попытку",
      "В конце концов успешный вход",
      "Пререндеренную страницу входа",
      "Троттлинг 429 независимо от клиентского интерфейса"
    ],
    "correctIndex": 3,
    "explanation": "Серверные счётчики притупляют перебор, поэтому брутфорс замедляется: ограничение живёт на эндпоинте.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "```vue\n<p>{{ comment }}</p>\n<!-- comment text: <b>hi</b> -->\n```\nОтрендеренный вывод...",
    "options": [
      "Показан буквальный текст <b>hi</b>, теги экранированы",
      "Выполнена разметка жирного hi",
      "Элемент изображения",
      "Скриптовый alert"
    ],
    "correctIndex": 0,
    "explanation": "Интерполяция экранирует, поэтому разметка становится инертным текстом: Vue присваивает текстовое содержимое.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "```ts\n// after successful login server issues a brand-new session cookie value\n```\nЭта ротация защищает от...",
    "options": [
      "CSS-инъекции",
      "Фиксации сессии с заранее подсаженным id",
      "Медленного SSR",
      "Хотлинкинга изображений"
    ],
    "correctIndex": 1,
    "explanation": "Смена привилегий делает старый идентификатор недействительным, поэтому подсаженные id теряют ценность: аутентификация выдаёт свежее состояние.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "```ts\n// handler: if (hostOf(target) !== 'allowed.example') throw 400\n// const data = await $fetch(target)\n```\nЧего добивается проверка по белому списку?",
    "options": [
      "Кэширует ответы цели",
      "Ускоряет fetch",
      "Ограничивает серверные запросы одобренными хостами",
      "Скрывает URL цели"
    ],
    "correctIndex": 2,
    "explanation": "Проверка хоста образует границу SSRF, поэтому загружаются только проверенные источники: произвольный исходящий доступ отклоняется.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  }
];
