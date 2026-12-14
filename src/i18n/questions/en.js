// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n```\n\nWhat is the result of building this app?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n```\n\nWhich value is accessible in the browser?",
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
    "question": "```\n# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nWhat does useRuntimeConfig().public.apiBase return at runtime?",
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
    "question": "```\n// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n```\n\nWhy does this work without an import?",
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
    "question": "```\n// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n```\n\nWhat is the purpose of extending .nuxt/tsconfig.json?",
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
    "question": "```\n<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n```\n\nWhat happens in a production build?",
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
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n```\n\nWhich URL serves this handler?",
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
    "question": "```\nconst { data, pending } = await useFetch(\"/api/items\")\n```\n\nWhat does pending indicate in Nuxt?",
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
    "question": "```\nconst { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n```\n\nWhat does lazy: true change?",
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
    "question": "```\nconst user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n```\n\nWhich statement is true?",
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
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n```\n\nWhat happens when an unauthenticated user navigates?",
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
    "question": "```\n// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n```\n\nWhich two features are configured?",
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
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n```\n\nVisiting /users/42 logs what?",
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
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\" })\n```\n\nWhat is the result in Nuxt?",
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
    "question": "```\nuseSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n```\n\nWhat does this produce?",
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
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n```\n\nSending POST { \"ok\": true } returns what?",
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
    "question": "```\nexport default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n```\n\nWhat is exposed to callers?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n```\n\nWhat does nuxi generate do with /about?",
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
    "question": "```\nexport default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n```\n\nWhat is the effect for /admin pages?",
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
    "question": "```\n<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n```\n\nWhy use ClientOnly here?",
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
    "question": "```\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n```\n\nWhat happens for /blocked?",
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
    "question": "```\n// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n```\n\nHow do components access greet?",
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
    "question": "```\n<template>\n  <NuxtPage />\n</template>\n```\n\nWhat is required for pages to render?",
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
    "question": "```\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nWhat does NuxtLayout do?",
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
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nWhen does this run?",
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
    "question": "```\nconst { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n```\n\nWhat happens?",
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
    "question": "```\nconst id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n```\n\nChanging id to 2 does what?",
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
    "question": "```\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n```\n\nWhat is the effect?",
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
    "question": "```\nexport default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n```\n\nWhat does this handler return?",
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
    "question": "```\n// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n```\n\nWhat is error used for?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nWhat does this enable?",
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
    "question": "```\n// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n```\n\nWhich test runner is this helper designed for?",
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
    "question": "```\n<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n```\n\nWhich module provides this component?",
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
    "question": "```\nexport default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n```\n\nWhat is the effect?",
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
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n```\n\nIf runtimeConfig.public.apiBase defaults to /api, what happens in dev?",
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
    "question": "```\n// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n```\n\nHow is the home page rendered?",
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
    "question": "```\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n```\n\nDuring SSR, where is this data fetched?",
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
    "question": "```\n// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n```\n\nWhere is data available immediately after hydration?",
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
    "question": "```\nexport default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n```\n\nWhich statement about Nuxt conventions is true?",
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
    "question": "```\nexport default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n```\n\nWhich module reads this configuration?",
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
    "question": "```\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n```\n\nWhy is databaseUrl not exposed to the client?",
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
    "question": "```\n<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n```\n\nWhat does the Lazy prefix do in Nuxt?",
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
    "question": "```\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nWhat is the effect?",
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
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n```\n\nHow do you read this in a component?",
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
    "question": "```\n// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n```\n\nWhere does this code run?",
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
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nRequesting GET /api/items/7 returns what?",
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
    "question": "```\n// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nVisiting /about when app/pages/about.vue exists renders what?",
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
    "question": "```\n// app/pages/products/index.vue\n// app/pages/products/[id].vue\n```\n\nWhich URL is handled by app/pages/products/[id].vue?",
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
    "question": "```\n// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n```\n\nWhat does this page meta setting do?",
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
    "question": "```\n// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n```\n\nWhere does Nuxt resolve FormsTextInput from?",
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
    "question": "```\n// app/pages/url.vue\nconst url = useRequestURL()\n```\n\nWhat does useRequestURL provide during SSR?",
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
    "question": "```\n// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n```\n\nWhen does the log run?",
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
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n```\n\nWhat happens when this module is installed?",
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
    "question": "```\n// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n```\n\nWhat triggers the redirect?",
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
    "question": "```\n// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n```\n\nWhat does this do when the error page renders?",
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
    "question": "```\n// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n```\n\nIf props.error.statusCode is 404, what is a typical Nuxt use?",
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
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nVisiting /docs/a/b sets route.params.slug to what?",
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
    "question": "```\nconst { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n```\n\nWhat is stored in data?",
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
    "question": "```\nconst { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n```\n\nWhen does the request fire?",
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
    "question": "```\n// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n```\n\nWhat is true after SSR hydration?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n```\n\nWhat happens for matching API routes?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n```\n\nWith useAsyncData on an SSR page, where can the client get fetched data?",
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
    "question": "```\n// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n```\n\nWhich URL serves this handler?",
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
    "question": "```\n// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n```\n\nWhy does this work without an import?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n```\n\nWhat is the effect on Nuxt routing?",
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
    "question": "```\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n```\n\nIn the browser, what does config.apiSecret evaluate to?",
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
    "question": "```\n// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n```\n\nWhat must exist for this to return abc123?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n```\n\nWhat does the dirs option do?",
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
    "question": "```\nuseSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n```\n\nWhich tags does Nuxt create?",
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
    "question": "```\n// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n```\n\nVisiting /items/abc does what?",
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
    "question": "```\nconst { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n```\n\nWhat does pending show during execute?",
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
    "question": "```\n// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n```\n\nWhat does Nuxt use when no theme cookie exists?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nWhat does nuxi build produce?",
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
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nWhat does mountSuspended add compared with plain mounting?",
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
    "question": "```\n<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n```\n\nWhat does Nuxt Image do?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n```\n\nWhat is the main effect?",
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
    "question": "```\nuseHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n```\n\nWhere does Nuxt place this link?",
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
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nWhich locale is active before a user selects another?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n```\n\nHow are matching pages built?",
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
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n```\n\nWhat does getCookie read?",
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
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\n\n```\npublic/\n  favicon.ico\n```\n\nWhich file is served at /favicon.ico?",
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
    "question": "```\n// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n```\n\nWhat is true in the initial server HTML?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n```\n\nWhat happens for the first page request?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n```\n\nHow is the home page rendered?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n```\n\nnpx nuxi generate\n\nWhat does crawlLinks do?",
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
    "question": "```\n// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n```\n\nWhy can hydration reuse the server value?",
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
    "question": "```\n// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n```\n\nWhat is $api.base?",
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
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n```\n\nThe module is not listed in nuxt.config.ts. Why can Nuxt still load it?",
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
    "question": "```\n// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n```\n\nWhat does Nuxt do?",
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
    "question": "```\nconst { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n```\n\nWhat is the purpose of getCachedData here?",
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
    "question": "```\nconst { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n```\n\nWhat is placed in the SSR payload for this key?",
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
    "question": "```\n// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n```\n\nWhat happens when navigating to /old?",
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
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nWhen does this handler run?",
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
    "question": "In @nuxtjs/i18n, what does the 'prefix_except_default' routing strategy do to URLs?",
    "options": [
      "Translates page components automatically",
      "Prefixes non-default locale codes in paths, leaving the default locale unprefixed",
      "Disables SSR for localized routes",
      "Stores translations in Pinia"
    ],
    "correctIndex": 1,
    "explanation": "'prefix_except_default' adds the locale prefix only to non-default languages: the default locale stays at the root of the URL without a prefix.",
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
    "question": "What does choosing a Nitro preset (for example node-server vs cloudflare-pages) determine?",
    "options": [
      "The CSS framework used in components",
      "The server output format and runtime adaptations for the deployment target",
      "The client router's base path",
      "Which Vue version Nuxt installs"
    ],
    "correctIndex": 1,
    "explanation": "A preset configures the Nitro output (Node server, static, edge or serverless) and its platform adaptations, without changing application code.",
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
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n```\n\nWhat does GET /api/hello return?",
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
    "question": "```\n// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n```\n\nWhat happens when one increments count?",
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
    "question": "```\nuseSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n```\n\nWhich meta tag is produced for ogTitle?",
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
    "question": "```\n<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n```\n\nWhat does @nuxt/image do with this component?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nWhat does this configure?",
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
    "question": "```\nasync function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n```\n\nWhat is sent to the server?",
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
    "question": "```\n// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n```\n\nWhat happens when email is missing?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nWhat is the effect during development?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n```\n\nWhat does the families option do in @nuxt/fonts?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nWhat is the result?",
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
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nWith @nuxtjs/i18n installed, what does defaultLocale do?",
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
    "question": "```\nconst { data } = await useLazyFetch(\"/api/slow\")\n```\n\nHow does useLazyFetch differ from useFetch?",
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
    "question": "```\n// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n```\n\nWhere must apiSecret be defined?",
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
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nWhat does mountSuspended provide?",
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
    "question": "```\nconst { data, error, pending } = await useFetch(\"/api/items\")\n```\n\nWhat is true while the request is in progress?",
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
    "question": "```\nconst { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n```\n\nWhat is the first argument \"users\"?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n```\n\nHow do you read apiBase in a component?",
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
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n```\n\nWhen does this run?",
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
    "question": "```\n// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n```\n\nWhere is the provided value available?",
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
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n```\n\nWhat does Nuxt do?",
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
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\n```\n\nVisiting /users/42 sets route.params.id to what?",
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
    "question": "```\ndefinePageMeta({ layout: \"admin\" })\n```\n\nWhat does Nuxt look for?",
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
    "question": "```\n// app/components/AppButton.vue\n```\n\nHow is it used in a template without an import?",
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
    "question": "```\n// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n```\n\nWhy can pages call useUser() directly?",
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
    "question": "```\nconst count = ref(0)\nconst doubled = computed(() => count.value * 2)\n```\n\nWhy is no import needed in a Nuxt component?",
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
    "question": "```\nexport default defineEventHandler(() => \"pong\")\n```\n\nWhich layer processes this handler?",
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
    "question": "```\nexport default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n```\n\nWhat happens on repeated requests within 60 seconds?",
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
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n```\n\nRunning nuxi generate will do what?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n```\n\nWhat does this produce for the initial request?",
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
    "question": "```\n<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n```\n\nWhy use ClientOnly here?",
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
    "question": "```\nconst { data } = await useAsyncData(\"posts\", fetchPosts)\n```\n\nWhere is the fetched data stored for client hydration?",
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
    "question": "```\n// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n```\n\nWhat is a limitation of this state?",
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
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nGET /items/7 returns what?",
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
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n```\n\nWhat does this endpoint do?",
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
    "question": "```\nuseSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n```\n\nWhich tag corresponds to ogImage?",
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
    "question": "```\n// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n```\n\nWhat does start do?",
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
    "question": "```\nawait $fetch(\"/api/health\")\n```\n\nInside a @nuxt/test-utils e2e test, what does $fetch target?",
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
    "question": "```\n<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n```\n\nWhat does the sizes prop produce?",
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
    "question": "body {\n\n```\n  font-family: \"Roboto\", sans-serif;\n}\n```\n\nWith @nuxt/fonts installed and no extra config, what happens at build time?",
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
    "question": "```\n// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n```\n\nWhen app/assets/css/theme.scss exists, what does the ~ alias refer to?",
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
    "question": "```\nconst { t } = useI18n()\n```\n\nIn a component, what does t(\"welcome\") return with @nuxtjs/i18n?",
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
    "question": "```\nconst heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n```\n\nWhat is the main benefit in Nuxt?",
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
    "question": "```\n// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n```\n\nHow does the server read the secret at runtime?",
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
    "question": "```\nconst { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n```\n\nWhat does checking error.value accomplish?",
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
    "question": "```\n<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n```\n\nWhat does .prevent do in this Nuxt form?",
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
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nWhat does useRuntimeConfig().public.apiBase return?",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n```\n\nWhen is this module loaded?",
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
    "question": "```\n// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n```\n\nWhy extend .nuxt/tsconfig.json?",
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
    "question": "```\n<DevOnly>\n  <DebugPanel />\n</DevOnly>\n```\n\nWhat happens in a production build?",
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

,
  {
    "id": 301,
    "type": "theoretical",
    "question": "Which statement correctly distinguishes a Nuxt module from a Nuxt plugin?",
    "options": [
      "A module is a CSS file, while a plugin is a route",
      "A module extends Nuxt at build time and can register plugins, components or server handlers, while a plugin runs in the app instance at runtime",
      "A plugin can only be written in JavaScript, while a module must use TypeScript",
      "Both are only used at build time and neither adds runtime behavior"
    ],
    "correctIndex": 1,
    "explanation": "Modules run during setup of the Nuxt instance and can register many kinds of artifacts. Plugins run in the universal app context and typically provide runtime services.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What is the purpose of the generated .nuxt directory in a Nuxt project?",
    "options": [
      "It is the folder where hand-written pages must be placed",
      "It stores production secrets that are deployed to clients",
      "It contains generated types, templates and build artifacts that tooling should consume rather than hand edit",
      "It is the deployable server output produced by nuxi build"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt generates declarations, tsconfig and templates into .nuxt. Hand edits there are overwritten on regeneration, and the deployable server is .output instead.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What does wrapping an export in defineNuxtConfig primarily provide?",
    "options": [
      "It encrypts secret values in the config file",
      "It merges the config with package.json automatically",
      "It enables server-side rendering for the whole app",
      "Type-safe inference and editor autocomplete for configuration keys"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig is a typing helper. It gives IntelliSense and validation for known options, while Nuxt still reads the plain returned object.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "When is runtimeConfig a better place for a value than a hard-coded literal in nuxt.config.ts?",
    "options": [
      "When the value must be changed per deployment without rebuilding the app",
      "When the value is a Vue component template",
      "When the value selects the routing strategy",
      "When the value must be compiled into CSS"
    ],
    "correctIndex": 0,
    "explanation": "Runtime config values can be overridden by environment variables at server startup. Hard-coded build-time literals require a rebuild to change.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "A .env file defines NUXT_PUBLIC_SITE_URL. Where can that value legitimately appear?",
    "options": [
      "Only inside a Nitro plugin file",
      "In the browser payload, because public values are exposed to the client",
      "Only in CSS custom properties",
      "Nowhere, because .env files are ignored by Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "The NUXT_PUBLIC_ prefix maps to runtimeConfig.public, which is serialized for the client. That is why public variables must never hold secrets.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What happens when code explicitly imports a symbol that Nuxt would auto-import?",
    "options": [
      "Nuxt always crashes with a duplicate declaration error",
      "The explicit import is removed and the build fails",
      "The explicit import works; auto-import is a convenience, not a requirement",
      "Only the auto-imported version can ever be used"
    ],
    "correctIndex": 2,
    "explanation": "Auto-imports are generated imports. An explicit import from the real module is valid JavaScript that Nuxt does not need to transform.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Which statement about TypeScript in a Nuxt project is correct?",
    "options": [
      "Every .vue file must use lang=\"ts\" or Nuxt refuses to build",
      "Type checking runs automatically on every keystroke in production builds",
      "TypeScript types can only be used in server routes",
      "TypeScript is optional for components, and generated declarations make auto-imports and aliases typed when it is used"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt generates type declarations for its conventions regardless. Projects may use plain JavaScript, but TypeScript users get typed auto-imports and aliases.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "How does the DevOnly component decide whether to render its slot?",
    "options": [
      "It renders the slot only in development and omits it from production builds",
      "It renders the slot only when the route is prerendered",
      "It renders the slot only on the server and never in the browser",
      "It renders the slot only when a cookie named dev is present"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly is a built-in wrapper for development-only UI such as debug panels. In production the wrapped content is not rendered.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What does hybrid rendering with routeRules allow in Nuxt?",
    "options": [
      "Only one rendering mode for the entire application",
      "Different routes to use different rendering strategies, such as SSR for one path and prerendering for another",
      "Routes to bypass the router entirely",
      "Server routes to render Vue components directly"
    ],
    "correctIndex": 1,
    "explanation": "routeRules assign per-path options such as ssr, prerender or swr. This lets a mostly static site keep dynamic sections server-rendered.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What does the term universal rendering mean in Nuxt?",
    "options": [
      "Every route must be prerendered at build time",
      "The browser and server use entirely different component trees",
      "The same component code can run on the server for the first render and then hydrate in the browser",
      "Only universal CSS can be used"
    ],
    "correctIndex": 2,
    "explanation": "Universal rendering runs the app on the server to produce HTML, then hydrates the same app in the browser. Client-only parts can opt out with ClientOnly.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "When does hydration normally occur in a Nuxt SSR page?",
    "options": [
      "During nuxi build, before any request arrives",
      "Only after the user clicks a button",
      "When Nitro restarts the server",
      "After the browser downloads the JavaScript bundle and attaches the app to the server-rendered HTML"
    ],
    "correctIndex": 3,
    "explanation": "The HTML arrives first, then the client bundle mounts and reuses the server DOM. Data fetched on the server is reused from the payload during this step.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "In SPA mode with ssr disabled, what serves a deep link such as /settings/profile on a static host?",
    "options": [
      "The client-side router handles the route after the host serves the SPA fallback shell",
      "Nuxt server-renders that route on each request",
      "The route returns a 404 unless it was prerendered",
      "Nitro generates a separate HTML file for every deep link by default"
    ],
    "correctIndex": 0,
    "explanation": "With no SSR there is one HTML shell. The host fallback returns it and Vue Router resolves the deep path entirely in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Which statement about prerendered routes in a normal SSR build is correct?",
    "options": [
      "Prerendered routes are regenerated on every request",
      "Selected routes are rendered ahead of time to static HTML while other routes stay dynamic",
      "Prerendering disables the client bundle for the whole app",
      "Prerendering only works when ssr is false globally"
    ],
    "correctIndex": 1,
    "explanation": "nuxi build can prerender chosen routes while the rest remain server-rendered. nuxi generate prerenders the whole app as a static site.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What is a Nitro preset?",
    "options": [
      "A CSS preset for Tailwind in Nuxt",
      "A list of default routes for the router",
      "A deployment target that selects how the server output is packaged and run",
      "A type preset for generated tsconfig files"
    ],
    "correctIndex": 2,
    "explanation": "The preset adapts the Nitro output to a platform, for example a Node server, a static host or an edge runtime, without changing app code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "How does a file in server/routes differ from a file in server/api?",
    "options": [
      "server/routes files cannot export a handler",
      "server/api files are served as static assets",
      "server/routes is only for middleware",
      "server/routes mounts handlers at the root path, while server/api mounts them under the /api prefix"
    ],
    "correctIndex": 3,
    "explanation": "Both directories define Nitro handlers. The api folder adds the /api prefix, while routes can serve paths such as /robots.txt or /sitemap.xml.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Inside a Nitro route rule, what does a cache option with swr enabled commonly achieve?",
    "options": [
      "Responses are served from cache while a background revalidation refreshes them after the TTL",
      "Every request bypasses the server and hits the database",
      "The response is cached only in browser localStorage",
      "Cache headers are removed from all responses"
    ],
    "correctIndex": 0,
    "explanation": "Stale-while-revalidate serves the cached response immediately and revalidates in the background. Later requests then see the fresh value.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What is the main benefit of payload extraction for client-side navigation between prerendered pages?",
    "options": [
      "It removes the need for any JavaScript bundle",
      "The client can fetch a small payload JSON for the next route instead of refetching page data repeatedly",
      "It disables hydration for prerendered routes",
      "It stores server secrets in a public JSON file"
    ],
    "correctIndex": 1,
    "explanation": "With payload extraction Nuxt writes payload data per route. On navigation the client loads that payload instead of re-running the same server fetches.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "In Nuxt file routing, what do app/pages/users.vue and app/pages/users/profile.vue together enable?",
    "options": [
      "They conflict and one file must be deleted",
      "They both map to the exact same URL",
      "A parent page at /users that renders a nested child page for /users/profile through NuxtPage",
      "A server route at /users/profile/api"
    ],
    "correctIndex": 2,
    "explanation": "A page file with a matching folder creates a nested route. The parent renders the child through a nested NuxtPage outlet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Which layout file is applied automatically when a page does not choose a layout?",
    "options": [
      "app/layouts/base.vue",
      "app/layouts/root.vue",
      "app/layouts/main.vue",
      "app/layouts/default.vue"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt falls back to default.vue when definePageMeta does not select another layout. A page can also opt out with layout: false.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What does the Lazy prefix do when a component is used as LazySomeComponent in Nuxt?",
    "options": [
      "It lazily loads the component code only when the component is rendered",
      "It makes the component render only on the server",
      "It disables props checking for that component",
      "It converts the component into a server route"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-imports components as async wrappers when the Lazy prefix is present. This code-splits heavy components until they are actually needed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Which practice best describes a well-formed Nuxt composable in app/composables?",
    "options": [
      "It must return a single raw promise and never refs",
      "It follows the useX naming convention, encapsulates reusable logic, and returns refs or reactive values",
      "It must be a Vue component with a template",
      "It can only call useFetch and nothing else"
    ],
    "correctIndex": 1,
    "explanation": "Composables are plain functions that compose Vue reactivity. The useX convention lets Nuxt auto-import them by file name.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "How can plugin execution order be controlled for files in app/plugins?",
    "options": [
      "Only through the order of routes in the router",
      "Plugin order cannot be influenced at all",
      "By renaming the files, for example with numeric prefixes, because plugins run in alphabetical order by default",
      "By adding the plugins to the css array in nuxt.config"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt sorts plugin files alphabetically, and numeric prefixes make ordering explicit. Order matters when one plugin builds on values from another, while router order and the css array do not control plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What does the meta.name field in defineNuxtModule identify?",
    "options": [
      "The name of the root HTML file",
      "The CSS class applied to the app root",
      "The route used by the module admin page",
      "The module identity and its config key under which users supply options"
    ],
    "correctIndex": 3,
    "explanation": "meta.name and meta.configKey name the module in devtools and decide where user options are read from in nuxt.config.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "How is a route middleware file registered as global middleware in Nuxt?",
    "options": [
      "By naming the file with the .global suffix, such as auth.global.ts",
      "By placing it in server/middleware instead of app/middleware",
      "By exporting it from nuxt.config as globalMiddleware",
      "Global middleware is not supported in Nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Files ending in .global.ts inside app/middleware run on every navigation. Named middleware must instead be referenced from page meta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "When is showError preferable to merely throwing createError and catching it yourself in a page?",
    "options": [
      "When you want the error logged but the current page to keep rendering normally",
      "When you want Nuxt to render the full-screen error page immediately from component code",
      "When you want to return a JSON body from a server handler",
      "When you want to suppress the error completely"
    ],
    "correctIndex": 1,
    "explanation": "showError triggers the Nuxt error page from app code, which is useful in pages and components. Server handlers should instead throw createError so Nitro returns the error response.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does an optional dynamic segment such as app/pages/users/[[id]].vue allow?",
    "options": [
      "It allows two parameters in one segment separated by a colon",
      "It makes the id parameter available only on the server",
      "It matches both /users and /users/42, making the id segment optional",
      "It disables the router for the users page"
    ],
    "correctIndex": 2,
    "explanation": "Double brackets mark the segment as optional. The route matches with and without a value, unlike a plain [id] segment which requires one.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What information does app/error.vue typically receive through its error prop?",
    "options": [
      "Only the CSS class of the failing component",
      "The current route query object",
      "A list of all registered plugins",
      "Error details such as statusCode and statusMessage for rendering tailored UI"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt passes the created error to the error page component. Checking statusCode lets the page show a 404 layout instead of a generic message.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Why should the key passed to useAsyncData be stable and descriptive across server and client?",
    "options": [
      "It is used to cache, deduplicate and transfer the fetched result through the payload under that key",
      "It becomes the URL path of the request automatically",
      "It sets the HTTP method for the handler",
      "It is only a debug label and has no runtime effect"
    ],
    "correctIndex": 0,
    "explanation": "The key identifies the async result in the payload. A stable key prevents duplicate fetches during hydration and on repeated calls with the same key.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "How does useFetch react when its first url argument is a ref that changes?",
    "options": [
      "It ignores the change after the first request completes",
      "It refetches by default because the reactive url is watched",
      "It throws an error because urls must be string literals",
      "It only refetches if the component remounts"
    ],
    "correctIndex": 1,
    "explanation": "useFetch watches reactive dependencies including a ref url. Changing the value triggers a new request unless the watch behavior is customized.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "When does the initializer function passed to useState run?",
    "options": [
      "On every component call, creating a separate value each time",
      "Only at build time during prerendering",
      "Once, when the state entry is first created, after which the stored value is reused",
      "Never, unless the value is manually assigned later"
    ],
    "correctIndex": 2,
    "explanation": "useState caches by key, so the initializer runs only for the first creation. Later calls with the same key return the existing reactive value.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "How does Nuxt guidance position plain useState compared with a dedicated store such as Pinia?",
    "options": [
      "useState replaces every feature of a store, including devtools time travel",
      "Pinia cannot be used inside a Nuxt application",
      "useState only works inside server handlers",
      "useState suits simple shared state, while a store module suits complex state with actions, getters and dedicated tooling"
    ],
    "correctIndex": 3,
    "explanation": "useState is built in and SSR-friendly for simple shared values. Larger apps often add Pinia via a module for structured stores and actions.",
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
    "question": "Which Nitro helper sets the HTTP status code of a response in a handler?",
    "options": [
      "setResponseStatus(event, 201) sets the status before the handler returns its body",
      "setStatusCode(route, 201) can only be used in middleware",
      "setHeader(event, \"status\", 201) is the standard way to set the status line",
      "Returning a number from a handler always sets a 201 status"
    ],
    "correctIndex": 0,
    "explanation": "setResponseStatus writes the status on the event response. Plain headers do not set the status line, and returning a bare number is treated as body content.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does the event object represent inside a Nitro defineEventHandler?",
    "options": [
      "A Vue component instance with props and emits",
      "The request and response context, including path, headers, cookies and router params",
      "The Nuxt payload alone, without request data",
      "A database connection managed by Nitro"
    ],
    "correctIndex": 1,
    "explanation": "Handlers receive the H3 event. Helpers such as getHeader, getCookie and getRouterParam all read from this event context.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Where is input validation for an API endpoint best enforced in a Nuxt app?",
    "options": [
      "Only in the browser, because server handlers trust the client payload",
      "Only in CSS, by hiding invalid fields",
      "On the server in the handler before using the data, returning a 400 error for invalid input",
      "In nuxt.config, under a validation key Nuxt always applies"
    ],
    "correctIndex": 2,
    "explanation": "Client checks improve UX but can be bypassed. Server handlers must validate bodies and params and reject bad input before acting on it.",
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
    "question": "Which Nitro helper is intended for reading multipart form data with file uploads?",
    "options": [
      "readBody, which parses every multipart upload into a plain object",
      "getQuery, which extracts uploaded files from the url",
      "useFetch with method POST from the server handler itself",
      "readMultipartFormData(event), which returns the parsed form fields and file parts"
    ],
    "correctIndex": 3,
    "explanation": "Multipart bodies cannot be read as JSON. readMultipartFormData parses parts including files, while readBody is for JSON and urlencoded bodies.",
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
    "question": "Which useHead entry creates a canonical link tag for the current page?",
    "options": [
      "link: [{ rel: \"canonical\", href: \"https://example.com/page\" }]",
      "meta: [{ name: \"canonical\", content: \"https://example.com/page\" }]",
      "canonical: \"https://example.com/page\" as a top-level useHead option",
      "script: [{ rel: \"canonical\", href: \"https://example.com/page\" }]"
    ],
    "correctIndex": 0,
    "explanation": "Canonical URLs are link elements, not meta elements. useHead and useSeoMeta both render link entries with rel canonical into the document head.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What can Nuxt DevTools help inspect during development?",
    "options": [
      "Only compiled CSS file sizes",
      "Routes, payload, modules, timeline events and runtime config of the running app",
      "Production traffic analytics from deployed visitors",
      "Git history of the repository"
    ],
    "correctIndex": 1,
    "explanation": "DevTools integrates with the dev server and exposes app structure and runtime details. It is a development aid, not a production monitoring service.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "For a node-server deployment, where should a changed NUXT_PUBLIC_API_BASE take effect?",
    "options": [
      "Only after running nuxi generate again",
      "Only after editing the built client bundle by hand",
      "When the server process starts with the new environment, because runtime config is read at runtime",
      "It can never change after the first build"
    ],
    "correctIndex": 2,
    "explanation": "The built server reads runtime config from the environment at startup. Changing the variable and restarting applies it without a rebuild.",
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
    "question": "In an end-to-end test with @nuxt/test-utils setup(), what does the url() helper provide?",
    "options": [
      "The production deployment address hardcoded in nuxt.config",
      "A CSS selector for querying the page under test",
      "The file path of the test fixture on disk",
      "The base url of the running test server so tests can call $fetch against it"
    ],
    "correctIndex": 3,
    "explanation": "setup() boots a real Nuxt server on a random port. url() returns its base address so e2e tests can request pages and api routes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What do image providers in @nuxt/image allow?",
    "options": [
      "Serving the same source through different optimization backends such as local files or a CDN provider",
      "Removing the need for width and height attributes entirely",
      "Storing images in runtimeConfig by default",
      "Rendering images only on the server"
    ],
    "correctIndex": 0,
    "explanation": "Providers adapt to sources like a local filesystem or an external image service. The component API stays the same while the processing backend changes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Why can adjusting font fallbacks in @nuxt/fonts matter for layout stability?",
    "options": [
      "Fallbacks decide the HTTP status of the font request",
      "A closer fallback metric reduces layout shift while the web font loads",
      "Fallbacks disable font preloading globally",
      "Fallbacks change the font file format to woff2 automatically"
    ],
    "correctIndex": 1,
    "explanation": "Size-adjusted fallbacks approximate the real font metrics. That reduces cumulative layout shift when the downloaded font replaces the fallback.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What is the practical difference between a global stylesheet registered in nuxt.config css and a scoped style in a component?",
    "options": [
      "Global styles are compiled away, scoped styles are not",
      "Scoped styles are loaded before the HTML document",
      "Global styles apply app-wide once registered, while scoped styles are limited to the owning component markup",
      "Scoped styles automatically become server handlers"
    ],
    "correctIndex": 2,
    "explanation": "The css config array injects styles into every page. Scoped Vue styles instead rewrite selectors so they only match elements of that component.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What does the prefix_except_default strategy in @nuxtjs/i18n do?",
    "options": [
      "It prefixes every locale including the default in all urls",
      "It removes locale prefixes from the router entirely",
      "It stores the locale only in a cookie and never in the url",
      "It prefixes urls for non-default locales while leaving default-locale urls unprefixed"
    ],
    "correctIndex": 3,
    "explanation": "With prefix_except_default the default locale keeps clean urls such as /about, while other locales use /fr/about style paths.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Which choice most directly reduces initial JavaScript shipped to the browser in Nuxt?",
    "options": [
      "Code-splitting heavy components and pages so their chunks load on demand instead of upfront",
      "Disabling SSR for every route",
      "Adding every dependency as a plugin",
      "Registering all CSS files as global css entries"
    ],
    "correctIndex": 0,
    "explanation": "Lazy and route-based splitting defer chunk downloads until needed. Disabling SSR or inflating global assets can increase initial work instead.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Why is the httpOnly option important when setting a session cookie in a Nitro handler?",
    "options": [
      "It makes the cookie readable by client JavaScript",
      "It prevents client JavaScript from reading the cookie, reducing script-based theft risk",
      "It encrypts the cookie value with SSL",
      "It prevents the cookie from being sent over HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly hides the cookie from document.cookie. Scripts cannot exfiltrate it directly, although the browser still sends it with requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Which stack correctly names the main technologies Nuxt is built on?",
    "options": [
      "React, webpack and Express as the default server",
      "Angular, esbuild and a separate PHP backend",
      "Vue 3, Vue Router and the Nitro server engine, bundled with Vite in development",
      "SvelteKit, Rollup and a compulsory database layer"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt is a Vue meta-framework. It composes Vue Router, renders universally, and uses Nitro as its server engine.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "What is the shared/ directory intended for in a Nuxt 4 project?",
    "options": [
      "Public static assets served at the root path",
      "Vue page components only",
      "Server-only database migrations",
      "Types and utilities shared between client app code and server handlers without imports in many cases"
    ],
    "correctIndex": 3,
    "explanation": "The shared directory is scanned for code usable on both sides. It is distinct from public assets and from server-only utils.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does the extends field in nuxt.config.ts enable?",
    "options": [
      "Extending and layering another Nuxt config or layer, inheriting its structure and customizations",
      "Extending a TypeScript interface for Vue props",
      "Extending the database schema automatically",
      "Extending the HTML head with a script tag"
    ],
    "correctIndex": 0,
    "explanation": "Layers let a project reuse a base app or theme. The extending config inherits and can override the layered configuration.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What happens to a top-level private runtimeConfig value when read from browser code via useRuntimeConfig?",
    "options": [
      "It is always exposed because all runtimeConfig is serialized",
      "It is undefined in the browser because private values are server-only",
      "It is readable only after hydration completes",
      "It appears in the payload under the public key"
    ],
    "correctIndex": 1,
    "explanation": "Only runtimeConfig.public is serialized to the client. Private top-level values stay on the server, so browser reads return undefined for them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Why should .env files normally be excluded from version control?",
    "options": [
      "Nuxt cannot read files that are tracked by git",
      "Tracked .env files break file-based routing",
      "They often contain secrets and machine-specific values that must not be shared or shipped",
      "Git automatically deletes tracked .env files on push"
    ],
    "correctIndex": 2,
    "explanation": "Environment files commonly hold credentials. Excluding them from git prevents leaks, while documented examples can show required variable names.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { sessionSecret: \"shh\", public: { siteName: \"DocsPortal\" } }\n})\n\n// app/pages/index.vue (browser code)\nconst name = useRuntimeConfig().public.siteName\n```\n\nWhat is the value of name in the browser?",
    "options": [
      "\"DocsPortal\", because values under public are serialized for the client",
      "\"shh\", because every runtimeConfig value is sent to the browser",
      "undefined, because public values are server-only",
      "An error, because siteName was not imported from the config file"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig().public exposes the public section in the browser. The top-level sessionSecret stays on the server and is not serialized.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\n// app/pages/blog/index.vue\n// app/pages/blog/[slug].vue\n```\n\nA visitor requests the URL /blog. Which file handles that request?",
    "options": [
      "app/pages/blog/[slug].vue, with slug set to an empty string",
      "Neither file, because /blog needs a server route",
      "app/pages/index.vue, because every folder route falls back to the root index",
      "app/pages/blog/index.vue, because an index page maps to its folder URL"
    ],
    "correctIndex": 3,
    "explanation": "An index.vue inside a folder serves the folder path itself. The sibling [slug].vue only handles paths with a further segment such as /blog/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\n// terminal\nnpx nuxi init storefront\n```\n\nWhat does running this command in an empty folder create?",
    "options": [
      "A single index.html file with no build tooling",
      "A scaffolded Nuxt project named storefront with app structure, nuxt.config.ts and package.json",
      "A production server bundle in the current folder",
      "A Vue component library published to npm"
    ],
    "correctIndex": 1,
    "explanation": "nuxi init scaffolds a new Nuxt application. It generates the conventional directory structure and dependency manifest rather than a built output.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\n// app/composables/usePrice.ts\nexport function usePrice(amount) {\n  return computed(() => \"$\" + amount.value.toFixed(2))\n}\n\n// app/pages/cart.vue\nconst formatted = usePrice(total)\n```\n\nWhy does cart.vue need no import for usePrice or computed?",
    "options": [
      "Because Nuxt bundles every file in the project into one global scope",
      "Because imports are always errors in Nuxt components",
      "Because Nuxt auto-imports composables from app/composables and Vue reactivity helpers",
      "Because cart.vue inherits them from the surrounding HTML template"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt scans app/composables for use-prefixed exports and auto-imports them. Vue helpers such as computed are also auto-imported, so no explicit import is required here.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_REGION=eu-west\n\n// nuxt.config.ts (excerpt)\nruntimeConfig: { public: { region: \"local\" } }\n```\n\nWhat does useRuntimeConfig().public.region return at runtime?",
    "options": [
      "\"eu-west\", because the environment variable overrides the configured default",
      "\"local\", because config file values always win over .env",
      "undefined, because region was only set in a text file",
      "The string \"NUXT_PUBLIC_REGION\", because variable names become values"
    ],
    "correctIndex": 0,
    "explanation": "The NUXT_PUBLIC_ prefix maps to runtimeConfig.public.region. Environment values override the default declared in nuxt.config when the server starts.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\n// app/components/Badge.vue\n<script setup lang=\"ts\">\ndefineProps<{ label: string; tone?: \"info\" | \"warn\" }>()\n</script>\n```\n\nWhat is the benefit of this TypeScript form for the label prop?",
    "options": [
      "It makes the component render only on the server",
      "It removes the need for a template section",
      "It stores the prop in runtimeConfig automatically",
      "The editor and type checker flag callers that pass a non-string label"
    ],
    "correctIndex": 3,
    "explanation": "A typed defineProps declaration checks prop types while developing. Passing a number or omitting the required label is reported before runtime.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<template>\n  <DevOnly>\n    <p>Build diagnostics v9</p>\n  </DevOnly>\n  <h1>Status</h1>\n</template>\n```\n\nWhat happens to the diagnostics paragraph in a production build?",
    "options": [
      "It renders for every visitor with a caption saying dev",
      "It is omitted from the rendered output entirely",
      "It renders only on the server during prerendering",
      "It is still in the HTML but hidden with CSS"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly renders its slot only in development. The diagnostics text is left out of production output, while the heading still renders normally.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false,\n  routeRules: { \"/reports/**\": { ssr: true } }\n})\n```\n\nA visitor opens /reports/monthly. How is that page initially rendered?",
    "options": [
      "Entirely in the browser like every other route",
      "As a static file generated during nuxi generate",
      "By the server for the first HTML response, because the route rule enables SSR for it",
      "It returns an error because ssr cannot differ per route"
    ],
    "correctIndex": 2,
    "explanation": "routeRules can override rendering per path. Even with ssr: false globally, the reports rule turns SSR back on for matching routes.",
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
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ Math.random() }}</p></template>\n```\n\nThe server HTML shows one number and the browser then shows a different one. What is this problem called?",
    "options": [
      "A hydration mismatch, because server and client first render differ",
      "Payload extraction failure, because no JSON file was written",
      "A Nitro preset error, because the route was not prerendered",
      "A lazy component failure, because the template used Math"
    ],
    "correctIndex": 0,
    "explanation": "Hydration expects the client first render to match the server HTML. Calling Math.random() during render produces different values on each side.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: \"static\" } })\n```\n\nOn a static host with an SPA fallback, a user refreshes /checkout/payment. What lets this URL load?",
    "options": [
      "Nitro server-rendering /checkout/payment on refresh",
      "A prerendered HTML file named checkout/payment.html",
      "The layout component generating the missing route",
      "The host serving the SPA shell, then the client router resolving the path"
    ],
    "correctIndex": 3,
    "explanation": "In SPA mode there is a single shell document. The static host fallback returns it for the deep link and Vue Router then handles the route in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/pricing\"] } }\n})\n```\n\nAfter nuxi build, a request for /pricing is served how?",
    "options": [
      "From a static HTML file produced at build time, while other routes remain dynamic",
      "By re-running the pricing page code on every request",
      "From browser localStorage, because prerendered pages are cached there",
      "With a 404, because prerender only works with nuxi generate"
    ],
    "correctIndex": 0,
    "explanation": "Listing a route under prerender renders it ahead of time in a normal build. Unlisted routes are still rendered by the server on demand.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"static\" }\n})\n```\n\nWhat does nuxi build produce with this preset?",
    "options": [
      "A long-running Node server entry point",
      "A Docker image containing the database migrations",
      "A server that needs environment secrets to render pages",
      "Static output in .output/public that a static host can serve directly"
    ],
    "correctIndex": 3,
    "explanation": "The static preset packages the app for static hosting. There is no server process at runtime, so pages and payloads are emitted as files.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\n// server/routes/sitemap.xml.ts\nexport default defineEventHandler(() => {\n  return \"<urlset></urlset>\"\n})\n```\n\nWhich URL does this handler answer?",
    "options": [
      "/sitemap.xml, because server/routes mounts handlers at the root",
      "/api/sitemap.xml, because every server file lives under /api",
      "/routes/sitemap.xml, because the folder name becomes a prefix",
      "No URL, because routes files must return a Vue component"
    ],
    "correctIndex": 0,
    "explanation": "Files in server/routes are mounted at their path from the root. The filename sitemap.xml.ts therefore serves /sitemap.xml, unlike server/api files.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\n// server/api/tick.get.ts\nexport default defineCachedEventHandler(() => ({ tick: Date.now() }), { maxAge: 10 })\n```\n\nTwo requests arrive 3 seconds apart. What does the second receive?",
    "options": [
      "A fresh timestamp computed for that request",
      "An error because cached handlers cannot be called twice",
      "An empty body while the cache warms up",
      "The same tick value, served from cache within the 10 second window"
    ],
    "correctIndex": 3,
    "explanation": "defineCachedEventHandler caches the handler result for maxAge seconds. A second request inside that window reuses the stored response.",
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
    "question": "```\n// Prerendered pages /guide and /guide/next with payload extraction enabled\n```\n\nA user clicks a link from /guide to /guide/next. What does the client usually fetch for the next page data?",
    "options": [
      "A full re-render of /guide/next on the server",
      "The payload JSON for /guide/next, instead of repeating the same data fetches",
      "The complete JavaScript bundle again",
      "Nothing, because prerendered pages cannot navigate client-side"
    ],
    "correctIndex": 1,
    "explanation": "Payload extraction writes per-route payload data at build time. Client navigation loads that payload rather than re-running identical server fetches.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\n// app/pages/shop/[[category]].vue\nconst route = useRoute()\n```\n\nA visitor opens /shop with no trailing segment. What is route.params.category?",
    "options": [
      "The string \"shop\"",
      "An array containing \"shop\"",
      "undefined, because the double-bracket segment is optional",
      "A required string that throws when missing"
    ],
    "correctIndex": 2,
    "explanation": "Double brackets make a dynamic segment optional. The same page matches /shop without a category and /shop/books with one.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\n// app/pages/login.vue\ndefinePageMeta({ layout: \"bare\" })\n\n// app/layouts/bare.vue exists with a header-free shell\n```\n\nWhat wraps the login page content?",
    "options": [
      "The bare layout, because definePageMeta selects it by name",
      "The default layout, because page meta layouts are ignored",
      "No layout at all, because bare is not a reserved word",
      "The error page, because login has no header"
    ],
    "correctIndex": 0,
    "explanation": "The layout page-meta value picks a file from app/layouts by name. Nuxt renders that layout around the page through NuxtLayout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\n// app/pages/editor.vue\n<template>\n  <button @click=\"open = true\">Edit</button>\n  <LazyRichEditor v-if=\"open\" />\n</template>\n```\n\nWhen is the RichEditor chunk downloaded?",
    "options": [
      "During nuxi build only, never at runtime",
      "As part of the initial bundle for every visitor",
      "Only when the server renders the editor page",
      "When open becomes true and the lazy component is first rendered"
    ],
    "correctIndex": 3,
    "explanation": "The Lazy prefix turns the component into an async wrapper. Its code is fetched when the component actually renders, not upfront for all visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\n// app/composables/useViewport.ts\nexport function useViewport() {\n  const width = ref(0)\n  return { width }\n}\n\n// app/pages/gallery.vue\nconst { width } = useViewport()\n```\n\nWhy does gallery.vue compile without importing useViewport?",
    "options": [
      "Because composable files are copied into every page file",
      "Because Nuxt auto-imports exports from app/composables by their use-prefixed names",
      "Because gallery.vue is in the same folder as the composable",
      "Because the server injects the function at request time into templates"
    ],
    "correctIndex": 1,
    "explanation": "Files in app/composables are scanned for auto-imports. Calling useViewport by name works without a manual import in the page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\n// app/plugins/01.theme.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { themeName: \"ocean\" } }\n})\n\n// app/pages/index.vue\nconst theme = useNuxtApp().$themeName\n```\n\nWhat is theme after setup?",
    "options": [
      "\"default\", because provide values are ignored in pages",
      "undefined, because plugins cannot provide strings",
      "\"ocean\", because the plugin provided it on the Nuxt app instance",
      "A function, because provide always wraps values in a plugin object"
    ],
    "correctIndex": 2,
    "explanation": "A provide entry named themeName becomes $themeName on the app instance. useNuxtApp() can read it in pages and components after plugins run.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/image\"]\n})\n```\n\nWhat does registering this module make available to the app?",
    "options": [
      "NuxtImg and related image components with provider-based optimization",
      "A database ORM for storing uploaded photos",
      "Automatic dark-mode image theming only",
      "A replacement for the pages directory"
    ],
    "correctIndex": 0,
    "explanation": "Listing @nuxt/image in modules loads its components and config. Templates can then use NuxtImg with responsive sizes and providers.",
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
    "question": "```\n// app/middleware/admin.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!isAdmin()) return navigateTo(\"/denied\")\n})\n\n// app/pages/dashboard.vue\ndefinePageMeta({ middleware: \"admin\" })\n```\n\nWhat happens on a navigation to /dashboard for a non-admin?",
    "options": [
      "The page renders and the middleware is logged as a warning",
      "Nuxt throws a build error because admin.ts was never referenced",
      "The server route for /dashboard is deleted",
      "The admin middleware runs and redirects the navigation to /denied"
    ],
    "correctIndex": 3,
    "explanation": "Named middleware in app/middleware runs when a page lists it in definePageMeta. Returning navigateTo from it redirects the pending navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\n// app/pages/billing.vue\n<script setup>\nif (!hasActivePlan()) {\n  showError({ statusCode: 402, statusMessage: \"Payment required\" })\n}\n</script>\n```\n\nWhat does the visitor see for a user without an active plan?",
    "options": [
      "The billing page with an empty heading",
      "The Nuxt error page carrying status 402, instead of the billing page",
      "A JSON response body with statusMessage only",
      "A blank white page because setup returned early"
    ],
    "correctIndex": 1,
    "explanation": "showError is for app code such as pages and components. It hands control to the error page with the given status details.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nA visitor opens /docs/guide/install. What is route.params.slug?",
    "options": [
      "\"guide/install\" as one plain string",
      "An object with guide and install keys",
      "[\"guide\", \"install\"], an array of the remaining path segments",
      "undefined, because catch-all segments remove params"
    ],
    "correctIndex": 2,
    "explanation": "A catch-all segment collects every remaining segment into an array. Visiting /docs/guide/install therefore yields guide and install entries.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\n// app/components/ProfileCard.vue\nconst { data } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n\n// app/pages/profile.vue\nconst { data: sameProfile } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n```\n\nWhat is shared between the two calls with the same key?",
    "options": [
      "One cached async result for key profile-42, instead of two independent fetches",
      "The exact same Vue component instance",
      "A single HTTP connection reused for all later requests",
      "Nothing, because keys are only labels for logging"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData caches and deduplicates by key. Two calls with the same stable key share the fetched result stored in the payload state.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\n// app/pages/search.vue\nconst term = ref(\"shoes\")\nconst { data } = await useFetch(() => `/api/items?q=${term.value}`)\n```\n\nAfter term.value is set to \"hats\" in a watcher-less assignment, what happens by default?",
    "options": [
      "useFetch refetches because the reactive URL function is a watched source by default",
      "Nothing happens until the page component remounts in the browser",
      "The request is resent only to the server route, never through useFetch caching",
      "Nuxt throws because fetch URLs must be plain string literals"
    ],
    "correctIndex": 0,
    "explanation": "A reactive URL source is watched by useFetch. Changing term triggers a new request for the hats query without remounting the page.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\n// app/pages/catalogue.vue\nconst page = ref(1)\nconst { data } = await useFetch(\"/api/products\", { query: computed(() => ({ page: page.value })) })\n```\n\nWhen page.value becomes 2, what request follows?",
    "options": [
      "No request, because query options are only read during the initial server render",
      "A request to /api/products?page=2, because the computed query is reactive",
      "A request to /api/products/2, because query page is converted into a path segment",
      "A form POST, because page changes are submitted like form fields"
    ],
    "correctIndex": 1,
    "explanation": "Passing a computed as query keeps it reactive. useFetch watches it and refetches with page=2 when the value changes.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "composables"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\n// server/api/feedback.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  if (!body.email?.includes(\"@\")) throw createError({ statusCode: 400, statusMessage: \"Bad email\" })\n  return { ok: true }\n})\n\n// page submits { email: \"no-at-sign\" } as JSON. What is the response?\n```",
    "options": [
      "200 with { ok: true }, because server handlers trust submitted JSON",
      "200 with the email echoed back, because validation is browser-only",
      "400 with statusMessage \"Bad email\", because the handler validates before returning success",
      "405, because POST handlers cannot read JSON bodies in Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "The handler reads the JSON body and checks the email before responding. Invalid input is rejected with the created 400 error instead of a success body.",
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
    "question": "```\n// app/pages/pricing.vue\nuseSeoMeta({\n  title: 'Pricing plans',\n  description: 'Team and solo plans',\n  ogTitle: 'Pricing plans'\n})\n```\n\nWhat appears in the rendered document head for this page?",
    "options": [
      "Only a <title> tag, because description and ogTitle need manual useHead link entries",
      "A JSON script containing the SEO object for crawlers to parse",
      "Meta tags stored only in runtimeConfig until deployment",
      "Title, meta description and Open Graph title tags matching those values"
    ],
    "correctIndex": 3,
    "explanation": "useSeoMeta translates its fields into title and meta tags, including og:title. The values are rendered into the head for this page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\n\nA developer runs the dev server and opens the project. What does this setting provide?",
    "options": [
      "Nuxt DevTools integration in development for inspecting routes, payload and modules",
      "Production analytics on the live deployment page",
      "A second production router for server routes",
      "Automatic generation of Vue components from the config file"
    ],
    "correctIndex": 0,
    "explanation": "Enabling devtools in development exposes the DevTools panel. It helps inspect the running app but is not a production analytics service.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\n// tests/counter.spec.ts\nimport { mountSuspended } from \"@nuxt/test-utils/runtime\"\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.find(\"button\").trigger(\"click\")\nexpect(wrapper.text()).toContain(\"1\")\n```\n\nWhy is mountSuspended used instead of a plain Vue mount here?",
    "options": [
      "It skips running setup code so the test is faster",
      "It mounts with Nuxt and Vue Suspense support so async setup in the Nuxt app context works",
      "It mounts only server routes and never components",
      "It replaces the assertion library with Nuxt assertions"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt components may rely on async setup and Nuxt app context. mountSuspended from the test utils sets that up, unlike a bare Vue mount.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"],\n  fonts: { families: [{ name: \"Inter\", provider: \"google\" }] }\n})\n```\n\nWhat does visiting a page that uses Inter do about the font files?",
    "options": [
      "It downloads Inter from a font provider at runtime and serves it with fallbacks",
      "It copies a font into every Vue component template",
      "It self-hosts Inter by converting it to a server route automatically without a provider",
      "Nothing, because font families only affect TypeScript types"
    ],
    "correctIndex": 0,
    "explanation": "The fonts module resolves the named family through its configured provider. Font CSS and files are delivered for pages using Inter, with fallbacks while loading.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ css: [\"~/assets/base.css\", \"~/assets/theme.css\"] })\n\n// app/components/Card.vue has <style scoped>.card { border: 0 }</style>\n```\n\nWhere does .card styling apply?",
    "options": [
      "To every element with class card anywhere in any page",
      "Only to the server, because scoped styles are build-time only",
      "To the _nuxt payload files, not to rendered markup",
      "Only to Card component markup, while the two css entries apply app-wide in order"
    ],
    "correctIndex": 3,
    "explanation": "Global css entries load on every page in listed order. Scoped styles are rewritten so they match only elements belonging to Card.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\n// app/pages/about.vue (i18n setup with locales en and fr)\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n```\n\nWhat user-visible effect does setLocale('fr') aim for?",
    "options": [
      "Switches the active locale to French so translated strings and routing reflect fr",
      "Translates only the source code identifiers in the page file",
      "Changes the server operating language for all future visitors",
      "Reloads fonts in French letterforms"
    ],
    "correctIndex": 0,
    "explanation": "setLocale changes the current i18n locale context. Components using translations then render French strings for this visitor.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\n// server/api/orders.get.ts\nexport default defineEventHandler(async () => {\n  return { total: 42 } satisfies { total: number }\n})\n\n// typed client\nconst data = await useFetch<{ total: number }>('/api/orders')\n```\n\nWhat does the generic `<{ total: number }>` give the client code?",
    "options": [
      "It validates the server response at runtime and rewrites wrong types",
      "TypeScript knows data.value has a numeric total property",
      "It registers /api/orders as a typed server route automatically",
      "It converts the JSON response into a Vue component prop"
    ],
    "correctIndex": 1,
    "explanation": "The generic is a compile-time type assertion for the fetch result. Editors and type checking then treat data.value.total as a number.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly><div ref=\"mapEl\">Leaflet map</div></ClientOnly>\n</template>\n```\n\nThe Leaflet library touches window on import. Why is ClientOnly useful here?",
    "options": [
      "It makes Leaflet load faster from a CDN",
      "It renders the map markup twice, once per side",
      "It prevents the browser-only code from running during server rendering, avoiding window errors",
      "It converts the div into a server route handler"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly skips rendering its slot on the server. Browser-only libraries that access window therefore only run after hydration on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/admin/**\": { ssr: false } }\n})\n```\n\nHow is a first visit to /admin/users rendered?",
    "options": [
      "By Nitro prerendering /admin/users at build time",
      "As a server-rendered page with full hydration data",
      "Via a server/api handler that returns Vue template HTML",
      "As a client-rendered page because ssr is disabled for that route rule"
    ],
    "correctIndex": 3,
    "explanation": "The route rule turns SSR off for admin paths. The browser renders those routes after loading the client bundle.",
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
    "question": "```\n// server/routes/robots.txt.ts\nexport default defineEventHandler(() => {\n  return 'User-agent: *\\nAllow: /'\n})\n```\n\nWhat does GET /robots.txt receive?",
    "options": [
      "That plain-text body, because server/routes mounts the handler at the root path",
      "A Vue page titled robots.txt",
      "A redirect to /api/robots.txt",
      "A 404 because text files cannot be server routes"
    ],
    "correctIndex": 0,
    "explanation": "Handlers in server/routes are served at their filename path from the root. Returning a string gives GET /robots.txt that text body.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\n// server/api/version.ts\nexport default defineCachedEventHandler(() => ({ v: \"1.4\" }), { maxAge: 60, swr: true })\n```\n\nA request arrives at t=30s and another at t=61s after expiry begins. What does swr aim to do at t=61s?",
    "options": [
      "Block every request until the handler is manually restarted",
      "Serve the cached v: \"1.4\" response immediately while revalidating in the background",
      "Delete the route until the next deployment",
      "Return an empty body while cache warms, with no fallback ever"
    ],
    "correctIndex": 1,
    "explanation": "With swr, stale cached responses are served while a background refresh runs. Requests are not blocked waiting for regeneration after maxAge passes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-api"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ experimental: { payloadExtraction: true } })\n\n// pages /a and /b are prerendered. Clicking from /a to /b in the browser will...\n```",
    "options": [
      "Always make a full-page reload and server-render /b",
      "Fetch the full client bundle again before routing",
      "Load the extracted payload for /b instead of re-running its data fetches on the server",
      "Fail because payload extraction disables client navigation"
    ],
    "correctIndex": 2,
    "explanation": "Payload extraction writes per-route payload JSON at build time. Client navigation can load that payload instead of re-running the same fetches.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\ndefinePageMeta({ layout: false })\n\n// app/layouts/default.vue exists\n```\n\nWhat wraps the checkout page?",
    "options": [
      "default.vue, because layout:false is ignored when a default exists",
      "app.vue only, because disabling a layout removes the app shell too",
      "The bare layout inferred from the word checkout",
      "No layout component, because layout:false opts this page out of layouts"
    ],
    "correctIndex": 3,
    "explanation": "Setting layout to false in page meta skips NuxtLayout wrapping for that page. Other pages still use default.vue when they do not opt out.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\n// app/middleware/require-user.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!useCookie('session').value) return navigateTo('/login')\n})\n\n// app/pages/account.vue\ndefinePageMeta({ middleware: ['require-user'] })\n```\n\nAn anonymous visitor navigates to /account. What happens?",
    "options": [
      "The middleware returns a login redirect, so /account does not finish rendering for them",
      "The account page renders and a console warning is logged",
      "The login page is rendered inside /account with no URL change",
      "Nuxt deletes the account route for anonymous users"
    ],
    "correctIndex": 0,
    "explanation": "Named middleware runs before the route completes navigation. Returning navigateTo redirects anonymous visitors to /login instead.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\n// app/pages/feed.vue\nconst { data } = await useAsyncData('feed', () => $fetch('/api/feed'), {\n  transform: (raw) => raw.items.map((i) => i.title)\n})\n```\n\nWhat is data.value after the fetch resolves?",
    "options": [
      "The raw server object including items",
      "An array of item title strings produced by transform",
      "The transform function itself",
      "Undefined, because transforms only run on the server"
    ],
    "correctIndex": 1,
    "explanation": "The transform option maps the raw response before it is stored. data therefore holds the array of titles, not the original items object.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\n// app/components/CounterA.vue and CounterB.vue both call:\nconst count = useState(\"shared-count\", () => 0)\n```\n\nCounterA increments count. What does CounterB display?",
    "options": [
      "Its own independent 0, because each component gets a copy",
      "A build error, because useState keys must be unique per component",
      "The incremented shared value, because both useState calls reference the same keyed state",
      "The server-rendered 0 forever, because client increments are ignored"
    ],
    "correctIndex": 2,
    "explanation": "useState deduplicates by key inside the app state. Components sharing a key share one reactive value, so B sees A’s increment.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\n// server/api/signup.post.ts\nexport default defineEventHandler(async (event) => {\n  const { age } = await readBody(event)\n  if (typeof age !== 'number' || age < 18) {\n    throw createError({ statusCode: 422, statusMessage: 'Adults only' })\n  }\n  return { created: true }\n})\n```\n\nPOST { age: 15 } receives what?",
    "options": [
      "201 Created, because the handler returns created true regardless",
      "200 with { created: true }, because age is only checked in the browser",
      "A redirect to an adults-only page generated by createError",
      "422 \"Adults only\", because the handler rejects under-age input before creating anything"
    ],
    "correctIndex": 3,
    "explanation": "The handler validates age on the server before acting. A 15-year-old submission fails the check and gets the 422 error response.",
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
    "question": "```\n// app/pages/hero.vue\n<template><NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" /></template>\n```\n\nWhat can the browser do with densities=\"1x 2x\" on a retina display?",
    "options": [
      "Choose the 2x-sized variant of the 800px image to keep it sharp",
      "Download both variants and show them stacked",
      "Skip loading the image because retina uses CSS only",
      "Request eight copies because densities multiply width by height"
    ],
    "correctIndex": 0,
    "explanation": "Densities generate srcset variants at 1x and 2x. A retina browser selects the 2x variant, which is sharper for the same CSS size.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\n// app/plugins/auth.ts\nexport default defineNuxtPlugin(() => ({ provide: { authUser: \"marta\" } }))\n\n// app/pages/home.vue\nconst user = useNuxtApp().$authUser\n```\n\nWhat is user in the page?",
    "options": [
      "undefined, because provide only works in server handlers",
      "\"marta\", provided by the auth plugin on the Nuxt app instance",
      "A plugin object that must be called as a function",
      "The string \"auth\", taken from the plugin filename"
    ],
    "correctIndex": 1,
    "explanation": "A provide entry authUser is exposed as $authUser on the app instance. Pages read it through useNuxtApp after plugins have run.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\n// modules/greeting/index.ts\nexport default defineNuxtModule({\n  meta: { name: \"greeting\" },\n  setup() { /* registers a component */ }\n})\n\n// nuxt.config.ts modules: [\"~/modules/greeting\"]\n```\n\nWhat happens when the dev server starts?",
    "options": [
      "The module file is treated as a page route at /modules/greeting",
      "Nuxt ignores local modules that are not from npm",
      "setup() runs during Nuxt setup and registers its contributions to the app",
      "The greeting module becomes a CSS file in the css array"
    ],
    "correctIndex": 2,
    "explanation": "Listed modules are loaded by Nuxt and their setup hooks run. A local module can register components, imports or plugins like a published one.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  setCookie(event, 'session', body.token, { httpOnly: true, path: '/' })\n  return { ok: true }\n})\n```\n\nAfter login, what does browser JavaScript see for document.cookie regarding session?",
    "options": [
      "The token value, because httpOnly makes cookies script-readable",
      "The token plus every other cookie value decrypted",
      "An encrypted token that scripts can decrypt with the SSL flag",
      "No session value, because httpOnly hides it from client JavaScript while the browser still sends it"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly keeps the cookie out of document.cookie. The browser still attaches it to requests, but scripts cannot read the token directly.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\n// app/error.vue\nconst err = useError()\n// template button:\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\n\nWhat does clicking that button do after a fatal error?",
    "options": [
      "It reloads the same error page with a fresh status code",
      "It deletes the route that caused the error from the router",
      "It clears the error state and navigates to /, restarting normal rendering",
      "It sends the error object to the server as a form submission"
    ],
    "correctIndex": 2,
    "explanation": "clearError resets the Nuxt error state. With a redirect option it also navigates, allowing the app to render normally from the home page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "How does app.config.ts differ in role from runtimeConfig when a value must vary between deployments?",
    "options": [
      "app.config holds build-time app settings read with useAppConfig, while runtimeConfig values can be overridden per deployment through environment variables without a rebuild",
      "app.config values are encrypted, while runtimeConfig values are compiled into CSS",
      "runtimeConfig can only be read on the server, while app.config is available only in CSS files",
      "Both are interchangeable names for the same object and neither affects the build"
    ],
    "correctIndex": 0,
    "explanation": "app.config.ts provides app-level settings such as theme values that are resolved with the build and read through useAppConfig. runtimeConfig is designed for values that change per deployment, so environment variables can override them at startup without rebuilding.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "A plugin sets enforce: 'pre'. What does that declaration guarantee relative to other app plugins?",
    "options": [
      "It runs only on the server and never in the browser",
      "It runs before plugins that do not declare pre, regardless of its filename",
      "It runs after every other plugin and replaces their provided values",
      "It is executed at build time instead of when the app instance is created"
    ],
    "correctIndex": 1,
    "explanation": "enforce: 'pre' places the plugin early in the plugin phase. Numeric filename prefixes order plugins within the same enforcement group, so a pre plugin can prepare services that later plugins rely on.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "A project extends a layer that provides app/pages/help.vue, and the project also defines app/pages/help.vue. Which page is used?",
    "options": [
      "Nuxt merges the two templates into one page component",
      "The inherited layer page wins because layers are resolved after the project",
      "The project page is used because the consuming project layer has priority over inherited layers",
      "Nuxt fails the build because duplicate page paths are ambiguous"
    ],
    "correctIndex": 2,
    "explanation": "Layers contribute files to the project, but the top-level project has the highest priority. A file with the same path in the project shadows the inherited layer file instead of being merged with it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Why does Nuxt ask projects to set compatibilityDate in nuxt.config?",
    "options": [
      "It selects which npm registry the project installs packages from",
      "It records the date the domain certificate was issued",
      "It makes every dependency update automatically on that date",
      "It pins the set of framework behavior defaults so later upgrades do not silently change how the app builds or renders"
    ],
    "correctIndex": 3,
    "explanation": "compatibilityDate tells Nuxt which compatibility defaults to apply. Pinning it lets a project adopt newer breaking defaults deliberately when it is ready, rather than receiving them through a routine upgrade.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "In nuxt.config, routeRules maps '/guides/**' to a redirect to '/docs/**' with a 308 status. What happens for a visit to /guides/intro?",
    "options": [
      "Nuxt responds with a redirect to /docs/intro, preserving the request method as a 308 requires",
      "The old URL is rendered with the docs page content without any redirect response",
      "Nuxt returns a 404 because routeRules cannot match wildcard paths",
      "The visit is proxied to an external host named docs"
    ],
    "correctIndex": 0,
    "explanation": "A routeRules redirect rewrites the matched path to its target and answers with the configured status. A 308 is a permanent redirect that preserves the method and body, unlike a temporary 307.",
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
    "question": "What is the defining trait of a file placed in server/middleware?",
    "options": [
      "It runs in the browser before each Vue component mounts",
      "It runs on server requests before routes and API handlers, so it can add headers, context data or reject a request early",
      "It only runs after the response has been fully sent to the client",
      "It transforms page templates at build time"
    ],
    "correctIndex": 1,
    "explanation": "Server middleware sits in front of every Nitro request. Handlers there share the same event object as later handlers, which makes them suitable for logging, headers and early rejection.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "How does a defineNitroPlugin differ in lifecycle from an app plugin in an SSR application?",
    "options": [
      "Nitro plugins run per browser tab, while app plugins run once at server startup",
      "Both kinds run exactly once per client request",
      "A Nitro plugin runs once when the server process starts, while app plugins run in the app instance created for each server request",
      "Nitro plugins are compiled into CSS and have no runtime lifecycle"
    ],
    "correctIndex": 2,
    "explanation": "Nitro plugins hook into the long-lived server process and register startup behaviour. App plugins execute for every universal app instance, a fresh one on the server per request and one in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "A preference must survive page reloads and be readable during SSR on the next request. Which storage fits better than useState alone?",
    "options": [
      "A plain module-level variable in a page component",
      "A CSS custom property set in nuxt.config",
      "localStorage read during the first SSR render",
      "A cookie-backed value such as useCookie, because the browser sends it with every request and Nuxt can read and write it on the server"
    ],
    "correctIndex": 3,
    "explanation": "useState is in-memory universal state, so a reload starts fresh. useCookie persists the value in a cookie that the browser sends back, letting both server and client read the same preference.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "What does sameSite: 'lax' on a cookie broadly allow?",
    "options": [
      "The cookie is never sent to any server, including same-site requests",
      "The cookie is sent on same-site requests and top-level cross-site GET navigations, but generally withheld from cross-site POST requests",
      "The cookie is sent on every cross-site request regardless of method",
      "The cookie is stripped of its value whenever the tab is focused"
    ],
    "correctIndex": 1,
    "explanation": "Lax is a middle ground: same-site requests always carry the cookie, and a top-level GET navigation from another site may carry it too, while cross-site POSTs generally do not. It reduces CSRF exposure but is not a complete defence on its own.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "A page renders Math.random() directly in its template during SSR. What client result is expected?",
    "options": [
      "The server HTML and first client render differ, causing a hydration mismatch and a client re-render of that content",
      "Nuxt silently accepts the difference and keeps the server value forever",
      "The random value is regenerated identically on the client",
      "SSR is disabled automatically for the whole application"
    ],
    "correctIndex": 0,
    "explanation": "Hydration expects the first client render to match the server HTML. A fresh random value breaks that match, so Vue reports a mismatch and re-renders the affected content on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "With payload extraction enabled, what extra files are emitted for prerendered pages that use data fetching?",
    "options": [
      "Copies of every source file in server/api",
      "Print stylesheets for each prerendered route",
      "Separate payload JSON files that the client can load during navigation instead of embedding every payload inline in the HTML",
      "Database dumps containing the fetched rows"
    ],
    "correctIndex": 2,
    "explanation": "Payload extraction writes the serialized data for prerendered pages to standalone files. Client navigation can fetch just the payload it needs rather than re-parsing a large inline script per page.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "In the nitro.prerender options, what does failOnError: true change during a production build?",
    "options": [
      "Prerendered pages are deleted after the build finishes",
      "Errors are converted into redirects to the error page",
      "The prerenderer retries each failing route three times",
      "The build fails when a prerendered route throws an error, instead of completing with a missing or broken page"
    ],
    "correctIndex": 3,
    "explanation": "Without failOnError a broken route can slip into a successful build as an incomplete file. Enabling it turns prerender errors into build failures so the problem is caught before deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "What is rendered while a ClientOnly wrapper is waiting for client mount, if a fallback slot is provided?",
    "options": [
      "The wrapped content rendered on the server with a warning",
      "The fallback content, which is replaced by the wrapped content after the component mounts in the browser",
      "Nothing at all, and providing a fallback slot is an error",
      "The error page defined in app/error.vue"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly skips server rendering of its content. Until the client mounts it shows the fallback slot when one is supplied, then swaps in the real content.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "How can an app give useRuntimeConfig().public.siteName a precise string type beyond inference from the configured defaults?",
    "options": [
      "By casting every access to any in each component",
      "By moving siteName into a CSS variable",
      "By augmenting the Nuxt runtime config schema types in a declaration file so the public values are known to TypeScript",
      "By disabling strict mode in tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript augmentation of the Nuxt schema interfaces lets the project declare the shape of its runtime config. Editors and typecheck then know siteName exists and is a string even where inference is incomplete.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "A team keeps shared formatting helpers in app/utils/format/. What config registers them for auto-import like composables?",
    "options": [
      "Adding them to the css array in nuxt.config",
      "Listing the directory in routeRules",
      "Moving them into public/ so they are served as assets",
      "Listing that directory in imports.dirs in nuxt.config so Nuxt scans and auto-imports its exports"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt auto-imports well-known directories by default, and imports.dirs extends that scanning to custom folders. Exports from a registered directory can then be used without explicit import statements.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "A composable reads window.innerWidth at setup time on an SSR page. What breaks?",
    "options": [
      "window is undefined during server rendering, so browser-only access must be deferred until mount or guarded",
      "Nuxt automatically polyfills window on the server with the client width",
      "innerWidth is available on the server through useRuntimeConfig",
      "The page becomes a static file at build time"
    ],
    "correctIndex": 0,
    "explanation": "Universal code runs on the server first, where browser globals such as window do not exist. Composables that need window should read it after mount or behind a client-side guard.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "When does a global route middleware run in Nuxt?",
    "options": [
      "Only on client-side navigations after the first load",
      "On the initial navigation as well as on later client-side navigations, unless it deliberately opts out for the first load",
      "Only during the production build",
      "Only when a page component calls it manually"
    ],
    "correctIndex": 1,
    "explanation": "Global middleware guards every route change including the first one, which is why it suits authentication checks. A middleware that should skip hydration can inspect the Nuxt app context and return early.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "A layout throws createError with fatal: true during SSR. Where does the user end up?",
    "options": [
      "The layout is skipped and the bare page renders without chrome",
      "Nuxt retries the request once and then renders the page",
      "The error is logged and an empty 200 response is sent",
      "Nuxt renders the app-level error page, using app/error.vue when one is defined, instead of the normal layout and page"
    ],
    "correctIndex": 3,
    "explanation": "A fatal error aborts normal rendering of the whole app tree, layouts included. Nuxt falls back to the top-level error page so the failure is presented consistently.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Why is defining title and meta in page setup preferred over adding them in a component that mounts after user interaction?",
    "options": [
      "Late-mounted components cannot use useHead at all",
      "Setup-time head entries are included in the initial SSR HTML, while late-mounted entries arrive after crawlers and first paint have already seen the page",
      "Meta tags added late are automatically deleted by the browser",
      "useHead only works inside server middleware"
    ],
    "correctIndex": 1,
    "explanation": "Head entries registered during setup are serialized into the server-rendered HTML. Entries added after interaction miss the first response, so crawlers and early paint see a page without them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "In Nuxt DevTools, what does the Modules tab help a developer verify?",
    "options": [
      "Which npm vulnerabilities exist in node_modules",
      "Which pages were prerendered during the last build",
      "Which modules are loaded and the configuration each module resolved for the current app",
      "Which routes returned a 500 in production last week"
    ],
    "correctIndex": 2,
    "explanation": "The Modules view lists the modules active in the running app together with their resolved options. That makes misconfigured or missing modules visible without reading the whole config chain.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does mockNuxtImport from @nuxt/test-utils let a unit test do with an auto-imported composable?",
    "options": [
      "Replace its implementation with a test double, because the mock is hoisted and registered with the Nuxt test environment",
      "Delete the composable file before the test run",
      "Run the composable in a real production server",
      "Generate TypeScript types for the composable"
    ],
    "correctIndex": 0,
    "explanation": "mockNuxtImport registers a factory mock for an auto-imported helper so tests can substitute controlled behaviour. Because auto-imports are rewritten at transform time, the mock must be hoisted like other test mocks.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does choosing a zero-config preset such as vercel or netlify for a Nuxt build primarily provide?",
    "options": [
      "Free hosting credits for the project",
      "Automatic purchase of a custom domain",
      "A browser-only build with no server output",
      "Build output adapted to that platform so deployment needs no hand-written server adapter"
    ],
    "correctIndex": 3,
    "explanation": "Nitro presets shape the build output for a target platform, including its serverless or edge runtime conventions. A zero-config preset means the output is already in the form the platform expects.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "In @nuxt/fonts, why can font-display: swap cause a visible flash of fallback text?",
    "options": [
      "Swap downloads the font twice and delays first paint",
      "Swap shows fallback text immediately and replaces it when the web font arrives, trading a brief style change for faster readable text",
      "Swap disables the font entirely until reload",
      "Swap forces the browser to use a monospace fallback forever"
    ],
    "correctIndex": 1,
    "explanation": "font-display: swap prioritises readable text over matching the final typography. The fallback is shown at once and swapped for the web font on arrival, which can briefly change layout.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "When would NuxtPicture from @nuxt/image be preferable to NuxtImg?",
    "options": [
      "When the image must not be optimized at all",
      "When only one fixed-size bitmap exists",
      "When art direction is needed, because NuxtPicture can serve different crops or images through picture sources for viewport conditions",
      "When the image is referenced from server/api handlers"
    ],
    "correctIndex": 2,
    "explanation": "NuxtImg renders a single responsive image element. NuxtPicture emits a picture element with multiple sources, so different crops can be served to narrow and wide viewports.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "A global stylesheet registered in nuxt.config ends in .scss but its Sass features do not compile. What is missing in a typical Vite-based Nuxt setup?",
    "options": [
      "The Sass preprocessor package must be installed so Vite can process .scss files",
      "The file must be moved into server/assets",
      "Sass is enabled by adding the file to routeRules",
      "The stylesheet must be imported from a plugin instead"
    ],
    "correctIndex": 0,
    "explanation": "Vite delegates .scss handling to the sass package when it is present. Without that dependency the file is not processed as Sass, even though Nuxt includes it in the css array.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What changed about the default location of application code in Nuxt 4 compared with a Nuxt 3 project root?",
    "options": [
      "All app code still lives at the repository root and app/ is only for assets",
      "The default source directory is app/, while server/ and public/ remain at the top level of the project",
      "Pages, components and composables must all be placed inside server/",
      "Nuxt 4 requires every file to live under src/ instead"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 defaults srcDir to app/, so pages, layouts, components and composables live there. server/ for Nitro and public/ for static assets stay at the project root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "runtimeConfig.public.api has a nested baseUrl value. Which environment variable overrides it at runtime?",
    "options": [
      "NUXT_PUBLIC_API.BUEL_URL with a dot in the name",
      "PUBLIC_API_BASEURL",
      "NUXT_API_BASEURL only, because nested keys cannot be overridden",
      "NUXT_PUBLIC_API_BASEURL, formed by uppercasing the nested runtimeConfig path after the NUXT_ prefix"
    ],
    "correctIndex": 3,
    "explanation": "Environment overrides mirror the runtimeConfig path: the NUXT_ prefix is followed by PUBLIC and then each nested key in uppercase, joined with underscores. Different deployments can therefore change nested public values without a rebuild.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Why run nuxi prepare in CI before a standalone typecheck job?",
    "options": [
      "It builds the production server into .output",
      "It installs the Sass and PostCSS packages",
      "It generates the .nuxt types and tsconfig that the project tsconfig extends, so typechecking can resolve Nuxt types without starting a dev server",
      "It prerenders every route in routeRules"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare generates the .nuxt folder including the tsconfig and type declarations other files extend. A CI typecheck step needs those generated files to exist first.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "How does wrapping debug UI in DevOnly differ from checking import.meta.dev inside a component?",
    "options": [
      "DevOnly removes its subtree from production rendering and output, while a hand-written flag still has to be managed by every component that uses it",
      "DevOnly is only a visual style applied in development browsers",
      "import.meta.dev checks run on the production server to log errors",
      "Both statements are identical because Nuxt replaces one with the other automatically"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly is a built-in guard Nuxt understands at build time, so the wrapped content is excluded from production. Manual flags scatter the same decision across components and are easy to forget in a nested child.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What is the main SEO trade-off of setting ssr: false for a public marketing page?",
    "options": [
      "The initial HTML is mainly an application shell, so meaningful content appears only after JavaScript executes",
      "Search engines receive a static HTML file with all content already rendered",
      "Meta tags are duplicated on every route",
      "The page can no longer be deployed to a CDN"
    ],
    "correctIndex": 0,
    "explanation": "With SSR disabled the server sends a shell and the browser builds the page. Crawlers that rely on the first response see little content, which weakens indexing and social previews for public pages.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "When is blocking page rendering on await useAsyncData preferable to a lazy variant?",
    "options": [
      "Whenever the data is only used for an analytics chart after interaction",
      "When rendering must not wait for any request under any circumstances",
      "When the handler should run only in the browser",
      "When the fetched data must be present in the first HTML for SEO, sharing previews or first paint"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting a universal fetch in setup holds rendering until the data resolves, so the server HTML already contains it. Lazy variants render first and fill data in later, which suits secondary content.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "What does definePageMeta({ alias: \"/home\" }) on the index page accomplish?",
    "options": [
      "It redirects /home to / and changes the visible URL",
      "It disables the index route and replaces it with /home",
      "It registers /home as an alternate path that renders the same page component without a redirect",
      "It creates a second copy of the page file in app/pages"
    ],
    "correctIndex": 2,
    "explanation": "An alias is an additional route path pointing at the same page record. The address bar keeps /home, and no extra page file or redirect rule is needed for the alternate spelling.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "A root component renders <NuxtLayout name=\"bare\"> while a page sets layout: \"docs\" in definePageMeta. Which layout wins?",
    "options": [
      "The explicit name prop on NuxtLayout, because it overrides the layout selected by page meta",
      "The page meta layout, because page meta always outranks template props",
      "Neither, because mixing the two mechanisms is an error",
      "The default layout, because both selectors are ignored together"
    ],
    "correctIndex": 0,
    "explanation": "NuxtLayout chooses the layout from its name prop when one is given. Page meta supplies the layout only when the component does not name one explicitly.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Why should app/error.vue avoid reusing the default layout that may have caused the failure?",
    "options": [
      "Nuxt forbids any markup in error pages",
      "Layouts are always rendered twice inside error pages",
      "The error page is rendered inside the layout automatically",
      "The error page replaces the whole app tree without a layout, so deliberately nesting a suspect layout risks repeating the failure"
    ],
    "correctIndex": 3,
    "explanation": "A fatal error shows the top-level error component instead of the normal layout and page. Keeping that template self-contained avoids re-entering the code path that just failed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "In app/pages/ferries/[id].vue, a visitor opens /ferries/07. What type and value does route.params.id have?",
    "options": [
      "The number 7, because dynamic segments are parsed as integers",
      "Undefined, because leading zeros invalidate the segment",
      "An array containing the string \"07\"",
      "The string \"07\", because route params are always strings and must be parsed by the page if a number is needed"
    ],
    "correctIndex": 3,
    "explanation": "Vue Router exposes captured segments as strings. Code that needs a numeric identifier should convert the string itself rather than assuming the router coerced it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What does calling the refresh function returned by useAsyncData do when a payload value already exists?",
    "options": [
      "It deletes the route and navigates to the same page",
      "It only works before the first fetch has completed",
      "It re-executes the handler and updates the data and status refs even though a cached value was available",
      "It writes the current value into a cookie for reloads"
    ],
    "correctIndex": 2,
    "explanation": "refresh deliberately bypasses the cached result and runs the fetcher again. It is the explicit way to force fresh data after a mutation or when the underlying source changed.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What are the useFetch onRequest and onResponse options for?",
    "options": [
      "They register callbacks that run around the request so headers can be added and responses inspected before the result is stored",
      "They run only during the production build",
      "They replace the page component during SSR",
      "They are names for the server and client output folders"
    ],
    "correctIndex": 0,
    "explanation": "onRequest runs before dispatch, where headers or query values can be adjusted. onResponse runs when the response arrives, before transform and assignment, so status or headers can be checked centrally.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Why does useState not leak values between two concurrent SSR requests handled by the same server process?",
    "options": [
      "useState values are stored in cookies shared by all visitors",
      "Each request gets its own Nuxt app and payload instance, so state created for one request is not visible to another",
      "Nuxt serializes all state to disk between requests",
      "useState keys are deleted whenever a second request arrives"
    ],
    "correctIndex": 1,
    "explanation": "Universal rendering creates a fresh app instance per request. useState registers values on that instance and its payload, keeping concurrent requests isolated from each other.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "With @pinia/nuxt installed, how does store state created during SSR reach the browser?",
    "options": [
      "The browser re-runs every store action on load",
      "State is written to localStorage by the server",
      "Pinia stores are converted into CSS custom properties",
      "The module serializes store state into the payload so the client store is rehydrated with the server values"
    ],
    "correctIndex": 3,
    "explanation": "The Nuxt Pinia integration transfers store state through the payload like other universal state. The client hydrates its stores from that snapshot instead of refetching everything on mount.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "For server/api/boats/[id].get.ts, which helpers read the id segment and a ?units=km query value?",
    "options": [
      "readBody for the id and getHeader for units",
      "getCookie for both values",
      "getRouterParam(event, \"id\") for the segment and getQuery(event) for the query string",
      "useRoute().params works inside Nitro handlers without the event"
    ],
    "correctIndex": 2,
    "explanation": "Nitro handlers receive the H3 event object. Dynamic filename segments are router params, while the query string is parsed separately with getQuery.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Which Nitro helper adds another value to a multi-value response header without replacing the values already set?",
    "options": [
      "setResponseStatus",
      "appendHeader",
      "getRouterParam",
      "readBody"
    ],
    "correctIndex": 1,
    "explanation": "appendHeader adds a value alongside existing ones, which is what headers such as Set-Cookie or Cache-Control with several entries need. Setting the same header again would replace the earlier value.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What does readValidatedBody with a Zod schema add over a manual readBody followed by typeof checks in a Nitro handler?",
    "options": [
      "It renders a Vue form for the missing fields",
      "It stores the body in useState for the client",
      "It skips parsing and returns the raw stream",
      "It parses and validates the body against the schema, producing a validation error request failure before the handler continues with invalid data"
    ],
    "correctIndex": 3,
    "explanation": "Validated body helpers combine parsing, schema checking and a consistent 400-style failure in one step. The handler then works with data that already satisfies the schema instead of re-checking every field by hand.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "When submitting a FormData object with $fetch, why should the caller not set a Content-Type header manually?",
    "options": [
      "$fetch rejects every body that has headers attached",
      "FormData bodies can only be sent by native form elements",
      "The runtime must generate the multipart Content-Type including its boundary parameter, which a manual value would omit or corrupt",
      "Server handlers cannot read multipart bodies sent by $fetch"
    ],
    "correctIndex": 2,
    "explanation": "Multipart requests need a boundary that matches the body separators. The fetch implementation creates that boundary and header together, so overriding Content-Type by hand breaks parsing on the server.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What does a titleTemplate such as '%s | Ferry Tales' in useHead produce for a page titled 'Timetables'?",
    "options": [
      "The document title \"Timetables | Ferry Tales\"",
      "A literal title containing the text %s unchanged",
      "Two title elements, one for each segment",
      "No title, because templates disable the page title"
    ],
    "correctIndex": 0,
    "explanation": "titleTemplate wraps the page title by replacing its placeholder. Pages keep supplying the short title while the template adds the shared site suffix consistently.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "A developer suspects stale data after navigation. Which Nuxt DevTools view inspects the serialized payload keys for the current route?",
    "options": [
      "The Modules tab configuration list",
      "The Payload view showing the data Nuxt serialized for hydration and navigation",
      "The server routes file list",
      "The CSS source-order panel"
    ],
    "correctIndex": 1,
    "explanation": "The payload holds async data keyed by the composables that fetched it. Inspecting those keys shows whether navigation reused a cached entry or fetched a fresh one.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does registerEndpoint from @nuxt/test-utils let a unit test do?",
    "options": [
      "Deploy a new API route to production",
      "Generate an OpenAPI schema from handlers",
      "Replace a page component during SSR",
      "Stub a server endpoint so code under test receives controlled responses without a real Nitro server"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint installs a fake handler for a URL inside the test Nuxt environment. Components and composables can then exercise their fetching logic against deterministic responses.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What does useSwitchLocalePath from @nuxtjs/i18n return?",
    "options": [
      "The translated text for the current route name",
      "A promise that changes the active language immediately",
      "The localized path for the current route in another locale, suitable for a link href",
      "The list of cookie names used by the session"
    ],
    "correctIndex": 2,
    "explanation": "useSwitchLocalePath builds the URL the current page would have in a chosen locale without navigating. Rendering it as a link href lets the browser perform the switch as a normal navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Why map an internal failure to a generic statusMessage in createError while logging the detailed error on the server?",
    "options": [
      "Generic messages are shown to every visitor, so internal details such as stack traces and query text stay server-side instead of leaking to clients",
      "createError automatically deletes the failing database row",
      "Detailed messages make the HTTP status code larger",
      "Logging prevents Nuxt from sending any response"
    ],
    "correctIndex": 0,
    "explanation": "The statusMessage is part of the client-visible error response. Keeping it generic and logging specifics server-side gives users a safe message while preserving diagnosability in server logs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What prefetching does a NuxtLink perform for a visible in-app link in a production build?",
    "options": [
      "It uploads the page HTML to the server immediately",
      "It prefetches the target route resources so a later click navigates faster",
      "It disables JavaScript for the target route",
      "It renders the target page hidden inside the current page"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLink watches for links entering the viewport and preloads the route payload and lazy chunks. A subsequent click then shows the destination with less waiting.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "When is SPA mode with ssr: false a reasonable choice despite its SEO cost?",
    "options": [
      "For a public blog that depends on search indexing",
      "For pages whose only value is a social-media preview card",
      "For a prerendered landing page served from a CDN",
      "For an authenticated internal dashboard where content is private and crawlers never see it anyway"
    ],
    "correctIndex": 3,
    "explanation": "SPA mode trades server-rendered first HTML for a simpler client-only deployment. Behind a login, where every view requires JavaScript and authentication anyway, the SEO loss is usually irrelevant.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\n// layers/base/pages/help.vue renders <h1>Base help</h1>\n// app/pages/help.vue renders <h1>Project help</h1>\n```\n\nA visitor opens /help. Which heading is rendered?",
    "options": [
      "Base help, because inherited layers always win over the project",
      "An error, because the same page path exists twice",
      "Project help, because the consuming project layer has priority over files inherited from a layer",
      "Both headings merged into one page"
    ],
    "correctIndex": 2,
    "explanation": "Layers supply default files, but the top-level project shadows a layer file at the same path. The project page therefore replaces the base layer page for /help.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { '/old-pricing': { redirect: { to: '/pricing', statusCode: 301 } } }\n})\n```\n\nA browser requests GET /old-pricing. What response does it receive?",
    "options": [
      "A 301 redirect to /pricing",
      "The pricing page HTML with a 200 status and the old URL preserved",
      "A 404 because routeRules only applies to prerendered routes",
      "A server/api JSON body describing the redirect"
    ],
    "correctIndex": 0,
    "explanation": "routeRules redirects are answered by the server before page rendering. The statusCode 301 makes it a permanent redirect to the target path.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-config",
      "dynamic-routes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASEURL=https://ferries.example\n\n// nuxt.config.ts (excerpt)\nruntimeConfig: { public: { api: { baseUrl: '/local' } } }\n```\n\nWhat does useRuntimeConfig().public.api.baseUrl return at runtime?",
    "options": [
      "\"/local\", because nested values ignore environment variables",
      "undefined, because the variable name does not match the nested key",
      "\"ferries.example\" without the scheme",
      "\"https://ferries.example\", because the NUXT_PUBLIC_API_BASEURL override maps to public.api.baseUrl"
    ],
    "correctIndex": 3,
    "explanation": "Each nested runtimeConfig key becomes an uppercase underscore segment after the NUXT_ prefix. PUBLIC_API_BASEURL therefore overrides public.api.baseUrl per deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\n// server/api/session.post.ts sets a cookie with sameSite: 'lax'.\n// A cross-site form then POSTs to /api/session (credentials included).\n```\n\nWhat does the handler read from its session cookie on that cross-site POST?",
    "options": [
      "The session value, because lax sends cookies on every cross-site request",
      "No session value, because a lax cookie is generally withheld from cross-site POST requests",
      "An encrypted copy it must decrypt with the SSL flag",
      "The value of every cookie stored in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Lax cookies travel with same-site requests and top-level cross-site GET navigations, but a cross-site POST normally goes without them. The handler therefore sees no such cookie on this request.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({ brand: { name: 'Ferry Tales' } })\n\n// app/pages/index.vue\nconst brand = useAppConfig().brand.name\n```\n\nWhat is brand in the page?",
    "options": [
      "undefined, because app.config is only usable inside CSS",
      "\"Ferry Tales\" only if an environment variable overrides it at runtime",
      "\"Ferry Tales\", read from the build-time app config through useAppConfig",
      "A function that fetches the brand name from /api"
    ],
    "correctIndex": 2,
    "explanation": "app.config.ts defines app-level settings resolved with the build. useAppConfig exposes the merged values to components on server and client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly>\n    <MapWidget />\n    <template #fallback><p>Loading map...</p></template>\n  </ClientOnly>\n</template>\n```\n\nWhat does the initial SSR HTML contain for this section?",
    "options": [
      "The fallback text \"Loading map...\", replaced by MapWidget after client mount",
      "The fully rendered MapWidget markup from the server",
      "A hydration error because fallback slots are unsupported",
      "Only a comment marking where the map would have been"
    ],
    "correctIndex": 0,
    "explanation": "ClientOnly does not render its default slot on the server. The fallback slot fills that place in the SSR HTML until the browser mounts the real component.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\n// app/pages/index.vue\n<script setup>\ndefinePageMeta({ alias: '/welcome' })\n</script>\n```\n\nA visitor navigates to /welcome. What happens?",
    "options": [
      "Nuxt returns a 301 redirect to /",
      "Nuxt returns a 404 because no welcome.vue file exists",
      "A second copy of the page is generated at build time",
      "The index page renders at /welcome with no redirect, because the alias registers an alternate path for the same page"
    ],
    "correctIndex": 3,
    "explanation": "Page aliases add extra paths to the same route record. /welcome renders the index component while the browser URL stays /welcome.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template><NuxtLayout name=\"bare\"><NuxtPage /></NuxtLayout></template>\n\n// app/pages/docs.vue\ndefinePageMeta({ layout: 'docs' })\n```\n\nWhich layout wraps the docs page?",
    "options": [
      "The docs layout, because page meta always wins",
      "The bare layout, because the explicit name prop on NuxtLayout overrides the page meta choice",
      "Neither layout, because combining both selectors is an error",
      "The default layout, because both selectors cancel out"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout uses its name prop when one is supplied. Page meta only selects the layout when the component does not name one explicitly.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data, refresh } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n\n// after an admin edits times via POST /api/times, a button calls refresh()\n```\n\nWhat happens to data when the button is clicked?",
    "options": [
      "Nothing, because refresh only works before the first request",
      "data is cleared and stays empty until a full reload",
      "The handler runs again and data is updated with the edited times",
      "The page navigates to /api/times in the browser"
    ],
    "correctIndex": 2,
    "explanation": "refresh re-executes the async handler regardless of the cached payload. After the mutation, calling it replaces data with the fresh response.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\n// app/pages/account.vue\nconst { data } = await useFetch('/api/account', {\n  onResponse({ response }) {\n    if (response.status === 401) navigateTo('/login')\n  }\n})\n```\n\nThe API answers 401. What happens?",
    "options": [
      "The onResponse hook sends the browser to /login",
      "The 401 is silently swallowed and data keeps the previous value",
      "Nuxt renders the account page with an empty cart badge",
      "The server restarts because an unhandled status was received"
    ],
    "correctIndex": 0,
    "explanation": "onResponse runs after the response arrives and before the result is stored. Its navigation therefore takes over from the failed account request.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\n// app/pages/visit.vue\nconst visits = useState('visits', () => 0)\nvisits.value++\n<template><p>Visits this request: {{ visits }}</p></template>\n```\n\nTwo separate fresh SSR requests arrive. What number does each response show?",
    "options": [
      "The first shows 1 and the second shows 2, because useState persists on the server process",
      "Both show 0, because increments are discarded during SSR",
      "Both show a random number, because state is initialized per component",
      "Each shows 1, because every SSR request gets its own app and payload instance"
    ],
    "correctIndex": 3,
    "explanation": "useState lives on the per-request Nuxt instance and payload. A fresh request re-initializes it, so the increment ends at 1 again instead of accumulating across visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\n// @pinia/nuxt is installed. A store action runs during SSR and sets cart.count to 3.\n// A component reads useCartStore().count after hydration.\n```\n\nWhat value does the client component read?",
    "options": [
      "0, because Pinia state is never transferred to the client",
      "3, because the module serializes store state into the payload and the client store hydrates from it",
      "undefined, unless the component refetches the cart itself",
      "A random value, because each store instance diverges"
    ],
    "correctIndex": 1,
    "explanation": "The Pinia Nuxt module includes store state in the universal payload. The browser store rehydrates from that snapshot, matching the server-rendered count.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\n// server/api/boats/[id].get.ts\nexport default defineEventHandler((event) => {\n  return { id: getRouterParam(event, 'id'), units: getQuery(event).units }\n})\n```\n\nA client requests GET /api/boats/07?units=km. What JSON is returned?",
    "options": [
      "{ \"id\": 7, \"units\": \"km\" } with a numeric id",
      "{ \"id\": \"07\" } with the query ignored",
      "{ \"id\": \"07\", \"units\": \"km\" } with both values as strings",
      "{ \"id\": \"km\", \"units\": \"07\" } with the values swapped"
    ],
    "correctIndex": 2,
    "explanation": "Router params and query values are both strings. getRouterParam reads the [id] segment and getQuery parses units from the query string.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\n// server/api/regions.get.ts\nexport default defineEventHandler((event) => {\n  appendHeader(event, 'X-Region', 'eu')\n  appendHeader(event, 'X-Region', 'us')\n  return { ok: true }\n})\n```\n\nWhat do the response headers contain for X-Region?",
    "options": [
      "Both eu and us values, because appendHeader adds without replacing",
      "Only us, because the second call replaces the first",
      "Only eu, because the first call locks the header",
      "No X-Region header, because appendHeader is a request helper"
    ],
    "correctIndex": 0,
    "explanation": "appendHeader adds a value next to existing ones instead of overwriting them. Multi-value headers such as this custom region list therefore reach the client complete.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\n// server/api/bookings.post.ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// handler then calls readValidatedBody(event, schema)\n// and only afterwards creates the booking\n```\n\nPOST { \"email\": \"not-an-email\", \"seats\": 2 } arrives. What happens?",
    "options": [
      "A booking is created with the invalid email stored",
      "The handler receives the raw string and parses the JSON itself",
      "Nuxt redirects the browser to the bookings page with an error query",
      "Validation fails with an error response and the booking is never created"
    ],
    "correctIndex": 3,
    "explanation": "readValidatedBody checks the parsed body against the schema before the handler continues. An invalid email fails validation, so the creation code after it is not reached.",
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
    "question": "```\n// app/pages/upload.vue\nconst formData = new FormData()\nformData.append('ticket', fileInput.files[0])\nawait $fetch('/api/tickets', { method: 'POST', body: formData })\n\n// server/api/tickets.post.ts reads multipart form data\n```\n\nWhat does the server receive?",
    "options": [
      "An empty body, because $fetch cannot send files",
      "A multipart body with the ticket file field, with the boundary generated by the fetch runtime",
      "A JSON string of the file bytes, because FormData is serialized as JSON",
      "Only the filename, because file contents are stripped by $fetch"
    ],
    "correctIndex": 1,
    "explanation": "Passing a FormData body lets the fetch implementation serialize the fields and generate the matching multipart Content-Type. The Nitro handler can then read the file field from the parsed parts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\n// app/pages/timetables.vue\nuseHead({ title: 'Timetables', titleTemplate: '%s | Ferry Tales' })\n```\n\nWhat document title does the browser tab show?",
    "options": [
      "\"%s | Ferry Tales\" with the placeholder left visible",
      "No title element, because templates suppress the page title",
      "\"Timetables | Ferry Tales\"",
      "\"Timetables\" followed by a second title element with the template"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate substitutes the page title into its placeholder. The tab therefore shows the page title followed by the shared site suffix.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n```\n\nA developer opens Nuxt DevTools while debugging this page. Which payload key holds the fetched times?",
    "options": [
      "\"ferry-times\", the stable key passed as the first argument to useAsyncData",
      "\"/api/times\", because payload keys are request URLs",
      "\"data\", because every fetch is stored under the returned ref name",
      "No key exists, because payload data is not inspectable"
    ],
    "correctIndex": 0,
    "explanation": "The first useAsyncData argument is the payload key shared by server and client. DevTools lists that key with its serialized value for the current route.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\n// tests/ferries.spec.ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// the component under test calls useFetch('/api/ferries')\n```\n\nWhat data does the component receive in the test?",
    "options": [
      "A connection error, because no server/api/ferries handler exists in the project",
      "An empty array, because registered endpoints return no body",
      "The real production ferry list fetched over the network",
      "[{ id: 1, name: \"MV Aurora\" }] from the registered stub endpoint"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint installs a fake handler for the URL in the test environment. The component fetching that URL receives the stub response without a real server.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\n// nuxt.config i18n: { locales: ['en', 'fr'], defaultLocale: 'en', strategy: 'prefix' }\n// current route is /en/about\nconst frPath = useSwitchLocalePath('fr')\n```\n\nWhat is frPath?",
    "options": [
      "\"/about\", because switching locale removes the prefix",
      "\"/fr/about\", the same route expressed with the fr prefix",
      "The translated word for \"about\" in French",
      "A promise that navigates to the French page immediately"
    ],
    "correctIndex": 1,
    "explanation": "useSwitchLocalePath builds the current route path for another locale and returns it as a string. With the prefix strategy the French path carries the /fr prefix.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\n// server/api/times.get.ts\ntry { return await readTimesFromDb() }\ncatch (e) {\n  console.error(e)\n  throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' })\n}\n```\n\nThe database query fails. What does the client see?",
    "options": [
      "The full database error including the SQL text",
      "A blank 200 response with an empty body",
      "A 500 whose message is \"Timetables unavailable\", while the detail stays in the server log",
      "A redirect to the error page component file path"
    ],
    "correctIndex": 2,
    "explanation": "createError sends the configured status and generic message to the client. The caught exception is logged on the server instead of being exposed in the response.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\n// app/pages/index.vue (production build)\n<NuxtLink to=\"/pricing\">See pricing</NuxtLink>\n```\n\nThe link scrolls into view but nobody clicks it. What does NuxtLink do?",
    "options": [
      "It prefetches the pricing route resources so a later click navigates faster",
      "It renders the pricing page hidden inside the index page",
      "It disables the pricing route until the link is clicked",
      "It uploads a copy of the index HTML to the server"
    ],
    "correctIndex": 0,
    "explanation": "Visible NuxtLinks trigger prefetching of the destination route in production. The pricing chunks and payload are ready before the click happens.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false })\n\n// app/pages/admin.vue is an authenticated dashboard\n```\n\nA browser requests /admin directly. What does the first HTML response contain?",
    "options": [
      "The fully rendered dashboard table from the server",
      "A 404, because admin routes need server rendering",
      "The session cookie value embedded in the HTML",
      "An application shell only, with the dashboard rendered after JavaScript and authentication run in the browser"
    ],
    "correctIndex": 3,
    "explanation": "With SSR disabled Nuxt serves a shell for every route and the client builds the view. The dashboard appears only after the bundle loads and the user is authenticated there.",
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
    "question": "```\n// app/composables/useViewportWidth.ts\nexport function useViewportWidth() {\n  const width = ref(0)\n  onMounted(() => { width.value = window.innerWidth })\n  return width\n}\n```\n\nUsed on an SSR page, when does width first hold the real viewport width?",
    "options": [
      "During the initial server render",
      "After mount in the browser, leaving the SSR value at 0",
      "At build time, when Nuxt measures the deploy machine screen",
      "Never, because window is unavailable in composables"
    ],
    "correctIndex": 1,
    "explanation": "The onMounted callback runs only in the browser, where window exists. SSR keeps the initial 0 and the client updates the ref after mount.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\n// server/middleware/request-id.ts\nexport default defineEventHandler((event) => {\n  event.context.requestId = 'r-42'\n  appendHeader(event, 'X-Request-Id', 'r-42')\n})\n\n// server/api/echo.get.ts returns { id: event.context.requestId }\n```\n\nWhat does GET /api/echo return, and which header is present?",
    "options": [
      "{ \"id\": null } and no X-Request-Id header",
      "{ \"id\": \"r-42\" } with the header missing because middleware runs later",
      "{ \"id\": \"r-42\" } with an X-Request-Id: r-42 response header",
      "A 404, because server middleware cannot share state with handlers"
    ],
    "correctIndex": 2,
    "explanation": "Server middleware runs before API handlers with the same event object. Values stored on event.context and headers it appends are therefore visible to the handler and the client.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\n// layers/base/nuxt.config.ts sets app.head.title to 'Base App'\n// nuxt.config.ts (project) sets extends: ['./layers/base'] and app.head.title to 'Harbor App'\n```\n\nWhat title does the resolved config use?",
    "options": [
      "\"Base App\", because extended layers override the project",
      "An error, because title is defined in two configs",
      "Both titles joined with a separator",
      "\"Harbor App\", because project config values win over inherited layer values"
    ],
    "correctIndex": 3,
    "explanation": "Layer configs supply defaults that the consuming project overrides. A scalar such as app.head.title defined in the project replaces the inherited value.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\n// modules/toast/index.ts\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n// the runtime plugin provides { toast }\n\n// app/pages/index.vue\nconst { $toast } = useNuxtApp()\n```\n\nWhat is $toast in the page?",
    "options": [
      "The toast helper provided by the plugin the module registered",
      "undefined, because modules cannot register plugins",
      "A CSS class generated from the module name",
      "The module options object passed to defineNuxtModule config"
    ],
    "correctIndex": 0,
    "explanation": "Local modules run their setup during Nuxt initialization and can register runtime plugins with addPlugin. The provided value is then available through useNuxtApp like any other plugin service.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\n// app/pages/ferry.vue\n<NuxtPicture src=\"/ferry.jpg\" width=\"1200\" height=\"800\">\n  <source media=\"(max-width: 600px)\" srcset=\"/ferry-mobile.jpg\" />\n</NuxtPicture>\n```\n\nA phone viewport 390px wide loads the page. Which image source is selected?",
    "options": [
      "The 1200px desktop ferry shot, because width always wins",
      "/ferry-mobile.jpg, because its media condition matches the narrow viewport",
      "No image, because picture sources with NuxtPicture are unsupported",
      "A blurred placeholder only, until the user taps the image"
    ],
    "correctIndex": 1,
    "explanation": "NuxtPicture emits a picture element whose sources are evaluated by the browser. The max-width 600px source matches a 390px viewport, so the mobile image is chosen.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nmodules: ['@nuxt/fonts']\n// app/assets/css/main.css\nbody { font-family: 'Inter', sans-serif; }\n```\n\nWhat does the fonts module do for Inter in this setup?",
    "options": [
      "It replaces the font-family declaration with a system font",
      "It downloads Inter at runtime from a public CDN link in the HTML",
      "It self-hosts and optimizes the Inter font files so the declared family resolves to served font assets",
      "It fails the build because Inter must be listed in routeRules"
    ],
    "correctIndex": 2,
    "explanation": "The fonts module resolves font families used by the app, self-hosts the files and adds the generated font-face rules. The CSS declaration then loads the optimized Inter assets.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\n// nuxt.config.ts css: ['~/assets/scss/main.scss']  (sass package installed)\n// main.scss contains a nested rule: .card { .title { color: navy; } }\n```\n\nWhat CSS reaches the browser for the title inside a card?",
    "options": [
      "The raw nested SCSS text, sent uncompiled",
      "No CSS, because scss files cannot be registered globally",
      "Only the .card rule, with nested rules dropped",
      "A flattened rule equivalent to .card .title { color: navy; }"
    ],
    "correctIndex": 3,
    "explanation": "Vite processes .scss through the Sass preprocessor when the sass package is present. Nesting is compiled away, producing the flat descendant selector the browser understands.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\n// nuxt.config.ts i18n: { lazy: true, langDir: 'locales', locales: ['en', 'fr'] }\n```\n\nUsers switch from English to French. When is locales/fr.json loaded?",
    "options": [
      "When French is activated, because lazy loading fetches the French messages on demand",
      "At build time only, merged into every page HTML",
      "Never, because lazy mode disables French",
      "On every keystroke in every input field"
    ],
    "correctIndex": 0,
    "explanation": "With lazy: true the i18n module loads locale files when a locale is first needed instead of bundling all messages upfront. Switching to French triggers the fetch of the French file.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { preset: 'vercel' }\n\n// terminal\nnpx nuxi build\n```\n\nWhat does the build primarily produce?",
    "options": [
      "A single static HTML file with no server functions",
      "Output adapted for the Vercel platform, including its serverless function form for Nitro handlers",
      "A Docker image pushed to a registry",
      "Only the client bundle in dist with no .output folder"
    ],
    "correctIndex": 1,
    "explanation": "The vercel preset shapes Nitro output for that platform runtime. Handlers are packaged as platform functions while prerendered assets are emitted alongside.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { failOnError: true, routes: ['/times'] } }\n// /times throws while rendering\n\n// terminal\nnpx nuxi build\n```\n\nWhat is the build result?",
    "options": [
      "The build succeeds and /times is silently skipped",
      "The build succeeds with an empty /times.html file",
      "The build fails because a prerendered route errored with failOnError enabled",
      "Nuxt serves the error page as /times with a 200 status"
    ],
    "correctIndex": 2,
    "explanation": "failOnError promotes prerender failures to build failures. CI therefore stops instead of deploying a build that contains a broken prerendered page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\n// app/middleware/auth.global.ts redirects unauthenticated visitors to /login\n// no session cookie is present\n```\n\nA browser makes its very first request to /dashboard. What happens?",
    "options": [
      "The dashboard renders and the middleware runs after mount as a warning",
      "The dashboard HTML is sent and then replaced by a client redirect",
      "The request hangs because middleware cannot run during SSR",
      "The visitor is redirected to /login before the dashboard page renders"
    ],
    "correctIndex": 3,
    "explanation": "Global middleware also guards the initial navigation, including the SSR request. Without a session it redirects before the protected page component renders.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\n// app/layouts/default.vue throws a fatal createError during render\n// app/error.vue renders <h1>Harbor went quiet</h1> with the error status\n```\n\nWhat does the visitor see?",
    "options": [
      "The custom error page heading with the error status, instead of the broken layout and page",
      "The default layout with an empty page area where docs used to be",
      "A raw JSON error object as the whole page",
      "The homepage rendered silently with status 200"
    ],
    "correctIndex": 0,
    "explanation": "A fatal error replaces the whole app rendering with the top-level error component. The custom error.vue content is shown rather than retrying the failing layout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\n// app/pages/region.vue\nconst region = useCookie('region', { default: () => 'eu' })\n```\n\nNo region cookie exists yet and the page is server-rendered in production over HTTPS. What is true?",
    "options": [
      "region is null on the server and the cookie is never written",
      "region reads \"eu\" from the default and a region cookie is written with the SSR response",
      "SSR fails because useCookie defaults are client-only",
      "region reads the value from localStorage during SSR"
    ],
    "correctIndex": 1,
    "explanation": "useCookie applies its default when no cookie arrives and persists the value by setting the cookie on the response. Server and client therefore agree on the starting region.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\n// app/components/TimesSummary.vue and app/pages/times.vue each call\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n// the handler increments a server-side counter each time it runs\n```\n\nHow many times does the /api/times handler run for one SSR page load?",
    "options": [
      "Twice, once per component that calls useAsyncData",
      "Zero times, because the payload is built at build time",
      "Once, because both calls share the same payload key and deduplicate the fetch",
      "Once per cookie the visitor sends"
    ],
    "correctIndex": 2,
    "explanation": "Calls with the same key share one payload entry. The second call reuses the in-flight or completed result instead of issuing another request.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "composables"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\n// app/pages/boats.vue\nconst { data } = await useFetch('/api/boats', {\n  pick: ['name'],\n  transform: (boats) => boats.map((b) => b.name.toUpperCase())\n})\n```\n\nThe API returns [{ name: 'aurora', seats: 40 }]. What is data?",
    "options": [
      "The full object { name: \"aurora\", seats: 40 } unchanged",
      "undefined, because pick and transform cancel each other",
      "[40], because pick keeps only numeric fields",
      "[\"AURORA\"], because transform maps the picked name list to uppercase strings"
    ],
    "correctIndex": 3,
    "explanation": "pick narrows the response to the listed keys before transform runs. Mapping those names to uppercase yields a string array as the stored data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\n// app/pages/boat.vue\ntry { await $fetch('/api/boats/missing') }\ncatch (e) { console.log(e.statusCode) }\n```\n\nThe handler answers 404 with statusMessage 'No such boat'. What is logged?",
    "options": [
      "404, because $fetch throws a FetchError carrying the response status",
      "200, because $fetch resolves on every HTTP status",
      "undefined, because $fetch errors have no status property",
      "The boat name \"missing\", because the URL segment becomes the status"
    ],
    "correctIndex": 0,
    "explanation": "$fetch rejects on 4xx and 5xx responses with an error object that exposes statusCode and the server message. Catch blocks can branch on that status.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\n// app/middleware/guest-guard.ts (global)\nif (!loggedIn) return navigateTo('/login', { replace: true })\n```\n\nAn unauthenticated visit to /account redirects. What happens to browser history?",
    "options": [
      "The /account entry stays, so Back returns to the guard and loops",
      "The redirect replaces the current history entry, so Back does not land on the guarded URL that never rendered",
      "History is cleared for the whole tab",
      "A new tab is opened for /login"
    ],
    "correctIndex": 1,
    "explanation": "replace: true swaps the current history entry instead of pushing a new one. The guarded URL that redirected away is not left as the entry Back would return to.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\n// app/pages/ferries/[id].vue\nconst next = computed(() => Number(useRoute().params.id) + 1)\n```\n\nVisiting /ferries/07, what does next.value evaluate to?",
    "options": [
      "\"071\", because string concatenation adds the digit",
      "NaN, because route params cannot be converted",
      "8, because Number(\"07\") is 7 and the computed adds one",
      "undefined, because id is absent for two-digit segments"
    ],
    "correctIndex": 2,
    "explanation": "The param arrives as the string \"07\". Converting it with Number yields 7, so the computed next identifier is the number 8.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\n// app/nuxt.d.ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { siteName: string }\n}\n\n// a component reads useRuntimeConfig().public.siteName\n```\n\nWhat does the augmentation change?",
    "options": [
      "It creates the siteName value at runtime from the declaration",
      "It writes siteName into every response cookie",
      "It removes siteName from the production payload",
      "TypeScript knows siteName is a string, while the runtime value still comes from config or environment variables"
    ],
    "correctIndex": 3,
    "explanation": "Module augmentation is a compile-time declaration for the editor and typechecker. It does not supply a value; the actual string still comes from runtimeConfig or its environment override.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\n// nuxt.config.ts imports: { dirs: ['app/utils/format'] }\n// app/utils/format/price.ts exports function formatPrice(cents)\n\n// app/pages/cart.vue calls formatPrice(1299) with no import statement\n```\n\nWhat happens?",
    "options": [
      "formatPrice resolves through auto-import scanning of the registered directory and returns the formatted price",
      "The call fails because utils must always be imported explicitly",
      "Nuxt treats formatPrice as a route and navigates to it",
      "The function is only available inside server handlers"
    ],
    "correctIndex": 0,
    "explanation": "Registering a directory in imports.dirs makes Nuxt scan its exports like the default composables folders. The cart page can call formatPrice without an import.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<DevOnly><DeepDebugPanel /></DevOnly>\n```\n\nThe app is built for production. What happens to DeepDebugPanel?",
    "options": [
      "It renders only for logged-in admins",
      "It is not rendered or shipped in the production build",
      "It renders on the server during SSR but not in the browser",
      "It throws an error because DevOnly is development-only syntax"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly strips its subtree from production output. Debug panels wrapped in it never reach production users or the shipped bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\n// .env\nNUXT_SESSION_SECRET=s3cret-value\n\n// server/api/session.get.ts returns { hasSecret: Boolean(useRuntimeConfig().sessionSecret) }\n\n// nuxt.config runtimeConfig has sessionSecret: '' at the top level\n```\n\nWhat does the client learn from the payload about the secret?",
    "options": [
      "The full secret value, because all runtimeConfig is serialized",
      "The secret truncated to eight characters",
      "Nothing of the value: only the server handler can read it, and the endpoint reports merely that one exists",
      "The secret inside a public key named sessionSecret"
    ],
    "correctIndex": 2,
    "explanation": "Top-level runtimeConfig values are private and excluded from the client payload. The server reads the overridden secret while the browser only receives the boolean the handler chose to return.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ new Date().toISOString() }}</p></template>\n```\n\nThe server renders at 10:00:00.100 and the client hydrates at 10:00:00.250. What happens?",
    "options": [
      "Both renders show the server timestamp forever",
      "SSR is disabled for the route automatically",
      "The server timestamp is written into a cookie for reuse",
      "A hydration mismatch occurs because the text differs, and the client re-renders with its own time"
    ],
    "correctIndex": 3,
    "explanation": "The template generates a different string on each side. Hydration detects the mismatch and re-renders the affected text on the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\n// Prerendered pages /ferries and /pricing use useFetch; payload extraction is enabled.\n// A visitor on /ferries clicks a NuxtLink to /pricing (client-side navigation).\n```\n\nWhat does the client fetch for the pricing data?",
    "options": [
      "The extracted payload file for /pricing instead of re-parsing a full HTML document",
      "The complete /pricing HTML document including all markup",
      "Nothing, because client navigation cannot load prerendered data",
      "A fresh SSR request to the origin server for every key"
    ],
    "correctIndex": 0,
    "explanation": "Payload extraction stores prerendered page data in separate files. Client navigation loads the payload it needs without downloading and parsing the whole page again.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: { '/api/ferries/**': { swr: 60 } }\n// the handler returns the current time\n```\n\nRequests arrive before and after the 60-second window. What caching behavior follows?",
    "options": [
      "Every request runs the handler and no caching occurs",
      "Responses are cached and served stale-while-revalidate around the 60-second freshness window",
      "The route is prerendered once at build and never changes",
      "Requests after 60 seconds receive a 404 until redeploy"
    ],
    "correctIndex": 1,
    "explanation": "swr caches the response for the configured max age. Past that window a stale response can be served while the next generation revalidates in the background.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\n// i18n config: locales en (default) and fr, strategy 'prefix_except_default'\n// The French locale is active. A template renders\n<NuxtLink :to=\"localePath('/about')\">About</NuxtLink>\n```\n\nWhere does the link point?",
    "options": [
      "\"/about\" without any locale prefix",
      "\"/en/about\" in the default locale",
      "\"/fr/about\", the about path localized for the active French locale",
      "\"about\" as a translated string rather than a path"
    ],
    "correctIndex": 2,
    "explanation": "localePath resolves a path for the active locale under the configured strategy. With French active and prefix_except_default, the about page link uses the /fr prefix.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\n// modules/ferry-badge/index.ts\nsetup() { addComponentsDir({ path: resolve('./runtime/components') }) }\n// runtime/components/FerryBadge.vue exists in the module\n\n// app/pages/index.vue uses <FerryBadge /> with no import\n```\n\nWhat happens in the page?",
    "options": [
      "Nuxt fails because module components must be imported from npm packages",
      "FerryBadge renders as unknown-element text in the browser",
      "The component is treated as a server route and returns JSON",
      "FerryBadge resolves as an auto-registered component contributed by the module"
    ],
    "correctIndex": 3,
    "explanation": "Modules can contribute component directories at setup time. Once registered, components from the module runtime are auto-imported in templates like locally scanned ones.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Which pair best describes the two halves of a universal Nuxt application?",
    "options": [
      "A Vue app rendered in the browser plus a separate Nuxt server engine",
      "A React client plus a PHP backend",
      "A static HTML shell plus a database only",
      "A mobile app plus a desktop shell"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt combines the Vue client application with Nitro, because universal rendering needs matched server and client rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Why does convention over configuration matter when starting a Nuxt project?",
    "options": [
      "It removes the need for TypeScript",
      "File locations alone can create routes and shared code without wiring",
      "It makes every page static",
      "It replaces Vue components"
    ],
    "correctIndex": 1,
    "explanation": "Known folders let Nuxt infer routes and imports, because predictable structure removes repetitive setup.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "What is the main value of Nuxt beyond Vue itself?",
    "options": [
      "Only CSS generation",
      "A replacement for HTML",
      "Routing, rendering choices and server features integrated with Vue",
      "Only unit testing"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt adds app-level systems around Vue, because pages, data and server routes must work together coherently.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Which statement about Vue expertise in a Nuxt codebase is accurate?",
    "options": [
      "Vue applies only to layouts",
      "Vue is discarded after scaffolding",
      "Only server files use Vue",
      "Vue components and reactivity remain the foundation inside Nuxt pages"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt pages and components are Vue SFCs, so Vue skills transfer because Nuxt builds on that component model.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "components"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Why does Nuxt ship a server engine instead of only a build tool?",
    "options": [
      "To store CSS files",
      "APIs, middleware and SSR handlers need runtime server code",
      "To replace the browser",
      "To compile Vue templates only"
    ],
    "correctIndex": 0,
    "explanation": "Nitro runs routes and handlers at request time, because dynamic apps cannot serve every response as a static file.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Which project trait fits Nuxt best?",
    "options": [
      "A spreadsheet macro",
      "A full-stack Vue web app needing routing plus server endpoints",
      "A native iOS-only app with no web output",
      "A CSS-only logo page"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt targets web applications, because its routing, SSR and Nitro features are designed for browser-delivered pages and APIs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "When a team moves from plain Vue SPA to Nuxt, what do they gain first?",
    "options": [
      "Removal of JavaScript",
      "Automatic database design",
      "File-based routing and SSR options without replacing components",
      "Native mobile packaging"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt wraps Vue rather than replacing it, so existing component thinking carries over while routing and rendering gain conventions.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "What does the nuxi CLI primarily manage in a Nuxt project lifecycle?",
    "options": [
      "Deploying DNS records",
      "Editing images",
      "Backing up databases",
      "Creating, developing, building and generating the app"
    ],
    "correctIndex": 3,
    "explanation": "nuxi covers project commands, because scaffolding, dev servers and production builds are distinct lifecycle stages.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Why are Nuxt upgrades sometimes significant for a mature app?",
    "options": [
      "Conventions and generated structure evolve between majors",
      "Vue components must be rewritten in another language",
      "All routes become static",
      "Node stops being supported"
    ],
    "correctIndex": 0,
    "explanation": "Major releases can move defaults and APIs, because framework conventions are part of the upgrade surface.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Which description separates Nuxt from a bare Vite plus Vue setup?",
    "options": [
      "Vite plus Vue cannot use components",
      "Nuxt adds integrated routing, SSR, auto-imports and Nitro server",
      "Nuxt removes the need for a build step in production",
      "Bare Vue has no reactivity"
    ],
    "correctIndex": 1,
    "explanation": "The integration is the differentiator, because bare Vue leaves routing, SSR and server work to the developer to assemble.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "rendering-modes"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Why does Nuxt 4 place application code under app/ by default?",
    "options": [
      "Because Vue requires it",
      "To separate source from project-root config and server folders",
      "To hide pages from routing",
      "To store build output"
    ],
    "correctIndex": 1,
    "explanation": "The app folder scopes browser code, because config, server and public assets have distinct root-level roles.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "What distinguishes assets/ from public/ for a CSS file?",
    "options": [
      "public/ files are compiled by Vue",
      "assets/ is served at root URLs",
      "public/ is copied verbatim, assets/ is processed by the bundler",
      "assets/ files cannot be imported"
    ],
    "correctIndex": 2,
    "explanation": "Bundler-processed assets can be transformed and hashed, whereas public files bypass processing because they are copied as-is.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Where do local reusable project extensions and layers commonly live?",
    "options": [
      "Only in the browser cache",
      "Inside node_modules only",
      "Inside public/ as static files",
      "In a top-level layers/ folder referenced from config"
    ],
    "correctIndex": 3,
    "explanation": "Layers are project-level units, so they sit beside app code because the project config extends them at build time.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "What belongs at the project root rather than inside app/?",
    "options": [
      "nuxt.config.ts, package.json and the server/ folder",
      "Page components",
      "Layout components",
      "Composables used by pages"
    ],
    "correctIndex": 0,
    "explanation": "Root files configure the whole project and server, while app/ holds the client application source.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Why should generated files in .nuxt not be edited by hand?",
    "options": [
      "They contain production secrets",
      "They are regenerated on prepare and dev runs",
      "They are served as public assets",
      "They replace nuxt.config.ts"
    ],
    "correctIndex": 1,
    "explanation": "Generated declarations are rebuilt by Nuxt, so manual edits vanish because the generator owns that folder.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "What is the relationship between .nuxt and .output?",
    "options": [
      "Both are interchangeable source folders",
      ".output holds source pages, .nuxt holds deployed HTML",
      ".nuxt holds dev and type artifacts, .output holds the production build",
      ".nuxt is the production server entry"
    ],
    "correctIndex": 2,
    "explanation": "Development artifacts and deployable output serve different stages, because .output is what a production host runs.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Which folder holds code shared between app and server?",
    "options": [
      ".output/",
      "public/",
      "app/pages/",
      "shared/"
    ],
    "correctIndex": 3,
    "explanation": "shared/ exists for types and utilities usable on both sides, because neither app/ nor server/ alone fits both.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Why is app/app.config.ts inside app/ rather than at the root?",
    "options": [
      "It is runtime-facing app configuration read by the Vue app",
      "To hide it from TypeScript",
      "Because server handlers must import it",
      "To make it a public asset"
    ],
    "correctIndex": 0,
    "explanation": "App config shapes themes and settings for components, so it lives with app source because components consume it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "What happens to a file added under public/img/logo.png?",
    "options": [
      "It becomes a Vue component",
      "It is served at /img/logo.png without bundler processing",
      "It is auto-imported as a composable",
      "It appears only in development"
    ],
    "correctIndex": 1,
    "explanation": "Public files map directly to root URLs, because Nuxt copies the public tree verbatim to the output.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Why keep server code outside app/?",
    "options": [
      "Server files must be CSS",
      "App code cannot import Vue",
      "Server handlers run in Nitro/Node, not in the browser bundle",
      "Pages cannot call APIs"
    ],
    "correctIndex": 2,
    "explanation": "Separating server code prevents Node-only code entering the client graph, because the two runtimes differ.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "When is nuxt.config.ts executed in the lifecycle of a Nuxt project?",
    "options": [
      "Only inside server handlers",
      "On every click in a page",
      "At dev-server start and build time, not in the browser",
      "After deployment by the browser"
    ],
    "correctIndex": 2,
    "explanation": "The config shapes the build itself, so Nuxt reads it before bundling because page code cannot re-run it per request.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Why can module order in the modules array matter?",
    "options": [
      "Modules run in the browser in listed order",
      "Order is alphabetical by package name",
      "Only the first module loads",
      "Later modules can build on hooks and registrations of earlier ones"
    ],
    "correctIndex": 3,
    "explanation": "Modules register hooks during setup, so ordering changes what earlier registrations are available to later modules.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "What role does app.head play compared with useHead in a component?",
    "options": [
      "app.head sets global default head tags, useHead overrides per page",
      "app.head only works in production",
      "useHead replaces nuxt.config entirely",
      "app.head sets HTTP response bodies"
    ],
    "correctIndex": 0,
    "explanation": "Global defaults live in config, while components refine them because useHead is scoped to the rendering component tree.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "What is the vite key in nuxt.config used for?",
    "options": [
      "Styling pages with CSS variables",
      "Customizing the underlying Vite bundler configuration",
      "Defining server routes",
      "Setting runtime secrets"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt delegates bundling to Vite, so the vite key passes options through because Nuxt itself does not bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "What does the alias option let a project define?",
    "options": [
      "Public runtime values",
      "Route guards for pages",
      "Custom path aliases for imports beyond the defaults",
      "Cache TTLs for routes"
    ],
    "correctIndex": 2,
    "explanation": "Aliases shorten import paths, so defining them in config makes them available across the build because resolution happens centrally.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Which setting controls the dev server port?",
    "options": [
      "runtimeConfig.public.port",
      "app.baseURL",
      "nitro.prerender",
      "devServer.port"
    ],
    "correctIndex": 3,
    "explanation": "devServer options configure the local server, because port is a development concern rather than a deployed route setting.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Why are experimental.* flags treated cautiously?",
    "options": [
      "They may change or be removed before stabilizing",
      "They disable TypeScript",
      "They only affect CSS",
      "They require a static preset"
    ],
    "correctIndex": 0,
    "explanation": "Experimental APIs lack stability guarantees, so production code depends on them at its own risk because behavior can change.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "What does typescript.typeCheck enable in a Nuxt project?",
    "options": [
      "Automatic conversion of JS files to TS",
      "Type checking during build or dev as configured",
      "Removal of generated types",
      "Runtime validation of props"
    ],
    "correctIndex": 1,
    "explanation": "It hooks the type checker into the workflow, because generated app types must be checked against the project code.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "How does routeRules headers differ from page meta?",
    "options": [
      "It validates route params",
      "It renders a visible banner",
      "It sets response headers from server config for matching routes",
      "It defines a layout"
    ],
    "correctIndex": 2,
    "explanation": "Route rules are applied by the server, so headers are set before the response because they are router-level configuration.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "server-routes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "What does the dir option customize?",
    "options": [
      "HTTP cache headers",
      "Only the output folder name",
      "The order of CSS files",
      "Non-default locations such as the app and modules folders"
    ],
    "correctIndex": 3,
    "explanation": "Directory conventions can be relocated, so dir overrides let large projects match their layout because Nuxt reads folders from config.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "What is the defining advantage of runtimeConfig over values baked into nuxt.config?",
    "options": [
      "They replace .env files entirely",
      "They are automatically encrypted",
      "They only exist in the browser",
      "Values can change per deployment without a rebuild"
    ],
    "correctIndex": 3,
    "explanation": "Runtime values are read when the server starts, so one build serves many environments because deployment supplies the values.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Where do public runtimeConfig values end up in an SSR response?",
    "options": [
      "Serialized into the payload sent to the browser",
      "Only in server logs",
      "Only in the .nuxt folder",
      "As HTTP response bodies"
    ],
    "correctIndex": 0,
    "explanation": "Public config must reach the client, so Nuxt serializes it into the payload because hydration needs the same values.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "payload-extraction"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Why must private runtimeConfig keys be declared in nuxt.config at all?",
    "options": [
      "To publish them to the browser",
      "So environment overrides have a typed, known structure to map onto",
      "To store them in CSS",
      "To make them prerendered"
    ],
    "correctIndex": 1,
    "explanation": "Declared keys define the config shape, because env overrides are matched against that structure at startup.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "What does useRuntimeConfig(event) do inside a server handler?",
    "options": [
      "Writes values into the payload",
      "Fetches config from the client",
      "Reads config scoped to the current request event",
      "Returns only public keys"
    ],
    "correctIndex": 2,
    "explanation": "Passing the event gives request-scoped access, because Nitro handlers operate per request rather than in a component tree.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "How does runtimeConfig differ from app.config.ts in timing?",
    "options": [
      "Both are only for production",
      "app.config changes per request",
      "runtimeConfig is CSS-only",
      "runtimeConfig can change at server start, app.config is fixed at build"
    ],
    "correctIndex": 3,
    "explanation": "App config is bundled with the app, while runtime config is injected by the server, so only the latter varies per deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Why should a public API base URL live in runtimeConfig.public instead of a constant?",
    "options": [
      "Staging and production can point at different hosts from one build",
      "Constants cannot be imported",
      "Public values are hidden from users",
      "It enables SSR by itself"
    ],
    "correctIndex": 0,
    "explanation": "Environments differ by host, so runtime injection avoids rebuilding because the same artifact reads its base per deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "What happens if browser code reads a private runtimeConfig key?",
    "options": [
      "It shows the server secret",
      "It is undefined on the client because only public keys are serialized",
      "It triggers an automatic redirect",
      "It is fetched lazily from the API"
    ],
    "correctIndex": 1,
    "explanation": "Private keys never leave the server, so client access yields nothing because serialization covers the public branch only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Which branch of runtimeConfig is safe for feature flags shown in the UI?",
    "options": [
      "process.env in a page",
      "A top-level private key",
      "public, because flags are meant to reach the browser",
      "A value in .output"
    ],
    "correctIndex": 2,
    "explanation": "Anything rendered in the UI is delivered to the client, so flags belong in public because there is no safe hiding place.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Why give runtimeConfig keys sensible defaults in nuxt.config?",
    "options": [
      "Defaults make keys public",
      "Defaults are shipped in .output only",
      "Defaults encrypt secrets",
      "Local dev works without env files while deployments override them"
    ],
    "correctIndex": 3,
    "explanation": "Defaults provide a working baseline, because overrides layer on top at deployment rather than replacing the whole shape.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "What is the risk of putting a database URL in runtimeConfig.public?",
    "options": [
      "It is serialized to every visitor",
      "It slows hydration",
      "It breaks routing",
      "It is prerendered"
    ],
    "correctIndex": 0,
    "explanation": "Public config is sent to browsers, so connection strings there would leak because serialization is by design.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does the NUXT_ prefix in an env var name signal?",
    "options": [
      "It targets Nuxt runtimeConfig overrides",
      "It marks a CSS variable",
      "It enables prerendering",
      "It is a Vite-only build flag"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt maps NUXT_-prefixed names onto runtimeConfig, so the prefix is the routing rule for overrides.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "How are nested runtimeConfig keys represented in env var names?",
    "options": [
      "With dots in the name",
      "With underscores separating each nesting level",
      "With JSON in the value",
      "They cannot be overridden"
    ],
    "correctIndex": 1,
    "explanation": "Underscores encode nesting, because env names cannot contain dots so each level becomes a segment.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Why prefer runtimeConfig over import.meta.env for app configuration?",
    "options": [
      "runtimeConfig works only in CSS",
      "import.meta.env is always secret",
      "Deployment-time changes need no rebuild and types follow config",
      "Vite env vars are deprecated everywhere"
    ],
    "correctIndex": 2,
    "explanation": "Runtime config is read by the server per deployment, while Vite env is baked at build, so staging changes are cheaper with the former.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "What is the main risk of a VITE_-style public env var holding a token?",
    "options": [
      "Tokens must be numeric",
      "It breaks SSR",
      "It is stored in .nuxt only",
      "Build-time values are embedded in client assets anyone can read"
    ],
    "correctIndex": 3,
    "explanation": "Client-bundled values ship to browsers, so embedding a secret there exposes it because every visitor downloads the bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Where do Nuxt env overrides apply relative to nuxt.config defaults?",
    "options": [
      "Env values win over the declared defaults at runtime",
      "Defaults always win",
      "They are merged by array concatenation",
      "Env applies only during build"
    ],
    "correctIndex": 0,
    "explanation": "Deployment environment is the last word, so overrides replace defaults because they arrive after config is loaded.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Why keep .env.example in a repository while excluding .env?",
    "options": [
      "It is loaded as production config",
      "It documents variable names without real secrets",
      "It encrypts the real file",
      "It replaces runtimeConfig"
    ],
    "correctIndex": 1,
    "explanation": "Teammates need the shape without credentials, so an example file documents names because real values stay out of version control.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "What does a public env var guarantee about visibility?",
    "options": [
      "It never appears in HTML",
      "It is encrypted at rest",
      "Its value is intended for the browser and may be serialized",
      "It applies only to CSS"
    ],
    "correctIndex": 2,
    "explanation": "NUXT_PUBLIC_ values are delivered to the client, so they must be treated as publishable data by design.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Which value belongs in a server-only env var rather than any client-facing one?",
    "options": [
      "A feature flag rendered in the UI",
      "A public site title",
      "An API base path shown in links",
      "A database password"
    ],
    "correctIndex": 3,
    "explanation": "Credentials must never serialize to browsers, so they stay server-only because public channels are readable by visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Why restart a Node Nuxt server after changing runtime env vars?",
    "options": [
      "RuntimeConfig is read at startup, not per request from disk",
      "Env files are re-read on every click",
      "Restarting rebuilds the app",
      "Public config is cached in cookies"
    ],
    "correctIndex": 0,
    "explanation": "Config loads once at startup, so new values take effect only after restart because nothing re-reads the environment per request.",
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
    "question": "What is the purpose of quoting a value in a .env file?",
    "options": [
      "To encrypt it",
      "To preserve spaces or special characters in the value",
      "To make it public",
      "To prerender it"
    ],
    "correctIndex": 1,
    "explanation": "Quotes protect literal content, so values with spaces survive parsing because the loader would otherwise trim or split them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Which mechanism supplies the missing import when a page calls a composable without one?",
    "options": [
      "A runtime fetch of the file",
      "Unimport scanning of known folders and presets at build time",
      "Vue Router",
      "The browser module loader alone"
    ],
    "correctIndex": 1,
    "explanation": "Build-time scanning generates the imports, so the call resolves because Nuxt registers exports before bundling.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Where does TypeScript learn about auto-imported names?",
    "options": [
      "The nuxt.config file text",
      "package.json types only",
      "Generated declaration files under .nuxt",
      "app.vue"
    ],
    "correctIndex": 2,
    "explanation": "Generated types describe the globals, so the editor resolves them because .nuxt declarations mirror the scan.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "What risk appears when two scanned folders export the same name shape?",
    "options": [
      "Type checking is disabled",
      "Files are merged automatically",
      "Imports become optional",
      "Name collisions can shadow or conflict during resolution"
    ],
    "correctIndex": 3,
    "explanation": "One identifier can only bind one export, so duplicate names create ambiguity that the scanner must resolve or warn about.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "How do nested folders under composables/ affect auto-imported names?",
    "options": [
      "Exports are still found by scanning the tree",
      "Only the top folder is scanned",
      "Nested files become routes",
      "They need manual registration always"
    ],
    "correctIndex": 0,
    "explanation": "Scanning recurses into subfolders, so depth does not hide exports because the whole composables tree is walked.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "What does disabling auto-imports (imports.autoImport false) require?",
    "options": [
      "No Vue at all",
      "Explicit imports for helpers such as ref and useState",
      "Pages to be .js only",
      "Server routes to vanish"
    ],
    "correctIndex": 1,
    "explanation": "Turning off the transform removes implicit bindings, so code must import names because nothing injects them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Why does explicit import of the same symbol remain valid?",
    "options": [
      "It creates a second copy of Vue",
      "Nuxt deletes explicit imports",
      "The explicit binding takes precedence and matches the same module",
      "It disables scanning"
    ],
    "correctIndex": 2,
    "explanation": "An explicit import resolves the same export, so behavior is unchanged because both point at one source.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "How are component names auto-imported differently from composables?",
    "options": [
      "Both need script setup only",
      "Components must be registered in app.vue",
      "Composables render markup",
      "Components resolve by PascalCase name in templates, composables are JS functions"
    ],
    "correctIndex": 3,
    "explanation": "Template usage needs no import statement, so Nuxt maps tags to files because components are resolved by name.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What enables server/utils helpers to be called in handlers without imports?",
    "options": [
      "Nitro auto-imports from server/utils",
      "Vue template scanning",
      "Page meta",
      "CSS registration"
    ],
    "correctIndex": 0,
    "explanation": "Nitro scans server utils like the app scans composables, so handlers resolve helpers because the server preset registers them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nitro"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Why run nuxi prepare after adding a composable for editor support?",
    "options": [
      "It rebuilds CSS",
      "It regenerates .nuxt types so editors recognize the new global",
      "It starts production",
      "It registers routes"
    ],
    "correctIndex": 1,
    "explanation": "Editors read generated declarations, so prepare refreshes them because the scan results live in .nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What is the purpose of the #imports virtual module?",
    "options": [
      "Defining routes",
      "Loading CSS",
      "Explicitly importing auto-imported helpers from one source",
      "Storing secrets"
    ],
    "correctIndex": 2,
    "explanation": "It is an escape hatch for clarity or non-scanned contexts, so importing from it yields the same helpers Nuxt would inject.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Why does Nuxt generate tsconfig pieces instead of shipping one fixed file?",
    "options": [
      "To disable strict mode",
      "To hide configuration from users",
      "Generated paths and module settings must match the actual project",
      "Because TypeScript forbids one file"
    ],
    "correctIndex": 2,
    "explanation": "Aliases, modules and layers vary per project, so generated config adapts because a single static file cannot know those choices.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What does script setup lang=\"ts\" enable for props in an SFC?",
    "options": [
      "CSS typing",
      "Runtime-only prop validation",
      "Automatic conversion to JS",
      "Type-only defineProps with inference at usage sites"
    ],
    "correctIndex": 3,
    "explanation": "Type-only props are checked statically, so callers get errors because the compiler knows the declared shape.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "What does an optional prop marker (?) change for callers?",
    "options": [
      "Omitting the prop is allowed and its type includes undefined behavior",
      "The prop becomes a route",
      "It must be passed as a string",
      "It is always required"
    ],
    "correctIndex": 0,
    "explanation": "Optionality widens the accepted input, so omission compiles because the declared type permits absence.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Why type useFetch generically, as in useFetch<T>?",
    "options": [
      "It changes the URL",
      "data gets T, so template and code use the payload shape safely",
      "It disables SSR data",
      "It caches by type"
    ],
    "correctIndex": 1,
    "explanation": "The generic flows into the returned refs, so downstream code is checked because data carries the declared type.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "What does satisfies check that a plain assertion does not?",
    "options": [
      "It suppresses all errors",
      "It converts at runtime",
      "The value matches the type while keeping its literal inferred type",
      "It renders the value"
    ],
    "correctIndex": 2,
    "explanation": "satisfies validates without widening, so literals stay precise because checking and inference remain separate.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Why augment nuxt/schema interfaces for runtimeConfig?",
    "options": [
      "To define routes",
      "To make keys public",
      "To store CSS",
      "To give config keys precise types beyond inferred defaults"
    ],
    "correctIndex": 3,
    "explanation": "Module augmentation extends generated interfaces, so reads get declared types because inference from defaults may be too loose.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "What do path aliases (~ and @) need in tsconfig for editor support?",
    "options": [
      "paths matching the resolved app locations",
      "Only runtime aliases",
      "A server preset",
      "No config at all"
    ],
    "correctIndex": 0,
    "explanation": "Editors resolve imports via tsconfig paths, so they must mirror build aliases because otherwise navigation and checking diverge.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "nuxt-config"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Why typecheck .vue files separately from plain .ts files?",
    "options": [
      "Vue files cannot contain types",
      "SFC script blocks need Vue-aware checking to validate templates and props",
      "tsc handles SFC natively",
      "Checks are cosmetic"
    ],
    "correctIndex": 1,
    "explanation": "Vue tooling extracts SFC scripts with template context, so prop and template errors surface because the checker understands components.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "What is the benefit of strict mode in a generated tsconfig?",
    "options": [
      "It removes all generics",
      "Builds become slower only",
      "Null and undefined are checked, catching missing-data bugs early",
      "It disables auto-imports"
    ],
    "correctIndex": 2,
    "explanation": "Strict flags surface unsafe access, so bugs appear at compile time because possibly-undefined values are no longer silently allowed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Why should route params from useRoute be treated as strings?",
    "options": [
      "Typed routes remove the need",
      "Nuxt parses numbers automatically",
      "Params are always objects",
      "URL segments are strings, conversion is the developer choice"
    ],
    "correctIndex": 3,
    "explanation": "The router supplies text segments, so arithmetic needs explicit conversion because string plus number semantics differ.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What decides whether DevOnly renders its slot content?",
    "options": [
      "Whether JS is enabled",
      "Whether the viewport is wide",
      "Whether the user is logged in",
      "Whether the app runs in development mode"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly is gated on the development environment, so production builds omit the content because the check is compile-time flavored.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Why prefer DevOnly over an ordinary v-if for a debug panel in templates?",
    "options": [
      "It keeps debug markup out of the production render without manual flags",
      "It encrypts the panel",
      "It makes the panel static",
      "It lazy-loads automatically"
    ],
    "correctIndex": 0,
    "explanation": "The component embodies the dev check declaratively, so templates stay clean because the gate is expressed once by Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "How does DevOnly differ from ClientOnly?",
    "options": [
      "Both are identical",
      "DevOnly gates on dev mode, ClientOnly gates on client-side rendering",
      "ClientOnly gates on production",
      "DevOnly renders on the server only"
    ],
    "correctIndex": 1,
    "explanation": "The two wrappers answer different questions, so choosing correctly matters because dev-only content may still SSR in development.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "What happens to side-effect code inside a component wrapped only by DevOnly in production?",
    "options": [
      "It runs twice",
      "It runs on every request",
      "That subtree is not rendered in production",
      "It is prerendered"
    ],
    "correctIndex": 2,
    "explanation": "An unrendered slot subtree never mounts, so its setup does not run in production because Vue only instantiates rendered branches.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "When is import.meta.dev still useful despite DevOnly existing?",
    "options": [
      "For production analytics",
      "For hiding any markup",
      "For replacing ClientOnly",
      "For conditional logic in scripts rather than template blocks"
    ],
    "correctIndex": 3,
    "explanation": "Script logic needs a boolean check, so import.meta.dev fits because templates are not the only place gating is needed.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Why does DevOnly still render content during SSR in development?",
    "options": [
      "Development rendering is allowed, only production suppresses it",
      "SSR always shows debug UI",
      "DevOnly is client-only",
      "It caches in production"
    ],
    "correctIndex": 0,
    "explanation": "The gate is environment rather than platform, so dev SSR includes the panel because the check passes in development builds.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "What should never be placed solely inside DevOnly expecting protection?",
    "options": [
      "A build timestamp",
      "Real secrets or security controls, production safety must not depend on it",
      "A debug button",
      "Console diagnostics"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly is a rendering aid, not a security boundary, so relying on it for protection is unsafe because hiding UI is not authorization.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Which slot does DevOnly render?",
    "options": [
      "Only text nodes",
      "A named fallback slot",
      "Its default slot content",
      "A teleport target"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly wraps default slot content, so usage is simply nesting the debug UI inside the tags.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Why can wrapping a heavy diagnostics tree in DevOnly shrink production output?",
    "options": [
      "It is moved to server routes",
      "It is cached by the CDN",
      "It becomes CSS",
      "The subtree is excluded from the production render graph"
    ],
    "correctIndex": 3,
    "explanation": "Unrendered branches can be dropped by the build, so production bundles shrink because dead debug code is not needed.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "What is the usual fate of DevOnly markup in production HTML?",
    "options": [
      "Nothing visible is emitted for that subtree",
      "It appears as an HTML comment with full markup",
      "It is sent but hidden with CSS",
      "It is prerendered only"
    ],
    "correctIndex": 0,
    "explanation": "Production rendering skips the slot, so visitors receive no debug markup because the branch is never instantiated.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What is Nuxt universal rendering in one sentence?",
    "options": [
      "The same app renders on the server first, then hydrates in the browser",
      "Pages are only static HTML",
      "The browser renders, the server only stores files",
      "Each route is a separate app"
    ],
    "correctIndex": 0,
    "explanation": "Universal means one codebase runs in both places, so server HTML precedes hydration because the client takes over the same tree.",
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
    "question": "What does hybrid rendering combine?",
    "options": [
      "Two databases",
      "Per-route choices such as SSR, SPA and prerendering in one app",
      "Only CSS modes",
      "Native and web builds"
    ],
    "correctIndex": 1,
    "explanation": "Route rules let sections differ, so marketing pages can SSR while an admin area stays client-only within one deployment.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Which routeRule makes a section prerendered at build time?",
    "options": [
      "swr on a page route",
      "ssr: false",
      "prerender: true for matching routes",
      "runtimeConfig public"
    ],
    "correctIndex": 2,
    "explanation": "Prerendering bakes HTML at build, so requests serve stored files because generation already happened.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What trade-off defines choosing SPA rendering for a section?",
    "options": [
      "No JavaScript shipped",
      "More server CPU per request",
      "Automatic static files",
      "Faster client transitions and simpler hosting, at first-paint and SEO cost"
    ],
    "correctIndex": 3,
    "explanation": "SPA shifts work to the browser, so first HTML is thinner because content waits for client execution.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Which mode serves identical HTML generated at build for every visitor?",
    "options": [
      "Static generation / prerendering",
      "Per-request SSR",
      "Client-only SPA shell",
      "Streaming SSR"
    ],
    "correctIndex": 0,
    "explanation": "Built-once pages are immutable, so every visitor receives the same file because no per-request rendering occurs.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Why mix modes in a hybrid app rather than pick one globally?",
    "options": [
      "Mixing disables routing",
      "Different sections have different freshness, privacy and SEO needs",
      "It removes Nitro",
      "It avoids hydration everywhere"
    ],
    "correctIndex": 1,
    "explanation": "Public content benefits from SSR or prerender while private tools gain little, so per-route rules match rendering to need.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "What still runs on the server in a route with ssr: false?",
    "options": [
      "Page components render HTML",
      "Nothing, the route has no server",
      "The server, Nitro and middleware still serve the shell and APIs",
      "Data is fetched on the server"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false changes page rendering, not hosting, so the Nitro server still answers because only the Vue render moved client-side.",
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
    "question": "Which concern most favors prerendering a docs section?",
    "options": [
      "Authenticated dashboards",
      "Per-user personalization",
      "Live stock prices",
      "Unchanging content that should be fast and indexable"
    ],
    "correctIndex": 3,
    "explanation": "Static text gains from being baked once, so prerendering fits because content rarely changes between visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "How does a prerendered page with payload extraction navigate to another prerendered page?",
    "options": [
      "The client fetches the payload file for the target page data",
      "It re-renders on the server per click",
      "It reloads the full document always",
      "It fetches from a database directly"
    ],
    "correctIndex": 0,
    "explanation": "Extracted payloads travel beside HTML, so client navigation loads data from files because no server render is needed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Which statement about rendering choice and first paint is accurate?",
    "options": [
      "All modes paint identical first HTML",
      "SSR and prerender put content in first HTML, SPA waits for JS",
      "SPA paints fastest always",
      "Prerender requires client JS first"
    ],
    "correctIndex": 1,
    "explanation": "First paint depends on where HTML is produced, so server-first modes deliver content earlier in the byte stream.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "performance"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "What is the correct order of an SSR page load?",
    "options": [
      "Browser renders, server hydrates",
      "Server renders HTML and payload, browser shows it, then hydrates",
      "Payload only, HTML later",
      "Server stores files, browser renders first"
    ],
    "correctIndex": 1,
    "explanation": "Server output arrives first, so the browser displays then upgrades it because hydration attaches to existing DOM.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Why can SSR set a meaningful HTTP status for a missing resource?",
    "options": [
      "Clients set status after load",
      "Status is always guessed by the CDN",
      "Rendering happens during the request, so status is known before responding",
      "Static hosts invent it"
    ],
    "correctIndex": 2,
    "explanation": "The server knows the outcome while handling the request, so it can respond 404 because rendering and routing are in progress.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "What does SSR streaming with Suspense improve?",
    "options": [
      "API routes speed up",
      "All data becomes static",
      "JavaScript is removed",
      "Shell HTML can arrive before slow sections finish"
    ],
    "correctIndex": 3,
    "explanation": "Progressive delivery sends early chunks, so first paint waits less because resolved sections stream in as they complete.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Why must component setup code be isomorphic-safe in universal apps?",
    "options": [
      "The same setup runs on server and client",
      "Setup runs only in tests",
      "Server forbids refs",
      "Client forbids functions"
    ],
    "correctIndex": 0,
    "explanation": "Shared code executes in both environments, so browser-only calls fail server-side because the environments differ.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "What prevents duplicate fetching when a page hydrates after SSR?",
    "options": [
      "The client always refetches",
      "Serialized payload data is reused by matching keys",
      "CSS is cached",
      "Routes are prerendered"
    ],
    "correctIndex": 1,
    "explanation": "Payload keys bridge server and client, so hydration reuses results because the fetch already ran during rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Which plugin suffix runs code only during server rendering?",
    "options": [
      "A page component",
      "A .client.ts plugin",
      "A .server.ts plugin",
      "A CSS file"
    ],
    "correctIndex": 2,
    "explanation": "Suffixes partition plugins by environment, so server plugins execute during SSR because only that side loads them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "What is a cost of per-request SSR at scale?",
    "options": [
      "Clients do all rendering work",
      "No hosting needed",
      "HTML is frozen forever",
      "CPU and latency per uncached request"
    ],
    "correctIndex": 3,
    "explanation": "Rendering per request consumes server compute, so popular dynamic pages need caching because each hit re-renders.",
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
    "question": "Why does SSR help social link previews?",
    "options": [
      "Crawlers and unfurlers receive content and meta in first HTML",
      "Previews execute JavaScript fully",
      "Images are generated by clients",
      "Meta tags are optional"
    ],
    "correctIndex": 0,
    "explanation": "Preview bots may not run the app, so server HTML carries the needed tags because first response is complete.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "seo-meta"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "What is prerendering in relation to SSR?",
    "options": [
      "Client rendering at build",
      "SSR performed at build time for selected routes",
      "A database backup",
      "CSS minification"
    ],
    "correctIndex": 1,
    "explanation": "Prerender reuses server rendering ahead of time, so output files exist because the render moved to build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "static-generation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Which code belongs only in onMounted in an SSR component?",
    "options": [
      "Reading useState",
      "Computing a pure total",
      "Accessing window dimensions after mount",
      "Returning props"
    ],
    "correctIndex": 2,
    "explanation": "Mounted hooks run client-side only, so window access is safe there because the server never executes onMounted.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "What does hydration actually do to server-rendered DOM?",
    "options": [
      "Downloads HTML again",
      "Deletes and rebuilds every node",
      "Attaches Vue reactivity and listeners to existing nodes",
      "Converts nodes to CSS"
    ],
    "correctIndex": 2,
    "explanation": "Hydration upgrades existing markup, so interactivity is added without replacing DOM because the client adopts the server tree.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Why can the same interaction work before hydration finishes in some cases?",
    "options": [
      "The server processes clicks",
      "HTML already has listeners",
      "CSS handles clicks",
      "Event replay and progressive enhancement vary, but full interactivity generally waits for hydration"
    ],
    "correctIndex": 3,
    "explanation": "Static HTML displays content, yet Vue listeners attach during hydration, so controls become fully interactive after that step.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Which source of mismatch is caused by locale formatting?",
    "options": [
      "Server formats a date in one locale, client in another",
      "A missing image",
      "Slow CSS",
      "A large bundle"
    ],
    "correctIndex": 0,
    "explanation": "Different locale defaults produce different text, so hydration compares unlike strings because formatting ran in two environments.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Why does generating a UUID in setup without useState risk mismatch?",
    "options": [
      "UUIDs are invalid HTML",
      "Client creates a different id than the server rendered",
      "Ids cannot appear in templates",
      "Vue forbids randomness"
    ],
    "correctIndex": 1,
    "explanation": "Each side generates independently, so attributes differ because no shared state carries the server value across.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What is ClientOnly fallback content for?",
    "options": [
      "Production error UI",
      "Server SEO text",
      "Placeholder shown before the client subtree mounts",
      "CSS print styles"
    ],
    "correctIndex": 2,
    "explanation": "The fallback fills the gap until mount, so users see loading content because the real widget exists only client-side.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Why is localStorage branching in setup a hydration hazard?",
    "options": [
      "Setup cannot use stores",
      "Storage is encrypted",
      "It is always empty",
      "Server cannot read it, so first client render may differ from server HTML"
    ],
    "correctIndex": 3,
    "explanation": "The server branch lacks the stored value, so markup diverges because one side rendered without data the other has.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "What happens in development when a serious hydration mismatch is detected?",
    "options": [
      "Vue warns and may patch or re-render the affected tree",
      "The server restarts",
      "The page becomes static",
      "Routing is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Dev tooling reports mismatches to expose bugs, so warnings appear because the client found inconsistent markup.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Why does pure presentational markup usually hydrate cleanly?",
    "options": [
      "It skips JavaScript",
      "Both sides render identical deterministic output from the same data",
      "It is prerendered",
      "It has no props"
    ],
    "correctIndex": 1,
    "explanation": "Deterministic rendering matches, so adoption succeeds because server and client trees agree node for node.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "How does useState reduce mismatch for server-generated values?",
    "options": [
      "It delays hydration",
      "It caches in cookies",
      "It serializes the server value for client reuse",
      "It hides the value"
    ],
    "correctIndex": 2,
    "explanation": "Shared keyed state transfers the chosen value, so the client renders what the server rendered because both read one stored result.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Why can a browser extension cause apparent hydration warnings?",
    "options": [
      "Nuxt forbids extensions",
      "Extensions replace Vue",
      "HTML is encrypted",
      "It mutates DOM before Vue hydrates, changing the expected tree"
    ],
    "correctIndex": 3,
    "explanation": "External mutation alters nodes before adoption, so mismatches appear because the DOM no longer matches server output.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What does the initial HTML of a Nuxt SPA generally contain?",
    "options": [
      "Prerendered articles",
      "The full page markup",
      "JSON API responses",
      "A shell with scripts and mounts, content rendered after JS"
    ],
    "correctIndex": 3,
    "explanation": "Client rendering means the document is a bootloader, so meaning appears after scripts run because Vue builds the tree in the browser.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Why does a direct refresh of a deep SPA link need host help on static hosting?",
    "options": [
      "The file for that path does not exist, so a fallback must serve the shell",
      "Nuxt creates files per route",
      "Browsers synthesize HTML",
      "The router runs without a document"
    ],
    "correctIndex": 0,
    "explanation": "History routing expects the server to return the app for unknown paths, so static hosts need a fallback rewrite.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "What user experience cost follows from disabling SSR globally?",
    "options": [
      "More server rendering",
      "Blank or loading first paint until JS executes",
      "Automatic indexing",
      "Files per page"
    ],
    "correctIndex": 1,
    "explanation": "Nothing contentful arrives first, so the browser shows a shell while scripts load because rendering moved client-side.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Which pages tolerate SPA mode best?",
    "options": [
      "News articles for search",
      "Public marketing pages",
      "Authenticated tools where SEO and first-paint indexing matter little",
      "Documentation landing pages"
    ],
    "correctIndex": 2,
    "explanation": "Private interactive apps gain little from SSR content, so client rendering costs less there because crawlers are not the audience.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "How does client navigation differ between SPA and SSR routes after load?",
    "options": [
      "Only static routes navigate",
      "SPA reloads per click",
      "SSR cannot navigate client-side",
      "Both navigate in the browser without full reloads once running"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt router handles transitions client-side in either mode, so clicks avoid document reloads because the app shell persists.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "What data-fetching consequence follows from ssr: false?",
    "options": [
      "Fetches run in the browser, page content waits for them",
      "Data is baked at build",
      "APIs are unnecessary",
      "Payload is serialized server-side"
    ],
    "correctIndex": 0,
    "explanation": "No server render means no server fetch, so loading states are common because the client must request data after boot.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Why is JavaScript effectively required for an SPA-mode Nuxt app?",
    "options": [
      "CSS needs JS",
      "Vue creates the page tree in the browser",
      "Links are images",
      "Hosts block HTML"
    ],
    "correctIndex": 1,
    "explanation": "The shell has no content without execution, so no-JS visitors see little because rendering is client duty.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "What is the benefit of keeping a hybrid route ssr: false inside an SSR app?",
    "options": [
      "Nitro is removed",
      "The whole app becomes static",
      "Private interactive sections can skip server rendering while public pages keep SEO",
      "Payloads vanish for SSR routes"
    ],
    "correctIndex": 2,
    "explanation": "Per-route choice limits the trade-off, so only sections that gain nothing from SSR pay the client-render cost.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Which hosting shape pairs naturally with a pure SPA build?",
    "options": [
      "Email hosting",
      "A long-running SSR Node server only",
      "A database as web server",
      "Static files with an SPA fallback rewrite to the shell"
    ],
    "correctIndex": 3,
    "explanation": "A static preset emits files, so the host serves the shell for deep links because no renderer exists at request time.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Why can SPA first paint be fast despite an empty shell?",
    "options": [
      "A lightweight shell may paint quickly, content follows after scripts",
      "Content is in HTML",
      "JS is skipped",
      "Servers render instantly"
    ],
    "correctIndex": 0,
    "explanation": "Painting a shell is cheap, so perceived startup can look quick even though meaningful content waits for the bundle.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What is frozen when a route is prerendered?",
    "options": [
      "Its HTML and data as of build time",
      "Future CMS edits",
      "Per-user session data",
      "Live API responses at request time"
    ],
    "correctIndex": 0,
    "explanation": "Generation captures one render, so later data changes are invisible until regeneration because files do not re-render.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "How does link crawling extend a prerendered set?",
    "options": [
      "It fetches sitemap XML only",
      "It follows rendered links to discover more routes",
      "It reads the router file",
      "It guesses numeric ids"
    ],
    "correctIndex": 1,
    "explanation": "Discovered hrefs become generation targets, so linked pages are baked because crawling surfaces their URLs during build.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Why must dynamic routes usually be listed or discoverable for full generation?",
    "options": [
      "Routes need assets",
      "Dynamic pages cannot prerender",
      "The builder cannot invent parameter values",
      "Static hosts forbid brackets"
    ],
    "correctIndex": 2,
    "explanation": "A template like [id] has no concrete URL, so generation needs known instances because files are per concrete path.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What output shape suits folders under a static host for /about?",
    "options": [
      "A Node entry file",
      "about.html only always",
      "about.json",
      "about/index.html served at /about"
    ],
    "correctIndex": 3,
    "explanation": "Directory-index files map cleanly to folder URLs, so static servers resolve /about to its index file.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "How does prerendering differ from setting the static preset globally?",
    "options": [
      "Prerender can bake selected routes while others still SSR at runtime",
      "They are synonyms always",
      "Static preset keeps a Node server",
      "Prerender disables payloads"
    ],
    "correctIndex": 0,
    "explanation": "Selective prerendering mixes baked and live routes, so an SSR app can freeze only stable sections.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Which content is a poor prerender candidate?",
    "options": [
      "A changelog archive",
      "Per-user account data",
      "An about page",
      "API documentation"
    ],
    "correctIndex": 1,
    "explanation": "Personalized data cannot be one shared file, so prerendering it would leak or stale because every visitor needs their own.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "security"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What does payload extraction add for prerendered sites?",
    "options": [
      "CSS inlining only",
      "Response cookies",
      "Data files so client navigation need not re-render pages",
      "Server middleware"
    ],
    "correctIndex": 2,
    "explanation": "Extracted payloads pair with HTML files, so transitions load data without a server because generation stored both.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Why rebuild a static site after publishing new articles?",
    "options": [
      "Payloads expire instantly",
      "CDNs block new files",
      "Routers are compiled into HTML",
      "New HTML files must be generated for the new routes"
    ],
    "correctIndex": 3,
    "explanation": "Files are the product, so new content exists only after generation because hosts serve what the build emitted.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "What role does a static host fallback play for non-prerendered paths?",
    "options": [
      "It may serve the SPA shell or a 404 page depending on config",
      "It renders Vue server-side",
      "It invents missing routes",
      "It fetches APIs"
    ],
    "correctIndex": 0,
    "explanation": "Hosts map missing paths by rule, so fallback behavior decides whether unknown URLs boot the app or error.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "spa"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Which benefit is strongest for prerendered public pages?",
    "options": [
      "Live personalization",
      "Fast repeat delivery from files with no render cost",
      "Per-request data freshness",
      "Serverless databases"
    ],
    "correctIndex": 1,
    "explanation": "Serving stored bytes is cheap, so popular static pages scale easily because no rendering work remains at request time.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "performance"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does a Nitro preset primarily adapt?",
    "options": [
      "Vue component syntax",
      "The build output to a hosting runtime",
      "CSS naming",
      "Route names only"
    ],
    "correctIndex": 1,
    "explanation": "Presets target platforms, so the same handlers emit a Node server or edge functions because runtimes differ in APIs.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Why are Nitro handlers separate from Vue pages?",
    "options": [
      "They replace the router",
      "They only style HTML",
      "They execute on a server runtime without browser APIs",
      "They run after hydration"
    ],
    "correctIndex": 2,
    "explanation": "Server handlers process HTTP directly, so they use event utilities because no component tree handles requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "What can a Nitro plugin hook into that middleware cannot?",
    "options": [
      "Browser storage",
      "Individual clicks",
      "CSS cascade",
      "Application lifecycle events such as render response hooks"
    ],
    "correctIndex": 3,
    "explanation": "Plugins observe server-wide lifecycle points, so they can react to rendering stages because they register on engine hooks.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Why does choosing a Cloudflare-oriented preset constrain available Node APIs?",
    "options": [
      "Edge runtimes expose a smaller API surface than Node",
      "Cloudflare forbids JavaScript",
      "Presets remove routing",
      "Workers cannot use fetch"
    ],
    "correctIndex": 0,
    "explanation": "Runtime capabilities differ, so platform-specific APIs are unavailable because the preset targets that constrained environment.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "What does Nitro contribute during development beyond production builds?",
    "options": [
      "It only minifies CSS",
      "It runs and reloads server routes alongside the app",
      "It replaces Vite for pages",
      "It generates images"
    ],
    "correctIndex": 1,
    "explanation": "The dev server mounts handlers with live reload, so server changes apply quickly because Nitro serves them in-process.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "How does Nitro connect to Nuxt SSR rendering output?",
    "options": [
      "It is a CSS preprocessor",
      "It compiles Vue templates to static files only",
      "It hosts the renderer that produces HTML responses",
      "It stores routes in a database"
    ],
    "correctIndex": 2,
    "explanation": "SSR responses flow through the Nitro server, so rendering is delivered as HTTP because Nitro owns request handling.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "ssr"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "What is an event handler in Nitro terms?",
    "options": [
      "A database trigger",
      "A Vue click listener",
      "A CSS rule",
      "A function receiving the HTTP event and returning a response value"
    ],
    "correctIndex": 3,
    "explanation": "Handlers map requests to responses, so returning data becomes the body because Nitro serializes handler results.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "api-handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Why does Nitro support prerendering inside a dynamic server build?",
    "options": [
      "Selected routes can be baked while others remain live",
      "Every route must be static",
      "Handlers are deleted",
      "Presets become irrelevant"
    ],
    "correctIndex": 0,
    "explanation": "Hybrid output mixes files and runtime handlers, so stable routes gain static speed because they are generated ahead.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "What does server middleware guarantee relative to routes?",
    "options": [
      "It runs after responses are sent",
      "It runs before route handlers for matching server requests",
      "It only runs in the browser",
      "It replaces plugins"
    ],
    "correctIndex": 1,
    "explanation": "Middleware wraps request handling, so setup like headers runs first because handlers execute downstream.",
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
    "question": "Why can the same Nitro handlers deploy to several presets?",
    "options": [
      "Presets rewrite business logic",
      "Handlers are written in CSS",
      "Handlers use portable event APIs rather than host-specific servers",
      "Node is ignored everywhere"
    ],
    "correctIndex": 2,
    "explanation": "Portable h3-style handlers abstract the platform, so adapters change deployment shape because logic stays host-neutral.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What does a .get filename suffix restrict in server/api?",
    "options": [
      "The file to pages",
      "The response to JSON",
      "The handler to GET requests",
      "The route to prerendering"
    ],
    "correctIndex": 2,
    "explanation": "Method suffixes bind handlers to verbs, so other methods do not match because routing includes the method.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "How does a catch-all segment file such as [...slug] differ from [id]?",
    "options": [
      "It disables routing",
      "It matches exactly one segment",
      "It is a static file",
      "It captures one or more remaining segments as an array-like param"
    ],
    "correctIndex": 3,
    "explanation": "Catch-alls consume the rest of the path, so nested URLs arrive as multiple segments because the wildcard spans slashes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "What does [[param]] mean in a server route filename?",
    "options": [
      "The segment is optional",
      "The param is numeric",
      "The route is prerendered",
      "The handler is cached"
    ],
    "correctIndex": 0,
    "explanation": "Double brackets mark optionality, so the route matches with or without that segment because the matcher permits absence.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Why put robots.txt and sitemap.xml handlers under server/routes?",
    "options": [
      "They must be Vue pages",
      "Those root paths sit outside the /api namespace",
      "Routes folders only serve images",
      "APIs cannot return text"
    ],
    "correctIndex": 1,
    "explanation": "server/routes maps to root URLs, so well-known files live there because /api would prefix them wrongly.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What does returning an object from a handler normally produce?",
    "options": [
      "A redirect",
      "An HTML page render",
      "A JSON response body",
      "A CSS file"
    ],
    "correctIndex": 2,
    "explanation": "Nitro serializes plain objects as JSON, so APIs return data directly because handlers are HTTP endpoints.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "How do folders under server/api map to URLs?",
    "options": [
      "Folders become query params",
      "Folders are ignored",
      "Only root files route",
      "Nested folders become nested path segments under /api"
    ],
    "correctIndex": 3,
    "explanation": "The tree mirrors the URL tree, so depth in folders means depth in paths because mapping is structural.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "What is the role of event.context in server routes?",
    "options": [
      "A per-request bag shared by middleware and handler",
      "A global database",
      "Browser storage",
      "A CSS scope"
    ],
    "correctIndex": 0,
    "explanation": "Context travels with one request, so middleware can pass data to handlers because they share the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Why use a method suffix such as .delete for a removal endpoint?",
    "options": [
      "It deletes the file at runtime",
      "It documents and restricts the allowed verb at the file level",
      "It caches the response",
      "It makes the route static"
    ],
    "correctIndex": 1,
    "explanation": "Verb suffixes encode the contract, so clients only match with the intended method because routing checks it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "What separates server/routes from server/middleware?",
    "options": [
      "Both are identical",
      "Middleware answers paths, routes intercept",
      "Routes answer specific paths, middleware intercepts all matching requests first",
      "Routes run in the browser"
    ],
    "correctIndex": 2,
    "explanation": "Middleware wraps handling globally, while routes terminate specific paths because their responsibilities differ.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "middleware"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Why set a content type explicitly for an XML handler?",
    "options": [
      "To hide the handler",
      "To enable routing",
      "To cache forever",
      "So clients parse the body as XML rather than guessing"
    ],
    "correctIndex": 3,
    "explanation": "Format detection matters outside JSON APIs, so the header tells consumers the payload type because the body alone may be ambiguous.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "What does maxAge mean in a cached Nitro handler?",
    "options": [
      "How old a page may be",
      "How long clients cache cookies",
      "Build duration",
      "How long a stored response stays fresh before recompute"
    ],
    "correctIndex": 3,
    "explanation": "TTL bounds freshness, so after maxAge the handler recomputes because the stored value expired.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "What happens at the moment a SWR entry expires?",
    "options": [
      "Stale content serves while a fresh copy regenerates",
      "Requests block on regeneration",
      "The route is deleted",
      "Clients receive errors"
    ],
    "correctIndex": 0,
    "explanation": "Stale-while-revalidate trades instant freshness for availability, so the first late request triggers background refresh.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Why must cached API responses exclude per-user private data by URL alone?",
    "options": [
      "Private data cannot be JSON",
      "A shared URL cache could serve one user data to another",
      "Caching forbids headers",
      "URLs are encrypted"
    ],
    "correctIndex": 1,
    "explanation": "URL-keyed caches share across visitors, so personalized payloads are unsafe there because keys do not include identity.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Which routeRule form enables SWR for a GET API section?",
    "options": [
      "definePageMeta cache",
      "runtimeConfig public swr",
      "swr: seconds under routeRules for the pattern",
      "A CSS class"
    ],
    "correctIndex": 2,
    "explanation": "Route rules attach cache behaviour per pattern, so matching GET responses are served from Nitro cache within the window.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "How does caching a prerendered page differ from SWR on a live route?",
    "options": [
      "Prerender refreshes per request",
      "They are identical",
      "SWR freezes at build",
      "Prerender freezes at build, SWR refreshes at runtime on expiry"
    ],
    "correctIndex": 3,
    "explanation": "Build-time files never change until rebuilt, while SWR entries regenerate after expiry because the server stays live.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "What does defineCachedEventHandler add over a plain handler returning data?",
    "options": [
      "It stores and replays responses with cache options",
      "It renders in the browser",
      "It disables routing",
      "It encrypts bodies"
    ],
    "correctIndex": 0,
    "explanation": "The cached wrapper manages storage and TTL, so repeated calls reuse results because the wrapper intercepts recomputation.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Why give a cached handler a staleMaxAge separate from maxAge?",
    "options": [
      "To set cookie lifetime",
      "To bound how long stale serve-while-refresh may continue",
      "To prerender more routes",
      "To change the URL"
    ],
    "correctIndex": 1,
    "explanation": "Stale tolerance is its own window, so clients keep receiving old data only for that extra span because age limits are distinct.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "What is the usual effect of caching on origin/API load for popular data?",
    "options": [
      "No effect on load",
      "More executions per request",
      "Fewer handler executions for repeated requests inside the window",
      "Load moves to browsers only"
    ],
    "correctIndex": 2,
    "explanation": "Replays skip the handler body, so upstream calls drop because cached responses short-circuit recomputation.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "When should cache TTL be short?",
    "options": [
      "Never, long TTL is always best",
      "For immutable versioned assets",
      "For a static about page",
      "When underlying data changes often and staleness is costly"
    ],
    "correctIndex": 3,
    "explanation": "Freshness requirements set the window, so fast-changing data needs short TTL because expiry is the refresh trigger.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "What invalidates a Nitro SWR entry without waiting for TTL?",
    "options": [
      "Expiry and revalidation, or redeployment clearing storage",
      "A browser refresh",
      "CSS changes",
      "Client navigation"
    ],
    "correctIndex": 0,
    "explanation": "Runtime caches live in server storage, so only expiry, manual purge paths or redeploy clear them because clients cannot mutate server cache.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "What is stored in a Nuxt payload for a data-fetching page?",
    "options": [
      "Keyed async-data results (and related state) for hydration/navigation",
      "Only CSS text",
      "Database credentials",
      "Server source code"
    ],
    "correctIndex": 0,
    "explanation": "Payloads carry fetched values by key, so client code finds results without refetching because both sides share keys.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "How does extraction differ for prerendered vs live SSR pages?",
    "options": [
      "Extraction only works in dev",
      "Prerendered pages emit separate payload files, live SSR embeds payload in HTML",
      "Live pages emit files per request",
      "Prerendered pages have no payload"
    ],
    "correctIndex": 1,
    "explanation": "Files suit static output, while streamed responses inline data, so the carrier differs because one is generated ahead.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Why separate payload files help static hosting?",
    "options": [
      "Routes become dynamic",
      "Handlers run faster",
      "HTML and data can be cached and reused independently as files",
      "CSS is removed"
    ],
    "correctIndex": 2,
    "explanation": "Static delivery is file-based, so splitting data from markup lets hosts cache each correctly because they change on different schedules.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "caching"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "What must match between page code and payload on hydration?",
    "options": [
      "Image checksums",
      "CSS class order",
      "Server hostnames",
      "The async-data keys used to store and read results"
    ],
    "correctIndex": 3,
    "explanation": "Keys are the addressing scheme, so mismatched keys miss stored data because lookup is by key.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Why does client navigation between prerendered pages avoid server rendering?",
    "options": [
      "The target payload file supplies its data",
      "The browser renders the server",
      "Static hosts render Vue",
      "APIs are embedded in links"
    ],
    "correctIndex": 0,
    "explanation": "Generated payloads stand in for a server fetch, so transitions load files because generation precomputed answers.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "What is duplicated when extraction is off on many prerendered pages sharing data?",
    "options": [
      "Nothing changes",
      "The same payload is embedded in each HTML file",
      "Routes multiply",
      "CSS duplicates only"
    ],
    "correctIndex": 1,
    "explanation": "Inline payloads repeat per document, so separate files avoid copying shared data into every page.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Which fetches populate the payload?",
    "options": [
      "Image requests",
      "Plain client fetch in onMounted after hydration",
      "useFetch and useAsyncData results during rendering",
      "CSS imports"
    ],
    "correctIndex": 2,
    "explanation": "Universal data composables serialize results, so their keys populate payload because rendering awaited them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Why can payloads contain public runtimeConfig values on the client?",
    "options": [
      "Servers hide them in images",
      "They are fetched by CSS",
      "Browsers guess them",
      "They are part of the serialized app state sent for hydration"
    ],
    "correctIndex": 3,
    "explanation": "Public config travels with payload, so client code reads identical values because serialization includes the public branch.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "runtime-config"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "What happens on navigation to a non-prerendered SSR route in a hybrid app?",
    "options": [
      "A server render or data request supplies the new page data",
      "Its static payload file is fetched",
      "Navigation fails silenty",
      "The old payload is reused wrongly"
    ],
    "correctIndex": 0,
    "explanation": "Live routes have no baked payload, so the client must obtain fresh data because generation never produced it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Why keep payload keys stable across deployments of the same page?",
    "options": [
      "Keys are URLs",
      "Stored results are matched by key during hydration",
      "Keys encrypt data",
      "Keys set headers"
    ],
    "correctIndex": 1,
    "explanation": "Stability preserves the lookup contract, so serialized results are found because key names are the index.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "What makes users.vue plus users/profile.vue a nested route rather than two siblings?",
    "options": [
      "Both files share a prefix in the filesystem",
      "The parent page renders a child outlet for profile content",
      "Vue Router auto-nests by name",
      "profile is imported by users"
    ],
    "correctIndex": 1,
    "explanation": "Nesting requires the parent to host its child, so users.vue acts as a layout-like shell because NuxtPage inside it renders the matched child.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "What does definePageMeta do without an import statement?",
    "options": [
      "It registers a plugin",
      "It fetches data",
      "It is a compiler macro Nuxt transforms into route meta",
      "It creates a layout file"
    ],
    "correctIndex": 2,
    "explanation": "Macros are compiled away by the framework, so meta reaches the router because Nuxt scans the call at build.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Why does changing only a dynamic param not always remount the page component by default?",
    "options": [
      "NuxtPage disables reactivity",
      "Params are cached by the server",
      "Pages are static",
      "Vue reuses the component instance when the route record stays the same"
    ],
    "correctIndex": 3,
    "explanation": "Same-record navigation reuses instances, so setup does not rerun unless keyed because Vue router reuses the component.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "What does a pageKey based on fullPath accomplish on NuxtPage?",
    "options": [
      "Forces a fresh page instance when the full path changes",
      "Encrypts the route",
      "Prerenders the page",
      "Changes the URL"
    ],
    "correctIndex": 0,
    "explanation": "Keying by path makes each URL a distinct instance, so param changes remount because Vue tracks identity by key.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Where does an unmatched URL end up in a standard Nuxt app?",
    "options": [
      "A generated blank page",
      "The error handling flow, typically a 404 error page",
      "app.vue content unchanged",
      "The nearest layout only"
    ],
    "correctIndex": 1,
    "explanation": "No matching page means routing fails, so the error path responds because there is no component to render.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "What distinguishes pages/index.vue from pages.vue at the root?",
    "options": [
      "pages.vue is only for 404s",
      "They are identical",
      "index.vue is the child for /, pages.vue at root would wrap all child routes",
      "index.vue cannot have meta"
    ],
    "correctIndex": 2,
    "explanation": "A root pages.vue becomes a parent shell, while index.vue is solely the home route because nesting is structural.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Why place a catch-all page file for docs sections?",
    "options": [
      "It caches pages",
      "It validates ids",
      "It makes routes static",
      "It captures arbitrary remaining path segments in one component"
    ],
    "correctIndex": 3,
    "explanation": "Docs paths vary in depth, so one wildcard component handles them because the param collects the remainder.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "What does an alias in definePageMeta add?",
    "options": [
      "Another URL that resolves to the same page route",
      "A redirect response",
      "A second component copy",
      "A layout"
    ],
    "correctIndex": 0,
    "explanation": "Aliases register extra paths for one record, so both URLs render the page because the router matches either.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "How does Nuxt know a file under pages/ should become a route?",
    "options": [
      "It is listed in a router manifest",
      "Its path relative to pages/ is converted to a route record",
      "App.vue imports it",
      "Server routes declare it"
    ],
    "correctIndex": 1,
    "explanation": "File-based routing derives records from location, so adding the file is enough because build scanning creates the entry.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "What is the default content of NuxtPage when no child route matches a parent page?",
    "options": [
      "The default layout repeats",
      "A 404 error necessarily",
      "The parent page renders with an empty child outlet",
      "Nothing at all on screen"
    ],
    "correctIndex": 2,
    "explanation": "A parent route can match without a child, so its outlet stays empty because no nested record was selected.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "How does page content enter a layout component?",
    "options": [
      "As a child route record",
      "Via a prop named page",
      "Through its default slot rendered by NuxtLayout",
      "Through Teleport only"
    ],
    "correctIndex": 2,
    "explanation": "Layouts are wrappers with a slot, so the matched page renders inside because NuxtLayout passes it as slot content.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Why does a shared layout usually persist across client navigation?",
    "options": [
      "Pages replace layouts per click",
      "Layouts are static HTML",
      "Navigation reloads everything",
      "The layout component instance is not remounted for sibling pages"
    ],
    "correctIndex": 3,
    "explanation": "Same layout record reuses the instance, so header state survives because Vue keeps the component mounted.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "performance"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "What does forcing a layout key change accomplish?",
    "options": [
      "Remounts the layout with fresh local state",
      "Hides the layout",
      "Prerenders it",
      "Disables the slot"
    ],
    "correctIndex": 0,
    "explanation": "A new key means a new instance, so setup state resets because Vue treats different keys as different components.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "How are layout names derived from filenames?",
    "options": [
      "Only lowercase single words work",
      "Kebab-case filenames map to camelCase layout names",
      "Names come from page meta",
      "Filenames become URLs"
    ],
    "correctIndex": 1,
    "explanation": "File naming converts to identifiers, so my-layout resolves as myLayout because Nuxt normalizes the base name.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Why might error.vue avoid the default layout?",
    "options": [
      "Layouts cannot render errors",
      "Error pages forbid slots",
      "The failing layout may itself be the source of the error",
      "SSR requires bare pages"
    ],
    "correctIndex": 2,
    "explanation": "Reusing a broken shell risks a second failure, so error pages render standalone because the layout cannot be trusted.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "What is the role of NuxtLayout when no layouts folder exists?",
    "options": [
      "App.vue is bypassed",
      "Routing fails",
      "Default layout is generated",
      "Pages render without a wrapping layout"
    ],
    "correctIndex": 3,
    "explanation": "Layouts are optional shells, so their absence simply means bare page rendering because NuxtLayout has nothing to slot into.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Why put auth-gated chrome in a layout instead of every page?",
    "options": [
      "All pages using that layout share the shell and its logic once",
      "Layouts bypass middleware",
      "Pages cannot have headers",
      "Chrome becomes static"
    ],
    "correctIndex": 0,
    "explanation": "Shared structure lives once, so pages inherit the gated shell because the layout wraps each of them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "middleware"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "What does layout: false in definePageMeta mean for that page?",
    "options": [
      "The default layout twice",
      "No layout wraps the page",
      "A bare layout file is required",
      "SSR is disabled"
    ],
    "correctIndex": 1,
    "explanation": "False opts out of wrapping entirely, so the page renders alone because no layout record is selected.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "How does a layout differ from a parent page with NuxtPage?",
    "options": [
      "Layouts are server-only",
      "They are the same component type",
      "A layout wraps pages without being a route, a parent page is itself a route",
      "Parent pages cannot have templates"
    ],
    "correctIndex": 2,
    "explanation": "Layouts own chrome outside routing, while parent pages match URLs because only pages are route records.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Why can layout state be a poor place for per-page data?",
    "options": [
      "Pages overwrite layouts",
      "Layouts cannot hold refs",
      "State is server-only there",
      "The layout persists across pages, so its state outlives them"
    ],
    "correctIndex": 3,
    "explanation": "Persistence across navigation means stale values linger, so page-specific data belongs in pages because layouts do not reset per route.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "state-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "What do .client.vue and .server.vue suffixes control?",
    "options": [
      "Lazy loading only",
      "CSS scope",
      "Route matching",
      "Whether a component renders only on client or only on server"
    ],
    "correctIndex": 3,
    "explanation": "Suffixes partition rendering by environment, so server-only and client-only components exist because some code cannot run everywhere.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Why does a .client.vue component not appear in SSR HTML?",
    "options": [
      "It can only mount in the browser, so server output leaves a placeholder",
      "Nuxt deletes client components",
      "It becomes CSS",
      "It is prerendered instead"
    ],
    "correctIndex": 0,
    "explanation": "Browser-only code may touch window, so SSR skips it because the server cannot execute that environment.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "What does pathPrefix false change for nested components?",
    "options": [
      "Folders become routes",
      "Names use only the file name without folder prefixes",
      "Components are global",
      "Imports are required"
    ],
    "correctIndex": 1,
    "explanation": "Prefixing is optional configuration, so disabling it shortens names because resolution no longer prepends folder segments.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "How do kebab-case and PascalCase tag spellings relate in templates?",
    "options": [
      "Kebab becomes a route",
      "Only PascalCase works in Nuxt",
      "Both can resolve the same auto-imported component",
      "Case creates duplicates"
    ],
    "correctIndex": 2,
    "explanation": "Vue template resolution is case-flexible, so app-button reaches AppButton because Nuxt registers normalized names.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "What risk follows from two components resolving to the same name?",
    "options": [
      "Props combine",
      "Routes merge",
      "CSS merges",
      "Ambiguous resolution where scan priority decides or warns"
    ],
    "correctIndex": 3,
    "explanation": "One tag cannot bind two sources predictably, so duplicate registrations conflict because identifiers must be unique.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Why scan custom component directories via config?",
    "options": [
      "Projects can organize components outside the default folder",
      "Default folder stops working",
      "Components become routes",
      "SSR is enabled"
    ],
    "correctIndex": 0,
    "explanation": "Scanning is location-based, so extra dirs extend registration because Nuxt only auto-imports what it scans.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "What does a server-only component give up?",
    "options": [
      "HTML output",
      "Client interactivity and hydration for that subtree",
      "Props",
      "Slots"
    ],
    "correctIndex": 1,
    "explanation": "Server components render HTML without client instances, so they trade reactivity for server-side output because no hydration occurs.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Why is the Lazy prefix useful for a rarely opened modal component?",
    "options": [
      "It removes props",
      "It prerenders the modal",
      "Its chunk downloads only when first rendered",
      "It encrypts code"
    ],
    "correctIndex": 2,
    "explanation": "Lazy resolution defers loading, so the bundle waits until needed because the component is conditionally shown.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What does global: true on a components dir entry mean?",
    "options": [
      "They skip scanning",
      "They become routes",
      "They run on the server only",
      "Those components are registered globally for templates"
    ],
    "correctIndex": 3,
    "explanation": "Global registration widens availability beyond local scope, so usage needs no local import because the app registers them everywhere.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "How do slots let layouts and wrappers stay generic?",
    "options": [
      "Parents supply named content regions the child renders",
      "Slots become routes",
      "Slots store state",
      "Slots disable props"
    ],
    "correctIndex": 0,
    "explanation": "Slot outlets accept external markup, so wrappers compose flexibly because content ownership stays with parents.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "What does a well-named Nuxt composable conventionally start with?",
    "options": [
      "use, matching its exported function name for auto-import",
      "get, like REST verbs",
      "The page name",
      "A component prefix"
    ],
    "correctIndex": 0,
    "explanation": "Auto-import keys off exported names, so useX communicates intent and registers predictably because convention is name-based.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Why can a composable call lifecycle hooks only reliably during setup?",
    "options": [
      "Hooks are CSS",
      "Hooks need an active component instance context",
      "Composables run after mount",
      "Nuxt forbids functions"
    ],
    "correctIndex": 1,
    "explanation": "Vue tracks the current instance during setup, so hooks register because context exists only synchronously there.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "What happens if returned refs are destructured from a reactive composable result?",
    "options": [
      "Values freeze globally",
      "Refs become routes",
      "Reactivity can be lost unless refs are preserved or unwrapped properly",
      "Setup reruns per read"
    ],
    "correctIndex": 2,
    "explanation": "Plain destructuring severs the ref object, so updates stop propagating because the binding no longer tracks the source.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Why compose other composables inside a composable?",
    "options": [
      "To skip setup",
      "To create routes",
      "To hide files",
      "To reuse shared logic such as state and fetching consistently"
    ],
    "correctIndex": 3,
    "explanation": "Layered helpers share behavior, so complex features build from primitives because each layer remains independently usable.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "What distinguishes a singleton module state from per-call composable state?",
    "options": [
      "Module scope is shared by all callers, per-call refs are separate",
      "Both are identical",
      "Singleton is server-only",
      "Per-call state is global"
    ],
    "correctIndex": 0,
    "explanation": "Scope determines sharing, so module-level refs leak across components by design because one variable exists per module.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Why must async composables be awaited in setup when SSR data matters?",
    "options": [
      "Async is required by CSS",
      "Awaiting blocks render until data resolves for first HTML",
      "Server skips promises",
      "Clients cache promises"
    ],
    "correctIndex": 1,
    "explanation": "Top-level await suspends the component, so SSR includes results because rendering waits for resolution.",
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
    "question": "What can useRequestURL provide that relative route info cannot?",
    "options": [
      "Client cookies",
      "Database rows",
      "The absolute origin of the current request during SSR",
      "Static assets"
    ],
    "correctIndex": 2,
    "explanation": "SSR handlers know the full request URL, so building absolute links is possible because the server sees scheme and host.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Why do multiple exports from one composables file all become auto-importable?",
    "options": [
      "Nuxt picks one randomly",
      "Only default exports scan",
      "File name limits exports",
      "Scanning registers every export, not just use-prefixed ones"
    ],
    "correctIndex": 3,
    "explanation": "The registry indexes named exports, so each becomes a global because scanning is export-based.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "What is the danger of module-level state in an SSR composable?",
    "options": [
      "It can leak values between concurrent requests on one server",
      "It is always serialized",
      "It disables setup",
      "It prerenders pages"
    ],
    "correctIndex": 0,
    "explanation": "Server processes handle many requests with shared modules, so top-level mutable state crosses requests because instances are not isolated.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-state"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "When should browser APIs be read in a composable?",
    "options": [
      "At module top level",
      "Inside onMounted or client-only branches",
      "During SSR setup",
      "In server handlers"
    ],
    "correctIndex": 1,
    "explanation": "Mount guarantees a browser environment, so window access is safe there because setup may run on the server.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Why do provided plugin values conventionally start with $?",
    "options": [
      "To make them CSS classes",
      "To namespace them against app properties and signal injection",
      "To encrypt values",
      "To prerender plugins"
    ],
    "correctIndex": 1,
    "explanation": "The prefix marks injected services, so collisions with user properties are avoided because the namespace is reserved by convention.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "What does parallel: true on a plugin promise at startup?",
    "options": [
      "Duplicates its setup",
      "Loads it in the browser only",
      "Allows that plugin to run concurrently with other parallel plugins",
      "Disables ordering globally"
    ],
    "correctIndex": 2,
    "explanation": "Parallel plugins may overlap, so startup time can drop because sequential waiting is removed for independent plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "What does dependsOn guarantee between plugins?",
    "options": [
      "Both become client-only",
      "Plugins share state",
      "Order is alphabetical",
      "Named plugins complete before the dependent plugin runs"
    ],
    "correctIndex": 3,
    "explanation": "Dependencies serialize a subgraph, so ordering holds even with parallel execution because dependents wait for named predecessors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Why does a universal plugin run twice on an SSR first load?",
    "options": [
      "Once on the server, once when the client app is created",
      "Because of HMR",
      "Twice on the server",
      "In devtools only"
    ],
    "correctIndex": 0,
    "explanation": "Two app instances exist across the boundary, so universal setup executes per side because server and client each create an app.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "How can a plugin listen to app-wide lifecycle events?",
    "options": [
      "Via CSS selectors",
      "Via nuxtApp.hook for named app hooks",
      "Via route files only",
      "Via public assets"
    ],
    "correctIndex": 1,
    "explanation": "The hook bus broadcasts lifecycle, so plugins react to created and mounted stages because registration is event-based.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Why is state placed on $provides not automatically shared server to client?",
    "options": [
      "Provide is CSS-only",
      "Plugins are static",
      "Server and client are separate app instances with separate plugin runs",
      "Nuxt clones singletons"
    ],
    "correctIndex": 2,
    "explanation": "Each side runs its own plugins, so values must be serialized explicitly because instances do not share memory.",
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
    "question": "What does enforce: 'post' move a plugin toward?",
    "options": [
      "Middleware",
      "Client-only execution",
      "Prerendered output",
      "The end of plugin execution order"
    ],
    "correctIndex": 3,
    "explanation": "Post plugins run after others, so they can build on provided values because ordering guarantees predecessors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Why register global properties via plugins instead of page setup?",
    "options": [
      "Every component then accesses one configured service",
      "Pages cannot import",
      "Plugins render markup",
      "Services become static"
    ],
    "correctIndex": 0,
    "explanation": "Central setup injects once app-wide, so consumers share configuration because provides live on the app instance.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "What happens if a plugin setup throws during SSR?",
    "options": [
      "Page renders without noticing",
      "App creation fails for that request and error handling responds",
      "Client retries the plugin",
      "Only CSS is affected"
    ],
    "correctIndex": 1,
    "explanation": "Plugins run before rendering, so a throw aborts startup because no page can mount on a broken app instance.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Why keep plugin setup synchronous for tiny config reads?",
    "options": [
      "Sync enables SSR",
      "Async plugins are banned",
      "Avoids delaying app mount on async work not needed immediately",
      "It caches plugins"
    ],
    "correctIndex": 2,
    "explanation": "Startup blocks on plugin promises, so unnecessary awaits slow first render because mount waits for completion.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Why do modules split code into build-time setup and runtime folders?",
    "options": [
      "CSS requires it",
      "To double file counts",
      "Setup mutates the build, runtime components run in the app",
      "Routes need copying"
    ],
    "correctIndex": 2,
    "explanation": "Module logic has two lifetimes, so registration happens at build while shipped code runs later because the phases differ.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "What does a module resolver created with createResolver help with?",
    "options": [
      "Hashing passwords",
      "Resolving DNS",
      "Creating routes from URLs",
      "Locating files relative to the module implementation"
    ],
    "correctIndex": 3,
    "explanation": "Modules move between projects, so relative resolution finds shipped files because absolute paths would break portability.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "How do module options in nuxt.config typically merge with defaults?",
    "options": [
      "Project config takes precedence over module defaults",
      "Defaults always win",
      "Options are ignored",
      "Only env vars count"
    ],
    "correctIndex": 0,
    "explanation": "User configuration overrides shipped defaults, so projects customize modules because config is the last layer applied.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "What does addImports do from a module?",
    "options": [
      "Adds pages",
      "Registers composables/utilities for auto-import",
      "Adds CSS only",
      "Creates API routes"
    ],
    "correctIndex": 1,
    "explanation": "Kit helpers extend the app surface, so registered helpers become globals because the module teaches Nuxt about them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Why declare Nuxt version compatibility in module meta?",
    "options": [
      "To enable prerender",
      "To set the app title",
      "To fail clearly on unsupported framework versions",
      "To cache modules"
    ],
    "correctIndex": 2,
    "explanation": "APIs change across majors, so declaring support lets Nuxt warn early because incompatibility otherwise surfaces as cryptic errors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "What is a layer relative to a module?",
    "options": [
      "Modules are page folders",
      "They are synonyms",
      "Layers run in browsers only",
      "A layer is a reusable project slice, a module is a build extension"
    ],
    "correctIndex": 3,
    "explanation": "Layers contribute app files and config, while modules program the build, so their extension points differ.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Why register a runtime plugin from a module instead of copying it into app/plugins?",
    "options": [
      "The module ships it versioned with the feature",
      "Plugins cannot live in apps",
      "It hides the plugin in CSS",
      "It skips Nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Distribution bundles runtime pieces, so users receive behavior by enabling the module because files travel with the package.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "What does nuxt.options mutation inside module setup enable?",
    "options": [
      "Editing browser DOM",
      "Reading and adjusting resolved project configuration",
      "Writing the database",
      "Setting cookies"
    ],
    "correctIndex": 1,
    "explanation": "Setup receives resolved options, so modules can adapt because build decisions need project context.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Why separate module templates from handwritten runtime files?",
    "options": [
      "Runtime files are forbidden",
      "Templates are CSS",
      "Templates are generated into .nuxt with resolved imports",
      "Generation skips TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Generated files can import across build boundaries, so templates glue build setup to runtime because paths are resolved at generation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "What does disabling a module in config change?",
    "options": [
      "Pages using it are auto-fixed",
      "Its source files are deleted",
      "Only CSS is removed",
      "Its setup and registrations are omitted from the build"
    ],
    "correctIndex": 3,
    "explanation": "Modules are opt-in extensions, so removing them from the list removes their effects because nothing else registers them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "In what order do named middlewares from an array run?",
    "options": [
      "In parallel always",
      "Reverse alphabetical",
      "By filename creation time",
      "In the order listed in definePageMeta middleware"
    ],
    "correctIndex": 3,
    "explanation": "Arrays define sequence, so guards compose predictably because each runs before the next.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "What do the to and from arguments represent in route middleware?",
    "options": [
      "Target route and current route objects",
      "Request and response bodies",
      "Props and emits",
      "Server and client"
    ],
    "correctIndex": 0,
    "explanation": "Navigation context is route-shaped, so guards inspect destination and origin because those fields carry params and meta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "How does returning nothing from route middleware affect navigation?",
    "options": [
      "Navigation aborts silently",
      "Navigation proceeds normally",
      "It redirects home",
      "It reloads the page"
    ],
    "correctIndex": 1,
    "explanation": "Undefined means allow by default, so guards opt into blocking only by returning a redirect or abort because flow continues otherwise.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "When do global route middlewares run for a direct SSR request?",
    "options": [
      "Only in production",
      "Only after a click",
      "During initial route resolution on the server as well as client transitions",
      "Only for API routes"
    ],
    "correctIndex": 2,
    "explanation": "Initial navigation is still a navigation, so global guards run server-side because the first route is resolved there.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Why guard a login page against redirect loops in auth middleware?",
    "options": [
      "Redirects are cached",
      "Login forbids cookies",
      "Global middleware skips login pages",
      "Unauthenticated users must be able to reach login itself"
    ],
    "correctIndex": 3,
    "explanation": "A blanket redirect would trap the destination too, so exemptions prevent loops because guard and target must differ.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "What is unique about inline anonymous middleware in definePageMeta?",
    "options": [
      "A function can be listed directly instead of a named file",
      "It runs on the server only",
      "It skips route objects",
      "It becomes a plugin"
    ],
    "correctIndex": 0,
    "explanation": "The meta array accepts functions, so page-local guards need no middleware file because the definition is inline.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Why keep route middleware free of heavy async work?",
    "options": [
      "Async is forbidden",
      "It delays every navigation until it resolves",
      "Middleware skips suspense",
      "Work moves to CSS"
    ],
    "correctIndex": 1,
    "explanation": "Navigation waits for guards, so slow checks feel like lag because the router awaits each middleware.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "How does route middleware differ from Nitro server middleware?",
    "options": [
      "Route middleware handles APIs",
      "They are identical",
      "Route middleware guards Vue navigation, server middleware intercepts HTTP requests",
      "Server middleware renders pages"
    ],
    "correctIndex": 2,
    "explanation": "Different layers share a name, so their execution points differ because one wraps routing and the other wraps HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "nitro"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "What can a guard use route.meta for?",
    "options": [
      "CSS variables",
      "Storing passwords",
      "Prerendering",
      "Reading flags set by definePageMeta to decide"
    ],
    "correctIndex": 3,
    "explanation": "Meta is the per-page configuration channel, so guards branch on it because pages declare requirements there.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Why sanitize a redirect-back query param inside auth middleware?",
    "options": [
      "Open redirects are an attack surface",
      "Queries are types",
      "Login ignores params",
      "Middleware cannot read query"
    ],
    "correctIndex": 0,
    "explanation": "User-supplied targets can leave the site, so allow-listing local paths prevents abuse because redirects honor the supplied value.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "What fields shape a createError object?",
    "options": [
      "statusCode, statusMessage, fatal and optional data",
      "Only a CSS class",
      "Route params only",
      "Cookie values"
    ],
    "correctIndex": 0,
    "explanation": "Those fields define response status and presentation, so handlers communicate meaning because the error object carries metadata.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "How does a non-fatal fetch error differ from a fatal thrown error?",
    "options": [
      "Both always replace the page",
      "Non-fatal lands in the error ref for local handling, fatal replaces the page",
      "Neither can be caught",
      "Fatal is only logged"
    ],
    "correctIndex": 1,
    "explanation": "Severity decides scope, so local recovery is possible for ref errors because the page itself survived.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "What does fatal: true on createError change?",
    "options": [
      "It caches the page",
      "It becomes a console warning only",
      "The error escapes to the full-screen error page",
      "It prerenders the error"
    ],
    "correctIndex": 2,
    "explanation": "Fatal errors bubble past local handling, so the app shell is replaced because recovery in-place is impossible.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Why return a generic statusMessage from a server handler on failure?",
    "options": [
      "To enable caching",
      "To speed the response",
      "To hide the status code",
      "To avoid leaking internal details to clients"
    ],
    "correctIndex": 3,
    "explanation": "Messages are client-visible, so internals stay server-side in logs because disclosure aids attackers.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "What does clearError() without redirect do?",
    "options": [
      "Clears the error state so the app can render again",
      "Reloads the document",
      "Deletes the route",
      "Retries the failed fetch"
    ],
    "correctIndex": 0,
    "explanation": "Clearing resets the error boundary state, so rendering resumes because Nuxt no longer holds the failure.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "When is inline error UI preferable to showError?",
    "options": [
      "For missing routes",
      "For recoverable failures where the page shell remains useful",
      "For layout crashes",
      "For fatal SSR failures"
    ],
    "correctIndex": 1,
    "explanation": "Local handling preserves context, so retry drawers beat a full page when the frame survived because severity is low.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "What HTTP status accompanies a thrown 404 createError during SSR?",
    "options": [
      "500 always",
      "200 with an error banner",
      "404 on the response",
      "302 to home"
    ],
    "correctIndex": 2,
    "explanation": "statusCode drives the response line, so servers and crawlers see truth because SSR commits the status.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Why log detailed errors on the server before throwing a clean one?",
    "options": [
      "Errors require files",
      "Logs replace responses",
      "Clients read server logs",
      "Operators need diagnostics clients must not receive"
    ],
    "correctIndex": 3,
    "explanation": "Two audiences need different detail, so logging captures causes while the thrown message stays safe because disclosure is controlled.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "What does the data field on createError enable?",
    "options": [
      "Structured extra details for the error page to display",
      "Request bodies",
      "Cache TTLs",
      "Route aliases"
    ],
    "correctIndex": 0,
    "explanation": "Custom payloads travel with the error, so pages can explain context because the object carries more than a message.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "How should a page treat a 401 fetch error in an authenticated area?",
    "options": [
      "Ignore it and render blanks",
      "Redirect to login or showError, not render empty private content",
      "Cache it as success",
      "Prerender it"
    ],
    "correctIndex": 1,
    "explanation": "Auth failure is a navigation-level problem, so handling routes the user out because private UI cannot render without identity.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "What replaces the normal app tree in app/error.vue?",
    "options": [
      "Only the page outlet",
      "The whole layout/page rendering for that error response",
      "Only the header slot",
      "Nothing, it is a fragment inside pages"
    ],
    "correctIndex": 1,
    "explanation": "Error pages stand in for the app root, so layouts are bypassed because the failure may involve them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "How do the error prop and useError() relate in error.vue?",
    "options": [
      "Prop is CSS, composable is data",
      "useError returns a route",
      "Both expose the active error object",
      "They are unrelated systems"
    ],
    "correctIndex": 2,
    "explanation": "One error state feeds both access paths, so either reading works because they reflect the same failure.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Which error fields are most useful for conditional error UI?",
    "options": [
      "Route file paths",
      "Only stack traces",
      "Request cookies",
      "statusCode and statusMessage"
    ],
    "correctIndex": 3,
    "explanation": "Status fields categorize failure for humans, so branching on them renders appropriate copy because codes carry meaning.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Why can a plain NuxtLink home inside error.vue be insufficient after a fatal error?",
    "options": [
      "Fatal error state must be cleared before normal routing resumes",
      "Links are disabled in error pages",
      "Home route is deleted",
      "NuxtLink needs SSR"
    ],
    "correctIndex": 0,
    "explanation": "The error boundary holds rendering, so navigation alone may not escape because clearError releases the state first.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "What does clearError({ redirect: '/' }) combine?",
    "options": [
      "Only clearing logs",
      "Clearing the error and navigating to the target",
      "A server restart",
      "Prerendering home"
    ],
    "correctIndex": 1,
    "explanation": "The option pairs recovery with routing, so one call escapes because both state reset and navigation are requested.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Do Nitro API JSON errors render through app/error.vue?",
    "options": [
      "Only in dev",
      "Yes, always HTML",
      "No, API handlers return HTTP errors directly, error.vue handles app render errors",
      "Via layouts"
    ],
    "correctIndex": 2,
    "explanation": "Separate layers handle separate failures, so API JSON stays API-shaped because error.vue is a Vue root component.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "server-api"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Why avoid fetching shared layout data inside error.vue?",
    "options": [
      "Fetches cause redirects",
      "Error pages cannot fetch at all",
      "Data is encrypted",
      "The failing subtree may be what supplies that data"
    ],
    "correctIndex": 3,
    "explanation": "Dependencies of the broken shell are unreliable, so standalone static UI is safer because the error path must minimize assumptions.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "What should a 404-specific block in error.vue key on?",
    "options": [
      "error.statusCode === 404",
      "Route name length",
      "User agent",
      "Image presence"
    ],
    "correctIndex": 0,
    "explanation": "Status codes distinguish not-found from other failures, so the branch keys on code because copy differs by cause.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Why include a recovery action in a custom error page?",
    "options": [
      "SEO requires links",
      "Users need a path back to a working route",
      "Errors must log",
      "Layouts require buttons"
    ],
    "correctIndex": 1,
    "explanation": "A dead end strands visitors, so clearError actions restore flow because they reset the boundary state.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "What is the default error page when no app/error.vue exists?",
    "options": [
      "The homepage",
      "A blank white page",
      "Nuxt built-in styled error rendering",
      "A JSON response for pages"
    ],
    "correctIndex": 2,
    "explanation": "The framework ships a fallback UI, so errors still present sensibly because Nuxt provides a default root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "How do multiple dynamic segments in one path behave?",
    "options": [
      "They merge into one string",
      "Only the first segment is captured",
      "Each bracketed segment becomes its own named param",
      "They become query params"
    ],
    "correctIndex": 2,
    "explanation": "Every bracket names a capture, so nested resources expose each id because the parser binds segment by segment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "What distinguishes a path param from a query string value?",
    "options": [
      "Query values make routes",
      "They are identical",
      "Params are encrypted",
      "Params are structural segments, query values are optional extras after ?"
    ],
    "correctIndex": 3,
    "explanation": "Segment position defines params, while the query is auxiliary, so matching depends on params because the router pattern includes them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Why watch route.params reactively in a detail page?",
    "options": [
      "Component instances are reused across param changes",
      "Params are static strings",
      "Setup reruns per navigation",
      "Watchers are required by Vue"
    ],
    "correctIndex": 0,
    "explanation": "Same-record navigation reuses setup, so watchers refetch because one-time reads go stale when identity changes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "What type does a catch-all param take in useRoute?",
    "options": [
      "A number count",
      "An array of remaining segment strings (or string form depending on access)",
      "An object of files",
      "Undefined always present"
    ],
    "correctIndex": 1,
    "explanation": "Remaining segments collect in order, so nested paths arrive as a sequence because the wildcard captures each piece.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Why preserve leading zeros when treating an id param as a code?",
    "options": [
      "Vue strips zeros",
      "Numbers keep zeros",
      "Params are strings and leading zeros are meaningful text",
      "Ids are integers in URLs"
    ],
    "correctIndex": 2,
    "explanation": "Text preserves formatting, so converting early loses information because numeric parsing discards leading zeros.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "typescript-support"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "What route name does file-based routing typically derive for users/[id].vue?",
    "options": [
      "index always",
      "Unnamed routes only",
      "The file hash",
      "users-id style name from the path segments"
    ],
    "correctIndex": 3,
    "explanation": "Names are generated from segments, so links can use them because predictable naming aids programmatic navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "When is an optional segment better than a required one?",
    "options": [
      "When the base path is a meaningful route on its own",
      "When ids are mandatory",
      "Never, optionals are invalid",
      "When params must be numbers"
    ],
    "correctIndex": 0,
    "explanation": "Optional matches both depths, so listing pages can share the detail component because absence is a valid state.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Why validate a param before using it as a database key?",
    "options": [
      "Params are trusted",
      "Malformed values should 404 cleanly instead of querying nonsense",
      "Databases reject strings",
      "Routes auto-validate"
    ],
    "correctIndex": 1,
    "explanation": "URL input is untrusted, so guard checks prevent bogus lookups because any text can occupy a segment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "How does a dynamic segment interact with static sibling files?",
    "options": [
      "Both render together",
      "Dynamic always wins over static",
      "Static names typically take precedence for their exact path",
      "Static files are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Exact matches are more specific, so routing prefers them because specificity ordering resolves ambiguity.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "What does route.fullPath include that params alone do not?",
    "options": [
      "Component source",
      "Only the pattern",
      "Server headers",
      "Query string and hash as visited"
    ],
    "correctIndex": 3,
    "explanation": "fullPath is the concrete URL, so it carries extras beyond captured segments because it represents the actual location.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "What does the status field of useAsyncData report?",
    "options": [
      "Cache hit counts",
      "HTTP status of CSS",
      "Route match quality",
      "idle, pending, success or error of the fetch lifecycle"
    ],
    "correctIndex": 3,
    "explanation": "Status mirrors async progress, so UI can branch because four states describe the request journey.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "What does a default() option supply in useAsyncData?",
    "options": [
      "The data value before the handler resolves",
      "A route fallback",
      "A retry policy",
      "A cache key"
    ],
    "correctIndex": 0,
    "explanation": "Defaults fill the pending interval, so templates render placeholders because data begins as the supplied value.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "What does the watch option on useAsyncData tie refetching to?",
    "options": [
      "Scroll position",
      "Chosen reactive sources whose changes re-execute the handler",
      "CSS classes",
      "Server restarts"
    ],
    "correctIndex": 1,
    "explanation": "Watch registers dependencies, so changes rerun eagerly because those sources are declared triggers.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "How does execute differ in role from refresh?",
    "options": [
      "execute is CSS",
      "They are opposite in all versions",
      "execute runs respecting options like immediate guards, refresh forces a re-run of an active fetch",
      "refresh only clears cache"
    ],
    "correctIndex": 2,
    "explanation": "Both trigger work with different semantics, so choosing matters because execution respects fetch configuration while refresh refetches current state.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "What does immediate: false prevent on setup?",
    "options": [
      "Hydration",
      "SSR itself",
      "Type checking",
      "The handler running automatically"
    ],
    "correctIndex": 3,
    "explanation": "Manual control defers the first run, so setup completes idle because execution waits for an explicit call.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Why give list pages a param-derived key in useAsyncData?",
    "options": [
      "Each param set gets its own cached entry",
      "Keys become URLs",
      "Keys encrypt filters",
      "Keys disable dedupe always"
    ],
    "correctIndex": 0,
    "explanation": "Keyed identity separates variants, so switching params shows correct cached data because entries are addressed by key.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "dynamic-routes"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "What does lazy: true change for navigation blocking?",
    "options": [
      "Fetching is disabled",
      "Navigation is not blocked waiting for the fetch",
      "SSR is skipped entirely",
      "Data becomes static"
    ],
    "correctIndex": 1,
    "explanation": "Lazy decouples route commit from completion, so screens render shells because the handler resolves in background.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "When does transform run relative to storing data?",
    "options": [
      "Only on the server once ever",
      "After render in CSS",
      "On the raw handler result before it is stored in data",
      "On the template only"
    ],
    "correctIndex": 2,
    "explanation": "Transformation shapes storage, so consumers see the mapped value because raw output is processed first.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "What happens to a handler error during SSR with useAsyncData?",
    "options": [
      "It becomes a redirect",
      "It always crashes the server",
      "It is swallowed into default silently",
      "It is captured in error/status and serialized toward the client"
    ],
    "correctIndex": 3,
    "explanation": "Errors are part of async state, so hydration knows the failure because serialization includes error status.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Why prefer a handler function over a bare promise in useAsyncData?",
    "options": [
      "Nuxt can re-execute, dedupe and serialize function-based fetches",
      "Promises cannot resolve",
      "Functions are CSS",
      "Handlers skip keys"
    ],
    "correctIndex": 0,
    "explanation": "Re-execution needs a callable, so refresh works because the handler can run again unlike a one-shot promise.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "What does useLazyFetch change versus useFetch?",
    "options": [
      "Navigation is not blocked on the initial fetch completing",
      "It removes SSR data",
      "It disables payloads",
      "It fetches only in CSS"
    ],
    "correctIndex": 0,
    "explanation": "Lazy variants decouple commit from completion, so screens paint sooner because data streams after navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Why use a $fetch instance with baseURL for an external API?",
    "options": [
      "It prerenders calls",
      "It centralizes host and headers for many calls",
      "It replaces routes",
      "It encrypts tokens"
    ],
    "correctIndex": 1,
    "explanation": "Instance options apply per call, so repeated configuration lives once because the factory captures defaults.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "What do onRequest interceptors in useFetch commonly do?",
    "options": [
      "Cache responses forever",
      "Render error pages",
      "Attach or mutate headers before the request sends",
      "Change routes"
    ],
    "correctIndex": 2,
    "explanation": "Request hooks run pre-flight, so auth headers can be added because the call is about to leave.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "What does pick do in useFetch options?",
    "options": [
      "Picks CSS",
      "Picks a route",
      "Chooses a server",
      "Selects subset of keys from the response to store"
    ],
    "correctIndex": 3,
    "explanation": "Pick trims payloads, so data holds only needed keys because storage applies the selection post-fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "How does the query option differ from string concatenation in the URL?",
    "options": [
      "Values are encoded and structured by the fetch layer",
      "It appends raw unencoded text",
      "It becomes the path",
      "It disables reactivity"
    ],
    "correctIndex": 0,
    "explanation": "Structured query handling encodes values, so params are safe because serialization is centralised.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "What does onResponseError observe that onResponse cannot?",
    "options": [
      "Successful payloads only",
      "Failed responses with their status and body for side effects",
      "CSS",
      "Build warnings"
    ],
    "correctIndex": 1,
    "explanation": "Error hooks run on rejection, so logging and redirects for failures happen because the branch is distinct.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Why pass headers reactively in useFetch?",
    "options": [
      "Servers ignore headers",
      "Headers become routes",
      "Token changes should apply to the next watched refetch",
      "It enables prerender"
    ],
    "correctIndex": 2,
    "explanation": "Reactive sources retrigger fetches, so fresh credentials are used because watch includes the changed input.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "What distinguishes $fetch from useFetch in an event handler context?",
    "options": [
      "useFetch works only in CSS",
      "Both serialize payloads",
      "$fetch renders pages",
      "$fetch is a plain request without SSR payload integration"
    ],
    "correctIndex": 3,
    "explanation": "Plain fetch returns promises, while useFetch registers lifecycle state, so context decides because payload benefits need the composable.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "What does method: 'POST' with body do in useFetch?",
    "options": [
      "Sends a client/server request carrying the serialized body",
      "Prerenders a form",
      "Creates a route",
      "Caches indefinitely"
    ],
    "correctIndex": 0,
    "explanation": "Fetch options map to HTTP semantics, so mutations travel in the body because the request is built from options.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "When is useFetch preferable to useAsyncData with $fetch?",
    "options": [
      "Never, they are unrelated",
      "When URL, method and payload handling fit fetch options directly",
      "Only in CSS files",
      "Only for static assets"
    ],
    "correctIndex": 1,
    "explanation": "useFetch wraps useAsyncData with request shaping, so ergonomic URL handling is the gain because the wrapper adds semantics.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "When is a useState initializer invoked on the client after SSR?",
    "options": [
      "Always, overwriting server state",
      "Not if a serialized value for the key already exists",
      "Only in devtools",
      "After every navigation"
    ],
    "correctIndex": 1,
    "explanation": "Payload state wins over client initialization, so the server value is adopted because hydration reuses serialized entries.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "What lifetime does plain useState data have across full reloads?",
    "options": [
      "It persists in cookies",
      "It persists in localStorage",
      "It resets, nothing is persisted to storage",
      "It persists in the CDN"
    ],
    "correctIndex": 2,
    "explanation": "useState lives in app memory and payload, so reloads start fresh because no durable store backs it.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Why does useState accept an initializer function instead of a ready value?",
    "options": [
      "It enables prerender",
      "Functions serialize as state",
      "Values must be functions",
      "Creation is lazy and server-aware, avoiding needless work and mismatch"
    ],
    "correctIndex": 3,
    "explanation": "Lazy initialization runs only when the key is first created, so unused keys cost nothing and server creation is controlled.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "What happens if two features accidentally reuse one useState key with different shapes?",
    "options": [
      "They share and corrupt one slot",
      "Nuxt namespaces by component",
      "Keys auto-prefix by file",
      "Types merge safely"
    ],
    "correctIndex": 0,
    "explanation": "Keys are global addresses, so collisions alias storage because identity is the key alone.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "How does nested mutation through a useState array stay reactive?",
    "options": [
      "Arrays are copied per read",
      "The stored value is a Vue reactive proxy",
      "SSR serializes on mutation",
      "Push bypasses reactivity"
    ],
    "correctIndex": 1,
    "explanation": "useState wraps values reactively, so deep changes notify because the ref holds a proxy.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Where does useState data appear in an SSR document?",
    "options": [
      "In CSS files",
      "Only in cookies",
      "In the serialized payload/state for hydration",
      "In response headers"
    ],
    "correctIndex": 2,
    "explanation": "State travels with payload, so client hydration adopts it because serialization carries keyed values.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "payload-extraction"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Why is useState preferable to a module singleton for per-request data?",
    "options": [
      "SSR forbids modules",
      "Singletons are faster always",
      "Modules cannot hold refs",
      "State is scoped per app/request instance"
    ],
    "correctIndex": 3,
    "explanation": "Per-request scoping prevents cross-request leakage, so values stay isolated because each rendering gets its own store.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "What does returning a detached copy of useState value break?",
    "options": [
      "The live link to shared reactive state",
      "Serialization",
      "Key registration",
      "Hydration keys"
    ],
    "correctIndex": 0,
    "explanation": "Copies sever the ref, so updates stop propagating because consumers hold a snapshot not the source.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "When would cookie storage beat useState for a preference?",
    "options": [
      "For transient hover state",
      "When it must survive reloads and be readable during SSR",
      "For computed totals",
      "For component-local flags"
    ],
    "correctIndex": 1,
    "explanation": "Cookies arrive with requests, so SSR can read them and reloads retain them because persistence is in the browser jar.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Why keep useState keys descriptive and namespaced?",
    "options": [
      "Keys set cookies",
      "Keys become URLs",
      "Collision-prone global keys are the main failure mode",
      "Keys are CSS"
    ],
    "correctIndex": 2,
    "explanation": "Global addressing demands intent, so naming discipline prevents aliases because there is no automatic scoping.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Which storage fits a value needed during SSR and across reloads?",
    "options": [
      "useState alone",
      "A plain local ref",
      "useCookie state",
      "A module variable"
    ],
    "correctIndex": 2,
    "explanation": "Cookies ride on requests and persist in the browser, so SSR reads them after reloads because the jar is durable.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "When does a dedicated Pinia store beat scattered useState keys?",
    "options": [
      "For CSS variables",
      "For a single toggle",
      "For per-request server data",
      "When many components share structured state with actions and tooling needs"
    ],
    "correctIndex": 3,
    "explanation": "Stores organize complex shared state, so scale justifies them because scattered keys become unmaintainable without structure.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "What does storeToRefs preserve that plain destructuring loses?",
    "options": [
      "Reactivity of individual store fields",
      "Server serialization",
      "Cookie persistence",
      "Route params"
    ],
    "correctIndex": 0,
    "explanation": "Refs stay linked to store state, so updates propagate because toRefs returns live bindings rather than snapshots.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "How does @pinia/nuxt carry SSR store state to the client?",
    "options": [
      "Stores sync via cookies",
      "It serializes initial store state into the payload",
      "Clients refetch all actions",
      "State lives in CSS"
    ],
    "correctIndex": 1,
    "explanation": "Payload serialization bridges instances, so hydration adopts server state because the module emits it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "payload-extraction"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Which state should stay component-local in a plain ref?",
    "options": [
      "Auth user across pages",
      "Cart totals shared app-wide",
      "A hover/open flag only one component uses",
      "Theme preference"
    ],
    "correctIndex": 2,
    "explanation": "Scope should match sharing, so single-component UI stays local because wider sharing would need a shared source.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "What does useCookie default() provide on first visit?",
    "options": [
      "Prerendered content",
      "A server secret",
      "A session id",
      "The value used until a cookie is actually set"
    ],
    "correctIndex": 3,
    "explanation": "Defaults seed absent cookies, so first render has a value because there is nothing stored yet.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Why is cookie state visible to the server on later requests?",
    "options": [
      "Browsers send cookies with each request to the origin",
      "Nuxt reads localStorage server-side",
      "Cookies live in payloads only",
      "Servers poll browsers"
    ],
    "correctIndex": 0,
    "explanation": "Request carriage is the cookie mechanism, so SSR sees preferences because the browser attaches them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "What kind of state belongs in useState rather than a store?",
    "options": [
      "Complex cart workflows",
      "Simple shared SSR-friendly values without actions",
      "Persisted preferences alone",
      "Server database content"
    ],
    "correctIndex": 1,
    "explanation": "Lightweight sharing fits keys, so small values stay simple because stores add ceremony unjustified at that scale.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "How do Pinia actions differ in SSR role?",
    "options": [
      "Actions are CSS",
      "They run only in devtools",
      "They may run on server and their mutations serialize to the client",
      "Actions skip state"
    ],
    "correctIndex": 2,
    "explanation": "Server-executed actions shape initial state, so client hydration starts from server results because serialization follows.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "What is the main cost of over-sharing state globally?",
    "options": [
      "Types are removed",
      "Pages cannot render",
      "SSR is disabled",
      "Stale or coupled values become hard to reason about"
    ],
    "correctIndex": 3,
    "explanation": "Global scope hides ownership, so bugs multiply because every consumer can mutate shared values.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "What is the event argument in a Nitro handler?",
    "options": [
      "A CSS rule",
      "A Vue component instance",
      "The database schema",
      "The HTTP request/response context object for this call"
    ],
    "correctIndex": 3,
    "explanation": "Handlers receive one event per request, so helpers read from it because all request data hangs off that object.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "How does Nitro serialize a returned number from a handler?",
    "options": [
      "As the response body text",
      "As a page render",
      "As a redirect",
      "As an error always"
    ],
    "correctIndex": 0,
    "explanation": "Returned primitives become bodies, so scalar endpoints work because Nitro stringifies non-object returns.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "What does setResponseStatus(event, 201) accomplish?",
    "options": [
      "Creates a route",
      "Sets the HTTP status code of the response being built",
      "Starts a database transaction",
      "Prerenders the handler"
    ],
    "correctIndex": 1,
    "explanation": "Status is response metadata, so creation endpoints signal correctly because the eventual response carries it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Why do query values arrive as strings in getQuery results?",
    "options": [
      "Handlers cast automatically",
      "Nuxt encrypts numbers",
      "URLs are text, parsing does not coerce numbers",
      "Query is binary"
    ],
    "correctIndex": 2,
    "explanation": "Text transport preserves characters, so numeric interpretation is explicit because no typed channel exists.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "typescript-support"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "What does a repeated query key produce with getQuery?",
    "options": [
      "A nested object",
      "Only the last value always",
      "An error",
      "An array of its values"
    ],
    "correctIndex": 3,
    "explanation": "Multiplicity is preserved as arrays, so collectors can read all values because parsing keeps repeats.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "When is returning a plain object preferable to a string in an API?",
    "options": [
      "For JSON data contracts clients parse structurally",
      "For file downloads only",
      "Never for APIs",
      "For HTML pages only"
    ],
    "correctIndex": 0,
    "explanation": "Objects serialize to JSON with structure, so clients consume fields because typed payloads beat text scraping.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "What does throwing createError in a handler guarantee?",
    "options": [
      "A Vue error page HTML",
      "A structured HTTP error response with its status",
      "A silent 200",
      "A retry by Nitro"
    ],
    "correctIndex": 1,
    "explanation": "Server errors are protocol responses, so status and message travel because clients branch on them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Why separate a cached handler from a plain handler for a slow report?",
    "options": [
      "Caching renders HTML",
      "Plain handlers cannot return data",
      "defineCachedEventHandler replays expensive results within TTL",
      "Slow reports need pages"
    ],
    "correctIndex": 2,
    "explanation": "Replay avoids recompute, so expensive work is amortized because the wrapper stores responses.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "What is getRouterParams useful for over getRouterParam?",
    "options": [
      "Setting cookies",
      "Reading headers",
      "Parsing bodies",
      "Reading all named segments at once as an object"
    ],
    "correctIndex": 3,
    "explanation": "Plural access returns the whole map, so multi-segment routes destructure cleanly because one call gathers captures.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Why validate handler inputs instead of trusting client fields?",
    "options": [
      "Requests are untrusted input by definition",
      "Validation improves CSS",
      "Handlers cannot read bodies",
      "Clients always send correct types"
    ],
    "correctIndex": 0,
    "explanation": "Network input is adversarial, so checks protect logic because values arrive from strangers.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "What does event.context provide across middleware and handlers?",
    "options": [
      "Per-request shared storage on the event object",
      "Global server state",
      "Browser storage",
      "CSS scope"
    ],
    "correctIndex": 0,
    "explanation": "Context is attached to one request, so upstream middleware passes values downstream because both share the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "How does setHeader differ from appendHeader?",
    "options": [
      "They are identical",
      "set replaces a header value, append adds another",
      "append removes values",
      "set only works on requests"
    ],
    "correctIndex": 1,
    "explanation": "Replacement versus addition matters for multi-value headers, so choosing correctly preserves or overwrites because semantics differ.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Why read request headers with helpers instead of raw req?",
    "options": [
      "Helpers render HTML",
      "Raw req is unavailable anywhere",
      "Helpers normalize casing and preset-safe access",
      "Headers are routes"
    ],
    "correctIndex": 2,
    "explanation": "Portable helpers abstract runtimes, so header access works across presets because raw Node objects vary by host.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "What does readBody do with a JSON POST payload?",
    "options": [
      "Sets response cookies",
      "Returns query params merged",
      "Streams a file to disk",
      "Parses the request stream into an object"
    ],
    "correctIndex": 3,
    "explanation": "Bodies arrive as streams, so parsing materializes fields because handlers need structured input.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Why does getHeader match names case-insensitively?",
    "options": [
      "HTTP header names are case-insensitive tokens",
      "Nuxt lowercases URLs",
      "Cookies fold case",
      "Methods fold case"
    ],
    "correctIndex": 0,
    "explanation": "RFC semantics ignore case, so lookups normalize because senders may choose any casing.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "What is event.path useful for in middleware?",
    "options": [
      "Reading POST JSON",
      "Branching logic by the requested URL path",
      "Setting cookies",
      "Rendering pages"
    ],
    "correctIndex": 1,
    "explanation": "The path is parsed from the request target, so middleware can scope behaviour because routing data is on the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Why set cookies from server handlers rather than page JS?",
    "options": [
      "Handlers render faster",
      "JS cannot set cookies",
      "httpOnly session cookies are inaccessible to scripts by design",
      "Cookies are CSS"
    ],
    "correctIndex": 2,
    "explanation": "Server-set flags protect tokens, so scripts cannot steal them because httpOnly hides values from JS.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "What does deleteCookie accomplish?",
    "options": [
      "Lists all cookies",
      "Reads the cookie value",
      "Encrypts cookies",
      "Expires the cookie in the browser response"
    ],
    "correctIndex": 3,
    "explanation": "Deletion is an expired Set-Cookie, so logout clears state because the browser drops the token.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Why forward selected headers when proxying upstream in a handler?",
    "options": [
      "Upstream may need auth or locale context from the client",
      "Headers become body",
      "Proxying forbids headers",
      "Cookies are URLs"
    ],
    "correctIndex": 0,
    "explanation": "Selective forwarding preserves context, so upstream logic works because the original request metadata travels.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "What does event.node expose in Node-preset handlers?",
    "options": [
      "Vue refs",
      "Raw Node request/response objects as an escape hatch",
      "Browser window",
      "Database handles"
    ],
    "correctIndex": 1,
    "explanation": "Node presets allow low-level access, so advanced cases can drop to streams because the abstraction exposes them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Why is server-side validation mandatory even with client checks?",
    "options": [
      "Servers are faster",
      "Clients can be bypassed, servers must not trust request data",
      "Clients cannot validate",
      "Validation is only cosmetic"
    ],
    "correctIndex": 1,
    "explanation": "Trust boundaries sit at the network, so server checks are the real gate because any client can forge payloads.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "What distinguishes semantic validation from format validation?",
    "options": [
      "Semantics are CSS",
      "They are identical",
      "Semantics check meaning in context, format checks shape/pattern",
      "Format is server-only always"
    ],
    "correctIndex": 2,
    "explanation": "An email can be well-formed yet wrong for the account, so context checks go beyond pattern because meaning needs domain rules.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "When is 422 more fitting than 400 for a handler rejection?",
    "options": [
      "Server crash",
      "Malformed JSON syntax",
      "Missing route",
      "Well-formed request whose values fail business rules"
    ],
    "correctIndex": 3,
    "explanation": "Unprocessable content describes valid syntax with invalid values, so status communicates cause because clients branch on it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "What does sharing one schema between client and server achieve?",
    "options": [
      "Consistent rules and types on both sides",
      "Automatic rendering",
      "Encryption",
      "Static pages"
    ],
    "correctIndex": 0,
    "explanation": "One definition drives both layers, so drift disappears because a single source describes acceptable input.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "What does readValidatedBody throw on schema failure?",
    "options": [
      "A redirect to home",
      "A 400 error describing validation issues",
      "Silent undefined body",
      "A 200 with defaults"
    ],
    "correctIndex": 1,
    "explanation": "Validated reading fails closed, so handlers never proceed on bad input because the helper rejects before returning data.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "server-api"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Why coerce form strings explicitly before numeric schema checks?",
    "options": [
      "Schemas reject all input",
      "Numbers cannot be sent",
      "Form values arrive as strings, numbers need conversion rules",
      "Coercion is automatic everywhere"
    ],
    "correctIndex": 2,
    "explanation": "Transport text loses types, so explicit coercion defines acceptance because implicit guesses hide bugs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "What does a route validate function returning false produce?",
    "options": [
      "Prerendering",
      "A blank page",
      "A redirect home",
      "A 404 error for that navigation"
    ],
    "correctIndex": 3,
    "explanation": "Validation failure rejects the route record, so the error flow responds because the page must not render invalid params.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Why limit upload size on the server regardless of input accept attributes?",
    "options": [
      "Accept is a UI hint, attackers can send anything",
      "Files shrink automatically",
      "Browsers enforce server limits",
      "Multipart is capped by CSS"
    ],
    "correctIndex": 0,
    "explanation": "Client hints are advisory, so server caps protect resources because forged requests ignore the picker filter.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "What does allow-listing values prevent that block-listing misses?",
    "options": [
      "All attacks",
      "Unexpected values outside the known set",
      "Type errors",
      "Large payloads"
    ],
    "correctIndex": 1,
    "explanation": "Known-good enumeration is narrower, so surprises are rejected because unknown values fail by default.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Where should XSS-relevant encoding happen for user text in templates?",
    "options": [
      "In route params",
      "In CSS",
      "Vue interpolation escapes by default, raw HTML needs deliberate sanitization",
      "Never anywhere"
    ],
    "correctIndex": 2,
    "explanation": "Escaping is the rendering contract, so v-html demands intent because interpolation already neutralizes markup.",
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
    "question": "Why prevent default on a SPA form submit?",
    "options": [
      "To make it static",
      "To disable validation",
      "To stop a full-page native submission and handle it in JS",
      "To prerender the form"
    ],
    "correctIndex": 2,
    "explanation": "Native submits reload documents, so interception keeps the app alive because handling moves to the submit function.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "What does pending give a form UI during submission?",
    "options": [
      "A cookie",
      "The response body",
      "A route",
      "A signal to disable controls and show progress"
    ],
    "correctIndex": 3,
    "explanation": "Pending state reflects in-flight work, so duplicate submits can be blocked because the UI knows a request is running.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Why append files to FormData instead of JSON for uploads?",
    "options": [
      "Multipart encoding carries binary file parts with fields",
      "JSON cannot send text",
      "FormData prerenders",
      "Files become routes"
    ],
    "correctIndex": 0,
    "explanation": "Multipart separates files and fields, so browsers encode binary safely because JSON text cannot carry raw bytes cleanly.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "What can go wrong with fileInput.files[0] on submit?",
    "options": [
      "It always exists",
      "It is undefined when no file was chosen",
      "It becomes JSON",
      "It duplicates the file"
    ],
    "correctIndex": 1,
    "explanation": "Selection is optional until picked, so code must guard absence because index access on an empty list yields undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Where does form validation feedback belong after a server 400?",
    "options": [
      "In the URL",
      "Only in server logs",
      "Mapped back to fields beside the inputs",
      "In CSS"
    ],
    "correctIndex": 2,
    "explanation": "Users correct fields in context, so rendering errors inline fixes flow because the message is tied to its input.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Why reset or navigate after a successful submission?",
    "options": [
      "To hide errors",
      "To clear the server",
      "To reload CSS",
      "To reflect completion and prevent accidental resubmits"
    ],
    "correctIndex": 3,
    "explanation": "Terminal success needs a new state, so the UI advances because the previous form purpose is fulfilled.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "What does v-model on inputs give the submit handler?",
    "options": [
      "Current typed values in reactive form state",
      "Server response",
      "File contents parsed",
      "Route params"
    ],
    "correctIndex": 0,
    "explanation": "Two-way binding mirrors keystrokes, so submission reads live state because the model tracks the inputs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Why should submit handlers guard against double execution?",
    "options": [
      "Forms cannot submit twice",
      "Double clicks can create duplicate records",
      "Pending is decorative",
      "Servers dedupe always"
    ],
    "correctIndex": 1,
    "explanation": "Repeated POSTs duplicate effects, so disabling during pending prevents accidents because mutations are not idempotent by default.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "What is the role of name attributes in native FormData construction?",
    "options": [
      "They route forms",
      "They style inputs",
      "They label fields the server reads by key",
      "They encrypt values"
    ],
    "correctIndex": 2,
    "explanation": "Keys address parts, so server code finds fields because multipart is a keyed container.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "When is $fetch preferable to a native form action in a Nuxt SPA?",
    "options": [
      "Only without JavaScript",
      "Never in SPAs",
      "Only for GET pages",
      "When handling must stay client-side with typed state and errors"
    ],
    "correctIndex": 3,
    "explanation": "Programmatic submission preserves app state, so feedback and pending integrate because JS owns the flow.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "What does robots: 'noindex' ask crawlers to do?",
    "options": [
      "Hide it from users visually",
      "Block the server",
      "Delete the page",
      "Not index the page in search results"
    ],
    "correctIndex": 3,
    "explanation": "Indexing directives are advisory metadata, so search engines omit the URL because the robots tag requests exclusion.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Why set og:url alongside og:title?",
    "options": [
      "Social shares canonicalize to the intended URL",
      "It changes routing",
      "It sets cookies",
      "It encrypts links"
    ],
    "correctIndex": 0,
    "explanation": "Open Graph identity needs the canonical address, so shares resolve correctly because crawlers read og:url as the object id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "What does a canonical link prevent?",
    "options": [
      "Page caching",
      "Duplicate-content splitting across URL variants",
      "SSR",
      "Client routing"
    ],
    "correctIndex": 1,
    "explanation": "Variants compete in rankings, so declaring the master URL consolidates signals because crawlers follow the declaration.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Why does SSR-delivered head matter for crawlers?",
    "options": [
      "Head is in CSS",
      "Crawlers execute all JS",
      "First response carries title/meta without executing JS",
      "Meta needs hydration"
    ],
    "correctIndex": 2,
    "explanation": "Many bots limit JS, so server head ensures discovery because tags arrive in the initial document.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "What do htmlAttrs in useHead control?",
    "options": [
      "Routes",
      "HTTP headers",
      "Meta images",
      "Attributes on the root html element such as lang"
    ],
    "correctIndex": 3,
    "explanation": "Head config reaches document element attributes, so language declaration is possible because useHead models the full head scope.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "What is JSON-LD in head used for?",
    "options": [
      "Structured data describing the page for rich results",
      "Styling",
      "Routing",
      "State storage"
    ],
    "correctIndex": 0,
    "explanation": "Machine-readable descriptions enrich listings, so search features can parse them because the script type is dedicated.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Why unique titles per page?",
    "options": [
      "Titles route pages",
      "Search results and tabs distinguish pages",
      "SSR requires uniqueness",
      "CSS depends on titles"
    ],
    "correctIndex": 1,
    "explanation": "Duplication confuses users and rankings, so distinct titles identify content because the title is the primary label.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "What does twitter:card summary_large_image request?",
    "options": [
      "Noindex",
      "A video player",
      "A large preview card using the twitter image",
      "A static page"
    ],
    "correctIndex": 2,
    "explanation": "Card types shape social embeds, so choosing large requests that layout because platforms honor the meta.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Why set og:locale on multilingual pages?",
    "options": [
      "To change routes",
      "To translate Vue",
      "To set cookies",
      "To declare content language for social crawlers"
    ],
    "correctIndex": 3,
    "explanation": "Locale metadata disambiguates variants, so previews match language because crawlers read the declaration.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "What happens when nested components call useSeoMeta with conflicting titles?",
    "options": [
      "The innermost/latest application wins for that render scope",
      "Titles concatenate",
      "SSR fails",
      "Both appear in duplicate tags always"
    ],
    "correctIndex": 0,
    "explanation": "Head entries override by scope, so page-level calls refine defaults because the nearest meta takes precedence.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "What runtime is Nuxt DevTools intended for?",
    "options": [
      "Local development of a Nuxt project",
      "Production end users",
      "CI image building",
      "Static hosting"
    ],
    "correctIndex": 0,
    "explanation": "DevTools inspect the dev server and app internals, so they belong in development because production exposes internals unnecessarily.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "What does the Payload view in DevTools help diagnose?",
    "options": [
      "CSS specificity",
      "Serialized async-data keys and values for the current route",
      "DNS",
      "Database schemas"
    ],
    "correctIndex": 1,
    "explanation": "Stale or missing keys explain hydration behaviour, so inspecting payload resolves data mysteries because state is visible there.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Why check registered modules in DevTools first when a feature is missing?",
    "options": [
      "It installs packages",
      "Modules tab edits code",
      "It confirms whether the module actually loaded and its config",
      "It restarts Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Registration failures are common, so verifying presence separates config mistakes because the tab lists loaded modules.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "What can the timeline/performance views reveal?",
    "options": [
      "Git history",
      "User passwords",
      "Production traffic",
      "Long tasks and render timings during development"
    ],
    "correctIndex": 3,
    "explanation": "Profiling surfaces jank causes, so slow work is located because timings are recorded locally.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Why disable DevTools exposure in production deployments?",
    "options": [
      "It can expose project internals and debugging surfaces",
      "It slows CSS",
      "It breaks routing",
      "It needs a database"
    ],
    "correctIndex": 0,
    "explanation": "Inspection tools are attack surface, so production keeps them closed because internals should not ship to visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "security"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "What does the Pages/routes view help verify?",
    "options": [
      "Image formats",
      "Matched route records and params for the current URL",
      "Cookie flags",
      "Build hashes"
    ],
    "correctIndex": 1,
    "explanation": "Routing confusion resolves by seeing records, so matching is inspectable because DevTools lists resolved routes.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "pages"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "How do custom DevTools tabs from modules fit the model?",
    "options": [
      "Users edit DevTools core",
      "Tabs are CSS only",
      "Modules can contribute their own inspection panels",
      "Tabs replace pages"
    ],
    "correctIndex": 2,
    "explanation": "Extensibility lets tooling ship with features, so modules surface state because the framework hosts their panels.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Why open DevTools from the CLI in a fresh checkout?",
    "options": [
      "It deploys",
      "It builds production",
      "It lints files",
      "It starts or attaches the panel for the running project"
    ],
    "correctIndex": 3,
    "explanation": "The command wires the UI to the dev context, so inspection begins because the server and panel connect.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "What does an overview of versions in DevTools help rule out?",
    "options": [
      "Nuxt/Vue/module version mismatches",
      "Typographical page errors",
      "Slow APIs",
      "Missing images"
    ],
    "correctIndex": 0,
    "explanation": "Incompatible versions cause phantom bugs, so checking them first narrows causes because the environment is visible.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "When is DevTools more useful than console logs?",
    "options": [
      "For shipping products",
      "When inspecting payload, routes, modules or timings structured by the framework",
      "For CSS-only questions always",
      "In production"
    ],
    "correctIndex": 1,
    "explanation": "Structured internal state beats scattered prints, so targeted views answer framework questions because they read Nuxt internals.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "What does a deployment artifact from nuxi build represent?",
    "options": [
      "Source files needing the dev server",
      "A runnable or static output ready to host as built",
      "A database dump",
      "Git history"
    ],
    "correctIndex": 1,
    "explanation": "Build output is the deployable unit, so hosting runs artifacts because dev tooling is not part of prod delivery.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Why deploy one build artifact to staging and production with different env?",
    "options": [
      "Artifacts differ per host",
      "Env vars are compiled into CSS",
      "Runtime config separates environments without rebuilds",
      "Branches build automatically"
    ],
    "correctIndex": 2,
    "explanation": "Startup-injected config carries environment differences, so identical bytes serve both because values arrive at boot.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "What does previewing a build check that dev mode cannot?",
    "options": [
      "HMR speed",
      "Type inference",
      "File watching",
      "Production bundle behaviour from .output"
    ],
    "correctIndex": 3,
    "explanation": "Preview runs the artifact, so deployed behaviour is tested because dev transforms differ from build output.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Why set app.baseURL when hosting under /portal/?",
    "options": [
      "Routes and asset URLs must prefix with the subpath",
      "It changes the server port",
      "It enables SSR",
      "It sets cookies"
    ],
    "correctIndex": 0,
    "explanation": "Subpath hosting breaks absolute URLs, so base configuration aligns links because the prefix is part of every path.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "What kind of app should not choose the static preset?",
    "options": [
      "A docs site",
      "One needing live server API routes at request time",
      "A landing page",
      "A prerendered blog"
    ],
    "correctIndex": 1,
    "explanation": "Static output has no runtime handlers, so request-time APIs need a server preset because files cannot execute logic.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Why keep the previous build artifact for rollback?",
    "options": [
      "Hosts delete old builds only",
      "Artifacts auto-expire",
      "Redeploying it restores the last known-good version",
      "Rollback needs source edits"
    ],
    "correctIndex": 2,
    "explanation": "Immutable artifacts swap atomically, so reverting is redeploying bytes because the prior output is unchanged.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "What is a health endpoint for in deployment?",
    "options": [
      "It replaces monitoring",
      "It renders the homepage",
      "It stores metrics only",
      "Probes verify the server responds before traffic arrives"
    ],
    "correctIndex": 3,
    "explanation": "Cheap readiness checks gate release, so broken deploys are caught because the probe exercises the server.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Why do serverless presets accept cold starts?",
    "options": [
      "Instances spin up on demand from function artifacts",
      "They prerender everything",
      "They run Node forever",
      "They skip handlers"
    ],
    "correctIndex": 0,
    "explanation": "Pay-per-invocation trades latency, so first hits wake functions because no warm server persists.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "What parity matters between CI build and local build?",
    "options": [
      "Same screen size",
      "Same locked dependencies and commands produce the artifact",
      "Same time zones only",
      "Same browser"
    ],
    "correctIndex": 1,
    "explanation": "Reproducibility catches drift, so CI mirroring local commands ensures the shipped bytes match expectations because lockfiles pin inputs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "When should assets use a CDN URL in config?",
    "options": [
      "For server handlers",
      "For API routes",
      "When static assets are hosted separately from the app origin",
      "Never with Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Separate asset origins cut latency, so cdnURL points builds at them because asset URLs are generated centrally.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "What does @nuxt/test-utils setup() prepare for e2e tests?",
    "options": [
      "A browser download",
      "Only unit mocks",
      "A built Nuxt server instance tests can request",
      "Snapshot images"
    ],
    "correctIndex": 2,
    "explanation": "E2E needs a real server, so setup builds and boots one because HTTP-level tests require the artifact running.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "How does mountSuspended differ from plain Vue Test Utils mounting?",
    "options": [
      "It needs a browser always",
      "It skips rendering",
      "It runs in production",
      "It mounts inside a Nuxt app context with async setup support"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt context and suspense are provided, so composables work because the harness simulates the app environment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Why use url() in e2e tests instead of hard-coding localhost ports?",
    "options": [
      "The test server listens on a random assigned port",
      "Ports are secret",
      "URL is a route",
      "Hosts forbid localhost"
    ],
    "correctIndex": 0,
    "explanation": "Ephemeral ports avoid collisions, so the helper returns the actual base because setup chose it dynamically.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "What does registerEndpoint substitute in unit tests?",
    "options": [
      "DOM elements",
      "Handlers for $fetch/useFetch calls inside the mocked app",
      "CSS files",
      "Routes to pages"
    ],
    "correctIndex": 1,
    "explanation": "Fake endpoints answer in-process, so components fetch without a server because the registry intercepts calls.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Why prefer Vitest in Nuxt unit tests?",
    "options": [
      "It is a linter",
      "It renders browsers natively",
      "It integrates with Vite transforms and Nuxt test environment",
      "It builds production"
    ],
    "correctIndex": 2,
    "explanation": "Shared Vite pipeline simplifies SFC handling, so tests run in the same transform world because the ecosystem aligns.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "What does mockNuxtImport require to replace a composable?",
    "options": [
      "A server restart",
      "A CSS stub",
      "A route rename",
      "An explicit factory returning the mock implementation"
    ],
    "correctIndex": 3,
    "explanation": "Hoisted mocks need factories, so the double shape is declared because imports are rewritten before execution.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Why test server handlers through HTTP in e2e rather than only units?",
    "options": [
      "Routing, serialization and status behaviour are exercised end to end",
      "Units cannot import handlers",
      "HTTP is faster",
      "Handlers are components"
    ],
    "correctIndex": 0,
    "explanation": "Integration surfaces match real clients, so contract bugs appear because the whole stack participates.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "What file suffix convention do Nuxt test examples commonly use?",
    "options": [
      ".test.vue components",
      ".spec.ts files picked up by the test runner glob",
      ".only.ts",
      ".snap.js"
    ],
    "correctIndex": 1,
    "explanation": "Runner globs collect specs, so naming gates discovery because inclusion patterns are filename-based.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Why mountSuspended for a component awaiting useFetch in setup?",
    "options": [
      "It prerenders data",
      "Plain mount also awaits top-level fetches",
      "It awaits async setup inside a Nuxt context",
      "It stubs fetch automatically always"
    ],
    "correctIndex": 2,
    "explanation": "Async setup is suspended until resolution, so the harness must handle promises because mount returns after readiness.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "What is the main value of testing a Nitro handler with $fetch(url(...))?",
    "options": [
      "It mocks everything",
      "It tests CSS",
      "It skips routing",
      "It verifies real HTTP status and JSON contract of the endpoint"
    ],
    "correctIndex": 3,
    "explanation": "Black-box calls match consumers, so contract regressions surface because serialization and routing participate.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "What does an image provider do in @nuxt/image?",
    "options": [
      "Compiles CSS",
      "Stores passwords",
      "Creates routes",
      "Performs transforms such as resize/format for a source platform"
    ],
    "correctIndex": 3,
    "explanation": "Providers adapt to sources, so local files or CDNs transform consistently because the provider implements operations.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "What is a named preset in image configuration?",
    "options": [
      "Reusable modifier bundle applied by preset name",
      "A page layout",
      "A server route",
      "A font family"
    ],
    "correctIndex": 0,
    "explanation": "Presets standardize transforms, so repeated sizes stay consistent because modifiers are named once in config.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Why specify both width and height on NuxtImg?",
    "options": [
      "It enables SSR",
      "The aspect ratio reserves space and prevents layout shift",
      "It compresses twice",
      "It sets routes"
    ],
    "correctIndex": 1,
    "explanation": "Reserved boxes stabilize layout, so the page does not jump when the image loads because dimensions fix the ratio.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "When should the primary hero image not be lazy?",
    "options": [
      "Only for icons",
      "Never lazily load images",
      "When it is above the fold and affects LCP",
      "In lists below fold"
    ],
    "correctIndex": 2,
    "explanation": "Eager loading prioritizes first paint, so hero delivery speeds perceived load because the browser fetches immediately.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "What does fit: 'cover' modifier generally do?",
    "options": [
      "Adds blur",
      "Stretches to exact pixels",
      "Removes background",
      "Crops filled dimensions keeping aspect ratio"
    ],
    "correctIndex": 3,
    "explanation": "Cover fills the box by cropping, so layout stays exact because overflow is trimmed rather than distorted.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Why prefer format negotiation with picture sources?",
    "options": [
      "Browsers pick supported modern formats with fallback",
      "It disables images",
      "It changes dimensions automatically",
      "It encrypts files"
    ],
    "correctIndex": 0,
    "explanation": "Source selection is capability-based, so AVIF/WebP reach capable browsers because fallbacks remain for others.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "What does a blur placeholder provide while loading?",
    "options": [
      "The full image faster",
      "A low-quality preview smoothing perceived wait",
      "Alt text",
      "A route"
    ],
    "correctIndex": 1,
    "explanation": "Smoothed previews mask network delay, so perceived quality rises because a tiny stand-in fills the box.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Why configure providers for remote images?",
    "options": [
      "Providers replace src",
      "Remote URLs become local files automatically",
      "Transforms happen at the remote platform or proxy by provider rules",
      "Domains never need checks"
    ],
    "correctIndex": 2,
    "explanation": "Remote optimization is delegated, so provider settings target external services because local IPX cannot process arbitrary hosts the same way.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "What does densities=\"1x 2x\" on NuxtImg enable?",
    "options": [
      "Lazy loading",
      "Two images side by side",
      "Double width layout",
      "Retina variants served per device pixel ratio"
    ],
    "correctIndex": 3,
    "explanation": "Density candidates match displays, so sharp screens get sharper files because srcset descriptors guide choice.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Why set alt text even with optimized images?",
    "options": [
      "Accessibility and fallback when images fail",
      "SEO only",
      "It replaces src",
      "It enables caching"
    ],
    "correctIndex": 0,
    "explanation": "Text equivalents serve non-visual access, so meaning survives missing visuals because alt is the contract.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "What does @nuxt/fonts mainly change about webfont delivery?",
    "options": [
      "Fonts are self-hosted/optimized instead of runtime third-party requests",
      "CSS is removed",
      "Fonts become images",
      "Routes gain fonts"
    ],
    "correctIndex": 0,
    "explanation": "Local delivery cuts third-party latency and privacy leaks, so control moves to the build because assets are bundled.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "Why restrict font weights in families config?",
    "options": [
      "Weights change text meaning",
      "Only needed faces download, reducing payload",
      "It enables SSR text",
      "It sets routes"
    ],
    "correctIndex": 1,
    "explanation": "Each weight is a file, so enumeration trims bytes because unused faces are never fetched.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "What does font-display: swap prioritize?",
    "options": [
      "Never loading fonts",
      "Blank text until perfect",
      "Showing fallback text fast, swapping when ready",
      "Static rendering"
    ],
    "correctIndex": 2,
    "explanation": "Swap trades a flash for readability, so content appears immediately because the fallback renders first.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Why adjust fallback font metrics in @nuxt/fonts?",
    "options": [
      "It prerenders text",
      "It changes family names",
      "It encrypts fonts",
      "Fallbacks closer to the real font reduce layout shift on swap"
    ],
    "correctIndex": 3,
    "explanation": "Metric matching narrows reflow, so the swap jump shrinks because advances approximate the loaded face.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "What does a variable font offer over discrete weights?",
    "options": [
      "A weight range in one file, interpolated by the browser",
      "No CSS needed",
      "Server rendering",
      "Automatic translation"
    ],
    "correctIndex": 0,
    "explanation": "One variable file spans weights, so payload drops because interpolation replaces multiple static files.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Why subset a font for a single-language site?",
    "options": [
      "Subsets change spelling",
      "Fewer glyphs mean smaller files to download",
      "It enables routes",
      "It removes fallbacks"
    ],
    "correctIndex": 1,
    "explanation": "Unused scripts are dead bytes, so subsetting trims payload because glyph coverage matches the content.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "What does preloading a critical font accomplish?",
    "options": [
      "It caches routes",
      "It renders text on the server",
      "It starts the font fetch early for above-fold text",
      "It compresses CSS"
    ],
    "correctIndex": 2,
    "explanation": "Early fetch shortens the swap window, so first paint stabilizes sooner because the browser prioritizes the file.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "Why keep a sensible fallback stack in CSS font-family?",
    "options": [
      "They replace @font-face",
      "Fallbacks are decorative",
      "Stacks set routes",
      "If the webfont fails, a system face still renders text"
    ],
    "correctIndex": 3,
    "explanation": "Failure must degrade gracefully, so secondary families guarantee readable text because the primary may never arrive.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "What privacy benefit follows from self-hosting fonts?",
    "options": [
      "Visitors no longer contact the font provider on each page",
      "Fonts become secret",
      "IPs are hidden by Nuxt",
      "CSS is encrypted"
    ],
    "correctIndex": 0,
    "explanation": "Third-party requests leak IPs and referrers, so localizing removes that channel because requests stay first-party.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "security"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "When is font-display: optional a sensible choice?",
    "options": [
      "For hero headlines always",
      "When avoiding swap reflow matters more than getting the brand font",
      "When fonts never load",
      "For print only"
    ],
    "correctIndex": 1,
    "explanation": "Optional may skip loading after a short window, so layout stays stable because fallback is accepted quickly.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "How does scoped CSS avoid leaking between components?",
    "options": [
      "Selectors are deleted after render",
      "A per-component hash attribute is added to selectors and elements",
      "CSS runs only on the server",
      "Class names become routes"
    ],
    "correctIndex": 1,
    "explanation": "Hash attributes bind rules to one component, so leakage stops because matching requires that marker.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "What problem does :deep() solve in scoped styles?",
    "options": [
      "Font loading",
      "Global resets",
      "Styling elements inside child components past their scope boundary",
      "Route transitions"
    ],
    "correctIndex": 2,
    "explanation": "Child internals lack the parent hash, so deep selectors pierce because scope would otherwise block them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "What does a CSS module class binding give a component?",
    "options": [
      "Server-rendered state",
      "A global utility class",
      "A new route",
      "A generated unique class name exposed via $style"
    ],
    "correctIndex": 3,
    "explanation": "Modules hash names locally, so collisions vanish because the binding resolves the generated identifier.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "Why does order matter for global stylesheets in nuxt.config css?",
    "options": [
      "Later sheets win equal-specificity ties in the cascade",
      "Order raises specificity",
      "The first file blocks the rest",
      "Nuxt sorts them alphabetically"
    ],
    "correctIndex": 0,
    "explanation": "Cascade falls back to source order, so registration sequence decides ties because specificity is equal.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "What can a css config entry point at besides a project file?",
    "options": [
      "A server handler",
      "A CSS file inside node_modules referenced by package path",
      "A page component",
      "A database table"
    ],
    "correctIndex": 1,
    "explanation": "Bundler resolution handles package paths, so library styles join the bundle because Vite resolves the import.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "How does a useHead stylesheet link differ from a css config entry?",
    "options": [
      "Config CSS skips the cascade",
      "Head links cannot load CSS",
      "Head link is a plain document link, config CSS is bundled/processed",
      "Both are identical"
    ],
    "correctIndex": 2,
    "explanation": "Bundling transforms and orders assets, while a link just references, so processing differs because one pipeline owns the file.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "Which part of a child component can parent scoped CSS style?",
    "options": [
      "Nothing at all",
      "Every internal element",
      "Only text nodes",
      "The child root element, which inherits the parent scope attribute"
    ],
    "correctIndex": 3,
    "explanation": "Root nodes carry parent scope for layout, so outer styling applies because Vue marks the child root.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "What does an unscoped style block in any component do?",
    "options": [
      "Applies globally wherever that component is included",
      "Applies only on the server",
      "Deletes scoped rules",
      "Becomes a route style"
    ],
    "correctIndex": 0,
    "explanation": "No scope attribute means no isolation, so rules leak app-wide because the cascade sees plain selectors.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "What happens to url() asset references inside bundled CSS?",
    "options": [
      "They stay exactly as typed always",
      "They are resolved and can be hashed/rewritten by the bundler",
      "They become routes",
      "They are stripped"
    ],
    "correctIndex": 1,
    "explanation": "Vite processes asset references, so emitted URLs are reliable because files are copied with generated names.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "Why does a utility CSS framework need build scanning?",
    "options": [
      "Scanning sets routes",
      "Utilities are hand-written global CSS",
      "Only classes found in source/templates are generated",
      "It replaces components"
    ],
    "correctIndex": 2,
    "explanation": "Generation is content-driven, so used utilities exist because the scanner reads templates for class usage.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "What does fallbackLocale govern in @nuxtjs/i18n?",
    "options": [
      "Server language",
      "Default route",
      "Locale used when a message key is missing in the active locale",
      "Font family"
    ],
    "correctIndex": 2,
    "explanation": "Missing keys degrade to the fallback, so users see usable text because one locale backs up the others.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "How does interpolation work in a message like \"Hello {name}\"?",
    "options": [
      "Keys are URLs",
      "CSS replaces braces",
      "Routes fill braces",
      "Named values passed to t() replace the placeholders"
    ],
    "correctIndex": 3,
    "explanation": "Named formatting substitutes values, so messages stay reusable because placeholders bind at call time.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "What does a pipe-separated plural message provide?",
    "options": [
      "Alternative forms chosen by count at runtime",
      "Two routes",
      "Fallback fonts",
      "Cookie values"
    ],
    "correctIndex": 0,
    "explanation": "Plural choices are selected by number, so grammar adapts because count drives form selection.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "Why configure detectBrowserLanguage?",
    "options": [
      "It translates messages automatically",
      "First visits can redirect to the browser-preferred locale",
      "It sets fonts",
      "It prerenders pages"
    ],
    "correctIndex": 1,
    "explanation": "Browser signals seed the locale, so newcomers land correctly because the redirect chooses before first render.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "seo-meta"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "What do nested message keys such as home.hero.title express?",
    "options": [
      "A CSS selector",
      "A route path",
      "A hierarchy inside the locale message object",
      "A file path"
    ],
    "correctIndex": 2,
    "explanation": "Dot paths address nested objects, so messages organize by section because lookup walks the tree.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "Why define locales as objects with code and name?",
    "options": [
      "Names encrypt messages",
      "Names become routes",
      "Codes are CSS",
      "Code drives routing/storage while name labels a switcher"
    ],
    "correctIndex": 3,
    "explanation": "Machine code and human label serve different layers, so both fields exist because switchers show names while URLs use codes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "What does strategy no_prefix leave unchanged when switching locale?",
    "options": [
      "URLs stay unprefixed, only messages/context change",
      "Everything including files",
      "Routes are removed",
      "Cookies are cleared"
    ],
    "correctIndex": 0,
    "explanation": "No prefix means locale is contextual not structural, so paths persist because routing ignores locale.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "Why persist the chosen locale in a cookie?",
    "options": [
      "Cookies translate text",
      "Later visits and SSR know the preference immediately",
      "Routes need cookies",
      "SSR cannot read locale otherwise ever"
    ],
    "correctIndex": 1,
    "explanation": "Request-carried preference enables correct first paint, so SSR renders the chosen language because the cookie arrives.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "What does lazy loading of locale messages trade off?",
    "options": [
      "No fallback",
      "Worse translations",
      "Smaller initial bundles for on-switch loading cost",
      "Static pages"
    ],
    "correctIndex": 2,
    "explanation": "Per-locale chunks defer bytes, so first load shrinks because unused languages wait for demand.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "Why give every locale the same message keys?",
    "options": [
      "Servers require it legally",
      "Keys become routes",
      "CSS needs parity",
      "Fallback and parity checks rely on a shared key contract"
    ],
    "correctIndex": 3,
    "explanation": "A common contract keeps switching safe, so missing keys are detectable because completeness is measurable per locale.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "What does route-level code splitting buy a Nuxt app?",
    "options": [
      "Static HTML for APIs",
      "All JS in one file always",
      "No hydration ever",
      "Each page downloads its chunk on demand/prefetch"
    ],
    "correctIndex": 3,
    "explanation": "Per-route chunks defer bytes, so initial load shrinks because unused pages are not downloaded up front.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "Why does tree-shaking matter for client bundle size?",
    "options": [
      "Unused exports are dropped from shipped code",
      "It compresses images",
      "It prerenders routes",
      "It caches cookies"
    ],
    "correctIndex": 0,
    "explanation": "Dead code elimination removes unreferenced modules, so bundles shrink because only used exports survive.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "typescript-support"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "What inflates SSR HTML weight beyond markup?",
    "options": [
      "CSS resets",
      "Large serialized payload/state embedded in the document",
      "Route names",
      "Alt text"
    ],
    "correctIndex": 1,
    "explanation": "Payload duplication grows first response, so lean state matters because every byte ships before hydration.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "How does prefetching a visible NuxtLink help navigation?",
    "options": [
      "It disables JS",
      "It renders the target page visibly",
      "The target chunk/data may arrive before click",
      "It prerenders on the server"
    ],
    "correctIndex": 2,
    "explanation": "Anticipatory loading hides latency, so clicks feel instant because work happened during dwell time.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "Why prerender popular stable pages for performance?",
    "options": [
      "Payloads vanish",
      "They become dynamic",
      "JS is removed",
      "Static files serve from CDN with no render cost"
    ],
    "correctIndex": 3,
    "explanation": "Baked files skip origin work, so repeats are cheap because delivery is purely static.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "What does SWR caching contribute at scale?",
    "options": [
      "Fewer origin renders for repeated requests inside the window",
      "Bigger bundles",
      "Client-only rendering",
      "New routes"
    ],
    "correctIndex": 0,
    "explanation": "Replay within TTL absorbs traffic, so origin load drops because handlers run less often.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "Why lazy-load below-fold images?",
    "options": [
      "Images become routes",
      "Offscreen bytes should not compete with first paint",
      "Alt text improves",
      "SSR is faster by itself"
    ],
    "correctIndex": 1,
    "explanation": "Deferral prioritizes visible content, so LCP resources win bandwidth because lazy files wait for proximity.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "What is the performance cost of a global client plugin importing a large library?",
    "options": [
      "Nothing, plugins are free",
      "Only the plugin page pays",
      "Every page pays its download/parse cost",
      "It prerenders faster"
    ],
    "correctIndex": 2,
    "explanation": "Universal client code ships everywhere, so heavy imports tax all routes because the plugin runs app-wide.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "How does payload extraction help repeated static navigation?",
    "options": [
      "It disables routing",
      "It removes hydration",
      "It enlarges HTML",
      "Data files cache separately from HTML shells"
    ],
    "correctIndex": 3,
    "explanation": "Separated data caches independently, so transitions reuse bytes because files are addressed separately.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "Why measure bundle/route timing before optimizing?",
    "options": [
      "Guesses often target the wrong bottleneck",
      "Measurement changes code automatically",
      "DevTools require numbers",
      "SSR forbids intuition"
    ],
    "correctIndex": 0,
    "explanation": "Profiling locates real cost, so effort lands where latency lives because assumptions mislead.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "devtools"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "Why is interpolating user text safer than v-html with the same text?",
    "options": [
      "Interpolation escapes markup, v-html inserts it as HTML",
      "v-html encrypts",
      "Interpolation is faster only",
      "Both execute scripts equally"
    ],
    "correctIndex": 0,
    "explanation": "Escaping neutralizes tags, so injected markup becomes inert text because Vue sets text content not innerHTML.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "What should a signup handler store instead of the raw password?",
    "options": [
      "The password in runtimeConfig",
      "A salted password hash compared at login",
      "The password in a cookie",
      "Plain text in the database"
    ],
    "correctIndex": 1,
    "explanation": "Hashes are one-way verifiers, so database leaks do not reveal passwords because reversal is infeasible.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "Why issue a new session id after login succeeds?",
    "options": [
      "To cache pages",
      "To change the URL",
      "Prevent session fixation from pre-login cookie planting",
      "To prerender dashboards"
    ],
    "correctIndex": 2,
    "explanation": "Rotating identifiers breaks fixation, so attacker-known ids die at authentication because the server replaces them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "What does the Secure cookie attribute enforce?",
    "options": [
      "SameSite policy",
      "Cookie encryption at rest",
      "httpOnly behaviour",
      "Cookie only sent over HTTPS"
    ],
    "correctIndex": 3,
    "explanation": "Transport restriction limits interception, so tokens ride encrypted channels because plaintext HTTP is refused.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "Why allow-list hosts when a handler fetches a user-supplied URL?",
    "options": [
      "Prevent SSRF to internal services",
      "Speed fetches",
      "Enable prerender",
      "Hide URLs"
    ],
    "correctIndex": 0,
    "explanation": "Arbitrary URLs reach internal metadata, so host allow-lists confine egress because the server must not be an open proxy.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "What do security response headers like X-Content-Type-Options mitigate?",
    "options": [
      "CSS specificity",
      "MIME sniffing attacks on served content",
      "Route confusion",
      "Cookie expiry"
    ],
    "correctIndex": 1,
    "explanation": "Declared types stop reinterpretation, so browsers honor intent because sniffing is disabled by header.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-routes"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "Why rate-limit login attempts on the server?",
    "options": [
      "Cache sessions",
      "Improve UX copy",
      "Blunt credential brute force independent of client behaviour",
      "Prerender login"
    ],
    "correctIndex": 2,
    "explanation": "Attackers ignore UI throttles, so server counters enforce delays because the endpoint is the choke point.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "What does SameSite=Lax mainly prevent for cookies?",
    "options": [
      "Session expiry",
      "Reading cookies in JS",
      "HTTPS interception",
      "Cross-site POSTs carrying the cookie in many cases"
    ],
    "correctIndex": 3,
    "explanation": "Lax withholds cookies on cross-site POST, so forged forms lose credentials because top-level GET is the exception.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "Why proxy a third-party API key through a Nitro handler instead of the browser?",
    "options": [
      "The key stays server-only while clients call your endpoint",
      "Keys work faster in browsers",
      "Proxying hides routes",
      "Browsers encrypt keys"
    ],
    "correctIndex": 0,
    "explanation": "Any client-visible key is public, so server mediation protects it because credentials never serialize to visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "What is the safest handling of a password-check timing leak?",
    "options": [
      "String-compare and return early",
      "Compare hashes with constant-time-aware verification libraries",
      "Log attempts to clients",
      "Cache passwords in cookies"
    ],
    "correctIndex": 1,
    "explanation": "Early exits leak prefix matches, so library verifiers avoid shortcuts because timing must not become an oracle.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "```\napp/pages/settings.vue\napp/components/UserMenu.vue\nserver/api/profile.ts\n```\nA new hire asks what kind of project this structure suggests. What is it?",
    "options": [
      "A plain CSS library",
      "A Nuxt app with pages, a component and a Nitro endpoint",
      "An unconfigured Vue template with dead files",
      "A static image folder"
    ],
    "correctIndex": 1,
    "explanation": "Pages plus server/api is the Nuxt shape, because routing and API conventions are built into those folders.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "```bash\nnpx nuxi@latest init harbour-app\ncd harbour-app\nnpx nuxi dev\n```\nWhat does the second command do after entering the folder?",
    "options": [
      "Deletes generated types",
      "Publishes to production",
      "Starts the local development server",
      "Creates a GitHub repository"
    ],
    "correctIndex": 2,
    "explanation": "nuxi dev runs the dev server, because init only scaffolds files and does not start a server.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch('/api/clock')\n```\nOn an SSR page load, where and when is this request made?",
    "options": [
      "Never, because Nuxt caches forever",
      "Only after a button click",
      "Only inside a service worker",
      "On the server first, then its result is reused on the client"
    ],
    "correctIndex": 3,
    "explanation": "useFetch is universal, so SSR executes it server-side because the first HTML should include the data.",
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
    "question": "```\napp/pages/catalogue/[sku].vue\n```\nA visitor opens /catalogue/A42. Which Nuxt capability makes this URL work without manual route config?",
    "options": [
      "File-based routing",
      "CSS modules",
      "Image optimization",
      "Type generation"
    ],
    "correctIndex": 0,
    "explanation": "The bracketed folder becomes a route parameter, because Nuxt maps the pages tree to URLs automatically.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "dynamic-routes"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({})\n```\nA teammate expects an empty config to provide routing and SSR defaults. Are they right?",
    "options": [
      "No, an empty config disables Nuxt features",
      "Yes, Nuxt conventions supply defaults when options are omitted",
      "Only if pages are added manually to a router",
      "Only in a static preset"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt is convention-driven, so an empty config still enables the default systems because defaults fill the gaps.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nuxt-config"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "```\nserver/api/status.ts returns { ok: true }\napp/pages/status.vue awaits /api/status\n```\nWhat does this pairing show about Nuxt?",
    "options": [
      "Pages cannot call server code",
      "Nuxt requires a separate repository per endpoint",
      "Client pages and server endpoints can ship in one project",
      "Server files render templates"
    ],
    "correctIndex": 2,
    "explanation": "One repo contains both layers, because Nitro routes sit beside Vue pages in the same application.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "server-api"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n```\nThe team then wants to try that exact production output locally. Which follow-up fits Nuxt?",
    "options": [
      "Run the preview command for the built app",
      "Switch back to dev mode only",
      "Delete the .output folder",
      "Run nuxi init again"
    ],
    "correctIndex": 3,
    "explanation": "Preview serves the production build, because dev mode differs in bundling and rendering from the built artifact.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "deployment"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "```\napp/app.vue contains only <NuxtPage />\napp/pages/help.vue exists\n```\nA request for /help renders help.vue. Which integration explains this?",
    "options": [
      "NuxtPage displays the route matched from the pages directory",
      "help.vue is imported by hand in app.vue",
      "The server routes file renders it",
      "Vue Router is configured inside help.vue"
    ],
    "correctIndex": 0,
    "explanation": "The outlet plus file routing pair up, because NuxtPage renders whichever page the current route matches.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({ ssr: false })\n```\nA marketing lead still expects indexed copy on first paint. What problem arises?",
    "options": [
      "SSR false disables JavaScript entirely",
      "First HTML is mostly a client shell, so crawlers may see less content immediately",
      "The app cannot have pages",
      "Nuxt refuses to build"
    ],
    "correctIndex": 1,
    "explanation": "Disabling SSR trades first-paint HTML for client rendering, because the browser must run the app before content appears.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "```\nnpx nuxi info\n```\nA support engineer runs this in a broken checkout. What does it help reveal?",
    "options": [
      "A list of production secrets",
      "The content of a database backup",
      "Versions and environment details for diagnosing the project",
      "Every user session"
    ],
    "correctIndex": 2,
    "explanation": "nuxi info reports setup diagnostics, because version mismatches are a common cause of confusing failures.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "```\npublic/img/ferry.png\napp/pages/index.vue uses src=\"/img/ferry.png\"\n```\nWhat URL serves the image in production?",
    "options": [
      "/assets/img/ferry.png",
      "/public/img/ferry.png",
      "/img/ferry.png, copied from the public tree",
      "It is inlined as a component"
    ],
    "correctIndex": 2,
    "explanation": "The public folder maps to the site root, so its inner path becomes the URL path directly.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "```\napp/assets/css/main.css\nnuxt.config css: [\"~/assets/css/main.css\"]\n```\nWhat does the ~ alias resolve to here?",
    "options": [
      "node_modules/",
      "The public/ folder",
      ".output/",
      "The app/ source directory"
    ],
    "correctIndex": 3,
    "explanation": "In Nuxt 4, ~ points at the app source directory, because that is the default srcDir for application code.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "```\nshared/types/Booking.ts\nexport interface Booking { id: string }\n```\nA server handler and a page both import this type. Why is shared/ suitable?",
    "options": [
      "Types in shared/ become routes",
      "It is reachable from both app and server code",
      "shared/ files run in the browser only",
      "It is copied to public/"
    ],
    "correctIndex": 0,
    "explanation": "Shared code is designed for both runtimes, so a type used by client and server belongs there rather than in one side only.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "```bash\nrm -rf .nuxt\nnpx nuxi dev\n```\nWhat does Nuxt do on startup?",
    "options": [
      "Fails because .nuxt is source code",
      "Regenerates .nuxt artifacts such as types and tsconfig",
      "Deletes app/pages",
      "Publishes the site"
    ],
    "correctIndex": 1,
    "explanation": "The .nuxt folder is generated, so removing it is safe because prepare and dev recreate it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "typescript-support"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "```\nserver/utils/formatPrice.ts\nserver/api/prices.ts calls formatPrice(100)\n```\nWhy does this placement work for a server-only helper?",
    "options": [
      "It is served as a static asset",
      "It becomes a page route",
      "server/utils is part of the Nitro side of the project",
      "It runs only after hydration"
    ],
    "correctIndex": 2,
    "explanation": "Helpers used by handlers live on the server side, because Nitro auto-imports server utilities into handlers.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "```\napp/layouts/default.vue\napp/pages/index.vue (no layout meta)\n```\nWhich layout wraps the home page?",
    "options": [
      "app.vue replaces the layout",
      "No layout at all",
      "error.vue",
      "default.vue, because no layout is selected"
    ],
    "correctIndex": 3,
    "explanation": "default is the fallback layout, so a page without layout meta inherits that shell.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "layouts"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "```\n.output/public/index.html exists after build\n.output/server/index.mjs exists\n```\nA Node host starts the app with which file?",
    "options": [
      "app/app.vue",
      ".nuxt/tsconfig.json",
      ".output/server/index.mjs",
      "public/index.html"
    ],
    "correctIndex": 0,
    "explanation": "The node-server preset entry is in .output/server, because that is the deployable Nitro server artifact.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "```\nmodules/badge/index.ts\nnuxt.config modules: [\"~/modules/badge\"]\n```\nWhere did the developer put a local module?",
    "options": [
      "Inside app/pages/",
      "In the project modules/ folder at the root",
      "Inside public/",
      "Inside .nuxt/"
    ],
    "correctIndex": 1,
    "explanation": "Local modules live in the root modules/ directory, because modules extend the build rather than render pages.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */ .hero { color: navy; }\n```\nThe file is registered in nuxt.config css. A student moves it to public/main.css and keeps the same config entry. What changes?",
    "options": [
      "NuxtPage stops rendering",
      "Nothing, public and assets are identical",
      "The config path no longer points at that file in app/assets",
      "Styles become scoped"
    ],
    "correctIndex": 2,
    "explanation": "Registration points at the assets location, so moving the file breaks that reference because lookup is by path.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\nlayers/marketing/app/pages/landing.vue\nproject extends ./layers/marketing, project has no landing page\n```\nA visitor opens /landing. What renders?",
    "options": [
      "The error page",
      "A 404, layers cannot provide pages",
      "app.vue alone with empty outlet",
      "The layer page, inherited through extends"
    ],
    "correctIndex": 3,
    "explanation": "Layers contribute app files to the project, so an unoverridden layer page is a real route.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ app: { head: { title: 'Harbour' } } })\n```\nNo page calls useHead. What title does a rendered page show?",
    "options": [
      "package.json name",
      "An empty title",
      "The URL path",
      "Harbour, from the global app.head default"
    ],
    "correctIndex": 3,
    "explanation": "Global head defaults apply app-wide, so pages without their own title inherit the configured one.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/image', '~/modules/analytics']\n```\nDuring dev start, when do these modules run their setup?",
    "options": [
      "At startup, before the app is served, in registration order",
      "On first click",
      "Only in the browser",
      "After every navigation"
    ],
    "correctIndex": 0,
    "explanation": "Modules are build-time extensions, so their setup runs when Nuxt loads config because they mutate the build pipeline.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```ts\ndevServer: { port: 4000 }\n```\nA developer runs nuxi dev. Where is the site served?",
    "options": [
      "On port 443 by default",
      "On port 4000 of the local dev server",
      "Only inside .output",
      "Port is ignored without a module"
    ],
    "correctIndex": 1,
    "explanation": "devServer.port overrides the default dev port, because the CLI reads that config when starting the server.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { headers: { 'X-App': 'ferry' } } }\n```\nA browser calls /api/times. What response header appears?",
    "options": [
      "Content-Type text/html forced",
      "Cache-Control from the page",
      "X-App: ferry",
      "No header, routeRules cannot set headers"
    ],
    "correctIndex": 2,
    "explanation": "Header route rules are applied by Nitro, so matching responses carry the configured header.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "caching"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/a.css', '~/assets/b.css']\n/* both set h1 color */\n```\nWhich stylesheet wins for an h1 with equal specificity?",
    "options": [
      "Only scoped styles apply",
      "a.css, first registered always wins",
      "Neither, order is ignored",
      "b.css, later in the array"
    ],
    "correctIndex": 3,
    "explanation": "CSS cascade order follows registration order, so the later file wins ties because equal specificity falls back to source order.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "```ts\nalias: { '@ui': './app/ui' }\n// page imports @ui/Button.vue\n```\nWhat does this import resolve to?",
    "options": [
      "The Button component under app/ui",
      "A server route",
      "A public asset URL",
      "node_modules/@ui"
    ],
    "correctIndex": 0,
    "explanation": "Custom aliases are resolved by the bundler, so @ui maps to the configured folder for all imports.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "```ts\ntypescript: { typeCheck: true }\n// a page has a type error\nnpx nuxi build\n```\nWhat happens in the build?",
    "options": [
      "Types are silently ignored",
      "The build reports the type error",
      "The error becomes a runtime warning only",
      "Nuxt rewrites the page"
    ],
    "correctIndex": 1,
    "explanation": "Enabling typeCheck makes the checker part of the build, so errors surface because the build now validates types.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({\n  vite: { define: { APP_VERSION: '\"1.2\"' } }\n})\n```\nCode reading APP_VERSION in the client bundle gets what?",
    "options": [
      "undefined, vite key is ignored",
      "A runtime fetch from the server",
      "The replaced literal value 1.2 at bundle time",
      "The package.json version automatically"
    ],
    "correctIndex": 2,
    "explanation": "Vite define performs build-time replacement, so the identifier is substituted because it is resolved during bundling.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "```ts\nssr: true,\nrouteRules: { '/checkout': { ssr: false } }\n```\nA first visit to /checkout is rendered how?",
    "options": [
      "By the server middleware only",
      "Fully on the server like other routes",
      "Prerendered to static HTML",
      "Client-side only, this route opts out of SSR"
    ],
    "correctIndex": 3,
    "explanation": "Per-route ssr overrides the global setting, so /checkout hydrates from a client shell because that route opted out.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "rendering-modes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "```ts\ndir: { app: 'client' }\n```\nThe project moves pages to client/pages. What must the developer remember?",
    "options": [
      "Nuxt reads pages from the configured app directory, not app/",
      "Pages still work because folders are magic",
      "Only nuxt.config is scanned",
      "client/ must be under public/"
    ],
    "correctIndex": 0,
    "explanation": "Changing dir.app relocates the source root, so pages are discovered under client/ because routing scans that tree.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "```\n# production server env after build\nNUXT_API_SECRET=prod-secret\n```\nThe built server restarts. What does useRuntimeConfig().apiSecret return in a handler?",
    "options": [
      "prod-secret, read at server start",
      "The value baked at build time only",
      "undefined until a client sets it",
      "A value from app.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Runtime overrides apply on restart, so the new environment value wins because config is read at startup.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "```ts\n// server/api/me.ts\nexport default defineEventHandler((event) => useRuntimeConfig(event).sessionSecret)\n```\nWhy is the event passed here?",
    "options": [
      "To fetch the page payload",
      "To read request-scoped runtime config inside Nitro",
      "To expose the secret to the client",
      "To enable prerendering"
    ],
    "correctIndex": 1,
    "explanation": "Handlers have no component context, so the event carries config access because Nitro resolves it per request.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { api: { url: '/api' } } }\n// page: useRuntimeConfig().public.api.url\n```\nThe deployment sets the matching NUXT_PUBLIC_ override. What changes?",
    "options": [
      "The CSS bundle",
      "The route table",
      "The nested public url value at runtime",
      "The server middleware"
    ],
    "correctIndex": 2,
    "explanation": "Nested public keys map to underscored env names, so the override replaces the nested value at startup.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "```ts\nconst c = useRuntimeConfig()\n// browser console: c.dbPassword\nruntimeConfig: { dbPassword: 'x', public: {} }\n```\nWhat does the browser see?",
    "options": [
      "The HTML source secret",
      "x, all config is public",
      "An error page",
      "undefined, dbPassword is private"
    ],
    "correctIndex": 3,
    "explanation": "Only the public branch is serialized, so a private key reads as undefined in browser code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_FEATURE_CHAT=true\nruntimeConfig.public.featureChat default false\n```\nA page checks the flag during SSR in production. What is true?",
    "options": [
      "It sees true from the deployment env, no rebuild needed",
      "It sees false until the app is rebuilt",
      "It must call an API to learn the flag",
      "Flags cannot be strings"
    ],
    "correctIndex": 0,
    "explanation": "Public runtime values are injected at server start, so the flag reflects deployment env because SSR reads current config.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "```ts\n// app.config.ts brand color blue\n// runtimeConfig.public.brandColor overridden to green\nconst cfg = useRuntimeConfig()\n```\nWhich value does cfg.public.brandColor hold at runtime?",
    "options": [
      "blue from app.config",
      "green from the runtime override",
      "Both merged into an array",
      "undefined, they conflict"
    ],
    "correctIndex": 1,
    "explanation": "Runtime config and app config are separate systems, so the runtime key holds its override because app.config has its own namespace.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => {\n  return { region: useRuntimeConfig().public.region }\n})\n```\nA client calls this endpoint twice under different deployments. What differs?",
    "options": [
      "The route path",
      "The handler code",
      "The configured region string per deployment",
      "Nothing, builds freeze config"
    ],
    "correctIndex": 2,
    "explanation": "Each deployment supplies its own env, so the same handler returns different config because values are read at runtime.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "```\nNUXT_SECRET=topsecret (no matching runtimeConfig key declared)\n```\nUseRuntimeConfig().secret in a handler returns what?",
    "options": [
      "A public copy of the value",
      "topsecret automatically",
      "The .env file content",
      "undefined, undeclared keys are not part of config shape"
    ],
    "correctIndex": 3,
    "explanation": "Overrides map onto declared keys, so an undeclared name has no slot because the config shape defines the mapping.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { title: 'Default' } }\n// page sets title from config on server and after hydration\n```\nWhy use the same public value on both sides?",
    "options": [
      "Server HTML and client must agree to avoid hydration drift",
      "To hide the title from search engines",
      "To cache the page forever",
      "To skip SSR"
    ],
    "correctIndex": 0,
    "explanation": "Mismatched server and client values cause hydration problems, so sharing public config keeps first paint consistent.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "hydration"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "```\nNUXT_API_BASE=https://internal (runtimeConfig.apiBase declared private)\n```\nA server handler uses it to call upstream. Where can the value appear?",
    "options": [
      "In every page payload automatically",
      "In server handler results only if the handler returns it",
      "In CSS files",
      "In public assets"
    ],
    "correctIndex": 1,
    "explanation": "Private config stays server-side, so it surfaces only where handler code deliberately returns it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_ASSETS_CDN=https://cdn.example\nruntimeConfig.public.assets.cdn\n```\nWhat does useRuntimeConfig().public.assets.cdn return in production?",
    "options": [
      "/local default",
      "https://cdn.example from the env override",
      "undefined, nested keys cannot override",
      "The .env filename"
    ],
    "correctIndex": 1,
    "explanation": "Nested keys map underscores to levels, so ASSETS_CDN lands on assets.cdn at startup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "```bash\nNUXT_SESSION_SECRET=abc npx nuxi build\nNUXT_SESSION_SECRET=xyz node .output/server/index.mjs\n```\nA handler reads the secret at runtime. Which value wins?",
    "options": [
      "Both concatenated",
      "abc from build time",
      "xyz, supplied when the server starts",
      "Neither, build froze it"
    ],
    "correctIndex": 2,
    "explanation": "Nitro runtime config is read at server start, so the launch environment wins because build-time env does not freeze it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "```\n# .env at project root\nNUXT_PUBLIC_SITE_NAME=Harbour\nsrcDir app/, config default siteName Local\n```\nRunning nuxi dev, what does the public siteName hold?",
    "options": [
      "app from the folder name",
      "Local, .env sits outside app/",
      "undefined, dev ignores .env",
      "Harbour from the root .env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt loads .env from the project root, so the override applies regardless of the app/ source folder.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "directory-structure"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_TOKEN=should-not-ship\n```\nA developer puts an API token under NUXT_PUBLIC_. What is the consequence?",
    "options": [
      "The token can reach browsers and must be treated as exposed",
      "Nuxt encrypts public tokens",
      "Only the server can read it",
      "Prerendering hides it"
    ],
    "correctIndex": 0,
    "explanation": "PUBLIC values are serialized to clients, so a token there is effectively published to every visitor.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { apiBase: '', public: { apiBase: '/api' } }\nNUXT_API_BASE=https://internal\nNUXT_PUBLIC_API_BASE=https://edge\n```\nWhat do server and browser each read?",
    "options": [
      "Both read edge",
      "Server private apiBase is internal, browser public is edge",
      "Both read internal",
      "Neither, names collide and fail"
    ],
    "correctIndex": 1,
    "explanation": "Private and public branches have separate env names, so the two slots hold different values by design.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "```\n# team member clones repo, copies .env.example\nNUXT_DATABASE_URL=postgres://localhost/app\n```\nWhy does the example file help onboarding?",
    "options": [
      "Nuxt loads it in production",
      "It contains the production password",
      "It lists required names with safe placeholder values",
      "It bypasses runtimeConfig"
    ],
    "correctIndex": 2,
    "explanation": "Examples document the required variables, so a new developer can fill real values because placeholders are safe to commit.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "```bash\n# after editing .env in production\ncurl https://app.example/\n```\nThe page still shows the old public base URL. What is the likely cause?",
    "options": [
      ".env edits require a rebuild",
      "Browsers cache env files forever",
      "NUXT_PUBLIC_ values are build-time only",
      "The running server read config at startup and needs a restart"
    ],
    "correctIndex": 3,
    "explanation": "Runtime config loads at startup, so changing the environment has no effect until restart because the process keeps its loaded values.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "```\nGREETING=\"hello harbour\"\nNUXT_PUBLIC_GREETING=\"hello harbour\"\n```\nWith a declared public greeting key, what does the env override supply?",
    "options": [
      "The space-containing string hello harbour",
      "Only hello, quotes are converted to a comment",
      "undefined, spaces are invalid",
      "The quotes themselves as characters"
    ],
    "correctIndex": 0,
    "explanation": "Quoted values preserve spaces, so the override arrives intact because the loader treats the quoted span as one value.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "```ts\n// server handler\nreturn process.env.NUXT_API_KEY\n```\nThe key was declared only as a private runtimeConfig entry, not exported to the shell beyond .env loading. Best practice?",
    "options": [
      "Return it to the client for debugging",
      "Read it via useRuntimeConfig(event) for Nuxt-managed config",
      "Hard-code it in the handler",
      "Rename it to NUXT_PUBLIC_"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt-managed config is the supported channel, so handlers should read runtimeConfig because direct env access bypasses declared structure.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_REGION=eu\n# handler in same deployment computes a signed URL with a private secret\n```\nWhich value may safely appear in a rendered page link?",
    "options": [
      "Database credentials",
      "The private signing secret",
      "eu region, it is public config",
      "Session cookie values"
    ],
    "correctIndex": 2,
    "explanation": "Public config is meant for browsers, so region can render while secrets must stay server-side because pages are visible to visitors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "```ts\n// app/composables/cart/useCartTotal.ts\nexport function useCartTotal() { /* ... */ }\n// page calls useCartTotal() with no import\n```\nWhat happens?",
    "options": [
      "It becomes a route",
      "It fails, only top-level files count",
      "It resolves, nested composable folders are scanned",
      "It needs Lazy prefix"
    ],
    "correctIndex": 2,
    "explanation": "The composables tree is scanned recursively, so nested exports are registered because folder depth is irrelevant.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "```ts\nimport { ref } from 'vue'\nconst n = ref(1)\n```\nIn a Nuxt page, how does this differ from omitting the import?",
    "options": [
      "Explicit import duplicates Vue state",
      "Explicit import breaks auto-import",
      "Omitting it fails type checking always",
      "Both work, explicit import binds the same ref"
    ],
    "correctIndex": 3,
    "explanation": "Explicit and implicit bindings target one export, so reactivity is shared because there is a single Vue module instance.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "```ts\n// app/utils/format-date.ts (not in imports.dirs, not composables/)\nexport function formatDate() {}\n// page calls formatDate()\n```\nWhat most likely occurs?",
    "options": [
      "Reference error until the folder is registered or the file moved",
      "Works, every app file is scanned",
      "Becomes a component",
      "Runs only on the server"
    ],
    "correctIndex": 0,
    "explanation": "Only scanned locations are registered, so utils outside those folders are invisible until configured because scanning is folder-based.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```ts\n// server/api/prices.ts calls getDb() with no import\n// server/utils/db.ts exports getDb\n```\nWhy does the handler resolve getDb?",
    "options": [
      "The page imports it for the server",
      "Nitro auto-imports server utils",
      "app.vue registers it",
      "CSS alias resolution"
    ],
    "correctIndex": 1,
    "explanation": "Server utils are Nitro auto-imports, so handlers can call them because the server preset scans that folder.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "server-api"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "```ts\n// app/components/base/Button.vue\n<template><BaseButton /></template>\n```\nWhich file provides BaseButton?",
    "options": [
      "server/utils/Button.ts",
      "app/pages/base.vue",
      "app/components/base/Button.vue by prefix plus filename",
      "A manually registered plugin"
    ],
    "correctIndex": 2,
    "explanation": "Subfolder names prefix component names, so base/Button resolves as BaseButton because Nuxt derives names from paths.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "```ts\n// two files both export useUser\n// app/composables/useUser.ts and app/utils/useUser.ts (utils registered)\n```\nWhat problem can arise?",
    "options": [
      "Type generation stops entirely",
      "Routes double",
      "CSS merges",
      "Conflicting auto-import registration for useUser"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate exported names collide in the registry, so resolution is ambiguous because one global name cannot bind two sources.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "```ts\nimports: { autoImport: false }\nconst s = useState('s', () => 1)\n```\nWith no import statement, what happens?",
    "options": [
      "useState is not defined until imported from #imports or nuxt",
      "Nuxt injects it anyway",
      "Vue Router provides it",
      "It becomes a global from app.vue"
    ],
    "correctIndex": 0,
    "explanation": "Disabling the transform removes injection, so the identifier is unresolved because nothing registers it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```ts\nimport { useFetch } from '#imports'\n```\nA developer uses this in a plain .ts helper. Why is it useful?",
    "options": [
      "It fetches CSS",
      "It explicitly gets the auto-imported composable outside SFC injection",
      "It defines a route",
      "It bypasses Nitro"
    ],
    "correctIndex": 1,
    "explanation": "#imports exposes the same registry explicitly, so helpers outside templates can import because the virtual module exists independent of injection.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "use-fetch"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "```ts\n// app/composables/useTime.ts added, editor shows red underline\nnpx nuxi prepare\n```\nWhat should the editor then know?",
    "options": [
      "A CSS class",
      "A new route",
      "The new auto-imported useTime global from regenerated types",
      "A server port"
    ],
    "correctIndex": 2,
    "explanation": "Prepare regenerates declarations, so the editor learns the export because type files mirror scanned folders.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst doubled = computed(() => n.value * 2)\n</script>\n```\nNo imports for computed. In a Nuxt SFC this compiles because...",
    "options": [
      "It is a CSS function",
      "Script setup auto-imports everything globally",
      "The template engine injects it",
      "computed is a Vue preset auto-import"
    ],
    "correctIndex": 3,
    "explanation": "Vue helpers are preset auto-imports, so computed resolves because Nuxt registers the standard Vue API surface.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "```ts\ndefineProps<{ tone: 'info' | 'warn' }>()\n// usage <Badge tone=\"error\" />\n```\nWhat does typecheck report?",
    "options": [
      "It becomes a CSS class",
      "Nothing, props are runtime only",
      "It auto-corrects to warn",
      "An error, error is not in the tone union"
    ],
    "correctIndex": 3,
    "explanation": "Literal unions restrict allowed values, so an unlisted literal fails because the prop type enumerates the options.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch<{ name: string }>('/api/x')\ndata.value.name.toUpperCase()\n```\nWhy does this compile without casts?",
    "options": [
      "The generic types data, so name is known as string",
      "Nuxt guesses the payload",
      "useFetch returns any always",
      "Templates skip checking"
    ],
    "correctIndex": 0,
    "explanation": "The generic parameter flows into data, so property access is checked against string because inference uses the declared shape.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\nconst id: number = route.params.id\n```\nWith strict typing, what is wrong?",
    "options": [
      "Nothing, params are numbers",
      "params.id is a string, assigning it to number errors",
      "route is untyped",
      "Only objects can be assigned"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic segments arrive as strings, so assigning to number fails because the declared param type is textual.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```ts\ndefineEmits<{ select: [id: string] }>()\nemit('select', 42)\n```\nWhat does the checker say?",
    "options": [
      "It converts 42 to a string",
      "Emits are unchecked",
      "42 is not assignable to the string payload",
      "The emit name is wrong"
    ],
    "correctIndex": 2,
    "explanation": "Typed emits validate payloads, so a number where string is declared errors because the signature constrains the argument.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "```ts\nconst count = ref(0)\ncount.value = 'two'\n```\nIn lang=\"ts\", what happens?",
    "options": [
      "Nuxt rewrites the value",
      "Runtime swap silently coerces",
      "Ref becomes any",
      "Type error, ref inferred number rejects a string"
    ],
    "correctIndex": 3,
    "explanation": "ref infers Ref<number> from the initial value, so later assignment is checked because the type is fixed by inference.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "composables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "```ts\nreturn { total: 42 } satisfies { total: number }\n```\nWhat does satisfies guarantee here?",
    "options": [
      "The object conforms, while total stays literal-typed as 42",
      "It widens total to number only",
      "It casts without checking",
      "It serializes the object"
    ],
    "correctIndex": 0,
    "explanation": "satisfies checks conformance without widening, so the literal type survives because inference and validation are decoupled.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "```ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { region: string }\n}\n```\nAfter regenerating types, useRuntimeConfig().public.region is...",
    "options": [
      "Still any, augmentations are ignored",
      "Typed as string by the augmentation",
      "A runtime value fetched from server",
      "Only available in CSS"
    ],
    "correctIndex": 1,
    "explanation": "Augmentation merges into generated interfaces, so reads gain the declared type because the interface now includes region.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```json\n{ \"paths\": { \"~/*\": [\"./app/*\"] } }\n```\nAn import of ~/components/Menu.vue in the editor...",
    "options": [
      "Routes to /components/Menu.vue",
      "Fails, paths are build-only",
      "Resolves to app/components/Menu.vue for navigation and checks",
      "Becomes a public URL"
    ],
    "correctIndex": 2,
    "explanation": "tsconfig paths mirror build aliases, so editor resolution matches bundling because both point at the app folder.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "```ts\ndefineProps<{ label?: string }>()\n// usage omits label\n```\nIs the usage valid?",
    "options": [
      "Only with defineModel",
      "No, all props are required",
      "Only if a default exists",
      "Yes, the optional marker permits omission"
    ],
    "correctIndex": 3,
    "explanation": "Optionality allows absence, so omission typechecks because the declared type includes the missing case.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "```ts\nconst user = useState<'guest' | 'member'>('user', () => 'guest')\nuser.value = 'admin'\n```\nWhat does typecheck report?",
    "options": [
      "admin is outside the union, an error",
      "Nothing, useState is untyped",
      "It narrows to admin automatically",
      "Only runtime storage changes"
    ],
    "correctIndex": 0,
    "explanation": "The generic constrains the ref, so assigning an unlisted literal fails because the union enumerates legal states.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-state"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Debug: api=http://localhost:3000</p></DevOnly>\n```\nThe production site is deployed. What do visitors see?",
    "options": [
      "Nothing for that paragraph",
      "The localhost debug line",
      "A greyed-out box",
      "An error banner"
    ],
    "correctIndex": 0,
    "explanation": "Production suppresses DevOnly content, so the line never reaches visitors because the slot is not rendered.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "```vue\n<DevOnly><SocketProbe /></DevOnly>\n<!-- SocketProbe opens a websocket in setup -->\n```\nIn production, does the websocket open?",
    "options": [
      "Yes, setup always runs",
      "No, the component subtree is not rendered",
      "Only on the server",
      "Only after hydration"
    ],
    "correctIndex": 1,
    "explanation": "Unrendered branches are not instantiated, so setup side effects do not run because Vue creates components only when rendered.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "composables"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "```ts\nif (import.meta.dev) { console.log('debug endpoint ready') }\n```\nA production build executes this module. What appears in the console?",
    "options": [
      "An error",
      "The debug message",
      "Nothing, the dev branch is compiled away or skipped",
      "The message only in view-source"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.dev is false in production, so the branch is inert because the flag is resolved at build time.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "```vue\n<ClientOnly><ClockWidget /></ClientOnly>\n```\nA developer expected this to hide diagnostics in production only. What is wrong?",
    "options": [
      "It requires dev mode",
      "Nothing, it is the same as DevOnly",
      "It shows on the server",
      "ClientOnly restricts to the client, it still shows in production browsers"
    ],
    "correctIndex": 3,
    "explanation": "ClientOnly answers platform not environment, so production clients still render it because the gate checks where, not which build.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "```vue\n<div v-if=\"showDebug\">\n  <table>route internals</table>\n</div>\n<script setup>const showDebug = import.meta.dev</script>\n```\nCompared with DevOnly, this manual version...",
    "options": [
      "Works, but spreads the dev check into component state",
      "Fails in templates",
      "Renders in production",
      "Needs a plugin"
    ],
    "correctIndex": 0,
    "explanation": "A manual flag achieves the same gate, so DevOnly is convenience rather than magic because both ultimately test development mode.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Build diagnostics</p></DevOnly><h1>Status</h1>\n```\nA dev SSR response is curled. What is in the HTML?",
    "options": [
      "Only the heading",
      "Both diagnostics paragraph and heading",
      "Only diagnostics",
      "Neither, curl cannot SSR"
    ],
    "correctIndex": 1,
    "explanation": "Development SSR renders the allowed slot, so curl sees the diagnostics because the gate passes during development.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "```vue\n<DevOnly>\n  <template #fallback><p>prod</p></template>\n  <p>debug</p>\n</DevOnly>\n```\nWhat is the fallback template for in production?",
    "options": [
      "A loading spinner",
      "The word prod",
      "Nothing standard, DevOnly renders its default slot in dev or nothing",
      "An error message"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly has no ClientOnly-style fallback contract, so production simply omits content because there is no fallback slot semantics.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "```vue\n<DevOnly><AdminTools /></DevOnly>\n// AdminTools performs privileged actions if rendered\n```\nWhy is this wrapping insufficient as access control?",
    "options": [
      "SSR exposes it publicly always",
      "DevOnly encrypts actions",
      "Production renders it anyway",
      "Hiding UI is not authorization, endpoints must still check permissions"
    ],
    "correctIndex": 3,
    "explanation": "Anyone can call endpoints directly, so security must be enforced server-side because client hiding does not stop requests.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# open homepage with DevOnly banner\nnpx nuxi build\n# preview production build\n```\nWhat happens to the banner in preview?",
    "options": [
      "It disappears in the production preview",
      "It stays, preview is development",
      "It appears twice",
      "The preview fails"
    ],
    "correctIndex": 0,
    "explanation": "Preview serves the production build, so the dev gate is off because preview mode is not development mode.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "deployment"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "```vue\n<DevOnly><HeavyProfiler /></DevOnly>\n```\nThe profiler is expensive to bundle. Why wrap it this way?",
    "options": [
      "It loads faster in dev",
      "Production need not ship or run the profiler subtree",
      "It becomes server code",
      "It is cached forever"
    ],
    "correctIndex": 1,
    "explanation": "Excluding dev-only subtrees from production renders keeps diagnostics available in dev while sparing production users the cost.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "```ts\nrouteRules: {\n  '/': { prerender: true },\n  '/app/**': { ssr: false },\n  '/news/**': { swr: 3600 }\n}\n```\nHow is / rendered on a visit?",
    "options": [
      "Rendered per request on the server",
      "From prerendered static HTML baked at build",
      "As an empty SPA shell",
      "By the client only after click"
    ],
    "correctIndex": 1,
    "explanation": "The root route opts into prerendering, so build-time HTML is served because generation already produced it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { ssr: false } }\n```\nUsing curl on /app/home, what does the first response contain?",
    "options": [
      "A JSON payload only",
      "The full settings page HTML",
      "Mostly the client shell, not rendered page content",
      "A redirect to login always"
    ],
    "correctIndex": 2,
    "explanation": "Client-rendered routes send a shell first, so curl sees little because Vue runs in the browser after download.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: true })\n```\nA crawler requests /pricing. What does it receive?",
    "options": [
      "Only scripts",
      "An empty div needing JS",
      "A static error",
      "Server-rendered pricing HTML with content present"
    ],
    "correctIndex": 3,
    "explanation": "Global SSR renders pages per request, so crawlers receive content because HTML exists before scripts run.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/blog/**': { prerender: true } }\n```\nAfter deployment, an editor changes a post in the CMS. When does the page update?",
    "options": [
      "Only after a rebuild regenerates it",
      "On the next request automatically",
      "On every client navigation",
      "When Nitro restarts alone"
    ],
    "correctIndex": 0,
    "explanation": "Prerendered files are frozen at build, so CMS edits wait for regeneration because no runtime render occurs.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "```ts\nssr: false,\nrouteRules: { '/landing': { ssr: true } }\n```\nA first visit to /landing is rendered...",
    "options": [
      "In the browser only like the rest",
      "On the server, the route rule overrides the global SPA mode",
      "Prerendered automatically",
      "Not at all"
    ],
    "correctIndex": 1,
    "explanation": "Route-level ssr beats the global default, so /landing SSRs because hybrid rules are evaluated per route.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "```\nPage A (SSR) links with NuxtLink to Page B (prerendered, payload extraction on)\n```\nClicking the link fetches what for B data?",
    "options": [
      "Nothing, data is impossible",
      "The whole B HTML document",
      "B payload data file, no full server re-render of B",
      "A websocket stream"
    ],
    "correctIndex": 2,
    "explanation": "Payload extraction supplies client navigation data, so the click loads the extracted payload because B was generated at build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "```vue\n<!-- page uses window.matchMedia in setup, route is SSR -->\n```\nWhat failure mode appears?",
    "options": [
      "ClientOnly is implied",
      "Nothing, SSR provides window",
      "It becomes prerendered",
      "Server render crashes or mismatches because window is absent on the server"
    ],
    "correctIndex": 3,
    "explanation": "Browser globals do not exist during SSR, so setup code touching window fails because rendering happens on the server.",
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
    "question": "```ts\nrouteRules: { '/api/prices/**': { swr: 60 } }\n```\nRequests just after expiry receive...",
    "options": [
      "Stale cached response while revalidation runs in background",
      "A forced fresh render blocking every request",
      "An SPA shell",
      "A 404"
    ],
    "correctIndex": 0,
    "explanation": "SWR serves stale briefly, so users are not blocked because refresh happens asynchronously after expiry.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "caching"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "```\nSections: public docs (unchanging), account dashboard (private), live ticker (per-second)\n```\nWhich assignment fits a hybrid Nuxt app best?",
    "options": [
      "All prerendered",
      "Docs prerendered, dashboard ssr false, ticker SSR or data-fetched per request",
      "All SPA",
      "All static generation including ticker"
    ],
    "correctIndex": 1,
    "explanation": "Each section has different freshness needs, so matching modes per section is the point of hybrid rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\nWith no routeRules, how are pages generally produced?",
    "options": [
      "Client-only shells with a Node server",
      "Rendered per request by Node",
      "Prerendered during generate/build for static hosting",
      "Only API routes exist"
    ],
    "correctIndex": 2,
    "explanation": "The static preset targets file output, so pages are generated ahead because no long-running server renders them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "```bash\ncurl -s https://shop.example/products/7\n```\nThe page SSRs product 7. What does curl output include?",
    "options": [
      "A websocket handshake",
      "An empty root div only",
      "Rendered product HTML before any JavaScript runs",
      "Only a JSON file"
    ],
    "correctIndex": 2,
    "explanation": "SSR puts content in the first response, so curl sees markup because rendering happened server-side.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "```ts\n// app/plugins/theme.server.ts\nexport default defineNuxtPlugin(() => { /* reads request cookie */ })\n```\nWhen does this plugin code run?",
    "options": [
      "Inside CSS",
      "Only after a click",
      "At build time only",
      "During server rendering of requests"
    ],
    "correctIndex": 3,
    "explanation": "The server suffix loads it only in the server bundle, so it runs per SSR request because rendering occurs there.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = window.innerWidth\n</script>\n```\nOn an SSR page this setup throws. Why?",
    "options": [
      "window does not exist on the server",
      "innerWidth is always zero",
      "Refs are forbidden",
      "Nuxt blocks setup"
    ],
    "correctIndex": 0,
    "explanation": "Server rendering has no window, so accessing it crashes because setup executes on the server first.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = ref(0)\nonMounted(() => { w.value = window.innerWidth })\n</script>\n```\nOn the server-rendered page, what is w during first paint?",
    "options": [
      "The real width immediately",
      "0 from the initial value, updated after mount on the client",
      "A 404 error",
      "The server screen size"
    ],
    "correctIndex": 1,
    "explanation": "onMounted runs only in the browser, so first paint uses the initial ref because the assignment waits for mount.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "```ts\n// page throws createError 404 fatal during SSR setup\n```\nWhat does the visitor receive?",
    "options": [
      "The normal page with a banner",
      "A blank SPA shell",
      "The error page with a 404 response",
      "A client-side redirect only"
    ],
    "correctIndex": 2,
    "explanation": "Fatal SSR errors short-circuit rendering, so the error page responds because the request failed before a page existed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "```vue\n<Suspense>\n  <SlowReport />\n  <template #fallback><p>Loading report</p></template>\n</Suspense>\n```\nWith SSR streaming, a visitor initially sees...",
    "options": [
      "A full page reload",
      "Nothing until every section finishes",
      "The report instantly always",
      "The shell and fallback, then the report streams in"
    ],
    "correctIndex": 3,
    "explanation": "Streaming emits the fallback early, so later chunks replace it because Suspense resolves progressively.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/ferry')\n// server rendered once, client hydrates\n```\nHow many times does /api/ferry run for the first load?",
    "options": [
      "Once on the server, its payload is reused on hydration",
      "Twice, server then client always",
      "Zero, SSR skips fetching",
      "Once per component render forever"
    ],
    "correctIndex": 0,
    "explanation": "Matching payload keys prevent a client refetch, so one server fetch serves first paint and hydration.",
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
    "question": "```ts\n// server handler sets a session cookie, then page SSRs a redirect target\n```\nWhy must secure session work happen server-side here?",
    "options": [
      "Cookies are CSS",
      "SSR handlers run before the browser receives the page",
      "Clients cannot store cookies",
      "Middleware is client-only"
    ],
    "correctIndex": 1,
    "explanation": "Server code executes during the request, so cookies and auth checks happen before any browser code because the response is being built.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "security"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "```\nTwo users request /account on an ssr:true route\n```\nWhat renders for each?",
    "options": [
      "Nothing until JS",
      "One identical carved HTML file",
      "\"Their own\" server-rendered account page per request, if data differs",
      "A prerendered anonymous page"
    ],
    "correctIndex": 2,
    "explanation": "Per-request SSR evaluates route and data each time, so responses can differ because rendering is not frozen at build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst items = useState('items', () => expensiveList())\n</script>\n```\nAfter hydration, why does the client not recompute expensiveList?",
    "options": [
      "SSR disables hydration",
      "Client setup never runs",
      "useState caches in localStorage",
      "The server value was serialized and the initializer is skipped on reuse"
    ],
    "correctIndex": 3,
    "explanation": "useState reuses payload state by key, so the initializer runs once on the server because hydration adopts the serialized value.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-state"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = crypto.randomUUID()\n</script>\n<template><div :id=\"id\">x</div></template>\n```\nThe page SSRs. What hydration problem is expected?",
    "options": [
      "Routing changes",
      "None, UUIDs synchronize",
      "The div is removed",
      "Server and client ids differ, an attribute mismatch"
    ],
    "correctIndex": 3,
    "explanation": "Independent generation yields different ids, so the attribute mismatches because no shared state fixes one value.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = useState('row-id', () => crypto.randomUUID())\n</script>\n<template><div :id=\"id\">x</div></template>\n```\nCompared with generating in plain setup, this...",
    "options": [
      "Serializes the server id, avoiding that mismatch",
      "Generates two ids faster",
      "Stores the id in a cookie",
      "Disables SSR"
    ],
    "correctIndex": 0,
    "explanation": "useState carries the server choice to the client, so both render the same id because hydration reuses state.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst theme = ref('light')\nif (import.meta.client) theme.value = localStorage.getItem('t') || 'light'\n</script>\n<template><p>{{ theme }}</p></template>\n```\nStored theme is dark. What happens on first client render?",
    "options": [
      "Perfect match, storage is read on server too",
      "dark text conflicts with server-rendered light text",
      "Server sends dark because of the client check",
      "Hydration is skipped"
    ],
    "correctIndex": 1,
    "explanation": "Only the client reads storage, so its first render can diverge from server HTML because the value is browser-local.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "```vue\n<ClientOnly>\n  <PayWidget />\n  <template #fallback><p>Loading payments</p></template>\n</ClientOnly>\n```\nWhat does the SSR HTML contain for this section?",
    "options": [
      "Nothing at all ever",
      "The full payment widget",
      "The fallback text, the widget mounts after hydration",
      "The widget source code"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly reserves a placeholder on the server, so fallback HTML ships because the widget cannot render there.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "```ts\nconst label = new Intl.DateTimeFormat('de').format(date)\n// server locale default en, client browser de\n```\nThe formatted label is rendered in SSR template. Expected issue?",
    "options": [
      "Client converts to UTC only",
      "Dates cannot be formatted",
      "SSR ignores Intl",
      "Locale text differs between server and client, mismatch risk"
    ],
    "correctIndex": 3,
    "explanation": "Environment-specific formatting diverges, so text mismatches because each side used its own default locale.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "```vue\n<template><p>{{ new Date().getFullYear() }}</p></template>\n```\nServer renders Dec 31, client hydrates Jan 1 next year. Result?",
    "options": [
      "Text mismatch for that paragraph",
      "Nothing, years always match",
      "A redirect",
      "Static generation"
    ],
    "correctIndex": 0,
    "explanation": "Time-dependent output crossing a boundary differs, so hydration finds changed text because render moments differ.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "```vue\n<button @click=\"count++\">Clicked {{ count }} times</button>\n```\nServer HTML shows 0. After hydration a user clicks. What increments?",
    "options": [
      "Server state",
      "The hydrated Vue ref, listeners are now attached",
      "A CSS counter",
      "Nothing until reload"
    ],
    "correctIndex": 1,
    "explanation": "Hydration binds listeners to the adopted button, so clicks update client reactivity because Vue now owns the node.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "composables"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "```vue\n<template>\n  <div v-if=\"isClient\">browser only banner</div>\n</template>\n<script setup>const isClient = ref(false); onMounted(() => isClient.value = true)</script>\n```\nThis pattern avoids mismatch by...",
    "options": [
      "Hiding with CSS",
      "Running on the server",
      "Rendering the branch only after mount, post-hydration",
      "Prerendering the banner"
    ],
    "correctIndex": 2,
    "explanation": "Post-mount changes are normal updates, so no mismatch occurs because first client render matches the server branch.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "```html\n<!-- extension injects <div id=\"ad\"> before Vue hydrates -->\n```\nVue reports a hydration mismatch in dev. Likely cause?",
    "options": [
      "Payload extraction failed",
      "The component used props wrongly",
      "SSR is disabled",
      "DOM was mutated externally before adoption"
    ],
    "correctIndex": 3,
    "explanation": "Pre-hydration mutation changes the tree, so Vue sees nodes it did not render because something else edited the DOM.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "```vue\n<template><h1>{{ title }}</h1></template>\n```\ntitle comes from useAsyncData payload on an SSR page. Hydration?",
    "options": [
      "Clean, both sides render the serialized title",
      "Mismatch, titles are client-only",
      "Title appears only after a click",
      "Server cannot render headings"
    ],
    "correctIndex": 0,
    "explanation": "Payload data is shared, so client and server render identical text because one fetched value feeds both.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-async-data"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "```bash\ncurl -s https://app.example/settings/profile\n# app built with ssr: false\n```\nWhat does the response body mainly contain?",
    "options": [
      "The client shell and script tags, not rendered profile markup",
      "Full profile HTML",
      "A JSON profile",
      "A server error page"
    ],
    "correctIndex": 0,
    "explanation": "SPA mode sends a bootloader document, so curl sees little content because Vue renders after download.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "```\nStatic host, SPA build, no fallback rewrite\nUser refreshes /checkout/pay\n```\nWhat does the host return?",
    "options": [
      "The checkout page rendered",
      "404, no file exists at that path and no shell fallback is configured",
      "A redirect to / generated by Nuxt",
      "The API response"
    ],
    "correctIndex": 1,
    "explanation": "Deep links need a rewrite to the shell, so without one the static host cannot map the path to a file.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "```\nSame static host now rewrites unknown paths to /index.html\nUser refreshes /checkout/pay again\n```\nWhat happens?",
    "options": [
      "A 404 still, rewrites are ignored",
      "The server renders checkout HTML",
      "The shell loads, the router renders /checkout/pay in the browser",
      "Nuxt redirects to login"
    ],
    "correctIndex": 2,
    "explanation": "Fallback serving returns the app document, so client routing interprets the URL because the router reads location after boot.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/admin/**': { ssr: false } }\n// rest of site ssr: true\n```\nA logged-in user clicks from /home to /admin/users. What reload occurs?",
    "options": [
      "A static file fetch",
      "A full document reload per click",
      "A server render of admin markup in first HTML",
      "None, client navigation within the running app"
    ],
    "correctIndex": 3,
    "explanation": "Once booted, the router swaps pages client-side, so navigation is seamless because only initial route rendering differed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/me')\n</script>\n```\nIn an ssr: false app, when does this fetch run?",
    "options": [
      "In the browser after the app loads",
      "On the server during first response",
      "At build time",
      "Never, fetches are disabled"
    ],
    "correctIndex": 0,
    "explanation": "Client-only rendering moves data fetching to the browser, so content waits because no server render precedes it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "```\nVisitor disables JavaScript on an ssr: false marketing page\n```\nWhat do they see?",
    "options": [
      "Full text equally",
      "Little to no page content",
      "A print stylesheet version",
      "Server-rendered HTML"
    ],
    "correctIndex": 1,
    "explanation": "The shell depends on execution, so no-JS visitors are stranded because Vue never builds the tree.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: 'static' } })\n```\nA user opens /reports/2024 directly on this static host with fallback. Sequence?",
    "options": [
      "Node SSR renders it",
      "Prerendered report HTML served",
      "Shell served, router renders the report after JS and data loads",
      "404 from NuxtPage"
    ],
    "correctIndex": 2,
    "explanation": "Static SPA builds serve one shell, so deep URLs resolve in the client router because the document is generic.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "```\nSearch crawler fetches an ssr: false pricing page without executing JS\n```\nWhat indexed content is available immediately?",
    "options": [
      "The complete rendered table",
      "All pricing copy",
      "Only meta from app.head if set",
      "Very little beyond the shell"
    ],
    "correctIndex": 3,
    "explanation": "Crawlers that skip JS see the shell, so pricing content is missing because rendering never ran server-side.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/settings\">Settings</NuxtLink>\n```\nIn SPA mode after first load, clicking this...",
    "options": [
      "Swaps the page client-side without a document reload",
      "Requests a new full HTML document rendered by a server",
      "Fails, links need SSR",
      "Downloads a static file"
    ],
    "correctIndex": 0,
    "explanation": "The router intercepts internal links in both modes, so navigation stays in-app because the shell persists.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "```\nSlow device, ssr: false app, bundle is large\n```\nWhat is the likely first user impression?",
    "options": [
      "Instant article text",
      "Blank or minimal shell while scripts download and run",
      "Server-rendered hero immediately",
      "No loading ever"
    ],
    "correctIndex": 1,
    "explanation": "Content waits for bundle execution, so slow devices show the shell longer because rendering is deferred to the client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/about', '/team'] } }\nnpx nuxi build\n```\nWhat files exist afterwards for those routes?",
    "options": [
      "Only API JSON",
      "Prerendered HTML for /about and /team in .output/public",
      "Client shells for both",
      "Nothing, build ignores prerender routes"
    ],
    "correctIndex": 1,
    "explanation": "Listed routes are generated during build, so static files appear because Nitro renders them ahead of requests.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { crawlLinks: true } }\n// home links to /post-a and /post-b, no explicit routes\n```\nAfter generate, which pages exist?",
    "options": [
      "Every possible slug",
      "Home only",
      "Home plus the linked posts discovered by crawling",
      "Only posts in the sitemap"
    ],
    "correctIndex": 2,
    "explanation": "Crawling follows hrefs, so linked posts get generated because their URLs were encountered during the crawl.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "```ts\n// app/pages/items/[id].vue exists\n// no routes listed, no links to specific items\nnpx nuxi generate\n```\nWhich item pages are produced?",
    "options": [
      "One random item",
      "All ids 1 to 1000",
      "/items/[id] literally",
      "None for concrete ids, values are unknown to the builder"
    ],
    "correctIndex": 3,
    "explanation": "Parameters need concrete values, so generation cannot invent items because no URL instances were supplied or discovered.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "```\n.output/public/about/index.html\n.output/public/index.html\n```\nA static host request for /about is served by...",
    "options": [
      "about/index.html",
      "index.html home content",
      "A 404",
      "app.vue"
    ],
    "correctIndex": 0,
    "explanation": "Folder index files resolve directory URLs, so /about maps to its own index because the host follows that convention.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "```\nCMS title edited after deployment, page was prerendered\n curl shows old title\n```\nWhy?",
    "options": [
      "CDN ignored the CMS forever",
      "The baked file still holds build-time HTML",
      "Prerender fetches live on request",
      "Titles are client-only"
    ],
    "correctIndex": 1,
    "explanation": "Prerendered output is frozen, so edits wait for a rebuild because the file was generated earlier.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "```ts\n// /landing prerendered with payloadExtraction\n// visitor clicks NuxtLink to /pricing (also prerendered)\n```\nWhat does the client fetch for pricing data?",
    "options": [
      "Nothing, static sites have no data",
      "A fresh SSR render from Node",
      "The extracted pricing payload file",
      "The CMS API directly always"
    ],
    "correctIndex": 2,
    "explanation": "Payload files accompany prerendered HTML, so navigation loads data from generated files because no server renders it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "```bash\nnpx nuxi generate\n# deploy .output/public to a plain static host\n```\nWhich requests need no Node server?",
    "options": [
      "Runtime config changes",
      "API handlers under server/api",
      "Server middleware logic",
      "All generated pages and assets"
    ],
    "correctIndex": 3,
    "explanation": "Generated sites are files, so page delivery needs no renderer because HTML was baked at build.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/docs/**': { prerender: true } }\n// app remains ssr: true overall\n```\nA docs URL is requested after build. How is it served?",
    "options": [
      "From the prerendered file, other routes still SSR",
      "Rendered fresh per request like others",
      "As SPA shell",
      "From a database"
    ],
    "correctIndex": 0,
    "explanation": "Selective prerendering freezes matching routes, so docs are static while the rest renders live because rules are per-route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/launch'] } }\n// /launch throws during generate\n```\nWith default error handling, what is the build result?",
    "options": [
      "A blank file is silently shipped",
      "The error is reported and generation of that route fails",
      "Launch is skipped with success guaranteed",
      "Nuxt invents fallback copy"
    ],
    "correctIndex": 1,
    "explanation": "A failing prerender cannot produce valid HTML, so the build surfaces it because baking a broken page would ship nonsense.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "```\nStatic host has no prerendered file for /missing\n```\nWhat does a visitor receive?",
    "options": [
      "The homepage HTML always",
      "A Nuxt server render invented by the host",
      "The host configured response, typically its 404 page",
      "An API JSON error from Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Static hosts answer from files and rules, so missing paths get the configured fallback because no renderer intercepts them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ nitro: { preset: 'node-server' } })\n```\nAfter nuxi build, a Node host runs...",
    "options": [
      ".nuxt/tsconfig.json",
      "app/app.vue directly",
      ".output/server/index.mjs as the server entry",
      "public/index.html only"
    ],
    "correctIndex": 2,
    "explanation": "The node preset emits a runnable server bundle, so hosting starts that entry because Nitro packaged the runtime.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "```ts\n// server/middleware/auth-ctx.ts\nreturn (event) => { event.context.user = 'marta' }\n// handler reads event.context.user\n```\nWhat does the handler see?",
    "options": [
      "The request body",
      "undefined, context is client-only",
      "A Vue ref",
      "marta, middleware ran before the route handler"
    ],
    "correctIndex": 3,
    "explanation": "Middleware populates event context upstream, so handlers read it because both share the same event object.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'cloudflare-pages' }\n// handler uses Node fs.readFileSync\n```\nWhy is this risky on that preset?",
    "options": [
      "Edge runtime lacks Node fs APIs",
      "Cloudflare forbids handlers",
      "fs is only for CSS",
      "Pages preset removes server code"
    ],
    "correctIndex": 0,
    "explanation": "Preset targets constrain APIs, so Node-only calls fail because the workers runtime does not provide them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "```ts\n// server/plugins/timing.ts\nhook('request', (event) => { event.context.start = Date.now() })\n```\nWhere does this hook code execute?",
    "options": [
      "In each page component",
      "In the Nitro server for incoming requests",
      "In the browser only",
      "At CSS build time"
    ],
    "correctIndex": 1,
    "explanation": "Nitro plugins register engine hooks, so the callback runs server-side per request because the engine owns requests.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => '<h1>Hi</h1>')\n```\nA Nitro route returns this string. What is the response body?",
    "options": [
      "A JSON array",
      "A Vue component render",
      "The HTML string as the body",
      "A redirect"
    ],
    "correctIndex": 2,
    "explanation": "Handlers serialize returned values, so a string becomes the literal body because Nitro sends it as-is.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\nWhat happens to server/api handlers in that output?",
    "options": [
      "They are served as CSS",
      "They run in Node per request",
      "They become Vue pages",
      "There is no long-running server, API routes are not request-rendered"
    ],
    "correctIndex": 3,
    "explanation": "Static output has no runtime server, so dynamic handlers have no host because deployment is files only.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "```ts\n// server/routes/health.ts returns { ok: true }\n```\nWhich URL answers?",
    "options": [
      "/health",
      "/api/health",
      "/server/health",
      "/routes/health"
    ],
    "correctIndex": 0,
    "explanation": "server/routes maps paths without the /api prefix, so health is at the root because that tree is not namespaced.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "```ts\n// server/api/clock.get.ts returns Date.now()\n```\nTwo calls a second apart return...",
    "options": [
      "The build-time timestamp forever",
      "Different timestamps, handler runs per request",
      "The same prerendered value unless cached",
      "An error, GET is unsupported"
    ],
    "correctIndex": 1,
    "explanation": "Live handlers execute per request, so time values change because the function re-runs on the server.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "caching"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/status'] } }\n// rest of app is a normal SSR server\n```\nRequesting /status after build...",
    "options": [
      "Returns 404 because servers do not prerender",
      "Renders fresh like every route",
      "Serves the baked file, other routes still render live",
      "Boots an SPA shell"
    ],
    "correctIndex": 2,
    "explanation": "Prerendered routes are files within a live server, so /status is fast while others stay dynamic because rules are selective.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "```ts\n// server/utils/log.ts exports logRequest\n// server/api/a.ts and b.ts call it\n```\nWhy is the helper shared without imports in each handler?",
    "options": [
      "CSS aliases resolve functions",
      "Vue registers server files",
      "Pages import handlers",
      "Nitro auto-imports server utilities into handlers"
    ],
    "correctIndex": 3,
    "explanation": "Server utils are scanned for handlers, so both endpoints resolve the helper because Nitro registers that folder.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "auto-imports"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "```\nserver/api/users/[id].delete.ts\n```\nA client sends DELETE /api/users/9. Which handler runs?",
    "options": [
      "No handler, deletes need pages",
      "A page component",
      "Server middleware only as the endpoint",
      "The .delete handler with id 9"
    ],
    "correctIndex": 3,
    "explanation": "Method plus param filename matches the request, so id is read from the segment because routing binds it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "```\nserver/api/docs/[...slug].get.ts returns getRouterParam(event, 'slug')\nGET /api/docs/guide/install\n```\nWhat is returned?",
    "options": [
      "The remaining path segments for guide/install",
      "Only guide",
      "install as a number",
      "404 always"
    ],
    "correctIndex": 0,
    "explanation": "Catch-all captures the rest, so nested segments arrive together because the wildcard spans slashes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "```\nserver/routes/sitemap.xml.ts sets Content-Type application/xml\nGET /sitemap.xml\n```\nWhat does the client receive?",
    "options": [
      "JSON under /api",
      "XML body with an XML content type at the root path",
      "A Vue page",
      "A binary image"
    ],
    "correctIndex": 1,
    "explanation": "server/routes maps to root, and the explicit type labels the payload because handlers control response headers.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "```\nserver/api/reports/monthly.get.ts\n```\nWhich URL does this file serve?",
    "options": [
      "/monthly",
      "/reports/monthly",
      "/api/reports/monthly",
      "/api/monthly/reports"
    ],
    "correctIndex": 2,
    "explanation": "Nested api folders extend the /api prefix, so monthly sits under reports because the tree mirrors the path.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "```ts\n// server/api/region.ts\nexport default defineEventHandler(() => ({ region: 'eu' }))\n```\nGET /api/region accepts with curl. Body is...",
    "options": [
      "Empty always",
      "Rendered HTML",
      "A redirect",
      "JSON { \"region\": \"eu\" }"
    ],
    "correctIndex": 3,
    "explanation": "Object returns serialize to JSON, so the API responds with data because Nitro handles plain objects that way.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "```\nserver/api/shop/[[category]].get.ts\nGET /api/shop\n```\nWhat is the category param?",
    "options": [
      "Absent/undefined, the segment is optional",
      "'shop'",
      "An empty route match error",
      "The whole URL"
    ],
    "correctIndex": 0,
    "explanation": "Double brackets permit omission, so the base path matches without a category because the segment is optional.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "```ts\n// server/middleware/trace.ts sets event.context.traceId\n// server/api/ping.ts returns { trace: event.context.traceId }\n```\nGET /api/ping returns...",
    "options": [
      "undefined always, context is not shared",
      "The trace id set by middleware for this request",
      "A client cookie",
      "The middleware file path"
    ],
    "correctIndex": 1,
    "explanation": "Middleware and handler share the event, so the value flows downstream because context is per-request storage.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "```\nserver/routes/robots.txt.ts returns plain text\n```\nGET /robots.txt receives...",
    "options": [
      "A page component render",
      "JSON with a robots key",
      "The plain-text body from the root route handler",
      "A 404 because txt is not a route"
    ],
    "correctIndex": 2,
    "explanation": "Root server routes can mimic static files, so the handler body is served at that path because routing maps it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "```ts\n// server/api/items/[id].put.ts reads body and returns updated id\nPUT /api/items/4 { \"name\": \"rope\" }\n```\nWhich file handled it?",
    "options": [
      "server/middleware",
      "items/[id].get.ts",
      "A page under app/pages",
      "items/[id].put.ts under server/api"
    ],
    "correctIndex": 3,
    "explanation": "Verb suffix selects the handler, so PUT matches the .put file because routing includes method.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setHeader(event, 'Content-Type', 'text/plain')\n  return 'ok'\n})\n```\nUnder server/routes/ping.ts, GET /ping yields...",
    "options": [
      "Body ok labelled text/plain",
      "JSON { ok: true }",
      "An HTML error page",
      "Nothing, strings are invalid"
    ],
    "correctIndex": 0,
    "explanation": "Handlers control headers and body, so the explicit type labels the returned string because Nitro sends both as set.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "```ts\nexport default defineCachedEventHandler(() => ({ n: ++counter }), { maxAge: 30 })\n```\nRequests at t=0, t=10, t=31 receive n values...",
    "options": [
      "1, 1, 2 after expiry recomputes",
      "1, 2, 3 every request",
      "1, 1, 1 forever",
      "0, 0, 0 cached empty"
    ],
    "correctIndex": 0,
    "explanation": "Within TTL the store replays, after expiry the body runs again because maxAge elapsed.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => ({ v: 'new' }), { maxAge: 10, swr: true })\n// underlying source flipped to 'newer' at t=5\n```\nA request at t=12 (just expired, swr) gets...",
    "options": [
      "'newer' blocking, no stale allowed",
      "Stale 'new' while regeneration runs, next request sees newer",
      "An error",
      "The build-time value"
    ],
    "correctIndex": 1,
    "explanation": "SWR serves stale on expiry, so t=12 triggers refresh without waiting because revalidation is backgrounded.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/menu': { swr: 300 } }\n```\nTwenty visitors hit /api/menu in five minutes. Handler executions?",
    "options": [
      "Three hundred",
      "Twenty, cache is per visitor",
      "About one per 300s window, replays otherwise",
      "Zero, SWR disables handlers"
    ],
    "correctIndex": 2,
    "explanation": "URL-keyed SWR replays inside the window, so executions collapse because the first response fills the cache.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "```ts\n// cached handler returns session-specific greeting by URL only\n/day endpoint cached 600s\n```\nTwo users fetch within the window. Risk?",
    "options": [
      "Handlers cannot read sessions",
      "None, cache keys include cookies by default for this handler",
      "Cookies expire instantly",
      "Second user may receive first user greeting"
    ],
    "correctIndex": 3,
    "explanation": "Shared URL caching ignores identity unless keyed otherwise, so personal data leaks because replay is per URL not per user.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(handler, { maxAge: 60, staleMaxAge: 600, swr: true })\n```\nAt t=120, after the fresh window but inside staleMaxAge, a request gets...",
    "options": [
      "Stale data while revalidation runs",
      "A forced synchronous recompute only",
      "A 504 error",
      "Nothing, stale window is for cookies"
    ],
    "correctIndex": 0,
    "explanation": "staleMaxAge extends stale serving past freshness, so t=120 replays old data because SWR is still permitted.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "```ts\n// upstream price changes every second\nrouteRules swr: 3600 on /api/prices\n```\nWhat user-visible problem follows?",
    "options": [
      "Prices refresh per request anyway",
      "Prices can be up to an hour stale",
      "The route breaks",
      "Cache deletes itself"
    ],
    "correctIndex": 1,
    "explanation": "A long TTL freezes replay values, so fast-changing data appears stale because recompute waits for expiry.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => ({ t: Date.now() }))\n// same route under routeRules { swr: 60 }\n```\nTwo requests 5s apart return timestamps...",
    "options": [
      "Both zero",
      "Different, handlers always run",
      "Identical, second is a cache replay",
      "One is an error"
    ],
    "correctIndex": 2,
    "explanation": "SWR replays the stored body, so time does not advance within the window because the handler did not rerun.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "```\nA prerendered /about page was generated Monday.\nA normal SSR /api/clock route has swr: 60.\n```\nOn Friday, which shows Monday content?",
    "options": [
      "Clock, SWR freezes builds",
      "Both frozen since Monday",
      "Neither, files refresh live",
      "/about, it is a frozen file; clock refreshes by cache window"
    ],
    "correctIndex": 3,
    "explanation": "Prerender files persist until rebuild, while SWR entries expire at runtime because only one is build output.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => expensiveReport(), { maxAge: 120 })\n```\nA traffic spike hits within two minutes. Effect on expensiveReport?",
    "options": [
      "Runs once, replays serve the spike",
      "Runs per request despite cache",
      "Runs in every browser",
      "Never runs after deploy"
    ],
    "correctIndex": 0,
    "explanation": "TTL replay absorbs spikes, so the expensive body executes once per window because storage answers repeats.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { swr: 60 } }\n// POST /api/orders handler creates an order\n```\nWhy should order creation not rely on this cache rule?",
    "options": [
      "POST routes cannot exist",
      "Mutations must execute per request, caching targets safe GET replays",
      "SWR encrypts orders",
      "Cache makes POSTs static"
    ],
    "correctIndex": 1,
    "explanation": "Cache replay would skip side effects, so writes need uncached handlers because each POST must run.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "```ts\n// pages A and B prerendered, extraction on\n// A uses useFetch('menu', ...), B does not\n```\nClicking A to B in the browser fetches B data from...",
    "options": [
      "A live SSR render",
      "B payload file generated at build",
      "The A page payload reused",
      "A database query from the browser"
    ],
    "correctIndex": 1,
    "explanation": "Each prerendered target has its own payload, so navigation loads that file because data was baked alongside HTML.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/menu', { key: 'menu' })\n```\nAfter SSR hydration, where does data come from?",
    "options": [
      "Local storage",
      "A second identical client request always",
      "The serialized payload entry for key menu",
      "CSS custom property"
    ],
    "correctIndex": 2,
    "explanation": "Payload lookup by key supplies the server result, so hydration reuses it because the fetch was serialized.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "```\n/pricing prerendered without extraction\n/shared nav data is sizeable\n```\nWhat is the cost on every prerendered page?",
    "options": [
      "Payloads become CSS",
      "Nothing, HTML excludes data",
      "Routes cannot prerender",
      "Shared data is embedded repeatedly in each HTML file"
    ],
    "correctIndex": 3,
    "explanation": "Inline serialization copies data per file, so extraction exists to avoid repetition because static pages would otherwise duplicate it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "```ts\n// live SSR route /search, not prerendered\n// user navigates client-side from a prerendered page\n```\nHow does /search obtain data?",
    "options": [
      "Via a fresh server/data request at navigation time",
      "From a baked payload file",
      "From the previous page payload",
      "It cannot navigate client-side"
    ],
    "correctIndex": 0,
    "explanation": "Non-prerendered routes lack files, so navigation must fetch live because no generated payload exists.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "```ts\n// page calls useAsyncData('ferries', ...)\n// payload key renamed to 'boats' in code only\n```\nWith a stale prerendered payload, hydration can...",
    "options": [
      "Find it regardless of keys",
      "Miss the stored ferries entry under the new lookup",
      "Auto-rename payload keys",
      "Ignore data entirely always"
    ],
    "correctIndex": 1,
    "explanation": "Lookup is by key, so renaming breaks the match because serialized results are indexed by their original names.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "```\nStatic host serves /guide/index.html and its payload file\n```\nA click to /guide/next needs next data. The client requests...",
    "options": [
      "The guide HTML again",
      "A Node SSR endpoint",
      "The next page payload file, then renders without a server",
      "A websocket subscription"
    ],
    "correctIndex": 2,
    "explanation": "Prerendered navigation pairs HTML with payload files, so the client fetches data as a file because generation supplied it.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "```ts\n// two useFetch calls keys 'a' and 'b' on one SSR page\n```\nWhat does the payload contain after render?",
    "options": [
      "Nothing until a click",
      "Only the last fetch",
      "Only CSS",
      "Entries for both a and b results"
    ],
    "correctIndex": 3,
    "explanation": "Every universal fetch serializes under its key, so the payload aggregates results because hydration may need all of them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "```ts\nuseFetch('/api/x', { server: false })\n```\nOn an SSR page, what does the initial payload hold for that key?",
    "options": [
      "No server result, the fetch runs client-side after load",
      "The API result from the server",
      "A prerendered file",
      "The HTML of the page"
    ],
    "correctIndex": 0,
    "explanation": "server:false skips SSR execution, so nothing is serialized for that key because the client fetches later.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "```ts\nexperimental: { payloadExtraction: true }\n// pages prerendered in a normal build\n```\nWhere do fetched results live after build?",
    "options": [
      "Only in browser memory",
      "In separate payload outputs beside the HTML",
      "Only in Nitro storage at runtime",
      "Inside the CSS bundle"
    ],
    "correctIndex": 1,
    "explanation": "Extraction writes data beside markup, so static navigation can load it because files persist after build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "```vue\n<!-- page reads useState('cart') set during SSR -->\n```\nAfter hydration, the cart value comes from...",
    "options": [
      "Cookies automatically",
      "Re-running the server initializer in the browser",
      "Serialized state in the payload",
      "A fresh API call always"
    ],
    "correctIndex": 2,
    "explanation": "State is serialized with data, so the client adopts the server value because useState keys bridge the two renders.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-state"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue -->\n<template><section>Users shell <NuxtPage /></section></template>\n<!-- app/pages/users/profile.vue -->\n```\nVisiting /users/profile renders...",
    "options": [
      "A 404, nesting needs config",
      "Profile alone without the shell",
      "Users shell with profile inside its outlet",
      "users.vue twice"
    ],
    "correctIndex": 2,
    "explanation": "Parent plus child records nest, so the child renders in the parent outlet because NuxtPage there hosts matched children.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue without NuxtPage -->\n<!-- app/pages/users/profile.vue exists -->\n```\nVisiting /users/profile shows...",
    "options": [
      "An error page always",
      "Profile replacing the parent automatically",
      "Both stacked by Nuxt",
      "The parent content, child has no outlet to render into"
    ],
    "correctIndex": 3,
    "explanation": "A child route needs a parent outlet, so without NuxtPage it has nowhere to appear because nesting is template-driven.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "```vue\n<NuxtPage :page-key=\"(route) => route.fullPath\" />\n<!-- navigating /items/1 to /items/2 -->\n```\nWhat happens to the page component?",
    "options": [
      "It remounts fresh for the new full path",
      "It reuses setup state from item 1",
      "It is prerendered",
      "Routing is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Full-path keying makes each URL a new instance, so setup reruns because Vue identity follows the key.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/[[tab]].vue -->\n```\nVisiting / (no segment) renders this page with tab...",
    "options": [
      "As the string \"index\"",
      "Undefined/absent, the segment is optional",
      "As a 404",
      "As an empty array always"
    ],
    "correctIndex": 1,
    "explanation": "Optional params permit absence, so the root matches this page without a tab value because the segment may be omitted.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ alias: ['/home', '/start'] })\n// on app/pages/index.vue\n```\nVisiting /start renders...",
    "options": [
      "A 404",
      "A redirect chain to / blocked by Nuxt",
      "The index page, alias URLs share the route",
      "The error page"
    ],
    "correctIndex": 2,
    "explanation": "Aliases are alternate matches for one record, so /start renders index because the router resolves it to the same page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "```\napp/pages/docs/[...slug].vue\nGET /docs/a/b/c\n```\nroute.params.slug is...",
    "options": [
      "A number 3",
      "Only a",
      "Only c",
      "The segments a, b, c collected by the catch-all"
    ],
    "correctIndex": 3,
    "explanation": "Catch-all params gather the remainder, so nested docs paths arrive together because the wildcard spans segments.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/index.vue -->\n<script setup>definePageMeta({ layout: 'bare' })</script>\n```\nNo import for definePageMeta. Why does this compile?",
    "options": [
      "It is a Nuxt compiler macro transformed at build",
      "Vue imports all macros globally",
      "The template engine provides it",
      "It is a CSS function"
    ],
    "correctIndex": 0,
    "explanation": "Page meta macros are framework transforms, so the call is rewritten by Nuxt because no runtime import is needed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "```\nNo app/pages file matches /no-such-thing\n```\nA visitor receives...",
    "options": [
      "Homepage content silently",
      "The 404 error flow/page",
      "An empty layout with status 200 guaranteed",
      "A generated route"
    ],
    "correctIndex": 1,
    "explanation": "Unmatched paths have no page record, so error handling responds because routing found nothing to render.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/products/[id].vue setup reads param once -->\n<!-- navigate /products/1 -> /products/2 same component -->\n```\nWithout a page-key change, setup...",
    "options": [
      "Is disabled on client navigation",
      "Reruns fully per param change",
      "Does not rerun, but reactive route params update",
      "Runs only on the server"
    ],
    "correctIndex": 2,
    "explanation": "Vue Router reuses the instance for same-record navigation, so one-time setup reads stale values unless reactive because identity persists.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/account.vue -->\n<template><main>Account <NuxtPage /></main></template>\n<!-- no account/ children -->\n```\nVisiting /account shows...",
    "options": [
      "Nothing, pages need children",
      "A 404 child error",
      "The default layout nested twice",
      "Account shell with an empty outlet"
    ],
    "correctIndex": 3,
    "explanation": "A parent route matches alone, so its own template renders and the empty outlet awaits a child because none was matched.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "```vue\n<!-- app/layouts/default.vue -->\n<template><header>Nav</header><slot /><footer>Foot</footer></template>\n<!-- app/pages/about.vue, no meta -->\n```\nVisiting /about shows...",
    "options": [
      "An error, layouts need meta",
      "About content only",
      "Footer only",
      "Nav header, about content in the slot, then footer"
    ],
    "correctIndex": 3,
    "explanation": "Default layout wraps unconfigured pages, so its slot hosts the page between header and footer.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```vue\n<!-- layouts/default.vue counter in setup -->\n<!-- navigate /a -> /b, both use default -->\n```\nThe layout counter after navigation...",
    "options": [
      "Persists, the layout instance is reused",
      "Resets to zero per page",
      "Becomes the page title",
      "Is stored in cookies"
    ],
    "correctIndex": 0,
    "explanation": "Sibling pages share the mounted layout, so local state survives because Vue does not remount the same layout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "```vue\n<NuxtLayout :key=\"route.fullPath\">\n  <NuxtPage />\n</NuxtLayout>\n```\nNavigating /a to /b does what to the layout?",
    "options": [
      "Nothing, keys are ignored on layouts",
      "Remounts it per full path via the key",
      "Uninstalls the router",
      "Switches to error.vue"
    ],
    "correctIndex": 1,
    "explanation": "Changing keys recreate instances, so layout setup reruns per path because identity follows the key.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "```\napp/layouts/admin-panel.vue\ndefinePageMeta({ layout: 'adminPanel' })\n```\nWhich layout wraps the page?",
    "options": [
      "default.vue instead",
      "None, names must match exactly lowercase",
      "admin-panel.vue, kebab filename maps to adminPanel",
      "A server route"
    ],
    "correctIndex": 2,
    "explanation": "Filename normalization converts kebab to camel, so adminPanel selects that file because layout names are derived identifiers.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue has its own full markup, no NuxtLayout -->\n```\nWhy is omitting the layout there safer?",
    "options": [
      "SSR strips layouts on errors only",
      "Error pages cannot use slots",
      "Layouts forbid error props",
      "The default layout may be the component that threw"
    ],
    "correctIndex": 3,
    "explanation": "Avoiding the possibly broken shell prevents cascading failure, so error.vue stands alone because the layout is suspect.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "```vue\n<!-- checkout.vue definePageMeta({ layout: false }) -->\n<!-- layouts/default.vue exists -->\n```\nWhat wraps checkout?",
    "options": [
      "Nothing, layout false opts out entirely",
      "default.vue anyway",
      "error.vue",
      "app.vue as a layout record"
    ],
    "correctIndex": 0,
    "explanation": "False selects no layout, so the page renders bare because wrapping is opt-out per page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "```vue\n<!-- layouts/bare.vue: <main><slot /></main> -->\n<!-- login.vue definePageMeta({ layout: 'bare' }) -->\n```\nLogin page structure is...",
    "options": [
      "Default header plus login",
      "Bare main wrapper around login content",
      "Login without any wrapper possible",
      "The error page"
    ],
    "correctIndex": 1,
    "explanation": "Named layout selection replaces the default shell, so bare wraps the page because meta chose it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "```vue\n<!-- app/app.vue has no NuxtLayout, only NuxtPage -->\n<!-- layouts/default.vue exists -->\n```\nDo pages get the default layout?",
    "options": [
      "Only in production",
      "Yes, layouts apply automatically",
      "No, NuxtLayout must be present to render a layout",
      "Only on the server"
    ],
    "correctIndex": 2,
    "explanation": "NuxtLayout is the outlet for layouts, so without it there is no slot to host pages because the wrapper is missing.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "```vue\n<!-- layouts/docs.vue fetches nav in setup -->\n<!-- two docs pages share it, client navigation -->\n```\nNav fetch count across the navigation?",
    "options": [
      "Twice for every click",
      "Once per page always",
      "Never, layouts cannot fetch",
      "Once, layout persists and fetch is not repeated per page"
    ],
    "correctIndex": 3,
    "explanation": "Persistent layout setup runs once, so navigation reuses its fetched nav because the instance stays mounted.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "composables"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "```vue\n<template><div><aside>Side</aside><slot /></div></template>\n<!-- page content -->\n```\nWhere does page content appear in this layout?",
    "options": [
      "After the aside, inside the slot position",
      "Before the aside always",
      "In the aside element",
      "As a separate route"
    ],
    "correctIndex": 0,
    "explanation": "Slot position determines placement, so content flows where the slot sits because layouts are ordinary wrapper components.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Map.client.vue uses window.L -->\n<template><div ref=\"el\" /></template>\n```\nOn an SSR page, the map subtree initially...",
    "options": [
      "Is absent/placeholder until client mount, avoiding window on server",
      "Renders fully on the server",
      "Throws because client files are banned",
      "Becomes static HTML"
    ],
    "correctIndex": 0,
    "explanation": "Client suffix defers rendering to the browser, so SSR cannot touch window code because that side lacks it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Price.server.vue pure formatting -->\n```\nIn a hydrated page, this component...",
    "options": [
      "Hydrates with click handlers",
      "Renders HTML on the server only, no client instance",
      "Runs window code",
      "Needs Lazy prefix"
    ],
    "correctIndex": 1,
    "explanation": "Server suffix marks non-hydrated output, so interactivity is absent because the client never instantiates it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "```ts\ncomponents: [{ path: '~/components/ui', prefix: 'Ui', pathPrefix: false }]\n// ui/Button.vue\n```\nTemplate tag is...",
    "options": [
      "<Button /> only",
      "<UiUiButton />",
      "<UiButton /> by explicit prefix without folder path",
      "A route /ui/Button"
    ],
    "correctIndex": 2,
    "explanation": "Explicit prefix plus no pathPrefix yields UiButton, so the folder name is not prepended because naming config controls derivation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "```vue\n<template><app-button label=\"Save\" /></template>\n<!-- app/components/AppButton.vue -->\n```\nDoes this resolve?",
    "options": [
      "It fetches the component lazily",
      "No, templates require PascalCase only",
      "It becomes a plain HTML element always",
      "Yes, kebab-case tag maps to the PascalCase component"
    ],
    "correctIndex": 3,
    "explanation": "Vue resolves case variants, so kebab usage reaches the registered component because Nuxt names are normalized.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "```vue\n<button @click=\"show = true\">Open</button>\n<LazyReportPanel v-if=\"show\" />\n```\nWhen is ReportPanel chunk downloaded?",
    "options": [
      "When show first becomes true and it renders",
      "At initial page load always",
      "Never, Lazy means unused",
      "During prerender only"
    ],
    "correctIndex": 0,
    "explanation": "Lazy components load on first render, so the conditional gate defers download because the subtree mounts on demand.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "```vue\n<!-- components/forms/EmailField.vue and components/EmailField.vue both exist -->\n<template><EmailField /></template>\n```\nWhat ambiguity arises?",
    "options": [
      "Routes collide",
      "Two candidates for one name, resolution may warn or pick by priority",
      "Props merge automatically",
      "SSR duplicates the tag"
    ],
    "correctIndex": 1,
    "explanation": "Duplicate derived names conflict, so one tag cannot unambiguously bind because both files claim it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "```ts\n// nuxt.config components dirs includes ~/shared-ui global\n// shared-ui/Badge.vue used by a page with no import\n```\nWhy does Badge resolve there?",
    "options": [
      "Pages import all components implicitly",
      "Every folder in the repo is scanned",
      "The configured dir is scanned and registered",
      "Server utils register components"
    ],
    "correctIndex": 2,
    "explanation": "Custom dirs extend scanning, so Badge is known because config told Nuxt where components live.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "```vue\n<!-- wrapper with <slot name=\"header\" /> -->\n<template><TimesCard><template #header>Times</template></TimesCard></template>\n```\nWhere does \"Times\" appear?",
    "options": [
      "In the footer slot",
      "As a route heading",
      "Only in CSS",
      "In the wrapper header slot position"
    ],
    "correctIndex": 3,
    "explanation": "Named slots route parent content to outlets, so header markup lands at that position because the child renders it there.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "```vue\n<!-- app/components/ui/Button.vue, default pathPrefix -->\n<template><UiButton /></template>\n```\nIs UiButton correct?",
    "options": [
      "Yes, ui folder prefixes Button in the derived name",
      "No, only Button ever works",
      "It needs an explicit import always",
      "It becomes a server route"
    ],
    "correctIndex": 0,
    "explanation": "Subfolder names prefix components, so ui/Button is UiButton because derivation concatenates path segments.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "```vue\n<LazyChart v-if=\"opened\" />\n<!-- button sets opened=true -->\n```\nFirst click effect on network?",
    "options": [
      "Chart was already downloaded at load",
      "Chart chunk downloads, then the chart mounts",
      "Nothing downloads, Lazy is SSR only",
      "A full page reload occurs"
    ],
    "correctIndex": 1,
    "explanation": "Conditional lazy rendering triggers the fetch on demand, so the click pays download cost because mounting waited.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "```ts\n// app/composables/useTotals.ts\nexport function useTotals() { const t = ref(0); return { t } }\nexport function formatTotal(n) { /* ... */ }\n```\nA page calls formatTotal(3) with no import. Why?",
    "options": [
      "Only use-starting exports register",
      "All exports from composables files are auto-imported",
      "formatTotal becomes a component",
      "It is a Vue builtin"
    ],
    "correctIndex": 1,
    "explanation": "Scanning indexes every named export, so auxiliary helpers resolve because registration is not limited to use names.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "```ts\nfunction useBad() {\n  setTimeout(() => onMounted(() => {}), 100)\n}\n```\nWhy is registering onMounted inside the timeout unreliable?",
    "options": [
      "Nuxt needs no instance",
      "Timeouts are banned",
      "Lifecycle context is gone after async setup breaks synchronicity",
      "Hooks run on the server"
    ],
    "correctIndex": 2,
    "explanation": "Hooks must register during setup synchronously, so delayed registration misses the instance because context ended.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "```ts\nconst state = reactive({ count: 0 })\nconst { count } = useCounter(state) // returns destructured count\n```\nIncrementing state.count does not update the destructured count because...",
    "options": [
      "Counts are server state",
      "Reactive objects freeze",
      "Vue forbids destructuring",
      "Plain destructuring copies the primitive value"
    ],
    "correctIndex": 3,
    "explanation": "Destructuring a reactive object takes a snapshot value, so later mutation is invisible because the binding is detached.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "```ts\nconst { total } = useCart() // useCart returns { total: ref } via toRefs-safe object\n```\nTemplate shows stale total after adding an item. Likely cause?",
    "options": [
      "The ref was destructured losing its reactive link in script",
      "Cart state resets per render",
      "Templates cannot read refs",
      "SSR serialized an old payload"
    ],
    "correctIndex": 0,
    "explanation": "Losing the ref object breaks tracking, so the display freezes because updates target a different object.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "```ts\nasync function load() {\n  await someDelay()\n  return useFetch('/api/x') // after await, in an event handler\n}\n```\nWhy can Nuxt context be unavailable here?",
    "options": [
      "useFetch is client-only",
      "Nuxt instance context does not survive arbitrary async boundaries",
      "Handlers cannot fetch",
      "Awaits clear refs"
    ],
    "correctIndex": 1,
    "explanation": "Context is async-local during setup, so calls after awaits may lose it because the instance is not implicitly threaded.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-fetch"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "```ts\n// app/utils/useTheme.ts not registered in imports.dirs\nconst t = useTheme()\n```\nWhat happens without registration?",
    "options": [
      "It becomes a component",
      "utils always auto-import",
      "useTheme is undefined until the folder is scanned or imported",
      "NuxtPage provides it"
    ],
    "correctIndex": 2,
    "explanation": "Only scanned folders register, so utils outside them are invisible because auto-import is location-driven.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "```ts\n// composable caches last user in module variable\nlet cachedUser = null\n```\nTwo SSR requests on one server can...",
    "options": [
      "Disable setup",
      "Isolate per request automatically",
      "Serialize safely always",
      "See each other cached user, leaking across requests"
    ],
    "correctIndex": 3,
    "explanation": "Module scope is process-global on the server, so concurrent requests share it because isolation requires per-request state.",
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
    "question": "```ts\nconst url = useRequestURL()\n// SSR page builds canonical link\n```\nWhy is this better than location.origin here?",
    "options": [
      "SSR has no location, but the request URL is available",
      "location works on servers",
      "URLs are cookies",
      "SSR forbids strings"
    ],
    "correctIndex": 0,
    "explanation": "Server rendering lacks browser globals, so the request object supplies origin because Nuxt exposes it explicitly.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/report')\n</script>\n```\nTop-level await in setup on SSR means first HTML...",
    "options": [
      "Shows fallback instantly with no data",
      "Waits for the report so content is in the initial response",
      "Skips the fetch on server",
      "Renders only after a click"
    ],
    "correctIndex": 1,
    "explanation": "Awaited setup suspends rendering, so SSR completes after data arrives because the component cannot finish without it.",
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
    "question": "```ts\nexport function useWindowWidth() {\n  const w = ref(0)\n  if (import.meta.client) { onMounted(() => w.value = window.innerWidth) }\n  return w\n}\n```\nSSR first paint shows width...",
    "options": [
      "An error page",
      "The real width from the server",
      "0, then updates after client mount",
      "The viewport of the server monitor"
    ],
    "correctIndex": 2,
    "explanation": "Client-only assignment waits for mount, so initial render uses the default because the server has no window.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "```ts\n// app/plugins/analytics.ts (universal)\nconsole.log('analytics ready')\n```\nAn SSR first load logs how many times?",
    "options": [
      "Once only on the server",
      "Once only in the browser",
      "Twice: server plugin run, then client plugin run",
      "Never, universal plugins are skipped"
    ],
    "correctIndex": 2,
    "explanation": "Universal plugins execute in both app instances, so logs duplicate across the boundary because server and client each boot plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'theme', parallel: true,\n  async setup() { /* fetch remote theme */ }\n})\n// page reads $theme in setup\n```\nWith parallel and awaited remote fetch, what can delay mount?",
    "options": [
      "The server retries automatically",
      "Nothing, parallel skips setup",
      "Only CSS delays mount",
      "Page setup waits for the async plugin promise chain"
    ],
    "correctIndex": 3,
    "explanation": "Parallel permits concurrency but mount still awaits completion, so a slow fetch can gate pages because plugins finish before rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'reports', dependsOn: ['auth']\n})\n```\nWhat ordering is guaranteed?",
    "options": [
      "Plugin named auth completes before reports runs",
      "Reports runs first alphabetically",
      "Both run in parallel always",
      "Auth is loaded in the browser"
    ],
    "correctIndex": 0,
    "explanation": "dependsOn serializes named predecessors, so reports can use auth provides because dependency completion is enforced.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "```ts\nconst nuxtApp = useNuxtApp()\nnuxtApp.hook('app:mounted', () => trackReady())\n```\nWhen does trackReady fire?",
    "options": [
      "During CSS compilation",
      "After the client app mounts",
      "On every server request only",
      "At build time"
    ],
    "correctIndex": 1,
    "explanation": "Lifecycle hooks broadcast mount events, so the callback runs at that stage because the hook bus emits it.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "```ts\n// plugin A provides { $mode: 'a' }\n// plugin B (later) provides { $mode: 'b' }\n```\nComponents reading $mode see...",
    "options": [
      "An array [a, b]",
      "a, first always wins",
      "b, later provide overwrites the same key",
      "An error because duplicates are fatal always"
    ],
    "correctIndex": 2,
    "explanation": "Provides merge onto one instance, so later assignment replaces the key because properties are overwritten in order.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "```ts\n// app/plugins/broken.ts throws in setup\n// SSR request arrives\n```\nExpected result?",
    "options": [
      "Client renders with a warning page",
      "Page renders ignoring plugins",
      "Only that plugin is retried silently forever",
      "The request errors instead of rendering the page"
    ],
    "correctIndex": 3,
    "explanation": "Plugin failure aborts app creation, so rendering cannot proceed because setup precedes any page mount.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "```ts\n// server-only values set in universal plugin on server: secretToken\n// client logs $secretToken\n```\nWhat does the client plugin instance hold by default?",
    "options": [
      "Its own client-run value, not the server instance secret",
      "The identical server object reference",
      "A serialized copy automatically",
      "The server memory"
    ],
    "correctIndex": 0,
    "explanation": "Separate instances share no memory, so client plugins rerun setup because only serialization crosses the boundary.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'late', enforce: 'post',\n  setup(nuxtApp) { return { provide: { late: nuxtApp.$early + 1 } } }\n})\n```\nWhy does enforce post help here?",
    "options": [
      "It makes the plugin client-only",
      "It guarantees earlier plugins provided $early first",
      "It prerenders late",
      "It disables parallel mode"
    ],
    "correctIndex": 1,
    "explanation": "Post ordering runs after default plugins, so dependencies exist because earlier provides have landed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```ts\n// 10. reports.ts with dependsOn none, parallel: true\n// startup on slow network\n```\nWhat is the startup benefit versus sequential awaits?",
    "options": [
      "Network calls become local",
      "Plugins are skipped entirely",
      "Independent plugins overlap instead of waiting in series",
      "Mount never awaits plugins"
    ],
    "correctIndex": 2,
    "explanation": "Concurrency overlaps waits, so total startup shrinks because independent promises progress together.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "```ts\nreturn { provide: { greet: () => 'hi' } }\n// template {{ $greet() }} in a page\n```\nHow is greet accessed in templates?",
    "options": [
      "Through CSS",
      "As a route query param",
      "By importing the plugin file in template",
      "As app property $greet, provided by the plugin"
    ],
    "correctIndex": 3,
    "explanation": "Provides attach to the app instance, so templates reach them as properties because Vue exposes app provides.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "components"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "```ts\n// modules/chart/index.ts\nsetup() { addImports({ name: 'useChartTheme', from: resolve('./runtime/composables/useChartTheme') }) }\n```\nAfter enabling it, pages can...",
    "options": [
      "Skip nuxt.config",
      "Route to /useChartTheme",
      "Load chart CSS only",
      "Call useChartTheme() with no import"
    ],
    "correctIndex": 3,
    "explanation": "addImports registers the helper globally, so pages resolve it because the module taught the scanner its location.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "```ts\nsetups: { /* module defaults */ }\n// nuxt.config sets myModule: { color: 'navy' }, default color red\n```\nWhat color option wins inside the module?",
    "options": [
      "navy, project config overrides defaults",
      "red always",
      "Both concatenated",
      "undefined, defaults block config"
    ],
    "correctIndex": 0,
    "explanation": "User options layer over defaults, so project values win because config merging favors the applying project.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "```ts\n// module runtime/components/Chart.vue\nsetup() { addComponentsDir({ path: resolve('./runtime/components'), prefix: 'Ui' }) }\n```\nTemplate usage is...",
    "options": [
      "<Chart> only, prefix ignored",
      "<UiChart /> by the configured prefix",
      "/runtime/components/Chart route",
      "A server import"
    ],
    "correctIndex": 1,
    "explanation": "Components dir registration applies the prefix, so tags resolve by derived name because the module exposed its folder.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "```ts\nconst resolver = createResolver(import.meta.url)\naddPlugin(resolver.resolve('./runtime/plugin'))\n```\nWhy resolver.resolve here?",
    "options": [
      "It creates a route",
      "It resolves a URL at runtime",
      "It finds the plugin relative to this module file",
      "It hashes the plugin"
    ],
    "correctIndex": 2,
    "explanation": "Modules are relocated by projects, so relative resolution anchors paths to the module because absolute guesses would break.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "```ts\n// nuxt.config modules array no longer lists 'my-module'\n```\nAfter restart, its provided $helper becomes...",
    "options": [
      "CSS-only",
      "Still available from cache",
      "A page route",
      "Unavailable, the module is not loaded"
    ],
    "correctIndex": 3,
    "explanation": "Registration happens at startup from the modules list, so removing it removes provides because nothing registers them.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "```ts\nmeta: { name: 'legacy-ui', compatibility: { nuxt: '^3.0.0' } }\n// project on Nuxt 4\n```\nWhat may Nuxt signal?",
    "options": [
      "A compatibility warning for the unsupported major",
      "Automatic downgrade of Nuxt",
      "Silent guaranteed support",
      "Removal of module files"
    ],
    "correctIndex": 0,
    "explanation": "Declared ranges let Nuxt warn, so mismatch is visible because support cannot be assumed across majors.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "```ts\n// module setup logs nuxt.options.app.baseURL\n// project sets app.baseURL '/portal/'\n```\nThe logged baseURL is...",
    "options": [
      "The module default empty string",
      "/portal/, config is resolved before module setup",
      "Generated by the browser",
      "A CSS var"
    ],
    "correctIndex": 1,
    "explanation": "Modules read merged options, so project config is visible because resolution precedes setup.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "```ts\naddTemplate({ filename: 'chart-theme.mjs', getContents: () => 'export default \"navy\"' })\n```\nWhere does the generated file live?",
    "options": [
      "In app/pages/",
      "Inside public/",
      "In .nuxt generated output imported by runtime code",
      "In node_modules source"
    ],
    "correctIndex": 2,
    "explanation": "Templates generate build artifacts, so they land in .nuxt because generation is a build-stage output.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "```ts\n// layer provides app/components/Card.vue\n// module flag disables layer components via config attempt\n```\nTrue relationship: layers and modules differ because...",
    "options": [
      "Layers run only at runtime",
      "Layers are plugins",
      "Modules are folders of pages",
      "Layers supply project files, modules programmatically extend the build"
    ],
    "correctIndex": 3,
    "explanation": "Layers are composition of projects, modules are code extensions, so their mechanisms differ because one merges files and the other runs setup logic.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "```ts\n// module ships runtime/plugin.ts providing $toast\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n```\nEnabling the module in config gives pages...",
    "options": [
      "$toast via useNuxtApp, from the shipped runtime plugin",
      "A /toast route",
      "Toast CSS only without behavior",
      "Nothing until copied to app/plugins"
    ],
    "correctIndex": 0,
    "explanation": "Registered runtime plugins provide services, so enabling the module activates them because setup shipped the registration.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: ['track', 'auth', 'feature'] })\n```\nNavigation order is...",
    "options": [
      "track, then auth, then feature",
      "feature, auth, track",
      "Parallel, order is ignored",
      "Alphabetical: auth, feature, track"
    ],
    "correctIndex": 0,
    "explanation": "Middleware arrays execute in listed order, so guards run sequentially because the router awaits each in turn.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === '/login') return\n  if (!loggedIn.value) return navigateTo('/login?redirect=' + encodeURIComponent(to.fullPath))\n})\n```\nAn unauthenticated visit to /login...",
    "options": [
      "Loops forever",
      "Proceeds, the early return exempts the login page",
      "Shows the error page",
      "Redirects to /register"
    ],
    "correctIndex": 1,
    "explanation": "Explicit exemption breaks the loop, so login is reachable because the guard returns before redirecting its own target.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(() => abortNavigation())\n```\nA user clicks a link guarded this way. Result?",
    "options": [
      "A full reload occurs",
      "They land on a blank page",
      "They stay on the current page, navigation is cancelled",
      "The error page shows"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation cancels the transition, so the router remains because the guard vetoed movement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(async (to) => {\n  await checkAccess(to.params.id)\n})\n```\nWhile checkAccess is pending, navigation...",
    "options": [
      "Reloads document",
      "Completes immediately and discards the result",
      "Shows target page then rolls back",
      "Waits, the page does not transition yet"
    ],
    "correctIndex": 3,
    "explanation": "Async middleware is awaited by the router, so transition pauses because guards must finish before committing.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: [function () { /* inline guard */ }] })\n```\nWhat kind of middleware is this?",
    "options": [
      "An anonymous inline middleware defined in page meta",
      "A server middleware file",
      "A plugin hook",
      "A layout"
    ],
    "correctIndex": 0,
    "explanation": "Functions are allowed entries in meta, so page-local guards work inline because no named file is required.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "```ts\n// global middleware checks to.meta.requiresPlan\n// pricing page sets requiresPlan true, plan missing\n```\nNavigating to pricing...",
    "options": [
      "Renders pricing regardless of meta",
      "Redirects/blocks per the guard logic for missing plan",
      "Prerenders pricing",
      "Skips meta entirely"
    ],
    "correctIndex": 1,
    "explanation": "Meta flags drive guard decisions, so the plan check fires because the page declared that requirement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "```ts\nreturn navigateTo('/login', { replace: true })\n// in auth middleware for /account\n```\nAfter login success the user presses Back. History effect?",
    "options": [
      "History is cleared entirely",
      "Back always returns to blocked /account entry",
      "/account attempt was replaced, Back does not revisit the blocked entry the same way",
      "Replace disables Back button"
    ],
    "correctIndex": 2,
    "explanation": "Replace swaps the history entry, so the failed attempt is not stacked because redirect replaced rather than pushed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```ts\nconst next = sanitizeRedirect(route.query.redirect)\nreturn navigateTo(next || '/dashboard')\n```\nWhy sanitize here?",
    "options": [
      "To cache the target",
      "To speed login",
      "To type the query",
      "To reject external URLs supplied by attackers"
    ],
    "correctIndex": 3,
    "explanation": "Open redirects phish users off-site, so local allow-listing matters because query values are attacker-controlled.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "```ts\n// route middleware reads useCookie('session') on first SSR load of /dashboard\n```\nWhen does the guard execute?",
    "options": [
      "On the server for the initial request, and again on client navigations",
      "Only after hydration clicks",
      "Only in production builds",
      "Inside Nitro handlers only"
    ],
    "correctIndex": 0,
    "explanation": "Initial route resolution runs server-side, so guards execute there because SSR commits the first navigation too.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "```ts\n// api route /api/orders exists, route middleware named auth\nexport default defineNuxtRouteMiddleware(/* ... */)\n```\nDoes this guard run for direct $fetch('/api/orders') calls?",
    "options": [
      "Yes, all server requests",
      "No, route middleware guards page navigation not API requests",
      "Only for POST calls",
      "It replaces the handler"
    ],
    "correctIndex": 1,
    "explanation": "Route middleware lives in the router layer, so API fetches bypass it because only Nitro handlers answer those.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "server-api"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useFetch('/api/report')\nif (error.value) { /* show inline retry panel with refresh() */ }\n```\nWhy is inline handling appropriate here?",
    "options": [
      "All errors must be fatal",
      "The page shell loaded, only this fetch failed and can retry",
      "404s need no UI",
      "Refresh auto-fixes servers"
    ],
    "correctIndex": 1,
    "explanation": "Recoverable data errors keep the frame, so local retry UI fits because the failure is scoped to one request.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 410, statusMessage: 'Gone', fatal: true })\n```\nIn a page setup during SSR, the visitor sees...",
    "options": [
      "A blank outlet only",
      "The normal page with a toast",
      "The error page with 410 Gone semantics",
      "A redirect to home always"
    ],
    "correctIndex": 2,
    "explanation": "Fatal errors replace the app rendering, so the error page responds because local recovery was declined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "```vue\n<!-- error.vue button @click clearError() with no options -->\n```\nAfter a fatal error is cleared this way, what renders?",
    "options": [
      "Only CSS",
      "A server restart",
      "The same error forever by definition",
      "The app again at the resolved route once the cause is fixed/avoided"
    ],
    "correctIndex": 3,
    "explanation": "Clearing releases the error state, so Nuxt re-renders because the boundary no longer holds the failure.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 422, statusMessage: 'Invalid seats', data: { field: 'seats' } })\n```\nError.vue can read data.field to...",
    "options": [
      "Highlight the seats field problem specifically",
      "Submit the form automatically",
      "Delete the booking",
      "Cache the response"
    ],
    "correctIndex": 0,
    "explanation": "Structured data travels to the error page, so UI can be specific because the payload describes the failing field.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "```ts\n// server handler: try DB catch (e) { console.error(e); throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' }) }\n```\nClient receives...",
    "options": [
      "The raw DB stack trace",
      "500 with the generic message, details only in server logs",
      "200 with empty data",
      "A redirect to /error"
    ],
    "correctIndex": 1,
    "explanation": "Handlers translate failures, so clients get a safe message because internals were logged not leaked.",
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
    "question": "```ts\nconst { error } = await useFetch('/api/account')\nif (error.value?.statusCode === 401) navigateTo('/login')\n```\nAn expired session yields...",
    "options": [
      "A cached 200 page",
      "Empty account markup",
      "A redirect to login rather than broken private UI",
      "Prerendered account data"
    ],
    "correctIndex": 2,
    "explanation": "Auth status drives navigation, so the guard routes out because the page cannot fulfill its promise unauthenticated.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/ferries/missing') } catch (e) { log(e.statusCode, e.statusMessage) }\n// handler threw 404 No such ferry\n```\nWhat is logged?",
    "options": [
      "Nothing, $fetch swallows errors",
      "200 and OK",
      "Only the URL",
      "404 and No such ferry from the client error object"
    ],
    "correctIndex": 3,
    "explanation": "$fetch rejects with status-bearing errors, so catch code reads them because the client error mirrors the response.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "```ts\nshowError({ statusCode: 403, statusMessage: 'Forbidden' })\n```\nCalled in a page when a role check fails, result is...",
    "options": [
      "The full error page for 403",
      "An inline toast only",
      "Silent navigation",
      "A prerendered page"
    ],
    "correctIndex": 0,
    "explanation": "showError escalates to the error flow, so forbidden access gets a dedicated page because the route cannot proceed.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "```vue\n<!-- layout throws fatal error while rendering a page -->\n```\nWhere does the user end up?",
    "options": [
      "The same page with a banner",
      "error.vue, bypassing the broken layout shell",
      "The default page /",
      "A blank document"
    ],
    "correctIndex": 1,
    "explanation": "Fatal layout failures cannot render inside themselves, so the standalone error page responds because the shell is the casualty.",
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
    "question": "```ts\n// plugin registers nuxtApp.hook('app:error', handler) logging failures\n```\nWhen does handler fire?",
    "options": [
      "Only at build time",
      "On every click",
      "When app-level errors occur across pages",
      "Inside CSS"
    ],
    "correctIndex": 2,
    "explanation": "The error hook broadcasts failures, so centralized logging observes them because the app emits the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "plugins"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue -->\n<script setup>const err = useError()</script>\n<template><h1>{{ err.statusCode }} {{ err.statusMessage }}</h1></template>\n```\nA fatal 404 was thrown. The heading shows...",
    "options": [
      "The route path always",
      "Only a generic crash title",
      "404 plus its status message",
      "Nothing, useError fails in error.vue"
    ],
    "correctIndex": 2,
    "explanation": "useError exposes the active error, so status fields render because the boundary passed them into the page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "```vue\n<template>\n  <p v-if=\"error.statusCode === 404\">That crossing does not exist.</p>\n  <p v-else>Something went wrong.</p>\n</template>\n```\nA 500 fatal error renders...",
    "options": [
      "The throwing component",
      "The 404 crossing copy",
      "An empty page",
      "The generic something-went-wrong copy"
    ],
    "correctIndex": 3,
    "explanation": "Branching on statusCode separates causes, so 500 falls to the else because only 404 matches the first condition.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "```vue\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\nAfter a fatal error, clicking does...",
    "options": [
      "Clears error state and navigates home",
      "Only logs the click",
      "Reloads from the server necessarily",
      "Deletes the error page"
    ],
    "correctIndex": 0,
    "explanation": "The combined call resets and routes, so recovery is one action because clearError accepts a redirect target.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/\">Home</NuxtLink>\n<!-- inside error.vue after fatal error, no clearError -->\n```\nWhy might the user stay stuck?",
    "options": [
      "Links never work in error pages",
      "Fatal error state persists until clearError runs",
      "Home route is missing",
      "SSR blocks links"
    ],
    "correctIndex": 1,
    "explanation": "The boundary holds until cleared, so plain navigation does not release it because error state is separate from routing.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "```vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n<template><p>{{ error.statusMessage }}</p></template>\n```\nThe error prop here is...",
    "options": [
      "The request body",
      "A route object",
      "The thrown error Nuxt passes to the root error component",
      "A CSS variable"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt supplies the failure as a prop, so rendering reads it because the boundary contract defines that input.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 404, data: { path: '/ferries/9' } })\n```\nError.vue displays data.path to show...",
    "options": [
      "CSS classes",
      "The server file system",
      "User passwords",
      "Which requested path was not found"
    ],
    "correctIndex": 3,
    "explanation": "Custom data travels with the error, so context can render because the payload is part of the thrown object.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue renders header/footer itself, no NuxtLayout -->\n```\nWhy is this right for a layout-caused crash?",
    "options": [
      "The broken layout is bypassed entirely",
      "Layouts are forbidden by law",
      "Error pages need titles only",
      "Slots cannot render text"
    ],
    "correctIndex": 0,
    "explanation": "Standalone markup avoids the failed shell, so the error page can render because it assumes nothing from layouts.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "```ts\n// no app/error.vue in the project, fatal 500 in dev\n```\nWhat does the developer see?",
    "options": [
      "A blank browser tab",
      "Nuxt default error page with details",
      "The homepage with a toast",
      "Only a JSON body"
    ],
    "correctIndex": 1,
    "explanation": "Built-in error rendering ships by default, so failures still display because Nuxt supplies a fallback root.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "```ts\n// $fetch('/api/missing') throws 404 JSON from a handler\n```\nDoes app/error.vue render for that catch?",
    "options": [
      "Only if fatal is set in $fetch",
      "Yes, an HTML error page replaces the catch",
      "No, the API error is handled in code; error.vue is for app render failures",
      "Via the layout"
    ],
    "correctIndex": 2,
    "explanation": "API errors surface as rejected promises, so error.vue is not involved because no Vue render failed.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "api-handlers"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "```vue\n<template v-if=\"error.statusCode === 500\">\n  <p>Reference shown to support: {{ error.data?.ref }}</p>\n</template>\n```\nWhy include a support reference?",
    "options": [
      "To prerender the page",
      "To expose stack traces",
      "To set cookies",
      "Users can quote a traceable id without seeing internals"
    ],
    "correctIndex": 3,
    "explanation": "A safe reference aids support, so detail is shared as an id because raw internals stay server-side.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "security"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "```\napp/pages/users/[userId]/posts/[postId].vue\nGET /users/7/posts/9\n```\nroute.params holds...",
    "options": [
      "Only postId",
      "One combined \"7/9\" param",
      "Numbers 7 and 9",
      "userId \"7\" and postId \"9\" as strings"
    ],
    "correctIndex": 3,
    "explanation": "Each segment binds its own name, so nested identifiers arrive separately because brackets define captures.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst route = useRoute()\nconst item = ref(null)\nwatch(() => route.params.id, loadItem, { immediate: true })\n</script>\n```\nNavigating /items/1 to /items/2...",
    "options": [
      "Watcher refetches item 2 into the reused component",
      "Setup reruns from scratch automatically",
      "Nothing changes, params freeze",
      "A full reload is forced"
    ],
    "correctIndex": 0,
    "explanation": "Reused instances need reactive param watching, so the watcher reloads because setup executed only once.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "```ts\nconst slug = useRoute().params.slug\nconst path = Array.isArray(slug) ? slug.join('/') : slug\n```\nFor /docs/guide/install with [...slug], path is...",
    "options": [
      "guide only",
      "guide/install",
      "install only",
      "An error, slugs are numbers"
    ],
    "correctIndex": 1,
    "explanation": "Catch-all collects segments, so joining reconstructs the nested path because the array preserves order.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "```\napp/pages/shop/[[category]].vue\nGET /shop\n```\nroute.params.category is...",
    "options": [
      "An empty string always",
      "\"shop\"",
      "undefined, optional segment absent",
      "A 404 trigger"
    ],
    "correctIndex": 2,
    "explanation": "Optional segments may be omitted, so the base route matches without a value because absence is allowed.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "```ts\n// pages menu.vue static and [name].vue dynamic\nGET /menu\n```\nWhich page renders?",
    "options": [
      "Error page",
      "[name].vue with name menu always",
      "Both nested",
      "menu.vue, exact static segment wins"
    ],
    "correctIndex": 3,
    "explanation": "Static siblings are more specific, so they match first because routing ranks exact segments higher.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "```ts\nconst name = useRoute().name\n// from app/pages/users/[id].vue\n```\nTypical generated name is...",
    "options": [
      "users-id",
      "index",
      "users/[id]",
      "The component file hash"
    ],
    "correctIndex": 0,
    "explanation": "Route names derive from the file path, so segments become the name because Nuxt generates records predictably.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "```ts\nconst code = useRoute().params.code // /ferries/007\n```\nUsed as a display code before conversion, code equals...",
    "options": [
      "7",
      "\"007\" with leading zeros intact",
      "undefined",
      "007 as a number literal"
    ],
    "correctIndex": 1,
    "explanation": "Params are strings, so formatting survives until deliberate conversion because parsing is the developer choice.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "```ts\nif (!/^\\d+$/.test(String(route.params.id))) throw createError({ statusCode: 404 })\n```\nFor /items/abc this guard...",
    "options": [
      "Redirects home",
      "Queries the database with abc anyway",
      "Produces a clean 404 before any lookup",
      "Prerenders items"
    ],
    "correctIndex": 2,
    "explanation": "Validating shape rejects nonsense early, so the error is intentional because untrusted segments need checks.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\n// at /items/5?tab=crew#top\n```\nroute.fullPath is...",
    "options": [
      "Only the hash",
      "/items/5 only",
      "items-[id] pattern",
      "/items/5?tab=crew#top"
    ],
    "correctIndex": 3,
    "explanation": "fullPath is the concrete visited URL, so query and hash are included because it records location as-is.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "```\napp/pages/blog/[slug].vue\nNuxtLink built with { name: 'blog-slug', params: { slug: 'hello' } }\n```\nResulting href is...",
    "options": [
      "/blog/hello from the named route",
      "/blog-slug/hello",
      "A query string only",
      "An error, names cannot take params"
    ],
    "correctIndex": 0,
    "explanation": "Named routes accept params, so the link builds the concrete path because the record pattern fills the segment.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "```ts\nconst { data, status } = await useAsyncData('report', () => $fetch('/api/report'))\n```\nAfter success status.value is...",
    "options": [
      "\"success\"",
      "\"pending\"",
      "\"idle\"",
      "\"error\""
    ],
    "correctIndex": 0,
    "explanation": "Completion sets success, so status settles because the lifecycle reached its terminal good state.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "```ts\nconst { data } = useAsyncData('menu', () => $fetch('/api/menu'), { default: () => [] })\n```\nBefore resolution, data.value is...",
    "options": [
      "null always",
      "[] from the default option",
      "The API response guessed",
      "undefined, defaults are ignored"
    ],
    "correctIndex": 1,
    "explanation": "default seeds the ref, so templates can iterate safely because an initial value exists before completion.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "```ts\nconst id = ref(1)\nconst { data } = useAsyncData('item', () => $fetch(`/api/items/${id.value}`), { watch: [id] })\nid.value = 2\n```\nChanging id triggers...",
    "options": [
      "A route change",
      "Nothing, watch is decorative",
      "A refetch for item 2",
      "A server restart"
    ],
    "correctIndex": 2,
    "explanation": "Declared watch sources rerun the handler, so new params fetch fresh data because dependencies are tracked explicitly.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "```ts\nconst { data, execute } = useAsyncData('search', () => $fetch('/api/search'), { immediate: false })\n```\nStatus before execute() is called?",
    "options": [
      "pending forever",
      "success with empty data",
      "error",
      "idle, nothing has run"
    ],
    "correctIndex": 3,
    "explanation": "immediate false leaves the fetch unstarted, so status idles because no execution was requested.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "```ts\n// key computed from route param: `item-${route.params.id}`\n// navigate /items/1 -> /items/2\n```\nWhy does the new key matter?",
    "options": [
      "A separate cache entry loads for item 2",
      "Keys force reloads of the document",
      "Old data is overwritten globally",
      "SSR is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Param-derived keys partition cache, so each item reuses its own entry because addressing follows the key.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "caching"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "```ts\nconst { data } = await useAsyncData('lazy-feed', () => $fetch('/api/feed'), { lazy: true })\n```\nOn client navigation, the route commit...",
    "options": [
      "Waits for every byte regardless",
      "Does not wait for the feed to finish",
      "Fails without data",
      "Is prerendered"
    ],
    "correctIndex": 1,
    "explanation": "Lazy fetching unblocks navigation, so shells appear first because resolution continues in background.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "```ts\n// handler returns { users: [{name:'Ada'}] }\n// transform: (r) => r.users.map(u => u.name)\n```\ndata.value after resolve is...",
    "options": [
      "undefined, transform discards data",
      "{ users: [...] } unchanged",
      "[\"Ada\"]",
      "A string \"Ada\""
    ],
    "correctIndex": 2,
    "explanation": "Transform replaces stored data, so consumers receive the mapped array because storage holds transformed output.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useAsyncData('times', fetchTimes)\n// server fixed; button calls refresh()\n```\nAfter a failed first attempt, refresh...",
    "options": [
      "Only re-reads cache",
      "Clears the route",
      "Rebuilds the app",
      "Re-runs fetchTimes and updates data/error"
    ],
    "correctIndex": 3,
    "explanation": "Refresh re-executes the handler, so recovery is possible because function-based fetching can run again.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "```ts\nawait useAsyncData('profile', () => $fetch('/api/bad'))\n// handler responds 500\n```\nClient hydration sees the fetch as...",
    "options": [
      "An error state carried in payload/status",
      "Success with empty profile",
      "A redirect to home",
      "Nothing, errors vanish"
    ],
    "correctIndex": 0,
    "explanation": "SSR errors serialize into async state, so the client learns of failure because error is part of the result.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "```ts\nconst results = []\n// two components call useAsyncData same key different handlers in one setup pass\n```\nDeduped outcome is typically...",
    "options": [
      "Two independent entries under one key",
      "One shared result for the key, handlers do not both run to completion",
      "A crash on duplicate keys",
      "CSS merging"
    ],
    "correctIndex": 1,
    "explanation": "Same-key calls share state, so the registry reuses one fetch because identity overrides duplicate registrations.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "```ts\nconst { data } = await useLazyFetch('/api/slow-report')\n```\nOn navigation the page...",
    "options": [
      "Blocks until the report completes",
      "Commits without waiting for slow-report, data fills in later",
      "Fails because lazy fetch is invalid",
      "Prerenders the report"
    ],
    "correctIndex": 1,
    "explanation": "Lazy fetch resolves after navigation, so the shell commits because blocking was opted out.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "```ts\nconst api = $fetch.create({ baseURL: 'https://cms.example', headers: { 'x-locale': 'en' } })\nawait api('/pages/home')\n```\nThe request targets...",
    "options": [
      "A route named pages-home",
      "/pages/home on the Nuxt server only",
      "https://cms.example/pages/home with the x-locale header",
      "Nothing, instances cannot call"
    ],
    "correctIndex": 2,
    "explanation": "Instance defaults prepend and header, so calls inherit configuration because the factory captured them.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/items', { query: { tags: ['a', 'b'], page: 2 } })\n```\nRequest URL query is structured as...",
    "options": [
      "Ignored, query needs strings",
      "tags=a,b-page2 raw",
      "A JSON body only",
      "tags repeated for a and b, plus page=2, encoded by the layer"
    ],
    "correctIndex": 3,
    "explanation": "Array query values serialize per item, so encoding is handled because options are structured data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/boats/1', { pick: ['name', 'seats'] })\n// API returns { name, seats, secretInternal }\n```\ndata.value contains...",
    "options": [
      "Only name and seats",
      "All fields including secretInternal",
      "Only secretInternal",
      "Nothing, pick empties data"
    ],
    "correctIndex": 0,
    "explanation": "Pick subsets the stored response, so extra fields drop because storage keeps selected keys.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/me', {\n  onRequest({ options }) { options.headers = { Authorization: `Bearer ${token.value}` } }\n})\n```\nThe interceptor purpose is to...",
    "options": [
      "Render the response",
      "Attach the current token before sending",
      "Cache the token",
      "Change the URL path"
    ],
    "correctIndex": 1,
    "explanation": "Request hooks mutate outgoing options, so credentials ride along because interception precedes dispatch.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/orders', { method: 'POST', body: { seats: 2 }, immediate: false })\n// later: execute()\n```\nWhen does the POST happen?",
    "options": [
      "At build time",
      "Immediately at setup",
      "Only when execute() is called",
      "Never, POST needs a form"
    ],
    "correctIndex": 2,
    "explanation": "immediate false defers execution, so the mutation waits because setup did not fire the request.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "```ts\n// page SSR calls internal /api/clock via useFetch\n```\nHow does the server-side call reach Nitro?",
    "options": [
      "It always fails on server",
      "Via the visitor browser proxy",
      "By DNS lookup to itself necessarily",
      "Nuxt performs it in-process without needing a public origin URL"
    ],
    "correctIndex": 3,
    "explanation": "Internal calls are shortcut during SSR, so relative URLs work because the composable knows the local server.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/x', { onResponseError({ response }) { trackError(response.status) } })\n```\nA 500 response triggers...",
    "options": [
      "trackError(500), then the error surfaces to the caller",
      "Nothing, error hooks swallow failures",
      "A redirect automatically to home",
      "A successful data value"
    ],
    "correctIndex": 0,
    "explanation": "Error interceptors observe failures, so side effects run because rejection passes through the hook.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "```ts\nconst token = useCookie('session')\nconst { data } = await useFetch('/api/me', { headers: computed(() => ({ Authorization: token.value })) })\n```\nAfter login rotates the cookie (watched URL refetch), headers...",
    "options": [
      "Stay with the first token forever",
      "Use the new token value on refetch",
      "Become a route param",
      "Are stripped by Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Reactive headers recompute per fetch, so fresh credentials apply because the source is tracked.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => $fetch('/upstream/report'))\n```\nWhy $fetch, not useFetch, inside this handler?",
    "options": [
      "Handlers cannot fetch",
      "useFetch renders HTML there",
      "Handlers need plain promises, payload composables belong in app setup",
      "$fetch is a component"
    ],
    "correctIndex": 2,
    "explanation": "Server handlers run outside component lifecycle, so plain fetch fits because SSR payload state is irrelevant there.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "```ts\nlet calls = 0\n// setup SSR and hydration both call useState('n', () => ++calls)\n```\nAfter hydration, calls total is...",
    "options": [
      "0, initializers never run",
      "2, initializer ran on both sides",
      "1, client reuses the serialized server value",
      "calls is undefined on client"
    ],
    "correctIndex": 2,
    "explanation": "Serialized state skips client initialization, so the factory ran once server-side because reuse is by key.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "```ts\n// CompA: useState('shared', () => 'from-a')\n// CompB: useState('shared', () => 'from-b')\n```\nBoth components display...",
    "options": [
      "An error on duplicate keys",
      "Each their own initializer result",
      "An array of both",
      "The first-created value for 'shared'"
    ],
    "correctIndex": 3,
    "explanation": "One key maps to one ref, so later initializers are ignored because identity already exists.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "```ts\nconst cart = useState('cart', () => [])\ncart.value.push({ id: 1 })\n```\nAnother component reading cart sees...",
    "options": [
      "The pushed item, same reactive array",
      "An empty array until reload",
      "Only the server snapshot",
      "A copy frozen at creation"
    ],
    "correctIndex": 0,
    "explanation": "Shared refs expose one proxy, so mutation is visible because both hold the same reactive array.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "```ts\nconst user = useState('user', () => null)\nuser.value = { name: 'Ada' }\n// full page reload, no persistence configured\n```\nAfter reload user is...",
    "options": [
      "{ name: 'Ada' } restored",
      "null again from a fresh initializer",
      "The previous session user",
      "undefined forever"
    ],
    "correctIndex": 1,
    "explanation": "Memory state does not survive reloads, so the initializer reseeds because storage was never durable.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "```ts\n// SSR sets useState('visits', () => 0), increments during render\n// second concurrent request renders same page\n```\nSecond response visits value is...",
    "options": [
      "A global module counter",
      "The first request count continued",
      "Its own count starting at 0, requests are isolated",
      "Shared across users"
    ],
    "correctIndex": 2,
    "explanation": "Per-request app instances isolate state, so concurrent renders do not leak because each has its own store.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "```ts\nconst copied = useState('theme', () => 'light').value\n// elsewhere theme changes to dark\n```\nComponent showing copied displays...",
    "options": [
      "undefined",
      "dark, strings sync magically",
      "An error",
      "light, it holds a detached snapshot"
    ],
    "correctIndex": 3,
    "explanation": "Reading .value into a plain variable snapshots primitives, so later ref changes are invisible because the link was cut.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "```ts\n// feature X: useState('data', () => ({total: 1}))\n// feature Y: useState('data', () => ({name: 'x'}))\n```\nFeature Y reading data finds...",
    "options": [
      "Feature X object shape, a key collision",
      "Its own object, keys namespace by feature",
      "A merged shape automatically",
      "An empty object"
    ],
    "correctIndex": 0,
    "explanation": "Un-namespaced keys alias one slot, so shapes clash because identity is global by key.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "```ts\nconst prefs = useState('prefs', () => ({ lang: 'en' }))\nprefs.value.lang = 'fr'\n```\nA header component reading prefs.value.lang shows...",
    "options": [
      "en until remount",
      "fr, deep mutation through the proxy",
      "Only server-rendered en forever",
      "An error, nested sets are blocked"
    ],
    "correctIndex": 1,
    "explanation": "Reactive proxies track deep writes, so readers update because the same object is shared.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "```ts\n// page A sets useState('draft', () => 'hello')\n// navigate (no reload) to page B with no such key yet\nconst d = useState('draft', () => 'empty')\n```\nPage B reads d.value as...",
    "options": [
      "undefined",
      "empty, state resets per page",
      "hello, client navigation preserves app state",
      "A server-refetched value"
    ],
    "correctIndex": 2,
    "explanation": "Client navigation keeps the app instance, so state persists across pages because only reloads reset it.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "pages"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "```ts\n// SSR payload contains useState('cart-count', 3)\n// client setup: useState('cart-count', () => 0)\n```\nHydrated value is...",
    "options": [
      "undefined until a click",
      "0 from the client initializer",
      "Both depending on read order",
      "3 from the server payload"
    ],
    "correctIndex": 3,
    "explanation": "Serialized entries override client initializers, so hydration adopts server state because keys match.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "```ts\nconst lang = useCookie('lang', { default: () => 'en' })\n// user sets lang to fr, reloads\n```\nSSR on reload reads lang as...",
    "options": [
      "A fresh random value",
      "en, defaults always win",
      "undefined, cookies are client-only",
      "fr, the cookie arrives with the request"
    ],
    "correctIndex": 3,
    "explanation": "Cookie state persists and travels, so SSR renders fr because the request carries the stored preference.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = storeToRefs(store)\n// another component calls store.setTheme('dark')\n```\ntheme updates reactively because...",
    "options": [
      "storeToRefs returned a live ref linked to the store",
      "Destructuring copies are reactive anyway",
      "Pinia polls components",
      "SSR serialized dark"
    ],
    "correctIndex": 0,
    "explanation": "Linked refs track store fields, so external actions propagate because the binding was preserved.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = store // plain destructure\n// store.setTheme('dark') elsewhere\n```\nLocal theme after the action...",
    "options": [
      "Updates automatically",
      "Stays stale, plain destructure snapshot the value",
      "Throws an error",
      "Becomes dark via cookie"
    ],
    "correctIndex": 1,
    "explanation": "Plain destructuring detaches primitives, so tracking is lost because the copy is not a ref.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "```ts\n// @pinia/nuxt installed, action during SSR sets cart.count = 2\n// client component reads store after hydration\n```\nClient reads count...",
    "options": [
      "undefined until an action reruns",
      "0, stores reset on hydration",
      "2, serialized by the Pinia Nuxt module",
      "A server-only value inaccessible"
    ],
    "correctIndex": 2,
    "explanation": "Initial state serializes into payload, so the client store starts hydrated because the module bridges instances.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "```vue\n<!-- page A local ref open=false, navigates to B and back -->\n```\nLocal ref after returning is...",
    "options": [
      "Serialized in payload",
      "Preserved like useState",
      "Stored in a cookie",
      "Reset, the page component remounted fresh"
    ],
    "correctIndex": 3,
    "explanation": "Component-local state dies with the instance, so navigation away discards it because nothing shared holds the value.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "```ts\nconst drawer = useState('drawer', () => false)\n// page A opens drawer, navigate to B (no reload)\n```\nPage B sees drawer...",
    "options": [
      "true, useState persists across client navigation",
      "false, state resets per page",
      "undefined",
      "Only after SSR"
    ],
    "correctIndex": 0,
    "explanation": "App-level state survives routing, so B inherits it because the Nuxt app instance persists.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "```ts\n// preference must render correctly in SSR after reload\nconst theme = useCookie('theme', { default: () => 'light' })\n```\nReturning user with dark cookie, first HTML theme is...",
    "options": [
      "light, then flips after JS",
      "dark, cookie read during SSR",
      "Blank until hydration",
      "light forever"
    ],
    "correctIndex": 1,
    "explanation": "Cookies are request data, so SSR renders the stored choice because the server receives it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "```ts\n// simple shared counter composable wrapping useState('count')\n// two components increment via the composable\n```\nBoth displays stay in sync because...",
    "options": [
      "SSR merges them later",
      "Each got its own counter copy",
      "They read the same useState ref by key",
      "Cookies synchronize counts"
    ],
    "correctIndex": 2,
    "explanation": "One key equals one ref, so increments are shared because both consumers hold the same reactive source.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "```ts\nconst region = useCookie('region', { default: () => 'eu', maxAge: 60 * 60 * 24 * 30 })\n```\nmaxAge here means the cookie...",
    "options": [
      "Renews on every read",
      "Is valid for 30 server requests",
      "Prerenders for a month",
      "Expires after 30 days in the browser"
    ],
    "correctIndex": 3,
    "explanation": "maxAge is a lifetime in seconds, so persistence ends by schedule because the browser enforces expiry.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "```ts\n// server action in Pinia store fetches user during SSR setup of a page\n```\nWhat must exist for client components to reuse it?",
    "options": [
      "@pinia/nuxt serialization of initial state into payload",
      "A cookie per field",
      "Client refetch on mount always",
      "localStorage mirroring manual code"
    ],
    "correctIndex": 0,
    "explanation": "Module-managed serialization carries state across, so reuse happens because hydration adopts the payload store snapshot.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "plugins"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "```ts\n// server/api/tickets/[id].get.ts\nreturn { id: getRouterParam(event, 'id') }\n// GET /api/tickets/007\n```\nResponse id is...",
    "options": [
      "\"007\" as a string with leading zeros",
      "7 as a number",
      "undefined until parsed",
      "The whole path"
    ],
    "correctIndex": 0,
    "explanation": "Path segments are text, so leading zeros survive because no numeric coercion occurs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "```ts\nconst q = getQuery(event)\n// GET /api/items?tag=a&tag=b&page=2\nreturn { tags: q.tag, pageType: typeof q.page }\n```\nResult is...",
    "options": [
      "tags \"a\" and page 2 numeric",
      "tags ['a','b'] and pageType \"string\"",
      "tags undefined, repeats invalid",
      "page as boolean true"
    ],
    "correctIndex": 1,
    "explanation": "Repeated keys array-ify and scalars stay strings, so both observations follow because URL parsing is textual.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setResponseStatus(event, 201)\n  return { id: 42 }\n})\n```\nClient receives...",
    "options": [
      "A redirect to /42",
      "Status 200 always",
      "Status 201 with JSON { id: 42 }",
      "An HTML page"
    ],
    "correctIndex": 2,
    "explanation": "setResponseStatus stamps the outgoing response, so creation semantics combine with the JSON body because both are set on the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "```ts\n// GET /api/users/7/posts/9\nreturn getRouterParams(event)\n```\nReturned object is...",
    "options": [
      "Headers object",
      "{ id: '7/9' } combined",
      "Query values only",
      "{ userId: '7', postId: '9' } style captures"
    ],
    "correctIndex": 3,
    "explanation": "Plural params collect every named segment, so nested ids destructure because the map holds each capture.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => { throw createError({ statusCode: 409, statusMessage: 'Seat taken' }) })\n```\n$fetch caller catches an error with...",
    "options": [
      "statusCode 409 and message Seat taken",
      "A resolved empty object",
      "A 200 success",
      "Only a generic network failure"
    ],
    "correctIndex": 0,
    "explanation": "Thrown server errors reject client fetches with metadata, so the caller can branch because status travels in the error.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => 42)\n// GET that route\n```\nResponse body is...",
    "options": [
      "JSON error",
      "42 as plain text/number body",
      "Empty always",
      "A rendered component"
    ],
    "correctIndex": 1,
    "explanation": "Primitive returns serialize directly, so scalar endpoints respond with the value because Nitro sends it as body.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "```ts\nconst { seats } = await readBody(event)\nif (typeof seats !== 'number') throw createError({ statusCode: 400 })\n```\nA client POSTs { \"seats\": \"two\" }. Result?",
    "options": [
      "201 created",
      "A booking for two",
      "400, validation rejects the string seats",
      "Silent coercion to 2"
    ],
    "correctIndex": 2,
    "explanation": "Type checks guard logic, so malformed input fails fast because handlers must not trust payloads.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "```ts\n// cached expensive report handler, maxAge 120\n// 100 requests arrive in one minute\n```\nExpensive report computations are roughly...",
    "options": [
      "One per client IP necessarily",
      "One hundred",
      "Zero, cached handlers skip first call",
      "One within the TTL window"
    ],
    "correctIndex": 3,
    "explanation": "Replay inside TTL serves repeats, so computation collapses because the wrapper caches by route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "```ts\nreturn { q: getQuery(event).q, id: getRouterParam(event, 'id') }\n// GET /api/items/9?q=hat\n```\nResponse is...",
    "options": [
      "{ q: 'hat', id: '9' } from distinct sources",
      "{ q: '9', id: 'hat' } swapped",
      "{ q: undefined, id: undefined }",
      "An error, sources conflict"
    ],
    "correctIndex": 0,
    "explanation": "Params come from path and query from ?, so each reads its own channel because the helpers target distinct URL parts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  const body = await readBody(event)\n  return body.name\n})\n```\nFor POST { \"name\": \"Aurora\" } with correct await, returns...",
    "options": [
      "The query string",
      "\"Aurora\" from the parsed JSON body",
      "A header value",
      "undefined always"
    ],
    "correctIndex": 1,
    "explanation": "readBody parses JSON payloads, so fields are accessible because the body channel was read.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "```ts\n// middleware: event.context.requestId = 'r-7'\n// handler returns { id: event.context.requestId }\n```\nGET returns...",
    "options": [
      "{ id: undefined } context is handler-local",
      "{ id: 'r-7' } from shared event context",
      "A cookie value",
      "The middleware file name"
    ],
    "correctIndex": 1,
    "explanation": "Context persists across the request pipeline, so downstream reads upstream writes because both share the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "server-routes"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "```ts\nsetHeader(event, 'X-Mode', 'a')\nsetHeader(event, 'X-Mode', 'b')\nreturn {}\n```\nResponse X-Mode header is...",
    "options": [
      "Both a and b combined",
      "a, b appended as list",
      "b, set replaces the previous value",
      "Absent, set is request-only"
    ],
    "correctIndex": 2,
    "explanation": "setHeader overwrites by name, so the last call wins because headers are single-valued under set semantics.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "```ts\nappendHeader(event, 'Set-Cookie', 'a=1')\nappendHeader(event, 'Set-Cookie', 'b=2')\nreturn {}\n```\nResponse carries...",
    "options": [
      "A combined invalid cookie",
      "Only b=2, append replaces",
      "No cookies, append is request-side",
      "Both cookie headers as separate values"
    ],
    "correctIndex": 3,
    "explanation": "Append preserves multi-value headers, so both cookies ship because each call adds a value.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "```ts\nreturn getHeader(event, 'X-Request-Trace')\n// client sent x-request-trace: t-9\n```\nHandler returns...",
    "options": [
      "t-9, header lookup is case-insensitive",
      "undefined, casing must match exactly",
      "The query string",
      "A 404"
    ],
    "correctIndex": 0,
    "explanation": "HTTP header names fold case, so lookup succeeds because casing is not significant.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "```ts\nconst headers = readHeaders(event)\nreturn headers['accept-language']\n```\nClient sent Accept-Language: fr. Result is...",
    "options": [
      "undefined, readHeaders is response-side",
      "fr from the normalized headers map",
      "The full request body",
      "en always"
    ],
    "correctIndex": 1,
    "explanation": "readHeaders lower-cases names into an object, so language negotiation reads it because keys are normalized.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "```ts\n// logout handler\ndeleteCookie(event, 'session')\nreturn { ok: true }\n```\nBrowser effect is...",
    "options": [
      "All cookies in the browser deleted",
      "Cookie becomes a session cookie forever",
      "Session cookie expired/removed, next requests lack it",
      "Nothing, delete is server-memory only"
    ],
    "correctIndex": 2,
    "explanation": "Deletion sends an expired cookie, so the browser drops that name because expiry instructs removal.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'prefs', 'dark', { path: '/', maxAge: 60 * 60 * 24 * 7 })\n```\nThe cookie...",
    "options": [
      "Becomes a query param",
      "Lives only during this response render",
      "Is httpOnly by default assumption",
      "Is stored by the browser for a week at root path"
    ],
    "correctIndex": 3,
    "explanation": "Server Set-Cookie with maxAge persists client-side, so later requests read it because the browser retains it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "state-management"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "```ts\n// middleware branches: if (event.path.startsWith('/api/')) { /* api logic */ }\n```\nWhich requests take that branch?",
    "options": [
      "Only paths under /api/, others fall through",
      "Every request including pages",
      "Only POST requests",
      "None, path is unavailable"
    ],
    "correctIndex": 0,
    "explanation": "event.path carries the URL pathname, so prefix checks scope middleware because routing data is readable.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "```ts\nconst body = await readBody(event)\nreturn { echoed: body.title }\n// POST { \"title\": \"Aurora\" }\n```\nResponse is...",
    "options": [
      "{ echoed: undefined } body is query",
      "{ echoed: 'Aurora' }",
      "A redirect",
      "{ echoed: '' } empty parsing"
    ],
    "correctIndex": 1,
    "explanation": "readBody parses JSON into fields, so title echoes because the payload was materialized.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' })\n```\nWhy combine these flags for a session?",
    "options": [
      "They cache the token",
      "They make the cookie public",
      "They limit script access, HTTPS-only transport and cross-site sending",
      "They prerender login"
    ],
    "correctIndex": 2,
    "explanation": "Flag composition hardens sessions, so theft and misuse shrink because each attribute closes a channel.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "```ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// POST { email: 'nope', seats: 2 } via readValidatedBody\n```\nHandler outcome is...",
    "options": [
      "Seats coerced and email ignored",
      "201 with a bad email stored",
      "400 validation error, booking not created",
      "A redirect to signup"
    ],
    "correctIndex": 2,
    "explanation": "Schema failure rejects before logic, so invalid email stops creation because validated reading throws.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "```ts\nz.coerce.number().int().min(1)\n// form sends seats as \"3\"\n```\nParsed seats value is...",
    "options": [
      "Boolean true",
      "String \"3\" rejected",
      "NaN always",
      "Number 3 after coercion"
    ],
    "correctIndex": 3,
    "explanation": "Coercion converts text explicitly, so downstream math is numeric because the schema defined the conversion.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ validate: (route) => /^\\d+$/.test(route.params.id) })\n// visit /items/abc\n```\nNavigation...",
    "options": [
      "Fails validation with a 404 error",
      "Renders with id abc anyway",
      "Redirects to /items",
      "Prerenders abc"
    ],
    "correctIndex": 0,
    "explanation": "False validation rejects the record, so the error page responds because invalid params must not render the page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "```ts\nconst { age } = await readBody(event)\nif (age === undefined) throw createError({ statusCode: 400, statusMessage: 'Age required' })\n```\nPOST {} yields to $fetch caller...",
    "options": [
      "201 success with undefined age",
      "A caught 400 Age required error",
      "Silent server crash only",
      "A page render"
    ],
    "correctIndex": 1,
    "explanation": "Missing fields fail fast with a client-visible status, so callers can show the message because rejection propagates.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "```ts\n// client form validates email, attacker posts directly with curl bypassing UI\n```\nWhat protects the endpoint?",
    "options": [
      "Button disabled state",
      "The hidden form fields",
      "Server-side schema/manual checks on every request",
      "Browser type=email"
    ],
    "correctIndex": 2,
    "explanation": "Direct requests skip UI rules, so only server validation counts because the network boundary is the enforcement point.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "```ts\nif (file.size > 5_000_000) throw createError({ statusCode: 413, statusMessage: 'Too large' })\n```\nAn 8MB upload attempt gets...",
    "options": [
      "A 200 partial success",
      "Stored then warned",
      "Auto-compressed acceptance",
      "413 rejection before storage work continues"
    ],
    "correctIndex": 3,
    "explanation": "Size guards reject oversized payloads early, so resources are protected because the check precedes processing.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "```ts\nconst level = z.enum(['basic', 'pro'])\n// POST { level: 'enterprise' }\n```\nValidated result is...",
    "options": [
      "Rejection, enterprise is outside the enum",
      "Coercion to pro",
      "Acceptance as custom level",
      "Usage of a default silently"
    ],
    "correctIndex": 0,
    "explanation": "Enums allow-list values, so unknown tiers fail because only named options parse.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "```ts\n// shared schema used in page for instant feedback and in handler via readValidatedBody\n// rule changes in one place only\n```\nEffect is...",
    "options": [
      "Only the client updates",
      "Both layers update consistently",
      "Only the server updates",
      "Pages stop compiling"
    ],
    "correctIndex": 1,
    "explanation": "A shared definition cannot drift, so feedback matches enforcement because one source feeds both.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "```vue\n<p>{{ userComment }}</p>\n<!-- comment text is <script>alert(1)</script> -->\n```\nRendered page shows...",
    "options": [
      "A blank comment",
      "An executing alert",
      "Escaped literal text, no script execution",
      "The script as a component"
    ],
    "correctIndex": 2,
    "explanation": "Interpolation escapes HTML, so markup becomes text because Vue treats values as text by default.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "```ts\n// handler checks seats > availableSeats and throws 422 'Not enough seats'\n```\nWhy 422 here rather than 400?",
    "options": [
      "Statuses are interchangeable labels",
      "422 means server crash",
      "400 is for routes",
      "Syntax is fine but the request conflicts with current state/rules"
    ],
    "correctIndex": 3,
    "explanation": "Semantic conflict fits unprocessable semantics, so clients can explain availability because the failure is domain-level.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "```vue\n<form @submit.prevent=\"save\"><input v-model=\"form.title\" /><button>Save</button></form>\n```\nSubmitting does...",
    "options": [
      "Sends a GET to the same URL always",
      "Reloads the page natively",
      "Prerenders the title",
      "Calls save in JS without a document reload"
    ],
    "correctIndex": 3,
    "explanation": "The prevent modifier stops native submission, so the handler owns transport because the app stays mounted.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "```ts\nconst { pending, execute } = useFetch('/api/booking', { method: 'POST', body: form, immediate: false })\n// button :disabled=\"pending\" @click=\"execute()\"\n```\nDuring the request the button...",
    "options": [
      "Is disabled while pending is true",
      "Submits repeatedly without effect",
      "Becomes a link",
      "Hides the form permanently"
    ],
    "correctIndex": 0,
    "explanation": "Pending binds the control state, so duplicates are blocked because the UI reflects in-flight work.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "```ts\nconst fd = new FormData()\nfd.append('title', 'Aurora')\nfd.append('ticket', file)\nawait $fetch('/api/tickets', { method: 'POST', body: fd })\n```\nServer multipart reading finds...",
    "options": [
      "Only JSON keys",
      "title field Aurora and ticket file part",
      "Query params only",
      "Nothing, FormData needs JSON"
    ],
    "correctIndex": 1,
    "explanation": "Multipart parts carry fields and files, so the server reads both because encoding separates parts by name.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "```ts\nconst file = input.files[0]\nawait $fetch('/api/upload', { method: 'POST', body: { file } })\n// user chose no file\n```\nRisk in this code is...",
    "options": [
      "The server guesses a file",
      "None, files[0] always exists",
      "file is undefined and the upload is meaningless/fails",
      "It becomes text Aurora"
    ],
    "correctIndex": 2,
    "explanation": "Empty selection yields undefined, so unguarded uploads break because there is nothing to send.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/bookings', { method: 'POST', body: form }) }\ncatch (e) { fieldError.value = e.data?.message }\n```\nA 422 from the server displays...",
    "options": [
      "A prerendered error page necessarily",
      "A blank success state",
      "Only a console log invisible to users",
      "The server message beside the relevant field handling"
    ],
    "correctIndex": 3,
    "explanation": "Caught errors map to UI state, so users see the cause because the handler surfaces the message.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "error-handling"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "```vue\n<form @submit=\"save\">\n```\nWithout .prevent in a Nuxt SPA, submitting...",
    "options": [
      "Triggers native browser submission/reload instead of staying in-app",
      "Is intercepted by Nuxt router automatically always",
      "Does nothing at all",
      "Prerenders the form"
    ],
    "correctIndex": 0,
    "explanation": "Unprevented defaults belong to the browser, so the document reloads because no handler claimed the event.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "```ts\n// after successful POST\nform.title = ''; form.seats = 1; saved.value = true\n```\nWhy reset fields here?",
    "options": [
      "To delete server data",
      "To present a clean next entry and a success state",
      "To clear cookies",
      "To disable validation"
    ],
    "correctIndex": 1,
    "explanation": "Completion transitions the UI, so stale values do not invite duplicate sends because success is acknowledged.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "```ts\nfd.append('email', form.email)\nfd.append('note', form.note)\n// server reads multipart fields\n```\nServer can read note because...",
    "options": [
      "Files carry text fields",
      "Notes become query params",
      "Named parts are keyed in the multipart body",
      "JSON is auto-created"
    ],
    "correctIndex": 2,
    "explanation": "Part names address values, so fields survive transport because multipart is a labeled container.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "```vue\n<input v-model=\"form.email\" type=\"email\" required>\n```\nTyping then reading form.email in submit gives...",
    "options": [
      "The input element itself",
      "The server-validated address",
      "An empty string always",
      "The current typed value from reactive state"
    ],
    "correctIndex": 3,
    "explanation": "v-model synchronizes state per keystroke, so submission reads live text because binding mirrors the field.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "```ts\nawait $fetch('/api/contact', { method: 'POST', body: { name: 'Ann', msg: 'Hi' } })\n```\nServer readBody receives...",
    "options": [
      "An object { name: 'Ann', msg: 'Hi' }",
      "Query params",
      "FormData file parts",
      "Only the name string"
    ],
    "correctIndex": 0,
    "explanation": "JSON bodies parse into objects, so fields arrive structured because content encoding was JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Timetable', robots: 'noindex' })\n```\nRendered head includes...",
    "options": [
      "Title Timetable and robots noindex meta",
      "Only the title, robots is ignored",
      "A canonical link automatically",
      "JSON-LD by default"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta emits each mapped field, so robots renders because the composable translates options to meta tags.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogType: 'article', ogTitle: 'Harbour news', ogUrl: 'https://example/news' })\n```\nSocial crawler reads...",
    "options": [
      "Only the document title",
      "og:type article, og:title and og:url tags",
      "A twitter card by default inference",
      "Route params"
    ],
    "correctIndex": 1,
    "explanation": "og-prefixed options become Open Graph properties, so type/title/url appear because mapping is direct.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "```ts\nuseHead({ htmlAttrs: { lang: 'fr' } })\n```\nRendered document begins with...",
    "options": [
      "A meta named lang",
      "<html only in the browser after hydration",
      "<html lang=\"fr\" ...>",
      "No html element change"
    ],
    "correctIndex": 2,
    "explanation": "htmlAttrs target the root element, so SSR output carries lang because head config applies document-wide.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "```ts\nuseHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@type': 'Article' }) }] })\n```\nThis injects...",
    "options": [
      "A route definition",
      "An executable tracking script",
      "A stylesheet",
      "A JSON-LD structured-data script into head"
    ],
    "correctIndex": 3,
    "explanation": "Script entries with ld+json type embed data blocks, so rich-result parsers can read them because the type marks the payload.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ twitterCard: 'summary_large_image', twitterTitle: 'Ferries' })\n```\nHead contains...",
    "options": [
      "twitter:card large-image meta and twitter:title",
      "og:type forced to website",
      "Only description",
      "A canonical tag"
    ],
    "correctIndex": 0,
    "explanation": "Twitter fields map to their meta names, so cards render large because the composable translates them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'canonical', href: 'https://example.com/pricing' }] })\n```\nOn /pricing?plan=pro this declares...",
    "options": [
      "A redirect to plan=pro",
      "The clean pricing URL as canonical despite the query variant",
      "The query path as master",
      "No canonical, query blocks it"
    ],
    "correctIndex": 1,
    "explanation": "Canonical href is explicit, so variants consolidate to the declared URL because crawlers honor the link.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Guide', description: 'Install steps' })\n// page is SSR\n```\ncurl of the page shows in...",
    "options": [
      "CSS comments",
      "Only after JS executes",
      "First-response head title and meta description",
      "API JSON"
    ],
    "correctIndex": 2,
    "explanation": "SSR renders head during server rendering, so curl sees tags because they are part of the document.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "```vue\n<!-- layout useSeoMeta title 'Site', page useSeoMeta title 'Pricing' -->\n```\nBrowser tab shows...",
    "options": [
      "An empty title from conflict",
      "Site, layouts always win",
      "Site | Pricing concatenated",
      "Pricing, the page-level call wins in scope"
    ],
    "correctIndex": 3,
    "explanation": "Nested head calls override outer defaults, so the page title prevails because scope proximity decides precedence.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "layouts"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "```ts\nuseHead({ titleTemplate: (t) => `${t} - Ferry Tales` })\n// page title Timetables\n```\nDocument title becomes...",
    "options": [
      "Timetables - Ferry Tales",
      "Ferry Tales - Timetables",
      "Timetables only, functions are ignored",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Function templates receive the raw title, so custom formatting applies because the template is a callback.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogImage: '/og-ferries.jpg', ogImageAlt: 'Ferry at pier' })\n```\nSocial preview gains...",
    "options": [
      "A generated image file",
      "og:image URL and og:image:alt text",
      "Twitter card automatically large",
      "Only title remains"
    ],
    "correctIndex": 1,
    "explanation": "Image fields emit corresponding tags, so previews picture correctly because alt text accompanies the image metadata.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "```ts\ndevtools: { enabled: false }\n// developer runs npx nuxi devtools\n```\nWhat is the point of disabling it here?",
    "options": [
      "Production builds become faster by this alone",
      "The panel is not exposed for this dev setup",
      "Routes are hidden from the router",
      "Modules stop loading"
    ],
    "correctIndex": 1,
    "explanation": "The enabled flag controls serving the panel, so disabling hides the tool because exposure is opt-in.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# terminal prints a DevTools URL\n```\nOpening that URL...",
    "options": [
      "Builds production output",
      "Deploys the preview",
      "Shows the DevTools panel connected to the dev app",
      "Opens the database admin"
    ],
    "correctIndex": 2,
    "explanation": "The dev server prints the panel address, so inspection starts there because the tool is served locally.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "```\n# DevTools Payload view for /times shows key ferry-times = [...]\n```\nA developer uses this to verify...",
    "options": [
      "Git status",
      "The CSS bundle contents",
      "Server CPU usage",
      "The serialized times data actually reached the client"
    ],
    "correctIndex": 3,
    "explanation": "Payload keys are inspectable, so data flow is confirmed because DevTools reads the serialized state.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "```\n# @nuxt/image expected but <NuxtImg> is unresolved\n# developer opens Modules tab\n```\nWhat are they checking?",
    "options": [
      "Whether the image module is registered/loaded",
      "Whether images exist in public",
      "Browser cache",
      "Route params"
    ],
    "correctIndex": 0,
    "explanation": "Unresolved components often mean unloaded modules, so the tab proves registration because loaded modules are listed.",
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
    "question": "```\n# /users/7 renders the wrong page\n# developer opens Pages/routes view\n```\nThe view answers...",
    "options": [
      "Which CSS file won",
      "Which route record matched and its params",
      "Which cookie was set",
      "Which image provider loaded"
    ],
    "correctIndex": 1,
    "explanation": "Route inspection shows the matched record, so param or file confusion resolves because matching is displayed.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "dynamic-routes"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n# production preview\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\nWhy is leaving this on in production questionable?",
    "options": [
      "It minifies less",
      "It disables SSR",
      "It may expose debugging internals to visitors",
      "It breaks assets"
    ],
    "correctIndex": 2,
    "explanation": "Dev exposure in prod widens attack surface, so the sensible default is off because tooling reveals internals.",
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
    "question": "```\n# After navigation data looks stale\n# developer inspects payload keys in DevTools instead of adding logs\n```\nThey expect to find...",
    "options": [
      "Build config secrets",
      "The server source code",
      "User passwords",
      "Whether the expected key holds fresh or old serialized data"
    ],
    "correctIndex": 3,
    "explanation": "Payload inspection separates fetch problems from render problems because stored values are visible.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "```\n# Timeline view shows a long task on page load\n```\nNext diagnostic step is to...",
    "options": [
      "Identify which work blocks the main thread in dev",
      "Disable SSR globally",
      "Delete components",
      "Ship to production faster"
    ],
    "correctIndex": 0,
    "explanation": "Timings point at heavy phases, so profiling guides optimization because the culprit is localized.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "```ts\n// module contributes a custom DevTools tab showing its cache\n```\nWhere does that panel appear?",
    "options": [
      "As a public page route",
      "Inside DevTools alongside built-in tabs",
      "In CSS devtools of the browser only",
      "In .output"
    ],
    "correctIndex": 1,
    "explanation": "Module tabs host in the same panel, so feature state is inspectable because contributions are framed by the shell.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "```\n# Versions in DevTools overview mismatch docs (Nuxt 3 vs project 4)\n```\nDeveloper learns...",
    "options": [
      "Routes need renaming",
      "CSS is broken",
      "Suspected APIs may not exist in this major",
      "The database is down"
    ],
    "correctIndex": 2,
    "explanation": "Version visibility explains missing features, so doc drift is ruled in or out because majors differ.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "```bash\nPORT=8080 node .output/server/index.mjs\n```\nOn a Node host this server listens on...",
    "options": [
      "Port 443 always",
      "Port 3000 hardcoded by Nuxt",
      "Port 8080 from the environment",
      "No port, serverless only"
    ],
    "correctIndex": 2,
    "explanation": "Nitro node output honors PORT, so platform assignment works because the runtime reads its environment at boot.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "```\nApp served under https://example.com/portal/ but built with default baseURL\nAssets request /_nuxt/... and 404\n```\nFix is to rebuild with...",
    "options": [
      "A server route",
      "Only a CSS change",
      "Deleting .output",
      "app.baseURL '/portal/' and matching asset prefixing"
    ],
    "correctIndex": 3,
    "explanation": "Prefixed paths must be baked into generated URLs, so config rebuild fixes because asset references are generated.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "```ts\n// server/api/health.get.ts returns { ok: true }\n```\nPost-deploy probe to /api/health verifies...",
    "options": [
      "The Nitro server responds with handlers live",
      "The homepage HTML text",
      "Database contents",
      "Git commit"
    ],
    "correctIndex": 0,
    "explanation": "A trivial handler proves the runtime, so readiness is checked because the probe exercises server code paths.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "```bash\n# same .output artifact to staging and prod\nNUXT_PUBLIC_API_BASE=https://staging-api.example node .output/server/index.mjs\n```\nPublic API base differs because...",
    "options": [
      "The artifact was rebuilt per host",
      "Runtime env injected at server start per deployment",
      "Browsers guess the host",
      "CSS variables override config"
    ],
    "correctIndex": 1,
    "explanation": "One artifact reads different env, so behaviour separates by deployment because runtime config is startup data.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "```bash\nnpx nuxi preview\n```\nThis command...",
    "options": [
      "Prerenders only",
      "Starts the dev server with HMR",
      "Serves the production build locally for a final check",
      "Publishes automatically"
    ],
    "correctIndex": 2,
    "explanation": "Preview targets .output, so prod-only issues surface because the artifact runs as deployed.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "```\nLatest deploy is broken; previous .output artifact retained\n```\nFastest rollback is...",
    "options": [
      "Rebuild with dev mode",
      "Edit source and hope",
      "Delete env vars",
      "Redeploy the previous artifact unchanged"
    ],
    "correctIndex": 3,
    "explanation": "Immutable artifacts revert cleanly, so redeploying prior bytes restores service because nothing mutated them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n// app relies on POST /api/bookings at runtime\n```\nOn a static host bookings...",
    "options": [
      "Have no live handler, the preset was wrong for this app",
      "Run in the browser as server code",
      "Become static files per POST",
      "Work via fallback rewrites"
    ],
    "correctIndex": 0,
    "explanation": "Static hosting executes no handlers, so runtime APIs vanish because the preset emits files only.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "```bash\nnpm ci && npm run build\n# in CI, lockfile mismatched\n```\nExpected CI behaviour with npm ci is...",
    "options": [
      "Auto-update the lockfile",
      "Fail loudly instead of silently installing different versions",
      "Skip the build",
      "Deploy anyway"
    ],
    "correctIndex": 1,
    "explanation": "Clean installs enforce the lock, so mismatch errors surface because reproducibility is the point.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "```ts\napp: { cdnURL: 'https://cdn.example/assets/' }\n```\nBuilt pages reference JS/CSS assets from...",
    "options": [
      "Server routes",
      "Only the app origin root",
      "The CDN origin configured for assets",
      "Database URLs"
    ],
    "correctIndex": 2,
    "explanation": "cdnURL rewrites generated asset URLs, so static files load from the CDN because builds emit absolute references.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "```\nDeployed serverless function: first request after idle is slow\n```\nLikely cause is...",
    "options": [
      "Route file naming",
      "Prerendered HTML expiry",
      "Cookie size",
      "Cold start waking the function instance"
    ],
    "correctIndex": 3,
    "explanation": "On-demand instances initialize per first hit, so latency spikes because no warm runtime was waiting.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "```ts\nimport { setup, url } from '@nuxt/test-utils/e2e'\nawait setup({})\nconst data = await $fetch(url('/api/health'))\n```\nurl() provides...",
    "options": [
      "A mocked response",
      "A production URL",
      "The file path of the handler",
      "The base URL of the ephemeral test server"
    ],
    "correctIndex": 3,
    "explanation": "Setup assigns a random port, so url() resolves it because tests must target the actual listener.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "```ts\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.get('button').trigger('click')\nexpect(wrapper.text()).toContain('1')\n```\nThe assertion proves...",
    "options": [
      "Click handling updated reactive text inside Nuxt context",
      "SSR output had 1",
      "The server route works",
      "CSS applied"
    ],
    "correctIndex": 0,
    "explanation": "Mounted interaction exercises reactivity, so the text change validates behaviour because the harness ran the component.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "```ts\nmockNuxtImport('useRoute', () => () => ({ params: { id: '7' } }))\n```\nComponents under test calling useRoute see...",
    "options": [
      "Real router params always",
      "params.id '7' from the mock factory",
      "undefined, mocks need servers",
      "A page component"
    ],
    "correctIndex": 1,
    "explanation": "Factory mocks replace the composable, so tests control route state because the import is intercepted.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// component useFetch('/api/ferries')\n```\nComponent data is...",
    "options": [
      "Empty because no server runs",
      "A live production response",
      "The registered fake ferry list",
      "A CSS asset"
    ],
    "correctIndex": 2,
    "explanation": "Registration intercepts fetches in-process, so the fake answer flows because the test app serves it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "```ts\nconst res = await $fetch(url('/api/missing'), { catch: true })\n```\nWith a catch-all fetch the test can assert...",
    "options": [
      "A mocked 200",
      "Only HTML content",
      "Nothing about status",
      "Status 404 from the real test server routing"
    ],
    "correctIndex": 3,
    "explanation": "Real HTTP responses carry status, so assertions verify contracts because the server actually answered.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "```ts\n// Counter needs useState in setup\nconst wrapper = await mountSuspended(Counter)\n```\nCompared with plain mount, this adds...",
    "options": [
      "Nuxt app context so useState works",
      "A real browser window",
      "Production build output",
      "Network interception necessarily"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt-aware mounting supplies app services, so composables resolve because the harness boots an app instance.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-state"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/prices', { method: 'POST', handler: () => ({ saved: true }) })\n```\nA POST $fetch in the test receives...",
    "options": [
      "A 405 because endpoints are GET-only",
      "{ saved: true } from the registered handler",
      "Live upstream data",
      "Nothing, registration is read-only"
    ],
    "correctIndex": 1,
    "explanation": "Method-aware registration emulates routes, so POST doubles answer because handlers define behaviour.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "```ts\n// spec file named ferry.spec.ts in tests/\n```\nVitest discovery...",
    "options": [
      "Requires manual registration in app",
      "Ignores it unless renamed .test.vue",
      "Picks it up by the .spec.ts pattern",
      "Runs only in production"
    ],
    "correctIndex": 2,
    "explanation": "Glob inclusion is convention-based, so naming matters because the runner collects matching paths.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "```vue\n<!-- component awaits useFetch in setup -->\nconst wrapper = await mountSuspended(Report)\n```\nImmediately after mountSuspended resolves...",
    "options": [
      "SSR must run first",
      "Fetch is still pending forever",
      "Only the fallback exists",
      "Async setup has finished and data is rendered"
    ],
    "correctIndex": 3,
    "explanation": "Suspended mounting awaits setup completion, so assertions see settled data because the promise resolved.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "```ts\nconst html = await $fetch(url('/'))\nexpect(html).toContain('Harbour Ferries')\n```\nThis e2e assertion checks...",
    "options": [
      "SSR HTML from the test server contains the heading",
      "Client hydration only",
      "A mocked component render",
      "CSS classes"
    ],
    "correctIndex": 0,
    "explanation": "Fetching the document exercises server rendering, so content presence is proven because the response came over HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "ssr"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "```ts\nimage: { presets: { card: { modifiers: { width: 640, format: 'webp' } } } }\n// <NuxtImg src=\"/x.jpg\" preset=\"card\" />\n```\nThe component requests...",
    "options": [
      "A 640px WebP variant from the named preset",
      "The original untouched file",
      "A route named card",
      "CSS from the preset"
    ],
    "correctIndex": 0,
    "explanation": "Preset modifiers apply by name, so the output is transformed because config defines the bundle once.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1200\" height=\"600\" fetchpriority=\"high\" />\n```\nWhy fetchpriority high here?",
    "options": [
      "It disables lazy loading globally",
      "Hero is likely the LCP element and should load early",
      "It compresses more",
      "It sets alt text"
    ],
    "correctIndex": 1,
    "explanation": "Priority hints order competing requests, so the hero wins bandwidth because the browser was told it matters.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/team.jpg\" width=\"400\" height=\"400\" loading=\"lazy\" />\n<!-- below the fold in a long page -->\n```\nLoading behavior is...",
    "options": [
      "Blocked until click",
      "Immediate with high priority",
      "Deferred until near viewport by lazy loading",
      "Server-blocked"
    ],
    "correctIndex": 2,
    "explanation": "Lazy images save initial bandwidth, so below-fold files wait because the browser deprioritizes offscreen loads.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "```vue\n<NuxtPicture src=\"/banner.jpg\" width=\"1600\" height=\"900\">\n  <source media=\"(max-width: 700px)\" srcset=\"/banner-mobile.jpg\">\n</NuxtPicture>\n```\nA 390px phone displays...",
    "options": [
      "A placeholder only",
      "The desktop banner cropped by CSS only",
      "Both images stacked",
      "The mobile source chosen by media condition"
    ],
    "correctIndex": 3,
    "explanation": "Picture sources art-direct per viewport, so the phone gets its crop because media matching selects it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/photo.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" />\n```\nOn a 2x retina display the browser may fetch...",
    "options": [
      "The 2x density variant for sharpness",
      "Only the 1x file enlarged",
      "Two copies displayed together",
      "A lazy thumbnail"
    ],
    "correctIndex": 0,
    "explanation": "Density candidates let capable displays upgrade, so sharpness matches hardware because srcset offers variants.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/card.jpg\" width=\"600\" height=\"300\" fit=\"cover\" />\n```\nA square original image in this box will be...",
    "options": [
      "Distorted to 2:1 exactly",
      "Cropped to fill 2:1 rather than stretched",
      "Shown with large letterbox always",
      "Rejected as wrong ratio"
    ],
    "correctIndex": 1,
    "explanation": "Cover behavior crops overflow, so the box fills without distortion because aspect handling is explicit.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/logo.png\" alt=\"\" />\n<!-- decorative divider -->\n```\nEmpty alt correctly signals...",
    "options": [
      "A broken image",
      "Missing alt bug always",
      "Decorative image to be ignored by assistive tech",
      "SEO failure"
    ],
    "correctIndex": 2,
    "explanation": "Empty alt is the decorative convention, so screen readers skip it because no meaning is conveyed.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/missing.jpg\" alt=\"Ferry timetable chart\" />\n```\nIf the file 404s, users with images off still get...",
    "options": [
      "A CSS background",
      "Nothing at all",
      "The route error page",
      "The alt description of the missing chart"
    ],
    "correctIndex": 3,
    "explanation": "Alt text is the fallback rendering, so meaning persists because text replaces failed visuals.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" format=\"avif\" />\n```\nWith Picture fallbacks generated by NuxtImg, older browsers...",
    "options": [
      "Can still receive a compatible format from sources",
      "Fail to render any image",
      "Get AVIF bytes regardless",
      "See only alt text always"
    ],
    "correctIndex": 0,
    "explanation": "Format negotiation keeps fallbacks, so capability decides because sources list alternatives in order.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/gallery.jpg\" placeholder />\n```\nWhile the full image loads, users see...",
    "options": [
      "A blank jumpy gap",
      "A blurred tiny placeholder filling the reserved box",
      "Alt text only",
      "The error page"
    ],
    "correctIndex": 1,
    "explanation": "Placeholders smooth perceived loading, so the reserved ratio box shows a preview because dimensions were declared.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', weights: [400, 700] }] }\n```\nPages using bold Inter will fetch...",
    "options": [
      "All Inter weights ever made",
      "Regular and bold faces needed, not every weight",
      "Only a system fallback",
      "A font from a third-party CDN at runtime"
    ],
    "correctIndex": 1,
    "explanation": "Declared weights limit generated faces, so the browser downloads needed files because enumeration pruned the rest.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "```css\nbody { font-family: 'Inter', Arial, sans-serif; }\n```\nWith @nuxt/fonts registering Inter, if Inter fails to load text shows in...",
    "options": [
      "A serif forced by the module",
      "Nothing, blank page",
      "Arial then generic sans-serif fallback",
      "The error page"
    ],
    "correctIndex": 2,
    "explanation": "The stack descends on failure, so readable text persists because fallbacks are ordered.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', display: 'swap' }] }\n```\nOn slow network, headings initially render in...",
    "options": [
      "A raster image of text",
      "Invisible until Inter arrives",
      "Inter instantly from server text",
      "Fallback font, then swap to Inter when loaded"
    ],
    "correctIndex": 3,
    "explanation": "Swap displays fallback first, so reading is not blocked because the font arrives asynchronously.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/fonts']\nfonts: { families: [{ name: 'Roboto', provider: 'google' }] }\n```\nAt build with self-hosting, Roboto files are...",
    "options": [
      "Downloaded/bundled locally for the site",
      "Fetched from Google on every visitor request",
      "Ignored unless CSS links them",
      "Converted to images"
    ],
    "correctIndex": 0,
    "explanation": "The provider resolves at build and assets localize, so runtime third-party calls disappear because delivery is first-party.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "```ts\nfonts: { adjustFontFallbacks: false }\n// Inter used in hero heading\n```\nTrade-off accepted here is...",
    "options": [
      "No fonts at all",
      "More layout shift when fallback swaps to Inter",
      "Faster SSR text",
      "Smaller HTML"
    ],
    "correctIndex": 1,
    "explanation": "Unadjusted fallbacks mismatch metrics, so reflow grows because sizes were not aligned to the real face.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "```ts\nfamilies: [{ name: 'Fraunces', styles: ['normal', 'italic'] }]\n```\nAn italic headline will...",
    "options": [
      "Fall to serif italic system font",
      "Synthesize oblique from normal always",
      "Use the italic face if generated/loaded",
      "Fail to render"
    ],
    "correctIndex": 2,
    "explanation": "Declared styles generate matching faces, so styled text uses real italics because the family includes them.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "```css\nh1 { font-family: 'Fraunces', Georgia, serif; font-weight: 700; }\n```\nIf only weight 400 was configured, bold headings...",
    "options": [
      "Block rendering",
      "Automatically fetch 700 from Google at runtime",
      "Render as 400 thin",
      "May synthesize bold or fall back visibly heavier mismatch"
    ],
    "correctIndex": 3,
    "explanation": "Missing weights are not downloaded, so the browser fakes or falls back because only declared faces exist.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "```\nSite is French-only, font configured with latin subset only\n```\nAn unexpected Cyrillic quote character will...",
    "options": [
      "Fall back to another system font for that glyph",
      "Break the whole line",
      "Render as tofu in the brand font necessarily",
      "Trigger SSR failure"
    ],
    "correctIndex": 0,
    "explanation": "Per-glyph fallback fills gaps, so missing coverage degrades locally because font stacks are per character.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "```ts\n// variable font family configured, CSS uses font-weight 100..900 range via one face\n```\nWeight change in UI costs...",
    "options": [
      "A new file per weight",
      "No extra file download, interpolation in browser",
      "A server re-render",
      "A route change"
    ],
    "correctIndex": 1,
    "explanation": "Variable fonts interpolate axes, so weights are free after the single download because the file encodes the range.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "```css\n@font-face { font-family: 'Inter'; src: url(/fonts/inter.woff2) format('woff2'); }\n```\nWith @nuxt/fonts managing Inter, hand-written @font-face...",
    "options": [
      "Disables self-hosting",
      "Is required for the module to work",
      "Is unnecessary duplication the module already emits faces for",
      "Sets the family name globally only"
    ],
    "correctIndex": 2,
    "explanation": "Module-generated faces cover registration, so manual rules duplicate because the pipeline owns @font-face output.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "```vue\n<!-- Parent.vue scoped -->\n<style scoped>.title { color: red; }</style>\n<!-- Child.vue renders <span class=\"title\"> internally -->\n```\nThe child internal span is...",
    "options": [
      "Red only on the server",
      "Red, classes are global",
      "Not turned red by parent scoped CSS",
      "Hidden by scoped CSS"
    ],
    "correctIndex": 2,
    "explanation": "Child internals lack the parent hash, so the rule misses because scope attributes are per-component.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "```vue\n<style scoped>\n.panel :deep(.inner) { border: 1px solid navy; }\n</style>\n```\nThis styles...",
    "options": [
      "Route transitions",
      "Only the .panel element itself",
      "Global .inner everywhere",
      ".inner elements inside child components within .panel"
    ],
    "correctIndex": 3,
    "explanation": ":deep pierces the scope boundary, so nested internals match because the hash requirement is dropped past the combinator.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "```vue\n<style module>.btn { padding: 8px; }</style>\n<template><button :class=\"$style.btn\">Go</button></template>\n```\n$style.btn resolves to...",
    "options": [
      "The generated hashed class for .btn",
      "The literal string \"btn\" global class",
      "A route named btn",
      "Inline style object"
    ],
    "correctIndex": 0,
    "explanation": "Module bindings map names to generated classes, so collisions are avoided because the identifier is rewritten.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/base.css', '~/assets/theme.css']\n/* both: h1 { font-size: ... } equal specificity */\n```\nWinning h1 rule comes from...",
    "options": [
      "base.css, first registered always wins",
      "theme.css, later in the array",
      "Neither, order is ignored",
      "Scoped component styles"
    ],
    "correctIndex": 1,
    "explanation": "Equal specificity falls to source order, so the later sheet wins because the cascade is sequential.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "```ts\ncss: ['some-lib/dist/lib.css', '~/assets/main.css']\n```\nThe first entry...",
    "options": [
      "Creates a route for lib.css",
      "Fetches it at runtime from a CDN",
      "Bundles that library stylesheet from node_modules",
      "Fails because only project files allowed"
    ],
    "correctIndex": 2,
    "explanation": "Package paths resolve through the bundler, so library CSS joins the cascade because Vite imports it.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */\n.hero { background-image: url('../img/hero.png'); }\n```\nAfter build, the emitted background URL...",
    "options": [
      "Is removed by Nuxt",
      "Stays ../img/hero.png literally broken",
      "Becomes a server route",
      "Points at the processed/hashed asset copy"
    ],
    "correctIndex": 3,
    "explanation": "Bundlers rewrite url() references, so emitted paths are valid because assets are copied and renamed.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'stylesheet', href: '/vendor.css' }] })\n```\nWhere does /vendor.css come from?",
    "options": [
      "A public file served as-is, not bundled by css config",
      "The css array processing pipeline",
      "A component style block",
      "Nitro storage"
    ],
    "correctIndex": 0,
    "explanation": "Head links reference documents directly, so no bundling occurs because the href is served verbatim.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "```vue\n<style lang=\"scss\">\n$brand: navy;\n.title { color: $brand; }\n</style>\n```\nWith sass installed, rendered title color is...",
    "options": [
      "Literal $brand text",
      "navy from the compiled variable",
      "Red by default",
      "Unstyled, scss unsupported"
    ],
    "correctIndex": 1,
    "explanation": "Sass compilation resolves variables, so CSS output carries the value because preprocessing ran.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "```vue\n<!-- Parent scoped: .card { margin: 12px; } -->\n<!-- Child root element has class card -->\n```\nThe child root...",
    "options": [
      "Becomes a route wrapper",
      "Ignores it like internals",
      "Gets the margin, root inherits parent scope",
      "Loses its own classes"
    ],
    "correctIndex": 2,
    "explanation": "Child roots carry the parent scope id for outer layout, so .card applies because the root is marked.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "```css\n/* public/print.css linked via useHead */\n@page { margin: 2cm; }\n```\nThis file is...",
    "options": [
      "Hashed by the bundler",
      "Compiled by Sass automatically",
      "Scoped to a component",
      "Served verbatim from public, unprocessed"
    ],
    "correctIndex": 3,
    "explanation": "Public assets bypass processing, so rules reach the browser as written because copying is verbatim.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "```ts\n// en message: greeting: \"Hello {name}\"\nconst { t } = useI18n()\nt('greeting', { name: 'Marta' })\n```\nResult is...",
    "options": [
      "\"Marta Hello\" reordered",
      "\"Hello {name}\" unchanged",
      "A missing-key warning only",
      "\"Hello Marta\""
    ],
    "correctIndex": 3,
    "explanation": "Named interpolation fills placeholders, so the rendered string incorporates the value because substitution happens at call.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "```ts\n// message items: \"1 item | {count} items\"\nt('items', { count: 1 })\nt('items', { count: 5 })\n```\nOutputs are...",
    "options": [
      "Singular form for 1, plural form with 5 for five",
      "Same text twice",
      "Errors, plurals need modules",
      "Counts ignored in output"
    ],
    "correctIndex": 0,
    "explanation": "Plural selection keys off count, so grammar changes because the pipe forms are chosen by number.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "```ts\n// fr lacks key 'tagline', en defines it, fallbackLocale en\n// active locale fr, template {{ t('tagline') }}\n```\nUser sees...",
    "options": [
      "The raw key tagline",
      "The English tagline via fallback",
      "A blank heading",
      "A server error page"
    ],
    "correctIndex": 1,
    "explanation": "Fallback locale fills gaps, so missing translations degrade instead of breaking because lookup continues.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "```ts\n// current /en/about?from=nav, strategy prefix\nconst fr = useSwitchLocalePath('fr')\n```\nfr path is...",
    "options": [
      "/en/about unchanged",
      "/fr only, route dropped",
      "/fr/about preserving the route, query handling per link usage",
      "A route name object"
    ],
    "correctIndex": 2,
    "explanation": "Switch-locale paths rebuild the same route in the target locale, so destination stays equivalent because only locale segment changes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "```ts\n// prefix_except_default, locales en default and fr\nlocalePath('product', { id: 5 })\n// active locale fr\n```\nBuilt path is...",
    "options": [
      "/product/5 literal",
      "/products/5 without French prefix while fr active",
      "A query string ?id=5",
      "/fr/products/5 style localized path with param filled"
    ],
    "correctIndex": 3,
    "explanation": "Localized path helpers combine strategy prefix with params, so French URLs appear because the active locale prefixes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "```ts\n// detectBrowserLanguage true, browser prefers fr, strategy prefix_except_default\n// first visit to /\n```\nExpected behaviour is...",
    "options": [
      "Redirect/preference lands the user in French locale",
      "English always on first visit",
      "A language picker page forced",
      "404 for root"
    ],
    "correctIndex": 0,
    "explanation": "Detection reads browser preference, so first paint localizes because the module negotiates before rendering.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "```ts\n// messages: { home: { hero: { title: 'Welcome aboard' } } }\nt('home.hero.title')\n```\nResult is...",
    "options": [
      "\"home.hero.title\" missing-key output",
      "\"Welcome aboard\" from the nested object",
      "A route /home/hero/title",
      "An error thrown"
    ],
    "correctIndex": 1,
    "explanation": "Dot notation walks nested messages, so the leaf string resolves because keys are paths into the object.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "```ts\nlocales: [{ code: 'en', name: 'English' }, { code: 'fr', name: 'Français' }]\n// switcher iterates locales\n```\nLabels shown are...",
    "options": [
      "Route paths",
      "en and fr only, names ignored",
      "English and Français from name, codes drive routing",
      "CSS classes"
    ],
    "correctIndex": 2,
    "explanation": "Object locales carry display names, so switchers label readably because UI uses name while links use code.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "```ts\n// strategy no_prefix, active en at /about, setLocale('fr')\n```\nURL after switching is...",
    "options": [
      "Home /",
      "/fr/about prefixed",
      "/about?locale=fr required",
      "Still /about, messages/context switch to French"
    ],
    "correctIndex": 3,
    "explanation": "No-prefix strategy decouples locale from URL, so paths stay put because routing carries no locale segment.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "```ts\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n// strategy prefix_except_default, was /about in en\n```\nUser-visible effect includes...",
    "options": [
      "French messages and a /fr/about URL",
      "Only a cookie change, UI stays English",
      "A full server restart",
      "English messages on French URL"
    ],
    "correctIndex": 0,
    "explanation": "setLocale updates reactive locale and localized routing, so text and path align because both follow the new locale.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/reports\">Reports</NuxtLink>\n<!-- visible in viewport in production build, not clicked yet -->\n```\nWhat may NuxtLink do before any click?",
    "options": [
      "Prefetch the reports chunk/data when it enters view",
      "Render the reports page invisibly in place",
      "Prerender reports on the server",
      "Nothing, prefetch is manual only"
    ],
    "correctIndex": 0,
    "explanation": "Visible links prefetch in production, so navigation latency hides because loading starts during dwell.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "```ts\nimport _ from 'lodash'\n// client plugin uses _.capitalize once\n```\nA sharper import for bundle size is...",
    "options": [
      "Import from the server file",
      "Import only the needed utility so tree-shaking can drop the rest",
      "Inline the whole library in CSS",
      "Lazy-load the plugin on the server"
    ],
    "correctIndex": 1,
    "explanation": "Named imports let the bundler prune, so shipped code shrinks because unused functions are eliminated.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/below-fold-1.jpg\" loading=\"lazy\" />\n<NuxtImg src=\"/below-fold-2.jpg\" loading=\"lazy\" />\n```\nInitial page load should...",
    "options": [
      "Block paint on all images",
      "Download every image equally first",
      "Prioritize above-fold assets, defer these images",
      "Skip images entirely"
    ],
    "correctIndex": 2,
    "explanation": "Lazy deferral frees first-paint bandwidth, so visible content wins because offscreen files wait.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "```ts\n// page payload embeds a 200KB product catalogue in __NUXT_DATA__ though only 5 items render\n```\nLikely performance symptom is...",
    "options": [
      "Better SEO rankings directly",
      "Faster hydration always",
      "Smaller bundle automatically",
      "Inflated SSR HTML and slower first byte/parse"
    ],
    "correctIndex": 3,
    "explanation": "Oversized serialized state bloats the document, so delivery and parsing slow because payload rides along.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "```vue\nconst Report = defineAsyncComponent(() => import('~/components/Report.vue'))\n<!-- shown only after a filter button -->\n```\nReport chunk downloads...",
    "options": [
      "When the component is first rendered",
      "With the initial entry bundle always",
      "At build only",
      "Never, async means unused"
    ],
    "correctIndex": 0,
    "explanation": "Async components split chunks, so conditional UI defers download until shown because mounting triggers the import.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/top-stories': { swr: 300 } }\n```\nA traffic spike within five minutes causes handler runs of roughly...",
    "options": [
      "One per visitor",
      "One per window, replays serve the spike",
      "Three hundred per minute",
      "Zero after first deploy forever"
    ],
    "correctIndex": 1,
    "explanation": "SWR replay absorbs bursts, so origin executions collapse because cached responses answer repeats.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "```\n/output chunk for /admin is 900KB, initial route is 120KB\n```\nSplitting admin into its own route chunk means...",
    "options": [
      "Admin page becomes static",
      "Everyone downloads everything anyway",
      "Visitors landing on home avoid the admin download",
      "Hydration is disabled"
    ],
    "correctIndex": 2,
    "explanation": "Route chunks load per destination, so unrelated heavy pages stay out of the entry cost because splitting isolates them.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "```vue\n<!-- heavy globe widget behind a tab -->\n<LazyGlobe v-if=\"tab === 'globe'\" />\n```\nFirst paint on the default tab...",
    "options": [
      "Fails without WebGL on server",
      "Includes globe code regardless",
      "Prerenders the globe",
      "Excludes the globe chunk until the tab opens"
    ],
    "correctIndex": 3,
    "explanation": "Conditional lazy rendering defers the chunk, so default paint stays light because the widget mounts on demand.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "```ts\n// /about prerendered and served by a CDN in front of the app\n```\nRepeat visits to /about cost the origin...",
    "options": [
      "Nothing per visit, files/CDN answer",
      "A full SSR render each time",
      "A database query each time",
      "Hydration data regeneration"
    ],
    "correctIndex": 0,
    "explanation": "Static delivery bypasses the server, so repeats are free because generation happened at build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1600\" height=\"900\" fetchpriority=\"high\" />\n```\nThe priority hint tells the browser to...",
    "options": [
      "Lazy-load it below fold",
      "Fetch this likely-LCP image early over others",
      "Skip compression",
      "Render it on the server"
    ],
    "correctIndex": 1,
    "explanation": "Priority ordering elevates critical assets, so hero bandwidth wins because the browser schedules by hint.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "```vue\n<div v-html=\"userBio\" />\n<!-- userBio contains <img src=x onerror=alert(1)> -->\n```\nRendering this is...",
    "options": [
      "Safe because Vue sanitizes v-html",
      "An XSS hole, markup and handlers execute",
      "Escaped like interpolation",
      "Server-only HTML"
    ],
    "correctIndex": 1,
    "explanation": "v-html trusts its input, so unsanitized markup runs because insertion is raw by design.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "```ts\n// signup stores: await hashPassword(password) in users.passwordHash\n// login verifies against the hash\n```\nA database leak now exposes...",
    "options": [
      "Session cookies",
      "Plain passwords for instant login",
      "Hashes, not reversible plaintext passwords",
      "Runtime secrets"
    ],
    "correctIndex": 2,
    "explanation": "Salted hashes resist reversal, so leaked rows do not directly credential-stuff because verification is one-way.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "```ts\n// proxy handler reads user-supplied ?target= URL and $fetches it\n```\nRisk is SSRF because an attacker can point it at...",
    "options": [
      "CSS files",
      "Only public websites by necessity",
      "Their own browser",
      "Internal metadata/admin hosts reachable from the server"
    ],
    "correctIndex": 3,
    "explanation": "Server egress reaches trusted networks, so arbitrary targets are dangerous because the fetcher sits inside the perimeter.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { headers: { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' } } }\n```\nResponses in that section gain...",
    "options": [
      "Anti-sniffing and referrer restriction headers",
      "Authentication automatically",
      "Prerendering",
      "Cookie encryption"
    ],
    "correctIndex": 0,
    "explanation": "Route-rule headers stamp responses, so browser protections apply because metadata ships with every match.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "nuxt-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', id, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 })\n```\nOver plain HTTP (non-localhost) the browser...",
    "options": [
      "Sends it anyway ignoring secure",
      "Will not send the Secure cookie, login appears not to persist",
      "Upgrades the page to HTTPS",
      "Stores it server-side"
    ],
    "correctIndex": 1,
    "explanation": "Secure cookies require HTTPS transport, so HTTP deployments drop them because the flag restricts the channel.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "```ts\n// browser code: useRuntimeConfig().public.weatherKey used to call provider directly\n```\nWhy redesign this as a server proxy?",
    "options": [
      "Providers forbid fetch",
      "Browsers cannot call APIs",
      "public config is visible to every visitor, key included",
      "SSR needs the key"
    ],
    "correctIndex": 2,
    "explanation": "Serialized public values are published, so the key must move server-side behind a handler because exposure is total.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "```ts\n// login handler counts failures per account and returns 429 after threshold\n```\nAn attacker script trying thousands of passwords gets...",
    "options": [
      "Session cookies per attempt",
      "A successful login eventually",
      "Prerendered login page",
      "429 throttling independent of any client UI"
    ],
    "correctIndex": 3,
    "explanation": "Server counters blunt guessing, so brute force slows because enforcement lives at the endpoint.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "```vue\n<p>{{ comment }}</p>\n<!-- comment text: <b>hi</b> -->\n```\nRendered output is...",
    "options": [
      "Literal text <b>hi</b> shown, tags escaped",
      "Bold hi markup executed",
      "An image element",
      "A script alert"
    ],
    "correctIndex": 0,
    "explanation": "Interpolation escapes, so markup is inert text because Vue assigns text content.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "```ts\n// after successful login server issues a brand-new session cookie value\n```\nThis rotation defends against...",
    "options": [
      "CSS injection",
      "Session fixation with a pre-planted id",
      "Slow SSR",
      "Image hotlinking"
    ],
    "correctIndex": 1,
    "explanation": "Privilege change invalidates the old identifier, so planted ids lose value because authentication mints fresh state.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "```ts\n// handler: if (hostOf(target) !== 'allowed.example') throw 400\n// const data = await $fetch(target)\n```\nWhat does the allow-list check accomplish?",
    "options": [
      "Caches target responses",
      "Speeds the fetch",
      "Confines server-side fetching to approved hosts",
      "Hides the target URL"
    ],
    "correctIndex": 2,
    "explanation": "Host validation is the SSRF boundary, so only vetted origins are fetched because arbitrary egress is refused.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  }
];
