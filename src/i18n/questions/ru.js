// Nuxt questions (ru), from the standalone question bank.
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n\nЧто будет результатом сборки этого приложения?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n\nКакое значение доступно в браузере?",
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
    "question": "# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n\nЧто вернёт useRuntimeConfig().public.apiBase во время выполнения?",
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
    "question": "// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n\nПочему это работает без импорта?",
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
    "question": "// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n\nДля чего нужно расширять .nuxt/tsconfig.json?",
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
    "question": "<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n\nЧто произойдёт в продакшн-сборке?",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n\nПо какому URL отдаётся этот обработчик?",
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
    "question": "const { data, pending } = await useFetch(\"/api/items\")\n\nЧто в Nuxt показывает pending?",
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
    "question": "const { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n\nЧто меняет lazy: true?",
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
    "question": "const user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n\nКакое утверждение верно?",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n\nЧто произойдёт при навигации неавторизованного пользователя?",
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
    "question": "// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n\nКакие две возможности настроены?",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n\nЧто выведет посещение /users/42?",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\" })\n\nЧто будет результатом в Nuxt?",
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
    "question": "useSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n\nЧто это создаёт?",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n\nЧто вернёт отправка POST { \"ok\": true }?",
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
    "question": "export default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n\nЧто доступно вызывающим?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n\nЧто делает nuxi generate с /about?",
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
    "question": "export default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n\nКакой эффект для страниц /admin?",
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
    "question": "<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n\nЗачем здесь нужен ClientOnly?",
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
    "question": "export default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n\nЧто произойдёт для /blocked?",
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
    "question": "// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n\nКак компоненты получают доступ к greet?",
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
    "question": "<template>\n  <NuxtPage />\n</template>\n\nЧто нужно, чтобы страницы рендерились?",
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
    "question": "<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nЧто делает NuxtLayout?",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nКогда это запускается?",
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
    "question": "const { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n\nЧто произойдёт?",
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
    "question": "const id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n\nЧто сделает изменение id на 2?",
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
    "question": "export default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n\nКакой эффект?",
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
    "question": "export default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n\nЧто возвращает этот обработчик?",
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
    "question": "// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n\nДля чего используется error?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nЧто это включает?",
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
    "question": "// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n\nДля какого тестового раннера предназначен этот хелпер?",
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
    "question": "<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n\nКакой модуль предоставляет этот компонент?",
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
    "question": "export default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n\nКакой эффект?",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n\nЕсли runtimeConfig.public.apiBase по умолчанию равен /api, что произойдёт в dev?",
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
    "question": "// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n\nКак рендерится главная страница?",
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
    "question": "// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n\nВо время SSR где загружаются эти данные?",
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
    "question": "// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n\nГде data доступны сразу после гидратации?",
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
    "question": "export default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n\nКакое утверждение о соглашениях Nuxt верно?",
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
    "question": "export default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n\nКакой модуль читает эту конфигурацию?",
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
    "question": "export default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n\nПочему databaseUrl не открыт клиенту?",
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
    "question": "<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n\nЧто делает префикс Lazy в Nuxt?",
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
    "question": "export default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nКакой эффект?",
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
    "question": "// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n\nКак прочитать это в компоненте?",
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
    "question": "// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n\nГде выполняется этот код?",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nЧто вернёт запрос GET /api/items/7?",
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
    "question": "// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nПри переходе на /about, когда существует app/pages/about.vue, что рендерится?",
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
    "question": "// app/pages/products/index.vue\n// app/pages/products/[id].vue\n\nКакой URL обрабатывает app/pages/products/[id].vue?",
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
    "question": "// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n\nЧто делает эта настройка метаданных страницы?",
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
    "question": "// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n\nОткуда Nuxt разрешает FormsTextInput?",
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
    "question": "// app/pages/url.vue\nconst url = useRequestURL()\n\nЧто предоставляет useRequestURL во время SSR?",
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
    "question": "// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n\nКогда выполняется этот лог?",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n\nЧто происходит при установке этого модуля?",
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
    "question": "// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n\nЧто запускает перенаправление?",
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
    "question": "// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n\nЧто это делает при рендеринге страницы ошибки?",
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
    "question": "// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n\nЕсли props.error.statusCode равен 404, каково типичное применение в Nuxt?",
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
    "question": "// app/pages/docs/[...slug].vue\nconst route = useRoute()\n\nПри переходе на /docs/a/b что устанавливается в route.params.slug?",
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
    "question": "const { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n\nЧто сохраняется в data?",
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
    "question": "const { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n\nКогда выполняется запрос?",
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
    "question": "// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n\nЧто верно после гидратации SSR?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n\nЧто происходит для совпадающих API-маршрутов?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n\nПри useAsyncData на SSR-странице откуда клиент может получить загруженные данные?",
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
    "question": "// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n\nКакой URL обслуживает этот обработчик?",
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
    "question": "// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n\nПочему это работает без импорта?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n\nКаков эффект для маршрутизации Nuxt?",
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
    "question": "// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n\nЧему равно config.apiSecret в браузере?",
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
    "question": "// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n\nЧто должно существовать, чтобы это возвращало abc123?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n\nЧто делает опция dirs?",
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
    "question": "useSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n\nКакие теги создаёт Nuxt?",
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
    "question": "// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n\nЧто делает переход на /items/abc?",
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
    "question": "const { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n\nЧто показывает pending во время execute?",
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
    "question": "// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n\nЧто использует Nuxt, когда cookie темы отсутствует?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nЧто создаёт nuxi build?",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nЧто добавляет mountSuspended по сравнению с обычным монтированием?",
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
    "question": "<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n\nЧто делает Nuxt Image?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n\nКаков основной эффект?",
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
    "question": "useHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n\nКуда Nuxt помещает эту ссылку?",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nКакая локаль активна до выбора пользователем другой?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n\nКак собираются совпадающие страницы?",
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
    "question": "// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n\nЧто читает getCookie?",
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
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\npublic/\n  favicon.ico\n\nКакой файл отдаётся по адресу /favicon.ico?",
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
    "question": "// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n\nЧто верно в начальном серверном HTML?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n\nЧто происходит при первом запросе страницы?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n\nКак рендерится главная страница?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n\nnpx nuxi generate\n\nЧто делает crawlLinks?",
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
    "question": "// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n\nПочему гидратация может повторно использовать серверное значение?",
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
    "question": "// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n\nЧему равно $api.base?",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n\nМодуль не указан в nuxt.config.ts. Почему Nuxt всё равно может его загрузить?",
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
    "question": "// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n\nЧто делает Nuxt?",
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
    "question": "const { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n\nКакова цель getCachedData здесь?",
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
    "question": "const { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n\nЧто попадает в SSR payload для этого ключа?",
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
    "question": "// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n\nЧто происходит при переходе на /old?",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nКогда выполняется этот обработчик?",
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
    "question": "Какой модуль обычно используют для добавления интернационализации в приложение Nuxt?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxt/locales",
      "nuxt-translate",
      "@nuxtjs/lang"
    ],
    "correctIndex": 0,
    "explanation": "@nuxtjs/i18n — это сообщественный модуль, предоставляющий переключение локали, локализацию маршрутов и помощники перевода через useI18n.",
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
    "question": "Какую роль Nitro играет в приложении Nuxt?",
    "options": [
      "Это препроцессор CSS",
      "Это клиентский роутер",
      "Это библиотека управления состоянием",
      "Это серверный двигатель, обеспечивающий серверные маршруты и цели развёртывания"
    ],
    "correctIndex": 3,
    "explanation": "Nitro — это серверный двигатель для серверных маршрутов и API-конечных точек, и его можно развёртывать на многих хостинг-платформах через пресеты.",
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
    "question": "Что такое несоответствие гидратации в Nuxt?",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n\nЧто возвращает GET /api/hello?",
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
    "question": "// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n\nЧто происходит, когда один из них увеличивает count?",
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
    "question": "useSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n\nКакой метатег создаётся для ogTitle?",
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
    "question": "<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n\nЧто @nuxt/image делает с этим компонентом?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nЧто это настраивает?",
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
    "question": "async function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n\nЧто отправляется на сервер?",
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
    "question": "// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n\nЧто происходит, когда email отсутствует?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nКаков эффект во время разработки?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n\nЧто делает опция families в @nuxt/fonts?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nКаков результат?",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nПри установленном @nuxtjs/i18n что делает defaultLocale?",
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
    "question": "const { data } = await useLazyFetch(\"/api/slow\")\n\nЧем useLazyFetch отличается от useFetch?",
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
    "question": "// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n\nГде должен быть определён apiSecret?",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nЧто предоставляет mountSuspended?",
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
    "question": "const { data, error, pending } = await useFetch(\"/api/items\")\n\nЧто верно, пока запрос выполняется?",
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
    "question": "const { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n\nЧто такое первый аргумент \"users\"?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n\nКак прочитать apiBase в компоненте?",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n\nКогда это выполняется?",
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
    "question": "// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n\nГде доступно предоставленное значение?",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n\nЧто делает Nuxt?",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\n\nПри переходе на /users/42 что устанавливается в route.params.id?",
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
    "question": "definePageMeta({ layout: \"admin\" })\n\nЧто ищет Nuxt?",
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
    "question": "// app/components/AppButton.vue\n\nКак он используется в шаблоне без импорта?",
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
    "question": "// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n\nПочему страницы могут вызывать useUser() напрямую?",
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
    "question": "const count = ref(0)\nconst doubled = computed(() => count.value * 2)\n\nПочему в компоненте Nuxt не нужен импорт?",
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
    "question": "export default defineEventHandler(() => \"pong\")\n\nКакой слой обрабатывает этот обработчик?",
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
    "question": "export default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n\nЧто происходит при повторных запросах в течение 60 секунд?",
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
    "question": "// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n\nЧто сделает запуск nuxi generate?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\nЧто это даёт для начального запроса?",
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
    "question": "<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n\nЗачем здесь использовать ClientOnly?",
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
    "question": "const { data } = await useAsyncData(\"posts\", fetchPosts)\n\nГде хранятся полученные данные для гидратации на клиенте?",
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
    "question": "// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n\nКаково ограничение этого состояния?",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nЧто возвращает GET /items/7?",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n\nЧто делает эта конечная точка?",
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
    "question": "useSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n\nКакой тег соответствует ogImage?",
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
    "question": "// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n\nЧто делает start?",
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
    "question": "await $fetch(\"/api/health\")\n\nВнутри e2e-теста @nuxt/test-utils на что нацелен $fetch?",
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
    "question": "<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n\nЧто даёт свойство sizes?",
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
    "question": "body {\n  font-family: \"Roboto\", sans-serif;\n}\n\nПри установленном @nuxt/fonts и без дополнительной настройки что происходит при сборке?",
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
    "question": "// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n\nКогда существует app/assets/css/theme.scss, на что указывает алиас ~?",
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
    "question": "const { t } = useI18n()\n\nВ компоненте что t(\"welcome\") возвращает при @nuxtjs/i18n?",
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
    "question": "const heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n\nКакова основная польза в Nuxt?",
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
    "question": "// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n\nКак сервер читает секрет во время выполнения?",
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
    "question": "const { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n\nЧто даёт проверка error.value?",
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
    "question": "<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n\nЧто делает .prevent в этой форме Nuxt?",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n\nЧто возвращает useRuntimeConfig().public.apiBase?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n\nКогда загружается этот модуль?",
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
    "question": "// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n\nЗачем расширять .nuxt/tsconfig.json?",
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
    "question": "<DevOnly>\n  <DebugPanel />\n</DevOnly>\n\nЧто происходит в продакшн-сборке?",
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
  }
];
