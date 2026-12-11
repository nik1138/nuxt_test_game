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
  }
];
