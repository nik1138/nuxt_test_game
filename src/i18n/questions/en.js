// Nuxt questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What best describes Nuxt in the Vue ecosystem?",
    "options": [
      "A meta-framework that adds conventions, SSR, and a server engine on top of Vue",
      "A CSS utility framework for styling Vue apps",
      "A state management library similar to Vuex",
      "A build tool that only produces static HTML files"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt is an opinionated meta-framework built on Vue that provides file-based routing, server-side rendering, auto-imports and the Nitro server engine.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "In a default Nuxt 4 project, in which directory do page components live?",
    "options": [
      "pages/",
      "app/pages/",
      "src/pages/",
      "app/views/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 uses app/ as the default source directory, so pages are placed in app/pages/ and mapped to routes automatically.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Which file is used to configure a Nuxt application at build time?",
    "options": [
      "vite.config.ts",
      "app.vue",
      "nuxt.config.ts",
      "package.json"
    ],
    "correctIndex": 2,
    "explanation": "nuxt.config.ts (or .js/.mjs) is the main configuration file read by Nuxt at build and development time.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Which section of runtimeConfig is exposed to the browser?",
    "options": [
      "private",
      "secret",
      "client",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Values under runtimeConfig.public are serialized into the client payload; top-level private values stay server-side only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which environment variable overrides runtimeConfig.public.apiBase at runtime?",
    "options": [
      "NUXT_PUBLIC_API_BASE",
      "NUXT_API_BASE",
      "PUBLIC_API_BASE",
      "VITE_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt maps environment variables with the NUXT_ prefix to runtimeConfig keys; public keys use NUXT_PUBLIC_ followed by the uppercase camelCase path.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does Nuxt do with composables placed in app/composables/?",
    "options": [
      "Bundles them as separate server routes",
      "Automatically imports them so they can be used without explicit import statements",
      "Converts them into Vue components",
      "Requires a manual import in every component"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt scans app/composables/ and auto-imports their exports into the app, so they can be called directly in components and pages.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Which command generates the .nuxt type declarations and tsconfig.json for a Nuxt project?",
    "options": [
      "nuxi build",
      "nuxi generate",
      "nuxi prepare",
      "nuxi dev"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare creates the .nuxt directory with generated types and a tsconfig.json, enabling TypeScript support in the editor.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What is the behavior of the DevOnly component in Nuxt?",
    "options": [
      "It hides its children from search engines",
      "It renders children only on the server",
      "It adds a development banner to the page",
      "It renders its children only during development and removes them in production builds"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly wraps content that should appear only in development; that content is removed from production builds.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Which rendering mode generates the full HTML for each page on the server at request time?",
    "options": [
      "Server-side rendering (SSR)",
      "Client-side rendering (SPA)",
      "Static site generation",
      "Incremental static regeneration"
    ],
    "correctIndex": 0,
    "explanation": "In SSR, Nuxt renders the page to HTML on every request using Nitro, then hydrates it in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "In Nuxt SSR mode, when is the initial HTML of a page produced?",
    "options": [
      "Only in the browser after JavaScript loads",
      "On the server for each incoming request",
      "Once at build time for all pages",
      "Only when a user navigates client-side"
    ],
    "correctIndex": 1,
    "explanation": "SSR produces HTML on the server for every request, which improves first paint and SEO before the client takes over.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What does hydration mean in a Nuxt application?",
    "options": [
      "Rendering HTML on the server",
      "Compressing assets before deployment",
      "Vue attaching interactivity to server-rendered HTML in the browser",
      "Caching API responses on the server"
    ],
    "correctIndex": 2,
    "explanation": "After SSR delivers HTML, Vue hydrates the DOM on the client by binding event handlers and reactive state without re-creating the markup.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "How do you configure a Nuxt app to run as a pure client-side SPA?",
    "options": [
      "Set ssr: true in nuxt.config.ts",
      "Add a spa.vue page",
      "Set target: spa in nuxt.config.ts",
      "Set ssr: false in nuxt.config.ts"
    ],
    "correctIndex": 3,
    "explanation": "Setting ssr: false disables server-side rendering so Nuxt serves a single HTML shell and renders everything in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Which Nuxt command pre-renders pages into static HTML files?",
    "options": [
      "nuxi generate",
      "nuxi build",
      "nuxi dev",
      "nuxi prepare"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate builds the app and pre-renders routes into static files that can be served from any static host.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What role does Nitro play in a Nuxt application?",
    "options": [
      "It is the CSS preprocessor",
      "It is the server engine that handles server routes and deployment output",
      "It is the client-side router",
      "It is the component auto-import scanner"
    ],
    "correctIndex": 1,
    "explanation": "Nitro is the Nuxt server engine: it powers server/api routes, handles SSR, and produces a portable production server build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "In which directory should you create files that define API endpoints?",
    "options": [
      "app/api/",
      "app/pages/api/",
      "server/api/",
      "public/api/"
    ],
    "correctIndex": 2,
    "explanation": "Files in server/api/ are turned into API endpoints by Nitro, for example server/api/hello.ts is served at /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Which URL does app/pages/index.vue correspond to?",
    "options": [
      "/index",
      "/home",
      "/app",
      "/"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt file-based routing maps index.vue to the root path of its directory, which is / for the pages root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Where are Nuxt layout components stored by default?",
    "options": [
      "app/layouts/",
      "app/components/layouts/",
      "layouts/",
      "app/pages/layouts/"
    ],
    "correctIndex": 0,
    "explanation": "Layouts live in app/layouts/ and are referenced from pages with definePageMeta layout options.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "How does Nuxt handle Vue single-file components placed in app/components/?",
    "options": [
      "It treats them as server routes",
      "It auto-imports them so they can be used by filename without manual imports",
      "It ignores them unless registered manually",
      "It converts them into pages"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt scans app/components/ and auto-imports each component, enabling use directly in templates by its filename.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Which of the following is a Nuxt composable for SSR-friendly shared state?",
    "options": [
      "useRef",
      "useStore",
      "useState",
      "useReactive"
    ],
    "correctIndex": 2,
    "explanation": "useState creates reactive state shared across the server and client and serialized in the payload to avoid hydration mismatches.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "In which directory are Nuxt plugins placed so they run before the app mounts?",
    "options": [
      "app/utils/",
      "server/plugins/",
      "plugins/",
      "app/plugins/"
    ],
    "correctIndex": 3,
    "explanation": "Client and shared plugins in app/plugins/ are loaded automatically before the Vue app is created; server-only plugins go in server/plugins/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Where does Nuxt look for local modules in a project?",
    "options": [
      "modules/",
      "app/modules/",
      "server/modules/",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "Local Nuxt modules are placed in the modules/ directory and are loaded automatically when Nuxt starts.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which directory contains named route middleware in Nuxt?",
    "options": [
      "app/plugins/",
      "app/middleware/",
      "server/middleware/",
      "app/router/"
    ],
    "correctIndex": 1,
    "explanation": "Named route middleware lives in app/middleware/ and can be selected with definePageMeta; server middleware goes in server/middleware/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which composable creates an error that Nuxt handles with the full-screen error page?",
    "options": [
      "useError",
      "throwError",
      "createError",
      "defineError"
    ],
    "correctIndex": 2,
    "explanation": "createError builds an error object with statusCode and statusMessage that Nuxt renders through its error handling layer.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Which file customizes the application-wide error page in Nuxt 4?",
    "options": [
      "error.vue in the project root",
      "app/pages/error.vue",
      "app/layouts/error.vue",
      "app/error.vue"
    ],
    "correctIndex": 3,
    "explanation": "Placing app/error.vue overrides the default Nuxt error page for both client and server errors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Which filename defines the route /users/:id in Nuxt?",
    "options": [
      "users/[id].vue",
      "users/:id.vue",
      "users/id.vue",
      "users/{id}.vue"
    ],
    "correctIndex": 0,
    "explanation": "Square brackets denote dynamic route parameters, so app/pages/users/[id].vue matches /users/123 and exposes the id param.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Which Nuxt composable fetches data on the server and serializes the result into the payload?",
    "options": [
      "useState",
      "useAsyncData",
      "useFetchCache",
      "useRoute"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData runs an async function, deduplicates requests, and transfers the resolved data to the client via the Nuxt payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What is useFetch internally a wrapper around?",
    "options": [
      "useState and window.fetch",
      "useRoute and axios",
      "useAsyncData and the $fetch utility",
      "defineEventHandler and readBody"
    ],
    "correctIndex": 2,
    "explanation": "useFetch calls useAsyncData with $fetch under the hood, giving SSR-aware data fetching with reactive URL and key handling.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What problem does useState solve compared with a plain Vue ref in a Nuxt app?",
    "options": [
      "It makes state persist in localStorage automatically",
      "It turns state into a computed property",
      "It disables hydration for that state",
      "It shares state between server and client through the payload and avoids duplicate initialization"
    ],
    "correctIndex": 3,
    "explanation": "useState uses a unique key to keep one state instance per request and serializes it so the client hydrates with identical values.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Which Nuxt composable is recommended for simple global reactive state?",
    "options": [
      "useState",
      "useAsyncData",
      "useRuntimeConfig",
      "useHead"
    ],
    "correctIndex": 0,
    "explanation": "useState is the built-in SSR-friendly solution for lightweight global state shared across components.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Which function defines a Nitro event handler for an API route?",
    "options": [
      "defineNuxtRouteMiddleware",
      "defineEventHandler",
      "definePageMeta",
      "defineNuxtComponent"
    ],
    "correctIndex": 1,
    "explanation": "defineEventHandler from Nitro and h3 wraps a function that receives the event and returns the response for a server route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Which utility reads and parses the JSON body of a POST request in a Nitro handler?",
    "options": [
      "getBody(event)",
      "parseRequest(event)",
      "readBody(event)",
      "useBody(event)"
    ],
    "correctIndex": 2,
    "explanation": "Nitro and h3 provide readBody(event) to parse an incoming request body, commonly used for POST and PUT handlers.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Which useFetch option prevents the request from firing automatically during setup?",
    "options": [
      "lazy: false",
      "server: true",
      "watch: true",
      "immediate: false"
    ],
    "correctIndex": 3,
    "explanation": "Setting immediate: false delays execution until refresh() or execute() is called, which is useful for deferred or form-driven requests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Which useFetch option tells Nuxt to re-run the request when a reactive dependency changes?",
    "options": [
      "watch",
      "immediate",
      "lazy",
      "dedupe"
    ],
    "correctIndex": 0,
    "explanation": "The watch option accepts reactive sources that trigger a refetch whenever their values change.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Which Nuxt composable sets the document title and meta description in a type-safe way?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useMeta",
      "useDocument"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta maps SEO fields such as title and description to the correct HTML tags with full type safety.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Which command opens Nuxt DevTools for a project?",
    "options": [
      "nuxi inspect",
      "nuxi dev --devtools",
      "nuxi devtools",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "The nuxi devtools command opens the Nuxt DevTools UI, and DevTools can also be toggled from nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which directory contains the production server output after running nuxi build?",
    "options": [
      ".nuxt",
      "dist",
      "build",
      ".output"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build produces a Nitro server bundle in .output, which can be deployed to Node, serverless or edge platforms.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Which test runner is the default recommendation for unit testing Nuxt composables and components?",
    "options": [
      "Vitest",
      "Jest",
      "Mocha",
      "Karma"
    ],
    "correctIndex": 0,
    "explanation": "The Nuxt testing guide recommends Vitest together with @nuxt/test-utils for fast unit and component tests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Which component provided by Nuxt Image renders an optimized, responsive image?",
    "options": [
      "NuxtPicture",
      "NuxtImg",
      "img",
      "Image"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt Image provides NuxtImg for optimized single images and NuxtPicture for responsive picture elements.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Which Nuxt module can self-host and optimize Google fonts?",
    "options": [
      "@nuxt/image",
      "@nuxt/icons",
      "@nuxt/fonts",
      "@nuxt/meta"
    ],
    "correctIndex": 2,
    "explanation": "The @nuxt/fonts module downloads and self-hosts fonts, injecting optimized font-face rules automatically.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Where should global CSS files be placed so Nuxt can include them via nuxt.config?",
    "options": [
      "server/assets/",
      "public/css/",
      "static/css/",
      "app/assets/css/"
    ],
    "correctIndex": 3,
    "explanation": "A common convention is app/assets/css/ for global stylesheets, referenced through the css array in nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Which module is commonly used to add internationalization to a Nuxt app?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxtjs/auth",
      "@nuxtjs/sitemap",
      "@nuxtjs/robots"
    ],
    "correctIndex": 0,
    "explanation": "The @nuxtjs/i18n module provides locale detection, translated routes and lazy-loaded message files for Nuxt applications.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Which technique reduces shipped JavaScript by deferring work during hydration?",
    "options": [
      "Disabling all auto-imports",
      "Deferring hydration of non-critical components until needed",
      "Removing SSR entirely",
      "Inlining every API call into the page"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt supports lazy hydration strategies so heavy components hydrate only when visible or idle, improving load performance.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "hydration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Which Nuxt feature helps keep secrets available only on the server?",
    "options": [
      "runtimeConfig.public",
      "app.vue",
      "Private runtimeConfig values without the public key",
      "ClientOnly"
    ],
    "correctIndex": 2,
    "explanation": "Top-level runtimeConfig keys are server-only; only values placed under public are exposed to the client bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "What does setting server: false in useAsyncData do?",
    "options": [
      "Forces the data to be cached forever",
      "Disables the composable entirely",
      "Makes the request run twice on the server",
      "Skips data fetching during server-side rendering"
    ],
    "correctIndex": 3,
    "explanation": "With server: false the fetch happens only on the client, so the data is not present in the server-rendered HTML.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which composable reads runtimeConfig inside a component?",
    "options": [
      "useRuntimeConfig",
      "useConfig",
      "useEnv",
      "useAppConfig"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig returns the merged runtime config, including the public values available on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "In which top-level directory does Nitro server code live in a Nuxt project?",
    "options": [
      "app/server/",
      "server/",
      "src/server/",
      "nitro/"
    ],
    "correctIndex": 1,
    "explanation": "The server/ directory contains API routes, server middleware and Nitro plugins, all handled by the server engine.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Which nuxt.config.ts option registers a global stylesheet for the whole app?",
    "options": [
      "styles: []",
      "assets: []",
      "css: []",
      "head: []"
    ],
    "correctIndex": 2,
    "explanation": "The css option accepts an array of file paths that Nuxt includes globally in every page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "How do you apply a middleware named auth to a page?",
    "options": [
      "defineNuxtConfig({ middleware: \"auth\" })",
      "Add a Middleware component with a name prop",
      "Place an auth.vue file in app/pages/",
      "definePageMeta({ middleware: \"auth\" })"
    ],
    "correctIndex": 3,
    "explanation": "definePageMeta registers named middleware for a page, and Nuxt runs it before navigation completes.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What is payload extraction in Nuxt?",
    "options": [
      "Serializing server-side data and state into the HTML so the client can hydrate without refetching",
      "Extracting CSS into separate files",
      "Removing unused server routes at build time",
      "Splitting JavaScript into smaller chunks"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt embeds the payload in the rendered HTML so data fetched on the server is available during client hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Which situation commonly causes a hydration mismatch in Nuxt?",
    "options": [
      "Using useFetch on the server",
      "Rendering different markup on the server and client, for example using a random value during render",
      "Defining a layout",
      "Setting a page title with useSeoMeta"
    ],
    "correctIndex": 1,
    "explanation": "Hydration mismatches occur when server and client output differ; use ClientOnly or deterministic values for browser-specific APIs.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n\nWhat is the result of building this app?",
    "options": [
      "Every page is pre-rendered at build time",
      "The server renders HTML on each request",
      "The app is rendered entirely in the browser as an SPA",
      "Nuxt fails to build because ssr must be a string"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false switches Nuxt to SPA mode, producing a single HTML shell with client-side rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n\nWhich value is accessible in the browser?",
    "options": [
      "apiSecret only",
      "Both apiBase and apiSecret",
      "Neither value",
      "apiBase only"
    ],
    "correctIndex": 3,
    "explanation": "Only keys under runtimeConfig.public are exposed to the client; apiSecret remains server-only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n\nWhat does useRuntimeConfig().public.apiBase return at runtime?",
    "options": [
      "https://api.example.com",
      "/api",
      "undefined",
      "NUXT_PUBLIC_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE overrides runtimeConfig.public.apiBase at runtime, so the environment value wins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n\nWhy does this work without an import?",
    "options": [
      "Bundles them as separate server routes",
      "Nuxt auto-imports exports from app/composables/",
      "Converts them into Vue components",
      "Requires a manual import in every component"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt scans app/composables/ and registers their exports for auto-import across the app.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n\nWhat is the purpose of extending .nuxt/tsconfig.json?",
    "options": [
      "To disable TypeScript checking",
      "To load Nuxt CSS modules",
      "To inherit Nuxt-generated paths and types",
      "To configure SSR route rules"
    ],
    "correctIndex": 2,
    "explanation": "The generated .nuxt/tsconfig.json contains auto-import types and aliases, which projects extend for proper type inference.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n\nWhat happens in a production build?",
    "options": [
      "It renders only on the server",
      "It throws a build error",
      "It becomes a ClientOnly component",
      "The Debug panel content is not rendered"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly children are removed from production builds, so the debug content never appears.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n\nWhich URL serves this handler?",
    "options": [
      "/api/hello",
      "/hello",
      "/server/api/hello",
      "/api/hello.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nitro maps server/api/hello.ts to the /api/hello endpoint and serializes the returned object as JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "const { data, pending } = await useFetch(\"/api/items\")\n\nWhat does pending indicate in Nuxt?",
    "options": [
      "Whether the component is hydrated",
      "Whether the fetch request is currently in progress",
      "Whether the page is in production",
      "Whether the data was cached"
    ],
    "correctIndex": 1,
    "explanation": "useFetch returns pending to reflect the in-flight state of the request while it resolves.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "const { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n\nWhat does lazy: true change?",
    "options": [
      "The data is never fetched on the server",
      "The request is cached permanently",
      "Navigation is not blocked while data loads",
      "The key is ignored"
    ],
    "correctIndex": 2,
    "explanation": "With lazy: true the async function resolves after navigation, so data may be null initially and should be handled in the template.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "const user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n\nWhich statement is true?",
    "options": [
      "The state is reset on every navigation",
      "The state is stored in localStorage",
      "The state is only available on the server",
      "The state is shared across components and serialized to the client"
    ],
    "correctIndex": 3,
    "explanation": "useState keeps a single SSR-friendly instance per request keyed by \"user\" and transfers it via the payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n\nWhat happens when an unauthenticated user navigates?",
    "options": [
      "They are redirected to /login",
      "An error page is shown",
      "Navigation proceeds normally",
      "The middleware is skipped on the server"
    ],
    "correctIndex": 0,
    "explanation": "Returning navigateTo from route middleware redirects the navigation to the given path.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n\nWhich two features are configured?",
    "options": [
      "A plugin and a component",
      "A named middleware and a layout",
      "A server route and a store",
      "A head tag and a CSS file"
    ],
    "correctIndex": 1,
    "explanation": "definePageMeta declares page-level options such as middleware and layout for this route.",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n\nVisiting /users/42 logs what?",
    "options": [
      "[id]",
      "undefined",
      "42",
      "/users/42"
    ],
    "correctIndex": 2,
    "explanation": "The dynamic segment [id] is exposed as route.params.id, so the logged value is the string \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\" })\n\nWhat is the result in Nuxt?",
    "options": [
      "The app silently ignores the error",
      "A warning is logged but the page still renders",
      "Nuxt redirects to the home page",
      "Nuxt renders the error page with a 404 status"
    ],
    "correctIndex": 3,
    "explanation": "createError produces an error object that Nuxt handles by rendering the error page with the given status code.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "useSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n\nWhat does this produce?",
    "options": [
      "A title tag and a meta description tag",
      "A new route",
      "A server API response",
      "A layout component"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta maps its keys to the corresponding head tags for SEO.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n\nSending POST { \"ok\": true } returns what?",
    "options": [
      "An empty response",
      "{ \"ok\": true } as JSON",
      "A 405 error",
      "The raw request headers"
    ],
    "correctIndex": 1,
    "explanation": "The .post.ts suffix restricts the method to POST, readBody parses the JSON body, and returning it sends it back as JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "export default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n\nWhat is exposed to callers?",
    "options": [
      "undefined because secrets are hidden",
      "The public config only",
      "The private apiSecret value from the server",
      "An error because useRuntimeConfig is client-only"
    ],
    "correctIndex": 2,
    "explanation": "Server-side code can read private runtimeConfig keys; they are only hidden from the client bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nitro"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n\nWhat does nuxi generate do with /about?",
    "options": [
      "Skips /about entirely",
      "Serves /about only at runtime",
      "Redirects /about to /",
      "Pre-renders /about into a static HTML file"
    ],
    "correctIndex": 3,
    "explanation": "Prerender routes listed in Nitro config are generated as static HTML during nuxi generate.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n\nWhat is the effect for /admin pages?",
    "options": [
      "They are rendered client-side only",
      "They are fully static",
      "They are server-rendered twice",
      "They return 404"
    ],
    "correctIndex": 0,
    "explanation": "Hybrid rendering route rules let you disable SSR for matched paths, producing an SPA shell for those routes.",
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
    "question": "<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n\nWhy use ClientOnly here?",
    "options": [
      "To pre-render the div at build time",
      "To avoid rendering browser-only values on the server",
      "To cache the component",
      "To make it a server component"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly skips server rendering of its content, preventing mismatches for values that only exist in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "export default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n\nWhat happens for /blocked?",
    "options": [
      "The user is redirected home",
      "A 500 error is thrown",
      "The navigation is aborted and the user stays on the current page",
      "The route renders normally"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation stops the current navigation without redirecting to another route.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n\nHow do components access greet?",
    "options": [
      "useState(\"greet\")",
      "useRuntimeConfig().greet",
      "useRoute().greet",
      "useNuxtApp().$greet()"
    ],
    "correctIndex": 3,
    "explanation": "Values provided by a plugin are available on the Nuxt app instance, accessed with useNuxtApp().$greet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "auto-imports"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "<template>\n  <NuxtPage />\n</template>\n\nWhat is required for pages to render?",
    "options": [
      "app.vue must contain NuxtPage to display matched routes",
      "A layouts/ directory must exist",
      "SSR must be disabled",
      "A server route must be defined"
    ],
    "correctIndex": 0,
    "explanation": "NuxtPage is the component that renders the currently matched page; without it pages will not appear.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nWhat does NuxtLayout do?",
    "options": [
      "Registers a server route",
      "Wraps the page in the selected layout",
      "Disables hydration",
      "Creates a new middleware"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout renders the active layout around its slot content, allowing shared page chrome.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nWhen does this run?",
    "options": [
      "Only in the browser",
      "Only during build",
      "On every server request before routes handle it",
      "Only for static files"
    ],
    "correctIndex": 2,
    "explanation": "Server middleware in server/middleware/ runs on each incoming request before the route handler.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "const { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n\nWhat happens?",
    "options": [
      "Both requests run independently",
      "A duplicate key error is thrown",
      "The second call returns null",
      "The second call reuses the first result due to the shared key"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData deduplicates by key, so the second call with the same key returns the cached result of the first.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "const id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n\nChanging id to 2 does what?",
    "options": [
      "Refetches from /api/items/2",
      "Keeps data from /api/items/1",
      "Throws a hydration error",
      "Navigates to a new page"
    ],
    "correctIndex": 0,
    "explanation": "The watch option makes useFetch re-run whenever id changes, updating data with the new response.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n\nWhat is the effect?",
    "options": [
      "Tailwind CSS is installed globally on the machine",
      "Nuxt loads the Tailwind module during startup",
      "A new API route is created",
      "SSR is disabled"
    ],
    "correctIndex": 1,
    "explanation": "The modules array registers Nuxt modules that extend the app with configuration, plugins and components.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "export default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n\nWhat does this handler return?",
    "options": [
      "The request body",
      "The response status code",
      "The value of the x-token request header",
      "The full headers object"
    ],
    "correctIndex": 2,
    "explanation": "getHeader reads a single request header from the incoming event; a missing header returns undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n\nWhat is error used for?",
    "options": [
      "It is the current route object",
      "It is the Nuxt config",
      "It is the runtimeConfig",
      "It exposes statusCode and message from the handled error"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt passes the error object to app/error.vue so you can display status codes and messages.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "npx nuxi generate\n\nWhich statement about this command is correct?",
    "options": [
      "It builds the app and pre-renders routes to static files",
      "It only starts a development server",
      "It generates TypeScript types only",
      "It deploys to Netlify automatically"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate performs a production build followed by static prerendering of routes into .output/public.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nWhat does this enable?",
    "options": [
      "Server-side rendering only",
      "Nuxt DevTools during development",
      "Automatic testing",
      "Static generation"
    ],
    "correctIndex": 1,
    "explanation": "The devtools option turns on Nuxt DevTools, which provides component inspection and debugging.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n\nWhich test runner is this helper designed for?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt test-utils provides helpers that run with Vitest for unit and end-to-end testing.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n\nWhich module provides this component?",
    "options": [
      "@nuxt/fonts",
      "@nuxt/icon",
      "@nuxt/assets",
      "@nuxt/image"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image provides NuxtImg to optimize and resize images on the fly.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nWhat does this command do?",
    "options": [
      "Runs vue-tsc against the Nuxt-generated TypeScript project",
      "Only formats code",
      "Builds static HTML",
      "Starts the dev server"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck runs type checking using the generated .nuxt/tsconfig.json.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "export default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n\nWhat is the effect?",
    "options": [
      "The handler runs on every request uncached",
      "The response is cached for up to 60 seconds by Nitro",
      "The response is cached in the browser only",
      "It throws because caching needs a module"
    ],
    "correctIndex": 1,
    "explanation": "defineCachedEventHandler stores the handler result in the Nitro cache for maxAge seconds, reducing repeated computation.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n\nIf runtimeConfig.public.apiBase defaults to /api, what happens in dev?",
    "options": [
      "It stays /api because defaults win",
      "It becomes undefined",
      "It resolves to /dev-api from the .env file",
      "Nuxt ignores .env files"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt loads .env files into process.env, and NUXT_ prefixed variables override runtimeConfig defaults.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n\nHow is the home page rendered?",
    "options": [
      "Client-side only",
      "Server-rendered per request",
      "Not rendered at all",
      "Pre-rendered at build time"
    ],
    "correctIndex": 3,
    "explanation": "The prerender route rule generates the home page as static HTML at build time.",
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
    "question": "// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n\nDuring SSR, where is this data fetched?",
    "options": [
      "On the server and injected into the payload",
      "Only in the browser after hydration",
      "At build time only",
      "From localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useFetch runs on the server during SSR and serializes its result so the client hydrates without a duplicate request.",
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
    "question": "// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n\nWhere is data available immediately after hydration?",
    "options": [
      "Only after a new client fetch",
      "From the Nuxt payload embedded in the HTML",
      "From localStorage",
      "It is always undefined"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData serializes its result into the payload so the client can reuse it without refetching.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "npx nuxi build\n\nWhich directory holds the deployable Nitro server output?",
    "options": [
      ".nuxt",
      "dist",
      ".output",
      ".next"
    ],
    "correctIndex": 2,
    "explanation": "The production server bundle is written to .output and can be deployed to Node or serverless platforms.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n\nWhich statement about Nuxt conventions is true?",
    "options": [
      "There is no default source directory",
      "All code must live in the project root",
      "srcDir only affects CSS files",
      "Pages live under srcDir/pages by default"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 4 defaults srcDir to app/, so pages, components and composables are resolved relative to app/.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "app/\n  components/\n  composables/\n  pages/\nserver/\n  api/\n\nWhich path contains a Nitro API endpoint?",
    "options": [
      "server/api/",
      "app/components/",
      "app/pages/",
      "app/composables/"
    ],
    "correctIndex": 0,
    "explanation": "API endpoints are defined under server/api/, while app/ holds client and shared application code.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n\nWhich module reads this configuration?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/i18n",
      "@nuxt/test-utils",
      "@nuxt/fonts"
    ],
    "correctIndex": 1,
    "explanation": "The i18n config key belongs to @nuxtjs/i18n, which adds locale routing and translation support.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "nuxt-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n\nWhy is databaseUrl not exposed to the client?",
    "options": [
      "It has an empty default",
      "It is a string",
      "It is outside runtimeConfig.public",
      "It needs a plugin"
    ],
    "correctIndex": 2,
    "explanation": "Only runtimeConfig.public values are serialized to the browser; top-level keys remain server-only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n\nWhat does the Lazy prefix do in Nuxt?",
    "options": [
      "Makes the component a server route",
      "Disables auto-imports for it",
      "Renders it on the server only",
      "Defers loading the component until it is needed"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt auto-imports Lazy-prefixed components as async components, code-splitting them until they are rendered.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "export default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nWhat is the effect?",
    "options": [
      "main.css is included globally in the app",
      "It creates a new page",
      "It enables SSR",
      "It registers a plugin"
    ],
    "correctIndex": 0,
    "explanation": "The css option adds stylesheets to the global bundle applied across all pages.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n\nHow do you read this in a component?",
    "options": [
      "useRuntimeConfig().theme.primary",
      "useAppConfig().theme.primary",
      "useState(\"theme\")",
      "useRoute().theme"
    ],
    "correctIndex": 1,
    "explanation": "useAppConfig exposes reactive app config defined in app.config.ts, distinct from environment-based runtimeConfig.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n\nWhere does this code run?",
    "options": [
      "In the browser after hydration",
      "Only during static generation",
      "Inside the Nitro server during rendering",
      "In the Vue router"
    ],
    "correctIndex": 2,
    "explanation": "Nitro plugins run in the server engine and can hook into server lifecycle events such as render:response.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nRequesting GET /api/items/7 returns what?",
    "options": [
      "undefined",
      "The full request body",
      "A 404 status",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "getRouterParam reads the dynamic segment from the route, and .get.ts restricts the handler to GET requests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which file is the root Vue component rendered by Nuxt 4 by default?",
    "options": [
      "app/app.vue",
      "app/pages/index.vue",
      "app/layouts/default.vue",
      "nuxt.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 4 uses app/app.vue as the root component; NuxtPage inside it renders the matched page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Where is the compatibilityDate setting declared in a Nuxt project?",
    "options": [
      "package.json",
      "nuxt.config.ts",
      "app/nuxt.ts",
      "server/config.ts"
    ],
    "correctIndex": 1,
    "explanation": "compatibilityDate is a top-level nuxt.config.ts option that pins Nuxt behavior to a chosen date.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Which runtimeConfig location should hold an API secret that must not be serialized into HTML?",
    "options": [
      "runtimeConfig.public.apiSecret",
      "appConfig.apiSecret",
      "runtimeConfig.apiSecret",
      "process.env.NUXT_API_SECRET only"
    ],
    "correctIndex": 2,
    "explanation": "Top-level runtimeConfig values stay server-side and are not serialized into the client payload.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Where does Nuxt load a .env file from by default in development?",
    "options": [
      "public/",
      "server/",
      ".nuxt/",
      "project root"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt loads environment variables from a .env file in the project root during development.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Which virtual module explicitly imports Nuxt auto-imported helpers?",
    "options": [
      "#imports",
      "#app",
      "#build",
      "#nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt exposes auto-imported composables and utilities through the #imports virtual module when explicit imports are preferred.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which generated file contains TypeScript declarations for Nuxt auto-imports?",
    "options": [
      "nuxt.config.ts",
      ".nuxt/imports.d.ts",
      "app/composables/index.ts",
      "server/tsconfig.json"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt generates .nuxt/imports.d.ts to describe auto-imported composables, components and utilities.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Which Nuxt component is intended for debug panels that should not ship to production users?",
    "options": [
      "ClientOnly",
      "ServerOnly",
      "DevOnly",
      "NoSSR"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly renders its children only in development and removes them from production builds.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which nuxt.config option configures rendering behavior per route?",
    "options": [
      "serverHandlers",
      "renderModes",
      "pageMeta",
      "routeRules"
    ],
    "correctIndex": 3,
    "explanation": "routeRules maps route patterns to rendering, caching and prerendering settings.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "During a universal SSR request, where are Nuxt data-fetch composables first executed?",
    "options": [
      "in the server rendering context",
      "only in browser",
      "only in Nitro middleware",
      "in a service worker"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt executes setup on the server to render initial HTML, then serializes fetched data for client hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "In Nuxt, what is a hydration mismatch?",
    "options": [
      "Nitro returns compressed HTML",
      "SSR HTML differs from initial client render",
      "A route has no component",
      "A plugin is registered twice"
    ],
    "correctIndex": 1,
    "explanation": "A hydration mismatch happens when the client render differs from server-rendered HTML, which can force a client re-render.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "In Nuxt SPA mode, what does the initial HTML generally contain?",
    "options": [
      "A fully rendered page payload",
      "Static HTML for every route",
      "Only an app shell without pre-rendered page markup",
      "A server-rendered error page"
    ],
    "correctIndex": 2,
    "explanation": "With ssr false, Nuxt does not render pages on the server, so the browser mounts and renders the app.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which Nitro prerender feature discovers additional static routes by following links?",
    "options": [
      "swr",
      "hydrate",
      "redirect",
      "crawlLinks"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate uses Nitro prerendering, and crawlLinks follows internal links to discover routes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Which Nitro convention makes helpers in server/utils available without imports in handlers?",
    "options": [
      "They are auto-imported by Nitro",
      "They are registered as Vue components",
      "They are copied into public/",
      "They become route middleware"
    ],
    "correctIndex": 0,
    "explanation": "Nitro scans server/utils and auto-imports its exported helpers for server code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Which filename defines a Nitro API handler that only accepts POST requests?",
    "options": [
      "server/api/items.ts",
      "server/api/items.post.ts",
      "server/api/post/items.ts",
      "app/api/items.ts"
    ],
    "correctIndex": 1,
    "explanation": "Nitro uses method suffixes such as .post.ts to restrict an event handler to one HTTP method.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does SWR caching mean in Nitro route rules?",
    "options": [
      "Always serve fresh HTML only",
      "Disable all caching for API routes",
      "Serve stale content while revalidating in the background",
      "Store state in browser localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Stale-while-revalidate lets Nitro serve cached content quickly while updating the cache for later requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What is the main goal of payload extraction in Nuxt?",
    "options": [
      "To remove all JavaScript from the page",
      "To prerender every route at build time",
      "To convert API routes into static files",
      "To move data needed for hydration into a serialized payload"
    ],
    "correctIndex": 3,
    "explanation": "Payload extraction stores fetched data in the Nuxt payload so hydration can reuse it instead of duplicating server work.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Which page file maps to the URL /products in Nuxt file-based routing?",
    "options": [
      "app/pages/products/index.vue",
      "app/pages/product.vue",
      "app/pages/products/[id].vue",
      "app/views/products.vue"
    ],
    "correctIndex": 0,
    "explanation": "app/pages/products/index.vue corresponds to /products, while a [id].vue file would be a dynamic child route.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Which layout filename is used automatically when a page does not select a layout?",
    "options": [
      "app/layouts/main.vue",
      "app/layouts/default.vue",
      "app/layouts/index.vue",
      "app/components/Layout.vue"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt applies app/layouts/default.vue by default and NuxtLayout wraps the current page with it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Which component name does Nuxt infer from app/components/User/Card.vue?",
    "options": [
      "Card",
      "ComponentsUserCard",
      "UserCard",
      "User/Card"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt generates component names from nested paths, so User and Card combine to UserCard.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Which Nuxt composable gives access to the current Nuxt app instance and plugin-provided values?",
    "options": [
      "useRuntimeConfig",
      "useAppConfig",
      "useRequestEvent",
      "useNuxtApp"
    ],
    "correctIndex": 3,
    "explanation": "useNuxtApp exposes the shared Nuxt context, hooks, payload and plugin injections.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "plugins"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Which plugin filename runs only in the browser?",
    "options": [
      "app/plugins/api.client.ts",
      "app/plugins/api.server.ts",
      "app/plugins/api.ts",
      "server/plugins/api.ts"
    ],
    "correctIndex": 0,
    "explanation": "The .client.ts suffix limits a Nuxt app plugin to client-side execution.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Which Nuxt Kit helper registers a plugin from a local Nuxt module?",
    "options": [
      "addComponent",
      "addPlugin",
      "addRoute",
      "addServer"
    ],
    "correctIndex": 1,
    "explanation": "addPlugin is a Nuxt Kit utility for registering a plugin during module setup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Which filename convention registers a route middleware globally in Nuxt?",
    "options": [
      "app/middleware/auth.ts",
      "app/middleware/global-auth.ts",
      "app/middleware/auth.global.ts",
      "server/middleware/auth.global.ts"
    ],
    "correctIndex": 2,
    "explanation": "The .global.ts suffix makes a route middleware run on every navigation without definePageMeta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which Nuxt composable clears the current error and can redirect from an error page?",
    "options": [
      "showError",
      "useError",
      "createError",
      "clearError"
    ],
    "correctIndex": 3,
    "explanation": "clearError resets Nuxt error state and accepts options such as redirect.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Which error property is commonly checked to render 404-specific UI in app/error.vue?",
    "options": [
      "statusCode",
      "message",
      "statusMessage",
      "stack"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt error objects include statusCode, statusMessage and message, with statusCode used for status-specific branches.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which page file matches /posts/123/edit?",
    "options": [
      "app/pages/posts/id/edit.vue",
      "app/pages/posts/[id]/edit.vue",
      "app/pages/posts/edit/[id].vue",
      "app/pages/[posts]/123/edit.vue"
    ],
    "correctIndex": 1,
    "explanation": "The [id] segment captures one dynamic path segment, so posts/[id]/edit.vue matches /posts/123/edit.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What is the first argument of useAsyncData primarily used for?",
    "options": [
      "The request URL",
      "The HTTP method",
      "A unique key for caching and deduplication",
      "The error message"
    ],
    "correctIndex": 2,
    "explanation": "The key identifies the data across the SSR payload and client requests, allowing Nuxt to deduplicate and reuse results.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Which useFetch option changes the resolved value before it is stored in data?",
    "options": [
      "pick",
      "filter",
      "map",
      "transform"
    ],
    "correctIndex": 3,
    "explanation": "transform receives the fetched result and returns the value stored in the data ref.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Why should useState keys be unique across a Nuxt app?",
    "options": [
      "Because the key identifies shared state in the Nuxt payload",
      "Because keys become CSS class names",
      "Because keys must match component filenames",
      "Because keys define HTTP routes"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt uses the key to share the same state instance and serialize it safely between server and client.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Which Nuxt composable provides SSR-aware cookie state for simple state management?",
    "options": [
      "useState",
      "useCookie",
      "useFetch",
      "useStorage"
    ],
    "correctIndex": 1,
    "explanation": "useCookie reads and writes cookies in a Nuxt-aware way, including on the server during SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which Nitro helper reads query parameters from an incoming request event?",
    "options": [
      "getRouterParam",
      "readBody",
      "getQuery",
      "getHeader"
    ],
    "correctIndex": 2,
    "explanation": "getQuery parses the request query string in a Nitro event handler.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Which directory defines Nitro server routes outside the /api namespace?",
    "options": [
      "app/routes/",
      "public/routes/",
      "nuxt/routes/",
      "server/routes/"
    ],
    "correctIndex": 3,
    "explanation": "server/routes maps files to server URLs, while server/api maps files under /api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which definePageMeta option can reject a route before navigation completes?",
    "options": [
      "validate",
      "middleware",
      "layout",
      "key"
    ],
    "correctIndex": 0,
    "explanation": "The validate hook receives the route and may return false or an error to block navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "pages"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Which useFetch result is useful for disabling a submit button while a Nuxt form request is running?",
    "options": [
      "data",
      "pending",
      "refresh",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "pending indicates whether the request is currently in progress; refresh, data and error serve other purposes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which useHead option defines a template for the document title across Nuxt pages?",
    "options": [
      "metaTemplate",
      "headTemplate",
      "titleTemplate",
      "ogTemplate"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate formats page titles globally, often with a site name suffix.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which Nuxt CLI command opens the DevTools interface for a running project?",
    "options": [
      "nuxi dev",
      "nuxi analyze",
      "nuxi info",
      "nuxi devtools"
    ],
    "correctIndex": 3,
    "explanation": "nuxi devtools launches the Nuxt DevTools UI.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which Nitro preset is commonly used to deploy a Nuxt app to a Node.js server?",
    "options": [
      "node-server",
      "static",
      "browser",
      "spa"
    ],
    "correctIndex": 0,
    "explanation": "The node-server preset builds a Node-compatible Nitro output for deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which Nuxt Test Utils helper mounts a component with Nuxt app context available?",
    "options": [
      "mount",
      "mountSuspended",
      "shallowMount",
      "setupNuxt"
    ],
    "correctIndex": 1,
    "explanation": "mountSuspended mounts a component while waiting for Nuxt Suspense-aware setup behavior.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Which Nuxt Image component renders responsive picture elements with optimized sources?",
    "options": [
      "NuxtImg",
      "NuxtImage",
      "NuxtPicture",
      "Picture"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPicture is provided by Nuxt Image for responsive picture markup.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which module is designed to self-host and optimize web fonts in Nuxt?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/robots",
      "@nuxt/schema",
      "@nuxt/fonts"
    ],
    "correctIndex": 3,
    "explanation": "@nuxt/fonts downloads and serves font assets from the Nuxt app instead of relying on external font CDNs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which path is a conventional location for global CSS in a Nuxt 4 app?",
    "options": [
      "app/assets/css/main.css",
      "server/assets/main.css",
      "public/css/main.css",
      "nuxt/assets/main.css"
    ],
    "correctIndex": 0,
    "explanation": "app/assets is the conventional source asset directory, and global CSS can be registered from nuxt.config.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which @nuxtjs/i18n option declares the locales supported by a Nuxt app?",
    "options": [
      "languages",
      "locales",
      "translations",
      "supportedLocales"
    ],
    "correctIndex": 1,
    "explanation": "The locales option lists locale codes and metadata used by the i18n module.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Which Nuxt feature automatically creates separate chunks for each page component?",
    "options": [
      "manual script tags",
      "Nitro prerendering",
      "file-based pages with dynamic imports",
      "DevOnly components"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt turns page files into route components loaded on demand, giving route-level code splitting.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Which Nitro call helps protect a session cookie from client-side JavaScript access?",
    "options": [
      "useCookie(\"session\", { client: true })",
      "navigateTo(\"/session\")",
      "setResponseStatus(event, 200)",
      "setCookie(event, \"session\", value, { httpOnly: true })"
    ],
    "correctIndex": 3,
    "explanation": "The httpOnly flag prevents browser JavaScript from reading the cookie while still sending it with requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which root directory contains static files served directly by Nuxt at URLs such as /favicon.ico?",
    "options": [
      "public/",
      "app/assets/",
      "server/public/",
      "static/"
    ],
    "correctIndex": 0,
    "explanation": "Files in public/ are copied as-is and served from the site root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Which nuxt.config option prefixes all Nuxt routes and asset URLs with a base path?",
    "options": [
      "router.base",
      "app.baseURL",
      "nitro.baseURL",
      "publicPath"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 uses app.baseURL to mount the app and its generated asset links under a base path.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Which helper reads runtimeConfig values inside a Nitro event handler?",
    "options": [
      "useAppConfig",
      "useFetch",
      "useRuntimeConfig",
      "useNuxtApp"
    ],
    "correctIndex": 2,
    "explanation": "useRuntimeConfig is available in both Nuxt app code and Nitro server handlers.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which file does Nuxt load automatically for local environment variables during development?",
    "options": [
      "config.env",
      "nuxt.env",
      "server/.env",
      ".env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt loads a root .env file in development and maps NUXT_ variables into runtime config where configured.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Which Nuxt feature lets components use ref and computed without explicit imports?",
    "options": [
      "auto-imports",
      "Nitro plugins",
      "prerendering",
      "payload extraction"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-imports Vue APIs, Nuxt composables and project utilities into app code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Which nuxt.config field controls experimental payload extraction?",
    "options": [
      "nitro.payload",
      "experimental.payloadExtraction",
      "routeRules.payload",
      "app.payload"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt exposes the payload extraction experiment under the experimental config namespace.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nVisiting /about when app/pages/about.vue exists renders what?",
    "options": [
      "Only the default layout with no page content",
      "A 404 error because app.vue has no route",
      "About page inside NuxtLayout",
      "The Nitro server route for /about"
    ],
    "correctIndex": 2,
    "explanation": "app.vue is the root component, NuxtPage renders the matched page, and NuxtLayout applies the selected layout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "layouts"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "// app/pages/products/index.vue\n// app/pages/products/[id].vue\n\nWhich URL is handled by app/pages/products/[id].vue?",
    "options": [
      "/products",
      "/products/new/edit",
      "/api/products/42",
      "/products/42"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic [id] segment matches one nested URL segment under /products.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n\nWhat does this page meta setting do?",
    "options": [
      "Disables layout wrapping for this page",
      "Uses app/layouts/false.vue",
      "Redirects to /settings/false",
      "Registers a middleware named false"
    ],
    "correctIndex": 0,
    "explanation": "The layout false value tells NuxtLayout not to wrap the page in a layout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n\nWhere does Nuxt resolve FormsTextInput from?",
    "options": [
      "app/pages/forms/TextInput.vue",
      "app/components/forms/TextInput.vue",
      "server/components/forms/TextInput.vue",
      "public/forms/TextInput.vue"
    ],
    "correctIndex": 1,
    "explanation": "Nested component paths build component names by joining directory and file segments.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "// app/pages/url.vue\nconst url = useRequestURL()\n\nWhat does useRequestURL provide during SSR?",
    "options": [
      "The Nitro event only",
      "The runtimeConfig object",
      "The current request URL with Nuxt-aware server context",
      "The component route name"
    ],
    "correctIndex": 2,
    "explanation": "useRequestURL returns the incoming request URL in a form usable on server and client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n\nWhen does the log run?",
    "options": [
      "During server rendering only",
      "In every Nitro API handler",
      "Only during prerendering",
      "Only in the browser"
    ],
    "correctIndex": 3,
    "explanation": "A .client.ts plugin is registered only on the client side.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n\nWhat happens when this module is installed?",
    "options": [
      "A Nuxt plugin is registered during module setup",
      "A page route is created at /hello",
      "A Nitro handler is added at /api/hello",
      "A layout becomes global"
    ],
    "correctIndex": 0,
    "explanation": "addPlugin registers the referenced runtime plugin with the Nuxt app during module setup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n\nWhat triggers the redirect?",
    "options": [
      "Any Nitro request",
      "Any page with requiresAuth in route meta",
      "Only API routes named login",
      "Only production builds"
    ],
    "correctIndex": 1,
    "explanation": "Route middleware reads route metadata and navigateTo redirects the navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n\nWhat does this do when the error page renders?",
    "options": [
      "Shows the error page forever",
      "Throws a second server error",
      "Redirects to the home page and clears the error state",
      "Disables all future error pages"
    ],
    "correctIndex": 2,
    "explanation": "clearError resets the current Nuxt error and can redirect to a safe route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n\nIf props.error.statusCode is 404, what is a typical Nuxt use?",
    "options": [
      "Start a new SSR request",
      "Register a global middleware",
      "Fetch runtimeConfig secrets",
      "Render not-found specific UI"
    ],
    "correctIndex": 3,
    "explanation": "app/error.vue receives the error object and can branch on statusCode for status-specific UI.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "// app/pages/docs/[...slug].vue\nconst route = useRoute()\n\nVisiting /docs/a/b sets route.params.slug to what?",
    "options": [
      "[\"a\", \"b\"]",
      "\"a\" only",
      "undefined",
      "\"/docs/a/b\""
    ],
    "correctIndex": 0,
    "explanation": "A catch-all route param contains an array of the matched path segments.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "const { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n\nWhat is stored in data?",
    "options": [
      "The raw API response",
      "An object containing only title",
      "The request promise",
      "A Nuxt route object"
    ],
    "correctIndex": 1,
    "explanation": "transform is applied before the data ref is populated.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "const { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n\nWhen does the request fire?",
    "options": [
      "Automatically during SSR",
      "Only after hydration completes",
      "Only when execute is called",
      "Never, because immediate is false"
    ],
    "correctIndex": 2,
    "explanation": "Setting immediate to false prevents the automatic request, and execute triggers it manually.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n\nWhat is true after SSR hydration?",
    "options": [
      "Each client starts with an empty cart regardless of server state",
      "Nuxt throws because arrays are unsupported in useState",
      "The cart becomes a global Nitro cache",
      "The cart state is serialized and restored for the client"
    ],
    "correctIndex": 3,
    "explanation": "useState state is shared during SSR and serialized into the payload so the client continues from the server value.",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n\nWhat happens for matching API routes?",
    "options": [
      "Responses may be served stale while revalidated in the background",
      "All caching is disabled",
      "Every request bypasses Nitro",
      "Responses are prerendered as static files"
    ],
    "correctIndex": 0,
    "explanation": "The swr rule adds stale-while-revalidate caching through Nitro route rules.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n\nWith useAsyncData on an SSR page, where can the client get fetched data?",
    "options": [
      "Only from browser localStorage",
      "From the Nuxt payload instead of refetching necessarily",
      "Only from a new API request",
      "From public/ assets"
    ],
    "correctIndex": 1,
    "explanation": "Payload extraction serializes data so hydration can reuse it without repeating the same fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n\nWhich URL serves this handler?",
    "options": [
      "/api/robots.txt",
      "/server/routes/robots.txt",
      "/robots.txt",
      "/public/robots.txt"
    ],
    "correctIndex": 2,
    "explanation": "server/routes maps directly to site URLs outside the /api prefix.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n\nWhy does this work without an import?",
    "options": [
      "Vue auto-imports all server files",
      "public/ files are injected globally",
      "Route middleware registers utilities",
      "Nuxt auto-imports server utils into Nitro handlers"
    ],
    "correctIndex": 3,
    "explanation": "Nitro scans server/utils and auto-imports exported helpers for server code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n\nWhat is the effect on Nuxt routing?",
    "options": [
      "Pages are served under /admin/",
      "Only the /admin page is prerendered",
      "API routes are disabled",
      "The app is rendered as SPA only"
    ],
    "correctIndex": 0,
    "explanation": "app.baseURL mounts the Nuxt application and its generated asset links under the base path.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n\nIn the browser, what does config.apiSecret evaluate to?",
    "options": [
      "\"s3cret\"",
      "undefined",
      "\"/api\"",
      "An empty object"
    ],
    "correctIndex": 1,
    "explanation": "Private top-level runtimeConfig values are not exposed to the client; only runtimeConfig.public is serialized.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n\nWhat must exist for this to return abc123?",
    "options": [
      "runtimeConfig.public.apiToken declared only",
      "A plugin named token",
      "runtimeConfig.apiToken declared with NUXT_API_TOKEN mapping",
      "A page route named token"
    ],
    "correctIndex": 2,
    "explanation": "NUXT_ environment variables override matching runtimeConfig keys, and private keys remain server-side.",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n\nWhat does the dirs option do?",
    "options": [
      "Creates a server route named shared",
      "Adds a layout called shared",
      "Copies shared to public/",
      "Adds shared to Nuxt auto-import directories"
    ],
    "correctIndex": 3,
    "explanation": "The imports.dirs option adds custom directories whose exports become auto-imported in Nuxt app code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nuxt-config"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nWhich configuration does this Nuxt command use for type checking?",
    "options": [
      "The generated .nuxt/tsconfig.json",
      "Only vite.config.ts",
      "Only server/tsconfig.json",
      "The browser tsconfig.json"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck uses the Nuxt generated TypeScript configuration, including auto-import declarations.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "useSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n\nWhich tags does Nuxt create?",
    "options": [
      "Only CSS variables",
      "title and og:title metadata",
      "A robots.txt route",
      "A layout component"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta maps typed keys such as title and ogTitle to document head metadata.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n\nVisiting /items/abc does what?",
    "options": [
      "The page renders with id abc",
      "Nuxt redirects to /items",
      "Navigation is rejected by page validation",
      "A server middleware throws a 500 error"
    ],
    "correctIndex": 2,
    "explanation": "A validate function returning false blocks navigation and lets Nuxt handle the failed validation.",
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
    "question": "const { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n\nWhat does pending show during execute?",
    "options": [
      "The response status code only",
      "The current route params",
      "The number of registered plugins",
      "Whether the POST request is in progress"
    ],
    "correctIndex": 3,
    "explanation": "pending tracks the in-flight state of the useFetch request.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n\nWhat does Nuxt use when no theme cookie exists?",
    "options": [
      "\"light\"",
      "null",
      "A random value",
      "The runtimeConfig secret"
    ],
    "correctIndex": 0,
    "explanation": "useCookie applies the default factory and keeps cookie value in sync with SSR and browser requests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nWhat does nuxi build produce?",
    "options": [
      "A static-only .output/public directory",
      "A Node-compatible Nitro server output",
      "A Vue CLI bundle",
      "A single HTML file only"
    ],
    "correctIndex": 1,
    "explanation": "The node-server preset targets Node deployment and writes the server output for deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nWhat does mountSuspended add compared with plain mounting?",
    "options": [
      "It disables all Nuxt composables",
      "It converts the component into a page",
      "It waits for Nuxt-aware async setup and injections",
      "It prerenders the component"
    ],
    "correctIndex": 2,
    "explanation": "mountSuspended is a Nuxt Test Utils helper that mounts with app context and supports async setup.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n\nWhat does Nuxt Image do?",
    "options": [
      "Creates a new page route",
      "Adds a global CSS reset",
      "Registers an API handler",
      "Serves an optimized WebP image source"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image transforms and optimizes images through the configured provider.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n\nWhat is the main effect?",
    "options": [
      "Fonts are handled through the Nuxt fonts module",
      "All images become WebP",
      "Routes are converted to SPA mode",
      "Error pages are disabled"
    ],
    "correctIndex": 0,
    "explanation": "Registering @nuxt/fonts enables Nuxt font optimization and self-hosting features.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "modules"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "useHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n\nWhere does Nuxt place this link?",
    "options": [
      "In server/api routes",
      "In the document head managed by Unhead",
      "In public/ automatically",
      "In the Nuxt payload only"
    ],
    "correctIndex": 1,
    "explanation": "useHead manages document head tags such as stylesheets through Nuxt head management.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "css"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nWhich locale is active before a user selects another?",
    "options": [
      "fr",
      "null",
      "en",
      "Both at once"
    ],
    "correctIndex": 2,
    "explanation": "The defaultLocale option sets the initial locale for @nuxtjs/i18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n\nHow are matching pages built?",
    "options": [
      "Rendered only in browser",
      "Served only through API handlers",
      "Excluded from the build",
      "Pre-rendered as static HTML during generation"
    ],
    "correctIndex": 3,
    "explanation": "The prerender true rule tells Nitro to generate static HTML for matching routes at build time.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n\nWhat does getCookie read?",
    "options": [
      "The session cookie from the request",
      "The JSON request body",
      "The route params",
      "The runtimeConfig public values"
    ],
    "correctIndex": 0,
    "explanation": "getCookie reads a named cookie from the incoming Nitro request event.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\npublic/\n  favicon.ico\n\nWhich file is served at /favicon.ico?",
    "options": [
      "app/pages/index.vue",
      "public/favicon.ico",
      "server/api/health.ts",
      "No file; Nuxt returns 404"
    ],
    "correctIndex": 1,
    "explanation": "Files in public/ are served directly from the root URL.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "npx nuxi devtools\n\nWhat is the direct result of this Nuxt command?",
    "options": [
      "It prerenders all routes",
      "It creates a new module",
      "It opens Nuxt DevTools",
      "It deletes .nuxt"
    ],
    "correctIndex": 2,
    "explanation": "The nuxi devtools command launches the DevTools interface for the project.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "npx nuxi@latest init my-app\n\nWhat does this Nuxt command do?",
    "options": [
      "Starts a production server",
      "Builds a single route",
      "Publishes to a hosting provider",
      "Creates a new Nuxt project scaffold"
    ],
    "correctIndex": 3,
    "explanation": "The nuxi init command scaffolds a new Nuxt application.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n\nWhat is true in the initial server HTML?",
    "options": [
      "It does not fetch or include the API data on the server",
      "It contains the fetched time from the API",
      "It always contains a 500 error",
      "It includes only runtimeConfig secrets"
    ],
    "correctIndex": 0,
    "explanation": "Setting server to false skips server-side fetching so the request happens in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n\nWhat happens for the first page request?",
    "options": [
      "Nuxt skips all data fetching",
      "Nuxt renders HTML on the server after fetching data",
      "Nuxt redirects to /api/hello",
      "Nuxt disables hydration"
    ],
    "correctIndex": 1,
    "explanation": "Universal SSR executes data fetching on the server and includes the result in the rendered HTML and payload.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n\nHow is the home page rendered?",
    "options": [
      "Every route becomes static HTML",
      "The /api routes are disabled",
      "Client-side only while other routes may remain SSR",
      "Nuxt returns a 404 for /"
    ],
    "correctIndex": 2,
    "explanation": "Route rules allow hybrid rendering, so ssr false makes only matching routes client-rendered.",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n\nnpx nuxi generate\n\nWhat does crawlLinks do?",
    "options": [
      "Crawls only external links",
      "Disables all prerendering",
      "Converts SSR pages to API routes",
      "Follows internal links to discover routes to prerender"
    ],
    "correctIndex": 3,
    "explanation": "Nitro prerender crawling discovers linked internal pages during static generation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n\nWhy can hydration reuse the server value?",
    "options": [
      "Nuxt serializes useState values into the payload",
      "Date.now is ignored during SSR",
      "Nuxt always disables SSR for Date.now",
      "useState is stored in public/"
    ],
    "correctIndex": 0,
    "explanation": "useState is payload-aware, which avoids recreating different state during hydration.",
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
    "question": "// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n\nWhat is $api.base?",
    "options": [
      "undefined",
      "\"/api\"",
      "The runtimeConfig secret",
      "The current route path"
    ],
    "correctIndex": 1,
    "explanation": "Plugin provide values are injected into the Nuxt app and accessed through useNuxtApp with a dollar prefix by convention.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "composables"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n\nThe module is not listed in nuxt.config.ts. Why can Nuxt still load it?",
    "options": [
      "All TypeScript files are Nuxt modules",
      "Nuxt loads modules only from server/",
      "Nuxt auto-registers local modules from modules/",
      "The log comes from an API route"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt scans the local modules directory and registers modules found there automatically.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n\nWhat does Nuxt do?",
    "options": [
      "Creates a Nitro route",
      "Sets a cookie automatically",
      "Disables the layout",
      "Throws an app error handled by the error page"
    ],
    "correctIndex": 3,
    "explanation": "showError creates and throws an error that Nuxt renders through its error handling flow.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "const { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n\nWhat is the purpose of getCachedData here?",
    "options": [
      "Return previously payload data before fetching",
      "Force every request to hit the network",
      "Register a cache route rule",
      "Transform product objects"
    ],
    "correctIndex": 0,
    "explanation": "getCachedData lets useFetch supply cached data from the Nuxt app payload.",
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
    "question": "const { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n\nWhat is placed in the SSR payload for this key?",
    "options": [
      "The full API response",
      "Nothing from this server-disabled call",
      "Only the error object",
      "A cached layout"
    ],
    "correctIndex": 1,
    "explanation": "Setting server to false skips server-side execution, so the call does not populate SSR payload data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "payload-extraction"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n\nWhat happens when navigating to /old?",
    "options": [
      "Nuxt renders /old and /new together",
      "Nuxt creates an API route named new",
      "Nuxt redirects to /new",
      "Nuxt throws a hydration error"
    ],
    "correctIndex": 2,
    "explanation": "The definePageMeta redirect option sets a route-level redirect before the page is displayed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nWhen does this handler run?",
    "options": [
      "Only on client-side navigation",
      "Only when a layout is mounted",
      "Only during npm install",
      "On every incoming Nitro request, including pages and API routes"
    ],
    "correctIndex": 3,
    "explanation": "server/middleware registers Nitro middleware that runs for incoming server requests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "middleware",
      "server-routes"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What is the primary purpose of Nuxt's useState composable?",
    "options": [
      "To manage shared, SSR-friendly reactive state that is serialized into the payload",
      "To persist data in localStorage automatically",
      "To create a Vuex store with modules",
      "To fetch data from an external API"
    ],
    "correctIndex": 0,
    "explanation": "useState creates reactive state shared across components and serialized into the Nuxt payload so it survives SSR hydration. It is intended for simple global state rather than a full Vuex-style store.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Where should you place a file to expose an API endpoint at /api/hello in Nuxt?",
    "options": [
      "app/pages/api/hello.vue",
      "server/api/hello.ts",
      "app/api/hello.ts",
      "plugins/hello.ts"
    ],
    "correctIndex": 1,
    "explanation": "Files in server/api/ are auto-registered as Nitro API handlers, so server/api/hello.ts maps to /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Which function defines a Nitro event handler in a server/api route?",
    "options": [
      "defineComponent",
      "defineNuxtConfig",
      "defineEventHandler",
      "definePageMeta"
    ],
    "correctIndex": 2,
    "explanation": "defineEventHandler registers a handler that receives the event and returns a response; it is the standard way to build server/api endpoints.",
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
    "question": "How does $fetch behave in Nuxt when a server responds with a 4xx or 5xx status?",
    "options": [
      "It returns undefined silently",
      "It retries automatically three times",
      "It resolves with the error response object",
      "It throws an error"
    ],
    "correctIndex": 3,
    "explanation": "$fetch rejects on non-success HTTP status codes, so validation failures should be handled with try/catch or the error ref exposed by useFetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Which Nuxt utility is most appropriate for submitting a form to a server/api endpoint from the client?",
    "options": [
      "$fetch",
      "useSeoMeta",
      "defineNuxtRouteMiddleware",
      "useCssModule"
    ],
    "correctIndex": 0,
    "explanation": "$fetch performs HTTP requests and is the usual way to POST form data to a server/api handler from a component event handler.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Which composable provides a type-safe way to define SEO and social meta tags in Nuxt?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useState",
      "useFetch"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta defines SEO fields such as title, description and ogImage as a flat, type-safe object; useHead is the lower-level alternative.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What is the purpose of Nuxt DevTools?",
    "options": [
      "It compiles the production bundle",
      "It deploys the app to a hosting provider",
      "It provides an in-app inspector for components, data, routes and performance",
      "It lints TypeScript files"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt DevTools is a development-only overlay for inspecting components, composables, routes, payloads and performance while building the app.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What is the default output directory of a production Nuxt build?",
    "options": [
      "dist/",
      ".nuxt/",
      "build/",
      ".output/"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build produces a .output/ directory containing the Nitro server and client assets, ready for deployment with the appropriate preset.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Which package is the official Nuxt test utilities library?",
    "options": [
      "@nuxt/test-utils",
      "@vue/test-utils-nuxt",
      "nuxt-jest",
      "@nuxt/playwright"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/test-utils provides helpers such as setup, mountSuspended and renderSuspended for unit and end-to-end testing of Nuxt apps.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which component does @nuxt/image provide for optimized images?",
    "options": [
      "<img> (native only)",
      "<NuxtImg>",
      "<ImageOptimizer>",
      "<Picture>"
    ],
    "correctIndex": 1,
    "explanation": "@nuxt/image provides <NuxtImg> and <NuxtPicture> to resize, optimize and lazily load images through the Nuxt image pipeline.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does the @nuxt/fonts module do by default?",
    "options": [
      "It converts fonts to images",
      "It removes all font declarations",
      "It downloads and self-hosts fonts referenced in your app",
      "It only works with system fonts"
    ],
    "correctIndex": 2,
    "explanation": "@nuxt/fonts detects font usages and self-hosts them locally for better privacy and performance, with configuration under the fonts key.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Which nuxt.config key registers global CSS files to be included in every page?",
    "options": [
      "styles",
      "assets",
      "globalStyles",
      "css"
    ],
    "correctIndex": 3,
    "explanation": "The css array in nuxt.config lists global stylesheet paths that Nuxt injects into the app; component-scoped styles use <style scoped> in .vue files.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Which module is commonly used to add internationalization to a Nuxt app?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxt/locales",
      "nuxt-translate",
      "@nuxtjs/lang"
    ],
    "correctIndex": 0,
    "explanation": "@nuxtjs/i18n is the community module providing locale switching, route localization and translation helpers through useI18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Which of these is a built-in Nuxt performance feature for reducing initial page weight?",
    "options": [
      "Disabling all JavaScript",
      "Payload extraction of useAsyncData results",
      "Inlining every CSS file into HTML",
      "Loading all components eagerly"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt extracts useAsyncData payloads into a separate script and supports code splitting and lazy components to reduce the initial HTML and JS delivered.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Where should a secret API key be stored in a Nuxt app?",
    "options": [
      "In runtimeConfig.public so it is available everywhere",
      "In app.vue as a constant",
      "In top-level (private) runtimeConfig and accessed only on the server",
      "In a .vue template"
    ],
    "correctIndex": 2,
    "explanation": "Secrets belong in private runtimeConfig keys, which are only available server-side; anything under runtimeConfig.public is serialized to the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Which function wraps the configuration object in nuxt.config.ts?",
    "options": [
      "defineConfig",
      "createNuxtApp",
      "defineNuxtModule",
      "defineNuxtConfig"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig provides typing and autocompletion for the Nuxt configuration object.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which section of runtimeConfig is safe to expose to the browser?",
    "options": [
      "public",
      "private",
      "server",
      "secret"
    ],
    "correctIndex": 0,
    "explanation": "Only runtimeConfig.public values are serialized into the client payload; other keys remain server-only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What enables using ref() in a Nuxt component without importing it from 'vue'?",
    "options": [
      "A global Vue plugin named ref",
      "Nuxt auto-imports",
      "The components/ directory",
      "The pages/ directory"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt auto-imports Vue reactivity APIs, composables from app/composables/, and utilities so they can be used without explicit imports.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "How is a third-party Nuxt module typically enabled in a project?",
    "options": [
      "By importing it in app.vue",
      "By placing it in app/pages/",
      "By adding it to the modules array in nuxt.config",
      "By naming a file with .module.vue"
    ],
    "correctIndex": 2,
    "explanation": "Modules are installed as packages and listed in the modules array of nuxt.config, where Nuxt loads them during startup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What role does Nitro play in a Nuxt application?",
    "options": [
      "It is the CSS preprocessor",
      "It is the client-side router",
      "It is the state management library",
      "It is the server engine that powers server routes and deployment targets"
    ],
    "correctIndex": 3,
    "explanation": "Nitro is the server engine behind server routes and API endpoints, and it can be deployed to many hosting platforms via presets.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Which rendering mode renders HTML on the server for each request in Nuxt?",
    "options": [
      "Universal (SSR)",
      "SPA",
      "Static generation",
      "Client-only"
    ],
    "correctIndex": 0,
    "explanation": "Universal rendering (SSR) generates HTML on the server for each request, then hydrates that markup on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What is a hydration mismatch in Nuxt?",
    "options": [
      "When a component has no template",
      "When SSR HTML differs from the client initial render",
      "When two routes share a name",
      "When CSS fails to load"
    ],
    "correctIndex": 1,
    "explanation": "A hydration mismatch happens when the DOM produced on the server differs from the client render, often due to browser-only values; use ClientOnly or deterministic values.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which command pre-renders a Nuxt app into static HTML files?",
    "options": [
      "nuxi dev",
      "nuxi build",
      "nuxi generate",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "nuxi generate builds the app and pre-renders routes into static files suitable for static hosting.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "In which directory do general server routes (non-API) live in Nuxt 4?",
    "options": [
      "app/server/",
      "pages/api/",
      ".output/server/",
      "server/"
    ],
    "correctIndex": 3,
    "explanation": "Server routes and middleware live in the top-level server/ directory, separate from the app/ source directory in Nuxt 4.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "directory-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Which Nitro helper creates a cached event handler with revalidation support?",
    "options": [
      "defineCachedEventHandler",
      "defineNuxtComponent",
      "useLazyFetch",
      "createError"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler, along with routeRules swr, lets Nitro cache responses with revalidation to speed up repeated requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What is the main benefit of Nuxt payload extraction?",
    "options": [
      "It removes the need for a server",
      "It reduces HTML size by moving useAsyncData results into a separate script",
      "It minifies CSS",
      "It disables hydration"
    ],
    "correctIndex": 1,
    "explanation": "Payload extraction moves serialized data into a separate JS payload file, reducing the size of the initial HTML document while keeping data available on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "In Nuxt 4, which file maps to the root route '/'?",
    "options": [
      "app/index.vue",
      "app/pages/root.vue",
      "app/pages/index.vue",
      "pages/home.vue"
    ],
    "correctIndex": 2,
    "explanation": "File-based routing maps app/pages/index.vue to the root URL; other files map to paths based on their names.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Which component wraps page content with the selected layout in Nuxt?",
    "options": [
      "<NuxtPage>",
      "<NuxtLink>",
      "<ClientOnly>",
      "<NuxtLayout>"
    ],
    "correctIndex": 3,
    "explanation": "<NuxtLayout> renders the layout chosen via definePageMeta({ layout }) around the current page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Where are auto-imported Vue components placed in a Nuxt 4 project?",
    "options": [
      "app/components/",
      "app/pages/",
      "server/components/",
      "static/components/"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-imports components from app/components/, so they can be used in templates without explicit imports.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Which directory does Nuxt scan to auto-import composables?",
    "options": [
      "app/utils/",
      "app/composables/",
      "server/api/",
      "plugins/"
    ],
    "correctIndex": 1,
    "explanation": "Files in app/composables/ are scanned and their exports are auto-imported throughout the application.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What is the role of files in app/plugins/ in Nuxt?",
    "options": [
      "They define new pages",
      "They configure the build output",
      "They run during app initialization to extend the Nuxt app",
      "They are static assets"
    ],
    "correctIndex": 2,
    "explanation": "Plugins in app/plugins/ are executed once when the Nuxt app is created, on the client or server, to install functionality.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which Nuxt feature is best suited for protecting a route that requires authentication?",
    "options": [
      "A CSS module",
      "A plugin with a .server suffix",
      "useSeoMeta",
      "Route middleware"
    ],
    "correctIndex": 3,
    "explanation": "Route middleware defined with defineNuxtRouteMiddleware runs before navigation and can redirect unauthenticated users with navigateTo.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which composable displays a full-screen error page in Nuxt?",
    "options": [
      "showError",
      "useFetch",
      "useSeoMeta",
      "defineNuxtConfig"
    ],
    "correctIndex": 0,
    "explanation": "showError, and throwing an error from createError, triggers the Nuxt error page; useError reads the current error.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Where do you place a custom error page in a Nuxt 4 app?",
    "options": [
      "app/pages/error.vue",
      "app/error.vue",
      "server/error.vue",
      "error.html"
    ],
    "correctIndex": 1,
    "explanation": "app/error.vue is rendered for application errors and receives the error and a clearError helper as props.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Which file defines a dynamic route segment for a page like /users/1 in Nuxt?",
    "options": [
      "app/pages/users/:id.vue",
      "app/pages/users/{id}.vue",
      "app/pages/users/[id].vue",
      "app/pages/users/id.vue"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt uses square brackets for dynamic route parameters, so [id].vue captures a segment and exposes it via useRoute().params.id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which Nuxt composable fetches data in an SSR-friendly way and deduplicates requests across server and client?",
    "options": [
      "useFetch",
      "useState",
      "useRuntimeConfig",
      "useAsyncData"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData provides SSR-aware data fetching with keys for deduplication and payload serialization; useFetch is a convenience wrapper around $fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "use-fetch"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which composable wraps $fetch so it works during SSR and serializes results into the payload?",
    "options": [
      "useFetch",
      "useAsyncData",
      "useState",
      "useRequestFetch"
    ],
    "correctIndex": 0,
    "explanation": "useFetch combines useAsyncData and $fetch, making requests SSR-aware and avoiding duplicate fetches on the client after hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What gives a useState instance a stable identity across components?",
    "options": [
      "A ref wrapper",
      "A unique key string",
      "A plugin import",
      "A component name"
    ],
    "correctIndex": 1,
    "explanation": "useState takes a unique key stored in the payload so the same state is shared across components; different keys create separate state.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Which environment variable naming convention does Nuxt use to override runtimeConfig values?",
    "options": [
      "APP_ prefix",
      "VITE_ prefix",
      "NUXT_ prefix",
      "PUBLIC_ prefix"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt reads variables with the NUXT_ prefix at runtime to override matching runtimeConfig keys, including NUXT_PUBLIC_ for public values.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Which command runs TypeScript type checking in a Nuxt project?",
    "options": [
      "nuxi lint",
      "nuxi compile",
      "tsc --init",
      "nuxi typecheck"
    ],
    "correctIndex": 3,
    "explanation": "nuxi typecheck checks types using the generated .nuxt/tsconfig.json; Nuxt also generates types automatically.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does the <DevOnly> component do in Nuxt?",
    "options": [
      "Renders its children only in development mode",
      "Renders children only in production",
      "Hides content from search engines",
      "Loads a component lazily"
    ],
    "correctIndex": 0,
    "explanation": "<DevOnly> renders its slot content only during development and strips it from production builds, which is useful for debug panels.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "In Nuxt 4, what is the default source directory for app code?",
    "options": [
      "src/",
      "app/",
      "root/",
      "pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 defaults to app/ as the source directory, while server/, public/ and nuxt.config.ts remain at the project root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Which statement best describes Nuxt in the Vue ecosystem?",
    "options": [
      "It replaces Vue with a different framework",
      "It is a UI component library only",
      "It is a meta-framework built on Vue adding routing, SSR and a server engine",
      "It is a CSS framework"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt is an opinionated meta-framework on top of Vue that adds file-based routing, server-side rendering, auto-imports and Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "How do you configure a Nuxt app to render entirely in the browser (SPA mode)?",
    "options": [
      "spa: true in nuxt.config",
      "ssr: 'client' in nuxt.config",
      "mode: 'spa' in nuxt.config",
      "ssr: false in nuxt.config"
    ],
    "correctIndex": 3,
    "explanation": "Setting ssr: false disables server-side rendering so Nuxt outputs a single HTML shell and renders everything client-side.",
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
    "question": "Which practice helps protect user sessions in a Nuxt server route?",
    "options": [
      "Reading and setting signed cookies on the server with h3 helpers",
      "Storing session tokens in runtimeConfig.public",
      "Exposing the session in the client payload",
      "Disabling HTTP-only flags"
    ],
    "correctIndex": 0,
    "explanation": "Sessions should be handled server-side using secure, HTTP-only cookies via h3 helpers or a session module, never exposed through public runtimeConfig.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which approach improves loading of a heavy component needed only after user interaction?",
    "options": [
      "Importing it eagerly at the top level",
      "Using a lazy (Lazy-prefixed) dynamic component",
      "Inlining it into the layout",
      "Disabling code splitting"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt supports lazy-loaded components with the Lazy prefix, splitting code into separate chunks that load only when needed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Which property name sets the Open Graph title in useSeoMeta?",
    "options": [
      "openGraphTitle",
      "og_title",
      "ogTitle",
      "metaTitle"
    ],
    "correctIndex": 2,
    "explanation": "useSeoMeta uses camelCase keys such as ogTitle and ogDescription, mapping them to the corresponding Open Graph meta tags.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Which Nuxt command builds and pre-renders a static site for deployment to a CDN?",
    "options": [
      "nuxi dev",
      "nuxi prepare",
      "nuxi upgrade",
      "nuxi generate"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate produces pre-rendered static output through the Nitro prerenderer, suitable for static hosts and CDNs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Which helper from @nuxt/test-utils mounts a component within a full Nuxt app context for unit tests?",
    "options": [
      "mountSuspended",
      "createApp",
      "defineComponent",
      "renderPage"
    ],
    "correctIndex": 0,
    "explanation": "mountSuspended mounts a component with Nuxt context such as auto-imports and plugins, so composables like useRoute work in unit tests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which nuxt.config section configures @nuxt/image providers and presets?",
    "options": [
      "images",
      "image",
      "img",
      "assets"
    ],
    "correctIndex": 1,
    "explanation": "The image key in nuxt.config configures providers, screens and presets used by <NuxtImg> to optimize images.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n\nWhat does GET /api/hello return?",
    "options": [
      "Plain text \"Hello\"",
      "A 404 error",
      "JSON object { \"message\": \"Hello\" }",
      "An empty response"
    ],
    "correctIndex": 2,
    "explanation": "A handler returning an object is serialized to JSON automatically by Nitro, so the endpoint responds with JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n\nWhat happens when one increments count?",
    "options": [
      "Only that component updates",
      "The value resets on every render",
      "Nuxt throws a duplicate-key error",
      "Both components see the update because they share the same key"
    ],
    "correctIndex": 3,
    "explanation": "useState instances sharing a key use one payload-backed ref, so changes are visible to all components using that key.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "useSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n\nWhich meta tag is produced for ogTitle?",
    "options": [
      "<meta property=\"og:title\" content=\"Home Page\">",
      "<meta name=\"ogTitle\" content=\"Home Page\">",
      "<title>Home Page</title>",
      "<meta name=\"description\" content=\"Home Page\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta maps ogTitle to the Open Graph property og:title, while the title field sets the document title.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n\nWhat does @nuxt/image do with this component?",
    "options": [
      "Renders a native img without any changes",
      "Generates an optimized, resized and lazily loaded image",
      "Converts the image to SVG",
      "Uploads the image to a CDN automatically"
    ],
    "correctIndex": 1,
    "explanation": "NuxtImg uses configured providers to resize and optimize the image and defers loading with the lazy loading attribute.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nWhat does this configure?",
    "options": [
      "Static-only output",
      "Client-side rendering only",
      "A Node.js server output for the production build",
      "The Vite dev server"
    ],
    "correctIndex": 2,
    "explanation": "The Nitro node-server preset builds a Node.js server in .output/ suitable for deployment on Node hosting.",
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
    "question": "async function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n\nWhat is sent to the server?",
    "options": [
      "A GET request with query parameters",
      "A POST request with form-encoded data",
      "Nothing, because $fetch is server-only",
      "A POST request with a JSON body { name: \"Ann\" }"
    ],
    "correctIndex": 3,
    "explanation": "$fetch with method POST serializes the body object as JSON and sends it to the server/api handler.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n\nWhat happens when email is missing?",
    "options": [
      "It responds with a 400 error",
      "It returns { ok: true } anyway",
      "It redirects to /register",
      "It causes a TypeScript build error"
    ],
    "correctIndex": 0,
    "explanation": "createError with statusCode 400 produces a 400 response, which $fetch rejects on the client and can be handled as a validation error.",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nWhat is the effect during development?",
    "options": [
      "It disables hot module replacement",
      "It enables the Nuxt DevTools overlay in development",
      "It forces production mode",
      "It removes all components"
    ],
    "correctIndex": 1,
    "explanation": "The devtools.enabled option turns on the Nuxt DevTools overlay, which inspects components, routes and data during development.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n\nWhat does the families option do in @nuxt/fonts?",
    "options": [
      "Defines CSS color variables",
      "Lists server routes to prerender",
      "Configures which font families the module should resolve and load",
      "Sets the deployment preset"
    ],
    "correctIndex": 2,
    "explanation": "The families option tells @nuxt/fonts which font families to resolve; the module then finds and self-hosts matching font files.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nWhat is the result?",
    "options": [
      "The stylesheet is loaded only on the home page",
      "Nuxt fails because css must be an object",
      "The file is copied but never loaded",
      "The stylesheet is included globally in every page"
    ],
    "correctIndex": 3,
    "explanation": "Files listed in the css array of nuxt.config are injected globally across the application.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nWith @nuxtjs/i18n installed, what does defaultLocale do?",
    "options": [
      "It sets English as the default locale for the app",
      "It disables the fr locale",
      "It forces all routes under /fr",
      "It removes translation files"
    ],
    "correctIndex": 0,
    "explanation": "defaultLocale specifies the locale used before a user selects another one, while locales lists the supported languages.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "const { data } = await useLazyFetch(\"/api/slow\")\n\nHow does useLazyFetch differ from useFetch?",
    "options": [
      "It blocks navigation until the data arrives",
      "It does not block navigation and data is initially unset",
      "It only works on the server",
      "It disables payload serialization"
    ],
    "correctIndex": 1,
    "explanation": "The lazy variant resolves navigation immediately and leaves data unset until the request finishes, letting the UI render first.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "use-fetch"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n\nWhere must apiSecret be defined?",
    "options": [
      "In runtimeConfig.public so the handler can read it",
      "In app.vue",
      "In private top-level runtimeConfig so it stays server-only",
      "In a client-only env variable"
    ],
    "correctIndex": 2,
    "explanation": "Server routes read private runtimeConfig keys; keeping the secret outside public ensures it is never sent to the client.",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nWhat does mountSuspended provide?",
    "options": [
      "A production build",
      "An end-to-end browser session only",
      "A static site",
      "A mounted component with full Nuxt context in a unit test"
    ],
    "correctIndex": 3,
    "explanation": "mountSuspended from @nuxt/test-utils mounts a component with Nuxt plugins and auto-imports available in a Vitest environment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "const { data, error, pending } = await useFetch(\"/api/items\")\n\nWhat is true while the request is in progress?",
    "options": [
      "pending is true and data is initially unset",
      "pending is false and data is populated",
      "An error is always thrown",
      "data is a string"
    ],
    "correctIndex": 0,
    "explanation": "useFetch returns refs; pending is true during loading and data is unset until a response arrives.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "const { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n\nWhat is the first argument \"users\"?",
    "options": [
      "The HTTP method",
      "A key used for deduplication and the payload",
      "The base URL",
      "A component name"
    ],
    "correctIndex": 1,
    "explanation": "The key identifies the request for deduplication and payload serialization, allowing reuse across components and SSR hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n\nHow do you read apiBase in a component?",
    "options": [
      "useRuntimeConfig().apiBase",
      "useConfig().apiBase",
      "useRuntimeConfig().public.apiBase",
      "process.env.API_BASE only"
    ],
    "correctIndex": 2,
    "explanation": "Public values live under runtimeConfig.public, so they are read via useRuntimeConfig().public.apiBase on both server and client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n\nWhen does this run?",
    "options": [
      "On every server response only",
      "Only after hydration",
      "Only in production",
      "Before navigating to routes that use this middleware"
    ],
    "correctIndex": 3,
    "explanation": "Named route middleware runs before navigation for pages that declare it, or globally with a .global.ts suffix, and navigateTo redirects the user.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n\nWhere is the provided value available?",
    "options": [
      "Only on the client, via useNuxtApp().$hello",
      "Only on the server",
      "In server/api handlers",
      "In nuxt.config only"
    ],
    "correctIndex": 0,
    "explanation": "The .client suffix runs the plugin only on the client, and provided values are exposed through useNuxtApp() with a $ prefix.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n\nWhat does Nuxt do?",
    "options": [
      "It ignores the error",
      "It renders the full-screen error page",
      "It redirects to the home page",
      "It logs a warning only"
    ],
    "correctIndex": 1,
    "explanation": "A fatal error triggers the Nuxt error page (app/error.vue) instead of rendering the current page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\n\nVisiting /users/42 sets route.params.id to what?",
    "options": [
      "undefined",
      "[\"42\"]",
      "\"42\"",
      "\"users\""
    ],
    "correctIndex": 2,
    "explanation": "Dynamic segment files capture the URL segment into route.params, so [id].vue exposes id as the string \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "definePageMeta({ layout: \"admin\" })\n\nWhat does Nuxt look for?",
    "options": [
      "app/pages/admin.vue",
      "components/admin.vue",
      "server/layouts/admin.vue",
      "app/layouts/admin.vue"
    ],
    "correctIndex": 3,
    "explanation": "Page metadata selects a layout by name from app/layouts/, so layout \"admin\" resolves to app/layouts/admin.vue.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "// app/components/AppButton.vue\n\nHow is it used in a template without an import?",
    "options": [
      "<AppButton>",
      "<button>",
      "<app-button> only",
      "<NuxtButton>"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-imports components from app/components/ by their PascalCase filename, so AppButton.vue is available as <AppButton>.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n\nWhy can pages call useUser() directly?",
    "options": [
      "It is a global browser variable",
      "Nuxt auto-imports exports from app/composables/",
      "It is registered as a component",
      "It requires a plugin to install"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt scans app/composables/ and auto-imports exported functions, so useUser is available everywhere.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "const count = ref(0)\nconst doubled = computed(() => count.value * 2)\n\nWhy is no import needed in a Nuxt component?",
    "options": [
      "Vue APIs are globally available in browsers",
      "Nuxt compiles them into CSS",
      "Nuxt auto-imports Vue reactivity helpers",
      "They are provided by Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt auto-imports commonly used Vue APIs like ref and computed, so they can be used without importing from 'vue'.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "export default defineEventHandler(() => \"pong\")\n\nWhich layer processes this handler?",
    "options": [
      "Vite",
      "The browser router",
      "The CSS pipeline",
      "The Nitro server engine"
    ],
    "correctIndex": 3,
    "explanation": "Server routes are handled by Nitro, which returns the string as a plain text response.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "export default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n\nWhat happens on repeated requests within 60 seconds?",
    "options": [
      "The cached response is reused, so time stays the same",
      "A fresh Date.now() is computed every time",
      "The endpoint returns 500",
      "Nuxt disables the handler"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler caches the result for maxAge seconds, so repeated requests return the cached value instead of recomputing it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n\nRunning nuxi generate will do what?",
    "options": [
      "Skip /about entirely",
      "Pre-render /about as a static HTML file",
      "Serve /about only at runtime",
      "Fail because routes must be objects"
    ],
    "correctIndex": 1,
    "explanation": "The nitro.prerender.routes list tells the generator which routes to render into static HTML at build time.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\nWhat does this produce for the initial request?",
    "options": [
      "An empty HTML shell",
      "Only JSON",
      "Server-rendered HTML for the requested page",
      "A redirect to /index"
    ],
    "correctIndex": 2,
    "explanation": "With ssr enabled, the default, Nuxt renders the page to HTML on the server for the initial request and then hydrates on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n\nWhy use ClientOnly here?",
    "options": [
      "To render the time on the server only",
      "To cache the component",
      "To make the component a layout",
      "To avoid a hydration mismatch from time differing between server and client"
    ],
    "correctIndex": 3,
    "explanation": "Time-dependent values differ between server and client, causing hydration mismatches; ClientOnly renders the content only on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "const { data } = await useAsyncData(\"posts\", fetchPosts)\n\nWhere is the fetched data stored for client hydration?",
    "options": [
      "In the Nuxt payload, which is extracted into a separate script",
      "In localStorage only",
      "In a cookie",
      "It is discarded after SSR"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData results are serialized into the payload, which Nuxt extracts into a script so the client can hydrate without re-fetching.",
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
    "question": "// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n\nWhat is a limitation of this state?",
    "options": [
      "It cannot be shared between components",
      "It must contain serializable data to survive SSR hydration",
      "It only works on the client",
      "It requires a Vuex store"
    ],
    "correctIndex": 1,
    "explanation": "useState is serialized into the payload, so values should be serializable; complex classes or DOM nodes will not survive hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nGET /items/7 returns what?",
    "options": [
      "undefined",
      "The whole request body",
      "\"7\"",
      "A redirect"
    ],
    "correctIndex": 2,
    "explanation": "getRouterParam reads the dynamic route segment, so the handler returns the string \"7\" for /items/7.",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n\nWhat does this endpoint do?",
    "options": [
      "Returns the query string",
      "Deletes the body",
      "Only accepts GET requests",
      "Echoes the JSON request body back to the client"
    ],
    "correctIndex": 3,
    "explanation": "readBody parses the incoming request body, and returning it sends the same JSON back as the response.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "useSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n\nWhich tag corresponds to ogImage?",
    "options": [
      "<meta property=\"og:image\" content=\"/og.png\">",
      "<meta name=\"ogImage\" content=\"/og.png\">",
      "<img src=\"/og.png\">",
      "<link rel=\"og\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta maps ogImage to the og:image Open Graph property used for social sharing previews.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n\nWhat does start do?",
    "options": [
      "It rebuilds the app",
      "It launches the built Nitro production server",
      "It runs unit tests",
      "It enables DevTools"
    ],
    "correctIndex": 1,
    "explanation": "After nuxt build, .output/server/index.mjs is the Nitro server entry point; running it with node starts the production server.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "await $fetch(\"/api/health\")\n\nInside a @nuxt/test-utils e2e test, what does $fetch target?",
    "options": [
      "An external API only",
      "A mock file system",
      "The Nuxt test server started by setup()",
      "The browser DOM"
    ],
    "correctIndex": 2,
    "explanation": "In @nuxt/test-utils e2e tests, setup() starts the Nuxt app on a local test server and $fetch calls it directly.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n\nWhat does the sizes prop produce?",
    "options": [
      "One image at full size",
      "A webp-only download",
      "An error, since sizes is not supported",
      "Multiple responsive image variants via srcset"
    ],
    "correctIndex": 3,
    "explanation": "The sizes prop lets NuxtImg generate responsive variants and a matching srcset so the browser downloads an appropriately sized image.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "body {\n  font-family: \"Roboto\", sans-serif;\n}\n\nWith @nuxt/fonts installed and no extra config, what happens at build time?",
    "options": [
      "Roboto is detected and self-hosted locally",
      "The declaration is ignored",
      "The CSS is converted to inline styles",
      "The build fails"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/fonts scans styles for font-family declarations and automatically resolves and self-hosts the referenced web fonts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n\nWhen app/assets/css/theme.scss exists, what does the ~ alias refer to?",
    "options": [
      "The server/ directory",
      "The app/ source directory root",
      "node_modules only",
      "The public/ directory"
    ],
    "correctIndex": 1,
    "explanation": "In Nuxt 4 the ~ alias points to the srcDir (app/), so ~/assets/css/theme.scss resolves to app/assets/css/theme.scss.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "const { t } = useI18n()\n\nIn a component, what does t(\"welcome\") return with @nuxtjs/i18n?",
    "options": [
      "The raw string \"welcome\"",
      "A route object",
      "The translated message for the current locale",
      "A CSS class"
    ],
    "correctIndex": 2,
    "explanation": "useI18n exposes t(), which looks up the key in the current locale messages and returns the translated string.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "const heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n\nWhat is the main benefit in Nuxt?",
    "options": [
      "It renders the component on the server only",
      "It disables hydration",
      "It caches the component in localStorage",
      "It splits the component into a lazy-loaded chunk"
    ],
    "correctIndex": 3,
    "explanation": "Async and lazy components are code-split into separate chunks that load on demand, reducing the initial bundle size.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n\nHow does the server read the secret at runtime?",
    "options": [
      "useRuntimeConfig().apiSecret",
      "useRuntimeConfig().public.apiSecret",
      "process.env.NUXT_PUBLIC_API_SECRET",
      "useCookie(\"apiSecret\")"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_API_SECRET overrides the private runtimeConfig.apiSecret key, which is read on the server via useRuntimeConfig().apiSecret.",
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
    "question": "const { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n\nWhat does checking error.value accomplish?",
    "options": [
      "It retries the request automatically",
      "It handles a failed fetch instead of leaving the page broken",
      "It validates TypeScript types",
      "It clears the cache"
    ],
    "correctIndex": 1,
    "explanation": "useFetch exposes an error ref rather than throwing synchronously, so checking it lets you handle failed requests and show an error state.",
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
    "question": "<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n\nWhat does .prevent do in this Nuxt form?",
    "options": [
      "It prevents the component from rendering",
      "It skips validation",
      "It stops the browser default form submission so submit() can handle it",
      "It disables the input"
    ],
    "correctIndex": 2,
    "explanation": "The .prevent modifier stops the native form submit (a page reload), letting the submit handler send data with $fetch instead.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "npx nuxi devtools\n\nWhat is the purpose of this command?",
    "options": [
      "It installs TypeScript",
      "It deploys the app",
      "It generates static files",
      "It enables and opens Nuxt DevTools in the current project"
    ],
    "correctIndex": 3,
    "explanation": "The nuxi devtools command enables Nuxt DevTools for the project so the inspector overlay becomes available during development.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n\nWhat does useRuntimeConfig().public.apiBase return?",
    "options": [
      "\"https://api.example.com\"",
      "\"/api\"",
      "undefined",
      "\"NUXT_PUBLIC_API_BASE\""
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE overrides the public.apiBase key at runtime, so the environment value is returned.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n\nWhen is this module loaded?",
    "options": [
      "Only in the browser at runtime",
      "By Nuxt during startup and build, extending the app",
      "Only when a route is visited",
      "Never, unless imported in a component"
    ],
    "correctIndex": 1,
    "explanation": "Modules listed in nuxt.config are installed and executed by Nuxt at startup to add features, components and configuration.",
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
    "question": "// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n\nWhy extend .nuxt/tsconfig.json?",
    "options": [
      "To disable TypeScript checking",
      "To configure CSS only",
      "To inherit Nuxt-generated paths and auto-import types",
      "To remove Vue support"
    ],
    "correctIndex": 2,
    "explanation": "The generated .nuxt/tsconfig.json contains aliases and auto-import type declarations, so extending it gives editors and tsc correct Nuxt types.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "<DevOnly>\n  <DebugPanel />\n</DevOnly>\n\nWhat happens in a production build?",
    "options": [
      "DebugPanel renders on the server only",
      "It throws an error in production",
      "It renders in production only",
      "DebugPanel is not rendered or shipped in production"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly strips its content from production builds, so debug tooling is only present during development.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  }
];
