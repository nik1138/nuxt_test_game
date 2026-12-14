// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "在 Vue 生态中，Nuxt 最贴切的描述是什么？",
    "options": [
      "在 Vue 基础上增加约定、SSR 和服务端引擎的元框架",
      "用于为 Vue 应用设置样式的 CSS 工具框架",
      "类似 Vuex 的状态管理库",
      "只生成静态 HTML 文件的构建工具"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 是基于 Vue 构建的约定优于配置的元框架，提供基于文件的路由、服务端渲染、自动导入和 Nitro 服务端引擎。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在默认的 Nuxt 4 项目中，页面组件位于哪个目录？",
    "options": [
      "pages/",
      "app/pages/",
      "src/pages/",
      "app/views/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 默认使用 app/ 作为源目录，因此页面放在 app/pages/ 中并自动映射为路由。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "哪个文件用于在构建时配置 Nuxt 应用？",
    "options": [
      "vite.config.ts",
      "app.vue",
      "nuxt.config.ts",
      "package.json"
    ],
    "correctIndex": 2,
    "explanation": "nuxt.config.ts（或 .js/.mjs）是 Nuxt 在构建和开发时读取的主要配置文件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "runtimeConfig 的哪一部分会暴露给浏览器？",
    "options": [
      "private",
      "secret",
      "client",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "runtimeConfig.public 下的值会序列化到客户端 payload 中；顶层私有值只保留在服务端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "哪个环境变量在运行时覆盖 runtimeConfig.public.apiBase？",
    "options": [
      "NUXT_PUBLIC_API_BASE",
      "NUXT_API_BASE",
      "PUBLIC_API_BASE",
      "VITE_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 将带 NUXT_ 前缀的环境变量映射到 runtimeConfig 键；公共键使用 NUXT_PUBLIC_ 后接大写的驼峰路径。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Nuxt 如何处理放在 app/composables/ 中的组合式函数？",
    "options": [
      "将它们打包为独立的服务端路由",
      "自动导入它们，无需显式 import 语句即可使用",
      "将它们转换为 Vue 组件",
      "要求在每个组件中手动导入"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 会扫描 app/composables/ 并自动导入其导出项，因此可以直接在组件和页面中调用它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "哪个命令为 Nuxt 项目生成 .nuxt 类型声明和 tsconfig.json？",
    "options": [
      "nuxi build",
      "nuxi generate",
      "nuxi prepare",
      "nuxi dev"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare 会创建包含生成类型和 tsconfig.json 的 .nuxt 目录，从而在编辑器中启用 TypeScript 支持。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Nuxt 中 DevOnly 组件的行为是什么？",
    "options": [
      "对搜索引擎隐藏其子内容",
      "仅在服务端渲染子内容",
      "在页面上添加开发横幅",
      "仅在开发时渲染其子内容，并在生产构建中移除"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly 包裹只应在开发环境出现的内容；该内容会从生产构建中移除。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "哪种渲染模式在请求时由服务端为每个页面生成完整 HTML？",
    "options": [
      "服务端渲染 (SSR)",
      "客户端渲染 (SPA)",
      "静态站点生成",
      "增量静态再生成"
    ],
    "correctIndex": 0,
    "explanation": "在 SSR 中，Nuxt 在每次请求时使用 Nitro 将页面渲染为 HTML，然后在浏览器中进行水合。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "在 Nuxt SSR 模式下，页面的初始 HTML 何时生成？",
    "options": [
      "仅在浏览器加载 JavaScript 后",
      "在服务端为每个传入请求生成",
      "在构建时为所有页面生成一次",
      "仅当用户在客户端导航时"
    ],
    "correctIndex": 1,
    "explanation": "SSR 为每个请求在服务端生成 HTML，从而在客户端接管之前提升首次绘制和 SEO。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "在 Nuxt 应用中，hydration（水合）是什么意思？",
    "options": [
      "在服务端渲染 HTML",
      "部署前压缩资源",
      "Vue 在浏览器中为服务端渲染的 HTML 附加交互性",
      "在服务端缓存 API 响应"
    ],
    "correctIndex": 2,
    "explanation": "SSR 交付 HTML 后，Vue 在客户端水合 DOM，通过绑定事件处理器和响应式状态而不重新创建标记。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "如何将 Nuxt 应用配置为纯客户端 SPA？",
    "options": [
      "在 nuxt.config.ts 中设置 ssr: true",
      "添加一个 spa.vue 页面",
      "在 nuxt.config.ts 中设置 target: spa",
      "在 nuxt.config.ts 中设置 ssr: false"
    ],
    "correctIndex": 3,
    "explanation": "设置 ssr: false 会禁用服务端渲染，使 Nuxt 只提供单个 HTML 外壳，并在浏览器中渲染一切。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "哪个 Nuxt 命令将页面预渲染为静态 HTML 文件？",
    "options": [
      "nuxi generate",
      "nuxi build",
      "nuxi dev",
      "nuxi prepare"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate 会构建应用，并将路由预渲染为可由任意静态主机提供的文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Nitro 在 Nuxt 应用中起什么作用？",
    "options": [
      "它是 CSS 预处理器",
      "它是处理服务端路由和部署输出的服务端引擎",
      "它是客户端路由器",
      "它是组件自动导入扫描器"
    ],
    "correctIndex": 1,
    "explanation": "Nitro 是 Nuxt 服务端引擎：它驱动 server/api 路由、处理 SSR，并生成可移植的生产服务器构建。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "应该在哪个目录创建定义 API 端点的文件？",
    "options": [
      "app/api/",
      "app/pages/api/",
      "server/api/",
      "public/api/"
    ],
    "correctIndex": 2,
    "explanation": "server/api/ 中的文件会被 Nitro 转换为 API 端点，例如 server/api/hello.ts 会在 /api/hello 提供服务。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "app/pages/index.vue 对应哪个 URL？",
    "options": [
      "/index",
      "/home",
      "/app",
      "/"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 基于文件的路由将 index.vue 映射到其目录的根路径，页面根目录即为 /。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Nuxt 布局组件默认存放在哪里？",
    "options": [
      "app/layouts/",
      "app/components/layouts/",
      "layouts/",
      "app/pages/layouts/"
    ],
    "correctIndex": 0,
    "explanation": "布局位于 app/layouts/，并通过 definePageMeta 的 layout 选项从页面引用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Nuxt 如何处理放在 app/components/ 中的 Vue 单文件组件？",
    "options": [
      "将它们视为服务端路由",
      "自动导入它们，无需手动导入即可按文件名使用",
      "除非手动注册，否则忽略它们",
      "将它们转换为页面"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 扫描 app/components/ 并自动导入每个组件，可直接在模板中按文件名使用它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "以下哪项是适用于 SSR 的 Nuxt 组合式函数，用于共享状态？",
    "options": [
      "useRef",
      "useStore",
      "useState",
      "useReactive"
    ],
    "correctIndex": 2,
    "explanation": "useState 创建在服务端和客户端之间共享的响应式状态，并将其序列化到 payload 中，以避免水合不匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "插件应放在哪个目录，才能在应用挂载前运行？",
    "options": [
      "app/utils/",
      "server/plugins/",
      "plugins/",
      "app/plugins/"
    ],
    "correctIndex": 3,
    "explanation": "app/plugins/ 中的客户端和共享插件会在创建 Vue 应用前自动加载；仅服务端插件放在 server/plugins/。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Nuxt 在项目中在哪里查找本地模块？",
    "options": [
      "modules/",
      "app/modules/",
      "server/modules/",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "本地 Nuxt 模块放在 modules/ 目录中，Nuxt 启动时自动加载。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Nuxt 中命名路由中间件位于哪个目录？",
    "options": [
      "app/plugins/",
      "app/middleware/",
      "server/middleware/",
      "app/router/"
    ],
    "correctIndex": 1,
    "explanation": "命名路由中间件位于 app/middleware/，可用 definePageMeta 选择；服务端中间件放在 server/middleware/。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "哪个组合式函数创建由 Nuxt 使用全屏错误页处理的错误？",
    "options": [
      "useError",
      "throwError",
      "createError",
      "defineError"
    ],
    "correctIndex": 2,
    "explanation": "createError 构建包含 statusCode 和 statusMessage 的错误对象，Nuxt 通过其错误处理层渲染该错误。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Nuxt 4 中哪个文件自定义应用级错误页？",
    "options": [
      "项目根目录中的 error.vue",
      "app/pages/error.vue",
      "app/layouts/error.vue",
      "app/error.vue"
    ],
    "correctIndex": 3,
    "explanation": "放置 app/error.vue 可覆盖默认的 Nuxt 错误页，适用于客户端和服务端错误。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "哪个文件名定义路由 /users/:id？",
    "options": [
      "users/[id].vue",
      "users/:id.vue",
      "users/id.vue",
      "users/{id}.vue"
    ],
    "correctIndex": 0,
    "explanation": "方括号表示动态路由参数，因此 app/pages/users/[id].vue 匹配 /users/123 并暴露 id 参数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数在服务端获取数据，并将结果序列化到 payload 中？",
    "options": [
      "useState",
      "useAsyncData",
      "useFetchCache",
      "useRoute"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData 运行异步函数、去重请求，并通过 Nuxt payload 将已解析的数据传输到客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "useFetch 内部是对什么的封装？",
    "options": [
      "useState 和 window.fetch",
      "useRoute 和 axios",
      "useAsyncData 和 $fetch 工具",
      "defineEventHandler 和 readBody"
    ],
    "correctIndex": 2,
    "explanation": "useFetch 在底层使用 $fetch 调用 useAsyncData，提供支持 SSR 的数据获取，并处理响应式 URL 和键。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "与 Nuxt 应用中普通的 Vue ref 相比，useState 解决了什么问题？",
    "options": [
      "它让状态自动持久化到 localStorage",
      "它将状态转变为计算属性",
      "它禁用该状态的水合",
      "它通过 payload 在服务端和客户端之间共享状态，并避免重复初始化"
    ],
    "correctIndex": 3,
    "explanation": "useState 使用唯一键为每次请求保留一个状态实例，并将其序列化，使客户端以相同的值进行水合。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数推荐用于简单的全局响应式状态？",
    "options": [
      "useState",
      "useAsyncData",
      "useRuntimeConfig",
      "useHead"
    ],
    "correctIndex": 0,
    "explanation": "useState 是内置的支持 SSR 的解决方案，适用于在组件之间共享的轻量级全局状态。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "哪个函数为 API 路由定义 Nitro 事件处理器？",
    "options": [
      "defineNuxtRouteMiddleware",
      "defineEventHandler",
      "definePageMeta",
      "defineNuxtComponent"
    ],
    "correctIndex": 1,
    "explanation": "来自 Nitro 和 h3 的 defineEventHandler 封装了一个接收 event 并为服务端路由返回响应的函数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "哪个工具在 Nitro 处理器中读取并解析 POST 请求的 JSON 请求体？",
    "options": [
      "getBody(event)",
      "parseRequest(event)",
      "readBody(event)",
      "useBody(event)"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 和 h3 提供 readBody(event) 来解析传入的请求体，常用于 POST 和 PUT 处理器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "哪个 useFetch 选项可防止请求在 setup 期间自动触发？",
    "options": [
      "lazy: false",
      "server: true",
      "watch: true",
      "immediate: false"
    ],
    "correctIndex": 3,
    "explanation": "设置 immediate: false 会延迟执行，直到调用 refresh() 或 execute()，适用于延迟请求或由表单触发的请求。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "哪个 useFetch 选项会让 Nuxt 在响应式依赖变化时重新运行请求？",
    "options": [
      "watch",
      "immediate",
      "lazy",
      "dedupe"
    ],
    "correctIndex": 0,
    "explanation": "watch 选项接受响应式源，其值变化时便会触发重新获取。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数以类型安全的方式设置文档标题和 meta 描述？",
    "options": [
      "useHead",
      "useSeoMeta",
      "useMeta",
      "useDocument"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta 将 title 和 description 等 SEO 字段映射到正确的 HTML 标签，并提供完整类型安全。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "哪个命令打开项目的 Nuxt DevTools？",
    "options": [
      "nuxi inspect",
      "nuxi dev --devtools",
      "nuxi devtools",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "nuxi devtools 命令打开 Nuxt DevTools 界面，也可在 nuxt.config.ts 中切换 DevTools。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "运行 nuxi build 后，生产服务器输出位于哪个目录？",
    "options": [
      ".nuxt",
      "dist",
      "build",
      ".output"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build 会在 .output 中生成 Nitro 服务器包，可部署到 Node、无服务器或边缘平台。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "对 Nuxt 组合式函数和组件进行单元测试时，默认推荐哪个测试运行器？",
    "options": [
      "Vitest",
      "Jest",
      "Mocha",
      "Karma"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 测试指南推荐结合 @nuxt/test-utils 使用 Vitest，进行快速的单元测试和组件测试。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Nuxt Image 提供的哪个组件可渲染经过优化的响应式图片？",
    "options": [
      "NuxtPicture",
      "NuxtImg",
      "img",
      "Image"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt Image 提供用于优化单张图片的 NuxtImg，以及用于响应式 picture 元素的 NuxtPicture。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "哪个 Nuxt 模块可自托管并优化 Google 字体？",
    "options": [
      "@nuxt/image",
      "@nuxt/icons",
      "@nuxt/fonts",
      "@nuxt/meta"
    ],
    "correctIndex": 2,
    "explanation": "@nuxt/fonts 模块会下载并自托管字体，并自动注入优化的 font-face 规则。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "全局 CSS 文件应放在哪里，以便 Nuxt 通过 nuxt.config 包含它们？",
    "options": [
      "server/assets/",
      "public/css/",
      "static/css/",
      "app/assets/css/"
    ],
    "correctIndex": 3,
    "explanation": "一种常见约定是将全局样式表放在 app/assets/css/，并通过 nuxt.config.ts 中的 css 数组引用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "哪个模块常用于为 Nuxt 应用添加国际化？",
    "options": [
      "@nuxtjs/i18n",
      "@nuxtjs/auth",
      "@nuxtjs/sitemap",
      "@nuxtjs/robots"
    ],
    "correctIndex": 0,
    "explanation": "@nuxtjs/i18n 模块为 Nuxt 应用提供区域设置检测、翻译路由和懒加载的消息文件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "哪种技术通过在水合期间延迟工作来减少已发送的 JavaScript？",
    "options": [
      "禁用所有自动导入",
      "将非关键组件的水合延迟到需要时",
      "完全移除 SSR",
      "将每个 API 调用内联到页面中"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 支持懒水合策略，使重型组件仅在可见或空闲时才水合，从而提升加载性能。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "hydration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Nuxt 的哪个功能有助于确保机密仅在服务端可用？",
    "options": [
      "runtimeConfig.public",
      "app.vue",
      "不带 public 键的私有 runtimeConfig 值",
      "ClientOnly"
    ],
    "correctIndex": 2,
    "explanation": "runtimeConfig 顶层键仅限服务端使用；仅放在 public 下的值才会暴露给客户端包。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "在 useAsyncData 中设置 server: false 有什么作用？",
    "options": [
      "强制数据永久缓存",
      "完全禁用该组合式函数",
      "让请求在服务端运行两次",
      "跳过服务端渲染期间的数据获取"
    ],
    "correctIndex": 3,
    "explanation": "设置 server: false 后，获取仅在客户端进行，因此数据不会出现在服务端渲染的 HTML 中。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "哪个组合式函数在组件内读取 runtimeConfig？",
    "options": [
      "useRuntimeConfig",
      "useConfig",
      "useEnv",
      "useAppConfig"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig 返回合并后的运行时配置，包括客户端可用的公共值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Nuxt 项目中 Nitro 服务端代码位于哪个顶级目录？",
    "options": [
      "app/server/",
      "server/",
      "src/server/",
      "nitro/"
    ],
    "correctIndex": 1,
    "explanation": "server/ 目录包含 API 路由、服务端中间件和 Nitro 插件，均由服务端引擎处理。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "哪个 nuxt.config.ts 选项为整个应用注册全局样式表？",
    "options": [
      "styles: []",
      "assets: []",
      "css: []",
      "head: []"
    ],
    "correctIndex": 2,
    "explanation": "css 选项接受文件路径数组，Nuxt 会将这些文件全局包含到每个页面中。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "如何为页面应用名为 auth 的中间件？",
    "options": [
      "defineNuxtConfig({ middleware: \"auth\" })",
      "添加带 name prop 的 Middleware 组件",
      "在 app/pages/ 中放置 auth.vue 文件",
      "definePageMeta({ middleware: \"auth\" })"
    ],
    "correctIndex": 3,
    "explanation": "definePageMeta 为页面注册命名中间件，Nuxt 会在导航完成前运行它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Nuxt 中的 payload 提取是什么？",
    "options": [
      "将服务端数据和状态序列化到 HTML 中，使客户端无需重新获取即可水合",
      "将 CSS 提取到单独文件中",
      "在构建时移除未使用的服务端路由",
      "将 JavaScript 拆分为更小的块"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 将 payload 嵌入渲染后的 HTML，使服务端获取的数据在客户端水合时可用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "哪种情况常导致 Nuxt 出现水合不匹配？",
    "options": [
      "在服务端使用 useFetch",
      "服务端和客户端渲染出不同的标记，例如渲染时使用随机值",
      "定义布局",
      "使用 useSeoMeta 设置页面标题"
    ],
    "correctIndex": 1,
    "explanation": "当服务端和客户端输出不一致时会出现水合不匹配；对于浏览器专属 API，应使用 ClientOnly 或确定性值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n```\n\n构建此应用的结果是什么？",
    "options": [
      "每个页面在构建时预渲染",
      "服务端为每个请求渲染 HTML",
      "应用完全在浏览器中渲染为 SPA",
      "Nuxt 构建失败，因为 ssr 必须是字符串"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false 将 Nuxt 切换为 SPA 模式，生成单个 HTML 外壳并在客户端渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n```\n\n哪个值可在浏览器中访问？",
    "options": [
      "仅 apiSecret",
      "apiBase 和 apiSecret 都可",
      "两个值都不可",
      "仅 apiBase"
    ],
    "correctIndex": 3,
    "explanation": "只有 runtimeConfig.public 下的键会暴露给客户端；apiSecret 仅限服务端使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "```\n# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n```\n\n运行时 useRuntimeConfig().public.apiBase 返回什么？",
    "options": [
      "https://api.example.com",
      "/api",
      "undefined",
      "NUXT_PUBLIC_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE 在运行时覆盖 runtimeConfig.public.apiBase，因此环境变量的值生效。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "```\n// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n```\n\n为什么这里无需导入也能工作？",
    "options": [
      "将它们打包为独立的服务端路由",
      "Nuxt 自动导入 app/composables/ 中导出的内容",
      "将它们转换为 Vue 组件",
      "要求在每个组件中手动导入"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 扫描 app/composables/ 并注册其导出项，以便在整个应用中自动导入。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "```\n// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n```\n\n扩展 .nuxt/tsconfig.json 的目的是什么？",
    "options": [
      "禁用 TypeScript 检查",
      "加载 Nuxt CSS 模块",
      "继承 Nuxt 生成的路径和类型",
      "配置 SSR 路由规则"
    ],
    "correctIndex": 2,
    "explanation": "生成的 .nuxt/tsconfig.json 包含自动导入类型和别名，项目扩展它以获得正确的类型推断。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "```\n<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n```\n\n在生产构建中会发生什么？",
    "options": [
      "仅在服务端渲染",
      "抛出构建错误",
      "成为 ClientOnly 组件",
      "Debug panel 内容不会渲染"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly 的子内容会从生产构建中移除，因此调试内容不会出现。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n```\n\n哪个 URL 提供此处理器？",
    "options": [
      "/api/hello",
      "/hello",
      "/server/api/hello",
      "/api/hello.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nitro 将 server/api/hello.ts 映射到 /api/hello 端点，并将返回的对象序列化为 JSON。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "```\nconst { data, pending } = await useFetch(\"/api/items\")\n```\n\nNuxt 中 pending 表示什么？",
    "options": [
      "组件是否已水合",
      "fetch 请求当前是否正在进行",
      "页面是否处于生产环境",
      "数据是否已被缓存"
    ],
    "correctIndex": 1,
    "explanation": "useFetch 返回 pending 来反映请求在解析期间的进行中状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n```\n\nlazy: true 改变了什么？",
    "options": [
      "数据永远不会在服务端获取",
      "请求被永久缓存",
      "数据加载期间不会阻塞导航",
      "该键被忽略"
    ],
    "correctIndex": 2,
    "explanation": "设置 lazy: true 后，异步函数在导航后解析，因此数据初始可能为 null，应在模板中处理。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "```\nconst user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n```\n\n以下哪个说法正确？",
    "options": [
      "每次导航时状态都会重置",
      "状态存储在 localStorage 中",
      "状态仅在服务端可用",
      "状态在组件之间共享，并序列化到客户端"
    ],
    "correctIndex": 3,
    "explanation": "useState 按请求以 \"user\" 为键保留单个支持 SSR 的实例，并通过 payload 传输。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n```\n\n未登录用户导航时会发生什么？",
    "options": [
      "重定向到 /login",
      "显示错误页",
      "导航正常继续",
      "中间件在服务端被跳过"
    ],
    "correctIndex": 0,
    "explanation": "从路由中间件返回 navigateTo 会将导航重定向到给定路径。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "```\n// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n```\n\n配置了哪两个功能？",
    "options": [
      "一个插件和一个组件",
      "一个命名中间件和一个布局",
      "一个服务端路由和一个存储",
      "一个 head 标签和一个 CSS 文件"
    ],
    "correctIndex": 1,
    "explanation": "definePageMeta 为此路由声明页面级选项，如 middleware 和 layout。",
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
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n```\n\n访问 /users/42 会输出什么？",
    "options": [
      "[id]",
      "undefined",
      "42",
      "/users/42"
    ],
    "correctIndex": 2,
    "explanation": "动态段 [id] 会暴露为 route.params.id，因此输出的字符串值是 \"42\"。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\" })\n```\n\n在 Nuxt 中结果是什么？",
    "options": [
      "应用静默忽略该错误",
      "记录警告，但页面仍会渲染",
      "Nuxt 重定向到主页",
      "Nuxt 以 404 状态渲染错误页"
    ],
    "correctIndex": 3,
    "explanation": "createError 生成错误对象，Nuxt 通过渲染带有给定状态码的错误页来处理它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n```\n\n这会生成什么？",
    "options": [
      "一个 title 标签和一个 meta description 标签",
      "一条新路由",
      "一个服务端 API 响应",
      "一个布局组件"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta 将其键映射到相应的 head 标签，用于 SEO。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n```\n\n发送 POST { \"ok\": true } 会返回什么？",
    "options": [
      "空响应",
      "JSON 形式的 { \"ok\": true }",
      "405 错误",
      "原始请求头"
    ],
    "correctIndex": 1,
    "explanation": ".post.ts 后缀将方法限制为 POST，readBody 解析 JSON 请求体，返回它会以 JSON 形式发送回去。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n```\n\n调用方会获得什么？",
    "options": [
      "undefined，因为机密被隐藏",
      "仅公共配置",
      "服务端私有的 apiSecret 值",
      "错误，因为 useRuntimeConfig 仅限客户端使用"
    ],
    "correctIndex": 2,
    "explanation": "服务端代码可以读取私有的 runtimeConfig 键；它们仅对客户端包隐藏。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nitro"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n```\n\nnuxi generate 对 /about 做了什么？",
    "options": [
      "完全跳过 /about",
      "仅在运行时提供 /about",
      "将 /about 重定向到 /",
      "将 /about 预渲染为静态 HTML 文件"
    ],
    "correctIndex": 3,
    "explanation": "Nitro 配置中列出的预渲染路由会在 nuxi generate 期间生成静态 HTML。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n```\n\n对 /admin 页面的效果是什么？",
    "options": [
      "仅在客户端渲染",
      "完全静态",
      "服务端渲染两次",
      "返回 404"
    ],
    "correctIndex": 0,
    "explanation": "混合渲染的路由规则可为匹配的路径禁用 SSR，为这些路由生成 SPA 外壳。",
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
    "question": "```\n<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n```\n\n这里为什么使用 ClientOnly？",
    "options": [
      "在构建时预渲染 div",
      "避免在服务端渲染仅浏览器存在的值",
      "缓存该组件",
      "使其成为服务端组件"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly 跳过其内容的服务端渲染，避免仅存在于浏览器中的值造成不匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "```\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n```\n\n对 /blocked 会发生什么？",
    "options": [
      "用户被重定向到主页",
      "抛出 500 错误",
      "导航被中止，用户停留在当前页面",
      "路由正常渲染"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation 在不重定向到其他路由的情况下停止当前导航。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "```\n// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n```\n\n组件如何访问 greet？",
    "options": [
      "useState(\"greet\")",
      "useRuntimeConfig().greet",
      "useRoute().greet",
      "useNuxtApp().$greet()"
    ],
    "correctIndex": 3,
    "explanation": "插件提供的值可在 Nuxt 应用实例上获取，通过 useNuxtApp().$greet 访问。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "auto-imports"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtPage />\n</template>\n```\n\n页面渲染需要什么？",
    "options": [
      "app.vue 必须包含 NuxtPage 以显示匹配的路由",
      "必须存在 layouts/ 目录",
      "必须禁用 SSR",
      "必须定义服务端路由"
    ],
    "correctIndex": 0,
    "explanation": "NuxtPage 是渲染当前匹配页面的组件；没有它页面不会出现。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nNuxtLayout 做什么？",
    "options": [
      "注册服务端路由",
      "用所选布局包裹页面",
      "禁用水合",
      "创建新中间件"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout 在其插槽内容周围渲染当前活动布局，从而提供共享的页面框架。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\n它何时运行？",
    "options": [
      "仅在浏览器中",
      "仅在构建期间",
      "在每个服务端请求由路由处理之前",
      "仅针对静态文件"
    ],
    "correctIndex": 2,
    "explanation": "server/middleware/ 中的服务端中间件在路由处理器之前对每个传入请求运行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n```\n\n会发生什么？",
    "options": [
      "两个请求独立运行",
      "抛出重复键错误",
      "第二次调用返回 null",
      "由于共享键，第二次调用复用第一次的结果"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData 按键去重，因此使用相同键的第二次调用返回第一次的缓存结果。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "```\nconst id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n```\n\n将 id 改为 2 会发生什么？",
    "options": [
      "从 /api/items/2 重新获取",
      "保留 /api/items/1 的数据",
      "抛出水合错误",
      "导航到新页面"
    ],
    "correctIndex": 0,
    "explanation": "watch 选项使 useFetch 在 id 变化时重新运行，并用新响应更新数据。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n```\n\n效果是什么？",
    "options": [
      "Tailwind CSS 全局安装到本机",
      "Nuxt 在启动时加载 Tailwind 模块",
      "创建新 API 路由",
      "禁用 SSR"
    ],
    "correctIndex": 1,
    "explanation": "modules 数组注册 Nuxt 模块，可通过配置、插件和组件扩展应用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "```\nexport default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n```\n\n此处理器返回什么？",
    "options": [
      "请求体",
      "响应状态码",
      "x-token 请求头的值",
      "完整的请求头对象"
    ],
    "correctIndex": 2,
    "explanation": "getHeader 从传入的 event 中读取单个请求头；缺少该请求头时返回 undefined。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n```\n\nerror 用于什么？",
    "options": [
      "它是当前路由对象",
      "它是 Nuxt 配置",
      "它是 runtimeConfig",
      "它暴露已处理错误中的 statusCode 和 message"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 将错误对象传给 app/error.vue，以便显示状态码和消息。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "npx nuxi generate\n\n关于此命令，以下哪个说法正确？",
    "options": [
      "它构建应用并将路由预渲染为静态文件",
      "它仅启动开发服务器",
      "它仅生成 TypeScript 类型",
      "它自动部署到 Netlify"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate 执行生产构建，随后将路由静态预渲染到 .output/public。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\n这启用了什么？",
    "options": [
      "仅服务端渲染",
      "开发期间的 Nuxt DevTools",
      "自动测试",
      "静态生成"
    ],
    "correctIndex": 1,
    "explanation": "devtools 选项开启 Nuxt DevTools，提供组件检查和调试功能。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "```\n// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n```\n\n此辅助工具是为哪个测试运行器设计的？",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt test-utils 提供可与 Vitest 一起运行的辅助工具，用于单元测试和端到端测试。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n```\n\n哪个模块提供此组件？",
    "options": [
      "@nuxt/fonts",
      "@nuxt/icon",
      "@nuxt/assets",
      "@nuxt/image"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image 提供 NuxtImg，可实时优化和调整图片尺寸。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "npx nuxi typecheck\n\n此命令做什么？",
    "options": [
      "针对 Nuxt 生成的 TypeScript 项目运行 vue-tsc",
      "仅格式化代码",
      "构建静态 HTML",
      "启动开发服务器"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck 使用生成的 .nuxt/tsconfig.json 运行类型检查。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n```\n\n效果是什么？",
    "options": [
      "处理器在每次请求时无缓存运行",
      "Nitro 将响应缓存最多 60 秒",
      "响应仅缓存在浏览器中",
      "因缓存需要模块而抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "defineCachedEventHandler 将处理器结果存储在 Nitro 缓存中 maxAge 秒，减少重复计算。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n```\n\n如果 runtimeConfig.public.apiBase 默认值为 /api，在开发环境中会发生什么？",
    "options": [
      "因为默认值优先，所以仍为 /api",
      "变为 undefined",
      "从 .env 文件解析为 /dev-api",
      "Nuxt 忽略 .env 文件"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 将 .env 文件加载到 process.env，带 NUXT_ 前缀的变量会覆盖 runtimeConfig 默认值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n```\n\n主页如何渲染？",
    "options": [
      "仅客户端渲染",
      "按请求在服务端渲染",
      "根本不渲染",
      "在构建时预渲染"
    ],
    "correctIndex": 3,
    "explanation": "prerender 路由规则在构建时将主页生成为静态 HTML。",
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
    "question": "```\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n```\n\n在 SSR 期间，此数据在哪里获取？",
    "options": [
      "在服务端获取并注入 payload",
      "仅在水合后在浏览器中获取",
      "仅在构建时获取",
      "从 localStorage 获取"
    ],
    "correctIndex": 0,
    "explanation": "useFetch 在 SSR 期间于服务端运行，并序列化其结果，使客户端水合时无需重复请求。",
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
    "question": "```\n// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n```\n\n水合后 data 立即可从哪里获得？",
    "options": [
      "仅在新的客户端获取后",
      "从嵌入 HTML 的 Nuxt payload",
      "从 localStorage",
      "始终为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData 将其结果序列化到 payload 中，使客户端无需重新获取即可复用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "npx nuxi build\n\n哪个目录存放可部署的 Nitro 服务器输出？",
    "options": [
      ".nuxt",
      "dist",
      ".output",
      ".next"
    ],
    "correctIndex": 2,
    "explanation": "生产服务器包写入 .output，可部署到 Node 或无服务器平台。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n```\n\n关于 Nuxt 约定，以下哪个说法正确？",
    "options": [
      "没有默认源目录",
      "所有代码必须位于项目根目录",
      "srcDir 仅影响 CSS 文件",
      "页面默认位于 srcDir/pages 下"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 4 默认将 srcDir 设为 app/，因此页面、组件和组合式函数均相对于 app/ 解析。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "app/\n  components/\n  composables/\n  pages/\nserver/\n  api/\n\n哪个路径包含 Nitro API 端点？",
    "options": [
      "server/api/",
      "app/components/",
      "app/pages/",
      "app/composables/"
    ],
    "correctIndex": 0,
    "explanation": "API 端点定义在 server/api/ 下，而 app/ 存放客户端和共享的应用代码。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n```\n\n哪个模块读取此配置？",
    "options": [
      "@nuxt/image",
      "@nuxtjs/i18n",
      "@nuxt/test-utils",
      "@nuxt/fonts"
    ],
    "correctIndex": 1,
    "explanation": "i18n 配置键属于 @nuxtjs/i18n，该模块添加区域设置路由和翻译支持。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "nuxt-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n```\n\n为什么 databaseUrl 不会暴露给客户端？",
    "options": [
      "它的默认值为一个空字符串",
      "它是一个字符串",
      "它位于 runtimeConfig.public 之外",
      "它需要一个插件"
    ],
    "correctIndex": 2,
    "explanation": "只有 runtimeConfig.public 的值才会序列化到浏览器；顶层键仅限服务端使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "```\n<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n```\n\nNuxt 中 Lazy 前缀有什么作用？",
    "options": [
      "将组件变为服务端路由",
      "禁用它的自动导入",
      "仅在服务端渲染它",
      "延迟加载该组件，直到需要时才加载"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 将带 Lazy 前缀的组件自动导入为异步组件，在渲染前进行代码分割。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\n效果是什么？",
    "options": [
      "main.css 全局包含在应用中",
      "创建一个新页面",
      "启用 SSR",
      "注册一个插件"
    ],
    "correctIndex": 0,
    "explanation": "css 选项将样式表添加到应用于所有页面的全局包中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n```\n\n如何在组件中读取它？",
    "options": [
      "useRuntimeConfig().theme.primary",
      "useAppConfig().theme.primary",
      "useState(\"theme\")",
      "useRoute().theme"
    ],
    "correctIndex": 1,
    "explanation": "useAppConfig 暴露 app.config.ts 中定义的响应式应用配置，与基于环境变量的 runtimeConfig 不同。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "```\n// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n```\n\n此代码在哪里运行？",
    "options": [
      "水合后在浏览器中运行",
      "仅在静态生成期间运行",
      "在 Nitro 服务端渲染期间运行",
      "在 Vue 路由器中运行"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 插件运行在服务端引擎中，可挂钩 render:response 等服务端生命周期事件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\n请求 GET /api/items/7 会返回什么？",
    "options": [
      "undefined",
      "完整的请求体",
      "404 状态",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "getRouterParam 从路由中读取动态段，.get.ts 将处理器限制为 GET 请求。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Nuxt 4 默认由哪个文件作为根 Vue 组件渲染？",
    "options": [
      "app/app.vue",
      "app/pages/index.vue",
      "app/layouts/default.vue",
      "nuxt.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 4 使用 app/app.vue 作为根组件；其中的 NuxtPage 渲染匹配的页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "compatibilityDate 设置在 Nuxt 项目中在哪里声明？",
    "options": [
      "package.json",
      "nuxt.config.ts",
      "app/nuxt.ts",
      "server/config.ts"
    ],
    "correctIndex": 1,
    "explanation": "compatibilityDate 是 nuxt.config.ts 的顶级选项，用于将 Nuxt 行为固定到所选日期。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "不能序列化到 HTML 中的 API 机密应存放在 runtimeConfig 的哪个位置？",
    "options": [
      "runtimeConfig.public.apiSecret",
      "appConfig.apiSecret",
      "runtimeConfig.apiSecret",
      "仅 process.env.NUXT_API_SECRET"
    ],
    "correctIndex": 2,
    "explanation": "runtimeConfig 顶层值仅限服务端使用，不会被序列化到客户端 payload 中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "开发时 Nuxt 默认从哪里加载 .env 文件？",
    "options": [
      "public/",
      "server/",
      ".nuxt/",
      "项目根目录"
    ],
    "correctIndex": 3,
    "explanation": "开发期间，Nuxt 从项目根目录的 .env 文件加载环境变量。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "哪个虚拟模块显式导入 Nuxt 自动导入的辅助函数？",
    "options": [
      "#imports",
      "#app",
      "#build",
      "#nuxt"
    ],
    "correctIndex": 0,
    "explanation": "当偏好显式导入时，Nuxt 通过 #imports 虚拟模块暴露自动导入的组合式函数和工具。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "哪个生成文件包含 Nuxt 自动导入的 TypeScript 声明？",
    "options": [
      "nuxt.config.ts",
      ".nuxt/imports.d.ts",
      "app/composables/index.ts",
      "server/tsconfig.json"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 生成 .nuxt/imports.d.ts 来描述自动导入的组合式函数、组件和工具。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "哪个 Nuxt 组件适用于不应随生产版本发布给用户的调试面板？",
    "options": [
      "ClientOnly",
      "ServerOnly",
      "DevOnly",
      "NoSSR"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly 仅在开发时渲染其子内容，并从生产构建中移除它们。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "哪个 nuxt.config 选项按路由配置渲染行为？",
    "options": [
      "serverHandlers",
      "renderModes",
      "pageMeta",
      "routeRules"
    ],
    "correctIndex": 3,
    "explanation": "routeRules 将路由模式映射到渲染、缓存和预渲染设置。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "在一次通用 SSR 请求中，Nuxt 数据获取组合式函数首次在哪里执行？",
    "options": [
      "在服务端渲染上下文中",
      "仅在浏览器中",
      "仅在 Nitro 中间件中",
      "在 Service Worker 中"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 在服务端执行 setup 以渲染初始 HTML，然后序列化获取的数据供客户端水合使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "在 Nuxt 中，什么是水合不匹配？",
    "options": [
      "Nitro 返回压缩后的 HTML",
      "SSR 的 HTML 与客户端的初始渲染不一致",
      "某条路由没有组件",
      "某个插件注册了两次"
    ],
    "correctIndex": 1,
    "explanation": "当客户端渲染与服务端渲染的 HTML 不同时会出现水合不匹配，这可能迫使客户端重新渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "在 Nuxt SPA 模式下，初始 HTML 通常包含什么？",
    "options": [
      "完整的页面渲染 payload",
      "每条路由的静态 HTML",
      "仅有应用外壳，没有预渲染的页面标记",
      "服务端渲染的错误页"
    ],
    "correctIndex": 2,
    "explanation": "设置 ssr 为 false 后，Nuxt 不在服务端渲染页面，因此由浏览器挂载并渲染应用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Nitro 的哪个预渲染功能通过跟随链接发现更多静态路由？",
    "options": [
      "swr",
      "hydrate",
      "redirect",
      "crawlLinks"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate 使用 Nitro 预渲染，crawlLinks 会跟随内部链接发现路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "哪个 Nitro 约定使 server/utils 中的辅助函数无需导入即可在处理器中使用？",
    "options": [
      "它们由 Nitro 自动导入",
      "它们被注册为 Vue 组件",
      "它们被复制到 public/ 中",
      "它们成为路由中间件"
    ],
    "correctIndex": 0,
    "explanation": "Nitro 扫描 server/utils，并为服务端代码自动导入其导出的辅助函数。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "哪个文件名定义仅接受 POST 请求的 Nitro API 处理器？",
    "options": [
      "server/api/items.ts",
      "server/api/items.post.ts",
      "server/api/post/items.ts",
      "app/api/items.ts"
    ],
    "correctIndex": 1,
    "explanation": "Nitro 使用 .post.ts 等方法后缀，将事件处理器限制为一种 HTTP 方法。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "在 Nitro 路由规则中，SWR 缓存是什么意思？",
    "options": [
      "始终只提供新鲜的 HTML",
      "禁用 API 路由的所有缓存",
      "在后台重新验证的同时提供过期内容",
      "将状态存入浏览器 localStorage"
    ],
    "correctIndex": 2,
    "explanation": "过期时重新验证（stale-while-revalidate）让 Nitro 快速提供缓存内容，同时为后续请求更新缓存。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Nuxt 中 payload 提取的主要目标是什么？",
    "options": [
      "移除页面上的所有 JavaScript",
      "在构建时预渲染每条路由",
      "将 API 路由转换为静态文件",
      "将水合所需的数据移入序列化 payload 中"
    ],
    "correctIndex": 3,
    "explanation": "Payload 提取将获取的数据存储在 Nuxt payload 中，使水合能复用它，而不是重复服务端的工作。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "在 Nuxt 基于文件的路由中，哪个页面文件映射到 URL /products？",
    "options": [
      "app/pages/products/index.vue",
      "app/pages/product.vue",
      "app/pages/products/[id].vue",
      "app/views/products.vue"
    ],
    "correctIndex": 0,
    "explanation": "app/pages/products/index.vue 对应 /products，而 [id].vue 文件将是动态子路由。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "页面未选择布局时，哪个布局文件名会被自动使用？",
    "options": [
      "app/layouts/main.vue",
      "app/layouts/default.vue",
      "app/layouts/index.vue",
      "app/components/Layout.vue"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 默认应用 app/layouts/default.vue，NuxtLayout 用它包裹当前页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Nuxt 从 app/components/User/Card.vue 推断出哪个组件名？",
    "options": [
      "Card",
      "ComponentsUserCard",
      "UserCard",
      "User/Card"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 根据嵌套路径生成组件名，User 和 Card 组合为 UserCard。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数提供对当前 Nuxt 应用实例和插件提供值的访问？",
    "options": [
      "useRuntimeConfig",
      "useAppConfig",
      "useRequestEvent",
      "useNuxtApp"
    ],
    "correctIndex": 3,
    "explanation": "useNuxtApp 暴露共享的 Nuxt 上下文、钩子、payload 和插件注入项。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "plugins"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "哪个插件文件名仅在浏览器中运行？",
    "options": [
      "app/plugins/api.client.ts",
      "app/plugins/api.server.ts",
      "app/plugins/api.ts",
      "server/plugins/api.ts"
    ],
    "correctIndex": 0,
    "explanation": ".client.ts 后缀将 Nuxt 应用插件限制为仅在客户端执行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "哪个 Nuxt Kit 辅助函数从本地 Nuxt 模块注册插件？",
    "options": [
      "addComponent",
      "addPlugin",
      "addRoute",
      "addServer"
    ],
    "correctIndex": 1,
    "explanation": "addPlugin 是 Nuxt Kit 的工具，用于在模块 setup 期间注册插件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "哪种文件名约定在 Nuxt 中全局注册路由中间件？",
    "options": [
      "app/middleware/auth.ts",
      "app/middleware/global-auth.ts",
      "app/middleware/auth.global.ts",
      "server/middleware/auth.global.ts"
    ],
    "correctIndex": 2,
    "explanation": ".global.ts 后缀使路由中间件在每次导航时运行，无需 definePageMeta。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数清除当前错误，并可从错误页重定向？",
    "options": [
      "showError",
      "useError",
      "createError",
      "clearError"
    ],
    "correctIndex": 3,
    "explanation": "clearError 重置 Nuxt 错误状态，并接受 redirect 等选项。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "在 app/error.vue 中渲染 404 专属界面时，通常检查哪个错误属性？",
    "options": [
      "statusCode",
      "message",
      "statusMessage",
      "stack"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 错误对象包含 statusCode、statusMessage 和 message，其中 statusCode 用于按状态分支判断。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪个页面文件匹配 /posts/123/edit？",
    "options": [
      "app/pages/posts/id/edit.vue",
      "app/pages/posts/[id]/edit.vue",
      "app/pages/posts/edit/[id].vue",
      "app/pages/[posts]/123/edit.vue"
    ],
    "correctIndex": 1,
    "explanation": "[id] 段捕获一个动态路径段，因此 posts/[id]/edit.vue 匹配 /posts/123/edit。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "useAsyncData 的第一个参数主要用于什么？",
    "options": [
      "请求 URL",
      "HTTP 方法",
      "用于缓存和去重的唯一键",
      "错误消息"
    ],
    "correctIndex": 2,
    "explanation": "该键在 SSR payload 和客户端请求之间标识数据，使 Nuxt 能去重并复用结果。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "哪个 useFetch 选项在解析值存入 data 之前改变它？",
    "options": [
      "pick",
      "filter",
      "map",
      "transform"
    ],
    "correctIndex": 3,
    "explanation": "transform 接收获取的结果，并返回要存入 data ref 的值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "为什么 useState 的键在 Nuxt 应用中应保持唯一？",
    "options": [
      "因为该键在 Nuxt payload 中标识共享状态",
      "因为键会成为 CSS 类名",
      "因为键必须与组件文件名一致",
      "因为键定义 HTTP 路由"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 使用该键共享同一状态实例，并在服务端和客户端之间安全地序列化它。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "哪个 Nuxt 组合式函数为简单的状态管理提供支持 SSR 的 cookie 状态？",
    "options": [
      "useState",
      "useCookie",
      "useFetch",
      "useStorage"
    ],
    "correctIndex": 1,
    "explanation": "useCookie 以 Nuxt 感知的方式读写 cookie，包括在 SSR 期间的服务端。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "哪个 Nitro 辅助函数从传入的请求事件中读取查询参数？",
    "options": [
      "getRouterParam",
      "readBody",
      "getQuery",
      "getHeader"
    ],
    "correctIndex": 2,
    "explanation": "getQuery 在 Nitro 事件处理器中解析请求查询字符串。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "哪个目录定义 /api 命名空间之外的 Nitro 服务端路由？",
    "options": [
      "app/routes/",
      "public/routes/",
      "nuxt/routes/",
      "server/routes/"
    ],
    "correctIndex": 3,
    "explanation": "server/routes 将文件映射到服务端 URL，而 server/api 将文件映射到 /api 下。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "哪个 definePageMeta 选项可在导航完成前拒绝一条路由？",
    "options": [
      "validate",
      "middleware",
      "layout",
      "key"
    ],
    "correctIndex": 0,
    "explanation": "validate 钩子接收路由，可返回 false 或错误来阻止导航。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "pages"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Nuxt 表单请求运行期间，哪个 useFetch 结果适合用于禁用提交按钮？",
    "options": [
      "data",
      "pending",
      "refresh",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "pending 指示请求当前是否正在进行；refresh、data 和 error 有其他用途。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "哪个 useHead 选项为 Nuxt 各页面的文档标题定义模板？",
    "options": [
      "metaTemplate",
      "headTemplate",
      "titleTemplate",
      "ogTemplate"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate 全局格式化页面标题，通常带站点名称后缀。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "哪个 Nuxt CLI 命令为正在运行的项目打开 DevTools 界面？",
    "options": [
      "nuxi dev",
      "nuxi analyze",
      "nuxi info",
      "nuxi devtools"
    ],
    "correctIndex": 3,
    "explanation": "nuxi devtools 启动 Nuxt DevTools 界面。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪个 Nitro 预设通常用于将 Nuxt 应用部署到 Node.js 服务器？",
    "options": [
      "node-server",
      "static",
      "browser",
      "spa"
    ],
    "correctIndex": 0,
    "explanation": "node-server 预设构建兼容 Node 的 Nitro 输出用于部署。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "哪个 Nuxt Test Utils 辅助函数在有 Nuxt 应用上下文的情况下挂载组件？",
    "options": [
      "mount",
      "mountSuspended",
      "shallowMount",
      "setupNuxt"
    ],
    "correctIndex": 1,
    "explanation": "mountSuspended 在等待 Nuxt 的 Suspense 感知 setup 行为的同时挂载组件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "哪个 Nuxt Image 组件以优化的源渲染响应式 picture 元素？",
    "options": [
      "NuxtImg",
      "NuxtImage",
      "NuxtPicture",
      "Picture"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPicture 由 Nuxt Image 提供，用于响应式 picture 标记。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "哪个模块专为在 Nuxt 中自托管和优化 Web 字体而设计？",
    "options": [
      "@nuxt/image",
      "@nuxtjs/robots",
      "@nuxt/schema",
      "@nuxt/fonts"
    ],
    "correctIndex": 3,
    "explanation": "@nuxt/fonts 从 Nuxt 应用本身下载并提供字体资源，而不是依赖外部字体 CDN。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Nuxt 4 应用中全局 CSS 的常规位置是哪个路径？",
    "options": [
      "app/assets/css/main.css",
      "server/assets/main.css",
      "public/css/main.css",
      "nuxt/assets/main.css"
    ],
    "correctIndex": 0,
    "explanation": "app/assets 是常规的源资源目录，全局 CSS 可从 nuxt.config 注册。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个 @nuxtjs/i18n 选项声明 Nuxt 应用支持的语言区域？",
    "options": [
      "languages",
      "locales",
      "translations",
      "supportedLocales"
    ],
    "correctIndex": 1,
    "explanation": "locales 选项列出 i18n 模块使用的区域代码和元数据。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Nuxt 的哪个功能会为每个页面组件自动创建单独的代码块？",
    "options": [
      "手动 script 标签",
      "Nitro 预渲染",
      "基于文件的页面与动态导入",
      "DevOnly 组件"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 将页面文件转换为按需加载的路由组件，实现路由级代码分割。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "哪个 Nitro 调用有助于保护会话 cookie 不被客户端 JavaScript 访问？",
    "options": [
      "useCookie(\"session\", { client: true })",
      "navigateTo(\"/session\")",
      "setResponseStatus(event, 200)",
      "setCookie(event, \"session\", value, { httpOnly: true })"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly 标志可阻止浏览器 JavaScript 读取该 cookie，同时仍随请求发送它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "哪个根目录包含 Nuxt 直接在诸如 /favicon.ico 等 URL 下提供的静态文件？",
    "options": [
      "public/",
      "app/assets/",
      "server/public/",
      "static/"
    ],
    "correctIndex": 0,
    "explanation": "public/ 中的文件会原样复制，并从站点根目录提供服务。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "哪个 nuxt.config 选项为所有 Nuxt 路由和资源 URL 加上基础路径前缀？",
    "options": [
      "router.base",
      "app.baseURL",
      "nitro.baseURL",
      "publicPath"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 使用 app.baseURL 将应用及其生成的资源链接挂载在基础路径下。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "哪个辅助函数在 Nitro 事件处理器内读取 runtimeConfig 值？",
    "options": [
      "useAppConfig",
      "useFetch",
      "useRuntimeConfig",
      "useNuxtApp"
    ],
    "correctIndex": 2,
    "explanation": "useRuntimeConfig 在 Nuxt 应用代码和 Nitro 服务端处理器中均可用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "开发期间 Nuxt 会自动加载哪个文件中的本地环境变量？",
    "options": [
      "config.env",
      "nuxt.env",
      "server/.env",
      ".env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 在开发时加载根目录 .env 文件，并在配置后将 NUXT_ 变量映射到运行时配置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Nuxt 的哪个功能让组件无需显式导入即可使用 ref 和 computed？",
    "options": [
      "auto-imports",
      "Nitro 插件",
      "预渲染",
      "payload 提取"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 将 Vue API、Nuxt 组合式函数和项目工具自动导入到应用代码中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "哪个 nuxt.config 字段控制实验性的 payload 提取？",
    "options": [
      "nitro.payload",
      "experimental.payloadExtraction",
      "routeRules.payload",
      "app.payload"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 在 experimental 配置命名空间下暴露 payload 提取实验项。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\n当 app/pages/about.vue 存在时，访问 /about 会渲染什么？",
    "options": [
      "仅渲染默认布局，没有页面内容",
      "报错 404，因为 app.vue 里没有路由",
      "About 页面包裹在 NuxtLayout 之中",
      "/about 对应的 Nitro 服务器路由"
    ],
    "correctIndex": 2,
    "explanation": "app.vue 是根组件，NuxtPage 会渲染匹配到的页面，NuxtLayout 则应用所选布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "layouts"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\n// app/pages/products/index.vue\n// app/pages/products/[id].vue\n```\n\n哪个 URL 由 app/pages/products/[id].vue 处理？",
    "options": [
      "/products",
      "/products/new/edit",
      "/api/products/42",
      "/products/42"
    ],
    "correctIndex": 3,
    "explanation": "动态段 [id] 会匹配 /products 下的一个嵌套 URL 段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\n// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n```\n\n这个页面 meta 设置有什么作用？",
    "options": [
      "禁用该页面的布局包裹",
      "使用 app/layouts/false.vue",
      "重定向到 /settings/false",
      "注册一个名为 false 的中间件"
    ],
    "correctIndex": 0,
    "explanation": "layout 的值为 false 时，会告诉 NuxtLayout 不要用布局包裹该页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\n// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n```\n\nNuxt 从哪里解析 FormsTextInput？",
    "options": [
      "app/pages/forms/TextInput.vue",
      "app/components/forms/TextInput.vue",
      "server/components/forms/TextInput.vue",
      "public/forms/TextInput.vue"
    ],
    "correctIndex": 1,
    "explanation": "嵌套的组件路径通过拼接目录段和文件段来构成组件名称。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\n// app/pages/url.vue\nconst url = useRequestURL()\n```\n\nSSR 期间 useRequestURL 提供什么？",
    "options": [
      "仅提供 Nitro event",
      "runtimeConfig 对象",
      "带有 Nuxt 感知服务器上下文的当前请求 URL",
      "组件的路由名称"
    ],
    "correctIndex": 2,
    "explanation": "useRequestURL 会以服务器端和客户端都可用的形式返回传入的请求 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\n// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n```\n\n这条日志什么时候运行？",
    "options": [
      "仅在服务器渲染期间",
      "在每一个 Nitro API 处理函数中",
      "仅在预渲染期间",
      "仅在浏览器中"
    ],
    "correctIndex": 3,
    "explanation": ".client.ts 插件只在客户端注册。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n```\n\n安装这个模块后会发生什么？",
    "options": [
      "在模块 setup 期间注册一个 Nuxt 插件",
      "在 /hello 处创建一个页面路由",
      "在 /api/hello 处添加一个 Nitro 处理函数",
      "某个布局变为全局生效"
    ],
    "correctIndex": 0,
    "explanation": "addPlugin 会在模块 setup 期间把引用的运行时插件注册到 Nuxt 应用中。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\n// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n```\n\n什么会触发这个重定向？",
    "options": [
      "任何 Nitro 请求",
      "路由 meta 中带有 requiresAuth 的任何页面",
      "仅名为 login 的 API 路由",
      "仅生产构建"
    ],
    "correctIndex": 1,
    "explanation": "路由中间件读取路由 meta 信息，navigateTo 则重定向该次导航。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n```\n\n错误页面渲染时这段代码会做什么？",
    "options": [
      "永久显示错误页面",
      "抛出第二个服务器错误",
      "重定向到首页并清除错误状态",
      "禁用今后所有错误页面"
    ],
    "correctIndex": 2,
    "explanation": "clearError 会重置当前的 Nuxt 错误，并可重定向到一个安全的路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n```\n\n若 props.error.statusCode 为 404，这是 Nuxt 中一个典型的什么用途？",
    "options": [
      "发起一个新的 SSR 请求",
      "注册一个全局中间件",
      "获取 runtimeConfig 的密钥",
      "渲染特定于未找到页面的界面"
    ],
    "correctIndex": 3,
    "explanation": "app/error.vue 会收到错误对象，可根据 statusCode 分支渲染针对不同状态的界面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\n访问 /docs/a/b 时，route.params.slug 会被设置为多少？",
    "options": [
      "[\"a\", \"b\"]",
      "\"a\"（仅此一项）",
      "undefined",
      "\"/docs/a/b\""
    ],
    "correctIndex": 0,
    "explanation": "通配路由参数包含所匹配路径段组成的数组。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n```\n\ndata 中存储的是什么？",
    "options": [
      "原始的 API 响应",
      "仅包含 title 的一个对象",
      "请求 Promise",
      "一个 Nuxt 路由对象"
    ],
    "correctIndex": 1,
    "explanation": "transform 会在 data ref 被填充之前应用。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nconst { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n```\n\n请求什么时候触发？",
    "options": [
      "在 SSR 期间自动触发",
      "仅在水合完成后触发",
      "仅在调用 execute 时触发",
      "永远不会，因为 immediate 为 false"
    ],
    "correctIndex": 2,
    "explanation": "将 immediate 设为 false 可阻止自动请求，execute 则手动触发它。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\n// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n```\n\nSSR 水合之后，下列哪项陈述为真？",
    "options": [
      "每个客户端都从空购物车开始，与服务器状态无关",
      "Nuxt 会报错，因为 useState 不支持数组",
      "购物车变成了全局的 Nitro 缓存",
      "购物车状态被序列化并恢复到客户端"
    ],
    "correctIndex": 3,
    "explanation": "useState 的状态在 SSR 期间共享，并序列化进 payload，使客户端从服务器的值继续。",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n```\n\n匹配的 API 路由会发生什么？",
    "options": [
      "响应可能在后台重新验证的同时提供过期内容",
      "所有缓存都被禁用",
      "每个请求都绕过 Nitro",
      "响应被预渲染成静态文件"
    ],
    "correctIndex": 0,
    "explanation": "swr 规则通过 Nitro 路由规则添加了 stale-while-revalidate 缓存。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n```\n\n在 SSR 页面上使用 useAsyncData 时，客户端从哪里获取已获取的数据？",
    "options": [
      "仅来自浏览器的 localStorage",
      "来自 Nuxt payload，而不必非得重新请求",
      "仅来自一个新的 API 请求",
      "来自 public/ 资源"
    ],
    "correctIndex": 1,
    "explanation": "payload 提取会序列化数据，使水合时可以复用数据，而无需重复相同的请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\n// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n```\n\n哪个 URL 提供该处理函数？",
    "options": [
      "/api/robots.txt",
      "/server/routes/robots.txt",
      "/robots.txt",
      "/public/robots.txt"
    ],
    "correctIndex": 2,
    "explanation": "server/routes 会直接映射到 /api 前缀之外的站点 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\n// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n```\n\n为什么不需要 import 就能这样工作？",
    "options": [
      "Vue 会自动导入所有服务器文件",
      "public/ 文件会被全局注入",
      "路由中间件注册了工具函数",
      "Nuxt 会把服务器工具函数自动导入到 Nitro 处理函数中"
    ],
    "correctIndex": 3,
    "explanation": "Nitro 会扫描 server/utils，并把导出的辅助函数自动导入给服务器端代码使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n```\n\n这对 Nuxt 路由有什么影响？",
    "options": [
      "页面在 /admin/ 下提供服务",
      "仅 /admin 页面会被预渲染",
      "API 路由被禁用",
      "应用仅以 SPA 形式渲染"
    ],
    "correctIndex": 0,
    "explanation": "app.baseURL 会把 Nuxt 应用及其生成的资源链接挂载到基础路径之下。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n```\n\n在浏览器中，config.apiSecret 的值是什么？",
    "options": [
      "\"s3cret\"",
      "undefined",
      "\"/api\"",
      "一个空对象"
    ],
    "correctIndex": 1,
    "explanation": "私有顶层 runtimeConfig 值不会暴露给客户端；只有 runtimeConfig.public 会被序列化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n```\n\n要让它返回 abc123，必须存在什么？",
    "options": [
      "仅声明 runtimeConfig.public.apiToken",
      "一个名为 token 的插件",
      "声明 runtimeConfig.apiToken 并与 NUXT_API_TOKEN 映射对应",
      "一个名为 token 的页面路由"
    ],
    "correctIndex": 2,
    "explanation": "NUXT_ 环境变量会覆盖匹配的 runtimeConfig 键，私有键仍保留在服务器端。",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n```\n\ndirs 选项的作用是什么？",
    "options": [
      "创建一个名为 shared 的服务器路由",
      "添加一个名为 shared 的布局",
      "把 shared 复制到 public/",
      "把 shared 加入 Nuxt 的自动导入目录"
    ],
    "correctIndex": 3,
    "explanation": "imports.dirs 选项会添加自定义目录，其导出项会在 Nuxt 应用代码中被自动导入。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nuxt-config"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "npx nuxi typecheck\n\n这个 Nuxt 命令使用哪种配置进行类型检查？",
    "options": [
      "生成的 .nuxt/tsconfig.json",
      "仅 vite.config.ts",
      "仅 server/tsconfig.json",
      "浏览器的 tsconfig.json"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck 使用 Nuxt 生成的 TypeScript 配置，包括自动导入声明。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n```\n\nNuxt 会创建哪些标签？",
    "options": [
      "仅 CSS 变量",
      "title 和 og:title 元数据",
      "一个 robots.txt 路由",
      "一个布局组件"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta 会把 title 和 ogTitle 等带类型的键映射为文档 head 元数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\n// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n```\n\n访问 /items/abc 会发生什么？",
    "options": [
      "页面以 id 为 abc 正常渲染",
      "Nuxt 重定向到 /items",
      "页面验证拒绝此次导航",
      "服务器中间件抛出 500 错误"
    ],
    "correctIndex": 2,
    "explanation": "validate 函数若返回 false，会阻止导航，并让 Nuxt 处理验证失败。",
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
    "question": "```\nconst { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n```\n\nexecute 执行期间 pending 显示什么？",
    "options": [
      "仅响应状态码",
      "当前路由参数",
      "已注册插件的数量",
      "该 POST 请求是否正在进行"
    ],
    "correctIndex": 3,
    "explanation": "pending 会跟踪 useFetch 请求的进行中状态。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\n// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n```\n\n不存在 theme cookie 时，Nuxt 使用什么值？",
    "options": [
      "\"light\"",
      "null",
      "一个随机值",
      "runtimeConfig 密钥"
    ],
    "correctIndex": 0,
    "explanation": "useCookie 会应用默认工厂函数，并让 cookie 值与 SSR 和浏览器请求保持同步。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nnuxi build 会产出什么？",
    "options": [
      "一个仅静态的 .output/public 目录",
      "一个兼容 Node 的 Nitro 服务器输出",
      "一个 Vue CLI 打包产物",
      "仅一个 HTML 文件"
    ],
    "correctIndex": 1,
    "explanation": "node-server 预设面向 Node 部署，并写出用于部署的服务器输出。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\n与普通挂载相比，mountSuspended 增加了什么？",
    "options": [
      "它禁用所有 Nuxt composables",
      "它把组件转换成一个页面",
      "它等待感知 Nuxt 的异步 setup 和注入完成",
      "它预渲染该组件"
    ],
    "correctIndex": 2,
    "explanation": "mountSuspended 是 Nuxt Test Utils 的辅助函数，可在应用上下文中挂载并支持异步 setup。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n```\n\nNuxt Image 会做什么？",
    "options": [
      "创建一个新的页面路由",
      "添加一个全局 CSS 重置",
      "注册一个 API 处理函数",
      "提供经过优化的 WebP 图片源"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image 会通过已配置的提供方转换并优化图片。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n```\n\n主要效果是什么？",
    "options": [
      "字体通过 Nuxt fonts 模块处理",
      "所有图片都变成 WebP",
      "路由被转换成 SPA 模式",
      "错误页面被禁用"
    ],
    "correctIndex": 0,
    "explanation": "注册 @nuxt/fonts 可启用 Nuxt 的字体优化和自托管功能。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "modules"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nuseHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n```\n\nNuxt 把这个 link 放在哪里？",
    "options": [
      "在 server/api 路由中",
      "在由 Unhead 管理的文档 head 中",
      "自动放到 public/ 中",
      "仅在 Nuxt payload 中"
    ],
    "correctIndex": 1,
    "explanation": "useHead 通过 Nuxt 的 head 管理来管理文档 head 标签，例如样式表。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "css"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\n在用户选择其他语言之前，哪个语言环境处于激活状态？",
    "options": [
      "fr",
      "null",
      "en",
      "两者同时激活"
    ],
    "correctIndex": 2,
    "explanation": "defaultLocale 选项为 @nuxtjs/i18n 设置初始语言环境。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n```\n\n匹配的页面是如何构建的？",
    "options": [
      "仅在浏览器中渲染",
      "仅通过 API 处理函数提供",
      "从构建中排除",
      "在生成期间被预渲染为静态 HTML"
    ],
    "correctIndex": 3,
    "explanation": "prerender 为 true 的规则会告诉 Nitro 在构建时为匹配路由生成静态 HTML。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n```\n\ngetCookie 读取什么？",
    "options": [
      "请求中的 session cookie",
      "JSON 请求体",
      "路由参数",
      "runtimeConfig 的 public 值"
    ],
    "correctIndex": 0,
    "explanation": "getCookie 从传入的 Nitro 请求事件中读取指定名称的 cookie。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\n\n```\npublic/\n  favicon.ico\n```\n\n哪个文件在 /favicon.ico 提供服务？",
    "options": [
      "app/pages/index.vue",
      "public/favicon.ico",
      "server/api/health.ts",
      "没有文件；Nuxt 返回 404"
    ],
    "correctIndex": 1,
    "explanation": "public/ 中的文件会直接从根 URL 提供服务。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "npx nuxi devtools\n\n这个 Nuxt 命令的直接结果是什么？",
    "options": [
      "它预渲染所有路由",
      "它创建一个新模块",
      "它打开 Nuxt DevTools",
      "它删除 .nuxt"
    ],
    "correctIndex": 2,
    "explanation": "nuxi devtools 命令会启动该项目的 DevTools 界面。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "npx nuxi@latest init my-app\n\n这个 Nuxt 命令做什么？",
    "options": [
      "启动一个生产服务器",
      "构建单个路由",
      "发布到某个托管提供方",
      "创建一个新的 Nuxt 项目脚手架"
    ],
    "correctIndex": 3,
    "explanation": "nuxi init 命令会生成一个新的 Nuxt 应用脚手架。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\n// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n```\n\n最初的服务器 HTML 中，下列哪项为真？",
    "options": [
      "它不在服务器端获取或包含 API 数据",
      "它包含从 API 获取的时间",
      "它总是包含一个 500 错误",
      "它仅包含 runtimeConfig 密钥"
    ],
    "correctIndex": 0,
    "explanation": "将 server 设为 false 会跳过服务器端获取，使请求在浏览器中进行。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n```\n\n第一次请求该页面时，会发生什么？",
    "options": [
      "Nuxt 跳过所有数据获取",
      "Nuxt 在获取数据后于服务器端渲染 HTML",
      "Nuxt 重定向到 /api/hello",
      "Nuxt 禁用水合"
    ],
    "correctIndex": 1,
    "explanation": "通用 SSR 会在服务器端执行数据获取，并把结果包含在已渲染的 HTML 和 payload 中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n```\n\n首页是如何渲染的？",
    "options": [
      "每条路由都变成静态 HTML",
      "/api 路由被禁用",
      "仅客户端渲染，而其他路由可保持 SSR",
      "Nuxt 对 / 返回 404"
    ],
    "correctIndex": 2,
    "explanation": "路由规则支持混合渲染，ssr 为 false 只会让匹配的路由在客户端渲染。",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n```\n\nnpx nuxi generate\n\ncrawlLinks 有什么作用？",
    "options": [
      "仅爬取外部链接",
      "禁用所有预渲染",
      "把 SSR 页面转换成 API 路由",
      "跟随内部链接，发现需要预渲染的路由"
    ],
    "correctIndex": 3,
    "explanation": "Nitro 预渲染爬取会在静态生成期间发现已链接的内部页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n```\n\n水合为什么能复用服务器端的值？",
    "options": [
      "Nuxt 会把 useState 值序列化进 payload",
      "Date.now 在 SSR 期间被忽略",
      "Nuxt 总是为 Date.now 禁用 SSR",
      "useState 存储在 public/ 中"
    ],
    "correctIndex": 0,
    "explanation": "useState 具备 payload 感知能力，避免了水合期间重新创建出不同的状态。",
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
    "question": "```\n// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n```\n\n$api.base 是什么？",
    "options": [
      "undefined",
      "\"/api\"",
      "runtimeConfig 密钥",
      "当前路由路径"
    ],
    "correctIndex": 1,
    "explanation": "插件提供的值会被注入到 Nuxt 应用中，并按约定通过带美元前缀的 useNuxtApp 访问。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "composables"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n```\n\n该模块未列在 nuxt.config.ts 中。Nuxt 为何仍能加载它？",
    "options": [
      "所有 TypeScript 文件都是 Nuxt 模块",
      "Nuxt 仅从 server/ 加载模块",
      "Nuxt 会自动从 modules/ 注册本地模块",
      "该日志来自某个 API 路由"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 会扫描本地模块目录，并自动注册其中找到的模块。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n```\n\nNuxt 会做什么？",
    "options": [
      "创建一个 Nitro 路由",
      "自动设置一个 cookie",
      "禁用布局",
      "抛出一个由错误页面处理的应用错误"
    ],
    "correctIndex": 3,
    "explanation": "showError 会创建并抛出错误，Nuxt 会通过其错误处理流程渲染它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n```\n\n此处 getCachedData 的目的是什么？",
    "options": [
      "在请求之前返回先前 payload 中的数据",
      "强制每个请求都访问网络",
      "注册一条缓存路由规则",
      "转换产品对象"
    ],
    "correctIndex": 0,
    "explanation": "getCachedData 让 useFetch 可以从 Nuxt 应用 payload 中提供缓存数据。",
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
    "question": "```\nconst { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n```\n\n这个键在 SSR payload 中放入了什么？",
    "options": [
      "完整的 API 响应",
      "这个禁用了服务器端的调用什么都没放入",
      "仅错误对象",
      "一个缓存的布局"
    ],
    "correctIndex": 1,
    "explanation": "将 server 设为 false 会跳过服务器端执行，因此该调用不会填充 SSR payload 数据。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "payload-extraction"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\n// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n```\n\n导航到 /old 时会发生什么？",
    "options": [
      "Nuxt 同时渲染 /old 和 /new",
      "Nuxt 创建一个名为 new 的 API 路由",
      "Nuxt 重定向到 /new",
      "Nuxt 抛出水合错误"
    ],
    "correctIndex": 2,
    "explanation": "definePageMeta 的 redirect 选项会在页面显示之前设置路由级重定向。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\n这个处理函数什么时候运行？",
    "options": [
      "仅在客户端导航时",
      "仅在布局挂载时",
      "仅在 npm install 期间",
      "在每个传入的 Nitro 请求上运行，包括页面和 API 路由"
    ],
    "correctIndex": 3,
    "explanation": "server/middleware 注册的 Nitro 中间件会对传入的服务器请求运行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "middleware",
      "server-routes"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Nuxt 的 useState composable 的主要用途是什么？",
    "options": [
      "管理共享的、SSR 友好的响应式状态，并将其序列化进 payload",
      "自动把数据持久化到 localStorage",
      "创建一个带模块的 Vuex 存储",
      "从外部 API 获取数据"
    ],
    "correctIndex": 0,
    "explanation": "useState 创建可在组件间共享的响应式状态，并序列化进 Nuxt payload，使其能在 SSR 水合后保留。它用于简单的全局状态，而不是完整的 Vuex 风格存储。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "在 Nuxt 中，应把文件放哪里才能在 /api/hello 暴露一个 API 端点？",
    "options": [
      "app/pages/api/hello.vue",
      "server/api/hello.ts",
      "app/api/hello.ts",
      "plugins/hello.ts"
    ],
    "correctIndex": 1,
    "explanation": "server/api/ 中的文件会被自动注册为 Nitro API 处理函数，因此 server/api/hello.ts 对应 /api/hello。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "哪个函数在 server/api 路由中定义 Nitro 事件处理函数？",
    "options": [
      "defineComponent",
      "defineNuxtConfig",
      "defineEventHandler",
      "definePageMeta"
    ],
    "correctIndex": 2,
    "explanation": "defineEventHandler 注册一个接收事件并返回响应的处理函数；它是构建 server/api 端点的标准方式。",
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
    "question": "当服务器以 4xx 或 5xx 状态响应时，Nuxt 中的 $fetch 如何表现？",
    "options": [
      "它静默返回 undefined",
      "它自动重试三次",
      "它以错误响应对象 resolve",
      "它抛出一个错误"
    ],
    "correctIndex": 3,
    "explanation": "$fetch 在非成功 HTTP 状态码时会 reject，因此验证失败应通过 try/catch 或 useFetch 暴露的 error ref 处理。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "从客户端向 server/api 端点提交表单时，最适合的 Nuxt 工具是哪个？",
    "options": [
      "$fetch",
      "useSeoMeta",
      "defineNuxtRouteMiddleware",
      "useCssModule"
    ],
    "correctIndex": 0,
    "explanation": "$fetch 可发出 HTTP 请求，通常在组件事件处理函数中用它把表单数据 POST 到 server/api 处理函数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "哪个 composable 能以类型安全方式定义 Nuxt 中的 SEO 和社交 meta 标签？",
    "options": [
      "useHead",
      "useSeoMeta",
      "useState",
      "useFetch"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta 把 title、description 和 ogImage 等 SEO 字段定义为扁平、类型安全的对象；useHead 是更底层的替代方案。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Nuxt DevTools 的用途是什么？",
    "options": [
      "它编译生产打包产物",
      "它把应用部署到托管提供方",
      "它提供应用内检查器，可查看组件、数据、路由和性能",
      "它检查 TypeScript 文件的规范"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt DevTools 是仅供开发的覆盖层，在构建应用时可检查组件、composables、路由、payload 和性能。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Nuxt 生产构建的默认输出目录是什么？",
    "options": [
      "dist/",
      ".nuxt/",
      "build/",
      ".output/"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build 会产出 .output/ 目录，其中包含 Nitro 服务器和客户端资源，可用相应预设部署。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "官方 Nuxt 测试工具库是哪个包？",
    "options": [
      "@nuxt/test-utils",
      "@vue/test-utils-nuxt",
      "nuxt-jest",
      "@nuxt/playwright"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/test-utils 提供 setup、mountSuspended 和 renderSuspended 等辅助函数，用于 Nuxt 应用的单元测试和端到端测试。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "@nuxt/image 为优化图片提供了哪个组件？",
    "options": [
      "<img>（仅原生）",
      "<NuxtImg>",
      "<ImageOptimizer>",
      "<Picture>"
    ],
    "correctIndex": 1,
    "explanation": "@nuxt/image 提供 <NuxtImg> 和 <NuxtPicture>，通过 Nuxt 图片管线缩放、优化图片并懒加载图片。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "@nuxt/fonts 模块默认做什么？",
    "options": [
      "把字体转换成图片",
      "移除所有字体声明",
      "下载并自托管应用中引用的字体",
      "仅与系统字体配合工作"
    ],
    "correctIndex": 2,
    "explanation": "@nuxt/fonts 会检测字体使用情况并在本地自托管，从而提升隐私和性能；配置位于 fonts 键下。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "哪个 nuxt.config 键用于注册要在每个页面包含的全局 CSS 文件？",
    "options": [
      "styles",
      "assets",
      "globalStyles",
      "css"
    ],
    "correctIndex": 3,
    "explanation": "nuxt.config 中的 css 数组列出全局样式表的路径，Nuxt 会将其注入应用；组件级样式则在 .vue 文件中使用 <style scoped>。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "在 @nuxtjs/i18n 中，'prefix_except_default' 策略对 URL 有什么作用？",
    "options": [
      "自动翻译页面组件",
      "在路径前加上非默认语言的代码，默认语言不加前缀",
      "禁用本地化路由的 SSR",
      "把翻译存到 Pinia"
    ],
    "correctIndex": 1,
    "explanation": "prefix_except_default 只为非默认语言添加前缀：默认语言位于 URL 根路径，不带前缀。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "下列哪项是 Nuxt 内置的、用于减小初始页面体积的性能特性？",
    "options": [
      "禁用所有 JavaScript",
      "提取 useAsyncData 结果的 payload",
      "把每个 CSS 文件内联进 HTML",
      "急切加载所有组件"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 把 useAsyncData 的 payload 提取到单独脚本，并支持代码分割和懒加载组件，以减小初始交付的 HTML 和 JS。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Nuxt 应用中的机密 API 密钥应存放在哪里？",
    "options": [
      "存放在 runtimeConfig.public 中，使其随处可用",
      "存放在 app.vue 中作为常量",
      "存放在顶层（私有）runtimeConfig 中，仅在服务器端访问",
      "存放在 .vue 模板中"
    ],
    "correctIndex": 2,
    "explanation": "密钥应存放在私有 runtimeConfig 键中，这些键仅在服务器端可用；runtimeConfig.public 下的任何内容都会序列化给客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "哪个函数包裹 nuxt.config.ts 中的配置对象？",
    "options": [
      "defineConfig",
      "createNuxtApp",
      "defineNuxtModule",
      "defineNuxtConfig"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig 为 Nuxt 配置对象提供类型和自动补全支持。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "runtimeConfig 的哪一部分可以安全地暴露给浏览器？",
    "options": [
      "public",
      "private",
      "server",
      "secret"
    ],
    "correctIndex": 0,
    "explanation": "只有 runtimeConfig.public 中的值会被序列化进客户端 payload；其他键仍仅限服务器端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "使 Nuxt 组件无需从 'vue' 导入即可使用 ref() 的是什么？",
    "options": [
      "一个名为 ref 的全局 Vue 插件",
      "Nuxt 自动导入",
      "components/ 目录",
      "pages/ 目录"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 会自动导入 Vue 响应式 API、app/composables/ 中的 composables 和工具函数，使其无需显式 import 即可使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "通常如何在项目中启用第三方 Nuxt 模块？",
    "options": [
      "在 app.vue 中导入它",
      "把它放到 app/pages/ 中",
      "把它添加到 nuxt.config 的 modules 数组中",
      "把文件命名为 .module.vue"
    ],
    "correctIndex": 2,
    "explanation": "模块以包的形式安装，并列在 nuxt.config 的 modules 数组中，Nuxt 启动时会加载它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "选择 Nitro 预设（例如 node-server 或 cloudflare-pages）决定了什么？",
    "options": [
      "组件中使用的 CSS 框架",
      "部署目标的服务器输出格式和运行时适配",
      "客户端路由器的基础路径",
      "Nuxt 安装的 Vue 版本"
    ],
    "correctIndex": 1,
    "explanation": "预设配置 Nitro 的输出（Node 服务器、静态、边缘或无服务器）及其针对平台的适配，而不改变应用代码。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "哪种渲染模式在 Nuxt 中为每个请求在服务器端渲染 HTML？",
    "options": [
      "通用（SSR）",
      "SPA",
      "静态生成",
      "仅客户端"
    ],
    "correctIndex": 0,
    "explanation": "通用渲染（SSR）会为每个请求在服务器端生成 HTML，然后在客户端水合该标记。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Nuxt 中的水合不匹配是什么？",
    "options": [
      "组件没有模板时",
      "SSR 的 HTML 与客户端初始渲染不同时",
      "两条路由同名时",
      "CSS 加载失败时"
    ],
    "correctIndex": 1,
    "explanation": "水合不匹配是指服务器端生成的 DOM 与客户端渲染不同所致，通常是浏览器专有值造成的；应使用 ClientOnly 或确定性值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "哪个命令会把 Nuxt 应用预渲染成静态 HTML 文件？",
    "options": [
      "nuxi dev",
      "nuxi build",
      "nuxi generate",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "nuxi generate 会构建应用，并把路由预渲染成适合静态托管的静态文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Nuxt 4 中，一般的服务器路由（非 API）位于哪个目录？",
    "options": [
      "app/server/",
      "pages/api/",
      ".output/server/",
      "server/"
    ],
    "correctIndex": 3,
    "explanation": "服务器路由和中间件位于顶层 server/ 目录，与 Nuxt 4 的 app/ 源码目录分开。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "directory-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "哪个 Nitro 辅助函数可创建支持重新验证的缓存事件处理函数？",
    "options": [
      "defineCachedEventHandler",
      "defineNuxtComponent",
      "useLazyFetch",
      "createError"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler 配合 routeRules 的 swr，可让 Nitro 以重新验证方式缓存响应，从而加快重复请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Nuxt payload 提取的主要好处是什么？",
    "options": [
      "它去除了对服务器的需要",
      "它把 useAsyncData 结果移到单独脚本，从而减小 HTML 体积",
      "它压缩 CSS",
      "它禁用水合"
    ],
    "correctIndex": 1,
    "explanation": "payload 提取把序列化数据移到单独的 JS payload 文件中，减小了初始 HTML 文档的体积，同时数据仍可在客户端使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Nuxt 4 中，哪个文件对应根路由 '/'？",
    "options": [
      "app/index.vue",
      "app/pages/root.vue",
      "app/pages/index.vue",
      "pages/home.vue"
    ],
    "correctIndex": 2,
    "explanation": "文件路由把 app/pages/index.vue 映射到根 URL；其他文件则根据其名称映射到相应路径。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Nuxt 中哪个组件用所选布局包裹页面内容？",
    "options": [
      "<NuxtPage>",
      "<NuxtLink>",
      "<ClientOnly>",
      "<NuxtLayout>"
    ],
    "correctIndex": 3,
    "explanation": "<NuxtLayout> 会围绕当前页面渲染通过 definePageMeta({ layout }) 选择的布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Nuxt 4 项目中，自动导入的 Vue 组件应放在哪里？",
    "options": [
      "app/components/",
      "app/pages/",
      "server/components/",
      "static/components/"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 会自动导入 app/components/ 中的组件，因此可在模板中直接使用，无需显式导入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Nuxt 扫描哪个目录来自动导入 composables？",
    "options": [
      "app/utils/",
      "app/composables/",
      "server/api/",
      "plugins/"
    ],
    "correctIndex": 1,
    "explanation": "app/composables/ 中的文件会被扫描，其导出项会在整个应用中自动导入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Nuxt 中 app/plugins/ 里文件的作用是什么？",
    "options": [
      "它们定义新的页面",
      "它们配置构建输出",
      "它们在应用初始化期间运行，以扩展 Nuxt 应用",
      "它们是静态资源"
    ],
    "correctIndex": 2,
    "explanation": "app/plugins/ 中的插件在 Nuxt 应用创建时在客户端或服务器端执行一次，以安装功能。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "哪个 Nuxt 特性最适合保护需要身份验证的路由？",
    "options": [
      "CSS 模块",
      "带 .server 后缀的插件",
      "useSeoMeta",
      "路由中间件"
    ],
    "correctIndex": 3,
    "explanation": "用 defineNuxtRouteMiddleware 定义的路由中间件会在导航前运行，可用 navigateTo 重定向未登录用户。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Nuxt 中哪个 composable 会显示全屏错误页面？",
    "options": [
      "showError",
      "useFetch",
      "useSeoMeta",
      "defineNuxtConfig"
    ],
    "correctIndex": 0,
    "explanation": "showError 或抛出 createError 创建的错误会触发 Nuxt 错误页面；useError 则读取当前错误。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Nuxt 4 应用中自定义错误页面应放在哪里？",
    "options": [
      "app/pages/error.vue",
      "app/error.vue",
      "server/error.vue",
      "error.html"
    ],
    "correctIndex": 1,
    "explanation": "app/error.vue 会在应用错误时渲染，并通过 props 收到错误和 clearError 辅助函数。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Nuxt 中哪个文件为 /users/1 这类页面定义动态路由段？",
    "options": [
      "app/pages/users/:id.vue",
      "app/pages/users/{id}.vue",
      "app/pages/users/[id].vue",
      "app/pages/users/id.vue"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 用方括号表示动态路由参数，因此 [id].vue 能捕获一个路径段，并通过 useRoute().params.id 暴露。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "哪个 Nuxt composable 能以 SSR 友好方式获取数据，并跨服务器端和客户端去重请求？",
    "options": [
      "useFetch",
      "useState",
      "useRuntimeConfig",
      "useAsyncData"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData 提供带键去重和 payload 序列化的 SSR 感知数据获取；useFetch 是对 $fetch 的便捷封装。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "use-fetch"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "哪个 composable 封装了 $fetch，使其在 SSR 期间工作并把结果序列化进 payload？",
    "options": [
      "useFetch",
      "useAsyncData",
      "useState",
      "useRequestFetch"
    ],
    "correctIndex": 0,
    "explanation": "useFetch 结合了 useAsyncData 和 $fetch，使请求具备 SSR 感知能力，并在水合后避免客户端重复获取。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "什么使 useState 实例在组件间保持稳定的身份标识？",
    "options": [
      "ref 包装器",
      "唯一的键字符串",
      "插件导入",
      "组件名称"
    ],
    "correctIndex": 1,
    "explanation": "useState 接收一个存储在 payload 中的唯一键，使同一状态可在组件间共享；不同键会创建独立状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Nuxt 使用哪种环境变量命名约定覆盖 runtimeConfig 值？",
    "options": [
      "APP_ 前缀",
      "VITE_ 前缀",
      "NUXT_ 前缀",
      "PUBLIC_ 前缀"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 在运行时读取带 NUXT_ 前缀的变量，以覆盖匹配的 runtimeConfig 键，包括 public 值使用的 NUXT_PUBLIC_。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "哪个命令在 Nuxt 项目中运行 TypeScript 类型检查？",
    "options": [
      "nuxi lint",
      "nuxi compile",
      "tsc --init",
      "nuxi typecheck"
    ],
    "correctIndex": 3,
    "explanation": "nuxi typecheck 使用生成的 .nuxt/tsconfig.json 检查类型；Nuxt 也会自动生成类型。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "<DevOnly> 组件在 Nuxt 中做什么？",
    "options": [
      "仅在开发模式渲染其子内容",
      "仅在生产环境渲染子内容",
      "对搜索引擎隐藏内容",
      "懒加载某个组件"
    ],
    "correctIndex": 0,
    "explanation": "<DevOnly> 仅在开发期间渲染其插槽内容，并从生产构建中移除，适合调试面板。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Nuxt 4 中，应用代码的默认源码目录是什么？",
    "options": [
      "src/",
      "app/",
      "root/",
      "pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 默认使用 app/ 作为源码目录，而 server/、public/ 和 nuxt.config.ts 仍位于项目根目录。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "哪项陈述最能描述 Nuxt 在 Vue 生态中的定位？",
    "options": [
      "它用另一个框架取代 Vue",
      "它仅是 UI 组件库",
      "它是基于 Vue 的元框架，增加了路由、SSR 和服务器引擎",
      "它是 CSS 框架"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 是 Vue 之上的有主见元框架，增加了文件路由、服务器端渲染、自动导入和 Nitro。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "如何配置 Nuxt 应用使其完全在浏览器中渲染（SPA 模式）？",
    "options": [
      "nuxt.config 中 spa: true",
      "nuxt.config 中 ssr: 'client'",
      "nuxt.config 中 mode: 'spa'",
      "nuxt.config 中 ssr: false"
    ],
    "correctIndex": 3,
    "explanation": "设置 ssr: false 会禁用服务器端渲染，使 Nuxt 输出单个 HTML 外壳，并完全在客户端渲染。",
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
    "question": "哪种做法有助于保护 Nuxt 服务器路由中的用户会话？",
    "options": [
      "用 h3 辅助函数在服务器端读取和设置签名 cookie",
      "把会话令牌存放在 runtimeConfig.public 中",
      "把会话暴露在客户端 payload 中",
      "禁用 HTTP-only 标志"
    ],
    "correctIndex": 0,
    "explanation": "会话应通过 h3 辅助函数或会话模块在服务器端用安全、HTTP-only 的 cookie 处理，绝不能通过 public runtimeConfig 暴露。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "哪种方式可改善仅在用户交互后才需要的重型组件的加载？",
    "options": [
      "在顶层急切导入它",
      "使用懒加载（Lazy 前缀）动态组件",
      "把它内联到布局中",
      "禁用代码分割"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 支持带 Lazy 前缀的懒加载组件，把代码分割成单独的代码块，仅在需要时加载。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "在 useSeoMeta 中哪个属性名设置 Open Graph 标题？",
    "options": [
      "openGraphTitle",
      "og_title",
      "ogTitle",
      "metaTitle"
    ],
    "correctIndex": 2,
    "explanation": "useSeoMeta 使用 ogTitle 和 ogDescription 等驼峰键，并将它们映射为对应的 Open Graph meta 标签。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "哪个 Nuxt 命令构建并预渲染静态站点，以部署到 CDN？",
    "options": [
      "nuxi dev",
      "nuxi prepare",
      "nuxi upgrade",
      "nuxi generate"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate 通过 Nitro 预渲染器产出预渲染的静态输出，适合静态托管和 CDN。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "@nuxt/test-utils 中哪个辅助函数可在完整 Nuxt 应用上下文中为单元测试挂载组件？",
    "options": [
      "mountSuspended",
      "createApp",
      "defineComponent",
      "renderPage"
    ],
    "correctIndex": 0,
    "explanation": "mountSuspended 在包含自动导入和插件的 Nuxt 上下文中挂载组件，使 useRoute 等 composables 可在单元测试中使用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "nuxt.config 的哪个部分配置 @nuxt/image 的提供方和预设？",
    "options": [
      "images",
      "image",
      "img",
      "assets"
    ],
    "correctIndex": 1,
    "explanation": "nuxt.config 中的 image 键配置供 <NuxtImg> 优化图片所用的提供方、屏幕尺寸和预设。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n```\n\nGET /api/hello 返回什么？",
    "options": [
      "纯文本 \"Hello\"",
      "一个 404 错误",
      "JSON 对象 { \"message\": \"Hello\" }",
      "一个空响应"
    ],
    "correctIndex": 2,
    "explanation": "返回对象的处理函数会被 Nitro 自动序列化为 JSON，因此该端点以 JSON 响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\n// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n```\n\n当其中一个组件增加 count 时会发生什么？",
    "options": [
      "仅该组件更新",
      "该值在每次渲染时重置",
      "Nuxt 抛出重复键错误",
      "两个组件都看到更新，因为它们共享同一个键"
    ],
    "correctIndex": 3,
    "explanation": "共享同一键的 useState 实例使用同一个由 payload 支持的 ref，因此更改对所有使用该键的组件可见。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n```\n\nogTitle 会生成哪个 meta 标签？",
    "options": [
      "<meta property=\"og:title\" content=\"Home Page\">",
      "<meta name=\"ogTitle\" content=\"Home Page\">",
      "<title>Home Page</title>",
      "<meta name=\"description\" content=\"Home Page\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta 把 ogTitle 映射为 Open Graph 属性 og:title，而 title 字段设置文档标题。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n```\n\n@nuxt/image 对这个组件做什么？",
    "options": [
      "原样渲染原生 img，不做任何更改",
      "生成经过优化、缩放并懒加载的图片",
      "把图片转换成 SVG",
      "自动把图片上传到 CDN"
    ],
    "correctIndex": 1,
    "explanation": "NuxtImg 使用已配置的提供方缩放并优化图片，并通过懒加载属性推迟加载。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\n这配置了什么？",
    "options": [
      "仅静态输出",
      "仅客户端渲染",
      "生产构建的 Node.js 服务器输出",
      "Vite 开发服务器"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 的 node-server 预设会在 .output/ 中构建一个 Node.js 服务器，适合部署到 Node 托管。",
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
    "question": "```\nasync function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n```\n\n发送给服务器的是什么？",
    "options": [
      "带查询参数的 GET 请求",
      "带表单编码数据的 POST 请求",
      "什么都不发送，因为 $fetch 仅限服务器端",
      "带 JSON 请求体 { name: \"Ann\" } 的 POST 请求"
    ],
    "correctIndex": 3,
    "explanation": "method 为 POST 的 $fetch 会把请求体对象序列化为 JSON，并发送到 server/api 处理函数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\n// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n```\n\n缺少 email 时会发生什么？",
    "options": [
      "它响应 400 错误",
      "它仍返回 { ok: true }",
      "它重定向到 /register",
      "它导致 TypeScript 构建错误"
    ],
    "correctIndex": 0,
    "explanation": "状态码为 400 的 createError 会生成 400 响应，客户端的 $fetch 会 reject，并可将其作为验证错误处理。",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\n开发期间的效果是什么？",
    "options": [
      "它禁用热模块替换",
      "它在开发中启用 Nuxt DevTools 覆盖层",
      "它强制生产模式",
      "它移除所有组件"
    ],
    "correctIndex": 1,
    "explanation": "devtools.enabled 选项打开 Nuxt DevTools 覆盖层，在开发期间检查组件、路由和数据。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n```\n\n@nuxt/fonts 中的 families 选项做什么？",
    "options": [
      "定义 CSS 颜色变量",
      "列出要预渲染的服务器路由",
      "配置该模块应解析和加载哪些字体族",
      "设置部署预设"
    ],
    "correctIndex": 2,
    "explanation": "families 选项告诉 @nuxt/fonts 要解析哪些字体族；该模块随后找到匹配的字体文件并自托管。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\n结果是什么？",
    "options": [
      "该样式表仅在首页加载",
      "Nuxt 失败，因为 css 必须是对象",
      "该文件被复制但从未加载",
      "该样式表被全局包含在每一页中"
    ],
    "correctIndex": 3,
    "explanation": "nuxt.config 的 css 数组中列出的文件会被注入到整个应用中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\n已安装 @nuxtjs/i18n 时，defaultLocale 有什么作用？",
    "options": [
      "它把英语设为应用的默认语言环境",
      "它禁用 fr 语言环境",
      "它强制所有路由位于 /fr 之下",
      "它移除翻译文件"
    ],
    "correctIndex": 0,
    "explanation": "defaultLocale 指定用户选择其他语言之前使用的语言环境，而 locales 列出支持的语言。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nconst { data } = await useLazyFetch(\"/api/slow\")\n```\n\nuseLazyFetch 与 useFetch 有何区别？",
    "options": [
      "它阻止导航直到数据到达",
      "它不阻止导航，数据最初未设置",
      "它仅在服务器端工作",
      "它禁用 payload 序列化"
    ],
    "correctIndex": 1,
    "explanation": "懒加载变体立即放行导航，数据在请求完成前保持未设置，让 UI 先渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "use-fetch"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\n// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n```\n\napiSecret 必须定义在哪里？",
    "options": [
      "定义在 runtimeConfig.public 中，以便处理函数读取",
      "定义在 app.vue 中",
      "定义在私有顶层 runtimeConfig 中，使其仅限服务器端",
      "定义在仅客户端环境变量中"
    ],
    "correctIndex": 2,
    "explanation": "服务器路由读取私有 runtimeConfig 键；把密钥留在 public 之外，可确保它永不发送给客户端。",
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
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nmountSuspended 提供什么？",
    "options": [
      "生产构建",
      "仅端到端浏览器会话",
      "静态站点",
      "在单元测试中带有完整 Nuxt 上下文的已挂载组件"
    ],
    "correctIndex": 3,
    "explanation": "@nuxt/test-utils 的 mountSuspended 会在 Vitest 环境中挂载组件，且 Nuxt 插件和自动导入均可用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nconst { data, error, pending } = await useFetch(\"/api/items\")\n```\n\n请求进行期间，下列哪项为真？",
    "options": [
      "pending 为 true，且 data 最初未设置",
      "pending 为 false，且 data 已填充",
      "总是抛出错误",
      "data 是字符串"
    ],
    "correctIndex": 0,
    "explanation": "useFetch 返回 refs；pending 在加载期间为 true，data 在响应到达前未设置。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n```\n\n第一个参数 \"users\" 是什么？",
    "options": [
      "HTTP 方法",
      "用于去重和 payload 的键",
      "基础 URL",
      "组件名称"
    ],
    "correctIndex": 1,
    "explanation": "该键标识请求以便去重和 payload 序列化，可在组件间复用，并支持 SSR 水合。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n```\n\n如何在组件中读取 apiBase？",
    "options": [
      "useRuntimeConfig().apiBase",
      "useConfig().apiBase",
      "useRuntimeConfig().public.apiBase",
      "仅 process.env.API_BASE"
    ],
    "correctIndex": 2,
    "explanation": "Public 值位于 runtimeConfig.public 之下，因此在服务器端和客户端均通过 useRuntimeConfig().public.apiBase 读取。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n```\n\n它什么时候运行？",
    "options": [
      "仅在每次服务器响应时",
      "仅在水合之后",
      "仅在生产环境中",
      "在导航到使用该中间件的路由之前"
    ],
    "correctIndex": 3,
    "explanation": "命名路由中间件会在声明它的页面的导航前运行，或用 .global.ts 后缀全局运行，navigateTo 则重定向用户。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\n// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n```\n\n提供的值在哪里可用？",
    "options": [
      "仅在客户端，通过 useNuxtApp().$hello",
      "仅在服务器端",
      "在 server/api 处理函数中",
      "仅在 nuxt.config 中"
    ],
    "correctIndex": 0,
    "explanation": ".client 后缀使插件仅在客户端运行，提供的值通过带 $ 前缀的 useNuxtApp() 暴露。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n```\n\nNuxt 会做什么？",
    "options": [
      "它忽略该错误",
      "它渲染全屏错误页面",
      "它重定向到首页",
      "它仅记录一条警告"
    ],
    "correctIndex": 1,
    "explanation": "致命错误会触发 Nuxt 错误页面（app/error.vue），而不会渲染当前页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\n```\n\n访问 /users/42 时，route.params.id 被设置为多少？",
    "options": [
      "undefined",
      "[\"42\"]",
      "\"42\"",
      "\"users\""
    ],
    "correctIndex": 2,
    "explanation": "动态段文件会把 URL 段捕获到 route.params 中，因此 [id].vue 把 id 暴露为字符串 \"42\"。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\ndefinePageMeta({ layout: \"admin\" })\n```\n\nNuxt 会查找什么？",
    "options": [
      "app/pages/admin.vue",
      "components/admin.vue",
      "server/layouts/admin.vue",
      "app/layouts/admin.vue"
    ],
    "correctIndex": 3,
    "explanation": "页面元数据按名称从 app/layouts/ 中选择布局，因此 layout \"admin\" 会解析到 app/layouts/admin.vue。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\n// app/components/AppButton.vue\n```\n\n如何在模板中不导入就使用它？",
    "options": [
      "<AppButton>",
      "<button>",
      "仅 <app-button>",
      "<NuxtButton>"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 按 PascalCase 文件名自动导入 app/components/ 中的组件，因此 AppButton.vue 可用 <AppButton> 使用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\n// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n```\n\n页面为什么能直接调用 useUser()？",
    "options": [
      "它是全局浏览器变量",
      "Nuxt 自动导入 app/composables/ 中的导出项",
      "它已注册为组件",
      "它需要插件来安装"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 会扫描 app/composables/ 并自动导入导出的函数，因此 useUser 随处可用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nconst count = ref(0)\nconst doubled = computed(() => count.value * 2)\n```\n\nNuxt 组件中为什么无需导入？",
    "options": [
      "浏览器中 Vue API 全局可用",
      "Nuxt 把它们编译成 CSS",
      "Nuxt 自动导入 Vue 响应式辅助函数",
      "它们由 Nitro 提供"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 自动导入 ref 和 computed 等常用 Vue API，因此无需从 'vue' 导入即可使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => \"pong\")\n```\n\n哪个层处理这个处理函数？",
    "options": [
      "Vite",
      "浏览器路由器",
      "CSS 管线",
      "Nitro 服务器引擎"
    ],
    "correctIndex": 3,
    "explanation": "服务器路由由 Nitro 处理，它把该字符串作为纯文本响应返回。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n```\n\n60 秒内重复请求会发生什么？",
    "options": [
      "复用缓存响应，因此 time 保持不变",
      "每次都重新计算 Date.now()",
      "该端点返回 500",
      "Nuxt 禁用该处理函数"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler 会把结果缓存 maxAge 秒，因此重复请求返回缓存值而非重新计算。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n```\n\n运行 nuxi generate 会做什么？",
    "options": [
      "完全跳过 /about",
      "把 /about 预渲染为静态 HTML 文件",
      "仅在运行时提供 /about",
      "因 routes 必须是对象而失败"
    ],
    "correctIndex": 1,
    "explanation": "nitro.prerender.routes 列表告诉生成器在构建时把哪些路由渲染成静态 HTML。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n```\n\n这对初始请求会产生什么？",
    "options": [
      "一个空的 HTML 外壳",
      "仅 JSON",
      "所请求页面的服务器端渲染 HTML",
      "重定向到 /index"
    ],
    "correctIndex": 2,
    "explanation": "SSR 启用（默认值）时，Nuxt 会在初始请求时于服务器端把页面渲染成 HTML，然后在客户端水合。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\n<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n```\n\n为何这里使用 ClientOnly？",
    "options": [
      "仅在服务器端渲染时间",
      "缓存该组件",
      "把该组件变成布局",
      "避免因服务器端与客户端时间不同导致水合不匹配"
    ],
    "correctIndex": 3,
    "explanation": "依赖时间的值在服务器端和客户端不同，会导致水合不匹配；ClientOnly 仅在客户端渲染内容。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", fetchPosts)\n```\n\n获取的数据为客户端水合保存在哪里？",
    "options": [
      "保存在 Nuxt payload 中，该 payload 被提取到单独脚本",
      "仅保存在 localStorage 中",
      "保存在 cookie 中",
      "在 SSR 后被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData 的结果被序列化进 payload，Nuxt 把 payload 提取到脚本中，使客户端可水合而无需重新获取。",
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
    "question": "```\n// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n```\n\n这种状态有什么限制？",
    "options": [
      "它不能在组件间共享",
      "它必须包含可序列化数据才能在 SSR 水合后保留",
      "它仅在客户端工作",
      "它需要 Vuex 存储"
    ],
    "correctIndex": 1,
    "explanation": "useState 会被序列化进 payload，因此值应可序列化；复杂类或 DOM 节点无法在水合后保留。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nGET /items/7 返回什么？",
    "options": [
      "undefined",
      "整个请求体",
      "\"7\"",
      "一个重定向"
    ],
    "correctIndex": 2,
    "explanation": "getRouterParam 读取动态路由段，因此该处理函数对 /items/7 返回字符串 \"7\"。",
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
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n```\n\n这个端点做什么？",
    "options": [
      "返回查询字符串",
      "删除请求体",
      "仅接受 GET 请求",
      "把 JSON 请求体回显给客户端"
    ],
    "correctIndex": 3,
    "explanation": "readBody 解析传入的请求体，返回它会把相同的 JSON 作为响应发回。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n```\n\n哪个标签对应 ogImage？",
    "options": [
      "<meta property=\"og:image\" content=\"/og.png\">",
      "<meta name=\"ogImage\" content=\"/og.png\">",
      "<img src=\"/og.png\">",
      "<link rel=\"og\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta 把 ogImage 映射为用于社交分享预览的 og:image Open Graph 属性。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\n// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n```\n\nstart 做什么？",
    "options": [
      "它重新构建应用",
      "它启动已构建的 Nitro 生产服务器",
      "它运行单元测试",
      "它启用 DevTools"
    ],
    "correctIndex": 1,
    "explanation": "nuxt build 之后，.output/server/index.mjs 是 Nitro 服务器入口；用 node 运行它即启动生产服务器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nawait $fetch(\"/api/health\")\n```\n\n在 @nuxt/test-utils 的 e2e 测试内部，$fetch 指向什么？",
    "options": [
      "仅外部 API",
      "模拟文件系统",
      "setup() 启动的 Nuxt 测试服务器",
      "浏览器 DOM"
    ],
    "correctIndex": 2,
    "explanation": "在 @nuxt/test-utils 的 e2e 测试中，setup() 会在本地测试服务器上启动 Nuxt 应用，$fetch 直接调用它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n```\n\nsizes prop 产生什么？",
    "options": [
      "一张全尺寸图片",
      "仅 webp 下载",
      "报错，因为不支持 sizes",
      "通过 srcset 提供多种响应式图片变体"
    ],
    "correctIndex": 3,
    "explanation": "sizes prop 让 NuxtImg 生成响应式变体和匹配的 srcset，使浏览器下载尺寸合适的图片。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "body {\n\n```\n  font-family: \"Roboto\", sans-serif;\n}\n```\n\n已安装 @nuxt/fonts 且无额外配置时，构建时会发生什么？",
    "options": [
      "Roboto 被检测并在本地自托管",
      "该声明被忽略",
      "CSS 被转换成内联样式",
      "构建失败"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/fonts 会扫描样式中的 font-family 声明，并自动解析和自托管引用的 Web 字体。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n```\n\n当 app/assets/css/theme.scss 存在时，~ 别名指什么？",
    "options": [
      "server/ 目录",
      "app/ 源码目录根",
      "仅 node_modules",
      "public/ 目录"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 中 ~ 别名指向 srcDir（app/），因此 ~/assets/css/theme.scss 解析为 app/assets/css/theme.scss。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nconst { t } = useI18n()\n```\n\n在组件中，使用 @nuxtjs/i18n 时 t(\"welcome\") 返回什么？",
    "options": [
      "原始字符串 \"welcome\"",
      "路由对象",
      "当前语言环境的已翻译消息",
      "CSS 类名"
    ],
    "correctIndex": 2,
    "explanation": "useI18n 暴露 t()，它在当前语言环境消息中查找该键并返回翻译后的字符串。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nconst heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n```\n\n在 Nuxt 中的主要好处是什么？",
    "options": [
      "它仅在服务器端渲染该组件",
      "它禁用水合",
      "它把组件缓存在 localStorage 中",
      "它把组件分割成懒加载的代码块"
    ],
    "correctIndex": 3,
    "explanation": "异步组件和懒加载组件会被代码分割成单独的代码块，按需加载，从而减小初始打包体积。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n```\n\n服务器运行时如何读取该密钥？",
    "options": [
      "useRuntimeConfig().apiSecret",
      "useRuntimeConfig().public.apiSecret",
      "process.env.NUXT_PUBLIC_API_SECRET",
      "useCookie(\"apiSecret\")"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_API_SECRET 覆盖私有 runtimeConfig.apiSecret 键，服务器端通过 useRuntimeConfig().apiSecret 读取。",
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
    "question": "```\nconst { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n```\n\n检查 error.value 有什么作用？",
    "options": [
      "它自动重试该请求",
      "它处理失败的请求，而不是让页面损坏",
      "它验证 TypeScript 类型",
      "它清除缓存"
    ],
    "correctIndex": 1,
    "explanation": "useFetch 暴露 error ref 而非同步抛错，因此检查它可处理失败请求并显示错误状态。",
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
    "question": "```\n<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n```\n\n在这个 Nuxt 表单中，.prevent 做什么？",
    "options": [
      "它阻止组件渲染",
      "它跳过验证",
      "它阻止浏览器默认表单提交，让 submit() 处理",
      "它禁用输入框"
    ],
    "correctIndex": 2,
    "explanation": ".prevent 修饰符阻止原生表单提交（即页面重载），让提交处理函数改用 $fetch 发送数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "npx nuxi devtools\n\n这个命令的目的是什么？",
    "options": [
      "它安装 TypeScript",
      "它部署应用",
      "它生成静态文件",
      "它在当前项目中启用并打开 Nuxt DevTools"
    ],
    "correctIndex": 3,
    "explanation": "nuxi devtools 命令会为项目启用 Nuxt DevTools，使开发期间可打开检查器覆盖层。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n\nuseRuntimeConfig().public.apiBase 返回什么？\n```",
    "options": [
      "\"https://api.example.com\"",
      "\"/api\"",
      "undefined",
      "\"NUXT_PUBLIC_API_BASE\""
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE 在运行时覆盖 public.apiBase 键，因此返回环境变量的值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n```\n\n这个模块何时加载？",
    "options": [
      "仅在浏览器运行时加载",
      "由 Nuxt 在启动和构建时加载，以扩展应用",
      "仅在访问某条路由时加载",
      "永不加载，除非在组件中导入"
    ],
    "correctIndex": 1,
    "explanation": "nuxt.config 中列出的模块由 Nuxt 在启动时安装并执行，以添加功能、组件和配置。",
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
    "question": "```\n// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n```\n\n为什么要继承 .nuxt/tsconfig.json？",
    "options": [
      "禁用 TypeScript 检查",
      "仅配置 CSS",
      "继承 Nuxt 生成的路径和自动导入类型",
      "移除 Vue 支持"
    ],
    "correctIndex": 2,
    "explanation": "生成的 .nuxt/tsconfig.json 包含别名和自动导入类型声明，继承它可让编辑器和 tsc 获得正确的 Nuxt 类型。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\n<DevOnly>\n  <DebugPanel />\n</DevOnly>\n```\n\n生产构建时会发生什么？",
    "options": [
      "DebugPanel 仅在服务器端渲染",
      "它在生产环境抛错",
      "它仅在生产环境渲染",
      "DebugPanel 在生产环境中不渲染也不打包"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly 会从生产构建中移除其内容，因此调试工具仅在开发期间存在。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "哪项表述正确地区分了 Nuxt 模块与 Nuxt 插件？",
    "options": [
      "模块是一个 CSS 文件，而插件是一条路由",
      "模块在构建时扩展 Nuxt，并可注册插件、组件或服务端处理器，而插件在运行时于应用实例中运行",
      "插件只能用 JavaScript 编写，而模块必须使用 TypeScript",
      "两者都仅在构建时使用，都不添加运行时行为"
    ],
    "correctIndex": 1,
    "explanation": "模块在 Nuxt 实例的设置阶段运行，可注册多种工件。插件运行于通用应用上下文，通常提供运行时服务。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Nuxt 项目中生成的 .nuxt 目录有什么用途？",
    "options": [
      "它是手写页面必须放置的文件夹",
      "它存放要部署到客户端的生产密钥",
      "它包含生成的类型、模板和构建工件，供工具使用，而不应手工编辑",
      "它是 nuxi build 生成的可部署服务端输出"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 将声明、tsconfig 和模板生成到 .nuxt 中。在其中手工编辑会在重新生成时被覆盖，而可部署的服务端输出是 .output。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "用 defineNuxtConfig 包裹导出主要带来什么？",
    "options": [
      "它会加密配置文件中的密钥值",
      "它会自动将配置与 package.json 合并",
      "它为整个应用启用服务端渲染",
      "为配置键提供类型安全的推断和编辑器自动补全"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig 是一个类型辅助函数。它为已知选项提供智能提示和校验，而 Nuxt 仍读取返回的普通对象。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "什么时候 runtimeConfig 比在 nuxt.config.ts 中硬编码字面量更适合放置某个值？",
    "options": [
      "当该值需要在不重新构建应用的情况下按部署环境更改时",
      "当该值是一个 Vue 组件模板时",
      "当该值决定路由策略时",
      "当该值必须编译进 CSS 时"
    ],
    "correctIndex": 0,
    "explanation": "运行时配置的值可在服务端启动时由环境变量覆盖。硬编码的构建时字面量更改则需要重新构建。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": ".env 文件定义了 NUXT_PUBLIC_SITE_URL。这个值可以合法地出现在哪里？",
    "options": [
      "仅在 Nitro 插件文件内",
      "在浏览器载荷中，因为公开值会暴露给客户端",
      "仅在 CSS 自定义属性中",
      "无处可放，因为 .env 文件被 Nuxt 忽略"
    ],
    "correctIndex": 1,
    "explanation": "NUXT_PUBLIC_ 前缀映射到 runtimeConfig.public，该值会被序列化给客户端。这就是公开变量绝不能存放密钥的原因。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "当代码显式导入一个 Nuxt 本会自动导入的符号时会发生什么？",
    "options": [
      "Nuxt 总是因重复声明错误而崩溃",
      "显式导入会被移除，导致构建失败",
      "显式导入可以正常工作；自动导入只是便利，而非强制要求",
      "只能使用自动导入的那个版本"
    ],
    "correctIndex": 2,
    "explanation": "自动导入本质上是自动生成的导入。从真实模块显式导入是合法的 JavaScript，Nuxt 无需对其进行转换。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "关于 Nuxt 项目中的 TypeScript，哪项表述正确？",
    "options": [
      "每个 .vue 文件都必须使用 lang=\"ts\"，否则 Nuxt 拒绝构建",
      "生产构建时每次按键都会自动运行类型检查",
      "TypeScript 类型只能用于服务端路由",
      "组件可以使用 TypeScript，也可以不使用；使用时，生成的声明会为自动导入和别名提供类型"
    ],
    "correctIndex": 3,
    "explanation": "无论是否使用 TypeScript，Nuxt 都会生成其约定的类型声明。项目可以使用普通 JavaScript，但 TypeScript 用户能获得带类型的自动导入和别名。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "DevOnly 组件如何决定是否渲染其插槽？",
    "options": [
      "仅在开发环境渲染插槽，并从生产构建中省略它",
      "仅当路由被预渲染时渲染插槽",
      "仅在服务器上渲染插槽，浏览器中永不渲染",
      "仅当存在名为 dev 的 cookie 时渲染插槽"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly 是内置的开发专用 UI 包装器，例如调试面板。在生产环境中，被包裹的内容不会被渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Nuxt 中 routeRules 的混合渲染允许实现什么？",
    "options": [
      "整个应用只能使用一种渲染模式",
      "不同路由可以使用不同的渲染策略，例如一条路径用 SSR，另一条路径用预渲染",
      "路由可以完全绕过路由器",
      "服务端路由可以直接渲染 Vue 组件"
    ],
    "correctIndex": 1,
    "explanation": "routeRules 按路径分配选项，例如 ssr、prerender 或 swr。这使一个主要为静态的站点仍可将动态部分保留为服务端渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Nuxt 中“通用渲染”（universal rendering）一词是什么意思？",
    "options": [
      "每条路由都必须在构建时预渲染",
      "浏览器和服务器使用完全不同的组件树",
      "同一套组件代码可先在服务器上运行完成首次渲染，再在浏览器中注水",
      "只能使用通用 CSS"
    ],
    "correctIndex": 2,
    "explanation": "通用渲染在服务器上运行应用以生成 HTML，然后在浏览器中对同一应用进行注水。仅客户端部分可用 ClientOnly 退出这一过程。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Nuxt SSR 页面通常何时进行注水？",
    "options": [
      "在 nuxi build 期间、任何请求到达之前",
      "仅在用户点击按钮之后",
      "Nitro 重启服务器时",
      "浏览器下载 JavaScript 包并将应用附加到服务端渲染的 HTML 之后"
    ],
    "correctIndex": 3,
    "explanation": "HTML 先到达，然后客户端包挂载并复用服务器 DOM。服务器抓取的数据在此步骤中从载荷中复用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "在禁用 ssr 的 SPA 模式下，静态主机上 /settings/profile 这类深层链接由什么提供服务？",
    "options": [
      "主机提供 SPA 回退外壳后，由客户端路由器处理该路由",
      "Nuxt 在每次请求时对该路由进行服务端渲染",
      "除非该路由已预渲染，否则返回 404",
      "Nitro 默认会为每个深层链接生成单独的 HTML 文件"
    ],
    "correctIndex": 0,
    "explanation": "没有 SSR 时只有一个 HTML 外壳。主机回退返回该外壳，Vue Router 在浏览器中完全解析深层路径。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "关于普通 SSR 构建中的预渲染路由，哪项表述正确？",
    "options": [
      "预渲染路由在每次请求时都会重新生成",
      "选定的路由提前渲染为静态 HTML，而其他路由保持动态",
      "预渲染会禁用整个应用的客户端包",
      "预渲染仅当全局 ssr 为 false 时才有效"
    ],
    "correctIndex": 1,
    "explanation": "nuxi build 可预渲染选定的路由，其余路由仍由服务端渲染。nuxi generate 则将整个应用预渲染为静态站点。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "什么是 Nitro preset（预设）？",
    "options": [
      "Nuxt 中用于 Tailwind 的 CSS 预设",
      "路由器的默认路由列表",
      "选择服务端输出如何打包和运行的部署目标",
      "生成的 tsconfig 文件的类型预设"
    ],
    "correctIndex": 2,
    "explanation": "该预设将 Nitro 输出适配到某个平台，例如 Node 服务器、静态主机或边缘运行时，而无需更改应用代码。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "server/routes 中的文件与 server/api 中的文件有何区别？",
    "options": [
      "server/routes 中的文件不能导出处理器",
      "server/api 中的文件作为静态资源提供服务",
      "server/routes 仅用于中间件",
      "server/routes 将处理器挂载在根路径，而 server/api 将其挂载在 /api 前缀下"
    ],
    "correctIndex": 3,
    "explanation": "两个目录都定义 Nitro 处理器。api 目录添加 /api 前缀，而 routes 可提供 /robots.txt 或 /sitemap.xml 等路径。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "在 Nitro 路由规则中，启用 swr 的缓存选项通常实现什么效果？",
    "options": [
      "响应从缓存提供，同时在 TTL 过后于后台重新验证并刷新",
      "每个请求都绕过服务器并直接访问数据库",
      "响应仅缓存在浏览器 localStorage 中",
      "所有响应的缓存头都会被移除"
    ],
    "correctIndex": 0,
    "explanation": "过期时重新验证（stale-while-revalidate）会立即提供缓存响应，并在后台重新验证。后来的请求随后就能看到新鲜的值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "对于已预渲染页面之间的客户端导航，载荷提取（payload extraction）的主要好处是什么？",
    "options": [
      "它消除了对任何 JavaScript 包的需求",
      "客户端可为下一条路由获取一个小的载荷 JSON，而不必反复重新获取页面数据",
      "它会禁用预渲染路由的注水",
      "它会把服务器密钥存放在公开的 JSON 文件中"
    ],
    "correctIndex": 1,
    "explanation": "启用载荷提取后，Nuxt 会按路由写出载荷数据。导航时客户端加载该载荷，而不必重新运行相同的服务端抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "在 Nuxt 文件路由中，app/pages/users.vue 与 app/pages/users/profile.vue 一起启用了什么？",
    "options": [
      "它们互相冲突，必须删除其中一个文件",
      "它们都映射到完全相同的 URL",
      "一个位于 /users 的父页面，通过 NuxtPage 渲染 /users/profile 的嵌套子页面",
      "一条位于 /users/profile/api 的服务端路由"
    ],
    "correctIndex": 2,
    "explanation": "带同名文件夹的页面文件会创建嵌套路由。父页面通过嵌套的 NuxtPage 插槽渲染子页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "页面未选择布局时会自动应用哪个布局文件？",
    "options": [
      "app/layouts/base.vue",
      "app/layouts/root.vue",
      "app/layouts/main.vue",
      "app/layouts/default.vue"
    ],
    "correctIndex": 3,
    "explanation": "当 definePageMeta 未选择其他布局时，Nuxt 会回退到 default.vue。页面也可以用 layout: false 退出布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "在 Nuxt 中将组件用作 LazySomeComponent 时，Lazy 前缀有什么作用？",
    "options": [
      "仅在渲染该组件时才懒加载其代码",
      "使该组件仅在服务器端渲染",
      "禁用该组件的属性检查",
      "将该组件转换为服务端路由"
    ],
    "correctIndex": 0,
    "explanation": "存在 Lazy 前缀时，Nuxt 会将组件自动导入为异步包装器。这可对较重的组件进行代码分割，直到真正需要时才加载。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "在 app/composables 中，一个结构良好的 Nuxt 组合式函数的做法，哪项最贴切？",
    "options": [
      "它必须返回单个原始 Promise，且不能返回 ref",
      "它遵循 useX 命名约定，封装可复用的逻辑，并返回 ref 或响应式值",
      "它必须是一个带模板的 Vue 组件",
      "它只能调用 useFetch，不能做其他任何事"
    ],
    "correctIndex": 1,
    "explanation": "组合式函数是组合 Vue 响应性的普通函数。useX 约定使 Nuxt 能按文件名自动导入它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "如何控制 app/plugins 中文件的插件执行顺序？",
    "options": [
      "只能通过路由器中的路由顺序",
      "插件顺序完全无法影响",
      "通过重命名文件（例如使用数字前缀），因为插件默认按字母顺序运行",
      "将插件添加到 nuxt.config 的 css 数组中"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 按字母顺序对插件文件排序，数字前缀可使顺序明确。当一个插件依赖另一个插件的值时顺序很重要，而路由顺序和 css 数组并不控制插件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "defineNuxtModule 中的 meta.name 字段标识什么？",
    "options": [
      "根 HTML 文件的名称",
      "应用于应用根元素的 CSS 类",
      "模块管理页面使用的路由",
      "模块的身份及其配置键，用户在该键下提供选项"
    ],
    "correctIndex": 3,
    "explanation": "meta.name 和 meta.configKey 会在开发者工具中命名该模块，并决定用户选项从 nuxt.config 的哪里读取。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "如何将 Nuxt 路由中间件文件注册为全局中间件？",
    "options": [
      "将文件命名为带 .global 后缀，例如 auth.global.ts",
      "将它放在 server/middleware 而非 app/middleware",
      "在 nuxt.config 中将其导出为 globalMiddleware",
      "Nuxt 不支持全局中间件"
    ],
    "correctIndex": 0,
    "explanation": "app/middleware 中以 .global.ts 结尾的文件会在每次导航时运行。命名中间件则必须从页面元信息中引用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "页面中什么时候宜使用 showError，而不是仅抛出 createError 并自行捕获？",
    "options": [
      "当你希望记录错误但当前页面继续正常渲染时",
      "当你希望 Nuxt 立即从组件代码中渲染全屏错误页面时",
      "当你希望从服务端处理器返回 JSON 响应体时",
      "当你希望完全抑制该错误时"
    ],
    "correctIndex": 1,
    "explanation": "showError 会从应用代码触发 Nuxt 错误页面，这在页面和组件中很有用。服务端处理器则应改为抛出 createError，由 Nitro 返回错误响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "形如 app/pages/users/[[id]].vue 的可选动态段允许什么？",
    "options": [
      "它允许一个段中的两个参数以冒号分隔",
      "它使 id 参数仅在服务器端可用",
      "它同时匹配 /users 和 /users/42，使 id 段成为可选",
      "它会禁用 users 页面的路由器"
    ],
    "correctIndex": 2,
    "explanation": "双重括号将该段标记为可选。该路由在有值和无值时都能匹配，不同于普通 [id] 段那样要求必须有值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "app/error.vue 通常通过其 error 属性接收什么信息？",
    "options": [
      "仅失败组件的 CSS 类",
      "当前路由查询对象",
      "所有已注册插件的列表",
      "statusCode 和 statusMessage 等错误详情，用于渲染定制界面"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 将创建的错误传递给错误页面组件。检查 statusCode 可让该页面显示 404 布局而非通用消息。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "为什么传给 useAsyncData 的 key 应在服务器和客户端之间保持稳定且具描述性？",
    "options": [
      "它用于通过载荷在该键下缓存、去重和传输已抓取的结果",
      "它会自动成为请求 URL 的路径",
      "它设置处理器的 HTTP 方法",
      "它仅是调试标签，对运行时无影响"
    ],
    "correctIndex": 0,
    "explanation": "该键在载荷中标识异步结果。稳定的键可避免在注水期间和重复以同一键调用时重复抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "当 useFetch 的第一个 url 参数是一个会变化的 ref 时，它的反应如何？",
    "options": [
      "首次请求完成后便忽略该变化",
      "会重新抓取，因为响应式的 url 被监听着",
      "会抛错，因为 url 必须是字符串字面量",
      "仅当组件重新挂载时才会重新抓取"
    ],
    "correctIndex": 1,
    "explanation": "useFetch 会监听响应式依赖，包括 ref 类型的 url。更改该值会触发新请求，除非自定义了监听行为。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "传给 useState 的初始化函数何时运行？",
    "options": [
      "在每次组件调用时运行，每次都创建一个单独的值",
      "仅在构建时预渲染期间运行",
      "在状态条目首次创建时运行一次，之后复用已存储的值",
      "除非之后手动赋值，否则永不运行"
    ],
    "correctIndex": 2,
    "explanation": "useState 按 key 缓存，因此初始化函数仅在首次创建时运行。之后以相同 key 调用会返回已有的响应式值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Nuxt 指引如何定位普通 useState 与 Pinia 这类专用状态库的对比？",
    "options": [
      "useState 可替代状态库的每一个功能，包括开发者工具的时间旅行",
      "Pinia 不能在 Nuxt 应用中使用",
      "useState 仅能在服务端处理器中使用",
      "useState 适合简单的共享状态，而状态库模块适合包含动作、getter 和专用工具的复杂状态"
    ],
    "correctIndex": 3,
    "explanation": "useState 是内置且对 SSR 友好的，适合简单的共享值。较大的应用常通过模块添加 Pinia，以获得结构化的状态库和动作。",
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
    "question": "哪个 Nitro 辅助函数用于在处理器中设置响应的 HTTP 状态码？",
    "options": [
      "setResponseStatus(event, 201) 会在处理器返回响应体之前设置状态",
      "setStatusCode(route, 201) 只能用于中间件",
      "setHeader(event, \"status\", 201) 是设置状态行的标准方式",
      "从处理器返回数字总是会设置 201 状态"
    ],
    "correctIndex": 0,
    "explanation": "setResponseStatus 会在事件响应上写入状态。普通响应头不会设置状态行，返回裸数字则会被当作响应体内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "在 Nitro 的 defineEventHandler 内部，event 对象代表什么？",
    "options": [
      "一个带 props 和 emits 的 Vue 组件实例",
      "请求与响应上下文，包括路径、请求头、cookie 和路由参数",
      "仅包含 Nuxt 载荷，不含请求数据",
      "由 Nitro 管理的数据库连接"
    ],
    "correctIndex": 1,
    "explanation": "处理器接收 H3 事件。getHeader、getCookie 和 getRouterParam 等辅助函数都从这一事件上下文读取。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Nuxt 应用中，API 端点的输入校验最好在哪里强制执行？",
    "options": [
      "仅在浏览器中，因为服务端处理器信任客户端载荷",
      "仅在 CSS 中，通过隐藏无效字段",
      "在服务器端的处理器中使用数据之前校验，输入无效时返回 400 错误",
      "在 nuxt.config 的某个 validation 键中，Nuxt 总会应用"
    ],
    "correctIndex": 2,
    "explanation": "客户端校验可改善体验，但可被绕过。服务端处理器必须在使用之前校验请求体和参数，并拒绝不良输入。",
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
    "question": "哪个 Nitro 辅助函数用于读取包含文件上传的多部分表单数据？",
    "options": [
      "readBody，它将每一个 multipart 上传都解析为普通对象",
      "getQuery，它从 url 中提取上传的文件",
      "在服务端处理器本身中使用 method 为 POST 的 useFetch",
      "readMultipartFormData(event)，它返回解析后的表单字段和文件部分"
    ],
    "correctIndex": 3,
    "explanation": "multipart 请求体不能按 JSON 读取。readMultipartFormData 会解析各部分（包括文件），而 readBody 用于 JSON 和 urlencoded 请求体。",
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
    "question": "哪种 useHead 条目会为当前页面创建一个 canonical 链接标签？",
    "options": [
      "link: [{ rel: \"canonical\", href: \"https://example.com/page\" }]",
      "meta: [{ name: \"canonical\", content: \"https://example.com/page\" }]",
      "将 canonical: \"https://example.com/page\" 作为顶层 useHead 选项",
      "script: [{ rel: \"canonical\", href: \"https://example.com/page\" }]"
    ],
    "correctIndex": 0,
    "explanation": "规范 URL 是 link 元素，而非 meta 元素。useHead 和 useSeoMeta 都会将 rel 为 canonical 的 link 条目渲染到文档头部。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Nuxt DevTools 在开发期间可帮助查看什么？",
    "options": [
      "仅编译后 CSS 文件的大小",
      "运行中应用的路由、载荷、模块、时间线事件和运行时配置",
      "已部署访客的生产流量分析",
      "仓库的 Git 历史"
    ],
    "correctIndex": 1,
    "explanation": "DevTools 与开发服务器集成，暴露应用结构和运行时详情。它是开发辅助工具，不是生产监控服务。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "对于 node-server 部署，修改后的 NUXT_PUBLIC_API_BASE 应在哪里生效？",
    "options": [
      "仅在再次运行 nuxi generate 之后",
      "仅在手工编辑已构建的客户端包之后",
      "当服务器进程以新的环境启动时，因为运行时配置在运行时读取",
      "首次构建之后永不改变"
    ],
    "correctIndex": 2,
    "explanation": "已构建的服务器在启动时从环境读取运行时配置。更改变量并重启即可生效，无需重新构建。",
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
    "question": "在 @nuxt/test-utils 的 setup() 端到端测试中，url() 辅助函数提供什么？",
    "options": [
      "nuxt.config 中硬编码的生产部署地址",
      "用于查询被测页面的 CSS 选择器",
      "磁盘上测试夹具的文件路径",
      "运行中测试服务器的基础 url，使测试可对它调用 $fetch"
    ],
    "correctIndex": 3,
    "explanation": "setup() 会在随机端口启动一个真实的 Nuxt 服务器。url() 返回其基础地址，使端到端测试可请求页面和 api 路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "@nuxt/image 中的图片提供器（provider）允许什么？",
    "options": [
      "通过不同的优化后端（如本地文件或 CDN 提供商）提供同一源",
      "完全去除对宽度和高度属性的需求",
      "默认将图片存放在 runtimeConfig 中",
      "仅在服务器端渲染图片"
    ],
    "correctIndex": 0,
    "explanation": "提供器可适配本地文件系统或外部图片服务等来源。组件 API 保持不变，而处理后端随之改变。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "为什么在 @nuxt/fonts 中调整字体回退（fallback）对布局稳定性很重要？",
    "options": [
      "回退决定字体请求的 HTTP 状态",
      "更接近的回退度量可在网页字体加载时减少布局偏移",
      "回退会全局禁用字体预加载",
      "回退会自动将字体文件格式更改为 woff2"
    ],
    "correctIndex": 1,
    "explanation": "经尺寸调整的回退可近似真实字体的度量。这可在下载的字体替换回退时减少累积布局偏移。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "在 nuxt.config 的 css 中注册的全局样式表与组件中的作用域样式，实际区别是什么？",
    "options": [
      "全局样式会被编译掉，作用域样式不会",
      "作用域样式在 HTML 文档之前加载",
      "全局样式注册后全应用生效，而作用域样式仅限于所属组件的标记",
      "作用域样式会自动成为服务端处理器"
    ],
    "correctIndex": 2,
    "explanation": "css 配置数组会将样式注入到每个页面。而 Vue 作用域样式会重写选择器，使其仅匹配该组件的元素。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "@nuxtjs/i18n 中的 prefix_except_default 策略有什么作用？",
    "options": [
      "它为默认语言在内的每种语言都在所有 url 上加上前缀",
      "它完全从路由器中移除语言前缀",
      "它仅将语言存放在 cookie 中，从不在 url 中",
      "它为非默认语言的 url 加前缀，而默认语言的 url 不加前缀"
    ],
    "correctIndex": 3,
    "explanation": "使用 prefix_except_default 时，默认语言保留简洁 url，如 /about，而其他语言使用 /fr/about 这样的路径。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "哪种做法最直接减少 Nuxt 发送到浏览器的初始 JavaScript？",
    "options": [
      "对较重的组件和页面进行代码分割，使其分块按需加载而非一开始就加载",
      "禁用每条路由的 SSR",
      "将每个依赖都添加为插件",
      "将所有 CSS 文件注册为全局 css 条目"
    ],
    "correctIndex": 0,
    "explanation": "懒加载和基于路由的分割会将分块下载推迟到需要时。禁用 SSR 或膨胀全局资源反而会增加初始工作量。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "在 Nitro 处理器中设置会话 cookie 时，httpOnly 选项为什么重要？",
    "options": [
      "它使 cookie 可由客户端 JavaScript 读取",
      "它阻止客户端 JavaScript 读取该 cookie，降低基于脚本的窃取风险",
      "它用 SSL 加密 cookie 值",
      "它阻止 cookie 通过 HTTPS 发送"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly 会使 cookie 对 document.cookie 不可见。脚本不能直接窃取它，不过浏览器仍会在请求时发送它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "哪项技术栈正确命名了 Nuxt 构建所基于的主要技术？",
    "options": [
      "React、webpack 和作为默认服务器的 Express",
      "Angular、esbuild 和单独的 PHP 后端",
      "Vue 3、Vue Router 和 Nitro 服务端引擎，开发时用 Vite 打包",
      "SvelteKit、Rollup 和强制要求的数据库层"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 是一个 Vue 元框架。它组合了 Vue Router、进行通用渲染，并以 Nitro 为服务端引擎。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Nuxt 4 项目中 shared/ 目录的预期用途是什么？",
    "options": [
      "在根路径下提供服务的公共静态资源",
      "仅 Vue 页面组件",
      "仅服务器端的数据库迁移",
      "在许多情况下无需导入即可在客户端应用代码与服务端处理器之间共享的类型和工具"
    ],
    "correctIndex": 3,
    "explanation": "shared 目录会被扫描以查找可在两端使用的代码。它不同于公共资源，也不同于仅服务器端的工具。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "nuxt.config.ts 中的 extends 字段启用了什么？",
    "options": [
      "扩展和分层另一个 Nuxt 配置或层，继承其结构和定制内容",
      "扩展 Vue props 的一个 TypeScript 接口",
      "自动扩展数据库模式",
      "用一个 script 标签扩展 HTML head"
    ],
    "correctIndex": 0,
    "explanation": "层（Layer）使项目可复用一个基础应用或主题。扩展配置会继承该层配置，并可覆盖它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "从浏览器代码通过 useRuntimeConfig 读取顶层私有 runtimeConfig 值时会发生什么？",
    "options": [
      "它总会被暴露，因为所有 runtimeConfig 都会被序列化",
      "它在浏览器中为 undefined，因为私有值仅限服务器端",
      "它仅在注水完成后可读",
      "它出现在载荷的 public 键之下"
    ],
    "correctIndex": 1,
    "explanation": "只有 runtimeConfig.public 会被序列化给客户端。私有顶层值留在服务器上，因此浏览器读取它们会得到 undefined。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "为什么 .env 文件通常应排除在版本控制之外？",
    "options": [
      "Nuxt 无法读取被 git 跟踪的文件",
      "被跟踪的 .env 文件会破坏基于文件的路由",
      "它们常包含密钥和特定机器的值，不得共享或交付",
      "Git 会在推送时自动删除被跟踪的 .env 文件"
    ],
    "correctIndex": 2,
    "explanation": "环境文件通常存放凭据。将它们排除在 git 之外可防止泄漏，而记录了所需变量名的示例文档则可以分享。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { sessionSecret: \"shh\", public: { siteName: \"DocsPortal\" } }\n})\n\n// app/pages/index.vue（浏览器代码）\nconst name = useRuntimeConfig().public.siteName\n```\n\n浏览器中 name 的值是什么？",
    "options": [
      "\"DocsPortal\"，因为 public 下的值会序列化给客户端",
      "\"shh\"，因为每个 runtimeConfig 值都会发送到浏览器",
      "undefined，因为 public 值仅限服务器端",
      "报错，因为 siteName 未从配置文件导入"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig().public 会在浏览器中暴露 public 部分。顶层 sessionSecret 留在服务器上，不会被序列化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\n// app/pages/blog/index.vue\n// app/pages/blog/[slug].vue\n```\n\n访客请求 URL /blog。哪个文件处理该请求？",
    "options": [
      "app/pages/blog/[slug].vue，slug 设置为空字符串",
      "两个文件都不是，因为 /blog 需要服务端路由",
      "app/pages/index.vue，因为每个文件夹路由都会回退到根 index",
      "app/pages/blog/index.vue，因为 index 页面映射到其文件夹 URL"
    ],
    "correctIndex": 3,
    "explanation": "文件夹内的 index.vue 会提供该文件夹路径本身。同级的 [slug].vue 仅处理带更深一段的路径，例如 /blog/hello。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\n// terminal\nnpx nuxi init storefront\n```\n\n在空文件夹中运行该命令会创建什么？",
    "options": [
      "一个没有构建工具的单个 index.html 文件",
      "一个名为 storefront 的脚手架式 Nuxt 项目，包含应用结构、nuxt.config.ts 和 package.json",
      "当前文件夹中的生产服务器包",
      "一个发布到 npm 的 Vue 组件库"
    ],
    "correctIndex": 1,
    "explanation": "nuxi init 会脚手架生成一个新的 Nuxt 应用。它生成约定好的目录结构和依赖清单，而不是已构建的产物。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\n// app/composables/usePrice.ts\nexport function usePrice(amount) {\n  return computed(() => \"$\" + amount.value.toFixed(2))\n}\n\n// app/pages/cart.vue\nconst formatted = usePrice(total)\n```\n\n为什么 cart.vue 无需导入 usePrice 或 computed？",
    "options": [
      "因为 Nuxt 将项目中的每个文件都打包进一个全局作用域",
      "因为在 Nuxt 组件中导入总是错误",
      "因为 Nuxt 会自动导入 app/composables 中的组合式函数和 Vue 响应性辅助函数",
      "因为 cart.vue 从周围的 HTML 模板继承它们"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 会扫描 app/composables 中以 use 为前缀的导出并自动导入。computed 等 Vue 辅助函数也会被自动导入，因此这里无需显式导入。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_REGION=eu-west\n\n// nuxt.config.ts（节选）\nruntimeConfig: { public: { region: \"local\" } }\n```\n\n运行时 useRuntimeConfig().public.region 返回什么？",
    "options": [
      "\"eu-west\"，因为环境变量会覆盖所配置的默认值",
      "\"local\"，因为配置文件的值总胜过 .env",
      "undefined，因为 region 只在文本文件中设置",
      "字符串 \"NUXT_PUBLIC_REGION\"，因为变量名会成为值"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_ 前缀映射到 runtimeConfig.public.region。服务器启动时，环境值会覆盖 nuxt.config 中声明的默认值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\n// app/components/Badge.vue\n<script setup lang=\"ts\">\ndefineProps<{ label: string; tone?: \"info\" | \"warn\" }>()\n</script>\n```\n\n这种 TypeScript 形式对 label 属性有什么好处？",
    "options": [
      "它使该组件只在服务器端渲染",
      "它消除了对模板部分的需求",
      "它会自动将该属性存放在 runtimeConfig 中",
      "编辑器和类型检查器会标记传入非字符串 label 的调用方"
    ],
    "correctIndex": 3,
    "explanation": "带类型的 defineProps 声明会在开发时检查属性类型。传入数字或省略必填的 label 会在运行时之前被报告。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<template>\n  <DevOnly>\n    <p>Build diagnostics v9</p>\n  </DevOnly>\n  <h1>Status</h1>\n</template>\n```\n\n生产构建中诊断段落会发生什么？",
    "options": [
      "它会向每位访客渲染，并带有说明为 dev 的字幕",
      "它会被完全省略，不出现在渲染结果中",
      "它仅在预渲染期间在服务器端渲染",
      "它仍在 HTML 中，只是被 CSS 隐藏"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly 仅在开发环境渲染其插槽。诊断文本被省略在生产输出之外，而标题仍正常渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false,\n  routeRules: { \"/reports/**\": { ssr: true } }\n})\n```\n\n访客打开 /reports/monthly。该页面最初如何渲染？",
    "options": [
      "完全在浏览器中渲染，如同其他每条路由",
      "渲染为 nuxi generate 生成的静态文件",
      "由服务器生成第一份 HTML 响应，因为该路由规则为它启用了 SSR",
      "会返回错误，因为 ssr 无法按路由不同"
    ],
    "correctIndex": 2,
    "explanation": "routeRules 可按路径覆盖渲染方式。即使全局 ssr: false，reports 规则也会为匹配的路由重新启用 SSR。",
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
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ Math.random() }}</p></template>\n```\n\n服务器 HTML 显示一个数字，浏览器随后显示另一个数字。这一问题叫什么？",
    "options": [
      "注水不匹配（hydration mismatch），因为服务器与客户端的首次渲染不同",
      "载荷提取失败，因为没有写出 JSON 文件",
      "Nitro 预设错误，因为该路由未被预渲染",
      "懒组件失败，因为模板使用了 Math"
    ],
    "correctIndex": 0,
    "explanation": "注水期望客户端的首次渲染与服务器 HTML 一致。在渲染时调用 Math.random() 会在两端产生不同的值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: \"static\" } })\n```\n\n在有 SPA 回退的静态主机上，用户刷新 /checkout/payment。什么使该 URL 得以加载？",
    "options": [
      "Nitro 在刷新时服务端渲染 /checkout/payment",
      "一个名为 checkout/payment.html 的预渲染 HTML 文件",
      "布局组件生成缺失的路由",
      "主机提供 SPA 外壳，然后由客户端路由器解析路径"
    ],
    "correctIndex": 3,
    "explanation": "SPA 模式下只有一个外壳文档。静态主机回退会为该深层链接返回它，然后 Vue Router 在浏览器中处理该路由。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/pricing\"] } }\n})\n```\n\nnuxi build 之后，/pricing 的请求如何提供服务？",
    "options": [
      "由构建时生成的静态 HTML 文件提供服务，而其他路由保持动态",
      "每次请求时都重新运行定价页面的代码",
      "从浏览器 localStorage 提供服务，因为预渲染页面缓存在那里",
      "返回 404，因为预渲染仅适用于 nuxi generate"
    ],
    "correctIndex": 0,
    "explanation": "将某条路由列入 prerender 会在普通构建中提前渲染它。未列出的路由仍由服务器按需渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"static\" }\n})\n```\n\n使用该预设时，nuxi build 生成什么？",
    "options": [
      "一个长期运行的 Node 服务器入口",
      "包含数据库迁移的 Docker 镜像",
      "需要环境密钥来渲染页面的服务器",
      ".output/public 中的静态输出，可由静态主机直接提供服务"
    ],
    "correctIndex": 3,
    "explanation": "静态预设会将应用打包用于静态托管。运行时不存在服务器进程，因此页面和载荷以文件形式输出。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\n// server/routes/sitemap.xml.ts\nexport default defineEventHandler(() => {\n  return \"<urlset></urlset>\"\n})\n```\n\n该处理器响应哪个 URL？",
    "options": [
      "/sitemap.xml，因为 server/routes 将处理器挂载在根路径",
      "/api/sitemap.xml，因为每个服务器文件都位于 /api 下",
      "/routes/sitemap.xml，因为文件夹名成为前缀",
      "无 URL，因为 routes 文件必须返回 Vue 组件"
    ],
    "correctIndex": 0,
    "explanation": "server/routes 中的文件会从根路径按其路径挂载。因此 sitemap.xml.ts 提供 /sitemap.xml，不同于 server/api 中的文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\n// server/api/tick.get.ts\nexport default defineCachedEventHandler(() => ({ tick: Date.now() }), { maxAge: 10 })\n```\n\n两个请求相隔 3 秒到达。第二个请求收到什么？",
    "options": [
      "为该请求新计算的时间戳",
      "报错，因为缓存处理器不能调用两次",
      "响应体为空，因为缓存正在预热",
      "相同的 tick 值，在 10 秒窗口内从缓存提供"
    ],
    "correctIndex": 3,
    "explanation": "defineCachedEventHandler 会将处理器的结果缓存 maxAge 秒。在该窗口内的第二个请求会复用已存储的响应。",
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
    "question": "```\n// 已启用载荷提取的预渲染页面 /guide 和 /guide/next\n```\n\n用户从 /guide 点击链接到 /guide/next。客户端通常获取什么作为下一页数据？",
    "options": [
      "服务器上 /guide/next 的完整重新渲染",
      "/guide/next 的载荷 JSON，而不必重复相同的数据抓取",
      "再次获取完整的 JavaScript 包",
      "获取不到，因为预渲染页面无法客户端导航"
    ],
    "correctIndex": 1,
    "explanation": "载荷提取会在构建时写出按路由划分的载荷数据。客户端导航会加载该载荷，而不必重新运行相同的服务端抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\n// app/pages/shop/[[category]].vue\nconst route = useRoute()\n```\n\n访客打开不带尾随段的 /shop。route.params.category 是什么？",
    "options": [
      "字符串 \"shop\"",
      "包含 \"shop\" 的数组",
      "undefined，因为双括号段是可选的",
      "缺少时抛错的必填字符串"
    ],
    "correctIndex": 2,
    "explanation": "双重括号使动态段成为可选。同一页面可匹配无分类的 /shop，也可匹配带分类的 /shop/books。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\n// app/pages/login.vue\ndefinePageMeta({ layout: \"bare\" })\n\n// 存在一个无头部的 app/layouts/bare.vue 外壳\n```\n\n什么包裹了登录页内容？",
    "options": [
      "bare 布局，因为 definePageMeta 按名称选择它",
      "默认布局，因为页面元布局会被忽略",
      "根本没有布局，因为 bare 不是保留字",
      "错误页面，因为登录页没有头部"
    ],
    "correctIndex": 0,
    "explanation": "布局页面元的值会按名称从 app/layouts 中选择一个文件。Nuxt 通过 NuxtLayout 将该布局渲染在页面周围。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\n// app/pages/editor.vue\n<template>\n  <button @click=\"open = true\">Edit</button>\n  <LazyRichEditor v-if=\"open\" />\n</template>\n```\n\nRichEditor 分块何时下载？",
    "options": [
      "仅在 nuxi build 期间，运行时从不下载",
      "作为初始包的一部分，为每位访客下载",
      "仅当服务器渲染编辑器页面时下载",
      "当 open 变为 true 且懒组件首次渲染时下载"
    ],
    "correctIndex": 3,
    "explanation": "Lazy 前缀将组件转为异步包装器。其代码在组件真正渲染时获取，而非一开始就为所有访客下载。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\n// app/composables/useViewport.ts\nexport function useViewport() {\n  const width = ref(0)\n  return { width }\n}\n\n// app/pages/gallery.vue\nconst { width } = useViewport()\n```\n\n为什么 gallery.vue 无需导入 useViewport 就能编译？",
    "options": [
      "因为组合式函数文件被复制到每个页面文件中",
      "因为 Nuxt 按 use 前缀的命名自动导入 app/composables 的导出",
      "因为 gallery.vue 与组合式函数在同一文件夹",
      "因为服务器在请求时将该函数注入模板"
    ],
    "correctIndex": 1,
    "explanation": "app/composables 中的文件会被扫描用于自动导入。在页面中按名称调用 useViewport 无需手动导入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\n// app/plugins/01.theme.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { themeName: \"ocean\" } }\n})\n\n// app/pages/index.vue\nconst theme = useNuxtApp().$themeName\n```\n\n设置完成后 theme 是什么？",
    "options": [
      "\"default\"，因为 provide 的值在页面中被忽略",
      "undefined，因为插件不能提供字符串",
      "\"ocean\"，因为插件在 Nuxt 应用实例上提供了它",
      "一个函数，因为 provide 总是将值包装在插件对象中"
    ],
    "correctIndex": 2,
    "explanation": "名为 themeName 的 provide 条目会成为应用实例上的 $themeName。插件运行后，useNuxtApp() 可在页面和组件中读取它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/image\"]\n})\n```\n\n注册该模块为应用提供了什么？",
    "options": [
      "NuxtImg 及相关图片组件，支持基于提供器的优化",
      "用于存放上传照片的数据库 ORM",
      "仅自动深色模式图片主题",
      "pages 目录的替代品"
    ],
    "correctIndex": 0,
    "explanation": "将 @nuxt/image 列入 modules 会加载其组件和配置。模板随后可使用带响应式尺寸和提供器的 NuxtImg。",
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
    "question": "```\n// app/middleware/admin.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!isAdmin()) return navigateTo(\"/denied\")\n})\n\n// app/pages/dashboard.vue\ndefinePageMeta({ middleware: \"admin\" })\n```\n\n非管理员导航到 /dashboard 时会发生什么？",
    "options": [
      "页面渲染，中间件记录为警告",
      "Nuxt 抛出构建错误，因为 admin.ts 从未被引用",
      "/dashboard 的服务端路由被删除",
      "admin 中间件运行，并将导航重定向到 /denied"
    ],
    "correctIndex": 3,
    "explanation": "app/middleware 中的命名中间件会在页面在 definePageMeta 中列出它时运行。从中返回 navigateTo 会重定向待处理的导航。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\n// app/pages/billing.vue\n<script setup>\nif (!hasActivePlan()) {\n  showError({ statusCode: 402, statusMessage: \"Payment required\" })\n}\n</script>\n```\n\n没有有效套餐的用户会看到什么？",
    "options": [
      "计费页面，标题为空",
      "携带 402 状态的 Nuxt 错误页面，而非计费页面",
      "仅含 statusMessage 的 JSON 响应体",
      "空白白页，因为 setup 提前返回"
    ],
    "correctIndex": 1,
    "explanation": "showError 专供应用代码（如页面和组件）使用。它将控制权交给附带给定状态详情的错误页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\n访客打开 /docs/guide/install。route.params.slug 是什么？",
    "options": [
      "\"guide/install\"，一个普通字符串",
      "含 guide 和 install 键的对象",
      "[\"guide\", \"install\"]，剩余路径段组成的数组",
      "undefined，因为通配段会移除参数"
    ],
    "correctIndex": 2,
    "explanation": "通配段会将每个剩余段收集为数组。因此访问 /docs/guide/install 会得到 guide 和 install 条目。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\n// app/components/ProfileCard.vue\nconst { data } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n\n// app/pages/profile.vue\nconst { data: sameProfile } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n```\n\n两次以相同 key 的调用之间共享什么？",
    "options": [
      "key profile-42 的一个缓存异步结果，而非两个独立抓取",
      "完全相同的 Vue 组件实例",
      "为所有后续请求复用的单个 HTTP 连接",
      "什么都不共享，因为 key 只是日志标签"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData 按 key 缓存和去重。两次以相同稳定 key 的调用共享存储在载荷状态中的已抓取结果。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\n// app/pages/search.vue\nconst term = ref(\"shoes\")\nconst { data } = await useFetch(() => `/api/items?q=${term.value}`)\n```\n\n无监听者的赋值将 term.value 设为 \"hats\" 后，默认会发生什么？",
    "options": [
      "useFetch 重新抓取，因为该响应式 URL 函数默认是被监听的来源",
      "在浏览器中页面组件重新挂载之前，不会有任何反应",
      "请求仅重发到服务端路由，永不经过 useFetch 缓存",
      "Nuxt 抛错，因为抓取 URL 必须是普通字符串字面量"
    ],
    "correctIndex": 0,
    "explanation": "useFetch 会监听响应式 URL 来源。更改 term 会为 hats 查询触发新请求，无需重新挂载页面。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\n// app/pages/catalogue.vue\nconst page = ref(1)\nconst { data } = await useFetch(\"/api/products\", { query: computed(() => ({ page: page.value })) })\n```\n\npage.value 变为 2 后，跟随的请求是什么？",
    "options": [
      "无请求，因为 query 选项仅在初始服务端渲染时读取",
      "请求 /api/products?page=2，因为 computed 查询是响应式的",
      "请求 /api/products/2，因为 query page 被转换为路径段",
      "表单 POST，因为 page 的变化像表单字段一样提交"
    ],
    "correctIndex": 1,
    "explanation": "将 computed 传为 query 可保持其响应性。useFetch 会监听它，并在值变化时以 page=2 重新抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "composables"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\n// server/api/feedback.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  if (!body.email?.includes(\"@\")) throw createError({ statusCode: 400, statusMessage: \"Bad email\" })\n  return { ok: true }\n})\n\n// 页面以 JSON 提交 { email: \"no-at-sign\" }。响应是什么？\n```",
    "options": [
      "200 并带 { ok: true }，因为服务端处理器信任已提交的 JSON",
      "200 并回显 email，因为校验仅在浏览器中进行",
      "400 并带 statusMessage \"Bad email\"，因为处理器在返回成功之前进行了校验",
      "405，因为 Nuxt 的 POST 处理器无法读取 JSON 请求体"
    ],
    "correctIndex": 2,
    "explanation": "处理器读取 JSON 请求体并在响应前检查 email。无效输入会被拒绝，并返回所创建的 400 错误，而非成功响应体。",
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
    "question": "```\n// app/pages/pricing.vue\nuseSeoMeta({\n  title: 'Pricing plans',\n  description: 'Team and solo plans',\n  ogTitle: 'Pricing plans'\n})\n```\n\n该页面渲染文档的 head 中会出现什么？",
    "options": [
      "只有 <title> 标签，因为 description 和 ogTitle 需要手动的 useHead link 条目",
      "一个包含 SEO 对象的 JSON 脚本，供爬虫解析",
      "仅存放在 runtimeConfig 中直到部署的元标签",
      "与这些值匹配的标题、meta 描述和 Open Graph 标题标签"
    ],
    "correctIndex": 3,
    "explanation": "useSeoMeta 会将其字段翻译为标题和元标签，包括 og:title。这些值会被渲染到该页面的 head 中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\n\n开发者运行开发服务器并打开项目。这一设置提供什么？",
    "options": [
      "开发环境中的 Nuxt DevTools 集成，用于查看路由、载荷和模块",
      "线上部署页面上的生产分析",
      "服务端路由的第二个生产路由器",
      "从配置文件自动生成 Vue 组件"
    ],
    "correctIndex": 0,
    "explanation": "在开发环境启用 devtools 会暴露 DevTools 面板。它有助于查看运行中的应用，但不是生产分析服务。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\n// tests/counter.spec.ts\nimport { mountSuspended } from \"@nuxt/test-utils/runtime\"\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.find(\"button\").trigger(\"click\")\nexpect(wrapper.text()).toContain(\"1\")\n```\n\n为什么这里使用 mountSuspended 而不是普通 Vue 挂载？",
    "options": [
      "它跳过运行 setup 代码，使测试更快",
      "它在带有 Nuxt 和 Vue Suspense 支持的情况下挂载，使 Nuxt 应用上下文中的异步 setup 可行",
      "它仅挂载服务端路由，从不挂载组件",
      "它以 Nuxt 断言替换断言库"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 组件可能依赖异步 setup 和 Nuxt 应用上下文。测试工具中的 mountSuspended 会进行这样的设置，不同于裸 Vue 挂载。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"],\n  fonts: { families: [{ name: \"Inter\", provider: \"google\" }] }\n})\n```\n\n访问使用 Inter 的页面时，对字体文件会怎样？",
    "options": [
      "在运行时从字体提供商下载 Inter，并附带回退为其提供服务",
      "将字体复制到每个 Vue 组件模板中",
      "在没有提供商的情况下，自动将 Inter 自托管为一个服务端路由",
      "什么都不做，因为字体族仅影响 TypeScript 类型"
    ],
    "correctIndex": 0,
    "explanation": "字体模块会通过所配置的提供商解析指定的字体族。使用 Inter 的页面会获得字体 CSS 和文件，加载时带回退。",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ css: [\"~/assets/base.css\", \"~/assets/theme.css\"] })\n\n// app/components/Card.vue 有 <style scoped>.card { border: 0 }</style>\n```\n\n.card 样式在哪里生效？",
    "options": [
      "应用于任何页面中任何带 class card 的元素",
      "仅应用于服务器，因为作用域样式仅在构建时有效",
      "应用于 _nuxt 载荷文件，而非渲染标记",
      "仅应用于 Card 组件标记，而两份 css 条目按顺序全应用全局生效"
    ],
    "correctIndex": 3,
    "explanation": "全局 css 条目按所列顺序在每个页面加载。作用域样式会被重写，使其仅匹配属于 Card 的元素。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\n// app/pages/about.vue（i18n 设置，语言 en 和 fr）\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n\nsetLocale('fr') 旨在达到什么用户可见效果？\n```",
    "options": [
      "将当前语言切换为法语，使翻译字符串和路由反映 fr",
      "仅翻译页面文件中的源代码标识符",
      "更改服务器的操作语言，使所有未来的访客受益",
      "以法语字形重新加载字体"
    ],
    "correctIndex": 0,
    "explanation": "setLocale 会更改当前的 i18n 语言上下文。使用翻译的组件随后会为该访客渲染法语字符串。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\n// server/api/orders.get.ts\nexport default defineEventHandler(async () => {\n  return { total: 42 } satisfies { total: number }\n})\n\n// 有类型的客户端\nconst data = await useFetch<{ total: number }>('/api/orders')\n```\n\n泛型 `<{ total: number }>` 为客户端代码提供什么？",
    "options": [
      "它在运行时校验服务器响应并重写错误的类型",
      "TypeScript 知道 data.value 有一个数值的 total 属性",
      "它会自动将 /api/orders 注册为带类型的服务端路由",
      "它将 JSON 响应转换为 Vue 组件 prop"
    ],
    "correctIndex": 1,
    "explanation": "该泛型是对抓取结果的编译时类型断言。编辑器和类型检查随后会将 data.value.total 视为数值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly><div ref=\"mapEl\">Leaflet map</div></ClientOnly>\n</template>\n```\n\nLeaflet 库在导入时触碰 window。为什么这里 ClientOnly 有用？",
    "options": [
      "它使 Leaflet 从 CDN 加载得更快",
      "它将地图标记渲染两次，每端一次",
      "它阻止仅浏览器代码在服务端渲染期间运行，避免 window 错误",
      "它将 div 转换为服务端路由处理器"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly 会跳过在服务器上渲染其插槽。因此访问 window 的仅浏览器库只会在客户端注水后运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/admin/**\": { ssr: false } }\n})\n```\n\n首次访问 /admin/users 时如何渲染？",
    "options": [
      "由 Nitro 在构建时预渲染 /admin/users",
      "渲染为附带完整注水数据的服务端页面",
      "通过返回 Vue 模板 HTML 的 server/api 处理器",
      "由于该路由规则禁用了 ssr，渲染为客户端页面"
    ],
    "correctIndex": 3,
    "explanation": "该路由规则会关闭 admin 路径的 SSR。浏览器在加载客户端包后渲染这些路由。",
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
    "question": "```\n// server/routes/robots.txt.ts\nexport default defineEventHandler(() => {\n  return 'User-agent: *\\nAllow: /'\n})\n```\n\nGET /robots.txt 会收到什么？",
    "options": [
      "该纯文本响应体，因为 server/routes 将处理器挂载在根路径",
      "标题为 robots.txt 的 Vue 页面",
      "重定向到 /api/robots.txt",
      "返回 404，因为文本文件不能是服务端路由"
    ],
    "correctIndex": 0,
    "explanation": "server/routes 中的处理器会从根路径按文件名路径提供服务。返回字符串会使 GET /robots.txt 得到该文本响应体。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\n// server/api/version.ts\nexport default defineCachedEventHandler(() => ({ v: \"1.4\" }), { maxAge: 60, swr: true })\n```\n\n一个请求在 t=30s 到达，另一个在过期开始后的 t=61s。swr 在 t=61s 旨在做什么？",
    "options": [
      "阻塞每个请求，直到处理器被手动重启",
      "立即提供缓存的 v: \"1.4\" 响应，同时在后台重新验证",
      "删除该路由，直到下一次部署",
      "缓存预热期间返回空响应体，永无回退"
    ],
    "correctIndex": 1,
    "explanation": "启用 swr 后，过期缓存响应会被提供，同时后台刷新在运行。请求不会因 maxAge 过后等待重新生成而被阻塞。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-api"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ experimental: { payloadExtraction: true } })\n\n// 页面 /a 和 /b 已预渲染。在浏览器中从 /a 点击到 /b 将会……\n```",
    "options": [
      "总是整页重载并服务端渲染 /b",
      "路由前再次获取完整的客户端包",
      "加载 /b 的已提取载荷，而不在服务器上重新运行其数据抓取",
      "失败，因为载荷提取禁用了客户端导航"
    ],
    "correctIndex": 2,
    "explanation": "载荷提取会在构建时写出按路由划分的载荷 JSON。客户端导航可加载该载荷，而不必重新运行相同的抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\ndefinePageMeta({ layout: false })\n\n// 存在 app/layouts/default.vue\n```\n\n什么包裹了结算页面？",
    "options": [
      "default.vue，因为存在默认布局时 layout:false 会被忽略",
      "仅 app.vue，因为禁用布局也会移除应用外壳",
      "根据 checkout 单词推断出的 bare 布局",
      "无布局组件，因为 layout:false 使该页面退出布局"
    ],
    "correctIndex": 3,
    "explanation": "在页面元中将 layout 设为 false 会跳过该页面的 NuxtLayout 包裹。其他页面在未退出时仍使用 default.vue。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\n// app/middleware/require-user.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!useCookie('session').value) return navigateTo('/login')\n})\n\n// app/pages/account.vue\ndefinePageMeta({ middleware: ['require-user'] })\n```\n\n匿名访客导航到 /account 时会发生什么？",
    "options": [
      "中间件返回登录重定向，因此 /account 不会对他们完成渲染",
      "账户页面渲染，并记录控制台警告",
      "登录页面在 /account 内渲染，URL 不变",
      "Nuxt 对匿名用户删除该账户路由"
    ],
    "correctIndex": 0,
    "explanation": "命名中间件在路由完成导航之前运行。返回 navigateTo 会改为将匿名访客重定向到 /login。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\n// app/pages/feed.vue\nconst { data } = await useAsyncData('feed', () => $fetch('/api/feed'), {\n  transform: (raw) => raw.items.map((i) => i.title)\n})\n```\n\n抓取完成后 data.value 是什么？",
    "options": [
      "包含 items 的原始服务器对象",
      "transform 生成的项目标题字符串数组",
      "transform 函数本身",
      "undefined，因为 transform 仅在服务器上运行"
    ],
    "correctIndex": 1,
    "explanation": "transform 选项会在存储前映射原始响应。因此 data 保存的是标题数组，而非原始 items 对象。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\n// app/components/CounterA.vue 和 CounterB.vue 都调用：\nconst count = useState(\"shared-count\", () => 0)\n```\n\nCounterA 使 count 增加。CounterB 显示什么？",
    "options": [
      "自己独立的 0，因为每个组件都得到一个副本",
      "构建错误，因为 useState 的 key 必须每组件唯一",
      "已增加的共享值，因为两次 useState 调用引用同一带 key 状态",
      "永久的服务端渲染 0，因为客户端增量被忽略"
    ],
    "correctIndex": 2,
    "explanation": "useState 在应用状态内按 key 去重。共享 key 的组件共享一个响应式值，因此 B 能看到 A 的增量。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\n// server/api/signup.post.ts\nexport default defineEventHandler(async (event) => {\n  const { age } = await readBody(event)\n  if (typeof age !== 'number' || age < 18) {\n    throw createError({ statusCode: 422, statusMessage: 'Adults only' })\n  }\n  return { created: true }\n})\n```\n\nPOST { age: 15 } 会收到什么？",
    "options": [
      "201 Created，因为处理器无论如何都返回 created true",
      "200 并带 { created: true }，因为 age 仅在浏览器中检查",
      "重定向到由 createError 生成的仅成人页面",
      "422 \"Adults only\"，因为处理器在创建任何内容前拒绝了未成年输入"
    ],
    "correctIndex": 3,
    "explanation": "处理器在采取行动前在服务器上校验 age。15 岁的提交未通过校验，得到 422 错误响应。",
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
    "question": "```\n// app/pages/hero.vue\n<template><NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" /></template>\n```\n\n在视网膜显示器上，浏览器对 densities=\"1x 2x\" 能做什么？",
    "options": [
      "选择 800px 图片的 2x 尺寸变体，使其保持清晰",
      "下载两个变体并上下叠加显示",
      "因为视网膜仅使用 CSS 而跳过图片加载",
      "请求八份副本，因为 densities 将宽乘高"
    ],
    "correctIndex": 0,
    "explanation": "densities 会以 1x 和 2x 生成 srcset 变体。视网膜浏览器会选择 2x 变体，在相同 CSS 尺寸下更清晰。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\n// app/plugins/auth.ts\nexport default defineNuxtPlugin(() => ({ provide: { authUser: \"marta\" } }))\n\n// app/pages/home.vue\nconst user = useNuxtApp().$authUser\n```\n\n页面中 user 是什么？",
    "options": [
      "undefined，因为 provide 仅在服务端处理器中有效",
      "\"marta\"，由 auth 插件在 Nuxt 应用实例上提供",
      "必须当作函数调用的插件对象",
      "字符串 \"auth\"，取自插件文件名"
    ],
    "correctIndex": 1,
    "explanation": "provide 条目 authUser 会作为 $authUser 暴露在应用实例上。插件运行后，页面通过 useNuxtApp 读取它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\n// modules/greeting/index.ts\nexport default defineNuxtModule({\n  meta: { name: \"greeting\" },\n  setup() { /* 注册一个组件 */ }\n})\n\n// nuxt.config.ts modules: [\"~/modules/greeting\"]\n```\n\n开发服务器启动时会发生什么？",
    "options": [
      "该模块文件被视为 /modules/greeting 的页面路由",
      "Nuxt 会忽略非来自 npm 的本地模块",
      "setup() 在 Nuxt 设置期间运行，并向应用注册其贡献",
      "greeting 模块成为 css 数组中的 CSS 文件"
    ],
    "correctIndex": 2,
    "explanation": "列出的模块会被 Nuxt 加载，其 setup 钩子会运行。本地模块可以像已发布模块一样注册组件、导入或插件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  setCookie(event, 'session', body.token, { httpOnly: true, path: '/' })\n  return { ok: true }\n})\n```\n\n登录后，浏览器 JavaScript 从 document.cookie 中关于 session 会看到什么？",
    "options": [
      "token 值，因为 httpOnly 使 cookie 对脚本可读",
      "token 以及其他每个 cookie 值的解密结果",
      "脚本可用 SSL 标志解密的加密 token",
      "无 session 值，因为 httpOnly 对客户端 JavaScript 隐藏了它，但浏览器仍会发送它"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly 会使该 cookie 不出现在 document.cookie 中。浏览器仍会将其附在请求上，但脚本无法直接读取 token。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\n// app/error.vue\nconst err = useError()\n// 模板按钮：\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\n\n致命错误之后，点击该按钮会做什么？",
    "options": [
      "以新的状态码重新加载相同的错误页面",
      "从路由器中删除导致错误的路由",
      "清除错误状态并导航到 /，重启正常渲染",
      "将错误对象作为表单提交发送到服务器"
    ],
    "correctIndex": 2,
    "explanation": "clearError 会重置 Nuxt 错误状态。附带 redirect 选项时，它还会导航，使应用从首页开始正常渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "当某个值必须在不同部署间变化时，app.config.ts 的角色与 runtimeConfig 有何不同？",
    "options": [
      "app.config 持有用构建时读取的、通过 useAppConfig 读取的应用设置，而 runtimeConfig 的值可通过环境变量按部署覆盖，无需重新构建",
      "app.config 的值被加密，而 runtimeConfig 的值被编译进 CSS",
      "runtimeConfig 只能在服务器上读取，而 app.config 仅在 CSS 文件中可用",
      "两者只是同一对象的可互换名称，都不影响构建"
    ],
    "correctIndex": 0,
    "explanation": "app.config.ts 提供应用级设置，例如随构建解析并通过 useAppConfig 读取的主题值。runtimeConfig 专为随部署变化而设计，因此环境变量可在启动时覆盖它们，无需重新构建。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "插件设置 enforce: 'pre'。相对于其他应用插件，该声明保证了什么？",
    "options": [
      "它仅在服务器上运行，从不在浏览器中运行",
      "无论其文件名如何，它都先于未声明 pre 的插件运行",
      "它在其后运行于每个插件之后，并替换它们提供的值",
      "它在构建时而非应用实例创建时执行"
    ],
    "correctIndex": 1,
    "explanation": "enforce: 'pre' 会把插件置于插件阶段靠前的位置。数字文件名前缀在同一强制组内对插件排序，因此 pre 插件可先准备后续插件所依赖的服务。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "项目扩展了一个提供 app/pages/help.vue 的层，项目自己也定义了 app/pages/help.vue。使用哪个页面？",
    "options": [
      "Nuxt 将两个模板合并为一个页面组件",
      "继承的层页面胜出，因为层在项目之后解析",
      "项目页面被使用，因为使用方的项目层优先于继承层",
      "Nuxt 因重复页面路径含糊而使构建失败"
    ],
    "correctIndex": 2,
    "explanation": "层会向项目贡献文件，但顶层项目优先级最高。项目中相同路径的文件会遮蔽继承的层文件，而不是与之合并。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "为什么 Nuxt 要求项目在 nuxt.config 中设置 compatibilityDate？",
    "options": [
      "它选择项目从哪个 npm 仓库安装包",
      "它记录域名证书签发的日期",
      "它使每个依赖都在该日期自动更新",
      "它固定框架行为默认值的集合，使后续升级不会静默更改应用的构建或渲染方式"
    ],
    "correctIndex": 3,
    "explanation": "compatibilityDate 会告知 Nuxt 应用哪些兼容性默认值。固定它使项目可在准备好时有意采用较新的破坏性默认值，而不是通过常规升级被动得到它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "在 nuxt.config 中，routeRules 将 '/guides/**' 以 308 状态重定向到 '/docs/**'。访问 /guides/intro 时会发生什么？",
    "options": [
      "Nuxt 响应重定向到 /docs/intro，如 308 要求那样保留请求方法",
      "旧 URL 会带着 docs 页面内容渲染，不发出任何重定向响应",
      "Nuxt 返回 404，因为 routeRules 无法匹配通配路径",
      "该访问被代理到名为 docs 的外部主机"
    ],
    "correctIndex": 0,
    "explanation": "routeRules 重定向会将匹配路径重写为其目标，并以所配置的状态码响应。308 是永久重定向，保留方法和请求体，不同于临时性的 307。",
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
    "question": "放在 server/middleware 中的文件，其确定性特征是什么？",
    "options": [
      "它在浏览器中于每个 Vue 组件挂载前运行",
      "它在路由和 API 处理器之前的服务器请求上运行，因此可添加响应头、上下文数据或提前拒绝请求",
      "它仅在响应完整发送给客户端之后运行",
      "它在构建时转换页面模板"
    ],
    "correctIndex": 1,
    "explanation": "服务端中间件位于每个 Nitro 请求的最前方。其处理器与后续处理器共享同一事件对象，因此适合日志记录、响应头和提前拒绝。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "在 SSR 应用中，defineNitroPlugin 的生命周期与应用插件有何不同？",
    "options": [
      "Nitro 插件按浏览器标签页运行，而应用插件在服务器启动时运行一次",
      "两类插件都恰好按每个客户端请求运行一次",
      "Nitro 插件在服务器进程启动时运行一次，而应用插件运行于为每次服务器请求创建的应用实例中",
      "Nitro 插件被编译进 CSS，没有运行时生命周期"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 插件挂钩长生命周期的服务器进程，并注册启动时行为。应用插件对每个通用应用实例执行——服务器上每次请求是一个新的实例，浏览器中亦有一个。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "某项偏好必须在页面重载后保留，并在下一次请求的 SSR 时可读。哪种存储比单靠 useState 更合适？",
    "options": [
      "页面组件中的普通模块级变量",
      "在 nuxt.config 中设置的 CSS 自定义属性",
      "在首次 SSR 渲染时读取的 localStorage",
      "基于 cookie 的值，例如 useCookie，因为浏览器会在每次请求时发送它，Nuxt 可在服务器上读写它"
    ],
    "correctIndex": 3,
    "explanation": "useState 是内存中的通用状态，因此重载会从头开始。useCookie 会将值保存在 cookie 中，浏览器会回送它，使服务器和客户端都能读取同一偏好。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "cookie 上的 sameSite: 'lax' 大体允许什么？",
    "options": [
      "该 cookie 永不发送到任何服务器，包括同站请求",
      "该 cookie 会在同站请求和跨站顶级 GET 导航时发送，但通常不会在跨站 POST 请求时发送",
      "该 cookie 在每个跨站请求时都会发送，不论方法",
      "标签页聚焦时该 cookie 的值会被剥除"
    ],
    "correctIndex": 1,
    "explanation": "lax 是中间立场：同站请求总是携带该 cookie，来自另一站点的顶级 GET 导航也可能携带，而跨站 POST 一般不会。它能降低 CSRF 暴露，但本身不是完整防御。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "页面在 SSR 时直接在其模板中渲染 Math.random()。预期客户端结果会是什么？",
    "options": [
      "服务器 HTML 与首次客户端渲染不同，导致注水不匹配，客户端会重新渲染该内容",
      "Nuxt 静默接受差异，并永远保留服务器值",
      "随机值会在客户端以完全相同的值重新生成",
      "整个应用的 SSR 会被自动禁用"
    ],
    "correctIndex": 0,
    "explanation": "注水期望首次客户端渲染与服务器 HTML 一致。新生成的随机值会破坏这种一致，因此 Vue 会报告不匹配，并在客户端重新渲染受影响的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "启用载荷提取后，使用数据抓取的预渲染页面会额外输出哪些文件？",
    "options": [
      "server/api 中每个源文件的副本",
      "每条预渲染路由的打印样式表",
      "独立的载荷 JSON 文件，客户端在导航时可加载它们，而不必把每份载荷都内嵌在 HTML 中",
      "包含已抓取行的数据库转储"
    ],
    "correctIndex": 2,
    "explanation": "载荷提取会把预渲染页面的序列化数据写成独立文件。客户端导航可仅抓取所需载荷，而不必每页重新解析一遍大型内联脚本。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "在 nitro.prerender 选项中，failOnError: true 在生产构建中改变了什么？",
    "options": [
      "预渲染页面在构建完成后被删除",
      "错误会被转换为到错误页面的重定向",
      "预渲染器对每条失败的路由重试三次",
      "当预渲染路由抛出错误时构建失败，而不是带着缺失或损坏的页面完成构建"
    ],
    "correctIndex": 3,
    "explanation": "没有 failOnError 时，损坏的路由可能作为不完整的以成功构建混入产物。启用它会将预渲染错误变成构建失败，使问题在部署前被发现。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "如果提供了回退插槽，在 ClientOnly 包装器等待客户端挂载时渲染的是什么？",
    "options": [
      "在服务器上渲染的被包裹内容，并伴有警告",
      "回退内容，它会在组件于浏览器中挂载后被被包裹内容替换",
      "什么都不渲染，提供回退插槽是错误",
      "app/error.vue 中定义的错误页面"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly 会跳过其内容的服务端渲染。在客户端挂载前若提供了回退插槽便显示它，随后换入真实内容。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "如何让 useRuntimeConfig().public.siteName 获得超出从所配置默认值推断的精确字符串类型？",
    "options": [
      "在每个组件中将每次访问都强制转为 any",
      "将 siteName 移入 CSS 变量",
      "在声明文件中扩充 Nuxt 运行时配置模式类型，使公共值对 TypeScript 已知",
      "在 tsconfig.json 中禁用严格模式"
    ],
    "correctIndex": 2,
    "explanation": "对 Nuxt 模式接口的 TypeScript 扩充使项目可声明其运行时配置的形状。编辑器和类型检查于是知道 siteName 存在且为字符串，即使推断不完整处亦然。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "团队将共享的格式化辅助函数放在 app/utils/format/ 中。什么配置能像组合式函数那样将它们注册为自动导入？",
    "options": [
      "将它们添加到 nuxt.config 的 css 数组",
      "在 routeRules 中列出该目录",
      "将它们移入 public/，使其作为资源提供服务",
      "在 nuxt.config 的 imports.dirs 中列出该目录，使 Nuxt 扫描并自动导入其导出"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 默认自动导入已知目录，imports.dirs 会将该扫描扩展到自定义文件夹。已注册目录的导出随后无需显式导入语句即可使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "组合式函数在 SSR 页面的设置时读取 window.innerWidth。什么会损坏？",
    "options": [
      "服务端渲染期间 window 为 undefined，因此仅浏览器访问必须推迟到挂载时或加以防护",
      "Nuxt 会在服务器上以客户端宽度自动补齐 window",
      "innerWidth 在服务器上可通过 useRuntimeConfig 获得",
      "该页面在构建时成为静态文件"
    ],
    "correctIndex": 0,
    "explanation": "通用代码先在服务器上运行，那里不存在 window 这类浏览器全局量。需要 window 的组合式函数应在挂载后读取，或置于客户端防护之后。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Nuxt 的全局路由中间件何时运行？",
    "options": [
      "仅在首次加载之后的客户端导航时",
      "在初始导航以及后来的客户端导航时运行，除非它有意为首次加载退出",
      "仅在生产构建期间运行",
      "仅当页面组件手动调用它时运行"
    ],
    "correctIndex": 1,
    "explanation": "全局中间件会守护包括首次在内的每次路由变化，这使它适合鉴权检查。若中间件应跳过注水，它可检查 Nuxt 应用上下文并提前返回。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "布局在 SSR 时抛出带 fatal: true 的 createError。用户最终去哪里？",
    "options": [
      "该布局被跳过，裸页面无框架地渲染",
      "Nuxt 重试一次请求，然后渲染页面",
      "错误被记录，并发送空的 200 响应",
      "Nuxt 渲染应用级错误页面（若已定义则用 app/error.vue），而非正常布局和页面"
    ],
    "correctIndex": 3,
    "explanation": "致命错误会中止整个应用树（包括布局）的正常渲染。Nuxt 回退到顶层错误页面，使失败的表现保持一致。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "为什么在页面设置时定义 title 和 meta，优于在用户交互后挂载的组件中添加？",
    "options": [
      "后挂载的组件根本不能使用 useHead",
      "设置时注册的 head 条目会包含在初始 SSR HTML 中，而后挂载的条目在爬虫和首次绘制已看到页面之后才到达",
      "后添加的元标签会被浏览器自动删除",
      "useHead 仅能在服务端中间件中工作"
    ],
    "correctIndex": 1,
    "explanation": "在设置时注册的 head 条目会被序列化进服务端渲染的 HTML。交互后添加的条目会错过第一次响应，因此爬虫和早期绘制看到的是没有它们的页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "在 Nuxt DevTools 中，Modules 标签页帮助开发者验证什么？",
    "options": [
      "node_modules 中存在哪些 npm 漏洞",
      "上一次构建中哪些页面被预渲染",
      "加载了哪些模块，以及每个模块为当前应用解析了何种配置",
      "生产环境上周哪些路由返回了 500"
    ],
    "correctIndex": 2,
    "explanation": "Modules 视图列出运行中应用里处于活动状态的模块及其解析后的选项。这使配置错误或缺失的模块无需通读整个配置链即可发现。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "@nuxt/test-utils 中的 mockNuxtImport 让单元测试能对自动导入的组合式函数做什么？",
    "options": [
      "替换其实现为测试替身，因为该模拟被提升并注册到 Nuxt 测试环境中",
      "在测试运行前删除该组合式函数文件",
      "在真实的生产服务器中运行该组合式函数",
      "为该组合式函数生成 TypeScript 类型"
    ],
    "correctIndex": 0,
    "explanation": "mockNuxtImport 会为自动导入的辅助函数注册工厂模拟，使测试可替代受控行为。由于自动导入在转换时被重写，该模拟必须像其他测试模拟一样提升。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "为 Nuxt 构建选择 vercel 或 netlify 这样的零配置预设主要提供什么？",
    "options": [
      "项目的免费托管额度",
      "自动购买自定义域名",
      "没有服务器输出的纯浏览器构建",
      "适配该平台的构建输出，使部署无需手写服务器适配器"
    ],
    "correctIndex": 3,
    "explanation": "Nitro 预设会为目标平台塑造构建输出，包括其服务器less 或边缘运行时的约定。零配置预设表示输出已是平台期望的形式。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "在 @nuxt/fonts 中，为什么 font-display: swap 可能导致回退文本的可见闪烁？",
    "options": [
      "Swap 会把字体下载两次并推迟首次绘制",
      "Swap 立即显示回退文本，待网页字体到达时将其替换，以短暂的样式变化换取更快的文本可读性",
      "Swap 会禁用字体，直到重载为止",
      "Swap 会迫使浏览器永久使用等宽回退字体"
    ],
    "correctIndex": 1,
    "explanation": "font-display: swap 优先保证文本可读而非最终排版一致。回退会立即显示，并在网页字体到达时替换为它，这可能短暂改变布局。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "何时 NuxtPicture 会比 NuxtImg 更合适？",
    "options": [
      "当图片根本不应被优化时",
      "当只存在一个固定尺寸的位图时",
      "当需要美术指导（art direction）时，因为 NuxtPicture 可通过 picture 来源按视口条件提供不同的裁剪或图片",
      "当图片从 server/api 处理器引用时"
    ],
    "correctIndex": 2,
    "explanation": "NuxtImg 渲染单个响应式图片元素。NuxtPicture 会输出带多个来源的 picture 元素，因此可向窄、宽视口提供不同的裁剪。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "在 nuxt.config 中注册的全局样式表以 .scss 结尾，但其 Sass 特性无法编译。典型的基于 Vite 的 Nuxt 设置中缺少什么？",
    "options": [
      "必须安装 Sass 预处理器包，使 Vite 能处理 .scss 文件",
      "必须将该文件移入 server/assets",
      "将该文件加入 routeRules 即可启用 Sass",
      "必须改为从插件导入该样式表"
    ],
    "correctIndex": 0,
    "explanation": "存在 sass 包时，Vite 会将 .scss 的处理委托给它。若没有该依赖，即使 Nuxt 将文件包含在 css 数组中，它也不会被当作 Sass 处理。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Nuxt 4 中应用代码默认位置与 Nuxt 3 项目根目录相比有何变化？",
    "options": [
      "所有应用代码仍位于仓库根目录，app/ 仅用于资源",
      "默认源码目录是 app/，而 server/ 和 public/ 仍位于项目顶层",
      "页面、组件和组合式函数都必须放在 server/ 内",
      "Nuxt 4 要求每个文件改为存放在 src/ 下"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 默认将 srcDir 设为 app/，因此页面、布局、组件和组合式函数放在那里。Nitro 的 server/ 和静态资源的 public/ 仍在项目根目录。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "runtimeConfig.public.api 含嵌套的 baseUrl 值哪个环境变量在运行时覆盖它？",
    "options": [
      "名称带点的 NUXT_PUBLIC_API.BUEL_URL",
      "PUBLIC_API_BASEURL",
      "仅 NUXT_API_BASEURL，因为嵌套键无法覆盖",
      "NUXT_PUBLIC_API_BASEURL，由 NUXT_ 前缀后大写的嵌套 runtimeConfig 路径组成"
    ],
    "correctIndex": 3,
    "explanation": "环境覆盖镜像运行时配置路径：NUXT_ 前缀后是 PUBLIC，再是每个嵌套键的大写形式，以下划线连接。因此不同部署可在不重新构建的情况下更改嵌套公开值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "为什么在 CI 中单独的类型检查任务前运行 nuxi prepare？",
    "options": [
      "它将生产服务器构建到 .output",
      "它安装 Sass 和 PostCSS 包",
      "它生成项目 tsconfig 所扩展的 .nuxt 类型和 tsconfig，使类型检查无需启动开发服务器也能解析 Nuxt 类型",
      "它会预渲染 routeRules 中的每条路由"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare 会生成 .nuxt 文件夹，包括其他文件所扩展的 tsconfig 和类型声明。CI 的类型检查步骤需要这些生成文件先存在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "用 DevOnly 包裹调试 UI 与在组件中检查 import.meta.dev 有何不同？",
    "options": [
      "DevOnly 会从生产渲染和输出中移除其子树，而手写的标志仍须由每个使用它的组件来管理",
      "DevOnly 只是在开发浏览器中应用的一种视觉样式",
      "import.meta.dev 检查在生产服务器上运行以记录错误",
      "两者的表述完全相同，因为 Nuxt 会自动以一者替换另一者"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly 是 Nuxt 在构建时理解的内置防护，因此被包裹内容会从生产中排除。手动标志会把同一决策散布在各组件中，且易在嵌套子组件中遗漏。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "为面向公众的营销页面设置 ssr: false 的主要 SEO 权衡是什么？",
    "options": [
      "初始 HTML 主要是一个应用外壳，因此有意义的内容只在 JavaScript 执行后才出现",
      "搜索引擎收到的是已渲染全部内容的静态 HTML 文件",
      "元标签在每条路由上重复",
      "该页面无法再部署到 CDN"
    ],
    "correctIndex": 0,
    "explanation": "禁用 SSR 时服务器发送的是外壳，浏览器构建页面。依赖第一次响应的爬虫看到的内容很少，这会削弱公开页面的索引和社交分享预览。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "何时对 await useAsyncData 阻塞页面渲染比懒变体更可取？",
    "options": [
      "每当数据仅在交互后的分析图表中使用时",
      "当渲染在任何情况下都不能等待任何请求时",
      "当处理器应仅在浏览器中运行时",
      "当所抓取的数据必须出现在第一次 HTML 中，用于 SEO、分享预览或首次绘制时"
    ],
    "correctIndex": 3,
    "explanation": "在 setup 中等待通用抓取会使渲染停滞到数据解析完，于是服务器 HTML 已包含它。懒变体会先渲染再稍后填入数据，适合次要内容。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "在索引页上使用 definePageMeta({ alias: \"/home\" }) 实现什么？",
    "options": [
      "它将 /home 重定向到 / 并改变可见 URL",
      "它禁用索引路由，并以 /home 替换它",
      "它注册 /home 为别名路径，无重定向地渲染同一页面组件",
      "它在 app/pages 中创建该页面文件的第二个副本"
    ],
    "correctIndex": 2,
    "explanation": "别名是另一条指向同一页面记录的路由路径。地址栏保持 /home，且替代写法无需额外页面文件或重定向规则。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "根组件渲染 <NuxtLayout name=\"bare\">，而页面在 definePageMeta 中设置 layout: \"docs\"。哪个布局胜出？",
    "options": [
      "NuxtLayout 上的显式 name 属性胜出，因为它覆盖页面元所选择的布局",
      "页面元布局胜出，因为页面元总是高于模板属性",
      "都不会胜出，因为混用两种机制是错误",
      "默认布局胜出，因为两个选择器一起被忽略"
    ],
    "correctIndex": 0,
    "explanation": "NuxtLayout 在给定 name 属性时据其选择布局。仅在组件未明确命名时，页面元才提供布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "为什么 app/error.vue 应避免复用可能导致故障的默认布局？",
    "options": [
      "Nuxt 禁止错误页面包含任何标记",
      "布局在错误页面内总是渲染两次",
      "错误页面被自动渲染在布局之内",
      "错误页面替换整个应用树且不带布局，因此有意嵌套可疑布局可能重现故障"
    ],
    "correctIndex": 3,
    "explanation": "致命错误会显示顶层错误组件，而非正常布局和页面。保持该模板自包含可避免再次进入刚刚失败的代码路径。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "在 app/pages/ferries/[id].vue 中，访客打开 /ferries/07。route.params.id 的类型和值是什么？",
    "options": [
      "数字 7，因为动态段被解析为整数",
      "undefined，因为前导零会使该段无效",
      "含字符串 \"07\" 的数组",
      "字符串 \"07\"，因为路由参数总是字符串，如需数值须由页面自行解析"
    ],
    "correctIndex": 3,
    "explanation": "Vue Router 会将捕获的段暴露为字符串。需要数值标识符的代码应自行转换字符串，而不要假定路由器已做了强制转换。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "已有载荷值时，调用 useAsyncData 返回的 refresh 函数会做什么？",
    "options": [
      "删除该路由并导航到同一页面",
      "仅在首次抓取完成之前有效",
      "重新执行处理器并更新数据和状态 ref，即便有缓存值可用亦然",
      "将当前值写入 cookie 以便重载时使用"
    ],
    "correctIndex": 2,
    "explanation": "refresh 有意绕过缓存结果，再次运行抓取函数。它是强制获取新数据的明确方式，适用于变更之后或底层来源已变化之时。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "useFetch 的 onRequest 和 onResponse 选项用于什么？",
    "options": [
      "它们注册在请求前后运行的回调，从而可在结果存储前添加请求头和检查响应",
      "它们仅在生产构建期间运行",
      "它们在 SSR 期间替换页面组件",
      "它们是服务端和客户端输出文件夹的名称"
    ],
    "correctIndex": 0,
    "explanation": "onRequest 在分发前运行，可调整请求头或查询值。onResponse 在响应到达时运行，先于 transform 与赋值，因此可集中检查状态或响应头。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "同一服务器进程处理两个并发 SSR 请求时，为什么 useState 不会在它们之间泄漏值？",
    "options": [
      "useState 值被存放在所有访客共享的 cookie 中",
      "每个请求都得到自己的 Nuxt 应用和载荷实例，因此为一个请求创建的状态对另一个不可见",
      "Nuxt 在请求之间将全部状态序列化到磁盘",
      "第二个请求到达时 useState 的 key 会被删除"
    ],
    "correctIndex": 1,
    "explanation": "通用渲染会为每次请求创建新的应用实例。useState 会在该实例及其载荷上注册值，使并发请求彼此隔离。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "安装 @pinia/nuxt 后，SSR 期间创建的状态库状态如何到达浏览器？",
    "options": [
      "浏览器在加载时重跑每个状态库动作",
      "服务器将状态写入 localStorage",
      "Pinia 状态库被转换为 CSS 自定义属性",
      "该模块将状态库状态序列化进载荷，使客户端状态库以服务器值重新注水"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Pinia 集成会像其他通用状态一样通过载荷传输状态库状态。客户端据该快照对其状态库进行注水，而非在挂载时重新抓取一切。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "对于 server/api/boats/[id].get.ts，哪些辅助函数读取 id 段和 ?units=km 查询值？",
    "options": [
      "用 readBody 读取 id，用 getHeader 读取 units",
      "两个值都用 getCookie 读取",
      "用 getRouterParam(event, \"id\") 读取段，用 getQuery(event) 读取查询字符串",
      "useRoute().params 在 Nitro 处理器内无需 event 也可工作"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 处理器接收 H3 事件对象。动态文件名的段是路由参数，而查询字符串单独用 getQuery 解析。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "哪个 Nitro 辅助函数可向多值响应头添加另一个值，而不替换已设置的值？",
    "options": [
      "setResponseStatus",
      "appendHeader",
      "getRouterParam",
      "readBody"
    ],
    "correctIndex": 1,
    "explanation": "appendHeader 会在已有值旁添加新值，这正是 Set-Cookie 或带多条目的 Cache-Control 等响应头所需的。再次设置同一响应头会替换先前的值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "在 Nitro 处理器中，使用带 Zod 模式的 readValidatedBody 与手动 readBody 再加 typeof 检查相比，增加了什么？",
    "options": [
      "它会为缺少的字段渲染 Vue 表单",
      "它将请求体存入 useState 供客户端使用",
      "它跳过解析并返回原始数据流",
      "它按模式解析并校验请求体，在处理器用无效数据继续之前产生校验错误的请求失败"
    ],
    "correctIndex": 3,
    "explanation": "经校验的请求体辅助函数会将解析、模式检查和一致的 400 式失败合为一步。处理器随后可使用已满足模式的数据，而无需手动逐字段复查。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "用 $fetch 提交 FormData 对象时，为什么调用方不应手动设置 Content-Type 响应头？",
    "options": [
      "$fetch 会拒绝任何附加了响应头的请求体",
      "FormData 请求体只能由原生表单元素发送",
      "运行时必须生成包含边界参数的 multipart Content-Type，手动设置会遗漏或损坏该参数",
      "服务器处理器无法读取由 $fetch 发送的 multipart 请求体"
    ],
    "correctIndex": 2,
    "explanation": "multipart 请求需要与请求体分隔符匹配的边界。抓取实现会一同创建该边界和响应头，手动覆盖 Content-Type 会破坏服务器端的解析。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "useHead 中形如 '%s | Ferry Tales' 的 titleTemplate 对于标题为 'Timetables' 的页面会生成什么？",
    "options": [
      "文档标题 \"Timetables | Ferry Tales\"",
      "原样包含 %s 文本的字面标题",
      "两个标题元素，每段一个",
      "没有标题，因为模板会禁用页面标题"
    ],
    "correctIndex": 0,
    "explanation": "titleTemplate 会通过替换其占位符来包裹页面标题。各页面仍提供简短标题，而模板一致地添加共享的站点后缀。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "开发者怀疑导航后数据过期。在 Nuxt DevTools 中哪个视图可查看当前路由的序列化载荷键？",
    "options": [
      "Modules 标签页的配置列表",
      "Payload 视图，显示 Nuxt 为注水和导航所序列化的数据",
      "服务端路由文件列表",
      "CSS 源顺序面板"
    ],
    "correctIndex": 1,
    "explanation": "载荷中按抓取它的组合式函数为键存放异步数据。检查这些键可显示导航是复用了缓存条目还是抓取了新条目。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "@nuxt/test-utils 的 registerEndpoint 让单元测试能做什么？",
    "options": [
      "向生产环境部署新的 API 路由",
      "从处理器生成 OpenAPI 模式",
      "在 SSR 期间替换页面组件",
      "模拟一个服务端端点，使受测代码无需真实 Nitro 服务器即可收到受控响应"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint 会在测试 Nuxt 环境中为某个 URL 安装假处理器。组件和组合式函数随后可针对确定性的响应演练其抓取逻辑。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "@nuxtjs/i18n 中的 useSwitchLocalePath 返回什么？",
    "options": [
      "当前路由名称的翻译文本",
      "立即更改当前语言的 Promise",
      "当前路由在另一语言下的本地化路径，适合作为链接 href",
      "会话所用 cookie 名称的列表"
    ],
    "correctIndex": 2,
    "explanation": "useSwitchLocalePath 会构建当前页面在所选语言下的 URL，而不导航。将它渲染为链接 href 可让浏览器以普通导航完成切换。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "为什么要在服务器上记录详细错误，同时在 createError 中把内部失败映射为通用 statusMessage？",
    "options": [
      "通用消息会展示给每位访客，因此堆栈跟踪和查询文本等内部细节会留在服务器端，而不泄漏给客户端",
      "createError 会自动删除失败的数据库行",
      "详细消息会使 HTTP 状态码变大",
      "记录日志会阻止 Nuxt 发送任何响应"
    ],
    "correctIndex": 0,
    "explanation": "statusMessage 是客户端可见错误响应的一部分。保持其通用并在服务器端记录细节，可向用户提供安全消息，同时保留服务器日志中的可诊断性。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "在生产构建中，NuxtLink 对可见的应用内链接执行什么预取？",
    "options": [
      "立即将该页面 HTML 上传到服务器",
      "预取目标路由资源，使后续点击导航更快",
      "禁用目标路由的 JavaScript",
      "将目标页面隐藏地渲染在当前页面内"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLink 会监视进入视口的链接，并预加载路由载荷和懒分块。后续点击因此等待更少地显示目标。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "尽管有 SEO 代价，何时 ssr: false 的 SPA 模式是合理选择？",
    "options": [
      "依赖搜索引擎索引的公开博客",
      "其唯一价值在于社交媒体预览卡的页面",
      "由 CDN 提供服务的预渲染着陆页",
      "内部需鉴权的仪表盘，其内容是私有的，爬虫反正看不到"
    ],
    "correctIndex": 3,
    "explanation": "SPA 模式以服务端渲染的首份 HTML 换取更简单的纯客户端部署。在登录墙之后、每个视图反正都需要 JavaScript 和鉴权时，SEO 损失通常无关紧要。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\n// layers/base/pages/help.vue 渲染 <h1>Base help</h1>\n// app/pages/help.vue 渲染 <h1>Project help</h1>\n```\n\n访客打开 /help。渲染哪个标题？",
    "options": [
      "Base help，因为继承层总是胜过项目",
      "报错，因为同一页面路径存在两份",
      "Project help，因为使用方的项目层优先于从层继承的文件",
      "两个标题合并为一个页面"
    ],
    "correctIndex": 2,
    "explanation": "层提供默认文件，但顶层项目会遮蔽相同路径上的层文件。因此项目页面会替代基础层页面，提供 /help。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { '/old-pricing': { redirect: { to: '/pricing', statusCode: 301 } } }\n})\n```\n\n浏览器请求 GET /old-pricing。它收到什么响应？",
    "options": [
      "301 重定向到 /pricing",
      "200 状态的定价页 HTML，并保留旧 URL",
      "404，因为 routeRules 仅适用于预渲染路由",
      "描述该重定向的 server/api JSON 响应体"
    ],
    "correctIndex": 0,
    "explanation": "routeRules 重定向会在页面渲染前由服务器应答。状态码 301 使其成为到目标路径的永久重定向。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-config",
      "dynamic-routes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASEURL=https://ferries.example\n\n// nuxt.config.ts（节选）\nruntimeConfig: { public: { api: { baseUrl: '/local' } } }\n```\n\n运行时 useRuntimeConfig().public.api.baseUrl 返回什么？",
    "options": [
      "\"/local\"，因为嵌套值忽略环境变量",
      "undefined，因为变量名与嵌套键不匹配",
      "\"ferries.example\"，无协议部分",
      "\"https://ferries.example\"，因为 NUXT_PUBLIC_API_BASEURL 覆盖映射到 public.api.baseUrl"
    ],
    "correctIndex": 3,
    "explanation": "每个嵌套运行时配置键在 NUXT_ 前缀后都成为大写下划线段。因此 PUBLIC_API_BASEURL 会按部署覆盖 public.api.baseUrl。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\n// server/api/session.post.ts 用 sameSite: 'lax' 设置 cookie。\n// 然后一个跨站表单向 /api/session POST（附带凭据）。\n```\n\n该跨站 POST 上，处理器从会话 cookie 中读到什么？",
    "options": [
      "会话值，因为 lax 会在每个跨站请求发送 cookie",
      "无会话值，因为 lax cookie 通常不会在跨站 POST 请求时发送",
      "必须用 SSL 标志解密的加密副本",
      "浏览器中存储的每个 cookie 值"
    ],
    "correctIndex": 1,
    "explanation": "lax cookie 会随同站请求和跨站顶级 GET 导航发送，但跨站 POST 通常没有它们。因此处理器在该请求上看不到这类 cookie。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({ brand: { name: 'Ferry Tales' } })\n\n// app/pages/index.vue\nconst brand = useAppConfig().brand.name\n```\n\n页面中 brand 是什么？",
    "options": [
      "undefined，因为 app.config 只能在 CSS 中使用",
      "\"Ferry Tales\"，仅当某环境变量在运行时覆盖它时",
      "\"Ferry Tales\"，通过 useAppConfig 从构建时应用配置读取",
      "从 /api 获取品牌名的函数"
    ],
    "correctIndex": 2,
    "explanation": "app.config.ts 定义随构建解析的应用级设置。useAppConfig 会将合并后的值暴露给服务器和客户端上的组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly>\n    <MapWidget />\n    <template #fallback><p>Loading map...</p></template>\n  </ClientOnly>\n</template>\n```\n\n该部分的初始 SSR HTML 包含什么？",
    "options": [
      "回退文本 \"Loading map...\"，在客户端挂载后被 MapWidget 替换",
      "服务器端完整渲染的 MapWidget 标记",
      "注水错误，因为不支持回退插槽",
      "仅一个注释，标示地图本应在的位置"
    ],
    "correctIndex": 0,
    "explanation": "ClientOnly 不在服务器上渲染其默认插槽。回退插槽会在 SSR HTML 中填补该位置，直到浏览器挂载真实组件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\n// app/pages/index.vue\n<script setup>\ndefinePageMeta({ alias: '/welcome' })\n</script>\n```\n\n访客导航到 /welcome。会发生什么？",
    "options": [
      "Nuxt 返回 301 重定向到 /",
      "Nuxt 返回 404，因为不存在 welcome.vue 文件",
      "构建时为该页生成第二个副本",
      "索引页在 /welcome 渲染且无重定向，因为别名注册了同一页面的备用路径"
    ],
    "correctIndex": 3,
    "explanation": "页面别名为同一路由记录添加额外路径。/welcome 会渲染索引组件，而浏览器 URL 保持 /welcome。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template><NuxtLayout name=\"bare\"><NuxtPage /></NuxtLayout></template>\n\n// app/pages/docs.vue\ndefinePageMeta({ layout: 'docs' })\n```\n\n哪个布局包裹 docs 页面？",
    "options": [
      "docs 布局，因为页面元总是胜出",
      "bare 布局，因为 NuxtLayout 上的显式 name 属性覆盖页面元的选择",
      "两个布局都不使用，因为组合两种选择器是错误",
      "默认布局，因为两个选择器互相抵消"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout 在提供 name 属性时使用它。仅在组件未明确命名布局时，页面元才会选择布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data, refresh } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n\n// 管理员通过 POST /api/times 编辑时刻后，一个按钮调用 refresh()\n```\n\n点击该按钮时 data 会怎样？",
    "options": [
      "无变化，因为 refresh 仅在首次请求之前有效",
      "data 被清除并保持为空，直到整页重载",
      "处理器再次运行，data 以编辑后的时刻更新",
      "页在浏览器中导航到 /api/times"
    ],
    "correctIndex": 2,
    "explanation": "refresh 不论缓存载荷如何都会重新执行异步处理器。变更之后调用它会以新鲜响应替换 data。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\n// app/pages/account.vue\nconst { data } = await useFetch('/api/account', {\n  onResponse({ response }) {\n    if (response.status === 401) navigateTo('/login')\n  }\n})\n```\n\nAPI 回答 401。会发生什么？",
    "options": [
      "onResponse 钩子将浏览器送往 /login",
      "401 被静默吞没，data 保持先前值",
      "Nuxt 以空购物车徽标渲染账户页",
      "服务器因收到未处理状态而重启"
    ],
    "correctIndex": 0,
    "explanation": "onResponse 在响应到达后、结果存储前运行。因此其导航会接管失败的账户请求。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\n// app/pages/visit.vue\nconst visits = useState('visits', () => 0)\nvisits.value++\n<template><p>Visits this request: {{ visits }}</p></template>\n```\n\n两个全新的独立 SSR 请求到达。每个响应显示什么数字？",
    "options": [
      "第一个显示 1，第二个显示 2，因为 useState 在服务器进程中持久存在",
      "都显示 0，因为增量在 SSR 时被丢弃",
      "都显示随机数，因为状态按组件初始化",
      "各显示 1，因为每个 SSR 请求都得到自己的应用和载荷实例"
    ],
    "correctIndex": 3,
    "explanation": "useState 存在于按请求划分的 Nuxt 实例和载荷上。新的请求会重新初始化它，因此增量再次以 1 结束，而不是跨访客累积。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\n// 已安装 @pinia/nuxt。某状态库动作在 SSR 时运行，并将 cart.count 设为 3。\n// 某组件在注水后读取 useCartStore().count。\n```\n\n客户端组件读到什么值？",
    "options": [
      "0，因为 Pinia 状态从不传输到客户端",
      "3，因为该模块将状态库状态序列化进载荷，客户端状态库据其注水",
      "undefined，除非该组件自行重新获取购物车",
      "随机值，因为每个状态库实例都会分化"
    ],
    "correctIndex": 1,
    "explanation": "Pinia Nuxt 模块会将状态库状态包含在通用载荷中。浏览器状态库从该快照重新注水，与服务端渲染的计数一致。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\n// server/api/boats/[id].get.ts\nexport default defineEventHandler((event) => {\n  return { id: getRouterParam(event, 'id'), units: getQuery(event).units }\n})\n```\n\n客户端请求 GET /api/boats/07?units=km。返回什么 JSON？",
    "options": [
      "{ \"id\": 7, \"units\": \"km\" }，id 为数值",
      "{ \"id\": \"07\" }，查询被忽略",
      "{ \"id\": \"07\", \"units\": \"km\" }，两个值均为字符串",
      "{ \"id\": \"km\", \"units\": \"07\" }，两值互换"
    ],
    "correctIndex": 2,
    "explanation": "路由参数和查询值都是字符串。getRouterParam 读取 [id] 段，getQuery 从查询字符串解析 units。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\n// server/api/regions.get.ts\nexport default defineEventHandler((event) => {\n  appendHeader(event, 'X-Region', 'eu')\n  appendHeader(event, 'X-Region', 'us')\n  return { ok: true }\n})\n```\n\n响应头中 X-Region 包含什么？",
    "options": [
      "eu 和 us 两个值，因为 appendHeader 添加而不替换",
      "仅 us，因为第二次调用替换了第一次",
      "仅 eu，因为第一次调用锁住了该响应头",
      "无 X-Region 响应头，因为 appendHeader 是请求辅助函数"
    ],
    "correctIndex": 0,
    "explanation": "appendHeader 会把新值加在已有值旁，而不是覆盖它们。因此这类自定义区域列表等多值响应头会完整到达客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\n// server/api/bookings.post.ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// 处理器随后调用 readValidatedBody(event, schema)\n// 然后才创建预订\n```\n\nPOST { \"email\": \"not-an-email\", \"seats\": 2 } 到达。会发生什么？",
    "options": [
      "创建了预订，并存下了无效的 email",
      "处理器收到原始字符串，需自行解析 JSON",
      "Nuxt 带着错误查询参数将浏览器重定向到预订页面",
      "校验失败，返回错误响应，且预订永不创建"
    ],
    "correctIndex": 3,
    "explanation": "readValidatedBody 会在处理器继续前按模式检查已解析请求体。无效 email 未通过校验，因此其后的创建代码不会被执行。",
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
    "question": "```\n// app/pages/upload.vue\nconst formData = new FormData()\nformData.append('ticket', fileInput.files[0])\nawait $fetch('/api/tickets', { method: 'POST', body: formData })\n\n// server/api/tickets.post.ts 读取 multipart 表单数据\n```\n\n服务器收到什么？",
    "options": [
      "空的请求体，因为 $fetch 无法发送文件",
      "multipart 请求体，含票据文件字段，其边界由抓取运行时生成",
      "文件字节的 JSON 字符串，因为 FormData 被序列化为 JSON",
      "仅文件名，因为 $fetch 会剥除文件内容"
    ],
    "correctIndex": 1,
    "explanation": "传递 FormData 请求体会让抓取实现序列化各字段，并生成匹配的 multipart Content-Type。Nitro 处理器随后可从解析后的部分读取文件字段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\n// app/pages/timetables.vue\nuseHead({ title: 'Timetables', titleTemplate: '%s | Ferry Tales' })\n```\n\n浏览器标签页显示什么文档标题？",
    "options": [
      "\"%s | Ferry Tales\"，占位符可见",
      "无标题元素，因为模板抑制了页面标题",
      "\"Timetables | Ferry Tales\"",
      "\"Timetables\" 后跟带模板的第二个标题元素"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate 会将页面标题代入其占位符。因此标签页显示页面标题后跟共享站点后缀。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n```\n\n开发者调试该页面时打开 Nuxt DevTools。哪个载荷键保存已抓取的时刻？",
    "options": [
      "\"ferry-times\"，即作为 useAsyncData 第一个参数传的稳定 key",
      "\"/api/times\"，因为载荷键是请求 URL",
      "\"data\"，因为每次抓取都存放在所返回的 ref 名下",
      "不存在任何键，因为载荷数据无法查看"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData 的第一个参数是服务器和客户端共享的载荷键。DevTools 会列出该键及其在当前路由的序列化值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\n// tests/ferries.spec.ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// 受测组件调用 useFetch('/api/ferries')\n```\n\n测试中该组件收到什么数据？",
    "options": [
      "连接错误，因为项目中不存在 server/api/ferries 处理器",
      "空数组，因为已注册端点不返回响应体",
      "通过网络获取的真实生产渡轮列表",
      "来自已注册存根端点的 [{ id: 1, name: \"MV Aurora\" }]"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint 会在测试环境中为该 URL 安装假处理器。抓取该 URL 的组件无需真实服务器即可收到存根响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\n// nuxt.config i18n: { locales: ['en', 'fr'], defaultLocale: 'en', strategy: 'prefix' }\n// 当前路由是 /en/about\nconst frPath = useSwitchLocalePath('fr')\n```\n\nfrPath 是什么？",
    "options": [
      "\"/about\"，因为切换语言会移除前缀",
      "\"/fr/about\"，即以 fr 前缀表达的同一路由",
      "单词 \"about\" 的法语译词",
      "立即导航到法语页面的 Promise"
    ],
    "correctIndex": 1,
    "explanation": "useSwitchLocalePath 会为另一语言构建当前路由路径并以字符串返回。使用 prefix 策略时，法语路径携带 /fr 前缀。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\n// server/api/times.get.ts\ntry { return await readTimesFromDb() }\ncatch (e) {\n  console.error(e)\n  throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' })\n}\n```\n\n数据库查询失败。客户端看到什么？",
    "options": [
      "完整的数据库错误，包括 SQL 文本",
      "空白的 200 响应，响应体为空",
      "500，消息为 \"Timetables unavailable\"，而细节留在服务器日志中",
      "重定向到错误页面组件的文件路径"
    ],
    "correctIndex": 2,
    "explanation": "createError 会将已配置的状态和通用消息发送给客户端。被捕获的异常记录在服务器上，而不暴露在响应中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\n// app/pages/index.vue（生产构建）\n<NuxtLink to=\"/pricing\">See pricing</NuxtLink>\n```\n\n链接滚动进入视野但无人点击。NuxtLink 做什么？",
    "options": [
      "预取定价路由资源，使后续点击导航更快",
      "将定价页隐藏地渲染在索引页内",
      "在链接被点击前禁用定价路由",
      "将索引 HTML 的副本上传到服务器"
    ],
    "correctIndex": 0,
    "explanation": "可见的 NuxtLink 会在生产中触发对目标路由的预取。定价分块和载荷在点击发生之前就已就绪。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false })\n\n// app/pages/admin.vue 是需鉴权的仪表盘\n```\n\n浏览器直接请求 /admin。第一次 HTML 响应包含什么？",
    "options": [
      "服务器完整渲染的管理仪表盘表格",
      "404，因为管理路由需要服务端渲染",
      "嵌入在 HTML 中的会话 cookie 值",
      "仅应用外壳，仪表盘在浏览器中 JavaScript 和鉴权运行后渲染"
    ],
    "correctIndex": 3,
    "explanation": "禁用 SSR 时 Nuxt 为每条路由提供外壳，由客户端构建视图。仪表盘仅在包加载且用户在浏览器中完成鉴权后才出现。",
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
    "question": "```\n// app/composables/useViewportWidth.ts\nexport function useViewportWidth() {\n  const width = ref(0)\n  onMounted(() => { width.value = window.innerWidth })\n  return width\n}\n```\n\n在 SSR 页面上使用时，width 何时首次持有真实视口宽度？",
    "options": [
      "在初始服务端渲染期间",
      "在浏览器挂载后，SSR 值保持为 0",
      "在构建时，当 Nuxt 测量部署机器屏幕时",
      "永不，因为组合式函数中无法使用 window"
    ],
    "correctIndex": 1,
    "explanation": "onMounted 回调仅在浏览器中运行，那里存在 window。SSR 保持初始的 0，客户端在挂载后更新该 ref。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\n// server/middleware/request-id.ts\nexport default defineEventHandler((event) => {\n  event.context.requestId = 'r-42'\n  appendHeader(event, 'X-Request-Id', 'r-42')\n})\n\n// server/api/echo.get.ts 返回 { id: event.context.requestId }\n```\n\nGET /api/echo 返回什么，并存在哪个响应头？",
    "options": [
      "{ \"id\": null }，且无 X-Request-Id 响应头",
      "{ \"id\": \"r-42\" }，但该响应头缺失，因为中间件后运行",
      "{ \"id\": \"r-42\" }，并带 X-Request-Id: r-42 响应头",
      "返回 404，因为服务端中间件不能与处理器共享状态"
    ],
    "correctIndex": 2,
    "explanation": "服务端中间件使用同一事件对象在 API 处理器之前运行。因此它存放在 event.context 中的值和所追加的响应头对处理器和客户端都可见。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\n// layers/base/nuxt.config.ts 将 app.head.title 设为 'Base App'\n// nuxt.config.ts（项目）设置 extends: ['./layers/base']，并将 app.head.title 设为 'Harbor App'\n```\n\n解析后的配置使用什么标题？",
    "options": [
      "\"Base App\"，因为扩展的层覆盖项目",
      "报错，因为标题在两个配置中都定义了",
      "两个标题以分隔符连接",
      "\"Harbor App\"，因为项目配置值胜过继承的层值"
    ],
    "correctIndex": 3,
    "explanation": "层配置提供默认，供使用方项目覆盖。项目中定义的 app.head.title 这类标量会替换继承的值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\n// modules/toast/index.ts\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n// 运行时插件提供 { toast }\n\n// app/pages/index.vue\nconst { $toast } = useNuxtApp()\n```\n\n页面中 $toast 是什么？",
    "options": [
      "模块所注册插件提供的 toast 辅助函数",
      "undefined，因为模块无法注册插件",
      "根据模块名生成的 CSS 类",
      "传给 defineNuxtModule 配置的模块选项对象"
    ],
    "correctIndex": 0,
    "explanation": "本地模块在 Nuxt 初始化时运行其 setup，并可用 addPlugin 注册运行时插件。所提供的值随后可像其他任何插件服务一样通过 useNuxtApp 使用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\n// app/pages/ferry.vue\n<NuxtPicture src=\"/ferry.jpg\" width=\"1200\" height=\"800\">\n  <source media=\"(max-width: 600px)\" srcset=\"/ferry-mobile.jpg\" />\n</NuxtPicture>\n```\n\n宽度为 390px 的手机视口加载该页面。选择哪个图片源？",
    "options": [
      "1200px 的桌面渡轮照片，因为宽度总是胜出",
      "/ferry-mobile.jpg，因为它的媒体条件匹配窄视口",
      "无图片，因为 NuxtPicture 不支持 picture 来源",
      "仅模糊占位符，直到用户点按该图片"
    ],
    "correctIndex": 1,
    "explanation": "NuxtPicture 会输出由浏览器评估其来源的 picture 元素。max-width 600px 的来源匹配 390px 视口，因而选择移动版图片。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nmodules: ['@nuxt/fonts']\n// app/assets/css/main.css\nbody { font-family: 'Inter', sans-serif; }\n```\n\n该设置下字体模块对 Inter 做什么？",
    "options": [
      "它将 font-family 声明替换为系统字体",
      "它在运行时从 HTML 中的公开 CDN 链接下载 Inter",
      "它自托管并优化 Inter 字体文件，使所声明的字体族解析到被提供的字体资源",
      "它使构建失败，因为 Inter 必须列在 routeRules 中"
    ],
    "correctIndex": 2,
    "explanation": "字体模块会解析应用使用的字体族，自托管文件并添加所生成的 font-face 规则。CSS 声明随后会加载优化后的 Inter 资源。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\n// nuxt.config.ts css: ['~/assets/scss/main.scss']（已安装 sass 包）\n// main.scss 含嵌套规则：.card { .title { color: navy; } }\n```\n\n卡片内标题在浏览器中收到什么 CSS？",
    "options": [
      "原始嵌套 SCSS 文本，未经编译直接发送",
      "无 CSS，因为 scss 文件不能全局注册",
      "仅 .card 规则，嵌套的规则被丢弃",
      "等价于 .card .title { color: navy; } 的扁平化规则"
    ],
    "correctIndex": 3,
    "explanation": "已安装 sass 包时 Vite 会通过 Sass 预处理器处理 .scss。嵌套会被编译消除，生成浏览器理解的扁平后代选择器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\n// nuxt.config.ts i18n: { lazy: true, langDir: 'locales', locales: ['en', 'fr'] }\n```\n\n用户从英语切换到法语。locales/fr.json 何时被加载？",
    "options": [
      "法语被激活时，因为懒加载按需获取法语消息",
      "仅在构建时，合并到每个页面 HTML 中",
      "永不，因为懒模式禁用了法语",
      "在每个输入字段的每次按键时"
    ],
    "correctIndex": 0,
    "explanation": "lazy: true 时 i18n 模块会在语言首次需要时才加载语言文件，而非一开始就打包全部消息。切换到法语会触发法语文件的获取。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { preset: 'vercel' }\n\n// 终端\nnpx nuxi build\n```\n\n该构建主要生成什么？",
    "options": [
      "单个静态 HTML 文件，无服务器函数",
      "适配 Vercel 平台的输出，包括 Nitro 处理器的服务器less 函数形式",
      "推送到仓库的 Docker 镜像",
      "dist 中仅有客户端包，无 .output 文件夹"
    ],
    "correctIndex": 1,
    "explanation": "vercel 预设会为该平台运行时塑造 Nitro 输出。处理器被打包为平台函数，预渲染资源则一同输出。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { failOnError: true, routes: ['/times'] } }\n// /times 在渲染时抛错\n\n// 终端\nnpx nuxi build\n```\n\n构建结果是什么？",
    "options": [
      "构建成功，/times 被静默跳过",
      "构建成功，带空的 /times.html 文件",
      "构建失败，因为预渲染路由在 failOnError 启用时出错",
      "Nuxt 以 200 状态将错误页作为 /times 提供服务"
    ],
    "correctIndex": 2,
    "explanation": "failOnError 会把预渲染失败提升为构建失败。CI 因此会停止，而不会部署含有损坏预渲染页面的构建。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\n// app/middleware/auth.global.ts 将未鉴权访客重定向到 /login\n// 尚无会话 cookie\n```\n\n浏览器向 /dashboard 发出第一次请求。会发生什么？",
    "options": [
      "仪表盘渲染，中间件在挂载后运行并报警告",
      "仪表盘 HTML 发出，随后被客户端重定向替换",
      "请求挂起，因为中间件无法在 SSR 期间运行",
      "访客在仪表盘页面渲染前被重定向到 /login"
    ],
    "correctIndex": 3,
    "explanation": "全局中间件亦守护初始导航，包括 SSR 请求。缺少会话时，它会在受保护的页面组件渲染前重定向。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\n// app/layouts/default.vue 在渲染时抛出致命的 createError\n// app/error.vue 渲染 <h1>Harbor went quiet</h1> 并带错误状态\n```\n\n访客看到什么？",
    "options": [
      "定制错误页的标题并带错误状态，而非损坏的布局和页面",
      "默认布局，docs 原本所在处为空页面区域",
      "整个页面为原始 JSON 错误对象",
      "静默渲染的首页，状态为 200"
    ],
    "correctIndex": 0,
    "explanation": "致命错误会以顶层错误组件替换整个应用渲染。展示的是定制 error.vue 的内容，而不是重试失败的布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\n// app/pages/region.vue\nconst region = useCookie('region', { default: () => 'eu' })\n```\n\n尚无 region cookie，且该页面在生产 HTTPS 上由服务器渲染。下列哪一项为真？",
    "options": [
      "region 在服务器上为 null，且该 cookie 永不被写入",
      "region 从默认值读到 \"eu\"，并在 SSR 响应上写入 region cookie",
      "SSR 失败，因为 useCookie 的默认值为仅客户端",
      "region 在 SSR 期间从 localStorage 读取值"
    ],
    "correctIndex": 1,
    "explanation": "useCookie 会在没有 cookie 到达时应用其默认值，并通过在响应上设置 cookie 持久保存该值。因此服务器和客户端对起始区域一致。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\n// app/components/TimesSummary.vue 和 app/pages/times.vue 都调用\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n// 处理器每次运行时都自增一个服务器端计数器\n```\n\n一次 SSR 页面加载中 /api/times 处理器运行多少次？",
    "options": [
      "两次，每调用 useAsyncData 的一个组件一次",
      "零次，因为载荷在构建时生成",
      "一次，因为两次调用共享同一载荷键并对抓取去重",
      "访客发送的每个 cookie 一次"
    ],
    "correctIndex": 2,
    "explanation": "带相同 key 的调用共享一条载荷条目。第二次调用会复用进行中或已完成的结果，而不是再发出一次请求。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "composables"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\n// app/pages/boats.vue\nconst { data } = await useFetch('/api/boats', {\n  pick: ['name'],\n  transform: (boats) => boats.map((b) => b.name.toUpperCase())\n})\n```\n\nAPI 返回 [{ name: 'aurora', seats: 40 }]。data 是什么？",
    "options": [
      "未变更的完整对象 { name: \"aurora\", seats: 40 }",
      "undefined，因为 pick 和 transform 互相抵消",
      "[40]，因为 pick 只保留数值字段",
      "[\"AURORA\"]，因为 transform 将所选名称列表映射为大写字符串"
    ],
    "correctIndex": 3,
    "explanation": "pick 会在 transform 运行前将响应收窄为列出的键。将这些名称映射为大写可得到字符串数组作为已存储数据。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\n// app/pages/boat.vue\ntry { await $fetch('/api/boats/missing') }\ncatch (e) { console.log(e.statusCode) }\n```\n\n处理器以 statusMessage 'No such boat' 回答 404。记录了什么？",
    "options": [
      "404，因为 $fetch 抛出了携带响应状态的 FetchError",
      "200，因为 $fetch 在每个 HTTP 状态都会解析",
      "undefined，因为 $fetch 的错误没有状态属性",
      "船舶名 \"missing\"，因为 URL 段成为了状态"
    ],
    "correctIndex": 0,
    "explanation": "$fetch 在 4xx 和 5xx 响应时会拒绝，并以暴露 statusCode 和服务器消息的错误对象拒绝。捕获块可据该状态分支。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\n// app/middleware/guest-guard.ts（全局）\nif (!loggedIn) return navigateTo('/login', { replace: true })\n```\n\n未登录访问 /account 被重定向。对浏览器历史会怎样？",
    "options": [
      "/account 条目保留，因此后退会回到防护点并循环",
      "重定向替换了当前历史条目，因此后退不会落到那个从未渲染的受护 URL 上",
      "整个标签页的历史被清空",
      "为 /login 打开新标签页"
    ],
    "correctIndex": 1,
    "explanation": "replace: true 会替换当前历史条目而不是压入新条目。那个被重定向走的受护 URL 不会留作后退返回的条目。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\n// app/pages/ferries/[id].vue\nconst next = computed(() => Number(useRoute().params.id) + 1)\n```\n\n访问 /ferries/07 时，next.value 求值为何？",
    "options": [
      "\"071\"，因为字符串拼接加上了数字",
      "NaN，因为路由参数无法转换",
      "8，因为 Number(\"07\") 是 7，computed 再加了 1",
      "undefined，因为两位数段没有 id"
    ],
    "correctIndex": 2,
    "explanation": "该参数以字符串 \"07\" 到达。用 Number 转换得到 7，因此 next 计算标识为数字 8。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\n// app/nuxt.d.ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { siteName: string }\n}\n\n// 某组件读取 useRuntimeConfig().public.siteName\n```\n\n该扩充改变了什么？",
    "options": [
      "它自声明在运行时创建 siteName 值",
      "它将 siteName 写入每个响应 cookie",
      "它将 siteName 从生产载荷中移除",
      "TypeScript 知道 siteName 是字符串，而运行时值仍来自配置或环境变量"
    ],
    "correctIndex": 3,
    "explanation": "模块扩充是供编辑器和类型检查器在编译时使用的声明。它不提供值；实际字符串仍来自 runtimeConfig 或其环境覆盖。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\n// nuxt.config.ts imports: { dirs: ['app/utils/format'] }\n// app/utils/format/price.ts 导出 function formatPrice(cents)\n\n// app/pages/cart.vue 在无导入语句情况下调用 formatPrice(1299)\n```\n\n会发生什么？",
    "options": [
      "formatPrice 通过对已注册目录的自动导入扫描解析，并返回格式化价格",
      "调用失败，因为工具函数必须总是显式导入",
      "Nuxt 将 formatPrice 视为路由并导航到它",
      "该函数仅在服务端处理器内可用"
    ],
    "correctIndex": 0,
    "explanation": "在 imports.dirs 中注册目录会使 Nuxt 像默认的组合式函数文件夹一样扫描其导出。购物车页面无需导入即可调用 formatPrice。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<DevOnly><DeepDebugPanel /></DevOnly>\n```\n\n该应用为生产构建。DeepDebugPanel 会怎样？",
    "options": [
      "它仅为已登录管理员渲染",
      "它不会在生产构建中渲染，也不会交付",
      "它在 SSR 服务器端渲染，但在浏览器中不渲染",
      "它抛错，因为 DevOnly 是仅开发语法"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly 会从生产输出中剥除其子树。用它包裹的调试面板永不会到达生产用户或已交付的包。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\n// .env\nNUXT_SESSION_SECRET=s3cret-value\n\n// server/api/session.get.ts 返回 { hasSecret: Boolean(useRuntimeConfig().sessionSecret) }\n\n// nuxt.config runtimeConfig 在顶层有 sessionSecret: ''\n```\n\n客户端从载荷中了解到关于该密钥的什么？",
    "options": [
      "完整密钥值，因为全部 runtimeConfig 都会被序列化",
      "截断为八个字符的密钥",
      "该值一无所知：仅服务器处理器可读它，且该端点仅报告其是否存在",
      "公开键 sessionSecret 内的密钥"
    ],
    "correctIndex": 2,
    "explanation": "顶层 runtimeConfig 值是私有的，被排除在客户端载荷之外。服务器读取被覆盖的密钥，而浏览器只接收处理器选择返回的布尔值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ new Date().toISOString() }}</p></template>\n```\n\n服务器在 10:00:00.100 渲染，客户端在 10:00:00.250 注水。会发生什么？",
    "options": [
      "两次渲染都永远显示服务器时间戳",
      "该路由的 SSR 被自动禁用",
      "服务器时间戳被写入 cookie 供复用",
      "由于文本不同发生注水不匹配，客户端以其自身时间重新渲染"
    ],
    "correctIndex": 3,
    "explanation": "模板在两端生成的字符串不同。注水检测到不匹配，并在客户端重新渲染受影响的文本。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\n// 已预渲染的页面 /ferries 和 /pricing 使用 useFetch；已启用载荷提取。\n// 访客在 /ferries 点击 NuxtLink 到 /pricing（客户端导航）。\n```\n\n客户端为定价数据获取什么？",
    "options": [
      "/pricing 的已提取载荷文件，而非重新解析完整的 HTML 文档",
      "包含全部标记的完整 /pricing HTML 文档",
      "什么都不获取，因为客户端导航无法加载预渲染数据",
      "对源服务器的每次新 SSR 请求，为每个键重新抓取"
    ],
    "correctIndex": 0,
    "explanation": "载荷提取会将预渲染页面的数据存放在独立文件中。客户端导航可加载所需载荷，而不必再次重新下载和解析整页。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: { '/api/ferries/**': { swr: 60 } }\n// 处理器返回当前时间\n```\n\n请求在 60 秒窗口前后到达。会有什么缓存行为？",
    "options": [
      "每个请求都运行处理器，不发生缓存",
      "响应在 60 秒新鲜窗口附近被缓存，并以过期时重新验证方式提供",
      "该路由在构建时预渲染一次，永不变化",
      "60 秒后的请求在重新部署前收到 404"
    ],
    "correctIndex": 1,
    "explanation": "swr 会将响应按所配置的最大年限缓存。超过该窗口后可提供过期响应，同时下一代在后台重新验证。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\n// i18n 配置：语言 en（默认）和 fr，策略 'prefix_except_default'\n// 法语语言处于活动状态。模板渲染\n<NuxtLink :to=\"localePath('/about')\">About</NuxtLink>\n```\n\n链接指向哪里？",
    "options": [
      "\"/about\"，无任何语言前缀",
      "默认语言的 \"/en/about\"",
      "\"/fr/about\"，即为活动法语语言本地化的 about 路径",
      "作为已译字符串而非路径的 \"about\""
    ],
    "correctIndex": 2,
    "explanation": "localePath 会在所配置策略下为当前语言解析路径。法语活动且使用 prefix_except_default 时，关于页链接使用 /fr 前缀。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\n// modules/ferry-badge/index.ts\nsetup() { addComponentsDir({ path: resolve('./runtime/components') }) }\n// 模块中存在 runtime/components/FerryBadge.vue\n\n// app/pages/index.vue 使用 <FerryBadge /> 且无导入\n```\n\n页面中会发生什么？",
    "options": [
      "Nuxt 失败，因为模块组件必须从 npm 包导入",
      "FerryBadge 在浏览器中渲染为未知元素文本",
      "该组件被视为服务端路由并返回 JSON",
      "FerryBadge 作为模块贡献的自动注册组件解析"
    ],
    "correctIndex": 3,
    "explanation": "模块可在 setup 时贡献组件目录。注册后，模块运行时的组件会像本地扫描的组件一样在模板中自动导入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "哪一对最能描述通用 Nuxt 应用的两个部分？",
    "options": [
      "一个在浏览器中渲染的 Vue 应用，加上一个独立的 Nuxt 服务器引擎",
      "一个 React 客户端加上一个 PHP 后端",
      "一个静态 HTML 外壳，外加一个数据库",
      "一个移动应用加上一个桌面外壳"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 把 Vue 客户端应用与 Nitro 结合在一起，因为通用渲染需要服务器端与客户端渲染相互匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "启动 Nuxt 项目时，为什么约定优于配置很重要？",
    "options": [
      "它消除了对 TypeScript 的需求",
      "仅凭文件位置就能创建路由和共享代码，无需额外接线",
      "它让每个页面都变成静态的",
      "它取代了 Vue 组件"
    ],
    "correctIndex": 1,
    "explanation": "固定的文件夹让 Nuxt 能够推断路由和导入，因为可预测的结构免去了重复的配置。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "除了 Vue 本身，Nuxt 的主要价值是什么？",
    "options": [
      "仅生成 CSS",
      "HTML 的替代品",
      "与 Vue 集成的路由、渲染方式选择和服务器功能",
      "仅限单元测试"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 在 Vue 周围增加了应用级系统，因为页面、数据和服务器路由必须协调一致地协同工作。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "关于 Nuxt 代码库中的 Vue 技能，哪种说法是准确的？",
    "options": [
      "Vue 仅适用于布局",
      "脚手架生成后 Vue 就被丢弃",
      "只有服务器文件使用 Vue",
      "Vue 组件和响应式仍然是 Nuxt 页面内部的基础"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 页面和组件都是 Vue SFC，因此 Vue 技能可以迁移，因为 Nuxt 建立在这种组件模型之上。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "components"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "为什么 Nuxt 附带的是一个服务器引擎，而不仅仅是一个构建工具？",
    "options": [
      "为了存储 CSS 文件",
      "API、中间件和 SSR 处理程序需要运行时的服务器代码",
      "为了取代浏览器",
      "仅仅为了编译 Vue 模板"
    ],
    "correctIndex": 0,
    "explanation": "Nitro 在请求时运行路由和处理程序，因为动态应用无法把每个响应都作为静态文件提供。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nitro"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "哪种项目特征最适合 Nuxt？",
    "options": [
      "一个电子表格宏",
      "一个需要路由和服务器端点的全栈 Vue Web 应用",
      "一个没有 Web 输出的原生 iOS 专用应用",
      "一个纯 CSS 的徽标页面"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 面向 Web 应用，因为它的路由、SSR 和 Nitro 功能是为浏览器交付的页面和 API 而设计的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "当团队从纯 Vue SPA 迁移到 Nuxt 时，他们首先获得什么？",
    "options": [
      "移除 JavaScript",
      "自动化的数据库设计",
      "无需替换组件即可获得基于文件的路由和 SSR 选项",
      "原生移动端打包"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 包装了 Vue 而不是取代它，因此现有的组件思维得以延续，同时路由和渲染获得了约定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "在 Nuxt 项目生命周期中，nuxi CLI 主要管理什么？",
    "options": [
      "部署 DNS 记录",
      "编辑图片",
      "备份数据库",
      "创建、开发、构建和生成应用"
    ],
    "correctIndex": 3,
    "explanation": "nuxi 涵盖项目命令，因为脚手架、开发服务器和生产构建属于不同的生命周期阶段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "为什么对成熟应用来说，Nuxt 升级有时影响重大？",
    "options": [
      "约定和生成的结构会在主版本之间演进",
      "Vue 组件必须用另一种语言重写",
      "所有路由都变成静态的",
      "Node 不再受支持"
    ],
    "correctIndex": 0,
    "explanation": "主版本发布可能会移动默认值和 API，因为框架约定也是升级范围的一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "哪种描述能把 Nuxt 与单纯的 Vite 加 Vue 配置区分开来？",
    "options": [
      "Vite 加 Vue 无法使用组件",
      "Nuxt 增加了集成的路由、SSR、自动导入和 Nitro 服务器",
      "Nuxt 消除了生产环境对构建步骤的需求",
      "单纯的 Vue 没有响应式"
    ],
    "correctIndex": 1,
    "explanation": "集成才是区别所在，因为单纯的 Vue 把路由、SSR 和服务器工作留给开发者自行组合。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "rendering-modes"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "为什么 Nuxt 4 默认把应用代码放在 app/ 下？",
    "options": [
      "因为 Vue 要求这样做",
      "为了把源代码与项目根目录的配置和服务器文件夹分开",
      "为了让页面不被路由发现",
      "为了存储构建输出"
    ],
    "correctIndex": 1,
    "explanation": "app 文件夹限定了浏览器代码的范围，因为配置、服务器和公共资源在根目录各有不同的职责。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "对于 CSS 文件来说，assets/ 与 public/ 有什么区别？",
    "options": [
      "public/ 中的文件由 Vue 编译",
      "assets/ 通过根 URL 提供",
      "public/ 原样复制，assets/ 由打包器处理",
      "assets/ 中的文件无法被导入"
    ],
    "correctIndex": 2,
    "explanation": "经打包器处理的资源可以被转换并生成哈希，而 public 中的文件跳过了处理，因为它们是被原样复制的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "本地可复用的项目扩展和层通常位于哪里？",
    "options": [
      "仅在浏览器缓存中",
      "仅在 node_modules 中",
      "作为静态文件放在 public/ 中",
      "放在顶层 layers/ 文件夹中，由配置引用"
    ],
    "correctIndex": 3,
    "explanation": "层是项目级的单元，因此它们与 app 代码并列，因为项目配置在构建时扩展它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "什么应该放在项目根目录而不是 app/ 内部？",
    "options": [
      "nuxt.config.ts、package.json 以及 server/ 文件夹",
      "页面组件",
      "布局组件",
      "页面使用的组合式函数"
    ],
    "correctIndex": 0,
    "explanation": "根目录文件配置整个项目和服务器，而 app/ 保存客户端应用的源代码。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "为什么不应手动编辑 .nuxt 中的生成文件？",
    "options": [
      "它们包含生产环境的密钥",
      "它们会在 prepare 和开发运行时重新生成",
      "它们作为公共资源提供",
      "它们取代了 nuxt.config.ts"
    ],
    "correctIndex": 1,
    "explanation": "生成的声明由 Nuxt 重新构建，因此手动修改会消失，因为该文件夹归生成器所有。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": ".nuxt 和 .output 之间是什么关系？",
    "options": [
      "两者都是可互换的源文件夹",
      ".output 存放源页面，.nuxt 存放部署的 HTML",
      ".nuxt 存放开发和类型产物，.output 存放生产构建",
      ".nuxt 是生产服务器的入口"
    ],
    "correctIndex": 2,
    "explanation": "开发产物和可部署的输出服务于不同阶段，因为生产主机运行的是 .output。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "哪个文件夹存放 app 和服务器之间共享的代码？",
    "options": [
      ".output/",
      "public/",
      "app/pages/",
      "shared/"
    ],
    "correctIndex": 3,
    "explanation": "shared/ 用于存放两侧都可用的类型和工具，因为无论是 app/ 还是 server/ 单独一方都无法同时满足两者。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "为什么 app/app.config.ts 位于 app/ 内而不是根目录？",
    "options": [
      "它是面向运行时的应用配置，由 Vue 应用读取",
      "为了对 TypeScript 隐藏它",
      "因为服务器处理程序必须导入它",
      "为了把它变成公共资源"
    ],
    "correctIndex": 0,
    "explanation": "应用配置为组件塑造主题和设置，因此它和应用源代码放在一起，因为组件会使用它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "在 public/img/logo.png 下添加的文件会怎样？",
    "options": [
      "它会变成一个 Vue 组件",
      "它会在 /img/logo.png 提供，且不经打包器处理",
      "它会作为组合式函数被自动导入",
      "它只在开发环境中出现"
    ],
    "correctIndex": 1,
    "explanation": "public 中的文件直接映射到根 URL，因为 Nuxt 会把 public 目录树原样复制到输出中。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "为什么要把服务器代码放在 app/ 之外？",
    "options": [
      "服务器文件必须是 CSS",
      "应用代码无法导入 Vue",
      "服务器处理程序运行在 Nitro/Node 中，而不是浏览器打包产物中",
      "页面无法调用 API"
    ],
    "correctIndex": 2,
    "explanation": "分离服务器代码可以防止仅限 Node 的代码进入客户端依赖图，因为两个运行时不同。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "在 Nuxt 项目的生命周期中，nuxt.config.ts 何时被执行？",
    "options": [
      "仅在服务器处理程序内部",
      "在页面中每次点击时",
      "在开发服务器启动和构建时，而不是在浏览器中",
      "部署后由浏览器执行"
    ],
    "correctIndex": 2,
    "explanation": "配置塑造了构建本身，因此 Nuxt 在打包之前读取它，因为页面代码无法在每个请求时重新运行它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "为什么 modules 数组中的模块顺序可能很重要？",
    "options": [
      "模块按列出顺序在浏览器中运行",
      "顺序按包名字母排列",
      "只有第一个模块会加载",
      "后面的模块可以基于前面模块的钩子和注册构建"
    ],
    "correctIndex": 3,
    "explanation": "模块在设置期间注册钩子，因此顺序会改变后面模块可以使用哪些先前注册的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "与组件中的 useHead 相比，app.head 起什么作用？",
    "options": [
      "app.head 设置全局默认的 head 标签，useHead 按页面覆盖",
      "app.head 只在生产环境有效",
      "useHead 完全取代 nuxt.config",
      "app.head 设置 HTTP 响应体"
    ],
    "correctIndex": 0,
    "explanation": "全局默认值存在于配置中，而组件对它们进行细化，因为 useHead 的作用域是渲染的组件树。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "nuxt.config 中的 vite 键用于什么？",
    "options": [
      "使用 CSS 变量为页面设置样式",
      "自定义底层 Vite 打包器配置",
      "定义服务器路由",
      "设置运行时密钥"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 把打包工作委托给 Vite，因此 vite 键用于传递选项，因为 Nuxt 本身并不打包。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "alias 选项让项目能够定义什么？",
    "options": [
      "公共运行时值",
      "页面的路由守卫",
      "默认值之外的自定义导入路径别名",
      "路由的缓存 TTL"
    ],
    "correctIndex": 2,
    "explanation": "别名可以缩短导入路径，因此在配置中定义它们就能在整个构建中使用，因为解析是集中进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "哪个设置控制开发服务器的端口？",
    "options": [
      "runtimeConfig.public.port",
      "app.baseURL",
      "nitro.prerender",
      "devServer.port"
    ],
    "correctIndex": 3,
    "explanation": "devServer 选项用于配置本地服务器，因为端口是开发阶段的事情，而不是部署后的路由设置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "为什么对 experimental.* 标志要谨慎对待？",
    "options": [
      "它们在稳定之前可能会改变或被移除",
      "它们会禁用 TypeScript",
      "它们只影响 CSS",
      "它们需要静态预设"
    ],
    "correctIndex": 0,
    "explanation": "实验性 API 缺乏稳定性保证，因此生产代码依赖它们需自担风险，因为行为可能会改变。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "typescript.typeCheck 在 Nuxt 项目中启用了什么？",
    "options": [
      "自动将 JS 文件转换为 TS",
      "按配置在构建或开发期间进行类型检查",
      "移除生成的类型",
      "prop 的运行时校验"
    ],
    "correctIndex": 1,
    "explanation": "它把类型检查器接入工作流，因为生成的应用类型必须对照项目代码进行检查。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "routeRules 的 headers 与页面 meta 有何不同？",
    "options": [
      "它校验路由参数",
      "它渲染一个可见的横幅",
      "它为匹配的路由从服务器配置设置响应头",
      "它定义一个布局"
    ],
    "correctIndex": 2,
    "explanation": "路由规则由服务器应用，因此响应头在响应之前设置，因为它们是路由级别的配置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "server-routes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "dir 选项自定义什么？",
    "options": [
      "HTTP 缓存头",
      "仅输出文件夹的名称",
      "CSS 文件的顺序",
      "非默认位置，例如 app 和 modules 文件夹"
    ],
    "correctIndex": 3,
    "explanation": "目录约定可以被重新定位，因此 dir 覆盖让大型项目能够匹配自己的布局，因为 Nuxt 从配置中读取文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "与写死在 nuxt.config 中的值相比，runtimeConfig 的决定性优势是什么？",
    "options": [
      "它们完全取代 .env 文件",
      "它们会被自动加密",
      "它们只存在于浏览器中",
      "无需重新构建，值就可以随每次部署而变化"
    ],
    "correctIndex": 3,
    "explanation": "运行时值在服务器启动时读取，因此一次构建可服务多个环境，因为具体的值由部署时提供。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "在 SSR 响应中，runtimeConfig 的 public 值最终出现在哪里？",
    "options": [
      "被序列化进发送给浏览器的负载",
      "只在服务器日志中",
      "只在 .nuxt 文件夹中",
      "作为 HTTP 响应体"
    ],
    "correctIndex": 0,
    "explanation": "public 配置必须到达客户端，因此 Nuxt 会把它序列化进负载，因为水合需要相同的值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "payload-extraction"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "为什么 private 的 runtimeConfig 键必须在 nuxt.config 中声明？",
    "options": [
      "为了把它们发布到浏览器",
      "这样环境变量覆盖才有带类型、已知的结构可供映射",
      "为了把它们存进 CSS",
      "为了使它们被预渲染"
    ],
    "correctIndex": 1,
    "explanation": "声明的键定义了配置的形状，因为环境变量覆盖会在启动时与这一结构进行匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "在服务器处理函数中，useRuntimeConfig(event) 做了什么？",
    "options": [
      "把值写入负载",
      "从客户端获取配置",
      "读取作用于当前请求事件的配置",
      "只返回 public 的键"
    ],
    "correctIndex": 2,
    "explanation": "传入 event 可获得请求作用域的访问，因为 Nitro 处理函数是按请求运行的，而不是运行在组件树中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "在时机上，runtimeConfig 与 app.config.ts 有何不同？",
    "options": [
      "两者都只用于生产环境",
      "app.config 会随请求变化",
      "runtimeConfig 只用于 CSS",
      "runtimeConfig 可在服务器启动时变化，而 app.config 在构建时就已固定"
    ],
    "correctIndex": 3,
    "explanation": "应用配置与应用一起打包，而运行时配置由服务器注入，因此只有后者会随部署而变化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "为什么 public 的 API 基地址应放在 runtimeConfig.public 中，而不是写成常量？",
    "options": [
      "同一份构建可以分别指向预发和生产的不同主机",
      "常量无法被导入",
      "public 的值对用户是隐藏的",
      "它自身就能启用 SSR"
    ],
    "correctIndex": 0,
    "explanation": "各环境的主机不同，因此运行时注入避免了重新构建，因为同一份产物在每次部署时读取自己的基地址。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "如果浏览器代码读取 private 的 runtimeConfig 键，会发生什么？",
    "options": [
      "它会显示服务器密钥",
      "在客户端它是 undefined，因为只有 public 的键会被序列化",
      "它会触发自动重定向",
      "它会从 API 延迟获取"
    ],
    "correctIndex": 1,
    "explanation": "private 的键从不离开服务器，因此客户端访问什么也拿不到，因为序列化只覆盖 public 分支。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "runtimeConfig 的哪个分支适合存放界面上展示的功能开关？",
    "options": [
      "页面中的 process.env",
      "顶层 private 键",
      "public，因为开关本就是要到达浏览器的",
      ".output 中的值"
    ],
    "correctIndex": 2,
    "explanation": "任何在界面中渲染的内容都会被送到客户端，因此开关应放在 public 中，因为没有安全的藏身之处。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "为什么要在 nuxt.config 中为 runtimeConfig 键设置合理的默认值？",
    "options": [
      "默认值会使键变成 public",
      "默认值只被打包进 .output",
      "默认值会加密密钥",
      "本地开发无需 .env 文件即可运行，而部署时会覆盖它们"
    ],
    "correctIndex": 3,
    "explanation": "默认值提供了可用的基线，因为部署时的覆盖是叠加在其上的，而不是替换整个结构。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "把数据库 URL 放进 runtimeConfig.public 有什么风险？",
    "options": [
      "它会被序列化给每一位访客",
      "它会拖慢水合",
      "它会破坏路由",
      "它会被预渲染"
    ],
    "correctIndex": 0,
    "explanation": "public 配置会被发送到浏览器，因此放在那里的连接串会泄露，因为序列化正是其设计如此。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "环境变量名中的 NUXT_ 前缀表示什么？",
    "options": [
      "它指向 Nuxt 的 runtimeConfig 覆盖",
      "它标记一个 CSS 变量",
      "它启用预渲染",
      "它是 Vite 专用的构建标志"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 会把带 NUXT_ 前缀的名称映射到 runtimeConfig，因此该前缀就是覆盖项的路由规则。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "嵌套的 runtimeConfig 键在环境变量名中如何表示？",
    "options": [
      "在名称中使用点号",
      "用下划线分隔每一层嵌套",
      "在值中使用 JSON",
      "它们无法被覆盖"
    ],
    "correctIndex": 1,
    "explanation": "下划线编码了嵌套关系，因为环境变量名不能包含点号，所以每一层都成为一个片段。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "为什么应用配置更推荐使用 runtimeConfig 而不是 import.meta.env？",
    "options": [
      "runtimeConfig 只在 CSS 中可用",
      "import.meta.env 总是保密的",
      "部署时修改无需重新构建，且类型会跟随配置",
      "Vite 环境变量在所有地方都已弃用"
    ],
    "correctIndex": 2,
    "explanation": "运行时配置由服务器在每次部署时读取，而 Vite 环境变量在构建时就已固化，因此用前者修改预发环境更省事。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "用 VITE_ 风格的 public 环境变量保存令牌，主要风险是什么？",
    "options": [
      "令牌必须是数字",
      "它会破坏 SSR",
      "它只存储在 .nuxt 中",
      "构建时的值会被嵌入客户端资源，任何人都能读取"
    ],
    "correctIndex": 3,
    "explanation": "随客户端打包的值会发送到浏览器，因此把密钥嵌入其中就等于公开它，因为每位访客都会下载这个包。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "相对于 nuxt.config 中的默认值，Nuxt 的环境变量覆盖在何处生效？",
    "options": [
      "运行时环境变量的值优先于声明的默认值",
      "默认值总是优先",
      "它们按数组拼接方式合并",
      "环境变量只在构建期间生效"
    ],
    "correctIndex": 0,
    "explanation": "部署环境才是最终决定，因此覆盖会替换默认值，因为它们是在配置加载之后才到达的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "为什么仓库中保留 .env.example 却排除 .env？",
    "options": [
      "它会被当作生产配置加载",
      "它记录了变量名，但不含真实密钥",
      "它会加密真实文件",
      "它取代 runtimeConfig"
    ],
    "correctIndex": 1,
    "explanation": "队友需要了解结构而不需要凭据，因此示例文件记录了变量名，因为真实的值不会进入版本控制。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "public 环境变量在可见性上保证了什么？",
    "options": [
      "它从不出现在 HTML 中",
      "它在静态存储时被加密",
      "它的值面向浏览器，并可能被序列化",
      "它只适用于 CSS"
    ],
    "correctIndex": 2,
    "explanation": "NUXT_PUBLIC_ 的值会被送到客户端，因此在设计上必须把它们视为可公开的数据。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "哪个值应放在仅限服务器的环境变量中，而不是任何面向客户端的环境变量里？",
    "options": [
      "在界面中渲染的功能开关",
      "公开的站点标题",
      "链接中显示的 API 基础路径",
      "数据库密码"
    ],
    "correctIndex": 3,
    "explanation": "凭据绝不能序列化到浏览器，因此它们只留在服务器端，因为 public 通道对访客是可读的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "为什么修改运行时环境变量后要重启 Node Nuxt 服务器？",
    "options": [
      "RuntimeConfig 在启动时读取，而不是每个请求都从磁盘读取",
      ".env 文件在每次点击时都会重新读取",
      "重启会重新构建应用",
      "public 配置被缓存在 Cookie 中"
    ],
    "correctIndex": 0,
    "explanation": "配置在启动时只加载一次，因此新值只有在重启后才生效，因为没有任何环节会在每个请求时重新读取环境变量。",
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
    "question": "在 .env 文件中给值加引号的目的是什么？",
    "options": [
      "为了加密它",
      "为了保留值中的空格或特殊字符",
      "为了让它变成 public",
      "为了预渲染它"
    ],
    "correctIndex": 1,
    "explanation": "引号保护字面内容，因此含空格的值能被完整解析，否则加载器会截断或拆分它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "当页面调用某个可组合函数却没有导入时，是哪种机制补上了缺失的 import？",
    "options": [
      "运行时抓取该文件",
      "构建时由 Unimport 扫描已知文件夹和预设",
      "Vue Router",
      "仅靠浏览器模块加载器"
    ],
    "correctIndex": 1,
    "explanation": "构建时的扫描会生成 import，因此调用能够解析，因为 Nuxt 在打包前就注册了这些导出。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "TypeScript 从哪里得知自动导入的名称？",
    "options": [
      "nuxt.config 文件的文本",
      "仅 package.json 中的类型",
      ".nuxt 下生成的声明文件",
      "app.vue"
    ],
    "correctIndex": 2,
    "explanation": "生成的类型描述这些全局变量，因此编辑器能够解析它们，因为 .nuxt 中的声明与扫描结果相对应。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "当两个被扫描的文件夹导出相同名称形态时，会出现什么风险？",
    "options": [
      "类型检查被禁用",
      "文件被自动合并",
      "import 变为可选",
      "名称冲突在解析时可能造成遮蔽或冲突"
    ],
    "correctIndex": 3,
    "explanation": "一个标识符只能绑定一个导出，因此重名会产生歧义，扫描器必须解析它或发出警告。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "composables/ 下的嵌套文件夹如何影响自动导入的名称？",
    "options": [
      "通过扫描整棵树仍能找到导出",
      "只扫描最顶层文件夹",
      "嵌套文件会变成路由",
      "它们总是需要手动注册"
    ],
    "correctIndex": 0,
    "explanation": "扫描会递归进入子文件夹，因此层级不会隐藏导出，因为整个 composables 树都会被遍历。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "禁用自动导入（imports.autoImport 设为 false）会带来什么要求？",
    "options": [
      "完全不用 Vue",
      "对 ref、useState 等辅助函数显式 import",
      "页面只能是 .js",
      "服务器路由消失"
    ],
    "correctIndex": 1,
    "explanation": "关闭该转换会移除隐式绑定，因此代码必须自己 import 名称，因为没有东西再注入它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "为什么对同一符号的显式 import 仍然有效？",
    "options": [
      "它会创建 Vue 的第二份副本",
      "Nuxt 会删除显式 import",
      "显式绑定优先，且指向同一个模块",
      "它会禁用扫描"
    ],
    "correctIndex": 2,
    "explanation": "显式 import 解析的是同一个导出，因此行为不变，因为两者都指向同一个来源。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "组件名的自动导入与可组合函数有何不同？",
    "options": [
      "两者都只需要 script setup",
      "组件必须在 app.vue 中注册",
      "可组合函数会渲染标记",
      "组件在模板中按 PascalCase 名称解析，而可组合函数是 JS 函数"
    ],
    "correctIndex": 3,
    "explanation": "在模板中使用无需 import 语句，因此 Nuxt 会把标签映射到文件，因为组件是按名称解析的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "是什么让 server/utils 中的辅助函数无需 import 就能在处理函数中调用？",
    "options": [
      "Nitro 从 server/utils 自动导入",
      "Vue 模板扫描",
      "页面 meta",
      "CSS 注册"
    ],
    "correctIndex": 0,
    "explanation": "Nitro 扫描 server utils 就像应用扫描 composables 一样，因此处理函数能解析这些辅助函数，因为服务器预设已注册它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nitro"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "为了让编辑器支持，为什么添加可组合函数后要运行 nuxi prepare？",
    "options": [
      "它会重建 CSS",
      "它会重新生成 .nuxt 类型，让编辑器识别新的全局变量",
      "它会启动生产环境",
      "它会注册路由"
    ],
    "correctIndex": 1,
    "explanation": "编辑器读取生成的声明，因此 prepare 会刷新它们，因为扫描结果位于 .nuxt 中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "#imports 虚拟模块的用途是什么？",
    "options": [
      "定义路由",
      "加载 CSS",
      "从一个来源显式导入自动导入的辅助函数",
      "存储密钥"
    ],
    "correctIndex": 2,
    "explanation": "它是为了清晰或未被扫描的场景而提供的逃生通道，因此从中导入得到的正是 Nuxt 本会注入的那些辅助函数。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "为什么 Nuxt 生成多个 tsconfig 片段，而不是提供一个固定的文件？",
    "options": [
      "为了禁用严格模式",
      "为了对用户隐藏配置",
      "生成的路径和模块设置必须与实际项目匹配",
      "因为 TypeScript 禁止使用单个文件"
    ],
    "correctIndex": 2,
    "explanation": "别名、模块和层因项目而异，因此生成的配置需要自适应，因为单个静态文件无法知晓这些选择。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "在 SFC 中，script setup lang=\"ts\" 为 props 启用了什么？",
    "options": [
      "CSS 类型",
      "仅运行时的 props 校验",
      "自动转换为 JS",
      "仅类型的 defineProps，并在使用处进行推断"
    ],
    "correctIndex": 3,
    "explanation": "仅类型的 props 会被静态检查，因此调用方会得到错误提示，因为编译器知道声明的结构。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "可选 prop 标记（?）对调用方改变了什么？",
    "options": [
      "允许省略该 prop，且其类型包含 undefined 的可能",
      "该 prop 变成一个路由",
      "它必须作为字符串传递",
      "它始终是必需的"
    ],
    "correctIndex": 0,
    "explanation": "可选择性放宽了可接受的输入，因此省略也能通过编译，因为声明的类型允许缺失。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "为什么以泛型方式为 useFetch 标注类型，例如 useFetch<T>？",
    "options": [
      "它会改变 URL",
      "data 获得类型 T，因此模板和代码可以安全地使用负载结构",
      "它会禁用 SSR 数据",
      "它按类型缓存"
    ],
    "correctIndex": 1,
    "explanation": "泛型会流入返回的 refs，因此下游代码会受到检查，因为 data 携带了声明的类型。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "与普通断言相比，satisfies 额外检查了什么？",
    "options": [
      "它会抑制所有错误",
      "它在运行时进行转换",
      "值匹配该类型，同时保留其字面量推断类型",
      "它会渲染该值"
    ],
    "correctIndex": 2,
    "explanation": "satisfies 在验证的同时不会拓宽类型，因此字面量保持精确，因为检查与推断是分开的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "为什么要为 runtimeConfig 扩展 nuxt/schema 的接口？",
    "options": [
      "为了定义路由",
      "为了让键变为公开",
      "为了存储 CSS",
      "为了让配置键在推断的默认值之外拥有精确类型"
    ],
    "correctIndex": 3,
    "explanation": "模块扩展会扩充生成的接口，因此读取时会得到声明的类型，因为从默认值推断可能过于宽松。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "为了让编辑器支持路径别名（~ 和 @），tsconfig 中需要什么？",
    "options": [
      "与解析后的应用位置相匹配的 paths",
      "只需要运行时别名",
      "一个服务器预设",
      "完全不需要配置"
    ],
    "correctIndex": 0,
    "explanation": "编辑器通过 tsconfig 的 paths 解析导入，因此它们必须与构建别名一致，否则跳转和检查会出现偏差。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "nuxt-config"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "为什么要把 .vue 文件与普通 .ts 文件分开做类型检查？",
    "options": [
      "Vue 文件不能包含类型",
      "SFC 脚本块需要能理解 Vue 的检查来校验模板和 props",
      "tsc 原生支持 SFC",
      "检查只是表面功夫"
    ],
    "correctIndex": 1,
    "explanation": "Vue 工具会带着模板上下文提取 SFC 脚本，因此 props 和模板错误能够暴露出来，因为检查器理解组件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "在生成的 tsconfig 中启用严格模式有什么好处？",
    "options": [
      "它会移除所有泛型",
      "只会让构建变慢",
      "会检查 null 和 undefined，从而尽早发现数据缺失的缺陷",
      "它会禁用自动导入"
    ],
    "correctIndex": 2,
    "explanation": "严格标志会暴露不安全的访问，因此缺陷会在编译期显现，因为可能为 undefined 的值不再被默默允许。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "为什么应把 useRoute 提供的路由参数当作字符串处理？",
    "options": [
      "类型化路由消除了这个需要",
      "Nuxt 会自动解析数字",
      "参数始终是对象",
      "URL 片段是字符串，转换方式由开发者决定"
    ],
    "correctIndex": 3,
    "explanation": "路由器提供的是文本片段，因此做算术运算需要显式转换，因为字符串与数字的语义不同。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "是什么决定 DevOnly 是否渲染其插槽内容？",
    "options": [
      "是否启用了 JS",
      "视口是否足够宽",
      "用户是否已登录",
      "应用是否以开发模式运行"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly 以开发环境为条件，因此生产构建会省略该内容，因为这种检查带有编译期性质。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "为什么在模板中为调试面板优先使用 DevOnly 而不是普通的 v-if？",
    "options": [
      "它无需手动开关就能让调试标记不进入生产渲染",
      "它会加密该面板",
      "它让面板变为静态",
      "它会自动懒加载"
    ],
    "correctIndex": 0,
    "explanation": "该组件以声明式方式体现了开发环境检查，因此模板保持简洁，因为条件由 Nuxt 统一表达一次。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "DevOnly 与 ClientOnly 有何不同？",
    "options": [
      "两者完全相同",
      "DevOnly 以开发模式为条件，ClientOnly 以客户端渲染为条件",
      "ClientOnly 以生产环境为条件",
      "DevOnly 只在服务器上渲染"
    ],
    "correctIndex": 1,
    "explanation": "这两个包装组件回答的是不同的问题，因此正确选择很重要，因为仅开发环境的内容在开发阶段仍可能进行 SSR。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "在生产环境中，被 DevOnly 单独包裹的组件内部的副作用代码会怎样？",
    "options": [
      "它会运行两次",
      "它在每次请求时运行",
      "该子树在生产环境中不会被渲染",
      "它会被预渲染"
    ],
    "correctIndex": 2,
    "explanation": "未渲染的插槽子树永远不会挂载，因此其 setup 在生产环境中不会运行，因为 Vue 只实例化被渲染的分支。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "既然已有 DevOnly，import.meta.dev 在什么情况下仍然有用？",
    "options": [
      "用于生产环境的分析",
      "用于隐藏任意标记",
      "用于替代 ClientOnly",
      "用于脚本中的条件逻辑，而不是模板块"
    ],
    "correctIndex": 3,
    "explanation": "脚本逻辑需要一个布尔判断，因此 import.meta.dev 更合适，因为模板并不是唯一需要条件控制的地方。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "为什么在开发环境下 DevOnly 在 SSR 期间仍会渲染内容？",
    "options": [
      "开发环境允许渲染，只有生产环境才会抑制",
      "SSR 总是显示调试界面",
      "DevOnly 仅限客户端",
      "它在生产环境中缓存"
    ],
    "correctIndex": 0,
    "explanation": "该条件取决于环境而非平台，因此开发环境的 SSR 会包含该面板，因为检查在开发构建中会通过。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "什么东西绝不应只放在 DevOnly 中并指望得到保护？",
    "options": [
      "构建时间戳",
      "真实密钥或安全控制，生产安全性绝不能依赖它",
      "调试按钮",
      "控制台诊断信息"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly 只是渲染辅助手段，而非安全边界，因此依赖它提供保护是不安全的，因为隐藏界面并不等于授权。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "DevOnly 渲染哪个插槽？",
    "options": [
      "仅文本节点",
      "一个具名回退插槽",
      "其默认插槽内容",
      "一个 teleport 目标"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly 包裹默认插槽内容，因此用法只是把调试界面嵌套在标签内。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "为什么用 DevOnly 包裹庞大的诊断树可以减小生产产物？",
    "options": [
      "它被移到服务器路由",
      "它被 CDN 缓存",
      "它变成了 CSS",
      "该子树被排除在生产渲染图之外"
    ],
    "correctIndex": 3,
    "explanation": "未渲染的分支可被构建过程丢弃，因此生产包会变小，因为不再需要无用的调试代码。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "DevOnly 标记在生产 HTML 中通常的命运是什么？",
    "options": [
      "该子树不会输出任何可见内容",
      "它以包含完整标记的 HTML 注释形式出现",
      "它被发送但用 CSS 隐藏",
      "它只被预渲染"
    ],
    "correctIndex": 0,
    "explanation": "生产渲染会跳过该插槽，因此访问者不会收到调试标记，因为该分支从未被实例化。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "用一句话概括什么是 Nuxt 的通用渲染？",
    "options": [
      "同一个应用先在服务器上渲染，然后在浏览器中水合",
      "页面只是静态 HTML",
      "浏览器负责渲染，服务器只存储文件",
      "每个路由都是一个独立应用"
    ],
    "correctIndex": 0,
    "explanation": "通用意味着同一套代码在两个地方运行，因此服务器 HTML 先于水合，因为客户端接管的是同一棵树。",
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
    "question": "混合渲染结合了什么？",
    "options": [
      "两个数据库",
      "在一个应用中对每个路由分别选择 SSR、SPA 和预渲染等模式",
      "只有 CSS 模式",
      "原生构建和 Web 构建"
    ],
    "correctIndex": 1,
    "explanation": "路由规则让不同区块可以不同，因此营销页面可用 SSR，而管理区域在同一次部署中保持仅客户端模式。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "哪条 routeRule 会让某个区块在构建时被预渲染？",
    "options": [
      "在页面路由上设置 swr",
      "ssr: false",
      "对匹配的路由设置 prerender: true",
      "runtimeConfig public"
    ],
    "correctIndex": 2,
    "explanation": "预渲染在构建时生成 HTML，因此请求直接提供已存储的文件，因为生成已经完成。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "为某个区块选择 SPA 渲染时，核心权衡是什么？",
    "options": [
      "不发送 JavaScript",
      "每次请求消耗更多服务器 CPU",
      "自动生成静态文件",
      "更快的客户端切换和更简单的托管，代价是首屏绘制和 SEO"
    ],
    "correctIndex": 3,
    "explanation": "SPA 把工作转移到浏览器，因此首个 HTML 更精简，因为内容要等待客户端执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "哪种模式为每位访问者提供构建时生成的相同 HTML？",
    "options": [
      "静态生成 / 预渲染",
      "按请求 SSR",
      "仅客户端 SPA 外壳",
      "流式 SSR"
    ],
    "correctIndex": 0,
    "explanation": "只构建一次的页面是不可变的，因此每位访问者收到相同的文件，因为不会发生按请求渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "为什么在混合应用中混用多种模式，而不是全局只选一种？",
    "options": [
      "混用会禁用路由",
      "不同区块对新鲜度、隐私和 SEO 的需求不同",
      "它会移除 Nitro",
      "它到处都避免了水合"
    ],
    "correctIndex": 1,
    "explanation": "公开内容受益于 SSR 或预渲染，而私有工具收益很小，因此按路由设置的规则能让渲染方式匹配需求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "在设置了 ssr: false 的路由中，服务器上仍在运行什么？",
    "options": [
      "页面组件渲染 HTML",
      "什么都没有，该路由没有服务器",
      "服务器、Nitro 和中间件仍会提供外壳和 API",
      "数据在服务器上获取"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false 改变的是页面渲染，而不是托管，因此 Nitro 服务器仍然会响应，因为只有 Vue 渲染被移到了客户端。",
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
    "question": "哪种考量最支持对文档区块进行预渲染？",
    "options": [
      "需要认证的仪表盘",
      "按用户个性化",
      "实时股票价格",
      "内容不变、应当快速且可被索引"
    ],
    "correctIndex": 3,
    "explanation": "静态文本受益于一次生成，因此预渲染很合适，因为内容在不同访问者之间很少变化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "启用了 payload extraction 的预渲染页面如何导航到另一个预渲染页面？",
    "options": [
      "客户端获取目标页面数据对应的 payload 文件",
      "每次点击都在服务器上重新渲染",
      "它总是重新加载整个文档",
      "它直接从数据库获取"
    ],
    "correctIndex": 0,
    "explanation": "提取出的 payload 与 HTML 一同传输，因此客户端导航从文件加载数据，因为无需服务器渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "关于渲染方式选择与首屏绘制，哪种说法是准确的？",
    "options": [
      "所有模式绘制的首个 HTML 都相同",
      "SSR 和预渲染把内容放进首个 HTML，SPA 则等待 JS",
      "SPA 总是绘制得最快",
      "预渲染需要先执行客户端 JS"
    ],
    "correctIndex": 1,
    "explanation": "首屏绘制取决于 HTML 在哪里生成，因此服务器优先的模式在字节流中更早地提供内容。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "performance"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "SSR 页面加载的正确顺序是什么？",
    "options": [
      "浏览器渲染，服务器水合",
      "服务器渲染 HTML 和负载数据，浏览器显示，然后水合",
      "只有负载数据，HTML 稍后",
      "服务器存储文件，浏览器先渲染"
    ],
    "correctIndex": 1,
    "explanation": "服务器输出先到达，因此浏览器先显示再升级，因为水合会挂接到已有的 DOM。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "为什么 SSR 能为缺失的资源设置有意义的 HTTP 状态码？",
    "options": [
      "客户端在加载后设置状态码",
      "状态码总是由 CDN 猜测",
      "渲染发生在请求期间，因此在响应前状态码已知",
      "静态主机凭空编造"
    ],
    "correctIndex": 2,
    "explanation": "服务器在处理请求时就知道结果，因此可以返回 404，因为渲染和路由正在进行中。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "带 Suspense 的 SSR 流式渲染改善了什么？",
    "options": [
      "API 路由加速",
      "所有数据变为静态",
      "JavaScript 被移除",
      "外壳 HTML 可以在缓慢的区块完成前到达"
    ],
    "correctIndex": 3,
    "explanation": "渐进式交付会先发送早期的分块，因此首屏绘制等待更少，因为已解析的区块完成即流入。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "为什么在通用应用中组件 setup 代码必须是同构安全的？",
    "options": [
      "同一 setup 在服务器和客户端上运行",
      "setup 只在测试中运行",
      "服务器禁止使用 ref",
      "客户端禁止使用函数"
    ],
    "correctIndex": 0,
    "explanation": "共享代码会在两种环境中执行，因此仅限浏览器的调用在服务器端会失败，因为环境不同。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "页面在 SSR 后水合时，什么防止了重复请求？",
    "options": [
      "客户端总是重新请求",
      "序列化的负载数据通过匹配的键被复用",
      "CSS 被缓存",
      "路由被预渲染"
    ],
    "correctIndex": 1,
    "explanation": "负载数据的键连接了服务器与客户端，因此水合会复用结果，因为请求在渲染期间已经执行过。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "哪个插件后缀只在服务器渲染期间运行代码？",
    "options": [
      "页面组件",
      ".client.ts 插件",
      ".server.ts 插件",
      "CSS 文件"
    ],
    "correctIndex": 2,
    "explanation": "后缀按环境划分插件，因此服务器插件在 SSR 期间执行，因为只有服务器端会加载它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "大规模下逐请求 SSR 的代价是什么？",
    "options": [
      "客户端承担所有渲染工作",
      "无需托管",
      "HTML 永远被冻结",
      "每个未缓存请求的 CPU 和延迟"
    ],
    "correctIndex": 3,
    "explanation": "逐请求渲染会消耗服务器算力，因此热门的动态页面需要缓存，因为每次访问都会重新渲染。",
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
    "question": "为什么 SSR 有助于社交链接预览？",
    "options": [
      "爬虫和链接展开器在首个 HTML 中就能收到内容和元信息",
      "预览会完整执行 JavaScript",
      "图片由客户端生成",
      "元标签是可选的"
    ],
    "correctIndex": 0,
    "explanation": "预览机器人可能不会运行应用，因此服务器 HTML 携带所需的标签，因为首个响应就是完整的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "seo-meta"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "相对于 SSR，预渲染是什么？",
    "options": [
      "构建时的客户端渲染",
      "在构建时为选定路由执行 SSR",
      "数据库备份",
      "CSS 压缩"
    ],
    "correctIndex": 1,
    "explanation": "预渲染提前复用服务器渲染，因此会生成输出文件，因为渲染被移到了构建阶段。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "static-generation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "在 SSR 组件中，哪些代码只应放在 onMounted 里？",
    "options": [
      "读取 useState",
      "计算纯合计值",
      "挂载后访问窗口尺寸",
      "返回 props"
    ],
    "correctIndex": 2,
    "explanation": "挂载钩子只在客户端运行，因此在那里访问 window 是安全的，因为服务器从不执行 onMounted。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "水合实际上对服务器渲染的 DOM 做了什么？",
    "options": [
      "再次下载 HTML",
      "删除并重建每个节点",
      "将 Vue 的响应性和监听器挂接到已有节点",
      "将节点转换为 CSS"
    ],
    "correctIndex": 2,
    "explanation": "水合会升级已有的标记，因此在不替换 DOM 的情况下添加交互性，因为客户端接管了服务器树。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "为什么在某些情况下，交互在水合完成前就能生效？",
    "options": [
      "服务器处理点击",
      "HTML 已经带有监听器",
      "CSS 处理点击",
      "事件重放和渐进增强各有差异，但完整的交互性通常要等待水合"
    ],
    "correctIndex": 3,
    "explanation": "静态 HTML 会显示内容，但 Vue 的监听器在水合期间才挂接，因此控件在该步骤之后才完全可交互。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "哪种不匹配是由区域设置格式化引起的？",
    "options": [
      "服务器用一种区域设置格式化日期，客户端用另一种",
      "缺少图片",
      "缓慢的 CSS",
      "庞大的打包体积"
    ],
    "correctIndex": 0,
    "explanation": "不同的区域默认值会产生不同的文本，因此水合会比较不同的字符串，因为格式化在两个环境中运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "为什么在 setup 中不用 useState 生成 UUID 会有不匹配风险？",
    "options": [
      "UUID 是无效的 HTML",
      "客户端创建的 id 与服务器渲染的不同",
      "id 不能出现在模板中",
      "Vue 禁止随机性"
    ],
    "correctIndex": 1,
    "explanation": "每一端各自独立生成，因此属性不同，因为没有共享状态把服务器的值传递过去。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "ClientOnly 的回退内容有什么用途？",
    "options": [
      "生产环境的错误界面",
      "服务器 SEO 文本",
      "在客户端子树挂载前显示的占位内容",
      "CSS 打印样式"
    ],
    "correctIndex": 2,
    "explanation": "回退内容在挂载前填补空白，因此用户看到加载内容，因为真正的组件只存在于客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "为什么在 setup 中根据 localStorage 分支是水合隐患？",
    "options": [
      "setup 不能使用 store",
      "存储是加密的",
      "它总是空的",
      "服务器无法读取它，因此客户端首次渲染可能与服务器 HTML 不同"
    ],
    "correctIndex": 3,
    "explanation": "服务器分支缺少存储的值，因此标记出现分歧，因为一端在没有另一端所拥有数据的情况下渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "在开发环境中检测到严重的水合不匹配时会发生什么？",
    "options": [
      "Vue 发出警告，并可能修补或重新渲染受影响的树",
      "服务器重启",
      "页面变为静态",
      "路由被禁用"
    ],
    "correctIndex": 0,
    "explanation": "开发工具会报告不匹配以暴露缺陷，因此出现警告，因为客户端发现了不一致的标记。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "为什么纯展示性标记通常能顺利水合？",
    "options": [
      "它跳过 JavaScript",
      "两端从相同数据渲染出完全相同的确定性输出",
      "它被预渲染",
      "它没有 props"
    ],
    "correctIndex": 1,
    "explanation": "确定性渲染彼此一致，因此接管成功，因为服务器树和客户端树逐节点吻合。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "useState 如何减少服务器生成值的不匹配？",
    "options": [
      "它延迟水合",
      "它缓存在 cookie 中",
      "它序列化服务器的值以供客户端复用",
      "它隐藏该值"
    ],
    "correctIndex": 2,
    "explanation": "共享的键控状态传递选定的值，因此客户端渲染出与服务器相同的结果，因为两者读取同一份存储的结果。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "为什么浏览器扩展会引发看似水合的警告？",
    "options": [
      "Nuxt 禁止扩展",
      "扩展替换了 Vue",
      "HTML 被加密",
      "它在 Vue 水合前改动 DOM，改变了预期的树"
    ],
    "correctIndex": 3,
    "explanation": "外部改动在接管前修改了节点，因此出现不匹配，因为 DOM 不再与服务器输出一致。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Nuxt SPA 的初始 HTML 通常包含什么？",
    "options": [
      "预渲染的文章",
      "完整的页面标记",
      "JSON API 响应",
      "带有脚本和挂载点的外壳，内容在 JS 之后渲染"
    ],
    "correctIndex": 3,
    "explanation": "客户端渲染意味着文档只是一个引导器，因此内容在脚本运行后才出现，因为 Vue 在浏览器中构建树。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "为什么在静态托管上直接刷新深层 SPA 链接需要主机协助？",
    "options": [
      "该路径的文件不存在，因此需要回退规则提供外壳",
      "Nuxt 为每个路由创建文件",
      "浏览器合成 HTML",
      "路由在没有文档的情况下运行"
    ],
    "correctIndex": 0,
    "explanation": "History 路由期望服务器对未知路径返回应用，因此静态主机需要回退重写。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "全局禁用 SSR 会带来什么用户体验代价？",
    "options": [
      "更多的服务器渲染",
      "在 JS 执行前首屏空白或处于加载状态",
      "自动索引",
      "每页一个文件"
    ],
    "correctIndex": 1,
    "explanation": "首个响应没有任何实质内容，因此浏览器在脚本加载时显示外壳，因为渲染被移到了客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "哪些页面最能容忍 SPA 模式？",
    "options": [
      "供搜索的新闻文章",
      "公开的营销页面",
      "SEO 和首屏索引不太重要的需登录工具",
      "文档着陆页"
    ],
    "correctIndex": 2,
    "explanation": "私有交互式应用从 SSR 内容中获益甚少，因此在那种场景下客户端渲染代价更低，因为爬虫并非其受众。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "加载后，SPA 与 SSR 路由的客户端导航有何不同？",
    "options": [
      "只有静态路由会导航",
      "SPA 每次点击都重新加载",
      "SSR 无法在客户端导航",
      "运行起来后，两者都在浏览器中导航而无需整页刷新"
    ],
    "correctIndex": 3,
    "explanation": "无论哪种模式，Nuxt 路由都在客户端处理切换，因此点击不会重新加载文档，因为应用外壳保持不变。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "ssr: false 会带来什么数据获取上的后果？",
    "options": [
      "请求在浏览器中运行，页面内容要等待它们",
      "数据在构建时就固化",
      "API 变得不必要",
      "负载数据在服务器端序列化"
    ],
    "correctIndex": 0,
    "explanation": "没有服务器渲染就没有服务器请求，因此加载状态很常见，因为客户端必须在启动后请求数据。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "为什么 SPA 模式的 Nuxt 应用实际上离不开 JavaScript？",
    "options": [
      "CSS 需要 JS",
      "Vue 在浏览器中创建页面树",
      "链接是图片",
      "主机阻止 HTML"
    ],
    "correctIndex": 1,
    "explanation": "不执行脚本，外壳就没有内容，因此禁用 JS 的访客几乎什么都看不到，因为渲染是客户端的职责。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "在 SSR 应用中保留 ssr: false 的混合路由有什么好处？",
    "options": [
      "移除 Nitro",
      "整个应用变为静态",
      "私有交互区块可以跳过服务器渲染，而公开页面保留 SEO",
      "SSR 路由的负载数据消失"
    ],
    "correctIndex": 2,
    "explanation": "逐路由的选择限制了取舍，因此只有从 SSR 中毫无获益的区块才承担客户端渲染的代价。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "哪种托管形态与纯 SPA 构建天然契合？",
    "options": [
      "电子邮件托管",
      "仅一个长期运行的 SSR Node 服务器",
      "用数据库充当 Web 服务器",
      "静态文件加回退到外壳的 SPA 重写规则"
    ],
    "correctIndex": 3,
    "explanation": "静态预设会生成文件，因此主机为深层链接提供外壳，因为请求时不存在渲染器。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "为什么 SPA 尽管外壳为空，首屏绘制仍可能很快？",
    "options": [
      "轻量外壳可以快速绘制，内容在脚本之后跟进",
      "内容在 HTML 中",
      "跳过 JS",
      "服务器即时渲染"
    ],
    "correctIndex": 0,
    "explanation": "绘制外壳开销很小，因此即便有意义的内容要等待打包文件，感知上的启动也可能显得很快。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "路由被预渲染时，什么会被冻结？",
    "options": [
      "构建时的 HTML 和数据",
      "之后对 CMS 的编辑",
      "每个用户的会话数据",
      "请求时的实时 API 响应"
    ],
    "correctIndex": 0,
    "explanation": "生成过程只捕获一次渲染，因此之后的数据变更在重新生成之前都不可见，因为文件不会重新渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "链接爬取如何扩展预渲染集合？",
    "options": [
      "它只抓取 sitemap XML",
      "它跟随渲染出的链接以发现更多路由",
      "它读取路由文件",
      "它猜测数字 id"
    ],
    "correctIndex": 1,
    "explanation": "发现的 href 会成为生成目标，因此被链接的页面也会被烘焙，因为爬取在构建期间会暴露出它们的 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "为什么动态路由通常必须被列出或可被发现，才能完成完整生成？",
    "options": [
      "路由需要资源文件",
      "动态页面无法预渲染",
      "构建器无法凭空创造参数值",
      "静态托管禁止方括号"
    ],
    "correctIndex": 2,
    "explanation": "像 [id] 这样的模板没有具体 URL，因此生成需要已知的实例，因为文件是按具体路径生成的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "在静态托管下，/about 适合什么样的输出结构？",
    "options": [
      "一个 Node 入口文件",
      "始终只有 about.html",
      "about.json",
      "由 about/index.html 在 /about 上提供"
    ],
    "correctIndex": 3,
    "explanation": "目录索引文件能干净地映射到文件夹 URL，因此静态服务器会把 /about 解析到它的索引文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "预渲染与全局设置 static 预设有何区别？",
    "options": [
      "预渲染可以烘焙选定的路由，而其他路由仍在运行时进行 SSR",
      "它们始终是同义词",
      "static 预设会保留 Node 服务器",
      "预渲染会禁用数据载荷"
    ],
    "correctIndex": 0,
    "explanation": "选择性预渲染混合了烘焙路由和实时路由，因此 SSR 应用可以只冻结稳定的部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "哪类内容不适合作为预渲染对象？",
    "options": [
      "更新日志归档",
      "每个用户的账户数据",
      "关于页面",
      "API 文档"
    ],
    "correctIndex": 1,
    "explanation": "个性化数据无法成为单个共享文件，因此预渲染它会泄露或过期，因为每个访问者都需要自己的数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "security"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "载荷提取为预渲染站点增加了什么？",
    "options": [
      "仅内联 CSS",
      "响应 cookie",
      "数据文件，使客户端导航无需重新渲染页面",
      "服务器中间件"
    ],
    "correctIndex": 2,
    "explanation": "提取出的载荷与 HTML 文件配对，因此页面切换无需服务器即可加载数据，因为生成时两者都已保存。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "为什么在发布新文章后要重新构建静态站点？",
    "options": [
      "载荷会立即过期",
      "CDN 会阻止新文件",
      "路由被编译进 HTML",
      "必须为新路由生成新的 HTML 文件"
    ],
    "correctIndex": 3,
    "explanation": "文件本身就是产物，因此新内容只有在生成之后才存在，因为托管服务提供的是构建输出的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "静态托管的回退机制对未预渲染的路径起什么作用？",
    "options": [
      "它可能根据配置提供 SPA 外壳或 404 页面",
      "它在服务端渲染 Vue",
      "它凭空创造缺失的路由",
      "它抓取 API"
    ],
    "correctIndex": 0,
    "explanation": "托管服务按规则映射缺失的路径，因此回退行为决定了未知 URL 是启动应用还是报错。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "spa"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "对预渲染的公开页面来说，哪项优势最强？",
    "options": [
      "实时个性化",
      "从文件快速重复投递，且没有渲染开销",
      "每次请求的数据新鲜度",
      "无服务器数据库"
    ],
    "correctIndex": 1,
    "explanation": "提供已存储的字节开销很低，因此热门静态页面易于扩展，因为请求时不再有渲染工作。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "performance"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Nitro 预设主要适配什么？",
    "options": [
      "Vue 组件语法",
      "构建输出到托管运行时",
      "CSS 命名",
      "仅路由名称"
    ],
    "correctIndex": 1,
    "explanation": "预设面向不同平台，因此相同的处理程序可以输出为 Node 服务器或边缘函数，因为各运行时的 API 不同。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "为什么 Nitro 处理程序与 Vue 页面是分开的？",
    "options": [
      "它们取代了路由器",
      "它们只给 HTML 添加样式",
      "它们在没有浏览器 API 的服务器运行时上执行",
      "它们在水合完成之后运行"
    ],
    "correctIndex": 2,
    "explanation": "服务器处理程序直接处理 HTTP，因此它们使用事件工具，因为没有组件树来处理请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Nitro 插件能挂接到什么中间件无法挂接的东西？",
    "options": [
      "浏览器存储",
      "单次点击",
      "CSS 层叠",
      "应用生命周期事件，例如渲染响应钩子"
    ],
    "correctIndex": 3,
    "explanation": "插件可以观察服务器范围的生命周期节点，因此它们能对渲染阶段作出反应，因为它们注册在引擎钩子上。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "为什么选择面向 Cloudflare 的预设会限制可用的 Node API？",
    "options": [
      "边缘运行时暴露的 API 面比 Node 更小",
      "Cloudflare 禁止 JavaScript",
      "预设会移除路由",
      "Workers 无法使用 fetch"
    ],
    "correctIndex": 0,
    "explanation": "运行时能力各不相同，因此平台专有的 API 不可用，因为预设面向那个受限的环境。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "在开发期间，Nitro 除了生产构建之外还贡献了什么？",
    "options": [
      "它只压缩 CSS",
      "它与应用一起运行并重载服务器路由",
      "它取代 Vite 来处理页面",
      "它生成图片"
    ],
    "correctIndex": 1,
    "explanation": "开发服务器以实时重载方式挂载处理程序，因此服务器端的改动会快速生效，因为 Nitro 在进程内提供它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Nitro 如何与 Nuxt SSR 渲染输出衔接？",
    "options": [
      "它是一个 CSS 预处理器",
      "它只把 Vue 模板编译成静态文件",
      "它承载生成 HTML 响应的渲染器",
      "它把路由存储在数据库中"
    ],
    "correctIndex": 2,
    "explanation": "SSR 响应流经 Nitro 服务器，因此渲染结果以 HTTP 形式交付，因为请求处理由 Nitro 负责。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "ssr"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "用 Nitro 的术语来说，事件处理程序是什么？",
    "options": [
      "数据库触发器",
      "Vue 点击监听器",
      "CSS 规则",
      "接收 HTTP 事件并返回响应值的函数"
    ],
    "correctIndex": 3,
    "explanation": "处理程序把请求映射为响应，因此返回的数据会成为响应体，因为 Nitro 会序列化处理程序的结果。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "api-handlers"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "为什么 Nitro 在动态服务器构建中仍支持预渲染？",
    "options": [
      "选定的路由可以被烘焙，而其他路由保持实时",
      "每条路由都必须是静态的",
      "处理程序会被删除",
      "预设变得无关紧要"
    ],
    "correctIndex": 0,
    "explanation": "混合输出同时包含文件与运行时处理程序，因此稳定的路由能获得静态速度，因为它们被提前生成。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "相对于路由，服务器中间件能保证什么？",
    "options": [
      "它在响应发送之后运行",
      "对于匹配的服务器请求，它在路由处理程序之前运行",
      "它只在浏览器中运行",
      "它取代插件"
    ],
    "correctIndex": 1,
    "explanation": "中间件包裹请求处理，因此像设置响应头这样的准备工作会先运行，因为处理程序在下游执行。",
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
    "question": "为什么同一批 Nitro 处理程序可以部署到多个预设？",
    "options": [
      "预设会重写业务逻辑",
      "处理程序是用 CSS 编写的",
      "处理程序使用可移植的事件 API，而不是特定主机的服务器",
      "Node 在所有地方都被忽略"
    ],
    "correctIndex": 2,
    "explanation": "可移植的 h3 风格处理程序抽象了平台，因此适配器改变的是部署形态，因为逻辑保持与主机无关。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "在 server/api 中，文件名后缀 .get 限制了什么？",
    "options": [
      "把文件限制为页面",
      "把响应限制为 JSON",
      "把处理程序限制为 GET 请求",
      "把路由限制为预渲染"
    ],
    "correctIndex": 2,
    "explanation": "方法后缀把处理程序绑定到特定动词，因此其他方法不会匹配，因为路由包含方法。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "像 [...slug] 这样的全捕获段文件与 [id] 有何不同？",
    "options": [
      "它会禁用路由",
      "它只匹配恰好一个段",
      "它是静态文件",
      "它把一个或多个剩余段捕获为类似数组的参数"
    ],
    "correctIndex": 3,
    "explanation": "全捕获会消耗路径的其余部分，因此嵌套 URL 会以多个段的形式传入，因为通配符跨越斜杠。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "在服务器路由文件名中，[[param]] 表示什么？",
    "options": [
      "该段是可选的",
      "该参数是数字",
      "该路由被预渲染",
      "该处理程序被缓存"
    ],
    "correctIndex": 0,
    "explanation": "双方括号表示可选性，因此无论是否包含该段，路由都能匹配，因为匹配器允许其缺失。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "为什么把 robots.txt 和 sitemap.xml 的处理程序放在 server/routes 下？",
    "options": [
      "它们必须是 Vue 页面",
      "这些根路径位于 /api 命名空间之外",
      "路由文件夹只提供图片",
      "API 无法返回文本"
    ],
    "correctIndex": 1,
    "explanation": "server/routes 映射到根 URL，因此知名文件放在那里，因为 /api 会给它们加上错误的前缀。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "处理程序返回对象通常会产生什么？",
    "options": [
      "一次重定向",
      "一次 HTML 页面渲染",
      "一个 JSON 响应体",
      "一个 CSS 文件"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 会把普通对象序列化为 JSON，因此 API 直接返回数据，因为处理程序就是 HTTP 端点。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "server/api 下的文件夹如何映射到 URL？",
    "options": [
      "文件夹变成查询参数",
      "文件夹被忽略",
      "只有根目录文件参与路由",
      "嵌套文件夹成为 /api 下的嵌套路径段"
    ],
    "correctIndex": 3,
    "explanation": "目录树镜像了 URL 树，因此文件夹的层级意味着路径的层级，因为映射是结构化的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "在服务器路由中，event.context 的作用是什么？",
    "options": [
      "每个请求一份、由中间件和处理程序共享的容器",
      "一个全局数据库",
      "浏览器存储",
      "一个 CSS 作用域"
    ],
    "correctIndex": 0,
    "explanation": "上下文随单个请求传递，因此中间件可以把数据传给处理程序，因为它们共享同一个事件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "为什么为删除端点使用方法后缀，例如 .delete？",
    "options": [
      "它在运行时删除文件",
      "它在文件层面记录并限制允许的动词",
      "它缓存响应",
      "它让路由变为静态"
    ],
    "correctIndex": 1,
    "explanation": "动词后缀编码了约定，因此客户端只有使用预期的方法才能匹配，因为路由会检查它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "server/routes 与 server/middleware 有何区别？",
    "options": [
      "两者完全相同",
      "中间件响应路径，路由进行拦截",
      "路由响应特定路径，中间件先拦截所有匹配的请求",
      "路由在浏览器中运行"
    ],
    "correctIndex": 2,
    "explanation": "中间件在全局包裹处理过程，而路由终结特定路径，因为它们的职责不同。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "middleware"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "为什么为 XML 处理程序显式设置内容类型？",
    "options": [
      "为了隐藏处理程序",
      "为了启用路由",
      "为了永久缓存",
      "好让客户端按 XML 解析响应体，而不是靠猜测"
    ],
    "correctIndex": 3,
    "explanation": "在 JSON API 之外，格式检测很重要，因此响应头会告知使用方载荷的类型，因为仅凭响应体可能有歧义。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "在缓存的 Nitro 处理器中，maxAge 是什么意思？",
    "options": [
      "页面可以有多旧",
      "客户端缓存 cookie 的时间",
      "构建时长",
      "存储的响应在重新计算前保持新鲜的时间"
    ],
    "correctIndex": 3,
    "explanation": "TTL 限制了新鲜度，因此在超过 maxAge 之后，处理器会重新计算，因为存储的值已过期。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "SWR 条目过期的那一刻会发生什么？",
    "options": [
      "在重新生成新副本的同时继续提供过期内容",
      "请求在重新生成时被阻塞",
      "路由被删除",
      "客户端收到错误"
    ],
    "correctIndex": 0,
    "explanation": "stale-while-revalidate 用即时新鲜度换取可用性，因此第一个迟到的请求会触发后台刷新。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "为什么缓存的 API 响应必须仅凭 URL 就排除每个用户的私有数据？",
    "options": [
      "私有数据不能是 JSON",
      "共享的 URL 缓存可能把某个用户的数据提供给另一个用户",
      "缓存禁止使用响应头",
      "URL 是加密的"
    ],
    "correctIndex": 1,
    "explanation": "以 URL 为键的缓存在访问者之间共享，因此个性化负载在其中并不安全，因为键不包含身份信息。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "哪种 routeRule 写法能为 GET API 部分启用 SWR？",
    "options": [
      "definePageMeta cache",
      "runtimeConfig public swr",
      "在该模式的 routeRules 下设置 swr: 秒数",
      "一个 CSS 类"
    ],
    "correctIndex": 2,
    "explanation": "路由规则按模式附加缓存行为，因此在时间窗口内，匹配的 GET 响应会从 Nitro 缓存提供。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "预渲染页面的缓存与实时路由上的 SWR 有何不同？",
    "options": [
      "预渲染按请求刷新",
      "两者完全相同",
      "SWR 在构建时冻结",
      "预渲染在构建时冻结，SWR 在运行时过期后刷新"
    ],
    "correctIndex": 3,
    "explanation": "构建时生成的文件在重新构建前不会改变，而 SWR 条目在过期后会重新生成，因为服务器保持运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "相比返回数据的普通处理器，defineCachedEventHandler 增加了什么？",
    "options": [
      "它用缓存选项存储并重放响应",
      "它在浏览器中渲染",
      "它禁用路由",
      "它加密响应体"
    ],
    "correctIndex": 0,
    "explanation": "缓存包装器管理存储和 TTL，因此重复调用会复用结果，因为包装器拦截了重新计算。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "为什么为缓存的处理器设置与 maxAge 分开的 staleMaxAge？",
    "options": [
      "为了设置 cookie 的生命周期",
      "为了限制过期内容在刷新期间继续提供的最长时间",
      "为了预渲染更多路由",
      "为了更改 URL"
    ],
    "correctIndex": 1,
    "explanation": "过期容忍度是独立的时间窗口，因此客户端只在这段额外时间内继续收到旧数据，因为两种时限是分开的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "对于热门数据，缓存通常对源站/API 负载有什么影响？",
    "options": [
      "对负载没有影响",
      "每个请求执行更多次",
      "在时间窗口内，重复请求的处理器执行次数更少",
      "负载只转移到浏览器"
    ],
    "correctIndex": 2,
    "explanation": "重放会跳过处理器主体，因此上游调用减少，因为缓存响应短路了重新计算。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "什么时候缓存 TTL 应该较短？",
    "options": [
      "从不，长 TTL 总是最好的",
      "对于不可变的版本化资源",
      "对于静态的关于页面",
      "当底层数据经常变化且过期代价很高时"
    ],
    "correctIndex": 3,
    "explanation": "新鲜度要求决定时间窗口，因此快速变化的数据需要短 TTL，因为过期就是刷新触发器。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "什么能使 Nitro SWR 条目失效而无需等待 TTL？",
    "options": [
      "过期和重新验证，或重新部署清空存储",
      "浏览器刷新",
      "CSS 更改",
      "客户端导航"
    ],
    "correctIndex": 0,
    "explanation": "运行时缓存位于服务器存储中，因此只有过期、手动清除途径或重新部署才能清除它们，因为客户端无法更改服务器缓存。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "deployment"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "对于获取数据的页面，Nuxt payload 中存储了什么？",
    "options": [
      "用于水合/导航的带键异步数据结果（及相关状态）",
      "仅 CSS 文本",
      "数据库凭据",
      "服务器源代码"
    ],
    "correctIndex": 0,
    "explanation": "payload 按键携带已获取的值，因此客户端代码无需重新获取就能找到结果，因为两端共享相同的键。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "对于预渲染页面和实时 SSR 页面，提取方式有何不同？",
    "options": [
      "提取仅在开发环境有效",
      "预渲染页面生成单独的 payload 文件，实时 SSR 将 payload 内嵌到 HTML 中",
      "实时页面按请求生成文件",
      "预渲染页面没有 payload"
    ],
    "correctIndex": 1,
    "explanation": "文件适合静态输出，而流式响应将数据内联，因此载体不同，因为其中一种是提前生成的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "为什么单独的 payload 文件有助于静态托管？",
    "options": [
      "路由变得动态",
      "处理器运行更快",
      "HTML 和数据可以作为文件独立缓存和复用",
      "CSS 被移除"
    ],
    "correctIndex": 2,
    "explanation": "静态交付基于文件，因此将数据与标记分离可以让托管方分别正确缓存，因为它们以不同的节奏变化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "caching"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "在水合时，页面代码与 payload 之间必须匹配什么？",
    "options": [
      "图像校验和",
      "CSS 类顺序",
      "服务器主机名",
      "用于存储和读取结果的异步数据键"
    ],
    "correctIndex": 3,
    "explanation": "键就是寻址方案，因此键不匹配就会找不到已存储的数据，因为查找是按键进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "为什么在预渲染页面之间的客户端导航可以避免服务器渲染？",
    "options": [
      "目标 payload 文件提供其数据",
      "浏览器渲染服务器",
      "静态托管方渲染 Vue",
      "API 被嵌入到链接中"
    ],
    "correctIndex": 0,
    "explanation": "生成的 payload 代替了服务器获取，因此页面切换只需加载文件，因为生成过程已预先算好答案。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "当多个共享数据的预渲染页面关闭提取时，什么会被重复？",
    "options": [
      "没有变化",
      "相同的 payload 被内嵌到每个 HTML 文件中",
      "路由成倍增加",
      "仅 CSS 重复"
    ],
    "correctIndex": 1,
    "explanation": "内联 payload 会按文档重复，因此单独的文件避免了把共享数据复制到每个页面。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "哪些获取操作会填充 payload？",
    "options": [
      "图像请求",
      "水合后在 onMounted 中的普通客户端 fetch",
      "渲染期间 useFetch 和 useAsyncData 的结果",
      "CSS 导入"
    ],
    "correctIndex": 2,
    "explanation": "通用的数据组合式函数会序列化结果，因此它们的键会填充 payload，因为渲染时等待了它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "为什么 payload 可以在客户端包含公共 runtimeConfig 值？",
    "options": [
      "服务器把它们隐藏在图像中",
      "它们由 CSS 获取",
      "浏览器猜测它们",
      "它们是用于水合而发送的序列化应用状态的一部分"
    ],
    "correctIndex": 3,
    "explanation": "公共配置随 payload 一起传输，因此客户端代码读取到相同的值，因为序列化包含了公共分支。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "runtime-config"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "在混合应用中导航到未预渲染的 SSR 路由时会发生什么？",
    "options": [
      "服务器渲染或数据请求提供新页面的数据",
      "获取其静态 payload 文件",
      "导航静默失败",
      "错误地复用旧的 payload"
    ],
    "correctIndex": 0,
    "explanation": "实时路由没有预先烘焙的 payload，因此客户端必须获取新数据，因为生成过程从未产出它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "为什么在同一页面的多次部署之间保持 payload 键稳定？",
    "options": [
      "键就是 URL",
      "存储的结果在水合时按键匹配",
      "键加密数据",
      "键设置响应头"
    ],
    "correctIndex": 1,
    "explanation": "保持稳定维护了查找约定，因此序列化的结果能被找到，因为键名就是索引。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "是什么让 users.vue 加上 users/profile.vue 成为嵌套路由而不是两个同级路由？",
    "options": [
      "两个文件在文件系统中共享同一前缀",
      "父页面为 profile 内容渲染子出口",
      "Vue Router 按名称自动嵌套",
      "profile 由 users 导入"
    ],
    "correctIndex": 1,
    "explanation": "嵌套要求父级承载其子级，因此 users.vue 充当类似布局的外壳，因为其中的 NuxtPage 渲染匹配的子级。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "definePageMeta 在没有 import 语句的情况下做什么？",
    "options": [
      "它注册一个插件",
      "它获取数据",
      "它是 Nuxt 转换为路由 meta 的编译器宏",
      "它创建一个布局文件"
    ],
    "correctIndex": 2,
    "explanation": "宏会被框架编译掉，因此 meta 能到达路由器，因为 Nuxt 在构建时扫描该调用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "为什么仅更改动态参数时，默认情况下页面组件并不总会重新挂载？",
    "options": [
      "NuxtPage 禁用了响应性",
      "参数由服务器缓存",
      "页面是静态的",
      "当路由记录保持不变时，Vue 复用组件实例"
    ],
    "correctIndex": 3,
    "explanation": "同记录导航会复用实例，因此除非设置了 key，setup 不会重新运行，因为 Vue 路由器复用了组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "在 NuxtPage 上，基于 fullPath 的 pageKey 能实现什么？",
    "options": [
      "当完整路径变化时强制创建新的页面实例",
      "加密路由",
      "预渲染页面",
      "更改 URL"
    ],
    "correctIndex": 0,
    "explanation": "按路径设置 key 使每个 URL 成为不同的实例，因此参数变化会重新挂载，因为 Vue 通过 key 追踪身份。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "在标准 Nuxt 应用中，未匹配的 URL 会落到哪里？",
    "options": [
      "一个生成的空白页面",
      "错误处理流程，通常是 404 错误页面",
      "app.vue 内容不变",
      "仅最近的布局"
    ],
    "correctIndex": 1,
    "explanation": "没有匹配的页面意味着路由失败，因此由错误路径响应，因为没有可渲染的组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "根目录下的 pages/index.vue 与 pages.vue 有什么区别？",
    "options": [
      "pages.vue 仅用于 404",
      "两者完全相同",
      "index.vue 是 / 的子级，根目录的 pages.vue 会包裹所有子路由",
      "index.vue 不能有 meta"
    ],
    "correctIndex": 2,
    "explanation": "根目录的 pages.vue 会成为父级外壳，而 index.vue 仅是首页路由，因为嵌套是结构性的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "为什么为文档部分放置一个通配页面文件？",
    "options": [
      "它缓存页面",
      "它校验 id",
      "它使路由变为静态",
      "它在一个组件中捕获任意剩余路径段"
    ],
    "correctIndex": 3,
    "explanation": "文档路径深度不一，因此一个通配组件就能处理它们，因为该参数收集剩余部分。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "definePageMeta 中的 alias 增加了什么？",
    "options": [
      "另一个解析到同一页面路由的 URL",
      "一个重定向响应",
      "第二份组件副本",
      "一个布局"
    ],
    "correctIndex": 0,
    "explanation": "别名为一个记录注册额外路径，因此两个 URL 都会渲染该页面，因为路由器能匹配其中任意一个。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Nuxt 如何知道 pages/ 下的文件应该成为路由？",
    "options": [
      "它被列在路由清单中",
      "它相对于 pages/ 的路径被转换为路由记录",
      "App.vue 导入它",
      "服务器路由声明它"
    ],
    "correctIndex": 1,
    "explanation": "基于文件的路由从位置推导记录，因此添加文件就足够了，因为构建扫描会创建条目。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "当没有子路由匹配父页面时，NuxtPage 的默认内容是什么？",
    "options": [
      "重复默认布局",
      "必然是 404 错误",
      "父页面以空的子出口渲染",
      "屏幕上什么都没有"
    ],
    "correctIndex": 2,
    "explanation": "父路由可以在没有子级的情况下匹配，因此其出口保持为空，因为未选中任何嵌套记录。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "页面内容是如何进入布局组件的？",
    "options": [
      "作为子路由记录",
      "通过名为 page 的属性",
      "通过 NuxtLayout 渲染的默认插槽",
      "只能通过 Teleport"
    ],
    "correctIndex": 2,
    "explanation": "布局是带插槽的包装组件，因此匹配到的页面会渲染在其中，因为 NuxtLayout 会把它作为插槽内容传入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "为什么共享布局通常在客户端导航时保持不变？",
    "options": [
      "每次点击页面都会替换布局",
      "布局是静态 HTML",
      "导航会重新加载一切",
      "对于同级页面，布局组件实例不会重新挂载"
    ],
    "correctIndex": 3,
    "explanation": "同一个布局记录会复用实例，因此头部状态得以保留，因为 Vue 会保持组件处于挂载状态。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "performance"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "强制更改布局 key 能达到什么效果？",
    "options": [
      "以全新的本地状态重新挂载布局",
      "隐藏布局",
      "预渲染它",
      "禁用插槽"
    ],
    "correctIndex": 0,
    "explanation": "新的 key 意味着新的实例，因此 setup 状态会重置，因为 Vue 把不同的 key 视为不同的组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "布局名称是如何从文件名推导出来的？",
    "options": [
      "只有小写单词才有效",
      "kebab-case 文件名会映射为 camelCase 布局名",
      "名称来自页面 meta",
      "文件名会变成 URL"
    ],
    "correctIndex": 1,
    "explanation": "文件命名会转换为标识符，因此 my-layout 会解析为 myLayout，因为 Nuxt 会规范化基础名称。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "为什么 error.vue 可能避开默认布局？",
    "options": [
      "布局无法渲染错误",
      "错误页面禁止使用插槽",
      "出错的布局本身可能就是错误来源",
      "SSR 要求使用裸页面"
    ],
    "correctIndex": 2,
    "explanation": "复用损坏的外壳有再次失败的风险，因此错误页面会独立渲染，因为布局不可信。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "当不存在 layouts 文件夹时，NuxtLayout 的作用是什么？",
    "options": [
      "App.vue 会被绕过",
      "路由会失败",
      "会生成默认布局",
      "页面在没有包装布局的情况下渲染"
    ],
    "correctIndex": 3,
    "explanation": "布局是可选的壳，因此缺少它只意味着页面裸渲染，因为 NuxtLayout 没有可插入的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "为什么把需要鉴权的界面外框放在布局里，而不是每个页面里？",
    "options": [
      "使用该布局的所有页面共享这个外壳及其逻辑，且只维护一次",
      "布局会绕过中间件",
      "页面不能有头部",
      "界面外框会变成静态的"
    ],
    "correctIndex": 0,
    "explanation": "共享结构只存在一份，因此页面会继承受过鉴权保护的外壳，因为布局包裹了每个页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "middleware"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "在 definePageMeta 中设置 layout: false 对该页面意味着什么？",
    "options": [
      "默认布局应用两次",
      "没有布局包裹该页面",
      "必须有一个裸布局文件",
      "SSR 被禁用"
    ],
    "correctIndex": 1,
    "explanation": "false 表示完全退出包裹，因此页面会单独渲染，因为没有选中任何布局记录。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "布局与带 NuxtPage 的父页面有何不同？",
    "options": [
      "布局只能在服务端运行",
      "它们是同一种组件类型",
      "布局包裹页面但不是路由，父页面本身就是一个路由",
      "父页面不能有模板"
    ],
    "correctIndex": 2,
    "explanation": "布局拥有路由之外的界面外框，而父页面会匹配 URL，因为只有页面才是路由记录。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "为什么布局状态可能不是存放逐页面数据的好地方？",
    "options": [
      "页面会覆盖布局",
      "布局不能持有 ref",
      "那里的状态只在服务端",
      "布局会跨页面持续存在，因此其状态比页面存活更久"
    ],
    "correctIndex": 3,
    "explanation": "跨导航的持久性意味着旧值会残留，因此页面专属数据应放在页面中，因为布局不会按路由重置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "state-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": ".client.vue 和 .server.vue 后缀控制什么？",
    "options": [
      "仅控制懒加载",
      "CSS 作用域",
      "路由匹配",
      "组件是仅在客户端渲染还是仅在服务端渲染"
    ],
    "correctIndex": 3,
    "explanation": "后缀按环境划分渲染，因此存在仅服务端和仅客户端的组件，因为有些代码无法在所有环境运行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "为什么 .client.vue 组件不出现在 SSR HTML 中？",
    "options": [
      "它只能在浏览器中挂载，因此服务端输出会留下占位符",
      "Nuxt 会删除客户端组件",
      "它会变成 CSS",
      "它会被预渲染"
    ],
    "correctIndex": 0,
    "explanation": "仅浏览器可用的代码可能会访问 window，因此 SSR 会跳过它，因为服务端无法执行那个环境。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "pathPrefix false 对嵌套组件有什么改变？",
    "options": [
      "文件夹会变成路由",
      "名称只使用文件名，不带文件夹前缀",
      "组件变为全局组件",
      "必须显式导入"
    ],
    "correctIndex": 1,
    "explanation": "加前缀是可选的配置，因此禁用它会让名称变短，因为解析时不再前置文件夹片段。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "模板中 kebab-case 和 PascalCase 两种标签写法有什么关系？",
    "options": [
      "kebab-case 会变成路由",
      "在 Nuxt 中只有 PascalCase 有效",
      "两者都能解析到同一个自动导入的组件",
      "大小写会产生重复"
    ],
    "correctIndex": 2,
    "explanation": "Vue 的模板解析对大小写是灵活的，因此 app-button 能找到 AppButton，因为 Nuxt 注册的是规范化后的名称。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "两个组件解析到同一个名称会带来什么风险？",
    "options": [
      "属性会合并",
      "路由会合并",
      "CSS 会合并",
      "解析存在歧义，由扫描优先级决定或给出警告"
    ],
    "correctIndex": 3,
    "explanation": "一个标签无法可预测地绑定两个来源，因此重复注册会冲突，因为标识符必须唯一。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "为什么要通过配置扫描自定义组件目录？",
    "options": [
      "项目可以把组件组织在默认文件夹之外",
      "默认文件夹会停止工作",
      "组件会变成路由",
      "会启用 SSR"
    ],
    "correctIndex": 0,
    "explanation": "扫描基于位置，因此额外的目录会扩展注册范围，因为 Nuxt 只会自动导入它扫描到的东西。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "仅服务端组件放弃了什么？",
    "options": [
      "HTML 输出",
      "该子树的客户端交互性和水合",
      "属性",
      "插槽"
    ],
    "correctIndex": 1,
    "explanation": "服务端组件渲染 HTML 而不创建客户端实例，因此它们用响应性换取服务端输出，因为不会发生水合。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "为什么 Lazy 前缀对很少打开的模态框组件很有用？",
    "options": [
      "它会移除属性",
      "它会预渲染模态框",
      "它的代码块只在首次渲染时下载",
      "它会加密代码"
    ],
    "correctIndex": 2,
    "explanation": "懒解析会推迟加载，因此打包产物会等到需要时才加载，因为该组件是有条件显示的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "组件目录条目上的 global: true 意味着什么？",
    "options": [
      "它们跳过扫描",
      "它们变成路由",
      "它们只在服务端运行",
      "这些组件会为模板全局注册"
    ],
    "correctIndex": 3,
    "explanation": "全局注册把可用范围扩大到局部作用域之外，因此使用它们无需局部导入，因为应用会在各处注册它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "插槽如何让布局和包装组件保持通用？",
    "options": [
      "父组件提供命名的内容区域，由子组件渲染",
      "插槽会变成路由",
      "插槽存储状态",
      "插槽会禁用属性"
    ],
    "correctIndex": 0,
    "explanation": "插槽出口接收外部标记，因此包装组件可以灵活组合，因为内容的所有权仍属于父组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "命名良好的 Nuxt 组合式函数通常以什么开头？",
    "options": [
      "use，并与其导出的函数名一致，以便自动导入",
      "get，像 REST 动词那样",
      "页面名称",
      "组件前缀"
    ],
    "correctIndex": 0,
    "explanation": "自动导入依据导出的名称，因此 useX 既表达意图又能可预测地注册，因为约定是基于名称的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "为什么组合式函数只能在 setup 期间可靠地调用生命周期钩子？",
    "options": [
      "钩子是 CSS",
      "钩子需要活动的组件实例上下文",
      "组合式函数在挂载之后运行",
      "Nuxt 禁止使用函数"
    ],
    "correctIndex": 1,
    "explanation": "Vue 在 setup 期间跟踪当前实例，因此钩子能够注册，因为上下文只在那里同步存在。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "如果从响应式的组合式函数结果中解构出返回的 ref 会怎样？",
    "options": [
      "值会全局冻结",
      "ref 会变成路由",
      "除非正确保留 ref 或解包，否则响应性可能丢失",
      "每次读取都会重新运行 setup"
    ],
    "correctIndex": 2,
    "explanation": "普通解构会切断 ref 对象，因此更新不再传播，因为绑定不再跟踪来源。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "为什么要在组合式函数内部组合其他组合式函数？",
    "options": [
      "为了跳过 setup",
      "为了创建路由",
      "为了隐藏文件",
      "为了以一致的方式复用状态和请求等共享逻辑"
    ],
    "correctIndex": 3,
    "explanation": "分层辅助函数共享行为，因此复杂功能由原语构建，因为每一层都能独立使用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "单例模块状态与每次调用生成的组合式函数状态有何区别？",
    "options": [
      "模块作用域由所有调用者共享，每次调用的 ref 则各自独立",
      "两者完全相同",
      "单例只在服务端运行",
      "每次调用的状态是全局的"
    ],
    "correctIndex": 0,
    "explanation": "作用域决定共享方式，因此模块级 ref 会按设计在组件之间泄漏，因为每个模块只有一个变量。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "当 SSR 数据很重要时，为什么必须在 setup 中等待异步组合式函数？",
    "options": [
      "CSS 要求使用异步",
      "等待会阻塞渲染，直到首个 HTML 所需的数据解析完成",
      "服务端会跳过 Promise",
      "客户端会缓存 Promise"
    ],
    "correctIndex": 1,
    "explanation": "顶层 await 会挂起组件，因此 SSR 会包含结果，因为渲染会等待解析完成。",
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
    "question": "useRequestURL 能提供相对路由信息无法提供的什么？",
    "options": [
      "客户端 cookie",
      "数据库行",
      "SSR 期间当前请求的绝对源地址",
      "静态资源"
    ],
    "correctIndex": 2,
    "explanation": "SSR 处理器知道完整的请求 URL，因此可以构建绝对链接，因为服务端能看到协议和主机。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "为什么一个组合式函数文件中的多个导出都会变成可自动导入的？",
    "options": [
      "Nuxt 随机挑选一个",
      "只扫描默认导出",
      "文件名限制了导出",
      "扫描会注册每个导出，而不只是带 use 前缀的导出"
    ],
    "correctIndex": 3,
    "explanation": "注册表索引的是具名导出，因此每个都会变成全局可用，因为扫描基于导出。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "在 SSR 组合式函数中使用模块级状态有什么危险？",
    "options": [
      "它可能在同一服务器的并发请求之间泄漏值",
      "它总是会被序列化",
      "它会禁用 setup",
      "它会预渲染页面"
    ],
    "correctIndex": 0,
    "explanation": "服务端进程会处理大量请求并共享模块，因此顶层可变状态会跨请求传递，因为实例并非隔离。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-state"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "何时应该在组合式函数中读取浏览器 API？",
    "options": [
      "在模块顶层",
      "在 onMounted 或仅客户端分支中",
      "在 SSR setup 期间",
      "在服务端处理器中"
    ],
    "correctIndex": 1,
    "explanation": "挂载保证处于浏览器环境，因此在那里访问 window 是安全的，因为 setup 可能在服务端运行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "为什么提供的插件值按惯例以 $ 开头？",
    "options": [
      "为了把它们变成 CSS 类",
      "为了将它们与应用属性区分到独立命名空间，并表明它们是注入的",
      "为了加密这些值",
      "为了预渲染插件"
    ],
    "correctIndex": 1,
    "explanation": "该前缀用于标记注入的服务，因此可以避免与用户属性发生冲突，因为这个命名空间按约定是保留的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "在插件上设置 parallel: true 在启动时会带来什么效果？",
    "options": [
      "重复执行它的初始化",
      "只在浏览器中加载它",
      "允许该插件与其他并行插件同时运行",
      "全局禁用排序"
    ],
    "correctIndex": 2,
    "explanation": "并行插件可以相互重叠执行，因此启动时间可能缩短，因为对于相互独立的插件去掉了顺序等待。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "dependsOn 在插件之间保证了什么？",
    "options": [
      "两者都变成仅客户端运行",
      "插件共享状态",
      "顺序按字母排列",
      "具名插件在依赖它的插件运行之前完成"
    ],
    "correctIndex": 3,
    "explanation": "依赖关系会将一个子图串行化，因此即使并行执行顺序也能保持，因为依赖方会等待具名的前置插件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "为什么通用插件在 SSR 首次加载时会运行两次？",
    "options": [
      "一次在服务端，一次在客户端应用创建时",
      "因为 HMR",
      "在服务端运行两次",
      "仅在开发者工具中运行"
    ],
    "correctIndex": 0,
    "explanation": "跨越边界存在两个应用实例，因此通用初始化会在两侧分别执行，因为服务端和客户端各自创建一个应用。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "插件如何监听整个应用范围的生命周期事件？",
    "options": [
      "通过 CSS 选择器",
      "通过 nuxtApp.hook 使用具名的应用钩子",
      "仅通过路由文件",
      "通过公共静态资源"
    ],
    "correctIndex": 1,
    "explanation": "钩子总线会广播生命周期事件，因此插件可以响应 created 和 mounted 阶段，因为注册是基于事件的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "为什么放在 $provides 上的状态不会自动从服务端共享到客户端？",
    "options": [
      "provide 只适用于 CSS",
      "插件是静态的",
      "服务端和客户端是独立的应用实例，插件也分别运行",
      "Nuxt 会克隆单例"
    ],
    "correctIndex": 2,
    "explanation": "每一侧都运行自己的插件，因此值必须显式序列化，因为实例之间不共享内存。",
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
    "question": "enforce: 'post' 会把插件移向哪个位置？",
    "options": [
      "中间件",
      "仅客户端执行",
      "预渲染输出",
      "插件执行顺序的末尾"
    ],
    "correctIndex": 3,
    "explanation": "后置插件会在其他插件之后运行，因此它们可以基于已提供的值构建，因为顺序保证了前置插件已经执行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "为什么通过插件而不是在页面内部来注册全局属性？",
    "options": [
      "这样每个组件都能访问同一个已配置的服务",
      "页面无法导入",
      "插件负责渲染标记",
      "服务会变成静态的"
    ],
    "correctIndex": 0,
    "explanation": "集中初始化只需在整个应用范围内注入一次，因此使用方共享同一份配置，因为提供的对象位于应用实例上。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "如果插件初始化在 SSR 期间抛出异常会怎样？",
    "options": [
      "页面照常渲染，毫无察觉",
      "该请求的应用创建失败，由错误处理作出响应",
      "客户端会重试该插件",
      "只有 CSS 受到影响"
    ],
    "correctIndex": 1,
    "explanation": "插件在渲染之前运行，因此抛出异常会中止启动，因为页面无法挂载到已损坏的应用实例上。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "为什么对于很小的配置读取也要保持插件初始化同步？",
    "options": [
      "同步才能启用 SSR",
      "异步插件是被禁止的",
      "避免因并非立即需要的异步工作而延迟应用挂载",
      "这样可以缓存插件"
    ],
    "correctIndex": 2,
    "explanation": "启动过程会等待插件的 promise，因此不必要的 await 会拖慢首次渲染，因为挂载要等待其完成。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "为什么模块会把代码拆分为构建时初始化和运行时文件夹？",
    "options": [
      "CSS 要求这样做",
      "为了把文件数量翻倍",
      "初始化会修改构建配置，运行时组件则在应用中运行",
      "路由需要复制"
    ],
    "correctIndex": 2,
    "explanation": "模块逻辑有两种生命周期，因此注册在构建时发生，而随包发布的代码在之后运行，因为这两个阶段不同。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "用 createResolver 创建的模块解析器有什么作用？",
    "options": [
      "哈希密码",
      "解析 DNS",
      "根据 URL 创建路由",
      "相对于模块实现文件定位文件"
    ],
    "correctIndex": 3,
    "explanation": "模块会在不同项目之间移动，因此相对解析能找到随包发布的文件，因为绝对路径会破坏可移植性。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "nuxt.config 中的模块选项通常如何与默认值合并？",
    "options": [
      "项目配置优先于模块默认值",
      "默认值总是优先",
      "选项会被忽略",
      "只有环境变量有效"
    ],
    "correctIndex": 0,
    "explanation": "用户配置会覆盖随包发布的默认值，因此项目可以自定义模块，因为配置是最后应用的一层。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "在模块中 addImports 有什么作用？",
    "options": [
      "添加页面",
      "注册可组合函数和工具函数以支持自动导入",
      "仅添加 CSS",
      "创建 API 路由"
    ],
    "correctIndex": 1,
    "explanation": "工具包辅助函数扩展了应用的接口面，因此注册的辅助函数会成为全局可用的，因为模块把它们告知了 Nuxt。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "为什么要在模块元信息中声明 Nuxt 版本兼容性？",
    "options": [
      "为了启用预渲染",
      "为了设置应用标题",
      "为了在不支持的框架版本上明确失败",
      "为了缓存模块"
    ],
    "correctIndex": 2,
    "explanation": "API 会在不同大版本之间变化，因此声明支持范围能让 Nuxt 尽早警告，否则不兼容会以难以理解的错误出现。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "相对于模块而言，layer 是什么？",
    "options": [
      "模块就是页面文件夹",
      "它们是同义词",
      "layer 只在浏览器中运行",
      "layer 是可复用的项目切片，模块是构建扩展"
    ],
    "correctIndex": 3,
    "explanation": "layer 提供应用文件和配置，而模块对构建进行编程，因此它们的扩展点不同。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "为什么从模块注册运行时插件，而不是把它复制到 app/plugins 中？",
    "options": [
      "模块会把它与功能一起按版本发布",
      "插件不能存在于应用中",
      "它把插件隐藏在 CSS 中",
      "它跳过 Nuxt"
    ],
    "correctIndex": 0,
    "explanation": "发布包会打包运行时部分，因此用户只需启用模块就能获得相应行为，因为文件随包一起分发。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "在模块初始化中修改 nuxt.options 能实现什么？",
    "options": [
      "编辑浏览器 DOM",
      "读取并调整已解析的项目配置",
      "写入数据库",
      "设置 cookie"
    ],
    "correctIndex": 1,
    "explanation": "初始化会收到已解析的选项，因此模块可以据此调整，因为构建决策需要项目上下文。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "为什么要把模块模板与手写的运行时文件分开？",
    "options": [
      "运行时文件是被禁止的",
      "模板就是 CSS",
      "模板会带着已解析的导入生成到 .nuxt 中",
      "生成过程会跳过 TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "生成的文件可以跨构建边界导入，因此模板把构建初始化与运行时衔接起来，因为路径在生成时就已经解析。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "在配置中禁用一个模块会改变什么？",
    "options": [
      "使用它的页面会被自动修复",
      "它的源文件会被删除",
      "只会移除 CSS",
      "它的初始化和注册会从构建中省略"
    ],
    "correctIndex": 3,
    "explanation": "模块是可选的扩展，因此把它们从列表中移除就会移除其效果，因为没有其他东西会注册它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "数组中的具名中间件按什么顺序运行？",
    "options": [
      "始终并行",
      "按字母倒序",
      "按文件的创建时间",
      "按 definePageMeta 中 middleware 列出的顺序"
    ],
    "correctIndex": 3,
    "explanation": "数组定义了顺序，因此守卫可以可预测地组合，因为每个都会在下一个之前运行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "在路由中间件中，to 和 from 参数分别代表什么？",
    "options": [
      "目标路由对象和当前路由对象",
      "请求体和响应体",
      "props 和 emits",
      "服务端和客户端"
    ],
    "correctIndex": 0,
    "explanation": "导航上下文以路由的形式呈现，因此守卫会检查目标路由和来源路由，因为这些字段携带参数和元信息。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "路由中间件不返回任何值时会对导航产生什么影响？",
    "options": [
      "导航静默中止",
      "导航正常继续",
      "重定向到首页",
      "重新加载页面"
    ],
    "correctIndex": 1,
    "explanation": "返回 undefined 默认表示允许，因此守卫只有返回重定向或中止时才选择拦截，否则流程会继续。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "对于直接的 SSR 请求，全局路由中间件何时运行？",
    "options": [
      "仅在生产环境",
      "仅在点击之后",
      "在服务端进行初始路由解析时，以及客户端的路由切换时",
      "仅对 API 路由"
    ],
    "correctIndex": 2,
    "explanation": "初始导航仍然是一次导航，因此全局守卫会在服务端运行，因为第一个路由是在那里解析的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "为什么在鉴权中间件中要保护登录页以免出现重定向循环？",
    "options": [
      "重定向会被缓存",
      "登录禁止使用 cookie",
      "全局中间件会跳过登录页",
      "未认证用户必须能够访问登录页本身"
    ],
    "correctIndex": 3,
    "explanation": "无差别的重定向会把目标页面也困住，因此设置例外可以防止循环，因为守卫和目标必须不同。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "definePageMeta 中的内联匿名中间件有什么独特之处？",
    "options": [
      "可以直接列出一个函数，而不是具名文件",
      "它只在服务端运行",
      "它跳过路由对象",
      "它会变成一个插件"
    ],
    "correctIndex": 0,
    "explanation": "meta 数组接受函数，因此页面级守卫不需要中间件文件，因为定义是内联的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "为什么路由中间件中不应有繁重的异步工作？",
    "options": [
      "异步是被禁止的",
      "它会把每次导航延迟到其完成",
      "中间件会跳过 suspense",
      "工作会转移到 CSS"
    ],
    "correctIndex": 1,
    "explanation": "导航会等待守卫，因此缓慢的检查会让人感觉卡顿，因为路由器会等待每个中间件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "路由中间件与 Nitro 服务端中间件有何不同？",
    "options": [
      "路由中间件处理 API",
      "它们完全相同",
      "路由中间件守卫 Vue 导航，服务端中间件拦截 HTTP 请求",
      "服务端中间件渲染页面"
    ],
    "correctIndex": 2,
    "explanation": "不同层面的东西共享同一个名称，因此它们的执行点不同，因为一个包裹路由，另一个包裹 HTTP。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "nitro"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "守卫可以用 route.meta 做什么？",
    "options": [
      "使用 CSS 变量",
      "存储密码",
      "预渲染",
      "读取由 definePageMeta 设置的标志位来做决定"
    ],
    "correctIndex": 3,
    "explanation": "meta 是页面级的配置通道，因此守卫会依据它分支，因为页面在那里声明自己的需求。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "为什么要在鉴权中间件中对回跳的查询参数做净化？",
    "options": [
      "开放重定向是一种攻击面",
      "查询就是类型",
      "登录会忽略参数",
      "中间件无法读取查询"
    ],
    "correctIndex": 0,
    "explanation": "用户提供的目标可以跳出站点，因此只允许本地路径的白名单可以防止滥用，因为重定向会遵循所提供的值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "createError 对象由哪些字段构成？",
    "options": [
      "statusCode、statusMessage、fatal 以及可选的 data",
      "只有一个 CSS 类",
      "只有路由参数",
      "Cookie 值"
    ],
    "correctIndex": 0,
    "explanation": "这些字段定义了响应状态和呈现方式，因此处理器借此传达含义，因为错误对象携带了元数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "非致命的 fetch 错误与致命抛出错误有何不同？",
    "options": [
      "两者总是替换页面",
      "非致命错误落入 error ref 供本地处理，致命错误则替换页面",
      "两者都无法被捕获",
      "致命错误只记录日志"
    ],
    "correctIndex": 1,
    "explanation": "严重程度决定作用范围，因此对于 ref 错误可以在本地恢复，因为页面本身仍然存活。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "createError 上的 fatal: true 会带来什么改变？",
    "options": [
      "它会缓存页面",
      "它只会变成控制台警告",
      "错误会逃逸到全屏错误页面",
      "它会预渲染该错误"
    ],
    "correctIndex": 2,
    "explanation": "致命错误会冒泡越过本地处理，因此应用外壳被替换，因为就地恢复已不可能。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "为什么服务器处理器在失败时返回通用的 statusMessage？",
    "options": [
      "为了启用缓存",
      "为了加快响应",
      "为了隐藏状态码",
      "为了避免向客户端泄露内部细节"
    ],
    "correctIndex": 3,
    "explanation": "消息对客户端可见，因此内部信息留在服务器端的日志中，因为泄露会给攻击者可乘之机。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "不带 redirect 的 clearError() 会做什么？",
    "options": [
      "清除错误状态，使应用能够重新渲染",
      "重新加载文档",
      "删除路由",
      "重试失败的 fetch"
    ],
    "correctIndex": 0,
    "explanation": "清除会重置错误边界状态，因此渲染得以恢复，因为 Nuxt 不再持有该失败。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "什么时候行内错误 UI 比 showError 更可取？",
    "options": [
      "用于缺失的路由",
      "用于可恢复的失败，此时页面外壳仍有用途",
      "用于布局崩溃",
      "用于致命的 SSR 失败"
    ],
    "correctIndex": 1,
    "explanation": "本地处理保留上下文，因此当框架仍存活时，重试抽屉胜过整页，因为严重程度较低。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "在 SSR 期间抛出的 404 createError 会伴随什么 HTTP 状态？",
    "options": [
      "总是 500",
      "200 并带有错误横幅",
      "响应为 404",
      "302 跳转到首页"
    ],
    "correctIndex": 2,
    "explanation": "statusCode 决定响应行，因此服务器和爬虫看到的是真实状态，因为 SSR 会提交该状态。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "为什么在服务器上记录详细的错误，然后再抛出一个干净的错误？",
    "options": [
      "错误需要文件",
      "日志取代响应",
      "客户端会读取服务器日志",
      "运维人员需要客户端不应收到的诊断信息"
    ],
    "correctIndex": 3,
    "explanation": "两类受众需要不同的细节，因此日志记录原因，而抛出的消息保持安全，因为披露是受控的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "security"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "createError 上的 data 字段启用了什么？",
    "options": [
      "供错误页面显示的结构化额外细节",
      "请求体",
      "缓存 TTL",
      "路由别名"
    ],
    "correctIndex": 0,
    "explanation": "自定义负载随错误一起传递，因此页面能够说明上下文，因为该对象携带的不只是消息。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "在需要认证的区域，页面应如何处理 401 fetch 错误？",
    "options": [
      "忽略它并渲染空白内容",
      "重定向到登录页或调用 showError，而不是渲染空的私有内容",
      "将其缓存为成功",
      "预渲染它"
    ],
    "correctIndex": 1,
    "explanation": "认证失败是导航层面的问题，因此处理方式会把用户引导出去，因为私有 UI 在没有身份的情况下无法渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "app/error.vue 中什么替换了正常的应用树？",
    "options": [
      "仅页面出口",
      "该错误响应的整个布局/页面渲染",
      "仅头部插槽",
      "什么都不替换，它是页面内部的片段"
    ],
    "correctIndex": 1,
    "explanation": "错误页面代替应用根节点，因此布局被绕过，因为失败可能就涉及它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "在 error.vue 中，error prop 与 useError() 有何关系？",
    "options": [
      "prop 是 CSS，组合式函数是数据",
      "useError 返回一个路由",
      "两者都暴露当前的错误对象",
      "它们是互不相关的系统"
    ],
    "correctIndex": 2,
    "explanation": "同一个错误状态供给两条访问路径，因此任一种读取方式都有效，因为它们反映的是同一个失败。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "哪些错误字段对条件式错误 UI 最有用？",
    "options": [
      "路由文件路径",
      "仅堆栈跟踪",
      "请求 Cookie",
      "statusCode 与 statusMessage"
    ],
    "correctIndex": 3,
    "explanation": "状态字段为人类对失败进行分类，因此据此分支能渲染恰当的文案，因为状态码承载含义。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "为什么在致命错误之后，error.vue 内一个普通的 NuxtLink 指向首页可能不够？",
    "options": [
      "必须先清除致命错误状态，正常路由才能恢复",
      "错误页面中链接被禁用",
      "首页路由被删除",
      "NuxtLink 需要 SSR"
    ],
    "correctIndex": 0,
    "explanation": "错误边界掌控着渲染，因此仅靠导航可能无法脱离，因为需要先由 clearError 释放该状态。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "clearError({ redirect: '/' }) 结合了什么？",
    "options": [
      "仅清除日志",
      "清除错误并导航到目标",
      "服务器重启",
      "预渲染首页"
    ],
    "correctIndex": 1,
    "explanation": "该选项把恢复与路由配对，因此一次调用即可脱离，因为同时请求了状态重置和导航。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Nitro API 的 JSON 错误会通过 app/error.vue 渲染吗？",
    "options": [
      "仅在开发环境",
      "会，总是 HTML",
      "不会，API 处理器直接返回 HTTP 错误，error.vue 处理应用渲染错误",
      "通过布局"
    ],
    "correctIndex": 2,
    "explanation": "不同的层处理不同的失败，因此 API JSON 保持 API 形态，因为 error.vue 是一个 Vue 根组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "server-api"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "为什么应避免在 error.vue 内获取共享布局数据？",
    "options": [
      "获取会导致重定向",
      "错误页面根本无法获取",
      "数据是加密的",
      "出错的子树可能正是提供该数据的地方"
    ],
    "correctIndex": 3,
    "explanation": "破损外壳的依赖并不可靠，因此独立的静态 UI 更安全，因为错误路径必须尽量减少假设。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "error.vue 中针对 404 的区块应以什么为判断依据？",
    "options": [
      "error.statusCode === 404",
      "路由名长度",
      "用户代理",
      "图片是否存在"
    ],
    "correctIndex": 0,
    "explanation": "状态码将未找到与其他失败区分开，因此分支以状态码为依据，因为文案因原因而异。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "为什么要在自定义错误页面中包含恢复操作？",
    "options": [
      "SEO 需要链接",
      "用户需要一条回到可用路由的路径",
      "错误必须记录日志",
      "布局需要按钮"
    ],
    "correctIndex": 1,
    "explanation": "死胡同会让访客滞留，因此 clearError 操作能恢复流程，因为它们重置了边界状态。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "当不存在 app/error.vue 时，默认错误页面是什么？",
    "options": [
      "首页",
      "空白的白页",
      "Nuxt 内置的带样式错误渲染",
      "页面返回 JSON 响应"
    ],
    "correctIndex": 2,
    "explanation": "框架自带一个回退 UI，因此错误仍能合理呈现，因为 Nuxt 提供了默认根节点。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "同一路径中的多个动态段如何表现？",
    "options": [
      "它们合并为一个字符串",
      "只捕获第一个段",
      "每个带括号的段都成为各自命名的参数",
      "它们变成查询参数"
    ],
    "correctIndex": 2,
    "explanation": "每个方括号都命名一个捕获，因此嵌套资源会暴露每个 id，因为解析器逐段绑定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "路径参数与查询字符串值有何区别？",
    "options": [
      "查询值构成路由",
      "它们完全相同",
      "参数是加密的",
      "参数是结构性段，查询值是 ? 之后的可选附加项"
    ],
    "correctIndex": 3,
    "explanation": "段的位置定义了参数，而查询是辅助性的，因此匹配取决于参数，因为路由模式包含了它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "为什么在详情页中要响应式地侦听 route.params？",
    "options": [
      "组件实例在参数变化时被复用",
      "参数是静态字符串",
      "每次导航都会重新运行 setup",
      "Vue 要求使用侦听器"
    ],
    "correctIndex": 0,
    "explanation": "同记录导航会复用 setup，因此侦听器会重新获取，因为一次性读取在标识变化后会失效。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "在 useRoute 中，全捕获参数是什么类型？",
    "options": [
      "一个数字计数",
      "剩余段字符串组成的数组（或根据访问方式呈现为字符串形式）",
      "一个文件对象",
      "始终存在的 undefined"
    ],
    "correctIndex": 1,
    "explanation": "剩余的段按顺序汇集，因此嵌套路径以序列形式到达，因为通配符捕获了每一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "为什么在把 id 参数当作代码处理时要保留前导零？",
    "options": [
      "Vue 会去除零",
      "数字会保留零",
      "参数是字符串，前导零是有意义的文本",
      "URL 中的 id 是整数"
    ],
    "correctIndex": 2,
    "explanation": "文本会保留格式，因此过早转换会丢失信息，因为数值解析会丢弃前导零。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "typescript-support"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "基于文件的路由通常为 users/[id].vue 推导出什么路由名？",
    "options": [
      "总是 index",
      "仅未命名路由",
      "文件哈希",
      "根据路径段生成的 users-id 风格名称"
    ],
    "correctIndex": 3,
    "explanation": "名称由段生成，因此链接可以使用它们，因为可预测的命名有助于编程式导航。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "什么时候可选段比必需段更合适？",
    "options": [
      "当基础路径本身就是一个有意义的路由时",
      "当 id 是必需的时候",
      "从不，可选段是无效的",
      "当参数必须是数字时"
    ],
    "correctIndex": 0,
    "explanation": "可选段同时匹配两种深度，因此列表页可以共享详情组件，因为缺失也是一种有效状态。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "为什么在把参数用作数据库键之前要校验它？",
    "options": [
      "参数是可信的",
      "格式错误的值应干净地返回 404，而不是查询无意义的内容",
      "数据库拒绝字符串",
      "路由会自动校验"
    ],
    "correctIndex": 1,
    "explanation": "URL 输入不可信，因此防护性检查可避免无效查询，因为任何文本都可能占据一个段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "动态段与静态同级文件如何交互？",
    "options": [
      "两者一起渲染",
      "动态总是优先于静态",
      "静态名称通常在其精确路径上优先",
      "静态文件被忽略"
    ],
    "correctIndex": 2,
    "explanation": "精确匹配更为具体，因此路由优先选择它们，因为具体性排序解决了歧义。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "route.fullPath 包含哪些单独 params 不包含的内容？",
    "options": [
      "组件源码",
      "仅模式",
      "服务器响应头",
      "访问时的查询字符串和哈希"
    ],
    "correctIndex": 3,
    "explanation": "fullPath 是具体的 URL，因此它携带了超出捕获段的额外内容，因为它代表实际位置。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "useAsyncData 的 status 字段报告什么？",
    "options": [
      "缓存命中次数",
      "CSS 的 HTTP 状态",
      "路由匹配质量",
      "获取生命周期的 idle、pending、success 或 error 状态"
    ],
    "correctIndex": 3,
    "explanation": "status 反映异步进度，因此 UI 可以据此分支，因为四种状态描述了请求的整个过程。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "useAsyncData 中 default() 选项提供什么？",
    "options": [
      "handler 解析完成前的数据值",
      "路由回退值",
      "重试策略",
      "缓存键"
    ],
    "correctIndex": 0,
    "explanation": "默认值填充等待区间，因此模板渲染占位内容，因为数据一开始就是所提供的值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "useAsyncData 上的 watch 选项把重新获取绑定到什么？",
    "options": [
      "滚动位置",
      "选定的响应式来源，其变化会重新执行 handler",
      "CSS 类",
      "服务器重启"
    ],
    "correctIndex": 1,
    "explanation": "watch 注册依赖，因此变化会立即重新运行，因为这些来源被声明为触发器。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "execute 的角色与 refresh 有何不同？",
    "options": [
      "execute 是 CSS",
      "它们在所有版本中都相反",
      "execute 运行时遵循 immediate 守卫等选项，refresh 强制重新运行进行中的获取",
      "refresh 只清除缓存"
    ],
    "correctIndex": 2,
    "explanation": "两者都以不同的语义触发工作，所以选择很重要，因为 execute 遵循获取配置，而 refresh 重新获取当前状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "immediate: false 在 setup 时阻止什么？",
    "options": [
      "水合",
      "SSR 本身",
      "类型检查",
      "handler 自动运行"
    ],
    "correctIndex": 3,
    "explanation": "手动控制会推迟首次运行，因此 setup 完成时保持 idle，因为执行等待显式调用。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "为什么给列表页的 useAsyncData 使用由参数派生的键？",
    "options": [
      "每组参数都有自己的缓存条目",
      "键会变成 URL",
      "键会加密过滤器",
      "键总是禁用去重"
    ],
    "correctIndex": 0,
    "explanation": "带键的身份区分不同变体，因此切换参数会显示正确的缓存数据，因为条目按键寻址。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "dynamic-routes"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "lazy: true 对导航阻塞有什么改变？",
    "options": [
      "获取被禁用",
      "导航不会因等待获取而被阻塞",
      "完全跳过 SSR",
      "数据变为静态"
    ],
    "correctIndex": 1,
    "explanation": "lazy 将路由提交与完成解耦，因此页面先渲染外壳，因为 handler 在后台解析。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "transform 相对于存储数据在何时运行？",
    "options": [
      "只在服务器上运行一次",
      "在 CSS 渲染之后",
      "在原始 handler 结果存入 data 之前",
      "只在模板上"
    ],
    "correctIndex": 2,
    "explanation": "转换塑造存储内容，因此消费者看到映射后的值，因为原始输出先被处理。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "在 SSR 期间，useAsyncData 的 handler 出错会发生什么？",
    "options": [
      "它变成重定向",
      "它总是让服务器崩溃",
      "它被静默吞入默认值",
      "它被捕获到 error/status 中并序列化传给客户端"
    ],
    "correctIndex": 3,
    "explanation": "错误是异步状态的一部分，因此水合时能知道失败，因为序列化包含错误状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "为什么在 useAsyncData 中优先使用 handler 函数而非裸 promise？",
    "options": [
      "Nuxt 可以重新执行、去重并序列化基于函数的获取",
      "promise 无法 resolve",
      "函数是 CSS",
      "handler 会跳过键"
    ],
    "correctIndex": 0,
    "explanation": "重新执行需要可调用的对象，因此 refresh 可行，因为 handler 能再次运行，而一次性 promise 不能。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "useLazyFetch 相比 useFetch 改变了什么？",
    "options": [
      "初始获取完成时不会阻塞导航",
      "它移除 SSR 数据",
      "它禁用 payload",
      "它只在 CSS 中获取"
    ],
    "correctIndex": 0,
    "explanation": "lazy 变体将提交与完成解耦，因此页面更快绘制，因为数据在导航之后流式到达。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "为什么为外部 API 使用带 baseURL 的 $fetch 实例？",
    "options": [
      "它预渲染调用",
      "它为多次调用集中主机和请求头",
      "它替换路由",
      "它加密令牌"
    ],
    "correctIndex": 1,
    "explanation": "实例选项按调用生效，因此重复的配置只需写一次，因为工厂捕获了默认值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "useFetch 中的 onRequest 拦截器通常做什么？",
    "options": [
      "永久缓存响应",
      "渲染错误页",
      "在请求发送前附加或修改请求头",
      "更改路由"
    ],
    "correctIndex": 2,
    "explanation": "请求钩子在发送前运行，因此可以添加认证头，因为调用即将发出。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "useFetch 选项中的 pick 做什么？",
    "options": [
      "挑选 CSS",
      "挑选路由",
      "选择服务器",
      "从响应中选择要存储的键的子集"
    ],
    "correctIndex": 3,
    "explanation": "pick 精简 payload，因此 data 只保留所需的键，因为存储在获取后应用该选择。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "query 选项与在 URL 中拼接字符串有何不同？",
    "options": [
      "值由获取层编码并结构化",
      "它追加未编码的原始文本",
      "它变成路径",
      "它禁用响应式"
    ],
    "correctIndex": 0,
    "explanation": "结构化的查询处理会编码值，因此参数是安全的，因为序列化集中完成。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "onResponseError 能观察到而 onResponse 不能的什么？",
    "options": [
      "仅成功的 payload",
      "失败的响应及其状态和响应体，用于副作用",
      "CSS",
      "构建警告"
    ],
    "correctIndex": 1,
    "explanation": "错误钩子在拒绝时运行，因此针对失败的日志记录和重定向得以进行，因为分支不同。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "为什么在 useFetch 中以响应式方式传递请求头？",
    "options": [
      "服务器忽略请求头",
      "请求头会变成路由",
      "令牌变化应应用到下一次被 watch 的重新获取",
      "它启用预渲染"
    ],
    "correctIndex": 2,
    "explanation": "响应式来源会重新触发获取，因此会使用新的凭据，因为 watch 包含变化的输入。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "在事件处理器上下文中，$fetch 与 useFetch 有何区别？",
    "options": [
      "useFetch 只在 CSS 中工作",
      "两者都序列化 payload",
      "$fetch 渲染页面",
      "$fetch 是普通请求，不集成 SSR payload"
    ],
    "correctIndex": 3,
    "explanation": "普通 fetch 返回 promise，而 useFetch 注册生命周期状态，因此上下文决定选择，因为 payload 的好处需要该组合式函数。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "useFetch 中带 body 的 method: 'POST' 做什么？",
    "options": [
      "发送一个携带序列化 body 的客户端/服务器请求",
      "预渲染表单",
      "创建路由",
      "无限期缓存"
    ],
    "correctIndex": 0,
    "explanation": "获取选项映射到 HTTP 语义，因此变更随 body 传输，因为请求由选项构建。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "何时 useFetch 比配合 $fetch 的 useAsyncData 更合适？",
    "options": [
      "从不，它们无关",
      "当 URL、方法和 payload 处理直接契合获取选项时",
      "只在 CSS 文件中",
      "只用于静态资源"
    ],
    "correctIndex": 1,
    "explanation": "useFetch 用请求塑形包装了 useAsyncData，因此获益的是更顺手的 URL 处理，因为包装器增加了语义。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "SSR 之后，useState 的初始化函数在客户端何时被调用？",
    "options": [
      "总是，覆盖服务器状态",
      "如果该键的序列化值已存在，则不调用",
      "只在开发者工具中",
      "每次导航之后"
    ],
    "correctIndex": 1,
    "explanation": "payload 状态优先于客户端初始化，因此采用服务器值，因为水合复用了序列化条目。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "普通的 useState 数据在完整重载之间具有什么生命周期？",
    "options": [
      "它持久化在 cookie 中",
      "它持久化在 localStorage 中",
      "它会重置，不会持久化到存储",
      "它持久化在 CDN 中"
    ],
    "correctIndex": 2,
    "explanation": "useState 存在于应用内存和 payload 中，因此重载后从头开始，因为没有持久化存储支撑它。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "为什么 useState 接受初始化函数而不是现成的值？",
    "options": [
      "它启用预渲染",
      "函数会序列化为状态",
      "值必须是函数",
      "创建是惰性且感知服务器的，避免无谓工作和不匹配"
    ],
    "correctIndex": 3,
    "explanation": "惰性初始化只在键首次创建时运行，因此未使用的键没有开销，且服务器端创建受到控制。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "如果两个功能意外地以不同结构复用了同一个 useState 键，会发生什么？",
    "options": [
      "它们共用并破坏同一个槽位",
      "Nuxt 按组件命名空间隔离",
      "键会按文件自动加前缀",
      "类型会安全合并"
    ],
    "correctIndex": 0,
    "explanation": "键是全局地址，因此冲突会造成存储别名，因为身份仅由键决定。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "通过 useState 数组进行嵌套修改时如何保持响应式？",
    "options": [
      "数组在每次读取时被复制",
      "存储的值是 Vue 响应式代理",
      "SSR 在修改时序列化",
      "push 绕过响应式"
    ],
    "correctIndex": 1,
    "explanation": "useState 以响应式方式包装值，因此深层变化会通知，因为 ref 持有的是代理。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "在 SSR 文档中，useState 数据出现在哪里？",
    "options": [
      "在 CSS 文件中",
      "只在 cookie 中",
      "在用于水合的序列化 payload/state 中",
      "在响应头中"
    ],
    "correctIndex": 2,
    "explanation": "状态随 payload 传输，因此客户端水合会采用它，因为序列化携带了带键的值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "payload-extraction"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "为什么对于按请求的数据，useState 优于模块单例？",
    "options": [
      "SSR 禁止模块",
      "单例总是更快",
      "模块无法持有 ref",
      "状态按应用/请求实例划分作用域"
    ],
    "correctIndex": 3,
    "explanation": "按请求的作用域防止跨请求泄漏，因此值保持隔离，因为每次渲染都有自己的存储。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "返回 useState 值的分离副本会破坏什么？",
    "options": [
      "与共享响应式状态的实时链接",
      "序列化",
      "键注册",
      "水合键"
    ],
    "correctIndex": 0,
    "explanation": "副本切断了 ref，因此更新不再传播，因为消费者持有的是快照而非来源。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "对于某个偏好设置，何时 cookie 存储会优于 useState？",
    "options": [
      "用于瞬时的悬停状态",
      "当它必须在重载后保留且在 SSR 期间可读时",
      "用于计算的总计值",
      "用于组件内部的标志位"
    ],
    "correctIndex": 1,
    "explanation": "cookie 随请求到达，因此 SSR 可以读取它们，且重载后会保留，因为持久化在浏览器 cookie 存储中。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "为什么保持 useState 键具有描述性并带命名空间？",
    "options": [
      "键会设置 cookie",
      "键会变成 URL",
      "易冲突的全局键是主要故障来源",
      "键是 CSS"
    ],
    "correctIndex": 2,
    "explanation": "全局寻址要求明确意图，因此命名规范能防止别名，因为没有自动作用域。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "哪种存储适合在 SSR 期间以及跨刷新都需要保留的值？",
    "options": [
      "仅 useState",
      "普通的本地 ref",
      "useCookie 状态",
      "模块变量"
    ],
    "correctIndex": 2,
    "explanation": "Cookie 随请求传输并持久保存在浏览器中，因此刷新后 SSR 仍能读取它们，因为 Cookie 存储是持久的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "什么时候专用的 Pinia store 优于分散的 useState 键？",
    "options": [
      "用于 CSS 变量时",
      "用于单个开关时",
      "用于每请求的服务器数据时",
      "当许多组件共享带 action 的结构化状态且有工具需求时"
    ],
    "correctIndex": 3,
    "explanation": "Store 用于组织复杂的共享状态，因此规模增长时值得使用，因为没有结构时分散的键会变得难以维护。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "storeToRefs 保留了什么，而普通解构会丢失？",
    "options": [
      "单个 store 字段的响应性",
      "服务端序列化",
      "Cookie 持久化",
      "路由参数"
    ],
    "correctIndex": 0,
    "explanation": "ref 始终与 store 状态保持链接，因此更新能够传播，因为 toRefs 返回的是实时绑定而非快照。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "@pinia/nuxt 如何把 SSR 的 store 状态带到客户端？",
    "options": [
      "Store 通过 cookie 同步",
      "它把初始 store 状态序列化进 payload",
      "客户端重新获取所有 action",
      "状态存放在 CSS 中"
    ],
    "correctIndex": 1,
    "explanation": "Payload 序列化在实例之间架起桥梁，因此水合时会采用服务端状态，因为该模块会将其输出。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "payload-extraction"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "哪种状态应当以普通 ref 的形式保持组件本地？",
    "options": [
      "跨页面的登录用户",
      "全应用共享的购物车合计",
      "仅一个组件使用的悬停/打开标志",
      "主题偏好"
    ],
    "correctIndex": 2,
    "explanation": "作用域应与共享范围匹配，因此单组件的 UI 状态保持本地，因为更广泛的共享需要共享来源。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "useCookie 的 default() 在首次访问时提供什么？",
    "options": [
      "预渲染内容",
      "服务器密钥",
      "会话 ID",
      "在实际设置 cookie 之前使用的值"
    ],
    "correctIndex": 3,
    "explanation": "默认值为不存在的 cookie 提供初始内容，因此首次渲染也有值，因为此时还没有存储任何内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "为什么后续请求中服务器能看到 cookie 状态？",
    "options": [
      "浏览器向同源发送每个请求时都会带上 cookie",
      "Nuxt 在服务端读取 localStorage",
      "Cookie 只存在于 payload 中",
      "服务器轮询浏览器"
    ],
    "correctIndex": 0,
    "explanation": "随请求携带正是 cookie 的机制，因此 SSR 能看到偏好设置，因为浏览器会附带它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "哪种状态适合放在 useState 而不是 store 中？",
    "options": [
      "复杂的购物车流程",
      "没有 action 的简单共享且对 SSR 友好的值",
      "仅持久化的偏好设置",
      "服务器数据库内容"
    ],
    "correctIndex": 1,
    "explanation": "轻量共享适合用键来实现，因此小值保持简单，因为在该规模下 store 增加的仪式感并不必要。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Pinia action 在 SSR 中的角色有何不同？",
    "options": [
      "Action 是 CSS",
      "它们只在 devtools 中运行",
      "它们可能在服务端运行，其变更会序列化到客户端",
      "Action 跳过状态"
    ],
    "correctIndex": 2,
    "explanation": "在服务端执行的 action 塑造初始状态，因此客户端水合从服务端结果开始，因为随后会进行序列化。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "全局过度共享状态的主要代价是什么？",
    "options": [
      "类型被移除",
      "页面无法渲染",
      "SSR 被禁用",
      "过时或耦合的值变得难以推理"
    ],
    "correctIndex": 3,
    "explanation": "全局作用域隐藏了归属，因此缺陷会成倍增加，因为每个使用方都能修改共享值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Nitro 处理函数中的 event 参数是什么？",
    "options": [
      "一条 CSS 规则",
      "一个 Vue 组件实例",
      "数据库模式",
      "本次调用的 HTTP 请求/响应上下文对象"
    ],
    "correctIndex": 3,
    "explanation": "每个请求的处理函数都会收到一个 event，因此辅助函数从中读取，因为所有请求数据都挂在该对象上。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Nitro 如何序列化处理函数返回的数字？",
    "options": [
      "作为响应体文本",
      "作为页面渲染",
      "作为重定向",
      "总是作为错误"
    ],
    "correctIndex": 0,
    "explanation": "返回的原始值会成为响应体，因此标量端点也能工作，因为 Nitro 会把非对象返回值转为字符串。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "setResponseStatus(event, 201) 能实现什么？",
    "options": [
      "创建路由",
      "设置正在构建的响应的 HTTP 状态码",
      "启动数据库事务",
      "预渲染处理函数"
    ],
    "correctIndex": 1,
    "explanation": "状态码是响应的元数据，因此创建类端点能正确发出信号，因为最终响应会携带它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "为什么 getQuery 的结果中查询值都是字符串？",
    "options": [
      "处理函数会自动转换",
      "Nuxt 会加密数字",
      "URL 是文本，解析不会强制转换数字",
      "查询是二进制的"
    ],
    "correctIndex": 2,
    "explanation": "文本传输保留字符，因此数字解释需要显式进行，因为不存在带类型的通道。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "typescript-support"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "重复的查询键在 getQuery 中会产生什么？",
    "options": [
      "嵌套对象",
      "始终只有最后一个值",
      "错误",
      "其值组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "重复性会以数组形式保留，因此收集器能读取所有值，因为解析会保留重复项。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "在 API 中，何时返回普通对象比返回字符串更可取？",
    "options": [
      "当客户端需要按结构解析 JSON 数据契约时",
      "仅用于文件下载",
      "API 中从不",
      "仅用于 HTML 页面"
    ],
    "correctIndex": 0,
    "explanation": "对象会序列化为带结构的 JSON，因此客户端可以按字段消费，因为带类型的 payload 优于文本抓取。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "在处理函数中抛出 createError 能保证什么？",
    "options": [
      "一个 Vue 错误页面的 HTML",
      "带状态码的结构化 HTTP 错误响应",
      "静默的 200",
      "Nitro 进行重试"
    ],
    "correctIndex": 1,
    "explanation": "服务端错误是协议层的响应，因此状态码和消息会一并传输，因为客户端会据此分支。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "对于缓慢的报告，为什么要将有缓存的处理函数与普通处理函数分开？",
    "options": [
      "缓存会渲染 HTML",
      "普通处理函数无法返回数据",
      "defineCachedEventHandler 会在 TTL 内重放昂贵的结果",
      "缓慢的报告需要页面"
    ],
    "correctIndex": 2,
    "explanation": "重放避免了重新计算，因此昂贵的工作被分摊，因为包装器会存储响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "相比 getRouterParam，getRouterParams 有什么用？",
    "options": [
      "设置 cookie",
      "读取请求头",
      "解析请求体",
      "一次性以对象读取所有命名段"
    ],
    "correctIndex": 3,
    "explanation": "复数形式返回整个映射，因此多段路由可以干净地解构，因为一次调用就收集了所有捕获值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "为什么要校验处理函数的输入，而不是信任客户端字段？",
    "options": [
      "请求按定义就是不可信输入",
      "校验能改善 CSS",
      "处理函数无法读取请求体",
      "客户端总是发送正确的类型"
    ],
    "correctIndex": 0,
    "explanation": "网络输入是敌对的，因此检查能保护逻辑，因为值来自陌生人。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "event.context 在中间件和处理函数之间提供什么？",
    "options": [
      "event 对象上按请求共享的存储",
      "全局服务器状态",
      "浏览器存储",
      "CSS 作用域"
    ],
    "correctIndex": 0,
    "explanation": "Context 附加在单个请求上，因此上游中间件能把值传给下游，因为两者共享同一个 event。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "setHeader 与 appendHeader 有何不同？",
    "options": [
      "它们完全相同",
      "set 替换请求头的值，append 追加另一个值",
      "append 移除值",
      "set 只对请求有效"
    ],
    "correctIndex": 1,
    "explanation": "对于多值请求头，替换与追加的区别很重要，因此正确选择才能保留或覆盖，因为两者语义不同。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "为什么用辅助函数而不是原始的 req 读取请求头？",
    "options": [
      "辅助函数会渲染 HTML",
      "原始 req 在任何地方都不可用",
      "辅助函数会规范化大小写并提供对预设安全的访问",
      "请求头就是路由"
    ],
    "correctIndex": 2,
    "explanation": "可移植的辅助函数抽象了运行时，因此请求头访问在各个预设下都能工作，因为原始 Node 对象因宿主而异。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "readBody 对 JSON POST 负载做了什么？",
    "options": [
      "设置响应 cookie",
      "返回合并后的查询参数",
      "把文件流式写入磁盘",
      "把请求流解析为对象"
    ],
    "correctIndex": 3,
    "explanation": "请求体以流的形式到达，因此解析会把字段实体化，因为处理函数需要结构化输入。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "为什么 getHeader 匹配名称时不区分大小写？",
    "options": [
      "HTTP 请求头名称是不区分大小写的记号",
      "Nuxt 会把 URL 转为小写",
      "Cookie 折叠大小写",
      "方法折叠大小写"
    ],
    "correctIndex": 0,
    "explanation": "RFC 语义忽略大小写，因此查找时会规范化，因为发送方可能选择任意大小写。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "event.path 在中间件中有什么用？",
    "options": [
      "读取 POST JSON",
      "按请求的 URL 路径分支逻辑",
      "设置 cookie",
      "渲染页面"
    ],
    "correctIndex": 1,
    "explanation": "路径从请求目标中解析，因此中间件能限定行为，因为路由数据就在 event 上。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "为什么从服务端处理函数而不是页面 JS 设置 cookie？",
    "options": [
      "处理函数渲染更快",
      "JS 无法设置 cookie",
      "httpOnly 会话 cookie 按设计对脚本不可访问",
      "Cookie 是 CSS"
    ],
    "correctIndex": 2,
    "explanation": "服务端设置的标志保护令牌，因此脚本无法窃取它们，因为 httpOnly 对 JS 隐藏了值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "deleteCookie 能实现什么？",
    "options": [
      "列出所有 cookie",
      "读取 cookie 值",
      "加密 cookie",
      "在浏览器响应中使 cookie 过期"
    ],
    "correctIndex": 3,
    "explanation": "删除其实就是过期的 Set-Cookie，因此登出会清除状态，因为浏览器会丢弃该令牌。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "在处理函数中向上游代理时，为什么要转发选定的请求头？",
    "options": [
      "上游可能需要来自客户端的认证或区域上下文",
      "请求头会变成请求体",
      "代理禁止使用请求头",
      "Cookie 是 URL"
    ],
    "correctIndex": 0,
    "explanation": "选择性转发保留了上下文，因此上游逻辑能正常工作，因为原始请求的元数据随之传递。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "在 Node 预设的处理函数中，event.node 暴露了什么？",
    "options": [
      "Vue ref",
      "作为逃生舱的原始 Node 请求/响应对象",
      "浏览器 window",
      "数据库句柄"
    ],
    "correctIndex": 1,
    "explanation": "Node 预设允许底层访问，因此高级场景可以下沉到流，因为该抽象暴露了它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "nitro"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "为什么即使有客户端校验，服务端校验仍然是必需的？",
    "options": [
      "服务器更快",
      "客户端可以被绕过，服务器不能信任请求数据",
      "客户端无法校验",
      "校验只是装饰性的"
    ],
    "correctIndex": 1,
    "explanation": "信任边界位于网络层，因此服务器校验才是真正的关卡，因为任何客户端都可以伪造负载。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "语义校验与格式校验的区别是什么？",
    "options": [
      "语义是 CSS",
      "两者完全相同",
      "语义校验检查上下文中的含义，格式校验检查形状/模式",
      "格式永远只在服务器端"
    ],
    "correctIndex": 2,
    "explanation": "一个邮箱地址可以格式良好却与账户不符，因此上下文校验超越了模式匹配，因为含义需要领域规则。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "当处理程序拒绝请求时，422 比 400 更合适的情况是什么？",
    "options": [
      "服务器崩溃",
      "JSON 语法格式错误",
      "路由缺失",
      "请求格式正确但取值不满足业务规则"
    ],
    "correctIndex": 3,
    "explanation": "无法处理的内容描述的是语法有效但取值无效的情况，因此状态码能传达原因，因为客户端会依据它分支处理。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "在客户端和服务器之间共享同一份 schema 能达到什么效果？",
    "options": [
      "两侧规则和类型一致",
      "自动渲染",
      "加密",
      "静态页面"
    ],
    "correctIndex": 0,
    "explanation": "一份定义同时驱动两层，因此偏差消失，因为单一来源描述了可接受的输入。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "readValidatedBody 在 schema 校验失败时会抛出什么？",
    "options": [
      "重定向到首页",
      "一个描述校验问题的 400 错误",
      "静默返回 undefined 请求体",
      "带默认值的 200"
    ],
    "correctIndex": 1,
    "explanation": "经过校验的读取在失败时会直接拒绝，因此处理程序绝不会在坏输入上继续，因为该辅助函数在返回数据前就拒绝了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "server-api"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "为什么在数值 schema 校验之前要显式转换表单字符串？",
    "options": [
      "schema 拒绝所有输入",
      "数字无法发送",
      "表单值以字符串形式到达，数字需要转换规则",
      "所有地方的转换都是自动的"
    ],
    "correctIndex": 2,
    "explanation": "传输的文本会丢失类型，因此显式转换定义了可接受的输入，因为隐式猜测会掩盖缺陷。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "路由 validate 函数返回 false 会产生什么？",
    "options": [
      "预渲染",
      "空白页面",
      "重定向到首页",
      "该次导航出现 404 错误"
    ],
    "correctIndex": 3,
    "explanation": "校验失败会拒绝该路由记录，因此错误流程会响应，因为页面绝不能带着无效参数渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "为什么无论输入的 accept 属性如何，都要在服务器上限制上传大小？",
    "options": [
      "accept 只是界面提示，攻击者可以发送任何内容",
      "文件会自动缩小",
      "浏览器会强制执行服务器限制",
      "multipart 受 CSS 限制"
    ],
    "correctIndex": 0,
    "explanation": "客户端提示只是建议性的，因此服务器端的上限保护了资源，因为伪造的请求会忽略选择器的过滤。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "允许列表能防止哪些黑名单遗漏的情况？",
    "options": [
      "所有攻击",
      "已知集合之外的非预期值",
      "类型错误",
      "超大负载"
    ],
    "correctIndex": 1,
    "explanation": "已知良好的枚举范围更窄，因此意外值会被拒绝，因为未知值默认失败。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "模板中用户文本的 XSS 相关编码应该在哪里进行？",
    "options": [
      "在路由参数中",
      "在 CSS 中",
      "Vue 插值默认转义，原始 HTML 需要刻意净化",
      "永远不需要"
    ],
    "correctIndex": 2,
    "explanation": "转义是渲染的约定，因此 v-html 需要明确的意图，因为插值已经中和了标记。",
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
    "question": "为什么要在 SPA 表单提交时阻止默认行为？",
    "options": [
      "为了让它变成静态的",
      "为了禁用校验",
      "为了阻止整页的原生提交并用 JS 处理",
      "为了预渲染表单"
    ],
    "correctIndex": 2,
    "explanation": "原生提交会重新加载文档，因此拦截能让应用保持存活，因为处理已转移到 submit 函数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "提交期间 pending 为表单界面提供了什么？",
    "options": [
      "一个 cookie",
      "响应体",
      "一条路由",
      "一个用于禁用控件并显示进度的信号"
    ],
    "correctIndex": 3,
    "explanation": "pending 状态反映进行中的工作，因此可以阻止重复提交，因为界面知道有请求正在运行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "为什么上传时要将文件追加到 FormData 而不是 JSON？",
    "options": [
      "multipart 编码能携带带字段的二进制文件部分",
      "JSON 无法发送文本",
      "FormData 会预渲染",
      "文件会变成路由"
    ],
    "correctIndex": 0,
    "explanation": "multipart 将文件与字段分开，因此浏览器能安全地编码二进制数据，因为 JSON 文本无法干净地携带原始字节。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "提交时 fileInput.files[0] 可能出什么问题？",
    "options": [
      "它总是存在",
      "未选择文件时它是 undefined",
      "它会变成 JSON",
      "它会复制文件"
    ],
    "correctIndex": 1,
    "explanation": "在选择之前选取是可选的，因此代码必须防范缺失，因为对空列表做索引访问会得到 undefined。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "服务器返回 400 之后，表单校验反馈应该放在哪里？",
    "options": [
      "在 URL 中",
      "只在服务器日志中",
      "映射回输入框旁边的字段",
      "在 CSS 中"
    ],
    "correctIndex": 2,
    "explanation": "用户在上下文中修正字段，因此内联渲染错误能改善流程，因为消息与其输入框绑定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "为什么提交成功后要重置或跳转？",
    "options": [
      "为了隐藏错误",
      "为了清空服务器",
      "为了重新加载 CSS",
      "为了反映完成并防止意外的重复提交"
    ],
    "correctIndex": 3,
    "explanation": "终态成功需要一个新的状态，因此界面会推进，因为之前表单的目的已经达成。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "输入框上的 v-model 为提交处理程序提供了什么？",
    "options": [
      "响应式表单状态中当前输入的值",
      "服务器响应",
      "解析后的文件内容",
      "路由参数"
    ],
    "correctIndex": 0,
    "explanation": "双向绑定会镜像按键输入，因此提交时读取的是实时状态，因为模型跟踪着输入框。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "为什么提交处理程序要防止重复执行？",
    "options": [
      "表单无法提交两次",
      "双击会创建重复记录",
      "pending 只是装饰",
      "服务器总是会去重"
    ],
    "correctIndex": 1,
    "explanation": "重复的 POST 会产生重复影响，因此 pending 期间禁用可以防止意外，因为变更默认并非幂等。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "在原生 FormData 构造中，name 属性的作用是什么？",
    "options": [
      "它们为表单路由",
      "它们为输入框设置样式",
      "它们为服务器按键读取的字段提供标签",
      "它们加密取值"
    ],
    "correctIndex": 2,
    "explanation": "键用于寻址各个部分，因此服务器代码能找到字段，因为 multipart 是一个带键的容器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "在 Nuxt SPA 中，什么时候 $fetch 比原生表单 action 更可取？",
    "options": [
      "只在没有 JavaScript 时",
      "在 SPA 中从不",
      "只用于 GET 页面",
      "当处理需要保留在客户端并带有类型化状态和错误时"
    ],
    "correctIndex": 3,
    "explanation": "编程式提交能保留应用状态，因此反馈和 pending 得以整合，因为流程由 JS 掌控。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "robots: 'noindex' 要求爬虫做什么？",
    "options": [
      "在视觉上对用户隐藏它",
      "封锁服务器",
      "删除页面",
      "不要在搜索结果中索引该页面"
    ],
    "correctIndex": 3,
    "explanation": "索引指令是建议性的元数据，因此搜索引擎会省略该 URL，因为 robots 标签请求的是排除。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "为什么要在 og:title 之外同时设置 og:url？",
    "options": [
      "社交分享会规范化到预期的 URL",
      "它会改变路由",
      "它会设置 cookie",
      "它会加密链接"
    ],
    "correctIndex": 0,
    "explanation": "Open Graph 的身份需要规范地址，因此分享能正确解析，因为爬虫会把 og:url 读作对象的标识。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "canonical 链接能防止什么？",
    "options": [
      "页面缓存",
      "跨 URL 变体的重复内容分流",
      "SSR",
      "客户端路由"
    ],
    "correctIndex": 1,
    "explanation": "各个变体会在排名中相互竞争，因此声明主 URL 能整合信号，因为爬虫会遵循该声明。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "为什么 SSR 输出的 head 对爬虫很重要？",
    "options": [
      "head 在 CSS 中",
      "爬虫会执行所有 JS",
      "首个响应就携带标题/元数据，无需执行 JS",
      "元数据需要水合"
    ],
    "correctIndex": 2,
    "explanation": "许多机器人对 JS 有限制，因此服务器端的 head 确保了可发现性，因为标签会出现在初始文档中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "useHead 中的 htmlAttrs 控制什么？",
    "options": [
      "路由",
      "HTTP 头",
      "元图像",
      "根 html 元素上的属性，例如 lang"
    ],
    "correctIndex": 3,
    "explanation": "head 配置会触及文档元素的属性，因此语言声明得以实现，因为 useHead 对完整的 head 范围建模。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "head 中的 JSON-LD 用于什么？",
    "options": [
      "为丰富结果描述页面的结构化数据",
      "样式",
      "路由",
      "状态存储"
    ],
    "correctIndex": 0,
    "explanation": "机器可读的描述会丰富列表展示，因此搜索功能能够解析它们，因为该脚本类型是专用的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "为什么每页要有唯一的标题？",
    "options": [
      "标题为页面路由",
      "搜索结果和标签页能区分页面",
      "SSR 要求唯一",
      "CSS 依赖标题"
    ],
    "correctIndex": 1,
    "explanation": "重复会让用户和排名困惑，因此独特的标题能标识内容，因为标题是主要的标签。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "twitter:card summary_large_image 请求的是什么？",
    "options": [
      "Noindex",
      "视频播放器",
      "使用 twitter 图片的大尺寸预览卡片",
      "静态页面"
    ],
    "correctIndex": 2,
    "explanation": "卡片类型会塑造社交嵌入，因此选择 large 就是请求那种布局，因为平台会遵循这些元数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "为什么在多语言页面上设置 og:locale？",
    "options": [
      "为了改变路由",
      "为了翻译 Vue",
      "为了设置 cookie",
      "为了向社交爬虫声明内容的语言"
    ],
    "correctIndex": 3,
    "explanation": "locale 元数据能区分各个变体，因此预览会匹配语言，因为爬虫会读取该声明。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "当嵌套组件用相互冲突的标题调用 useSeoMeta 时会发生什么？",
    "options": [
      "在该渲染作用域内，最内层/最新的一次应用生效",
      "标题会拼接",
      "SSR 会失败",
      "两者总是会以重复标签的形式出现"
    ],
    "correctIndex": 0,
    "explanation": "head 条目按作用域覆盖，因此页面级的调用会细化默认值，因为最近的元数据具有优先权。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Nuxt DevTools 面向哪种运行环境？",
    "options": [
      "Nuxt 项目的本地开发",
      "生产环境的终端用户",
      "CI 镜像构建",
      "静态托管"
    ],
    "correctIndex": 0,
    "explanation": "DevTools 用于检查开发服务器和应用内部结构，因此它属于开发环境，因为生产环境会不必要地暴露内部细节。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "DevTools 中的 Payload 视图有助于诊断什么？",
    "options": [
      "CSS 特异性",
      "当前路由序列化后的异步数据键和值",
      "DNS",
      "数据库架构"
    ],
    "correctIndex": 1,
    "explanation": "过时或缺失的键可以解释水合行为，因此检查 Payload 数据能解开数据谜团，因为状态在那里可见。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "当某个功能缺失时，为什么先在 DevTools 中检查已注册的模块？",
    "options": [
      "它会安装软件包",
      "Modules 选项卡会编辑代码",
      "它确认模块是否真的加载了以及它的配置",
      "它会重启 Nitro"
    ],
    "correctIndex": 2,
    "explanation": "注册失败很常见，因此先确认模块是否存在可以区分配置错误，因为该选项卡列出了已加载的模块。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "时间线/性能视图能揭示什么？",
    "options": [
      "Git 历史",
      "用户密码",
      "生产流量",
      "开发期间的长任务和渲染耗时"
    ],
    "correctIndex": 3,
    "explanation": "性能分析能揭示卡顿的原因，因此可以定位缓慢的工作，因为耗时会记录在本地。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "为什么在生产部署中禁用 DevTools 的暴露？",
    "options": [
      "它可能暴露项目内部结构和调试入口",
      "它会拖慢 CSS",
      "它会破坏路由",
      "它需要数据库"
    ],
    "correctIndex": 0,
    "explanation": "检查工具是攻击面，因此生产环境保持关闭它们，因为内部结构不应交付给访问者。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "security"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Pages/routes 视图有助于验证什么？",
    "options": [
      "图片格式",
      "当前 URL 匹配的路由记录和参数",
      "Cookie 标志",
      "构建哈希"
    ],
    "correctIndex": 1,
    "explanation": "路由困惑通过查看记录来解决，因此匹配过程可检查，因为 DevTools 列出了已解析的路由。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "pages"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "模块提供的自定义 DevTools 选项卡如何融入这一模型？",
    "options": [
      "用户编辑 DevTools 核心",
      "选项卡只是 CSS",
      "模块可以贡献自己的检查面板",
      "选项卡替代页面"
    ],
    "correctIndex": 2,
    "explanation": "可扩展性让工具随功能一起交付，因此模块能展示状态，因为框架托管它们的面板。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "为什么在全新检出的项目中从 CLI 打开 DevTools？",
    "options": [
      "它会部署",
      "它构建生产版本",
      "它对文件做代码检查",
      "它为正在运行的项目启动或附加面板"
    ],
    "correctIndex": 3,
    "explanation": "该命令将界面接入开发上下文，因此检查得以开始，因为服务器和面板建立了连接。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "DevTools 中的版本概览有助于排除什么？",
    "options": [
      "Nuxt/Vue/模块版本不匹配",
      "页面排版错误",
      "缓慢的 API",
      "缺失的图片"
    ],
    "correctIndex": 0,
    "explanation": "不兼容的版本会引起幽灵缺陷，因此先检查它们可以缩小原因范围，因为环境在那里可见。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "什么时候 DevTools 比控制台日志更有用？",
    "options": [
      "交付产品时",
      "当检查由框架结构化的载荷、路由、模块或耗时时",
      "对于纯 CSS 问题总是如此",
      "在生产环境中"
    ],
    "correctIndex": 1,
    "explanation": "结构化的内部状态胜过零散的日志输出，因此针对性视图能回答框架层面的问题，因为它们读取的是 Nuxt 内部结构。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "nuxi build 产生的部署产物代表什么？",
    "options": [
      "需要开发服务器的源文件",
      "可直接按构建结果托管的可运行或静态输出",
      "数据库转储",
      "Git 历史"
    ],
    "correctIndex": 1,
    "explanation": "构建输出是可部署的单元，因此托管运行的是产物，因为开发工具不属于生产交付内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "为什么用不同的环境配置把同一个构建产物部署到预发布和生产环境？",
    "options": [
      "产物因主机而异",
      "环境变量被编译进 CSS",
      "运行时配置无需重新构建即可区分环境",
      "分支会自动构建"
    ],
    "correctIndex": 2,
    "explanation": "启动时注入的配置承载了环境差异，因此相同的字节可以同时服务两者，因为值在启动时到达。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "预览构建能检查哪些开发模式无法检查的内容？",
    "options": [
      "HMR 速度",
      "类型推断",
      "文件监视",
      "来自 .output 的生产打包行为"
    ],
    "correctIndex": 3,
    "explanation": "预览运行的是产物，因此测试的是部署行为，因为开发时的转换与构建输出不同。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "为什么在 /portal/ 下托管时要设置 app.baseURL？",
    "options": [
      "路由和资源 URL 必须带上子路径前缀",
      "它会更改服务器端口",
      "它会启用 SSR",
      "它会设置 Cookie"
    ],
    "correctIndex": 0,
    "explanation": "子路径托管会破坏绝对 URL，因此基础配置会校正链接，因为前缀是每个路径的一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "什么样的应用不应选择静态预设？",
    "options": [
      "文档站点",
      "需要在请求时运行实时服务器 API 路由的应用",
      "落地页",
      "预渲染的博客"
    ],
    "correctIndex": 1,
    "explanation": "静态输出没有运行时处理程序，因此请求时 API 需要服务器预设，因为文件无法执行逻辑。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "为什么保留上一个构建产物用于回滚？",
    "options": [
      "主机只会删除旧构建",
      "产物会自动过期",
      "重新部署它会恢复上一个已知良好的版本",
      "回滚需要修改源代码"
    ],
    "correctIndex": 2,
    "explanation": "不可变的产物可以原子地切换，因此回退就是重新部署字节，因为之前的输出没有改变。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "部署中的健康端点有什么用途？",
    "options": [
      "它替代监控",
      "它渲染首页",
      "它只存储指标",
      "探针在流量到达前验证服务器能响应"
    ],
    "correctIndex": 3,
    "explanation": "低成本的就绪检查把控发布，因此能发现损坏的部署，因为探针会实际访问服务器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "为什么无服务器预设接受冷启动？",
    "options": [
      "实例按需从函数产物启动",
      "它们预渲染一切",
      "它们永久运行 Node",
      "它们跳过处理程序"
    ],
    "correctIndex": 0,
    "explanation": "按调用付费以延迟为代价，因此首次请求会唤醒函数，因为没有常驻的热服务器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "CI 构建与本地构建之间哪种一致性很重要？",
    "options": [
      "相同的屏幕尺寸",
      "相同的锁定依赖和命令产生该产物",
      "仅相同的时区",
      "相同的浏览器"
    ],
    "correctIndex": 1,
    "explanation": "可复现性可以捕捉偏差，因此 CI 镜像本地命令能确保交付的字节符合预期，因为锁定文件固定了输入。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "什么时候资源应在配置中使用 CDN URL？",
    "options": [
      "用于服务器处理程序",
      "用于 API 路由",
      "当静态资源与应用源分开托管时",
      "在 Nuxt 中永远不用"
    ],
    "correctIndex": 2,
    "explanation": "独立的资源源可以减少延迟，因此 cdnURL 让构建指向它们，因为资源 URL 是集中生成的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "@nuxt/test-utils 的 setup() 为 e2e 测试准备了什么？",
    "options": [
      "浏览器下载",
      "仅单元测试的模拟",
      "一个已构建的 Nuxt 服务器实例，测试可以向其发起请求",
      "快照图像"
    ],
    "correctIndex": 2,
    "explanation": "E2E 需要真实的服务器，因此 setup 会构建并启动一个，因为 HTTP 层级的测试需要产物处于运行状态。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "mountSuspended 与普通的 Vue Test Utils 挂载有何不同？",
    "options": [
      "它总是需要浏览器",
      "它跳过渲染",
      "它在生产环境运行",
      "它在 Nuxt 应用上下文中挂载，并支持异步 setup"
    ],
    "correctIndex": 3,
    "explanation": "它提供了 Nuxt 上下文和 Suspense，因此组合式函数可以工作，因为测试装置模拟了应用环境。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "为什么在 e2e 测试中使用 url() 而不是硬编码 localhost 端口？",
    "options": [
      "测试服务器监听一个随机分配的端口",
      "端口是保密的",
      "URL 是一个路由",
      "主机禁止 localhost"
    ],
    "correctIndex": 0,
    "explanation": "临时端口避免冲突，因此该辅助函数返回实际的基础地址，因为 setup 是动态选择它的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "registerEndpoint 在单元测试中替代什么？",
    "options": [
      "DOM 元素",
      "被模拟的应用内 $fetch/useFetch 调用的处理程序",
      "CSS 文件",
      "指向页面的路由"
    ],
    "correctIndex": 1,
    "explanation": "伪造的端点在同一进程内应答，因此组件无需服务器即可发起请求，因为注册表拦截了调用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "为什么在 Nuxt 单元测试中优先使用 Vitest？",
    "options": [
      "它是一个代码检查工具",
      "它原生渲染浏览器",
      "它与 Vite 转换和 Nuxt 测试环境集成",
      "它构建生产版本"
    ],
    "correctIndex": 2,
    "explanation": "共享的 Vite 流水线简化了 SFC 处理，因此测试运行在相同的转换世界中，因为生态系统是一致的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "mockNuxtImport 替换组合式函数时需要什么？",
    "options": [
      "重启服务器",
      "CSS 桩",
      "重命名路由",
      "一个返回模拟实现的显式工厂函数"
    ],
    "correctIndex": 3,
    "explanation": "模拟对象会被提升，因此需要工厂函数，所以要声明替身的形式，因为导入在执行前会被重写。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "为什么在 e2e 中通过 HTTP 测试服务器处理程序，而不是只做单元测试？",
    "options": [
      "路由、序列化和状态行为都会被端到端地检验",
      "单元测试无法导入处理程序",
      "HTTP 更快",
      "处理程序是组件"
    ],
    "correctIndex": 0,
    "explanation": "集成层的接口与真实客户端一致，因此契约缺陷会显现，因为整个技术栈都参与其中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Nuxt 测试示例通常使用什么文件后缀约定？",
    "options": [
      "名为 .test.vue 的组件",
      "被测试运行器 glob 匹配的 .spec.ts 文件",
      ".only.ts",
      ".snap.js"
    ],
    "correctIndex": 1,
    "explanation": "运行器的 glob 收集测试规范文件，因此命名决定了能否被发现，因为包含模式基于文件名。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "为什么对在 setup 中等待 useFetch 的组件使用 mountSuspended？",
    "options": [
      "它会预渲染数据",
      "普通挂载也会等待顶层请求",
      "它在 Nuxt 上下文中等待异步 setup",
      "它总是自动打桩 fetch"
    ],
    "correctIndex": 2,
    "explanation": "异步 setup 在解析完成前处于挂起状态，因此测试装置必须处理 Promise，因为挂载会在就绪后才返回。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "用 $fetch(url(...)) 测试 Nitro 处理程序的主要价值是什么？",
    "options": [
      "它模拟了一切",
      "它测试 CSS",
      "它跳过路由",
      "它验证端点的真实 HTTP 状态和 JSON 契约"
    ],
    "correctIndex": 3,
    "explanation": "黑盒调用与消费者一致，因此契约回归会显现，因为序列化和路由都参与其中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "@nuxt/image 中的图片 provider 有什么作用？",
    "options": [
      "编译 CSS",
      "存储密码",
      "创建路由",
      "为源平台执行 resize/format 等转换"
    ],
    "correctIndex": 3,
    "explanation": "由于 provider 会适配不同的源，本地文件或 CDN 都能以一致的方式转换，因为具体操作由 provider 来实现。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "图片配置中的命名预设是什么？",
    "options": [
      "按预设名称应用的可复用修饰符组合",
      "一种页面布局",
      "一条服务端路由",
      "一种字体系列"
    ],
    "correctIndex": 0,
    "explanation": "预设使转换标准化，因此重复使用的尺寸能保持一致，因为修饰符在配置中只需命名一次。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "为什么要在 NuxtImg 上同时指定 width 和 height？",
    "options": [
      "这样可以启用 SSR",
      "宽高比会预留空间并防止布局偏移",
      "这样会压缩两次",
      "这样会设置路由"
    ],
    "correctIndex": 1,
    "explanation": "预留的占位框能稳定布局，因此图片加载时页面不会跳动，因为尺寸固定了宽高比。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "首屏主图什么时候不应使用懒加载？",
    "options": [
      "仅对图标而言",
      "永远不要对图片使用懒加载",
      "当它位于首屏并影响 LCP 时",
      "在首屏以下的列表中"
    ],
    "correctIndex": 2,
    "explanation": "即时加载会优先保证首次绘制，因此主图能更快地呈现，从而加快感知加载速度，因为浏览器会立即获取它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "fit: 'cover' 修饰符通常有什么作用？",
    "options": [
      "添加模糊",
      "拉伸到精确的像素尺寸",
      "移除背景",
      "在保持宽高比的同时裁剪以填满尺寸"
    ],
    "correctIndex": 3,
    "explanation": "cover 通过裁剪填满容器，因此布局保持精确，因为溢出部分被裁掉而不是被拉伸变形。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "为什么优先使用 picture 元素源进行格式协商？",
    "options": [
      "浏览器会选择支持的现代格式，并保留回退方案",
      "它会禁用图片",
      "它会自动改变尺寸",
      "它会加密文件"
    ],
    "correctIndex": 0,
    "explanation": "源的选择基于浏览器能力，因此 AVIF/WebP 能送达支持的浏览器，而其他浏览器仍有回退方案。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "模糊占位符在加载期间提供什么？",
    "options": [
      "更快获得完整图片",
      "低质量预览，缓解感知到的等待",
      "替代文本",
      "一条路由"
    ],
    "correctIndex": 1,
    "explanation": "平滑的预览会掩盖网络延迟，因此感知质量会提升，因为一个微小的替代内容填满了占位框。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "为什么为远程图片配置 provider？",
    "options": [
      "provider 会替换 src",
      "远程 URL 会自动变成本地文件",
      "转换会按 provider 规则在远程平台或代理上完成",
      "域名永远不需要检查"
    ],
    "correctIndex": 2,
    "explanation": "远程优化被委派给外部处理，因此 provider 设置针对的是外部服务，因为本地 IPX 无法以同样的方式处理任意主机。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "NuxtImg 上的 densities=\"1x 2x\" 能实现什么？",
    "options": [
      "懒加载",
      "两张图片并排显示",
      "双倍宽度布局",
      "按设备像素比提供 Retina 变体"
    ],
    "correctIndex": 3,
    "explanation": "密度候选会匹配显示设备，因此高分辨率屏幕会得到更清晰的图片文件，因为 srcset 描述符会引导选择。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "为什么即使图片已经过优化，仍要设置 alt 文本？",
    "options": [
      "为了无障碍访问，以及图片加载失败时的回退",
      "仅为了 SEO",
      "它会替换 src",
      "它会启用缓存"
    ],
    "correctIndex": 0,
    "explanation": "文本替代内容服务于非视觉访问，因此即使图像缺失，含义依然保留，因为 alt 就是这一约定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "@nuxt/fonts 主要如何改变网络字体的交付方式？",
    "options": [
      "字体改为自托管并优化，而不是在运行时向第三方发起请求",
      "CSS 被移除",
      "字体变成图片",
      "路由获得字体"
    ],
    "correctIndex": 0,
    "explanation": "本地交付减少了第三方延迟和隐私泄露，因此控制权转移到构建阶段，因为资源会被打包。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "为什么要在 families 配置中限制字体字重？",
    "options": [
      "字重会改变文本含义",
      "只下载需要的字形，减少负载",
      "这样可以启用 SSR 文本",
      "这样可以设置路由"
    ],
    "correctIndex": 1,
    "explanation": "每个字重都是一个文件，因此逐一列举能削减字节，因为未使用的字形永远不会被请求。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "font-display: swap 优先考虑什么？",
    "options": [
      "永不加载字体",
      "在字体完美前显示空白文本",
      "快速显示回退文本，准备好后再切换",
      "静态渲染"
    ],
    "correctIndex": 2,
    "explanation": "swap 以闪烁换取可读性，因此内容会立即出现，因为回退字体先渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "为什么要在 @nuxt/fonts 中调整回退字体的度量？",
    "options": [
      "它会预渲染文本",
      "它会更改字体系列名称",
      "它会加密字体",
      "回退字体越接近真实字体，切换时的布局偏移就越小"
    ],
    "correctIndex": 3,
    "explanation": "度量匹配缩小了重排范围，因此切换时的跳动变小，因为字宽推进值接近实际加载的字体。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "与离散字重相比，可变字体有什么优势？",
    "options": [
      "一个文件包含整个字重范围，由浏览器进行插值",
      "无需 CSS",
      "服务端渲染",
      "自动翻译"
    ],
    "correctIndex": 0,
    "explanation": "一个可变字体文件覆盖多个字重，因此负载下降，因为插值取代了多个静态文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "为什么为单语言站点对字体进行子集化？",
    "options": [
      "子集化会改变拼写",
      "字形越少，下载的文件就越小",
      "这样可以启用路由",
      "它会移除回退字体"
    ],
    "correctIndex": 1,
    "explanation": "未使用的书写系统就是无用的字节，因此子集化能削减负载，因为字形覆盖范围与内容相匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "预加载关键字体能实现什么？",
    "options": [
      "它会缓存路由",
      "它会在服务端渲染文本",
      "为首屏文本提前开始获取字体",
      "它会压缩 CSS"
    ],
    "correctIndex": 2,
    "explanation": "提前获取缩短了字体切换的时间窗口，因此首次绘制更早稳定，因为浏览器会优先处理该文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "为什么要在 CSS font-family 中保留合理的回退字体栈？",
    "options": [
      "它们取代 @font-face",
      "回退字体只是装饰性的",
      "字体栈会设置路由",
      "如果网络字体加载失败，系统字体仍能渲染文本"
    ],
    "correctIndex": 3,
    "explanation": "失败时必须优雅降级，因此后备字体系列能保证文本可读，因为主字体可能永远无法加载。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "自托管字体会带来什么隐私方面的好处？",
    "options": [
      "访问者不再在每次打开页面时联系字体提供商",
      "字体会变成机密",
      "IP 由 Nuxt 隐藏",
      "CSS 会被加密"
    ],
    "correctIndex": 0,
    "explanation": "第三方请求会泄露 IP 和来源页，因此本地化消除了这一渠道，因为请求始终是第一方的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "security"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "什么时候 font-display: optional 是合理的选择？",
    "options": [
      "总是用于主图标题",
      "当避免切换重排比使用品牌字体更重要时",
      "当字体永远不加载时",
      "仅用于打印"
    ],
    "correctIndex": 1,
    "explanation": "font-display: optional 可能在短暂的时间窗口后放弃加载，因此布局保持稳定，因为回退字体很快被接受。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "scoped CSS 如何避免在组件之间泄漏样式？",
    "options": [
      "选择器在渲染后被删除",
      "为选择器和元素添加每个组件独有的哈希属性",
      "CSS 只在服务端运行",
      "类名会变成路由"
    ],
    "correctIndex": 1,
    "explanation": "哈希属性将规则绑定到单个组件，因此不再泄漏，因为匹配需要该标记。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": ":deep() 在 scoped 样式中解决了什么问题？",
    "options": [
      "字体加载",
      "全局重置",
      "为子组件内部元素设置样式，跨越作用域边界",
      "路由过渡"
    ],
    "correctIndex": 2,
    "explanation": "子组件内部元素没有父组件的哈希，因此深度选择器可以穿透，否则作用域会阻止它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "CSS module 的类绑定能为组件提供什么？",
    "options": [
      "服务端渲染的状态",
      "一个全局工具类",
      "一条新路由",
      "通过 $style 暴露的生成的唯一类名"
    ],
    "correctIndex": 3,
    "explanation": "CSS module 在局部对名称进行哈希，因此不会发生冲突，因为绑定解析的是生成的标识符。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "为什么 nuxt.config 的 css 中全局样式表的顺序很重要？",
    "options": [
      "在层叠中特异性相同时，靠后的样式表胜出",
      "顺序会提高特异性",
      "第一个文件会阻止其余文件",
      "Nuxt 会按字母顺序排序"
    ],
    "correctIndex": 0,
    "explanation": "层叠在特异性相同时会退回到源码顺序，因此注册顺序决定了平局，因为特异性相等。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "除项目文件外，css 配置项还可以指向什么？",
    "options": [
      "一个服务端处理程序",
      "node_modules 中通过包路径引用的 CSS 文件",
      "一个页面组件",
      "一个数据库表"
    ],
    "correctIndex": 1,
    "explanation": "打包器的解析机制能处理包路径，因此库的样式会被并入打包结果，因为 Vite 会解析该导入。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "useHead 中的样式表链接与 css 配置项有何不同？",
    "options": [
      "配置的 CSS 会跳过层叠",
      "head 中的链接无法加载 CSS",
      "head 链接是普通的文档链接，而配置的 CSS 会被打包和处理",
      "两者完全相同"
    ],
    "correctIndex": 2,
    "explanation": "打包会转换并排序资源，而链接只是引用，因此处理方式不同，因为一个文件只属于一条处理管道。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "父组件的作用域 CSS 可以给子组件的哪一部分设置样式？",
    "options": [
      "完全无法设置",
      "每一个内部元素",
      "仅文本节点",
      "子组件的根元素，它会继承父级作用域属性"
    ],
    "correctIndex": 3,
    "explanation": "根节点会携带父级作用域以便布局，因此外层样式可以生效，因为 Vue 会标记子组件的根元素。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "任意组件中未加 scoped 的 style 块会怎样？",
    "options": [
      "在该组件被引入的任何地方全局生效",
      "仅在服务端生效",
      "删除作用域规则",
      "变成路由样式"
    ],
    "correctIndex": 0,
    "explanation": "没有作用域属性就意味着没有隔离，因此规则会泄漏到整个应用，因为层叠看到的是普通选择器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "打包后的 CSS 中，url() 资源引用会怎样？",
    "options": [
      "始终保持原样不变",
      "它们会被解析，并可能被打包器哈希或重写",
      "它们会变成路由",
      "它们会被移除"
    ],
    "correctIndex": 1,
    "explanation": "Vite 会处理资源引用，因此产出的 URL 是可靠的，因为文件会以生成的名称被复制。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "为什么工具类 CSS 框架需要构建时扫描？",
    "options": [
      "扫描会设置路由",
      "工具类是手写的全局 CSS",
      "只为源码和模板中出现的类生成样式",
      "它会取代组件"
    ],
    "correctIndex": 2,
    "explanation": "样式的生成由内容驱动，因此只有被使用的工具类才会存在，因为扫描器会读取模板中的类使用情况。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "在 @nuxtjs/i18n 中，fallbackLocale 控制什么？",
    "options": [
      "服务器语言",
      "默认路由",
      "当前活动语言环境中缺少某个消息键时使用的语言环境",
      "字体族"
    ],
    "correctIndex": 2,
    "explanation": "缺失的键会退回到备用语言，因此用户仍能看到可用文本，因为一个语言环境为其他语言环境提供了后备。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "在 \"Hello {name}\" 这样的消息中，插值是如何工作的？",
    "options": [
      "键是 URL",
      "CSS 替换花括号",
      "路由填充花括号",
      "传给 t() 的命名值替换占位符"
    ],
    "correctIndex": 3,
    "explanation": "命名格式化会替换值，因此消息保持可复用，因为占位符在调用时绑定。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "以竖线分隔的复数消息提供了什么？",
    "options": [
      "运行时按数量选择的备选形式",
      "两条路由",
      "备用字体",
      "Cookie 值"
    ],
    "correctIndex": 0,
    "explanation": "复数选项按数字选择，因此语法会自适应，因为数量决定形式选择。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "为什么要配置 detectBrowserLanguage？",
    "options": [
      "它会自动翻译消息",
      "首次访问可以重定向到浏览器偏好的语言环境",
      "它设置字体",
      "它预渲染页面"
    ],
    "correctIndex": 1,
    "explanation": "浏览器信号作为语言环境的初始值，因此新访客能落到正确语言，因为重定向在首次渲染前就完成了选择。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "seo-meta"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "像 home.hero.title 这样的嵌套消息键表达了什么？",
    "options": [
      "一个 CSS 选择器",
      "一条路由路径",
      "语言环境消息对象内部的层级结构",
      "一个文件路径"
    ],
    "correctIndex": 2,
    "explanation": "点路径用于访问嵌套对象，因此消息按区块组织，因为查找会沿树逐层遍历。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "为什么把语言环境定义为带 code 和 name 的对象？",
    "options": [
      "名称会加密消息",
      "名称会变成路由",
      "语言代码就是 CSS",
      "code 驱动路由/存储，而 name 用于标注切换器"
    ],
    "correctIndex": 3,
    "explanation": "机器代码和人类可读标签服务于不同层次，因此两个字段都存在，因为切换器显示名称而 URL 使用代码。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "切换语言环境时，no_prefix 策略让什么保持不变？",
    "options": [
      "URL 保持无前缀，只有消息/上下文改变",
      "一切，包括文件",
      "路由被移除",
      "Cookie 被清除"
    ],
    "correctIndex": 0,
    "explanation": "无前缀意味着语言环境是上下文性的而非结构性的，因此路径保持不变，因为路由忽略语言环境。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "为什么要把所选语言环境持久化到 Cookie 中？",
    "options": [
      "Cookie 会翻译文本",
      "后续访问和 SSR 能立即知道该偏好",
      "路由需要 Cookie",
      "否则 SSR 永远无法读取语言环境"
    ],
    "correctIndex": 1,
    "explanation": "随请求携带的偏好保证了正确的首屏渲染，因此 SSR 渲染所选语言，因为 Cookie 会随请求到达。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "语言环境消息的懒加载做了什么权衡？",
    "options": [
      "没有后备",
      "更差的翻译",
      "更小的初始包体，代价是切换时才加载",
      "静态页面"
    ],
    "correctIndex": 2,
    "explanation": "按语言环境分块会推迟字节加载，因此首次加载变小，因为未使用的语言会等到需要时才加载。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "为什么让每个语言环境拥有相同的消息键？",
    "options": [
      "服务器在法律上要求这样做",
      "键会变成路由",
      "CSS 需要一致性",
      "后备和一致性检查依赖共享的键约定"
    ],
    "correctIndex": 3,
    "explanation": "共同的约定让切换保持安全，因此缺失的键可被检测，因为每个语言环境的完整性都可衡量。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "路由级代码分割为 Nuxt 应用带来了什么？",
    "options": [
      "为 API 提供静态 HTML",
      "所有 JS 始终在一个文件里",
      "永远不需要水合",
      "每个页面按需/预取下载自己的代码块"
    ],
    "correctIndex": 3,
    "explanation": "按路由分块会推迟字节加载，因此初始加载变小，因为未使用的页面不会预先下载。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "为什么 tree-shaking 对客户端包体大小很重要？",
    "options": [
      "未使用的导出会从发布的代码中剔除",
      "它压缩图片",
      "它预渲染路由",
      "它缓存 Cookie"
    ],
    "correctIndex": 0,
    "explanation": "死代码消除会移除未被引用的模块，因此包体变小，因为只有被使用的导出会保留。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "typescript-support"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "除了标记之外，还有什么会让 SSR HTML 的体积膨胀？",
    "options": [
      "CSS 重置",
      "嵌入文档中的大型序列化负载/状态",
      "路由名称",
      "替代文本"
    ],
    "correctIndex": 1,
    "explanation": "负载重复会增大首次响应，因此精简的状态很重要，因为每个字节都要在水合之前发送。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "预取可见的 NuxtLink 如何帮助导航？",
    "options": [
      "它会禁用 JS",
      "它会可见地渲染目标页面",
      "目标代码块/数据可能在点击前就到达",
      "它在服务器上预渲染"
    ],
    "correctIndex": 2,
    "explanation": "预先加载隐藏了延迟，因此点击感觉是即时的，因为工作已在停留期间完成。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "为什么为了性能预渲染热门且稳定的页面？",
    "options": [
      "负载消失了",
      "它们变成动态的",
      "JS 被移除",
      "静态文件从 CDN 提供，没有渲染开销"
    ],
    "correctIndex": 3,
    "explanation": "预生成的文件跳过了源站处理，因此重复访问成本很低，因为交付完全是静态的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "SWR 缓存在大规模场景下有什么贡献？",
    "options": [
      "在时间窗口内对重复请求减少源站渲染",
      "更大的包体",
      "仅客户端渲染",
      "新路由"
    ],
    "correctIndex": 0,
    "explanation": "在 TTL 内重放会吸收流量，因此源站负载下降，因为处理函数运行得更少。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "为什么要懒加载首屏以下的图片？",
    "options": [
      "图片会变成路由",
      "屏幕外的字节不应与首次绘制竞争",
      "替代文本改善了",
      "SSR 本身会更快"
    ],
    "correctIndex": 1,
    "explanation": "推迟加载会优先处理可见内容，因此 LCP 资源获得带宽，因为懒加载文件会等到接近视口时才加载。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "导入大型库的全局客户端插件有什么性能代价？",
    "options": [
      "没有代价，插件是免费的",
      "只有插件页面付出代价",
      "每个页面都要付出其下载/解析代价",
      "它预渲染得更快"
    ],
    "correctIndex": 2,
    "explanation": "通用客户端代码会发送到所有地方，因此沉重的导入会给所有路由带来负担，因为插件在整个应用中运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "负载提取如何帮助重复的静态导航？",
    "options": [
      "它禁用路由",
      "它移除水合",
      "它增大 HTML",
      "数据文件与 HTML 外壳分开缓存"
    ],
    "correctIndex": 3,
    "explanation": "分离的数据独立缓存，因此页面切换能复用字节，因为文件是分别寻址的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "为什么在优化前先测量包体/路由耗时？",
    "options": [
      "猜测常常针对错误的瓶颈",
      "测量会自动修改代码",
      "DevTools 需要数字",
      "SSR 禁止直觉"
    ],
    "correctIndex": 0,
    "explanation": "性能分析能定位真实开销，因此精力会用在延迟所在之处，因为假设会误导。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "devtools"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "为什么插值用户文本比用 v-html 处理同样的文本更安全？",
    "options": [
      "插值会转义标记，v-html 则将其作为 HTML 插入",
      "v-html 会加密",
      "插值只是更快",
      "两者同样执行脚本"
    ],
    "correctIndex": 0,
    "explanation": "转义会使标签失效，因此注入的标记变成惰性文本，因为 Vue 设置的是文本内容而不是 innerHTML。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "注册处理程序应该存储什么，而不是原始密码？",
    "options": [
      "runtimeConfig 中的密码",
      "登录时比对的加盐密码哈希",
      "Cookie 中的密码",
      "数据库中的明文"
    ],
    "correctIndex": 1,
    "explanation": "哈希是单向校验器，因此数据库泄露不会暴露密码，因为逆向不可行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "为什么登录成功后要签发新的会话 id？",
    "options": [
      "为了缓存页面",
      "为了改变 URL",
      "防止登录前植入 Cookie 导致的会话固定",
      "为了预渲染仪表盘"
    ],
    "correctIndex": 2,
    "explanation": "轮换标识符能打破会话固定，因此攻击者已知的 id 在认证时失效，因为服务器会替换它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "Secure Cookie 属性强制了什么？",
    "options": [
      "SameSite 策略",
      "静态 Cookie 加密",
      "httpOnly 行为",
      "Cookie 仅通过 HTTPS 发送"
    ],
    "correctIndex": 3,
    "explanation": "传输限制减少了拦截，因此令牌走加密通道，因为明文 HTTP 会被拒绝。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "当处理程序获取用户提供的 URL 时，为什么要使用主机允许名单？",
    "options": [
      "防止针对内部服务的 SSRF",
      "加快获取速度",
      "启用预渲染",
      "隐藏 URL"
    ],
    "correctIndex": 0,
    "explanation": "任意 URL 都能访问内部元数据，因此主机允许名单限制出口，因为服务器不能成为开放代理。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "像 X-Content-Type-Options 这样的安全响应头能缓解什么？",
    "options": [
      "CSS 优先级",
      "针对所提供内容的 MIME 嗅探攻击",
      "路由混淆",
      "Cookie 过期"
    ],
    "correctIndex": 1,
    "explanation": "声明的类型阻止了重新解释，因此浏览器会遵循意图，因为该响应头禁用了嗅探。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-routes"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "为什么要在服务器上限流登录尝试？",
    "options": [
      "缓存会话",
      "改进 UX 文案",
      "不依赖客户端行为地削弱凭据暴力破解",
      "预渲染登录页"
    ],
    "correctIndex": 2,
    "explanation": "攻击者会无视界面限流，因此服务器计数器强制执行延迟，因为端点才是瓶颈所在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "SameSite=Lax 主要防止 Cookie 的什么？",
    "options": [
      "会话过期",
      "在 JS 中读取 Cookie",
      "HTTPS 拦截",
      "在多数情况下携带 Cookie 的跨站 POST"
    ],
    "correctIndex": 3,
    "explanation": "Lax 在跨站 POST 时不发送 Cookie，因此伪造表单会失去凭据，因为顶层 GET 是例外。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "为什么通过 Nitro 处理程序代理第三方 API 密钥，而不是在浏览器中？",
    "options": [
      "密钥仅保留在服务器端，而客户端调用你的端点",
      "密钥在浏览器中工作更快",
      "代理会隐藏路由",
      "浏览器会加密密钥"
    ],
    "correctIndex": 0,
    "explanation": "任何客户端可见的密钥都是公开的，因此服务器中转能保护它，因为凭据从不会序列化给访问者。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "对密码校验的时间泄漏，最安全的处理方式是什么？",
    "options": [
      "字符串比较并提前返回",
      "使用支持常量时间的校验库比较哈希",
      "把尝试记录到客户端",
      "把密码缓存在 Cookie 中"
    ],
    "correctIndex": 1,
    "explanation": "提前返回会泄漏前缀匹配，因此库校验器会避免走捷径，因为时间不能成为预言机。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "```\napp/pages/settings.vue\napp/components/UserMenu.vue\nserver/api/profile.ts\n```\n一位新员工问，这种结构暗示了什么样的项目。它是什么？",
    "options": [
      "一个普通的 CSS 库",
      "一个 Nuxt 应用，包含页面、一个组件和一个 Nitro 端点",
      "一个未配置的 Vue 模板，里面都是无用文件",
      "一个静态图片文件夹"
    ],
    "correctIndex": 1,
    "explanation": "页面加上 server/api 就是 Nuxt 的形态，因为路由和 API 约定已经内建在这些文件夹中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "```bash\nnpx nuxi@latest init harbour-app\ncd harbour-app\nnpx nuxi dev\n```\n进入文件夹后，第二条命令做了什么？",
    "options": [
      "删除生成的类型",
      "发布到生产环境",
      "启动本地开发服务器",
      "创建一个 GitHub 仓库"
    ],
    "correctIndex": 2,
    "explanation": "nuxi dev 会运行开发服务器，因为 init 只搭建文件，并不会启动服务器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch('/api/clock')\n```\n在 SSR 页面加载时，这个请求在哪里、什么时候发出？",
    "options": [
      "从不发出，因为 Nuxt 会永久缓存",
      "仅在点击按钮之后",
      "仅在 Service Worker 内部",
      "先在服务器上执行，然后其结果在客户端复用"
    ],
    "correctIndex": 3,
    "explanation": "useFetch 是通用的，所以 SSR 会在服务端执行它，因为首个 HTML 就应包含数据。",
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
    "question": "```\napp/pages/catalogue/[sku].vue\n```\n访客打开 /catalogue/A42。是哪项 Nuxt 能力让这个 URL 无需手动路由配置就能生效？",
    "options": [
      "基于文件的路由",
      "CSS 模块",
      "图片优化",
      "类型生成"
    ],
    "correctIndex": 0,
    "explanation": "带方括号的文件夹会变成路由参数，因为 Nuxt 会自动把 pages 目录树映射为 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "dynamic-routes"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({})\n```\n一位同事认为空配置也能提供路由和 SSR 的默认值。他说得对吗？",
    "options": [
      "不对，空配置会禁用 Nuxt 功能",
      "对，省略选项时 Nuxt 的约定会提供默认值",
      "只有手动把页面加入路由器时才成立",
      "只在静态预设中成立"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 由约定驱动，所以空配置仍会启用默认系统，因为默认值会补齐缺失的部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "nuxt-config"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "```\nserver/api/status.ts returns { ok: true }\napp/pages/status.vue awaits /api/status\n```\n这个组合说明了 Nuxt 的什么特点？",
    "options": [
      "页面无法调用服务端代码",
      "Nuxt 要求每个端点一个独立仓库",
      "客户端页面和服务端端点可以放在同一个项目中交付",
      "服务端文件负责渲染模板"
    ],
    "correctIndex": 2,
    "explanation": "一个仓库同时包含两层，因为 Nitro 路由与 Vue 页面并排存在于同一个应用中。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "server-api"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n```\n团队随后想在本地试用这份生产构建产物。哪种后续操作符合 Nuxt 的做法？",
    "options": [
      "为构建后的应用运行预览命令",
      "只切回开发模式",
      "删除 .output 文件夹",
      "再次运行 nuxi init"
    ],
    "correctIndex": 3,
    "explanation": "预览会服务生产构建，因为开发模式在打包和渲染上与构建产物不同。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "deployment"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "```\napp/app.vue contains only <NuxtPage />\napp/pages/help.vue exists\n```\n对 /help 的请求渲染了 help.vue。是哪项集成解释了这一点？",
    "options": [
      "NuxtPage 显示从 pages 目录匹配到的路由",
      "help.vue 是在 app.vue 中手动导入的",
      "服务端路由文件渲染了它",
      "Vue Router 配置在 help.vue 内部"
    ],
    "correctIndex": 0,
    "explanation": "出口与文件路由相互配合，因为 NuxtPage 会渲染当前路由匹配到的那个页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "pages"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({ ssr: false })\n```\n市场负责人仍期望首屏就有可被索引的文案。会出现什么问题？",
    "options": [
      "SSR 设为 false 会完全禁用 JavaScript",
      "首个 HTML 主要是客户端外壳，爬虫可能立刻看到的内容更少",
      "应用将无法拥有页面",
      "Nuxt 会拒绝构建"
    ],
    "correctIndex": 1,
    "explanation": "关闭 SSR 是用首屏 HTML 换取客户端渲染，因为浏览器必须先运行应用，内容才会出现。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "```\nnpx nuxi info\n```\n一位支持工程师在出问题的代码库中运行它。它有助于揭示什么？",
    "options": [
      "生产密钥列表",
      "数据库备份的内容",
      "用于诊断项目的版本与环境详情",
      "每个用户会话"
    ],
    "correctIndex": 2,
    "explanation": "nuxi info 会报告环境诊断信息，因为版本不匹配是导致疑难故障的常见原因。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "```\npublic/img/ferry.png\napp/pages/index.vue uses src=\"/img/ferry.png\"\n```\n生产环境中，用什么 URL 提供这张图片？",
    "options": [
      "/assets/img/ferry.png",
      "/public/img/ferry.png",
      "/img/ferry.png，从 public 目录树复制而来",
      "它被内联为一个组件"
    ],
    "correctIndex": 2,
    "explanation": "public 文件夹映射到站点根目录，因此它内部的路径会直接成为 URL 路径。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "```\napp/assets/css/main.css\nnuxt.config css: [\"~/assets/css/main.css\"]\n```\n这里的 ~ 别名解析为什么？",
    "options": [
      "node_modules/",
      "public/ 文件夹",
      ".output/",
      "app/ 源目录"
    ],
    "correctIndex": 3,
    "explanation": "在 Nuxt 4 中，~ 指向应用源目录，因为那是应用代码的默认 srcDir。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "```\nshared/types/Booking.ts\nexport interface Booking { id: string }\n```\n服务端处理程序和页面都导入了这个类型。为什么 shared/ 是合适的？",
    "options": [
      "shared/ 中的类型会变成路由",
      "app 和服务端代码都能访问它",
      "shared/ 文件只在浏览器中运行",
      "它会被复制到 public/"
    ],
    "correctIndex": 0,
    "explanation": "共享代码是为两种运行时设计的，所以客户端和服务端都会用到的类型应放在那里，而不是只放在一侧。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "```bash\nrm -rf .nuxt\nnpx nuxi dev\n```\nNuxt 在启动时会做什么？",
    "options": [
      "失败，因为 .nuxt 是源代码",
      "重新生成 .nuxt 产物，例如类型和 tsconfig",
      "删除 app/pages",
      "发布站点"
    ],
    "correctIndex": 1,
    "explanation": ".nuxt 文件夹是生成的，所以删除它是安全的，因为 prepare 和 dev 会重新创建它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "typescript-support"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "```\nserver/utils/formatPrice.ts\nserver/api/prices.ts calls formatPrice(100)\n```\n为什么这种放置方式适用于仅服务端的辅助函数？",
    "options": [
      "它会作为静态资源被提供",
      "它会变成一个页面路由",
      "server/utils 属于项目的 Nitro 一侧",
      "它只在客户端接管之后运行"
    ],
    "correctIndex": 2,
    "explanation": "供处理程序使用的辅助函数位于服务端，因为 Nitro 会自动把服务端工具导入处理程序。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "```\napp/layouts/default.vue\napp/pages/index.vue (no layout meta)\n```\n哪个布局包裹首页？",
    "options": [
      "app.vue 取代了布局",
      "完全没有布局",
      "error.vue",
      "default.vue，因为没有选择布局"
    ],
    "correctIndex": 3,
    "explanation": "default 是回退布局，所以没有 layout meta 的页面会继承这个外壳。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "layouts"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "```\n.output/public/index.html exists after build\n.output/server/index.mjs exists\n```\nNode 主机启动应用时使用哪个文件？",
    "options": [
      "app/app.vue",
      ".nuxt/tsconfig.json",
      ".output/server/index.mjs",
      "public/index.html"
    ],
    "correctIndex": 0,
    "explanation": "node-server 预设的入口在 .output/server 中，因为那才是可部署的 Nitro 服务端产物。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "deployment"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "```\nmodules/badge/index.ts\nnuxt.config modules: [\"~/modules/badge\"]\n```\n开发者把本地模块放在哪里？",
    "options": [
      "app/pages/ 内部",
      "根目录的 modules/ 文件夹中",
      "public/ 内部",
      ".nuxt/ 内部"
    ],
    "correctIndex": 1,
    "explanation": "本地模块放在根目录的 modules/ 目录中，因为模块是扩展构建过程，而不是渲染页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */ .hero { color: navy; }\n```\n该文件已在 nuxt.config css 中注册。一名学生把它移到 public/main.css，并保留相同的配置项。会发生什么变化？",
    "options": [
      "NuxtPage 停止渲染",
      "没有变化，public 和 assets 完全相同",
      "配置路径不再指向 app/assets 中的那个文件",
      "样式变为 scoped"
    ],
    "correctIndex": 2,
    "explanation": "注册项指向 assets 位置，所以移动文件会破坏该引用，因为查找是按路径进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "css"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\nlayers/marketing/app/pages/landing.vue\nproject extends ./layers/marketing, project has no landing page\n```\n访客打开 /landing。会渲染什么？",
    "options": [
      "错误页面",
      "404，因为层无法提供页面",
      "只有 app.vue 和空的出口",
      "该层的页面，通过 extends 继承而来"
    ],
    "correctIndex": 3,
    "explanation": "层会向项目贡献应用文件，所以未被覆盖的层页面是真实的路由。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "modules"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ app: { head: { title: 'Harbour' } } })\n```\n没有页面调用 useHead。渲染出的页面会显示什么标题？",
    "options": [
      "package.json 的 name",
      "空标题",
      "URL 路径",
      "Harbour，来自全局 app.head 默认值"
    ],
    "correctIndex": 3,
    "explanation": "全局 head 默认值对整个应用生效，所以没有自己标题的页面会继承配置的标题。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "seo-meta"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/image', '~/modules/analytics']\n```\n在开发启动期间，这些模块何时运行它们的 setup？",
    "options": [
      "在启动时、应用被提供之前，按注册顺序",
      "首次点击时",
      "只在浏览器中",
      "每次导航之后"
    ],
    "correctIndex": 0,
    "explanation": "模块是构建期的扩展，所以它们的 setup 会在 Nuxt 加载配置时运行，因为它们会修改构建流程。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```ts\ndevServer: { port: 4000 }\n```\n开发者运行 nuxi dev。站点在何处提供服务？",
    "options": [
      "默认在 443 端口",
      "在本地开发服务器的 4000 端口",
      "只在 .output 内部",
      "没有模块时端口会被忽略"
    ],
    "correctIndex": 1,
    "explanation": "devServer.port 会覆盖默认开发端口，因为 CLI 在启动服务器时会读取该配置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { headers: { 'X-App': 'ferry' } } }\n```\n浏览器调用 /api/times。会出现哪个响应头？",
    "options": [
      "强制 Content-Type 为 text/html",
      "来自页面的 Cache-Control",
      "X-App: ferry",
      "没有响应头，routeRules 无法设置响应头"
    ],
    "correctIndex": 2,
    "explanation": "响应头路由规则由 Nitro 应用，所以匹配的响应会带上配置的响应头。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "caching"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/a.css', '~/assets/b.css']\n/* both set h1 color */\n```\n对于特异性相同的 h1，哪个样式表会胜出？",
    "options": [
      "只有 scoped 样式生效",
      "a.css，先注册的总是胜出",
      "两者都不，顺序被忽略",
      "b.css，位于数组更靠后"
    ],
    "correctIndex": 3,
    "explanation": "CSS 层叠顺序遵循注册顺序，所以靠后的文件在平局时胜出，因为相同特异性会回退到源码顺序。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "```ts\nalias: { '@ui': './app/ui' }\n// page imports @ui/Button.vue\n```\n这个导入会解析为什么？",
    "options": [
      "app/ui 下的 Button 组件",
      "一个服务端路由",
      "一个 public 资源 URL",
      "node_modules/@ui"
    ],
    "correctIndex": 0,
    "explanation": "自定义别名由打包器解析，所以 @ui 会为所有导入映射到配置的文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "```ts\ntypescript: { typeCheck: true }\n// a page has a type error\nnpx nuxi build\n```\n构建过程中会发生什么？",
    "options": [
      "类型被静默忽略",
      "构建会报告该类型错误",
      "错误只会变成运行时警告",
      "Nuxt 会重写该页面"
    ],
    "correctIndex": 1,
    "explanation": "启用 typeCheck 会让类型检查器成为构建的一部分，所以错误会浮现，因为构建现在会校验类型。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "typescript-support"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({\n  vite: { define: { APP_VERSION: '\"1.2\"' } }\n})\n```\n在客户端包中读取 APP_VERSION 的代码会得到什么？",
    "options": [
      "undefined，vite 键被忽略",
      "从服务器进行运行时获取",
      "在打包时被替换的字面值 1.2",
      "自动取得 package.json 的版本"
    ],
    "correctIndex": 2,
    "explanation": "Vite 的 define 在构建时执行替换，所以该标识符会被替换，因为它在打包期间就被解析。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "```ts\nssr: true,\nrouteRules: { '/checkout': { ssr: false } }\n```\n首次访问 /checkout 时如何渲染？",
    "options": [
      "仅由服务端中间件渲染",
      "像其他路由一样完全在服务端渲染",
      "预渲染为静态 HTML",
      "仅在客户端渲染，该路由选择退出 SSR"
    ],
    "correctIndex": 3,
    "explanation": "按路由设置的 ssr 会覆盖全局设置，所以 /checkout 从客户端外壳进行水合，因为该路由选择退出。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "rendering-modes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "```ts\ndir: { app: 'client' }\n```\n项目把页面移到 client/pages。开发者必须记住什么？",
    "options": [
      "Nuxt 从配置的 app 目录读取页面，而不是 app/",
      "页面仍然有效，因为文件夹是魔法",
      "只扫描 nuxt.config",
      "client/ 必须位于 public/ 下"
    ],
    "correctIndex": 0,
    "explanation": "更改 dir.app 会迁移源根目录，所以页面会在 client/ 下被发现，因为路由会扫描该目录树。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "directory-structure"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "```\n# production server env after build\nNUXT_API_SECRET=prod-secret\n```\n构建后的服务器重启了。在处理器中 useRuntimeConfig().apiSecret 返回什么？",
    "options": [
      "prod-secret，在服务器启动时读取",
      "仅在构建时固化进去的值",
      "在客户端设置之前为 undefined",
      "来自 app.config.ts 的值"
    ],
    "correctIndex": 0,
    "explanation": "运行时覆盖在重启后生效，因此新的环境变量值会胜出，因为配置是在启动时读取的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "```ts\n// server/api/me.ts\nexport default defineEventHandler((event) => useRuntimeConfig(event).sessionSecret)\n```\n为什么这里要传入 event？",
    "options": [
      "为了获取页面负载",
      "为了在 Nitro 内部读取请求作用域的运行时配置",
      "为了把密钥暴露给客户端",
      "为了启用预渲染"
    ],
    "correctIndex": 1,
    "explanation": "处理器没有组件上下文，因此由 event 承载配置访问能力，因为 Nitro 会按请求解析配置。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { api: { url: '/api' } } }\n// page: useRuntimeConfig().public.api.url\n```\n部署时设置了对应的 NUXT_PUBLIC_ 覆盖项。会发生什么变化？",
    "options": [
      "CSS 打包产物",
      "路由表",
      "运行时嵌套的 public url 值",
      "服务器中间件"
    ],
    "correctIndex": 2,
    "explanation": "嵌套的 public 键会映射为带下划线的环境变量名，因此覆盖项会在启动时替换该嵌套值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "```ts\nconst c = useRuntimeConfig()\n// browser console: c.dbPassword\nruntimeConfig: { dbPassword: 'x', public: {} }\n```\n浏览器会看到什么？",
    "options": [
      "HTML 源码中的密钥",
      "x，所有配置都是公开的",
      "一个错误页面",
      "undefined，dbPassword 是私有的"
    ],
    "correctIndex": 3,
    "explanation": "只有 public 分支会被序列化，因此在浏览器代码中读取私有键会得到 undefined。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_FEATURE_CHAT=true\nruntimeConfig.public.featureChat default false\n```\n生产环境中，页面在 SSR 期间检查该标志。哪一项正确？",
    "options": [
      "它会从部署环境读到 true，无需重新构建",
      "在应用重新构建之前它读到的是 false",
      "它必须调用 API 才能获知该标志",
      "标志不能是字符串"
    ],
    "correctIndex": 0,
    "explanation": "公开的运行时值在服务器启动时注入，因此该标志反映的是部署环境，因为 SSR 读取的是当前配置。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "```ts\n// app.config.ts brand color blue\n// runtimeConfig.public.brandColor overridden to green\nconst cfg = useRuntimeConfig()\n```\n运行时 cfg.public.brandColor 持有哪个值？",
    "options": [
      "来自 app.config 的 blue",
      "来自运行时覆盖的 green",
      "两者合并成一个数组",
      "undefined，两者冲突"
    ],
    "correctIndex": 1,
    "explanation": "运行时配置和 app 配置是两套独立的系统，因此运行时键持有自己的覆盖值，因为 app.config 有自己的命名空间。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => {\n  return { region: useRuntimeConfig().public.region }\n})\n```\n客户端在不同部署环境下两次调用这个端点。什么会不同？",
    "options": [
      "路由路径",
      "处理器代码",
      "每个部署环境配置的 region 字符串",
      "没有不同，构建会冻结配置"
    ],
    "correctIndex": 2,
    "explanation": "每个部署环境提供自己的环境变量，因此同一个处理器会返回不同的配置，因为值是在运行时读取的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "deployment"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "```\nNUXT_SECRET=topsecret (no matching runtimeConfig key declared)\n```\n处理器中的 UseRuntimeConfig().secret 返回什么？",
    "options": [
      "该值的一份公开副本",
      "自动得到 topsecret",
      ".env 文件的内容",
      "undefined，未声明的键不属于配置结构"
    ],
    "correctIndex": 3,
    "explanation": "覆盖项只会映射到已声明的键，因此未声明的名称没有对应位置，因为配置结构定义了映射关系。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { public: { title: 'Default' } }\n// page sets title from config on server and after hydration\n```\n为什么服务端和客户端要使用同一个 public 值？",
    "options": [
      "服务端 HTML 与客户端必须一致，以避免水合不一致",
      "为了对搜索引擎隐藏标题",
      "为了永久缓存页面",
      "为了跳过 SSR"
    ],
    "correctIndex": 0,
    "explanation": "服务端与客户端的值不一致会导致水合问题，因此共享 public 配置能让首次渲染保持一致。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "hydration"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "```\nNUXT_API_BASE=https://internal (runtimeConfig.apiBase declared private)\n```\n服务器处理器用它调用上游服务。这个值可能出现在哪里？",
    "options": [
      "自动出现在每个页面负载中",
      "仅当处理器返回它时，才出现在服务器处理器的结果中",
      "在 CSS 文件中",
      "在公共静态资源中"
    ],
    "correctIndex": 1,
    "explanation": "私有配置只留在服务端，因此只有在处理器代码有意返回它时才会暴露。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "server-api"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_ASSETS_CDN=https://cdn.example\nruntimeConfig.public.assets.cdn\n```\n生产环境中 useRuntimeConfig().public.assets.cdn 返回什么？",
    "options": [
      "/local 默认值",
      "来自环境变量覆盖的 https://cdn.example",
      "undefined，嵌套键无法被覆盖",
      ".env 文件名"
    ],
    "correctIndex": 1,
    "explanation": "嵌套键会把下划线映射为层级，因此 ASSETS_CDN 在启动时会落到 assets.cdn 上。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "```bash\nNUXT_SESSION_SECRET=abc npx nuxi build\nNUXT_SESSION_SECRET=xyz node .output/server/index.mjs\n```\n处理器在运行时读取密钥。哪个值会胜出？",
    "options": [
      "两者拼接",
      "构建时的 abc",
      "xyz，在服务器启动时提供",
      "都不是，构建时已冻结"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 的运行时配置在服务器启动时读取，因此启动环境的值会胜出，因为构建时的环境变量并不会把它冻结。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "```\n# .env at project root\nNUXT_PUBLIC_SITE_NAME=Harbour\nsrcDir app/, config default siteName Local\n```\n运行 nuxi dev 时，public 的 siteName 持有什么值？",
    "options": [
      "来自文件夹名的 app",
      "Local，因为 .env 位于 app/ 之外",
      "undefined，开发模式会忽略 .env",
      "来自根目录 .env 的 Harbour"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 从项目根目录加载 .env，因此无论源码目录是否是 app/，覆盖项都会生效。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "directory-structure"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_TOKEN=should-not-ship\n```\n开发者把一个 API 令牌放在 NUXT_PUBLIC_ 下。会有什么后果？",
    "options": [
      "该令牌可能到达浏览器，必须视为已暴露",
      "Nuxt 会加密 public 令牌",
      "只有服务器能读取它",
      "预渲染会隐藏它"
    ],
    "correctIndex": 0,
    "explanation": "PUBLIC 值会被序列化并发送给客户端，因此放在那里的令牌实际上等于对每位访问者公开。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "```ts\nruntimeConfig: { apiBase: '', public: { apiBase: '/api' } }\nNUXT_API_BASE=https://internal\nNUXT_PUBLIC_API_BASE=https://edge\n```\n服务器和浏览器各自读取到什么？",
    "options": [
      "两者都读取 edge",
      "服务端私有 apiBase 为 internal，浏览器 public 为 edge",
      "两者都读取 internal",
      "都读不到，名称冲突导致失败"
    ],
    "correctIndex": 1,
    "explanation": "私有和 public 分支有各自独立的环境变量名，因此这两个位置按设计持有不同的值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "```\n# team member clones repo, copies .env.example\nNUXT_DATABASE_URL=postgres://localhost/app\n```\n为什么示例文件有助于新成员上手？",
    "options": [
      "Nuxt 会在生产环境加载它",
      "它包含生产环境密码",
      "它列出必需的变量名以及安全的占位值",
      "它会绕过 runtimeConfig"
    ],
    "correctIndex": 2,
    "explanation": "示例文件记录了必需的变量，因此新开发者可以填入真实值，因为占位符可以安全地提交。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "```bash\n# after editing .env in production\ncurl https://app.example/\n```\n页面仍然显示旧的 public base URL。最可能的原因是什么？",
    "options": [
      "修改 .env 需要重新构建",
      "浏览器会永久缓存 env 文件",
      "NUXT_PUBLIC_ 值只在构建时生效",
      "正在运行的服务器在启动时读取了配置，需要重启"
    ],
    "correctIndex": 3,
    "explanation": "运行时配置在启动时加载，因此在重启之前修改环境变量不会生效，因为进程会保留已加载的值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "```\nGREETING=\"hello harbour\"\nNUXT_PUBLIC_GREETING=\"hello harbour\"\n```\n在已声明 public greeting 键的情况下，环境变量覆盖会提供什么？",
    "options": [
      "包含空格的字符串 hello harbour",
      "只有 hello，引号会被当作注释",
      "undefined，空格无效",
      "引号本身作为字符"
    ],
    "correctIndex": 0,
    "explanation": "带引号的值会保留空格，因此覆盖值会完整传入，因为加载器把引号内的内容当作一个值。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "```ts\n// server handler\nreturn process.env.NUXT_API_KEY\n```\n该键只被声明为私有 runtimeConfig 条目，除了 .env 加载之外并未导出到 shell。最佳实践是什么？",
    "options": [
      "为了调试把它返回给客户端",
      "通过 useRuntimeConfig(event) 读取 Nuxt 管理的配置",
      "在处理器中硬编码它",
      "把它重命名为 NUXT_PUBLIC_"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 管理的配置是受支持的通道，因此处理器应读取 runtimeConfig，因为直接访问环境变量会绕过已声明的结构。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "```\nNUXT_PUBLIC_REGION=eu\n# handler in same deployment computes a signed URL with a private secret\n```\n哪个值可以安全地出现在渲染后的页面链接中？",
    "options": [
      "数据库凭据",
      "私有的签名密钥",
      "eu 区域，它是 public 配置",
      "会话 cookie 值"
    ],
    "correctIndex": 2,
    "explanation": "public 配置本就是给浏览器用的，因此 region 可以渲染出来，而密钥必须留在服务端，因为页面对访问者可见。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "```ts\n// app/composables/cart/useCartTotal.ts\nexport function useCartTotal() { /* ... */ }\n// page calls useCartTotal() with no import\n```\n会发生什么？",
    "options": [
      "它会变成一个路由",
      "会失败，只有顶层文件才算数",
      "可以解析，因为嵌套的 composable 文件夹也会被扫描",
      "需要 Lazy 前缀"
    ],
    "correctIndex": 2,
    "explanation": "composables 目录树会被递归扫描，因此嵌套的导出也会被注册，因为文件夹深度无关紧要。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "```ts\nimport { ref } from 'vue'\nconst n = ref(1)\n```\n在 Nuxt 页面中，这与省略 import 有什么区别？",
    "options": [
      "显式 import 会重复一份 Vue 状态",
      "显式 import 会破坏自动导入",
      "省略它总是会导致类型检查失败",
      "两者都可行，显式 import 绑定的是同一个 ref"
    ],
    "correctIndex": 3,
    "explanation": "显式和隐式绑定指向同一个导出，因此响应式状态是共享的，因为只有一个 Vue 模块实例。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "```ts\n// app/utils/format-date.ts (not in imports.dirs, not composables/)\nexport function formatDate() {}\n// page calls formatDate()\n```\n最可能发生什么？",
    "options": [
      "在注册该文件夹或移动文件之前会报引用错误",
      "可以正常工作，因为 app 下每个文件都会被扫描",
      "会变成一个组件",
      "只在服务端运行"
    ],
    "correctIndex": 0,
    "explanation": "只有被扫描的位置才会注册，因此这些文件夹之外的 utils 在配置之前是不可见的，因为扫描是按文件夹进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```ts\n// server/api/prices.ts calls getDb() with no import\n// server/utils/db.ts exports getDb\n```\n为什么处理器能解析到 getDb？",
    "options": [
      "页面为服务端导入了它",
      "Nitro 会自动导入 server utils",
      "app.vue 注册了它",
      "CSS 别名解析"
    ],
    "correctIndex": 1,
    "explanation": "server utils 属于 Nitro 自动导入，因此处理器可以直接调用，因为服务端预设会扫描该文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "server-api"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "```ts\n// app/components/base/Button.vue\n<template><BaseButton /></template>\n```\n哪个文件提供了 BaseButton？",
    "options": [
      "server/utils/Button.ts",
      "app/pages/base.vue",
      "app/components/base/Button.vue，由前缀加文件名生成",
      "一个手动注册的插件"
    ],
    "correctIndex": 2,
    "explanation": "子文件夹名会作为组件名的前缀，因此 base/Button 会解析为 BaseButton，因为 Nuxt 根据路径推导名称。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "```ts\n// two files both export useUser\n// app/composables/useUser.ts and app/utils/useUser.ts (utils registered)\n```\n可能出现什么问题？",
    "options": [
      "类型生成会完全停止",
      "路由会重复",
      "CSS 会合并",
      "useUser 的自动导入注册发生冲突"
    ],
    "correctIndex": 3,
    "explanation": "重复的导出名会在注册表中冲突，因此解析结果不明确，因为一个全局名称无法绑定两个来源。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "```ts\nimports: { autoImport: false }\nconst s = useState('s', () => 1)\n```\n在没有 import 语句的情况下会发生什么？",
    "options": [
      "在从 #imports 或 nuxt 导入之前，useState 未定义",
      "Nuxt 仍然会注入它",
      "Vue Router 提供了它",
      "它会成为来自 app.vue 的全局变量"
    ],
    "correctIndex": 0,
    "explanation": "禁用该转换就移除了注入，因此该标识符无法解析，因为没有任何东西注册它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```ts\nimport { useFetch } from '#imports'\n```\n开发者在普通的 .ts 辅助函数中使用它。为什么这有用？",
    "options": [
      "它会获取 CSS",
      "它在 SFC 注入之外显式获取自动导入的 composable",
      "它定义了一个路由",
      "它绕过了 Nitro"
    ],
    "correctIndex": 1,
    "explanation": "#imports 以显式方式暴露同一注册表，因此模板之外的辅助函数也能导入，因为该虚拟模块独立于注入而存在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "use-fetch"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "```ts\n// app/composables/useTime.ts added, editor shows red underline\nnpx nuxi prepare\n```\n此后编辑器应该知道什么？",
    "options": [
      "一个 CSS 类",
      "一个新路由",
      "从重新生成的类型中得到新的自动导入全局 useTime",
      "一个服务器端口"
    ],
    "correctIndex": 2,
    "explanation": "prepare 会重新生成声明，因此编辑器就能识别该导出，因为类型文件会镜像扫描过的文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "typescript-support"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst doubled = computed(() => n.value * 2)\n</script>\n```\ncomputed 没有任何 import。在 Nuxt SFC 中它能编译，是因为……",
    "options": [
      "它是一个 CSS 函数",
      "Script setup 会全局自动导入一切",
      "模板引擎注入了它",
      "computed 是 Vue 预设的自动导入"
    ],
    "correctIndex": 3,
    "explanation": "Vue 辅助函数是预设的自动导入，因此 computed 能被解析，因为 Nuxt 注册了标准的 Vue API。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "```ts\ndefineProps<{ tone: 'info' | 'warn' }>()\n// usage <Badge tone=\"error\" />\n```\n类型检查会报告什么？",
    "options": [
      "它会变成一个 CSS 类",
      "什么也不报告，props 只在运行时生效",
      "它会自动修正为 warn",
      "一个错误，error 不在 tone 联合类型中"
    ],
    "correctIndex": 3,
    "explanation": "字面量联合类型限制了允许的取值，因此未列出的字面量会报错，因为 prop 类型枚举了所有可选值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch<{ name: string }>('/api/x')\ndata.value.name.toUpperCase()\n```\n为什么这无需强制类型转换就能通过编译？",
    "options": [
      "泛型为 data 提供了类型，因此 name 被确定为 string",
      "Nuxt 猜测了响应数据",
      "useFetch 总是返回 any",
      "模板跳过类型检查"
    ],
    "correctIndex": 0,
    "explanation": "泛型参数传导到 data，因此属性访问会按 string 进行类型检查，因为类型推断使用了声明的结构。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\nconst id: number = route.params.id\n```\n在严格类型模式下，问题出在哪里？",
    "options": [
      "没有问题，params 就是数字",
      "params.id 是字符串，把它赋给 number 会报错",
      "route 没有类型",
      "只能赋值对象"
    ],
    "correctIndex": 1,
    "explanation": "动态路由段以字符串形式传入，因此赋值给 number 会失败，因为声明的参数类型是文本类型。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "dynamic-routes"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```ts\ndefineEmits<{ select: [id: string] }>()\nemit('select', 42)\n```\n类型检查器会怎么说？",
    "options": [
      "它会把 42 转换成字符串",
      "emit 不做类型检查",
      "42 不能赋值给 string 类型的载荷",
      "emit 的名称不对"
    ],
    "correctIndex": 2,
    "explanation": "带类型的 emit 会校验载荷，因此在声明为 string 的位置传入数字会报错，因为函数签名约束了参数类型。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "```ts\nconst count = ref(0)\ncount.value = 'two'\n```\n在 lang=\"ts\" 下会发生什么？",
    "options": [
      "Nuxt 会重写该值",
      "运行时替换会静默强制转换",
      "Ref 变成 any",
      "类型错误，推断为 number 的 ref 不接受字符串"
    ],
    "correctIndex": 3,
    "explanation": "ref 会根据初始值推断出 Ref<number>，因此后续赋值会受到类型检查，因为类型已由推断确定。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "composables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "```ts\nreturn { total: 42 } satisfies { total: number }\n```\n这里的 satisfies 保证了什么？",
    "options": [
      "对象符合约束，同时 total 仍保持字面量类型 42",
      "它只会把 total 拓宽为 number",
      "它不做检查直接强制转换",
      "它会序列化该对象"
    ],
    "correctIndex": 0,
    "explanation": "satisfies 在不拓宽类型的前提下检查是否符合约束，因此字面量类型得以保留，因为类型推断与校验是解耦的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "```ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { region: string }\n}\n```\n重新生成类型后，useRuntimeConfig().public.region 是……",
    "options": [
      "仍然是 any，类型增强被忽略",
      "被类型增强声明为 string",
      "从服务器获取的运行时值",
      "仅在 CSS 中可用"
    ],
    "correctIndex": 1,
    "explanation": "类型增强会合并到生成的接口中，因此读取时会获得声明的类型，因为接口现在包含了 region。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```json\n{ \"paths\": { \"~/*\": [\"./app/*\"] } }\n```\n在编辑器中导入 ~/components/Menu.vue 会……",
    "options": [
      "路由到 /components/Menu.vue",
      "失败，paths 只在构建时生效",
      "解析为 app/components/Menu.vue，用于跳转和类型检查",
      "变成一个公开 URL"
    ],
    "correctIndex": 2,
    "explanation": "tsconfig 的 paths 与构建别名保持一致，因此编辑器解析结果与打包结果相同，因为两者都指向 app 文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "```ts\ndefineProps<{ label?: string }>()\n// usage omits label\n```\n这种用法有效吗？",
    "options": [
      "仅在使用 defineModel 时有效",
      "无效，所有 props 都是必需的",
      "仅当存在默认值时有效",
      "有效，可选标记允许省略"
    ],
    "correctIndex": 3,
    "explanation": "可选性允许缺省，因此省略也能通过类型检查，因为声明的类型包含了缺失的情况。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "```ts\nconst user = useState<'guest' | 'member'>('user', () => 'guest')\nuser.value = 'admin'\n```\n类型检查会报告什么？",
    "options": [
      "admin 不在联合类型中，是一个错误",
      "什么也不报告，useState 没有类型",
      "它会自动收窄为 admin",
      "只有运行时存储发生变化"
    ],
    "correctIndex": 0,
    "explanation": "泛型约束了这个 ref，因此赋值未列出的字面量会失败，因为联合类型枚举了合法状态。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "use-state"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Debug: api=http://localhost:3000</p></DevOnly>\n```\n生产站点已部署。访客会看到什么？",
    "options": [
      "该段落什么也不显示",
      "localhost 调试行",
      "一个灰掉的框",
      "一个错误提示条"
    ],
    "correctIndex": 0,
    "explanation": "生产环境会抑制 DevOnly 内容，因此该行永远不会到达访客，因为插槽不会被渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "```vue\n<DevOnly><SocketProbe /></DevOnly>\n<!-- SocketProbe opens a websocket in setup -->\n```\n在生产环境中，websocket 会打开吗？",
    "options": [
      "会，setup 总是会执行",
      "不会，组件子树不会被渲染",
      "仅在服务器上",
      "仅在 hydration 之后"
    ],
    "correctIndex": 1,
    "explanation": "未渲染的分支不会被实例化，因此 setup 的副作用不会执行，因为 Vue 只在渲染时创建组件。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "composables"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "```ts\nif (import.meta.dev) { console.log('debug endpoint ready') }\n```\n生产构建执行此模块。控制台会显示什么？",
    "options": [
      "一个错误",
      "调试消息",
      "什么也没有，开发分支会被编译移除或跳过",
      "消息只出现在查看源代码中"
    ],
    "correctIndex": 2,
    "explanation": "在生产环境中 import.meta.dev 为 false，因此该分支不会生效，因为该标志在构建时已确定。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "```vue\n<ClientOnly><ClockWidget /></ClientOnly>\n```\n一位开发者希望它只在生产环境中隐藏诊断信息。问题出在哪里？",
    "options": [
      "它需要开发模式",
      "没有问题，它与 DevOnly 相同",
      "它会在服务器上显示",
      "ClientOnly 只限制在客户端，它在生产浏览器中仍会显示"
    ],
    "correctIndex": 3,
    "explanation": "ClientOnly 区分的是平台而不是环境，因此生产环境中的客户端仍会渲染它，因为该判断检查的是在哪里运行，而不是哪个构建。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "hydration"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "```vue\n<div v-if=\"showDebug\">\n  <table>route internals</table>\n</div>\n<script setup>const showDebug = import.meta.dev</script>\n```\n与 DevOnly 相比，这个手动版本……",
    "options": [
      "可以工作，但把开发环境判断扩散到了组件状态中",
      "在模板中失败",
      "在生产环境中渲染",
      "需要一个插件"
    ],
    "correctIndex": 0,
    "explanation": "手动标志能达到同样的判断效果，因此 DevOnly 只是便利封装而非魔法，因为两者最终都是在检测开发模式。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "```vue\n<DevOnly><p>Build diagnostics</p></DevOnly><h1>Status</h1>\n```\n用 curl 请求开发环境的 SSR 响应。HTML 中包含什么？",
    "options": [
      "只有标题",
      "诊断段落和标题都有",
      "只有诊断信息",
      "都没有，curl 无法触发 SSR"
    ],
    "correctIndex": 1,
    "explanation": "开发环境的 SSR 会渲染被允许的插槽，因此 curl 能看到诊断信息，因为在开发期间该判断会通过。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "ssr"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "```vue\n<DevOnly>\n  <template #fallback><p>prod</p></template>\n  <p>debug</p>\n</DevOnly>\n```\n在生产环境中，fallback 模板有什么作用？",
    "options": [
      "加载中的转圈提示",
      "显示 prod 这个词",
      "没有标准作用，DevOnly 在开发环境渲染默认插槽，否则什么都不渲染",
      "一条错误消息"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly 没有 ClientOnly 那样的 fallback 约定，因此生产环境只是省略内容，因为不存在 fallback 插槽语义。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "```vue\n<DevOnly><AdminTools /></DevOnly>\n// AdminTools performs privileged actions if rendered\n```\n为什么这种包裹方式不足以作为访问控制？",
    "options": [
      "SSR 总是会公开暴露它",
      "DevOnly 会加密操作",
      "生产环境无论如何都会渲染它",
      "隐藏界面不等于授权，接口仍必须检查权限"
    ],
    "correctIndex": 3,
    "explanation": "任何人都可以直接调用接口，因此安全必须在服务端强制执行，因为客户端隐藏并不能阻止请求。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "security"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# open homepage with DevOnly banner\nnpx nuxi build\n# preview production build\n```\n在预览中横幅会怎样？",
    "options": [
      "在生产预览中消失",
      "仍然存在，预览属于开发环境",
      "出现两次",
      "预览会失败"
    ],
    "correctIndex": 0,
    "explanation": "预览提供的是生产构建，因此开发环境判断不会通过，因为预览模式不是开发模式。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "deployment"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "```vue\n<DevOnly><HeavyProfiler /></DevOnly>\n```\n性能分析器的打包开销很大。为什么要这样包裹它？",
    "options": [
      "它在开发环境中加载更快",
      "生产环境无需打包或运行分析器子树",
      "它会变成服务端代码",
      "它会被永久缓存"
    ],
    "correctIndex": 1,
    "explanation": "将仅开发用的子树排除在生产渲染之外，既保留了开发环境中的诊断能力，又让生产用户免于承担该开销。",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "```ts\nrouteRules: {\n  '/': { prerender: true },\n  '/app/**': { ssr: false },\n  '/news/**': { swr: 3600 }\n}\n```\n访问时 / 是如何渲染的？",
    "options": [
      "在服务器上按请求渲染",
      "来自构建时预渲染好的静态 HTML",
      "作为空的 SPA 外壳",
      "仅由客户端在点击后渲染"
    ],
    "correctIndex": 1,
    "explanation": "根路由启用了预渲染，因此会直接提供构建时的 HTML，因为生成阶段已经产出了它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { ssr: false } }\n```\n用 curl 请求 /app/home，第一个响应包含什么？",
    "options": [
      "只有 JSON 载荷",
      "完整的设置页面 HTML",
      "主要是客户端外壳，而不是渲染后的页面内容",
      "总是重定向到登录页"
    ],
    "correctIndex": 2,
    "explanation": "客户端渲染的路由会先发送外壳，因此 curl 看到的内容很少，因为 Vue 在下载后于浏览器中运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "spa"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: true })\n```\n爬虫请求 /pricing。它会收到什么？",
    "options": [
      "只有脚本",
      "一个需要 JS 的空 div",
      "一个静态错误",
      "服务端渲染的价格页 HTML，内容已经存在"
    ],
    "correctIndex": 3,
    "explanation": "全局 SSR 会按请求渲染页面，因此爬虫能收到内容，因为 HTML 在脚本运行之前就已存在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/blog/**': { prerender: true } }\n```\n部署之后，编辑在 CMS 中修改了一篇文章。页面何时更新？",
    "options": [
      "只有在重新构建并重新生成之后",
      "在下一个请求时自动更新",
      "在每次客户端导航时",
      "仅在 Nitro 自身重启时"
    ],
    "correctIndex": 0,
    "explanation": "预渲染的文件在构建时就已固定，因此 CMS 的修改要等到重新生成才生效，因为运行时不会再渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "static-generation"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "```ts\nssr: false,\nrouteRules: { '/landing': { ssr: true } }\n```\n首次访问 /landing 时，页面是在……渲染的",
    "options": [
      "和其他页面一样只在浏览器中",
      "在服务器上，路由规则覆盖了全局 SPA 模式",
      "自动预渲染",
      "完全不渲染"
    ],
    "correctIndex": 1,
    "explanation": "路由级别的 ssr 优先于全局默认值，因此 /landing 会进行 SSR，因为混合规则是按路由评估的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "```\nPage A (SSR) links with NuxtLink to Page B (prerendered, payload extraction on)\n```\n点击该链接时，为 B 的数据获取了什么？",
    "options": [
      "什么也没有，数据不可能获取",
      "完整的 B HTML 文档",
      "B 的 payload 数据文件，不会对 B 进行完整的服务端重新渲染",
      "一个 websocket 流"
    ],
    "correctIndex": 2,
    "explanation": "payload 提取提供了客户端导航所需的数据，因此点击时会加载提取出的 payload，因为 B 是在构建时生成的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "payload-extraction"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "```vue\n<!-- page uses window.matchMedia in setup, route is SSR -->\n```\n会出现哪种失败情况？",
    "options": [
      "会自动隐含 ClientOnly",
      "没有问题，SSR 提供了 window",
      "它会变成预渲染",
      "服务端渲染崩溃或不匹配，因为服务器上没有 window"
    ],
    "correctIndex": 3,
    "explanation": "浏览器全局对象在 SSR 期间并不存在，因此访问 window 的 setup 代码会失败，因为渲染发生在服务器上。",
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
    "question": "```ts\nrouteRules: { '/api/prices/**': { swr: 60 } }\n```\n过期之后的请求会收到……",
    "options": [
      "过期的缓存响应，同时后台进行重新验证",
      "强制全新渲染并阻塞每个请求",
      "一个 SPA 外壳",
      "一个 404"
    ],
    "correctIndex": 0,
    "explanation": "SWR 会短暂提供过期内容，因此用户不会被阻塞，因为刷新是在过期后异步进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "caching"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "```\nSections: public docs (unchanging), account dashboard (private), live ticker (per-second)\n```\n哪种分配方式最适合混合渲染的 Nuxt 应用？",
    "options": [
      "全部预渲染",
      "文档预渲染，仪表盘 ssr 设为 false，行情条使用 SSR 或按请求获取数据",
      "全部使用 SPA",
      "全部静态生成，包括行情条"
    ],
    "correctIndex": 1,
    "explanation": "每个部分对新鲜度的需求各不相同，因此按部分匹配渲染模式正是混合渲染的意义所在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\n在没有 routeRules 的情况下，页面通常是如何生成的？",
    "options": [
      "仅客户端的外壳，配合 Node 服务器",
      "由 Node 按请求渲染",
      "在 generate/build 期间预渲染，用于静态托管",
      "只存在 API 路由"
    ],
    "correctIndex": 2,
    "explanation": "static 预设面向文件输出，因此页面会提前生成，因为没有长期运行的服务器来渲染它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "deployment"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "```bash\ncurl -s https://shop.example/products/7\n```\n该页面通过 SSR 渲染产品 7。curl 的输出包含什么？",
    "options": [
      "一个 WebSocket 握手",
      "仅一个空的根 div",
      "在任何 JavaScript 运行之前就已渲染好的产品 HTML",
      "仅一个 JSON 文件"
    ],
    "correctIndex": 2,
    "explanation": "SSR 把内容放进首个响应，因此 curl 能看到标记，因为渲染发生在服务端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "```ts\n// app/plugins/theme.server.ts\nexport default defineNuxtPlugin(() => { /* reads request cookie */ })\n```\n这段插件代码何时运行？",
    "options": [
      "在 CSS 中",
      "仅在点击之后",
      "仅在构建时",
      "在请求的服务端渲染期间"
    ],
    "correctIndex": 3,
    "explanation": ".server 后缀使它只在服务端包中加载，因此它会在每次 SSR 请求时运行，因为渲染就发生在那里。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "plugins"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = window.innerWidth\n</script>\n```\n在 SSR 页面上，这段 setup 会抛出异常。为什么？",
    "options": [
      "window 在服务端不存在",
      "innerWidth 总是为零",
      "禁止使用 ref",
      "Nuxt 会阻止 setup"
    ],
    "correctIndex": 0,
    "explanation": "服务端渲染没有 window，因此访问它会崩溃，因为 setup 会先在服务端执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "hydration"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst w = ref(0)\nonMounted(() => { w.value = window.innerWidth })\n</script>\n```\n在服务端渲染的页面上，首次绘制时 w 是什么值？",
    "options": [
      "立刻就是真实宽度",
      "初始值 0，在客户端挂载后更新",
      "一个 404 错误",
      "服务端的屏幕尺寸"
    ],
    "correctIndex": 1,
    "explanation": "onMounted 只在浏览器中运行，因此首次绘制使用初始 ref，因为赋值要等到挂载之后。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "composables"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "```ts\n// page throws createError 404 fatal during SSR setup\n```\n访问者会收到什么？",
    "options": [
      "带横幅的正常页面",
      "一个空白的 SPA 外壳",
      "带有 404 响应的错误页面",
      "仅一个客户端重定向"
    ],
    "correctIndex": 2,
    "explanation": "致命的 SSR 错误会中断渲染，因此由错误页面响应，因为请求在页面生成之前就失败了。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "error-handling"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "```vue\n<Suspense>\n  <SlowReport />\n  <template #fallback><p>Loading report</p></template>\n</Suspense>\n```\n在 SSR 流式渲染下，访问者最初看到的是……",
    "options": [
      "整页重新加载",
      "在所有部分完成之前什么都没有",
      "总是立即看到报告",
      "外壳和回退内容，随后报告流式传入"
    ],
    "correctIndex": 3,
    "explanation": "流式渲染会先输出回退内容，后续分块再替换它，因为 Suspense 是逐步完成的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "performance"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/ferry')\n// server rendered once, client hydrates\n```\n首次加载时 /api/ferry 会运行多少次？",
    "options": [
      "在服务端运行一次，其载荷在 hydration 时被复用",
      "两次，总是先服务端再客户端",
      "零次，SSR 会跳过请求",
      "永远在每次组件渲染时运行一次"
    ],
    "correctIndex": 0,
    "explanation": "匹配的载荷键会阻止客户端重新请求，因此一次服务端请求即可同时服务于首次绘制和 hydration。",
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
    "question": "```ts\n// server handler sets a session cookie, then page SSRs a redirect target\n```\n为什么这里安全的会话处理必须在服务端完成？",
    "options": [
      "Cookie 就是 CSS",
      "SSR 处理程序在浏览器收到页面之前运行",
      "客户端无法存储 Cookie",
      "中间件仅在客户端运行"
    ],
    "correctIndex": 1,
    "explanation": "服务端代码在请求期间执行，因此 Cookie 和鉴权检查都发生在任何浏览器代码之前，因为响应正在被构建。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "security"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "```\nTwo users request /account on an ssr:true route\n```\n每位用户各自会渲染出什么？",
    "options": [
      "在 JS 运行之前什么都没有",
      "同一个雕刻好的 HTML 文件",
      "若数据不同，则每次请求都由服务端渲染出各自的账户页面",
      "一个预渲染的匿名页面"
    ],
    "correctIndex": 2,
    "explanation": "按请求进行 SSR 会每次重新计算路由和数据，因此响应可以不同，因为渲染并未在构建时冻结。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst items = useState('items', () => expensiveList())\n</script>\n```\nhydration 之后，为什么客户端不会重新计算 expensiveList？",
    "options": [
      "SSR 会禁用 hydration",
      "客户端 setup 从不运行",
      "useState 缓存在 localStorage 中",
      "服务端的值已被序列化，复用时跳过初始化函数"
    ],
    "correctIndex": 3,
    "explanation": "useState 按键复用载荷状态，因此初始化函数只在服务端运行一次，因为 hydration 采用序列化后的值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-state"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = crypto.randomUUID()\n</script>\n<template><div :id=\"id\">x</div></template>\n```\n该页面使用 SSR。预计会出现什么 hydration 问题？",
    "options": [
      "路由发生变化",
      "没有问题，UUID 会同步",
      "div 被移除",
      "服务端和客户端的 id 不同，造成属性不匹配"
    ],
    "correctIndex": 3,
    "explanation": "独立生成会得到不同的 id，因此属性不匹配，因为没有共享状态来固定同一个值。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst id = useState('row-id', () => crypto.randomUUID())\n</script>\n<template><div :id=\"id\">x</div></template>\n```\n与在普通 setup 中生成相比，这样做……",
    "options": [
      "会序列化服务端的 id，从而避免那种不匹配",
      "更快地生成两个 id",
      "把 id 存进 Cookie",
      "禁用 SSR"
    ],
    "correctIndex": 0,
    "explanation": "useState 把服务端的选择带到客户端，因此两边渲染相同的 id，因为 hydration 会复用状态。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-state"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst theme = ref('light')\nif (import.meta.client) theme.value = localStorage.getItem('t') || 'light'\n</script>\n<template><p>{{ theme }}</p></template>\n```\n已存储的主题是 dark。客户端首次渲染时会发生什么？",
    "options": [
      "完全匹配，服务端也会读取存储",
      "dark 文本与服务端渲染的 light 文本冲突",
      "由于客户端检查，服务端发送 dark",
      "跳过 hydration"
    ],
    "correctIndex": 1,
    "explanation": "只有客户端读取存储，因此它的首次渲染可能与服务端 HTML 不一致，因为该值只存在于浏览器本地。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "```vue\n<ClientOnly>\n  <PayWidget />\n  <template #fallback><p>Loading payments</p></template>\n</ClientOnly>\n```\n该部分的 SSR HTML 包含什么？",
    "options": [
      "永远什么都没有",
      "完整的支付组件",
      "回退文本，组件在 hydration 之后挂载",
      "组件的源代码"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly 在服务端保留一个占位符，因此发送的是回退 HTML，因为该组件无法在服务端渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "```ts\nconst label = new Intl.DateTimeFormat('de').format(date)\n// server locale default en, client browser de\n```\n格式化后的标签会在 SSR 模板中渲染。预计会出现什么问题？",
    "options": [
      "客户端只转换为 UTC",
      "日期无法格式化",
      "SSR 会忽略 Intl",
      "服务端与客户端的本地化文本不同，存在不匹配风险"
    ],
    "correctIndex": 3,
    "explanation": "依赖环境的格式化结果各不相同，因此文本会不匹配，因为两边各自使用了默认区域设置。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "```vue\n<template><p>{{ new Date().getFullYear() }}</p></template>\n```\n服务端在 12 月 31 日渲染，客户端在次年 1 月 1 日进行 hydration。结果如何？",
    "options": [
      "该段落的文本不匹配",
      "没有问题，年份总是一致",
      "一次重定向",
      "静态生成"
    ],
    "correctIndex": 0,
    "explanation": "依赖时间的输出在跨越边界时会不同，因此 hydration 会发现文本已改变，因为渲染时刻不同。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "```vue\n<button @click=\"count++\">Clicked {{ count }} times</button>\n```\n服务端 HTML 显示 0。hydration 后用户点击。什么会递增？",
    "options": [
      "服务端状态",
      "已 hydration 的 Vue ref，监听器此时已绑定",
      "一个 CSS 计数器",
      "在重新加载之前什么都没有"
    ],
    "correctIndex": 1,
    "explanation": "hydration 会把监听器绑定到沿用的按钮上，因此点击会更新客户端响应式状态，因为该节点现在由 Vue 接管。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "composables"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "```vue\n<template>\n  <div v-if=\"isClient\">browser only banner</div>\n</template>\n<script setup>const isClient = ref(false); onMounted(() => isClient.value = true)</script>\n```\n这种模式通过……避免不匹配",
    "options": [
      "用 CSS 隐藏",
      "在服务端运行",
      "仅在挂载后、hydration 完成后渲染该分支",
      "预渲染该横幅"
    ],
    "correctIndex": 2,
    "explanation": "挂载后的变化属于正常更新，因此不会发生不匹配，因为客户端首次渲染与服务端分支一致。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "```html\n<!-- extension injects <div id=\"ad\"> before Vue hydrates -->\n```\n开发环境下 Vue 报告 hydration 不匹配。最可能的原因是什么？",
    "options": [
      "载荷提取失败",
      "组件错误地使用了 props",
      "SSR 被禁用",
      "在接管之前 DOM 被外部修改"
    ],
    "correctIndex": 3,
    "explanation": "hydration 之前的修改改变了树结构，因此 Vue 会看到并非由它渲染的节点，因为其他东西改动了 DOM。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "```vue\n<template><h1>{{ title }}</h1></template>\n```\ntitle 来自 SSR 页面上的 useAsyncData 载荷。hydration 情况如何？",
    "options": [
      "干净无异常，两边渲染序列化后的 title",
      "不匹配，title 仅存在于客户端",
      "title 只在点击后出现",
      "服务端无法渲染标题"
    ],
    "correctIndex": 0,
    "explanation": "载荷数据是共享的，因此客户端和服务端渲染出相同的文本，因为同一个请求得到的值同时供两边使用。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "use-async-data"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "```bash\ncurl -s https://app.example/settings/profile\n# app built with ssr: false\n```\n响应正文主要包含什么？",
    "options": [
      "客户端外壳和 script 标签，而不是已渲染的个人资料标记",
      "完整的个人资料 HTML",
      "一个 JSON 个人资料",
      "一个服务端错误页面"
    ],
    "correctIndex": 0,
    "explanation": "SPA 模式发送的是一个引导文档，因此 curl 看到的内容很少，因为 Vue 要在下载之后才渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "```\nStatic host, SPA build, no fallback rewrite\nUser refreshes /checkout/pay\n```\n主机返回什么？",
    "options": [
      "已渲染的结账页面",
      "404，该路径下不存在文件，且未配置外壳回退",
      "由 Nuxt 生成的重定向到 /",
      "API 响应"
    ],
    "correctIndex": 1,
    "explanation": "深层链接需要重写到外壳，因此没有重写时，静态主机无法把该路径映射到文件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "deployment"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "```\nSame static host now rewrites unknown paths to /index.html\nUser refreshes /checkout/pay again\n```\n会发生什么？",
    "options": [
      "仍然是 404，重写被忽略",
      "服务端渲染结账 HTML",
      "加载外壳，路由在浏览器中渲染 /checkout/pay",
      "Nuxt 重定向到登录页"
    ],
    "correctIndex": 2,
    "explanation": "回退服务返回应用文档，因此客户端路由会解析该 URL，因为路由在启动后会读取地址栏位置。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/admin/**': { ssr: false } }\n// rest of site ssr: true\n```\n已登录用户从 /home 点击进入 /admin/users。会发生什么重新加载？",
    "options": [
      "一次静态文件请求",
      "每次点击都整篇文档重新加载",
      "在首个 HTML 中服务端渲染管理页标记",
      "没有，在运行中的应用内进行客户端导航"
    ],
    "correctIndex": 3,
    "explanation": "应用一旦启动，路由就会在客户端切换页面，因此导航是无缝的，因为只有初始路由的渲染方式不同。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/me')\n</script>\n```\n在 ssr: false 的应用中，这次请求何时运行？",
    "options": [
      "在应用加载后于浏览器中运行",
      "在首个响应期间于服务端运行",
      "在构建时",
      "永远不会，请求被禁用"
    ],
    "correctIndex": 0,
    "explanation": "仅客户端渲染把数据请求移到浏览器，因此内容需要等待，因为没有服务端渲染先行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "use-fetch"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "```\nVisitor disables JavaScript on an ssr: false marketing page\n```\n他们会看到什么？",
    "options": [
      "同样完整的文本",
      "几乎没有页面内容",
      "打印样式表版本",
      "服务端渲染的 HTML"
    ],
    "correctIndex": 1,
    "explanation": "外壳依赖脚本执行，因此禁用 JS 的访问者会卡住，因为 Vue 永远无法构建出树。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: 'static' } })\n```\n用户在此带回退的静态主机上直接打开 /reports/2024。顺序是怎样的？",
    "options": [
      "由 Node SSR 渲染",
      "提供预渲染的报告 HTML",
      "提供外壳，路由在 JS 和数据加载后渲染报告",
      "来自 NuxtPage 的 404"
    ],
    "correctIndex": 2,
    "explanation": "静态 SPA 构建只提供一个外壳，因此深层 URL 由客户端路由解析，因为该文档是通用的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "```\nSearch crawler fetches an ssr: false pricing page without executing JS\n```\n立即可供索引的内容有哪些？",
    "options": [
      "完整渲染的表格",
      "所有定价文案",
      "如果设置了，只有 app.head 中的元数据",
      "除外壳外几乎没有内容"
    ],
    "correctIndex": 3,
    "explanation": "跳过 JS 的爬虫只能看到外壳，因此定价内容缺失，因为渲染从未在服务端运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/settings\">Settings</NuxtLink>\n```\n在 SPA 模式下首次加载后，点击它会……",
    "options": [
      "在客户端切换页面，且不重新加载文档",
      "请求由服务端渲染的整篇新 HTML 文档",
      "失败，链接需要 SSR",
      "下载一个静态文件"
    ],
    "correctIndex": 0,
    "explanation": "路由在两种模式下都会拦截内部链接，因此导航保持在应用内，因为外壳一直存在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "pages"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "```\nSlow device, ssr: false app, bundle is large\n```\n用户最初最可能看到什么？",
    "options": [
      "立即出现的文章文本",
      "脚本下载并执行期间，空白或极简的外壳",
      "立即出现的服务端渲染首屏",
      "永远没有加载过程"
    ],
    "correctIndex": 1,
    "explanation": "内容要等待打包产物执行，因此在慢速设备上外壳显示更久，因为渲染被推迟到客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "performance"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/about', '/team'] } }\nnpx nuxi build\n```\n构建完成后，这些路由对应哪些文件存在？",
    "options": [
      "只有 API JSON",
      "/about 和 /team 的预渲染 HTML，位于 .output/public",
      "两者的客户端外壳",
      "什么都没有，构建会忽略预渲染路由"
    ],
    "correctIndex": 1,
    "explanation": "列出的路由会在构建期间生成，因此会出现静态文件，因为 Nitro 会在请求之前渲染它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { crawlLinks: true } }\n// home links to /post-a and /post-b, no explicit routes\n```\n运行 generate 之后，哪些页面存在？",
    "options": [
      "所有可能的 slug",
      "只有首页",
      "首页加上通过爬取发现的链接文章",
      "只有站点地图中的文章"
    ],
    "correctIndex": 2,
    "explanation": "爬取会跟随 href，因此被链接的文章会被生成，因为爬取过程中遇到了它们的 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "```ts\n// app/pages/items/[id].vue exists\n// no routes listed, no links to specific items\nnpx nuxi generate\n```\n会生成哪些条目页面？",
    "options": [
      "一个随机条目",
      "id 1 到 1000 全部",
      "字面量 /items/[id]",
      "具体 id 一个都没有，构建器不知道这些值"
    ],
    "correctIndex": 3,
    "explanation": "参数需要具体的值，因此生成过程无法凭空创造条目，因为没有提供或发现任何 URL 实例。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "```\n.output/public/about/index.html\n.output/public/index.html\n```\n静态主机上对 /about 的请求由什么响应？",
    "options": [
      "about/index.html",
      "index.html 的首页内容",
      "一个 404",
      "app.vue"
    ],
    "correctIndex": 0,
    "explanation": "文件夹中的索引文件会解析目录 URL，因此 /about 映射到它自己的索引，因为主机会遵循这一约定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "```\nCMS title edited after deployment, page was prerendered\n curl shows old title\n```\n为什么？",
    "options": [
      "CDN 永远忽略了 CMS",
      "已烘焙的文件仍保存着构建时的 HTML",
      "预渲染会在请求时实时获取",
      "标题只在客户端"
    ],
    "correctIndex": 1,
    "explanation": "预渲染输出是冻结的，因此修改要等重新构建，因为文件是之前生成的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "```ts\n// /landing prerendered with payloadExtraction\n// visitor clicks NuxtLink to /pricing (also prerendered)\n```\n客户端为 pricing 数据获取什么？",
    "options": [
      "什么都不获取，静态站点没有数据",
      "来自 Node 的一次全新 SSR 渲染",
      "提取出来的 pricing payload 文件",
      "始终直接访问 CMS API"
    ],
    "correctIndex": 2,
    "explanation": "payload 文件会伴随预渲染的 HTML，因此导航时从生成的文件加载数据，因为没有服务器来渲染它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "payload-extraction"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "```bash\nnpx nuxi generate\n# deploy .output/public to a plain static host\n```\n哪些请求不需要 Node 服务器？",
    "options": [
      "运行时配置更改",
      "server/api 下的 API 处理器",
      "服务器中间件逻辑",
      "所有生成的页面和资源"
    ],
    "correctIndex": 3,
    "explanation": "生成的站点就是文件，因此页面分发不需要渲染器，因为 HTML 在构建时已经烘焙好了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/docs/**': { prerender: true } }\n// app remains ssr: true overall\n```\n构建之后请求一个 docs URL，它是如何被提供的？",
    "options": [
      "来自预渲染文件，其他路由仍然 SSR",
      "像其他路由一样每次请求都重新渲染",
      "作为 SPA 外壳",
      "来自数据库"
    ],
    "correctIndex": 0,
    "explanation": "选择性预渲染会冻结匹配的路由，因此 docs 是静态的，而其余部分实时渲染，因为规则是按路由配置的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "rendering-modes"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/launch'] } }\n// /launch throws during generate\n```\n在默认错误处理下，构建结果是什么？",
    "options": [
      "悄悄发布一个空白文件",
      "报告错误，该路由的生成失败",
      "跳过 launch 并保证成功",
      "Nuxt 编造回退文案"
    ],
    "correctIndex": 1,
    "explanation": "失败的预渲染无法生成有效的 HTML，因此构建会暴露该错误，因为烘焙一个损坏的页面会发布无意义的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "```\nStatic host has no prerendered file for /missing\n```\n访问者会收到什么？",
    "options": [
      "始终是首页 HTML",
      "主机凭空编造的 Nuxt 服务器渲染",
      "主机配置的响应，通常是它的 404 页面",
      "来自 Nitro 的 API JSON 错误"
    ],
    "correctIndex": 2,
    "explanation": "静态主机根据文件和规则作答，因此缺失的路径会得到配置好的回退响应，因为没有渲染器拦截它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtConfig({ nitro: { preset: 'node-server' } })\n```\n运行 nuxi build 之后，Node 主机运行的是...",
    "options": [
      ".nuxt/tsconfig.json",
      "直接运行 app/app.vue",
      "以 .output/server/index.mjs 作为服务器入口",
      "只有 public/index.html"
    ],
    "correctIndex": 2,
    "explanation": "node 预设会产出一个可运行的服务器包，因此托管服务会启动该入口，因为 Nitro 打包了运行时。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "```ts\n// server/middleware/auth-ctx.ts\nreturn (event) => { event.context.user = 'marta' }\n// handler reads event.context.user\n```\n处理器会看到什么？",
    "options": [
      "请求体",
      "undefined，context 只在客户端",
      "一个 Vue ref",
      "marta，中间件在路由处理器之前运行"
    ],
    "correctIndex": 3,
    "explanation": "中间件在上游填充事件上下文，因此处理器能读到它，因为两者共享同一个事件对象。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'cloudflare-pages' }\n// handler uses Node fs.readFileSync\n```\n为什么在那个预设上这样做有风险？",
    "options": [
      "边缘运行时缺少 Node 的 fs API",
      "Cloudflare 禁止处理器",
      "fs 只用于 CSS",
      "Pages 预设会移除服务器代码"
    ],
    "correctIndex": 0,
    "explanation": "预设目标会限制可用的 API，因此仅限 Node 的调用会失败，因为 workers 运行时不提供它们。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "```ts\n// server/plugins/timing.ts\nhook('request', (event) => { event.context.start = Date.now() })\n```\n这段 hook 代码在哪里执行？",
    "options": [
      "在每个页面组件中",
      "在 Nitro 服务器中，针对传入的请求",
      "只在浏览器中",
      "在 CSS 构建时"
    ],
    "correctIndex": 1,
    "explanation": "Nitro 插件会注册引擎 hook，因此回调会在服务器端按请求运行，因为引擎负责处理请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => '<h1>Hi</h1>')\n```\n一个 Nitro 路由返回这个字符串。响应体是什么？",
    "options": [
      "一个 JSON 数组",
      "一个 Vue 组件渲染结果",
      "作为响应体的 HTML 字符串",
      "一个重定向"
    ],
    "correctIndex": 2,
    "explanation": "处理器会序列化返回的值，因此字符串会变成字面量响应体，因为 Nitro 会原样发送它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n```\n在该输出中，server/api 的处理器会怎样？",
    "options": [
      "它们被当作 CSS 提供",
      "它们在 Node 中按请求运行",
      "它们变成 Vue 页面",
      "没有长期运行的服务器，API 路由不会按请求渲染"
    ],
    "correctIndex": 3,
    "explanation": "静态输出没有运行时服务器，因此动态处理器没有宿主，因为部署内容只有文件。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "```ts\n// server/routes/health.ts returns { ok: true }\n```\n哪个 URL 会响应？",
    "options": [
      "/health",
      "/api/health",
      "/server/health",
      "/routes/health"
    ],
    "correctIndex": 0,
    "explanation": "server/routes 映射路径时不带 /api 前缀，因此 health 位于根路径，因为该目录树没有命名空间。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "```ts\n// server/api/clock.get.ts returns Date.now()\n```\n相隔一秒的两次调用会返回...",
    "options": [
      "永远是构建时的时间戳",
      "不同的时间戳，处理器按请求运行",
      "相同的预渲染值，除非有缓存",
      "一个错误，不支持 GET"
    ],
    "correctIndex": 1,
    "explanation": "实时处理器按请求执行，因此时间值会变化，因为函数在服务器上重新运行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "caching"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "```ts\nnitro: { prerender: { routes: ['/status'] } }\n// rest of app is a normal SSR server\n```\n构建之后请求 /status...",
    "options": [
      "返回 404，因为服务器不会预渲染",
      "像每个路由一样重新渲染",
      "提供已烘焙的文件，其他路由仍然实时渲染",
      "启动一个 SPA 外壳"
    ],
    "correctIndex": 2,
    "explanation": "预渲染的路由是实时服务器中的文件，因此 /status 很快，而其他路由保持动态，因为规则是选择性的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "static-generation"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "```ts\n// server/utils/log.ts exports logRequest\n// server/api/a.ts and b.ts call it\n```\n为什么每个处理器无需导入就能共享这个辅助函数？",
    "options": [
      "CSS 别名会解析函数",
      "Vue 注册了服务器文件",
      "页面导入了处理器",
      "Nitro 会将服务器工具自动导入处理器"
    ],
    "correctIndex": 3,
    "explanation": "会为处理器扫描服务器工具，因此两个端点都能解析该辅助函数，因为 Nitro 注册了那个文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "auto-imports"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "```\nserver/api/users/[id].delete.ts\n```\n客户端发送 DELETE /api/users/9。哪个处理器会运行？",
    "options": [
      "没有处理器，删除需要页面",
      "一个页面组件",
      "仅作为端点的服务器中间件",
      "带 id 9 的 .delete 处理器"
    ],
    "correctIndex": 3,
    "explanation": "请求方法加上带参数的文件名与请求匹配，因此从路径段中读取 id，因为路由会绑定它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "```\nserver/api/docs/[...slug].get.ts returns getRouterParam(event, 'slug')\nGET /api/docs/guide/install\n```\n返回的是什么？",
    "options": [
      "guide/install 剩余的路径段",
      "只有 guide",
      "install 作为数字",
      "始终 404"
    ],
    "correctIndex": 0,
    "explanation": "通配捕获会捕获剩余部分，因此嵌套的路径段会一起到达，因为通配符可以跨斜杠。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "```\nserver/routes/sitemap.xml.ts sets Content-Type application/xml\nGET /sitemap.xml\n```\n客户端会收到什么？",
    "options": [
      "/api 下的 JSON",
      "根路径下带有 XML 内容类型的 XML 响应体",
      "一个 Vue 页面",
      "一张二进制图片"
    ],
    "correctIndex": 1,
    "explanation": "server/routes 映射到根路径，显式指定的类型会标记响应负载，因为处理器控制响应头。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "```\nserver/api/reports/monthly.get.ts\n```\n这个文件服务于哪个 URL？",
    "options": [
      "/monthly",
      "/reports/monthly",
      "/api/reports/monthly",
      "/api/monthly/reports"
    ],
    "correctIndex": 2,
    "explanation": "嵌套的 api 文件夹会扩展 /api 前缀，因此 monthly 位于 reports 之下，因为目录树与路径一致。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "```ts\n// server/api/region.ts\nexport default defineEventHandler(() => ({ region: 'eu' }))\n```\n用 curl 请求 GET /api/region 成功。响应体是...",
    "options": [
      "始终为空",
      "渲染后的 HTML",
      "一个重定向",
      "JSON { \"region\": \"eu\" }"
    ],
    "correctIndex": 3,
    "explanation": "返回的对象会序列化为 JSON，因此 API 会响应数据，因为 Nitro 就是这样处理普通对象的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "```\nserver/api/shop/[[category]].get.ts\nGET /api/shop\n```\ncategory 参数是什么？",
    "options": [
      "缺失/undefined，该路径段是可选的",
      "'shop'",
      "一个空路由匹配错误",
      "整个 URL"
    ],
    "correctIndex": 0,
    "explanation": "双方括号允许省略，因此基础路径在没有 category 时也能匹配，因为该路径段是可选的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "```ts\n// server/middleware/trace.ts sets event.context.traceId\n// server/api/ping.ts returns { trace: event.context.traceId }\n```\nGET /api/ping 返回...",
    "options": [
      "始终是 undefined，context 不共享",
      "中间件为此请求设置的 trace id",
      "一个客户端 cookie",
      "中间件文件路径"
    ],
    "correctIndex": 1,
    "explanation": "中间件和处理器共享同一个事件，因此该值向下游流动，因为 context 是按请求存储的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "```\nserver/routes/robots.txt.ts returns plain text\n```\nGET /robots.txt 收到...",
    "options": [
      "一个页面组件渲染结果",
      "带有 robots 键的 JSON",
      "来自根路由处理器的纯文本响应体",
      "一个 404，因为 txt 不是路由"
    ],
    "correctIndex": 2,
    "explanation": "根服务器路由可以模拟静态文件，因此处理器响应体会在该路径提供，因为路由会映射它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "```ts\n// server/api/items/[id].put.ts reads body and returns updated id\nPUT /api/items/4 { \"name\": \"rope\" }\n```\n哪个文件处理了它？",
    "options": [
      "server/middleware",
      "items/[id].get.ts",
      "app/pages 下的一个页面",
      "server/api 下的 items/[id].put.ts"
    ],
    "correctIndex": 3,
    "explanation": "动词后缀会选择处理器，因此 PUT 匹配 .put 文件，因为路由包含请求方法。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setHeader(event, 'Content-Type', 'text/plain')\n  return 'ok'\n})\n```\n在 server/routes/ping.ts 下，GET /ping 会产出...",
    "options": [
      "响应体 ok，标记为 text/plain",
      "JSON { ok: true }",
      "一个 HTML 错误页面",
      "什么都没有，字符串无效"
    ],
    "correctIndex": 0,
    "explanation": "处理器控制响应头和响应体，因此显式类型会标记返回的字符串，因为 Nitro 会按设置发送两者。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "```ts\nexport default defineCachedEventHandler(() => ({ n: ++counter }), { maxAge: 30 })\n```\n在 t=0、t=10、t=31 发出的请求得到的 n 值为……",
    "options": [
      "1、1、2，过期后会重新计算",
      "每次请求都是 1、2、3",
      "永远是 1、1、1",
      "0、0、0，缓存为空"
    ],
    "correctIndex": 0,
    "explanation": "在 TTL 内存储会直接重放，过期后因为 maxAge 已到，处理体再次执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => ({ v: 'new' }), { maxAge: 10, swr: true })\n// underlying source flipped to 'newer' at t=5\n```\n在 t=12（刚刚过期，启用了 swr）发出的请求会得到……",
    "options": [
      "'newer'，阻塞式，不允许旧数据",
      "重新生成期间返回旧的 'new'，下一次请求才能看到 newer",
      "一个错误",
      "构建时的值"
    ],
    "correctIndex": 1,
    "explanation": "SWR 在过期时仍返回旧数据，因此 t=12 会触发刷新而不必等待，因为重新验证是在后台进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/menu': { swr: 300 } }\n```\n五分钟内二十位访客访问 /api/menu。处理函数执行了几次？",
    "options": [
      "三百次",
      "二十次，缓存按访客区分",
      "每个 300 秒窗口大约一次，其余都是重放",
      "零次，SWR 会禁用处理函数"
    ],
    "correctIndex": 2,
    "explanation": "以 URL 为键的 SWR 在窗口内直接重放，因此执行次数大幅减少，因为第一个响应已经填满了缓存。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nuxt-config"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "```ts\n// cached handler returns session-specific greeting by URL only\n/day endpoint cached 600s\n```\n两个用户在窗口内请求。风险是什么？",
    "options": [
      "处理函数无法读取会话",
      "没有风险，此处理函数的缓存键默认包含 cookie",
      "cookie 会立即过期",
      "第二个用户可能收到第一个用户的问候语"
    ],
    "correctIndex": 3,
    "explanation": "共享的 URL 缓存会忽略身份，除非另设键，因此个人数据会泄漏，因为重放是按 URL 而不是按用户进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "security"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(handler, { maxAge: 60, staleMaxAge: 600, swr: true })\n```\n在 t=120，已过新鲜窗口但仍在 staleMaxAge 之内，请求会得到……",
    "options": [
      "重新验证进行期间返回的旧数据",
      "仅一次强制的同步重算",
      "一个 504 错误",
      "什么都没有，旧数据窗口是给 cookie 用的"
    ],
    "correctIndex": 0,
    "explanation": "staleMaxAge 把旧数据的提供延长到新鲜期之后，因此 t=120 仍会重放旧数据，因为 SWR 仍然被允许。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "```ts\n// upstream price changes every second\nrouteRules swr: 3600 on /api/prices\n```\n由此会产生什么用户可见的问题？",
    "options": [
      "价格反正会按请求刷新",
      "价格最多可能陈旧一小时",
      "路由会崩溃",
      "缓存会自行删除"
    ],
    "correctIndex": 1,
    "explanation": "较长的 TTL 会冻结重放的值，因此快速变化的数据会显得陈旧，因为重算要等到过期。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => ({ t: Date.now() }))\n// same route under routeRules { swr: 60 }\n```\n相隔 5 秒的两次请求返回的时间戳……",
    "options": [
      "都是零",
      "不同，处理函数总会执行",
      "相同，第二次是缓存重放",
      "其中一个是错误"
    ],
    "correctIndex": 2,
    "explanation": "SWR 会重放已存储的响应体，因此在窗口内时间不会前进，因为处理函数没有重新执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "```\nA prerendered /about page was generated Monday.\nA normal SSR /api/clock route has swr: 60.\n```\n到了周五，哪个仍显示周一的内容？",
    "options": [
      "时钟，SWR 会冻结构建",
      "两者都从周一起被冻结",
      "都不是，文件会实时刷新",
      "/about，它是冻结的文件；时钟会按缓存窗口刷新"
    ],
    "correctIndex": 3,
    "explanation": "预渲染文件会一直保留到重新构建，而 SWR 条目在运行时过期，因为只有前者是构建产物。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "```ts\ndefineCachedEventHandler(() => expensiveReport(), { maxAge: 120 })\n```\n两分钟内出现流量高峰。对 expensiveReport 有什么影响？",
    "options": [
      "只执行一次，高峰由重放来承担",
      "尽管有缓存，仍按请求执行",
      "在每个浏览器中执行",
      "部署后从不执行"
    ],
    "correctIndex": 0,
    "explanation": "TTL 重放吸收了高峰，因此昂贵的处理体每个窗口只执行一次，因为重复请求由存储来应答。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "performance"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/**': { swr: 60 } }\n// POST /api/orders handler creates an order\n```\n为什么创建订单不应依赖这条缓存规则？",
    "options": [
      "POST 路由无法存在",
      "变更操作必须按请求执行，缓存针对的是安全的 GET 重放",
      "SWR 会加密订单",
      "缓存会让 POST 变成静态的"
    ],
    "correctIndex": 1,
    "explanation": "缓存重放会跳过副作用，因此写操作需要不缓存的处理函数，因为每个 POST 都必须真正执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "api-handlers"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "```ts\n// pages A and B prerendered, extraction on\n// A uses useFetch('menu', ...), B does not\n```\n在浏览器中从 A 点击进入 B 时，B 的数据取自……",
    "options": [
      "一次实时的 SSR 渲染",
      "构建时生成的 B payload 文件",
      "复用的 A 页面 payload",
      "浏览器发起的数据库查询"
    ],
    "correctIndex": 1,
    "explanation": "每个预渲染目标都有自己的 payload，因此导航时会加载该文件，因为数据已随 HTML 一并烘焙进去。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/menu', { key: 'menu' })\n```\nSSR 水合之后，data 来自哪里？",
    "options": [
      "本地存储",
      "总会再发一次相同的客户端请求",
      "键为 menu 的序列化 payload 条目",
      "CSS 自定义属性"
    ],
    "correctIndex": 2,
    "explanation": "按 key 查找 payload 即可取得服务端结果，因此水合时会复用它，因为该请求已被序列化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "```\n/pricing prerendered without extraction\n/shared nav data is sizeable\n```\n每个预渲染页面都要付出什么代价？",
    "options": [
      "payload 会变成 CSS",
      "没有代价，HTML 不包含数据",
      "路由无法预渲染",
      "共享数据在每个 HTML 文件中被重复内嵌"
    ],
    "correctIndex": 3,
    "explanation": "内联序列化会把数据复制到每个文件，因此才有了提取机制来避免重复，否则静态页面会反复复制同一份数据。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "```ts\n// live SSR route /search, not prerendered\n// user navigates client-side from a prerendered page\n```\n/search 如何获取数据？",
    "options": [
      "在导航时发起新的服务端/数据请求",
      "从烘焙好的 payload 文件",
      "从上一页的 payload",
      "它无法进行客户端导航"
    ],
    "correctIndex": 0,
    "explanation": "未预渲染的路由没有对应文件，因此导航时必须实时请求，因为不存在生成的 payload。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "rendering-modes"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "```ts\n// page calls useAsyncData('ferries', ...)\n// payload key renamed to 'boats' in code only\n```\n面对过期的预渲染 payload，水合可能会……",
    "options": [
      "无论键是什么都能找到",
      "在新的查找下找不到已存储的 ferries 条目",
      "自动重命名 payload 的键",
      "总是完全忽略数据"
    ],
    "correctIndex": 1,
    "explanation": "查找是按 key 进行的，因此改名会破坏匹配，因为序列化结果是以原始名称索引的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "```\nStatic host serves /guide/index.html and its payload file\n```\n点击进入 /guide/next 需要 next 的数据。客户端会请求……",
    "options": [
      "再次请求 guide 的 HTML",
      "一个 Node SSR 端点",
      "next 页面的 payload 文件，然后在没有服务端的情况下完成渲染",
      "一个 websocket 订阅"
    ],
    "correctIndex": 2,
    "explanation": "预渲染导航把 HTML 与 payload 文件配对，因此客户端以文件形式获取数据，因为生成阶段已提供了它。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "```ts\n// two useFetch calls keys 'a' and 'b' on one SSR page\n```\n渲染之后 payload 中包含什么？",
    "options": [
      "在点击之前什么都没有",
      "只有最后一次请求",
      "只有 CSS",
      "a 和 b 两个结果的条目"
    ],
    "correctIndex": 3,
    "explanation": "每个通用请求都会以自身的 key 序列化，因此 payload 会汇总所有结果，因为水合可能需要全部结果。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "```ts\nuseFetch('/api/x', { server: false })\n```\n在 SSR 页面上，初始 payload 中该 key 对应什么？",
    "options": [
      "没有服务端结果，请求会在加载后于客户端执行",
      "服务端返回的 API 结果",
      "一个预渲染文件",
      "页面的 HTML"
    ],
    "correctIndex": 0,
    "explanation": "server:false 会跳过 SSR 执行，因此该 key 不会序列化任何内容，因为客户端稍后才发起请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-fetch"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "```ts\nexperimental: { payloadExtraction: true }\n// pages prerendered in a normal build\n```\n构建之后，已获取的结果存放在哪里？",
    "options": [
      "只在浏览器内存中",
      "在与 HTML 相邻的独立 payload 输出中",
      "只在运行时的 Nitro 存储中",
      "在 CSS 打包产物中"
    ],
    "correctIndex": 1,
    "explanation": "提取会把数据写到标记文件旁边，因此静态导航可以加载它，因为文件在构建后仍然存在。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "```vue\n<!-- page reads useState('cart') set during SSR -->\n```\n水合之后，cart 的值来自……",
    "options": [
      "自动来自 cookie",
      "在浏览器中重新运行服务端初始化器",
      "payload 中序列化的状态",
      "总是重新发起一次 API 调用"
    ],
    "correctIndex": 2,
    "explanation": "状态会随数据一起序列化，因此客户端沿用服务端的值，因为 useState 的 key 衔接了两次渲染。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-state"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue -->\n<template><section>Users shell <NuxtPage /></section></template>\n<!-- app/pages/users/profile.vue -->\n```\n访问 /users/profile 会渲染……",
    "options": [
      "404，嵌套需要额外配置",
      "只有 Profile，没有外层框架",
      "Users 外壳，Profile 位于其出口内",
      "users.vue 渲染两次"
    ],
    "correctIndex": 2,
    "explanation": "父级与子级路由记录会形成嵌套，因此子级在父级的出口中渲染，因为那里的 NuxtPage 承载了匹配到的子级。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/users.vue without NuxtPage -->\n<!-- app/pages/users/profile.vue exists -->\n```\n访问 /users/profile 会显示……",
    "options": [
      "总是错误页面",
      "Profile 自动替换父级",
      "Nuxt 把两者叠加显示",
      "父级的内容，子级没有可渲染的出口"
    ],
    "correctIndex": 3,
    "explanation": "子路由需要父级的出口，因此没有 NuxtPage 时它无处显示，因为嵌套是由模板驱动的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "```vue\n<NuxtPage :page-key=\"(route) => route.fullPath\" />\n<!-- navigating /items/1 to /items/2 -->\n```\n页面组件会发生什么？",
    "options": [
      "它会针对新的完整路径重新挂载",
      "它会复用条目 1 的 setup 状态",
      "它会被预渲染",
      "路由被禁用"
    ],
    "correctIndex": 0,
    "explanation": "以完整路径作为键会让每个 URL 成为新实例，因此 setup 会重新执行，因为 Vue 的身份标识跟随该 key。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/[[tab]].vue -->\n```\n访问 /（没有路径段）时，该页面渲染时 tab 为……",
    "options": [
      "字符串 \"index\"",
      "未定义/不存在，该路径段是可选的",
      "404",
      "总是空数组"
    ],
    "correctIndex": 1,
    "explanation": "可选参数允许缺省，因此根路径也能匹配该页面而没有 tab 值，因为该路径段可以省略。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ alias: ['/home', '/start'] })\n// on app/pages/index.vue\n```\n访问 /start 会渲染……",
    "options": [
      "404",
      "被 Nuxt 阻止的指向 / 的重定向链",
      "index 页面，别名 URL 共用该路由",
      "错误页面"
    ],
    "correctIndex": 2,
    "explanation": "别名是同一个路由记录的备用匹配，因此 /start 渲染 index，因为路由器把它解析到同一个页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "```\napp/pages/docs/[...slug].vue\nGET /docs/a/b/c\n```\nroute.params.slug 是……",
    "options": [
      "数字 3",
      "只有 a",
      "只有 c",
      "捕获全部路由段收集到的 a、b、c"
    ],
    "correctIndex": 3,
    "explanation": "捕获全部参数会收集剩余部分，因此嵌套的 docs 路径会一起传入，因为通配符跨越多个路径段。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/index.vue -->\n<script setup>definePageMeta({ layout: 'bare' })</script>\n```\n没有导入 definePageMeta。为什么它仍能编译？",
    "options": [
      "它是 Nuxt 编译器宏，在构建时被转换",
      "Vue 全局导入了所有宏",
      "模板引擎提供了它",
      "它是一个 CSS 函数"
    ],
    "correctIndex": 0,
    "explanation": "页面元信息宏是框架级的转换，因此该调用会被 Nuxt 改写，因为不需要运行时导入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "```\nNo app/pages file matches /no-such-thing\n```\n访客会收到……",
    "options": [
      "静默返回首页内容",
      "404 错误流程/页面",
      "保证返回状态码 200 的空布局",
      "一个自动生成的路由"
    ],
    "correctIndex": 1,
    "explanation": "未匹配的路径没有页面记录，因此由错误处理来响应，因为路由没有找到可渲染的内容。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "error-page"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/products/[id].vue setup reads param once -->\n<!-- navigate /products/1 -> /products/2 same component -->\n```\n在不改变 page-key 的情况下，setup……",
    "options": [
      "在客户端导航时被禁用",
      "每次参数变化都完全重新执行",
      "不会重新执行，但响应式的路由参数会更新",
      "只在服务端执行"
    ],
    "correctIndex": 2,
    "explanation": "Vue Router 对同一路由记录的导航会复用实例，因此只执行一次的 setup 读到的是旧值，除非使用响应式，因为实例身份保持不变。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "```vue\n<!-- app/pages/account.vue -->\n<template><main>Account <NuxtPage /></main></template>\n<!-- no account/ children -->\n```\n访问 /account 会显示……",
    "options": [
      "什么都没有，页面需要子级",
      "404 子级错误",
      "默认布局嵌套两层",
      "Account 外壳，出口为空"
    ],
    "correctIndex": 3,
    "explanation": "父级路由可以单独匹配，因此渲染它自己的模板，空出口等待子级，因为没有匹配到任何子级。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "```vue\n<!-- app/layouts/default.vue -->\n<template><header>Nav</header><slot /><footer>Foot</footer></template>\n<!-- app/pages/about.vue, no meta -->\n```\n访问 /about 会显示……",
    "options": [
      "一个错误，布局需要 meta",
      "仅有 about 页面的内容",
      "只有页脚",
      "导航页头，about 内容位于插槽中，然后是页脚"
    ],
    "correctIndex": 3,
    "explanation": "默认布局会包裹未配置的页面，因此它的插槽会把页面嵌入页头与页脚之间。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```vue\n<!-- layouts/default.vue counter in setup -->\n<!-- navigate /a -> /b, both use default -->\n```\n导航之后，布局中的计数器……",
    "options": [
      "保持不变，布局实例被复用",
      "每个页面都重置为零",
      "变成页面标题",
      "被存进 cookie"
    ],
    "correctIndex": 0,
    "explanation": "同级页面共享已挂载的布局，因此局部状态会保留下来，因为 Vue 不会重新挂载同一个布局。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "```vue\n<NuxtLayout :key=\"route.fullPath\">\n  <NuxtPage />\n</NuxtLayout>\n```\n从 /a 导航到 /b 会对布局产生什么影响？",
    "options": [
      "没有影响，布局上的 key 会被忽略",
      "通过 key 按完整路径重新挂载",
      "卸载路由",
      "切换到 error.vue"
    ],
    "correctIndex": 1,
    "explanation": "改变 key 会重建实例，因此布局的 setup 会按路径重新执行，因为标识跟随 key。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "```\napp/layouts/admin-panel.vue\ndefinePageMeta({ layout: 'adminPanel' })\n```\n哪个布局会包裹该页面？",
    "options": [
      "改用 default.vue",
      "没有，名称必须完全匹配且为小写",
      "admin-panel.vue，短横线文件名映射为 adminPanel",
      "一个服务器路由"
    ],
    "correctIndex": 2,
    "explanation": "文件名规范化会把短横线命名转成驼峰命名，因此 adminPanel 会选中该文件，因为布局名称是由文件名推导出的标识符。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "directory-structure"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue has its own full markup, no NuxtLayout -->\n```\n为什么在那里省略布局更安全？",
    "options": [
      "SSR 只在出错时剥离布局",
      "错误页面不能使用插槽",
      "布局禁止使用 error 属性",
      "默认布局可能正是抛出异常的那个组件"
    ],
    "correctIndex": 3,
    "explanation": "避开可能已损坏的外壳可以防止级联失败，因此 error.vue 独立存在，因为布局本身可疑。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "error-page"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "```vue\n<!-- checkout.vue definePageMeta({ layout: false }) -->\n<!-- layouts/default.vue exists -->\n```\n什么会包裹 checkout？",
    "options": [
      "什么都不包裹，layout 为 false 时会完全退出",
      "仍然是 default.vue",
      "error.vue",
      "app.vue，作为一条布局记录"
    ],
    "correctIndex": 0,
    "explanation": "false 表示不选择任何布局，因此页面会裸渲染，因为包裹是按页面选择退出的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "```vue\n<!-- layouts/bare.vue: <main><slot /></main> -->\n<!-- login.vue definePageMeta({ layout: 'bare' }) -->\n```\n登录页面的结构是……",
    "options": [
      "默认页头加上登录内容",
      "用 bare 的 main 包裹登录内容",
      "登录内容没有任何包裹",
      "错误页面"
    ],
    "correctIndex": 1,
    "explanation": "按名称选择布局会替换默认外壳，因此 bare 会包裹页面，因为 meta 选中了它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "```vue\n<!-- app/app.vue has no NuxtLayout, only NuxtPage -->\n<!-- layouts/default.vue exists -->\n```\n页面会得到默认布局吗？",
    "options": [
      "只在生产环境",
      "会，布局会自动生效",
      "不会，必须存在 NuxtLayout 才能渲染布局",
      "只在服务器端"
    ],
    "correctIndex": 2,
    "explanation": "NuxtLayout 是布局的出口，因此没有它就没有用于承载页面的插槽，因为缺少了外壳。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "```vue\n<!-- layouts/docs.vue fetches nav in setup -->\n<!-- two docs pages share it, client navigation -->\n```\n跨这次导航，导航数据的获取次数是多少？",
    "options": [
      "每次点击两次",
      "始终每个页面一次",
      "从不，布局不能获取数据",
      "一次，布局保持不变，不会按页面重复获取"
    ],
    "correctIndex": 3,
    "explanation": "持久布局的 setup 只运行一次，因此导航会复用它已获取的导航数据，因为实例保持挂载。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "composables"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "```vue\n<template><div><aside>Side</aside><slot /></div></template>\n<!-- page content -->\n```\n页面内容会出现在该布局的哪里？",
    "options": [
      "在 aside 之后，位于插槽所在的位置",
      "始终在 aside 之前",
      "在 aside 元素内部",
      "作为一个独立路由"
    ],
    "correctIndex": 0,
    "explanation": "插槽的位置决定内容放置的位置，因此内容会流到插槽所在之处，因为布局就是普通的包装组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "components"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Map.client.vue uses window.L -->\n<template><div ref=\"el\" /></template>\n```\n在 SSR 页面中，地图子树最初……",
    "options": [
      "在客户端挂载前不存在或只是占位，从而避免在服务器端访问 window",
      "在服务器端完整渲染",
      "抛出异常，因为禁止使用 client 文件",
      "变成静态 HTML"
    ],
    "correctIndex": 0,
    "explanation": "client 后缀会把渲染推迟到浏览器，因此 SSR 无法触及 window 代码，因为服务器端没有 window。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "```vue\n<!-- app/components/Price.server.vue pure formatting -->\n```\n在已水合的页面中，这个组件……",
    "options": [
      "带着点击处理器一起水合",
      "只在服务器端渲染 HTML，没有客户端实例",
      "运行 window 代码",
      "需要 Lazy 前缀"
    ],
    "correctIndex": 1,
    "explanation": "server 后缀表示输出不进行水合，因此没有交互性，因为客户端从不会实例化它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "ssr"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "```ts\ncomponents: [{ path: '~/components/ui', prefix: 'Ui', pathPrefix: false }]\n// ui/Button.vue\n```\n模板标签是……",
    "options": [
      "只能是 <Button />",
      "<UiUiButton />",
      "通过显式前缀得到 <UiButton />，不含文件夹路径",
      "一个路由 /ui/Button"
    ],
    "correctIndex": 2,
    "explanation": "显式前缀加上关闭 pathPrefix 会得到 UiButton，因此不会前置文件夹名，因为命名配置控制推导方式。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "```vue\n<template><app-button label=\"Save\" /></template>\n<!-- app/components/AppButton.vue -->\n```\n这样能解析到组件吗？",
    "options": [
      "它会懒加载该组件",
      "不能，模板只接受 PascalCase",
      "它总是会变成普通 HTML 元素",
      "能，短横线标签会映射到 PascalCase 组件"
    ],
    "correctIndex": 3,
    "explanation": "Vue 会解析大小写变体，因此短横线写法也能找到已注册的组件，因为 Nuxt 的名称经过规范化。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "```vue\n<button @click=\"show = true\">Open</button>\n<LazyReportPanel v-if=\"show\" />\n```\nReportPanel 的代码块何时被下载？",
    "options": [
      "当 show 首次变为 true 并渲染时",
      "始终在页面初次加载时",
      "从不，Lazy 表示未使用",
      "只在预渲染期间"
    ],
    "correctIndex": 0,
    "explanation": "Lazy 组件在首次渲染时加载，因此条件开关会推迟下载，因为子树是按需挂载的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "```vue\n<!-- components/forms/EmailField.vue and components/EmailField.vue both exist -->\n<template><EmailField /></template>\n```\n会出现什么歧义？",
    "options": [
      "路由冲突",
      "同一个名称有两个候选，解析时可能警告或按优先级选择",
      "属性会自动合并",
      "SSR 会复制该标签"
    ],
    "correctIndex": 1,
    "explanation": "推导出的名称重复会冲突，因此一个标签无法明确绑定，因为两个文件都声称拥有它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "```ts\n// nuxt.config components dirs includes ~/shared-ui global\n// shared-ui/Badge.vue used by a page with no import\n```\n为什么在那种情况下 Badge 能被解析？",
    "options": [
      "页面会隐式导入所有组件",
      "仓库里的每个文件夹都会被扫描",
      "配置的目录会被扫描并注册",
      "服务器端的 utils 会注册组件"
    ],
    "correctIndex": 2,
    "explanation": "自定义目录会扩展扫描范围，因此 Badge 能被识别，因为配置告诉了 Nuxt 组件所在的位置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "nuxt-config"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "```vue\n<!-- wrapper with <slot name=\"header\" /> -->\n<template><TimesCard><template #header>Times</template></TimesCard></template>\n```\n“Times”会出现在哪里？",
    "options": [
      "在页脚插槽中",
      "作为路由标题",
      "只在 CSS 中",
      "在外壳的 header 插槽位置"
    ],
    "correctIndex": 3,
    "explanation": "具名插槽会把父级内容路由到出口，因此 header 标记会落在该位置，因为子组件在那里渲染它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "layouts"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "```vue\n<!-- app/components/ui/Button.vue, default pathPrefix -->\n<template><UiButton /></template>\n```\nUiButton 是正确的吗？",
    "options": [
      "是的，ui 文件夹会在推导名称中作为 Button 的前缀",
      "不是，只有 Button 能用",
      "它始终需要显式导入",
      "它会变成服务器路由"
    ],
    "correctIndex": 0,
    "explanation": "子文件夹名会成为组件的前缀，因此 ui/Button 是 UiButton，因为推导时会拼接路径片段。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "```vue\n<LazyChart v-if=\"opened\" />\n<!-- button sets opened=true -->\n```\n首次点击对网络的影响是什么？",
    "options": [
      "图表在加载时就已下载",
      "先下载图表代码块，然后挂载图表",
      "什么都不会下载，Lazy 只用于 SSR",
      "会发生整页重新加载"
    ],
    "correctIndex": 1,
    "explanation": "条件式懒渲染会按需触发获取，因此点击时才付出下载代价，因为挂载一直在等待。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "```ts\n// app/composables/useTotals.ts\nexport function useTotals() { const t = ref(0); return { t } }\nexport function formatTotal(n) { /* ... */ }\n```\n某个页面在未导入的情况下调用了 formatTotal(3)。为什么可以这样？",
    "options": [
      "只有以 use 开头的导出会被注册",
      "composables 文件中的所有导出都会被自动导入",
      "formatTotal 会变成组件",
      "它是 Vue 的内置功能"
    ],
    "correctIndex": 1,
    "explanation": "扫描会索引每一个具名导出，因此辅助函数也能被解析，因为注册并不限于 use 开头的名称。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "```ts\nfunction useBad() {\n  setTimeout(() => onMounted(() => {}), 100)\n}\n```\n为什么在 timeout 里注册 onMounted 不可靠？",
    "options": [
      "Nuxt 不需要实例",
      "禁止使用定时器",
      "异步 setup 打破同步性后，生命周期上下文已经丢失",
      "钩子在服务器端运行"
    ],
    "correctIndex": 2,
    "explanation": "钩子必须在 setup 期间同步注册，因此延迟注册会错过实例，因为上下文已经结束。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "```ts\nconst state = reactive({ count: 0 })\nconst { count } = useCounter(state) // returns destructured count\n```\n递增 state.count 不会更新解构出来的 count，因为……",
    "options": [
      "计数是服务器端状态",
      "响应式对象会被冻结",
      "Vue 禁止解构",
      "普通解构复制的是原始值"
    ],
    "correctIndex": 3,
    "explanation": "对响应式对象解构得到的是快照值，因此后续的变更不可见，因为绑定已经脱离。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "```ts\nconst { total } = useCart() // useCart returns { total: ref } via toRefs-safe object\n```\n添加商品后模板显示的 total 仍是旧值。最可能的原因是什么？",
    "options": [
      "在脚本中解构 ref 时丢失了它的响应式关联",
      "购物车状态在每次渲染时重置",
      "模板无法读取 ref",
      "SSR 序列化了旧数据"
    ],
    "correctIndex": 0,
    "explanation": "丢失 ref 对象会破坏追踪，因此显示会停住，因为更新作用于另一个对象。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "state-management"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "```ts\nasync function load() {\n  await someDelay()\n  return useFetch('/api/x') // after await, in an event handler\n}\n```\n为什么这里的 Nuxt 上下文可能不可用？",
    "options": [
      "useFetch 只能在客户端使用",
      "Nuxt 实例上下文无法跨越任意异步边界",
      "事件处理器不能获取数据",
      "await 会清除 ref"
    ],
    "correctIndex": 1,
    "explanation": "上下文在 setup 期间是异步局部的，因此 await 之后的调用可能丢失它，因为实例不会被隐式传递。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "use-fetch"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "```ts\n// app/utils/useTheme.ts not registered in imports.dirs\nconst t = useTheme()\n```\n没有注册时会发生什么？",
    "options": [
      "它会变成组件",
      "utils 总是自动导入",
      "在文件夹被扫描或手动导入之前，useTheme 是未定义的",
      "NuxtPage 会提供它"
    ],
    "correctIndex": 2,
    "explanation": "只有被扫描的文件夹才会注册，因此其外的 utils 不可见，因为自动导入由位置决定。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "```ts\n// composable caches last user in module variable\nlet cachedUser = null\n```\n同一服务器上的两个 SSR 请求可能……",
    "options": [
      "禁用 setup",
      "自动按请求隔离",
      "始终安全地串行化",
      "看到彼此缓存的用户，造成跨请求泄漏"
    ],
    "correctIndex": 3,
    "explanation": "模块作用域在服务器端是进程全局的，因此并发请求会共享它，因为隔离需要按请求的状态。",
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
    "question": "```ts\nconst url = useRequestURL()\n// SSR page builds canonical link\n```\n为什么这里它比 location.origin 更好？",
    "options": [
      "SSR 没有 location，但请求的 URL 是可用的",
      "location 在服务器端可用",
      "URL 就是 cookie",
      "SSR 禁止使用字符串"
    ],
    "correctIndex": 0,
    "explanation": "服务端渲染没有浏览器的全局对象，因此由请求对象提供 origin，因为 Nuxt 显式暴露了它。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "ssr"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst { data } = await useFetch('/api/report')\n</script>\n```\n在 SSR 下于 setup 中使用顶层 await，意味着首个 HTML……",
    "options": [
      "立即显示没有数据的回退内容",
      "等待报告，使内容出现在初始响应中",
      "在服务器端跳过获取",
      "只在点击后渲染"
    ],
    "correctIndex": 1,
    "explanation": "被 await 的 setup 会挂起渲染，因此 SSR 在数据到达后才完成，因为组件没有数据就无法完成。",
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
    "question": "```ts\nexport function useWindowWidth() {\n  const w = ref(0)\n  if (import.meta.client) { onMounted(() => w.value = window.innerWidth) }\n  return w\n}\n```\nSSR 首次绘制时显示的宽度……",
    "options": [
      "错误页面",
      "来自服务器的真实宽度",
      "为 0，客户端挂载后更新",
      "服务器显示器的视口宽度"
    ],
    "correctIndex": 2,
    "explanation": "仅在客户端的赋值要等到挂载，因此初次渲染使用默认值，因为服务器端没有 window。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "```ts\n// app/plugins/analytics.ts (universal)\nconsole.log('analytics ready')\n```\nSSR 首次加载会记录几次日志？",
    "options": [
      "仅在服务器上记录一次",
      "仅在浏览器中记录一次",
      "两次：先运行服务端插件，再运行客户端插件",
      "从不记录，通用插件会被跳过"
    ],
    "correctIndex": 2,
    "explanation": "通用插件会在两个应用实例中执行，所以日志会在边界两侧重复，因为服务端和客户端都会各自启动插件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'theme', parallel: true,\n  async setup() { /* fetch remote theme */ }\n})\n// page reads $theme in setup\n```\n在启用 parallel 且远程获取被 await 的情况下，什么可能延迟挂载？",
    "options": [
      "服务器会自动重试",
      "什么都不会延迟，parallel 会跳过 setup",
      "只有 CSS 会延迟挂载",
      "页面 setup 会等待异步插件的 Promise 链"
    ],
    "correctIndex": 3,
    "explanation": "parallel 允许并发，但挂载仍然会等待完成，因此缓慢的获取可能阻塞页面，因为插件会在渲染之前结束。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'reports', dependsOn: ['auth']\n})\n```\n保证的是哪种顺序？",
    "options": [
      "名为 auth 的插件在 reports 运行之前完成",
      "reports 按字母顺序最先运行",
      "两者总是并行运行",
      "auth 只在浏览器中加载"
    ],
    "correctIndex": 0,
    "explanation": "dependsOn 会按顺序执行指定的前置插件，因此 reports 可以使用 auth 提供的值，因为依赖的完成是被强制保证的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "```ts\nconst nuxtApp = useNuxtApp()\nnuxtApp.hook('app:mounted', () => trackReady())\n```\ntrackReady 何时触发？",
    "options": [
      "在 CSS 编译期间",
      "在客户端应用挂载之后",
      "仅在每次服务器请求时",
      "在构建时"
    ],
    "correctIndex": 1,
    "explanation": "生命周期钩子会广播挂载事件，因此回调会在该阶段运行，因为钩子总线会发出该事件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "```ts\n// plugin A provides { $mode: 'a' }\n// plugin B (later) provides { $mode: 'b' }\n```\n读取 $mode 的组件会看到……",
    "options": [
      "一个数组 [a, b]",
      "a，第一个总是胜出",
      "b，后提供的会覆盖同一个键",
      "一个错误，因为重复项总是致命的"
    ],
    "correctIndex": 2,
    "explanation": "provide 会合并到同一个实例上，因此后赋值会替换该键，因为属性是按顺序覆盖的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "```ts\n// app/plugins/broken.ts throws in setup\n// SSR request arrives\n```\n预期结果是什么？",
    "options": [
      "客户端渲染一个警告页面",
      "页面渲染时忽略插件",
      "只有该插件会被静默无限重试",
      "请求报错，而不是渲染页面"
    ],
    "correctIndex": 3,
    "explanation": "插件失败会中止应用创建，因此无法继续渲染，因为 setup 先于任何页面挂载执行。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "```ts\n// server-only values set in universal plugin on server: secretToken\n// client logs $secretToken\n```\n默认情况下，客户端插件实例持有什么？",
    "options": [
      "它自己在客户端运行时的值，而不是服务端实例的 secret",
      "完全相同的服务端对象引用",
      "自动获得一份序列化副本",
      "服务端内存"
    ],
    "correctIndex": 0,
    "explanation": "不同实例不共享内存，因此客户端插件会重新运行 setup，因为只有序列化数据能跨越边界。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "ssr"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtPlugin({\n  name: 'late', enforce: 'post',\n  setup(nuxtApp) { return { provide: { late: nuxtApp.$early + 1 } } }\n})\n```\n这里 enforce post 为什么有帮助？",
    "options": [
      "它使插件仅在客户端运行",
      "它保证更早的插件已经先提供了 $early",
      "它会预渲染 late",
      "它会禁用并行模式"
    ],
    "correctIndex": 1,
    "explanation": "post 顺序会在默认插件之后运行，因此依赖已经存在，因为更早的 provide 已经生效。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```ts\n// 10. reports.ts with dependsOn none, parallel: true\n// startup on slow network\n```\n与顺序 await 相比，启动上的好处是什么？",
    "options": [
      "网络调用变成本地调用",
      "插件被完全跳过",
      "相互独立的插件会重叠执行，而不是串行等待",
      "挂载从不等待插件"
    ],
    "correctIndex": 2,
    "explanation": "并发会让等待时间重叠，因此总启动时间缩短，因为独立的 Promise 会同时推进。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "performance"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "```ts\nreturn { provide: { greet: () => 'hi' } }\n// template {{ $greet() }} in a page\n```\n模板中如何访问 greet？",
    "options": [
      "通过 CSS",
      "作为路由查询参数",
      "在模板中导入插件文件",
      "作为应用属性 $greet，由插件提供"
    ],
    "correctIndex": 3,
    "explanation": "provide 会附加到应用实例上，因此模板可以将其作为属性访问，因为 Vue 会暴露应用的 provide。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "components"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "```ts\n// modules/chart/index.ts\nsetup() { addImports({ name: 'useChartTheme', from: resolve('./runtime/composables/useChartTheme') }) }\n```\n启用之后，页面可以……",
    "options": [
      "跳过 nuxt.config",
      "路由到 /useChartTheme",
      "仅加载图表 CSS",
      "无需导入即可调用 useChartTheme()"
    ],
    "correctIndex": 3,
    "explanation": "addImports 会全局注册该辅助函数，因此页面可以解析它，因为模块告诉了扫描器它的位置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "auto-imports"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "```ts\nsetups: { /* module defaults */ }\n// nuxt.config sets myModule: { color: 'navy' }, default color red\n```\n模块内部最终生效的是哪个颜色选项？",
    "options": [
      "navy，项目配置会覆盖默认值",
      "始终是 red",
      "两者拼接",
      "undefined，默认值会阻止配置"
    ],
    "correctIndex": 0,
    "explanation": "用户选项会叠加在默认值之上，因此项目配置胜出，因为配置合并会优先采用实际应用的项目设置。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "```ts\n// module runtime/components/Chart.vue\nsetup() { addComponentsDir({ path: resolve('./runtime/components'), prefix: 'Ui' }) }\n```\n模板中的用法是……",
    "options": [
      "只能用 <Chart>，前缀被忽略",
      "按配置的前缀使用 <UiChart />",
      "/runtime/components/Chart 路由",
      "服务端导入"
    ],
    "correctIndex": 1,
    "explanation": "注册组件目录会应用前缀，因此标签会按派生出的名称解析，因为模块暴露了它的文件夹。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "```ts\nconst resolver = createResolver(import.meta.url)\naddPlugin(resolver.resolve('./runtime/plugin'))\n```\n这里为什么使用 resolver.resolve？",
    "options": [
      "它创建一个路由",
      "它在运行时解析一个 URL",
      "它相对于该模块文件定位插件",
      "它对插件做哈希"
    ],
    "correctIndex": 2,
    "explanation": "模块会被项目移动到不同位置，因此相对解析会把路径锚定到模块上，因为使用绝对路径猜测会失效。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "```ts\n// nuxt.config modules array no longer lists 'my-module'\n```\n重启之后，它提供的 $helper 会变成……",
    "options": [
      "仅有 CSS",
      "仍可从缓存中获取",
      "一个页面路由",
      "不可用，因为该模块未被加载"
    ],
    "correctIndex": 3,
    "explanation": "注册会在启动时依据模块列表进行，因此移除它也就移除了 provide，因为没有任何东西再去注册它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "```ts\nmeta: { name: 'legacy-ui', compatibility: { nuxt: '^3.0.0' } }\n// project on Nuxt 4\n```\nNuxt 可能会提示什么？",
    "options": [
      "针对不受支持的主版本给出兼容性警告",
      "自动降级 Nuxt",
      "静默保证支持",
      "删除模块文件"
    ],
    "correctIndex": 0,
    "explanation": "声明了范围后 Nuxt 就能发出警告，因此不匹配是可见的，因为跨主版本不能假定支持。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "```ts\n// module setup logs nuxt.options.app.baseURL\n// project sets app.baseURL '/portal/'\n```\n记录的 baseURL 是……",
    "options": [
      "模块默认的空字符串",
      "/portal/，因为配置在模块 setup 之前已解析",
      "由浏览器生成",
      "一个 CSS 变量"
    ],
    "correctIndex": 1,
    "explanation": "模块读取的是合并后的选项，因此项目配置是可见的，因为解析先于 setup 发生。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "```ts\naddTemplate({ filename: 'chart-theme.mjs', getContents: () => 'export default \"navy\"' })\n```\n生成的文件位于哪里？",
    "options": [
      "在 app/pages/ 中",
      "在 public/ 内",
      "在 .nuxt 生成输出中，由运行时代码导入",
      "在 node_modules 源码中"
    ],
    "correctIndex": 2,
    "explanation": "模板会生成构建产物，因此它们落在 .nuxt 中，因为生成属于构建阶段的输出。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "```ts\n// layer provides app/components/Card.vue\n// module flag disables layer components via config attempt\n```\n真正的关系：layers 与 modules 不同，因为……",
    "options": [
      "layers 只在运行时运行",
      "layers 就是插件",
      "modules 是页面的文件夹",
      "layers 提供项目文件，modules 以编程方式扩展构建"
    ],
    "correctIndex": 3,
    "explanation": "layers 是多个项目的组合，modules 是代码扩展，因此它们的机制不同，因为前者合并文件，后者运行 setup 逻辑。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "```ts\n// module ships runtime/plugin.ts providing $toast\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n```\n在配置中启用该模块后，页面会得到……",
    "options": [
      "通过 useNuxtApp 获得的 $toast，来自模块附带的运行时插件",
      "一个 /toast 路由",
      "仅有 Toast 的 CSS，没有行为",
      "在复制到 app/plugins 之前什么也没有"
    ],
    "correctIndex": 0,
    "explanation": "注册的运行时插件会提供服务，因此启用模块就会激活它们，因为 setup 已经附带了注册逻辑。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: ['track', 'auth', 'feature'] })\n```\n导航时的执行顺序是……",
    "options": [
      "先 track，再 auth，最后 feature",
      "feature、auth、track",
      "并行执行，顺序被忽略",
      "按字母顺序：auth、feature、track"
    ],
    "correctIndex": 0,
    "explanation": "中间件数组按列出的顺序执行，因此各个守卫会依次运行，因为路由器会逐个等待它们。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === '/login') return\n  if (!loggedIn.value) return navigateTo('/login?redirect=' + encodeURIComponent(to.fullPath))\n})\n```\n未认证用户访问 /login 时……",
    "options": [
      "会无限循环",
      "正常进入，提前返回豁免了登录页",
      "显示错误页",
      "重定向到 /register"
    ],
    "correctIndex": 1,
    "explanation": "显式的豁免打破了循环，因此登录页可以访问，因为守卫在重定向到自身目标之前就返回了。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(() => abortNavigation())\n```\n用户点击受此守卫保护的链接，结果如何？",
    "options": [
      "发生完整刷新",
      "他们进入一个空白页面",
      "停留在当前页面，导航被取消",
      "显示错误页"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation 会取消这次跳转，因此路由器保持在原处，因为守卫否决了这次移动。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "```ts\nexport default defineNuxtRouteMiddleware(async (to) => {\n  await checkAccess(to.params.id)\n})\n```\n在 checkAccess 挂起期间，导航……",
    "options": [
      "会重新加载文档",
      "立即完成并丢弃结果",
      "先显示目标页面再回滚",
      "会等待，页面此时不会切换"
    ],
    "correctIndex": 3,
    "explanation": "路由器会等待异步中间件，因此跳转会暂停，因为守卫必须在提交之前完成。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ middleware: [function () { /* inline guard */ }] })\n```\n这是哪种中间件？",
    "options": [
      "定义在页面 meta 中的匿名内联中间件",
      "一个服务端中间件文件",
      "一个插件钩子",
      "一个布局"
    ],
    "correctIndex": 0,
    "explanation": "函数是 meta 中允许的条目，因此页面局部的守卫可以内联工作，因为不需要命名文件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "```ts\n// global middleware checks to.meta.requiresPlan\n// pricing page sets requiresPlan true, plan missing\n```\n导航到 pricing 页面时……",
    "options": [
      "无论 meta 如何都渲染 pricing",
      "按缺少套餐时的守卫逻辑重定向或拦截",
      "预渲染 pricing",
      "完全跳过 meta"
    ],
    "correctIndex": 1,
    "explanation": "meta 标记会驱动守卫的决策，因此套餐检查会触发，因为页面声明了该要求。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "```ts\nreturn navigateTo('/login', { replace: true })\n// in auth middleware for /account\n```\n登录成功后用户按下后退键，对历史记录有什么影响？",
    "options": [
      "历史记录被完全清空",
      "后退总是回到被拦截的 /account 记录",
      "/account 这次尝试已被替换，后退不会以同样方式重访被拦截的记录",
      "replace 会禁用后退按钮"
    ],
    "correctIndex": 2,
    "explanation": "replace 会替换历史记录条目，因此失败的尝试不会被堆叠，因为重定向是替换而不是压入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```ts\nconst next = sanitizeRedirect(route.query.redirect)\nreturn navigateTo(next || '/dashboard')\n```\n这里为什么要做净化处理？",
    "options": [
      "为了缓存目标",
      "为了加快登录",
      "为了给查询参数标注类型",
      "为了拒绝攻击者提供的外部 URL"
    ],
    "correctIndex": 3,
    "explanation": "开放重定向会把用户钓鱼到站外，因此本地白名单很重要，因为查询值由攻击者控制。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "```ts\n// route middleware reads useCookie('session') on first SSR load of /dashboard\n```\n守卫何时执行？",
    "options": [
      "首次请求时在服务端执行，在客户端导航时再次执行",
      "仅在 hydration 之后的点击时",
      "仅在生产构建中",
      "仅在 Nitro 处理程序内部"
    ],
    "correctIndex": 0,
    "explanation": "初始路由解析在服务端运行，因此守卫也在那里执行，因为 SSR 同样会提交第一次导航。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "ssr"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "```ts\n// api route /api/orders exists, route middleware named auth\nexport default defineNuxtRouteMiddleware(/* ... */)\n```\n这个守卫会对直接调用 $fetch('/api/orders') 生效吗？",
    "options": [
      "会，对所有服务端请求",
      "不会，路由中间件守护的是页面导航，而不是 API 请求",
      "仅对 POST 调用",
      "它会替换处理程序"
    ],
    "correctIndex": 1,
    "explanation": "路由中间件位于路由器层，因此 API 请求会绕过它，因为只有 Nitro 处理程序会响应这些请求。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "server-api"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useFetch('/api/report')\nif (error.value) { /* show inline retry panel with refresh() */ }\n```\n为什么这里适合内联处理？",
    "options": [
      "所有错误都必须致命",
      "页面外壳已加载，只有这次获取失败且可以重试",
      "404 不需要任何界面",
      "刷新会自动修复服务器"
    ],
    "correctIndex": 1,
    "explanation": "可恢复的数据错误会保留框架，因此适合使用局部重试界面，因为失败只限于一个请求。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 410, statusMessage: 'Gone', fatal: true })\n```\n在 SSR 期间的页面 setup 中，访问者会看到……",
    "options": [
      "只有空白的出口",
      "正常页面加一个提示条",
      "带有 410 Gone 语义的错误页面",
      "总是重定向到首页"
    ],
    "correctIndex": 2,
    "explanation": "致命错误会替换应用的渲染，因此由错误页面响应，因为已拒绝局部恢复。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "ssr"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "```vue\n<!-- error.vue button @click clearError() with no options -->\n```\n以这种方式清除致命错误后，会渲染什么？",
    "options": [
      "只有 CSS",
      "服务器重启",
      "按定义永远显示同一个错误",
      "一旦原因被修复或避免，应用会再次在解析后的路由上渲染"
    ],
    "correctIndex": 3,
    "explanation": "清除会释放错误状态，因此 Nuxt 会重新渲染，因为边界不再持有该失败。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 422, statusMessage: 'Invalid seats', data: { field: 'seats' } })\n```\nError.vue 可以读取 data.field 来……",
    "options": [
      "专门高亮 seats 字段的问题",
      "自动提交表单",
      "删除预订",
      "缓存响应"
    ],
    "correctIndex": 0,
    "explanation": "结构化数据会传到错误页面，因此界面可以更具体，因为载荷描述了出错的字段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "```ts\n// server handler: try DB catch (e) { console.error(e); throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' }) }\n```\n客户端会收到……",
    "options": [
      "原始的数据库堆栈跟踪",
      "带有通用消息的 500，详情只出现在服务器日志中",
      "带有空数据的 200",
      "重定向到 /error"
    ],
    "correctIndex": 1,
    "explanation": "处理程序会转译失败，因此客户端得到安全的消息，因为内部信息被记录而未泄露。",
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
    "question": "```ts\nconst { error } = await useFetch('/api/account')\nif (error.value?.statusCode === 401) navigateTo('/login')\n```\n会话过期会产生……",
    "options": [
      "缓存的 200 页面",
      "空的账户标记",
      "重定向到登录页，而不是损坏的私有界面",
      "预渲染的账户数据"
    ],
    "correctIndex": 2,
    "explanation": "认证状态驱动导航，因此守卫会将用户路由出去，因为页面在未认证时无法兑现其承诺。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "middleware"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/ferries/missing') } catch (e) { log(e.statusCode, e.statusMessage) }\n// handler threw 404 No such ferry\n```\n会记录什么？",
    "options": [
      "什么也不记录，$fetch 会吞掉错误",
      "200 和 OK",
      "只有 URL",
      "404 和来自客户端错误对象的 No such ferry"
    ],
    "correctIndex": 3,
    "explanation": "$fetch 会以带状态码的错误拒绝，因此 catch 代码可以读取它们，因为客户端错误镜像了响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "```ts\nshowError({ statusCode: 403, statusMessage: 'Forbidden' })\n```\n在页面中当角色检查失败时调用，结果是……",
    "options": [
      "403 的完整错误页面",
      "仅一个内联提示条",
      "静默导航",
      "预渲染的页面"
    ],
    "correctIndex": 0,
    "explanation": "showError 会升级到错误流程，因此禁止访问会得到专用页面，因为路由无法继续。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "```vue\n<!-- layout throws fatal error while rendering a page -->\n```\n用户最终会到达哪里？",
    "options": [
      "同一页面加一个横幅",
      "error.vue，绕过损坏的布局外壳",
      "默认页面 /",
      "空白文档"
    ],
    "correctIndex": 1,
    "explanation": "致命的布局失败无法在自身内部渲染，因此由独立的错误页面响应，因为外壳正是受损者。",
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
    "question": "```ts\n// plugin registers nuxtApp.hook('app:error', handler) logging failures\n```\nhandler 何时触发？",
    "options": [
      "仅在构建时",
      "每次点击时",
      "当跨页面发生应用级错误时",
      "在 CSS 内部"
    ],
    "correctIndex": 2,
    "explanation": "错误钩子会广播失败，因此集中式日志能观察到它们，因为应用发出了该事件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "plugins"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue -->\n<script setup>const err = useError()</script>\n<template><h1>{{ err.statusCode }} {{ err.statusMessage }}</h1></template>\n```\n抛出了一个致命的 404。标题会显示……",
    "options": [
      "总是路由路径",
      "仅一个通用的崩溃标题",
      "404 及其状态消息",
      "什么也不显示，useError 在 error.vue 中会失败"
    ],
    "correctIndex": 2,
    "explanation": "useError 暴露当前活动的错误，因此状态字段会渲染，因为边界将它们传入了页面。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "```vue\n<template>\n  <p v-if=\"error.statusCode === 404\">That crossing does not exist.</p>\n  <p v-else>Something went wrong.</p>\n</template>\n```\n一个 500 致命错误会渲染……",
    "options": [
      "抛出错误的组件",
      "404 渡口文案",
      "空页面",
      "通用的出错提示文案"
    ],
    "correctIndex": 3,
    "explanation": "根据 statusCode 分支可区分原因，因此 500 会落到 else，因为只有 404 匹配第一个条件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "```vue\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\n发生致命错误后，点击会……",
    "options": [
      "清除错误状态并导航到首页",
      "仅记录点击",
      "必然从服务器重新加载",
      "删除错误页面"
    ],
    "correctIndex": 0,
    "explanation": "这个组合调用会重置并路由，因此恢复只需一个操作，因为 clearError 接受重定向目标。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/\">Home</NuxtLink>\n<!-- inside error.vue after fatal error, no clearError -->\n```\n用户为什么会一直卡住？",
    "options": [
      "链接在错误页面中永远不工作",
      "致命错误状态会持续，直到 clearError 运行",
      "首页路由缺失",
      "SSR 会阻止链接"
    ],
    "correctIndex": 1,
    "explanation": "边界会一直保持，直到被清除，因此普通导航不会释放它，因为错误状态与路由是分开的。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "```vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n<template><p>{{ error.statusMessage }}</p></template>\n```\n这里的 error prop 是……",
    "options": [
      "请求体",
      "路由对象",
      "Nuxt 传给根错误组件的被抛出的错误",
      "CSS 变量"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 将失败作为 prop 提供，因此渲染会读取它，因为边界契约定义了这一输入。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "```ts\nthrow createError({ statusCode: 404, data: { path: '/ferries/9' } })\n```\nError.vue 显示 data.path 是为了展示……",
    "options": [
      "CSS 类",
      "服务器文件系统",
      "用户密码",
      "哪个请求的路径未被找到"
    ],
    "correctIndex": 3,
    "explanation": "自定义数据会随错误一起传递，因此上下文可以渲染，因为载荷是被抛出对象的一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "```vue\n<!-- app/error.vue renders header/footer itself, no NuxtLayout -->\n```\n为什么这对由布局导致的崩溃是正确做法？",
    "options": [
      "完全绕过了损坏的布局",
      "布局被法律禁止",
      "错误页面只需要标题",
      "插槽无法渲染文本"
    ],
    "correctIndex": 0,
    "explanation": "独立标记避开了失败的外壳，因此错误页面可以渲染，因为它不依赖布局的任何东西。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "layouts"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "```ts\n// no app/error.vue in the project, fatal 500 in dev\n```\n开发者会看到什么？",
    "options": [
      "空白的浏览器标签页",
      "带有详情的 Nuxt 默认错误页面",
      "首页加一个提示条",
      "仅一个 JSON 响应体"
    ],
    "correctIndex": 1,
    "explanation": "内置错误渲染默认随附，因此失败仍会显示，因为 Nuxt 提供了回退根组件。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "```ts\n// $fetch('/api/missing') throws 404 JSON from a handler\n```\napp/error.vue 会为该 catch 渲染吗？",
    "options": [
      "仅当在 $fetch 中设置了 fatal",
      "会，HTML 错误页面会替换 catch",
      "不会，API 错误在代码中处理；error.vue 用于应用渲染失败",
      "通过布局"
    ],
    "correctIndex": 2,
    "explanation": "API 错误以被拒绝的 Promise 形式出现，因此不涉及 error.vue，因为没有任何 Vue 渲染失败。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "api-handlers"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "```vue\n<template v-if=\"error.statusCode === 500\">\n  <p>Reference shown to support: {{ error.data?.ref }}</p>\n</template>\n```\n为什么包含一个支持参考号？",
    "options": [
      "为了预渲染页面",
      "为了暴露堆栈跟踪",
      "为了设置 cookie",
      "用户可以在看不到内部信息的情况下引用一个可追踪的 id"
    ],
    "correctIndex": 3,
    "explanation": "安全的参考号有助于支持，因此以 id 的形式共享细节，因为原始内部信息保留在服务器端。",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "security"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "```\napp/pages/users/[userId]/posts/[postId].vue\nGET /users/7/posts/9\n```\nroute.params 包含……",
    "options": [
      "仅 postId",
      "一个合并的 \"7/9\" 参数",
      "数字 7 和 9",
      "userId \"7\" 和 postId \"9\" 作为字符串"
    ],
    "correctIndex": 3,
    "explanation": "每个片段绑定自己的名称，因此嵌套标识符会分别到达，因为方括号定义了捕获。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "```vue\n<script setup>\nconst route = useRoute()\nconst item = ref(null)\nwatch(() => route.params.id, loadItem, { immediate: true })\n</script>\n```\n从 /items/1 导航到 /items/2 时……",
    "options": [
      "侦听器会将条目 2 重新获取到复用的组件中",
      "setup 会自动从头重新运行",
      "没有任何变化，参数被冻结",
      "强制进行完整重载"
    ],
    "correctIndex": 0,
    "explanation": "复用的实例需要对参数进行响应式侦听，因此侦听器会重新加载，因为 setup 只执行了一次。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "composables"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "```ts\nconst slug = useRoute().params.slug\nconst path = Array.isArray(slug) ? slug.join('/') : slug\n```\n对于带有 [...slug] 的 /docs/guide/install，path 是……",
    "options": [
      "仅 guide",
      "guide/install",
      "仅 install",
      "一个错误，slug 是数字"
    ],
    "correctIndex": 1,
    "explanation": "全捕获会收集片段，因此拼接可重建嵌套路径，因为数组保留了顺序。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "```\napp/pages/shop/[[category]].vue\nGET /shop\n```\nroute.params.category 是……",
    "options": [
      "总是空字符串",
      "\"shop\"",
      "undefined，可选片段不存在",
      "一个 404 触发器"
    ],
    "correctIndex": 2,
    "explanation": "可选片段可以被省略，因此基础路由在没有值的情况下也能匹配，因为允许缺失。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "```ts\n// pages menu.vue static and [name].vue dynamic\nGET /menu\n```\n哪个页面会渲染？",
    "options": [
      "错误页面",
      "[name].vue 总是带着 name 为 menu",
      "两者嵌套",
      "menu.vue，精确的静态片段优先"
    ],
    "correctIndex": 3,
    "explanation": "静态同级路由更具体，因此会先匹配，因为路由对精确片段的排序更高。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "```ts\nconst name = useRoute().name\n// from app/pages/users/[id].vue\n```\n通常生成的名称为……",
    "options": [
      "users-id",
      "index",
      "users/[id]",
      "组件文件的哈希"
    ],
    "correctIndex": 0,
    "explanation": "路由名称源自文件路径，因此片段会组成名称，因为 Nuxt 以可预测的方式生成记录。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "```ts\nconst code = useRoute().params.code // /ferries/007\n```\n在转换前作为显示代码使用时，code 等于……",
    "options": [
      "7",
      "\"007\"，前导零保持完整",
      "undefined",
      "作为数字字面量的 007"
    ],
    "correctIndex": 1,
    "explanation": "参数是字符串，因此格式会保留到有意转换时，因为解析由开发者决定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "```ts\nif (!/^\\d+$/.test(String(route.params.id))) throw createError({ statusCode: 404 })\n```\n对于 /items/abc，这个守卫……",
    "options": [
      "重定向到首页",
      "仍然用 abc 查询数据库",
      "在任何查询之前产生干净的 404",
      "预渲染条目"
    ],
    "correctIndex": 2,
    "explanation": "校验形状可尽早拒绝无意义输入，因此该错误是有意为之，因为不受信任的片段需要检查。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "validation"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "```ts\nconst route = useRoute()\n// at /items/5?tab=crew#top\n```\nroute.fullPath 是……",
    "options": [
      "仅哈希",
      "仅 /items/5",
      "items-[id] 模式",
      "/items/5?tab=crew#top"
    ],
    "correctIndex": 3,
    "explanation": "fullPath 是实际访问的具体 URL，因此包含查询和哈希，因为它按原样记录位置。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "```\napp/pages/blog/[slug].vue\nNuxtLink built with { name: 'blog-slug', params: { slug: 'hello' } }\n```\n生成的 href 是……",
    "options": [
      "/blog/hello，来自命名路由",
      "/blog-slug/hello",
      "仅一个查询字符串",
      "一个错误，名称不能接受参数"
    ],
    "correctIndex": 0,
    "explanation": "命名路由接受参数，因此链接会构建具体路径，因为记录模式会填充片段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "```ts\nconst { data, status } = await useAsyncData('report', () => $fetch('/api/report'))\n```\n成功后 status.value 是……",
    "options": [
      "\"success\"",
      "\"pending\"",
      "\"idle\"",
      "\"error\""
    ],
    "correctIndex": 0,
    "explanation": "完成后会设置为 success，因此 status 定下来，因为生命周期已到达最终的良好状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "```ts\nconst { data } = useAsyncData('menu', () => $fetch('/api/menu'), { default: () => [] })\n```\n解析完成之前，data.value 是……",
    "options": [
      "始终是 null",
      "来自 default 选项的 []",
      "猜测的 API 响应",
      "undefined，默认值被忽略"
    ],
    "correctIndex": 1,
    "explanation": "default 为 ref 提供初始值，因此模板可以安全遍历，因为完成前已存在初始值。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "```ts\nconst id = ref(1)\nconst { data } = useAsyncData('item', () => $fetch(`/api/items/${id.value}`), { watch: [id] })\nid.value = 2\n```\n修改 id 会触发……",
    "options": [
      "路由变化",
      "什么也不会发生，watch 只是装饰",
      "为 item 2 重新获取",
      "服务器重启"
    ],
    "correctIndex": 2,
    "explanation": "声明的 watch 源会重新运行处理函数，因此新的参数会获取最新数据，因为依赖被显式追踪。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "```ts\nconst { data, execute } = useAsyncData('search', () => $fetch('/api/search'), { immediate: false })\n```\n调用 execute() 之前的状态是？",
    "options": [
      "永远 pending",
      "带有空数据的 success",
      "error",
      "idle，尚未运行任何东西"
    ],
    "correctIndex": 3,
    "explanation": "immediate 为 false 使获取不会启动，因此 status 处于 idle，因为没有请求执行。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "```ts\n// key computed from route param: `item-${route.params.id}`\n// navigate /items/1 -> /items/2\n```\n为什么新的 key 很重要？",
    "options": [
      "为 item 2 加载单独的缓存条目",
      "key 会强制重新加载文档",
      "旧数据被全局覆盖",
      "SSR 被禁用"
    ],
    "correctIndex": 0,
    "explanation": "由参数派生的 key 会划分缓存，因此每个条目各自复用，因为寻址依据 key。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "caching"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "```ts\nconst { data } = await useAsyncData('lazy-feed', () => $fetch('/api/feed'), { lazy: true })\n```\n在客户端导航时，路由提交……",
    "options": [
      "无论如何都等待每一个字节",
      "不等待 feed 完成",
      "没有数据就失败",
      "被预渲染"
    ],
    "correctIndex": 1,
    "explanation": "惰性获取会解除导航阻塞，因此外壳先出现，因为解析在后台继续进行。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "```ts\n// handler returns { users: [{name:'Ada'}] }\n// transform: (r) => r.users.map(u => u.name)\n```\n解析后 data.value 是……",
    "options": [
      "undefined，transform 丢弃数据",
      "{ users: [...] } 保持不变",
      "[\"Ada\"]",
      "字符串 \"Ada\""
    ],
    "correctIndex": 2,
    "explanation": "transform 会替换已存储的数据，因此使用方收到映射后的数组，因为存储保存的是转换后的输出。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "```ts\nconst { data, error, refresh } = await useAsyncData('times', fetchTimes)\n// server fixed; button calls refresh()\n```\n第一次尝试失败后，refresh……",
    "options": [
      "只重新读取缓存",
      "清除路由",
      "重建应用",
      "重新运行 fetchTimes 并更新 data/error"
    ],
    "correctIndex": 3,
    "explanation": "refresh 会重新执行处理函数，因此可以恢复，因为基于函数的获取可以再次运行。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "```ts\nawait useAsyncData('profile', () => $fetch('/api/bad'))\n// handler responds 500\n```\n客户端水合时将该获取视为……",
    "options": [
      "payload/status 中携带的错误状态",
      "带有空 profile 的 success",
      "重定向到首页",
      "什么也没有，错误消失"
    ],
    "correctIndex": 0,
    "explanation": "SSR 错误会序列化进异步状态，因此客户端能得知失败，因为 error 是结果的一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "error-handling"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "```ts\nconst results = []\n// two components call useAsyncData same key different handlers in one setup pass\n```\n去重后的结果通常是……",
    "options": [
      "一个 key 下有两个独立条目",
      "该 key 共享一个结果，两个处理函数不会都运行到完成",
      "重复 key 导致崩溃",
      "CSS 合并"
    ],
    "correctIndex": 1,
    "explanation": "相同 key 的调用共享状态，因此注册表复用一个获取，因为标识会覆盖重复注册。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "```ts\nconst { data } = await useLazyFetch('/api/slow-report')\n```\n导航时页面……",
    "options": [
      "阻塞直到报告完成",
      "不等待 slow-report 就提交，数据稍后填充",
      "因为惰性获取无效而失败",
      "预渲染报告"
    ],
    "correctIndex": 1,
    "explanation": "惰性获取在导航后解析，因此外壳先提交，因为选择了不阻塞。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "performance"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "```ts\nconst api = $fetch.create({ baseURL: 'https://cms.example', headers: { 'x-locale': 'en' } })\nawait api('/pages/home')\n```\n该请求指向……",
    "options": [
      "名为 pages-home 的路由",
      "仅在 Nuxt 服务器上的 /pages/home",
      "https://cms.example/pages/home，并带有 x-locale 请求头",
      "什么也没有，实例无法调用"
    ],
    "correctIndex": 2,
    "explanation": "实例的默认值会添加前缀和请求头，因此调用会继承配置，因为工厂已捕获它们。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/items', { query: { tags: ['a', 'b'], page: 2 } })\n```\n请求 URL 的查询参数结构为……",
    "options": [
      "被忽略，query 需要字符串",
      "原始的 tags=a,b-page2",
      "仅一个 JSON 请求体",
      "a 和 b 各重复一次 tags，再加上 page=2，由该层进行编码"
    ],
    "correctIndex": 3,
    "explanation": "数组查询值会逐项序列化，因此编码会被处理，因为选项是结构化数据。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/boats/1', { pick: ['name', 'seats'] })\n// API returns { name, seats, secretInternal }\n```\ndata.value 包含……",
    "options": [
      "仅 name 和 seats",
      "包括 secretInternal 在内的所有字段",
      "仅 secretInternal",
      "什么也没有，pick 会清空数据"
    ],
    "correctIndex": 0,
    "explanation": "pick 会对存储的响应取子集，因此多余字段被丢弃，因为存储只保留选中的键。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/me', {\n  onRequest({ options }) { options.headers = { Authorization: `Bearer ${token.value}` } }\n})\n```\n该拦截器的目的是……",
    "options": [
      "渲染响应",
      "在发送前附加当前 token",
      "缓存 token",
      "更改 URL 路径"
    ],
    "correctIndex": 1,
    "explanation": "请求钩子会修改即将发出的选项，因此凭据随之带上，因为拦截发生在派发之前。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "```ts\nconst { data } = await useFetch('/api/orders', { method: 'POST', body: { seats: 2 }, immediate: false })\n// later: execute()\n```\nPOST 何时发生？",
    "options": [
      "在构建时",
      "在 setup 时立即",
      "仅在调用 execute() 时",
      "永不发生，POST 需要表单"
    ],
    "correctIndex": 2,
    "explanation": "immediate 为 false 会推迟执行，因此该变更请求会等待，因为 setup 没有发出请求。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "form-handling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "```ts\n// page SSR calls internal /api/clock via useFetch\n```\n服务端调用如何到达 Nitro？",
    "options": [
      "在服务端总是失败",
      "通过访问者浏览器代理",
      "必然通过指向自身的 DNS 查询",
      "Nuxt 在进程内执行，无需公开的 origin URL"
    ],
    "correctIndex": 3,
    "explanation": "SSR 期间内部调用会被短路，因此相对 URL 可用，因为 composable 知道本地服务器。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "```ts\nawait useFetch('/api/x', { onResponseError({ response }) { trackError(response.status) } })\n```\n500 响应会触发……",
    "options": [
      "trackError(500)，然后错误会暴露给调用方",
      "什么也没有，错误钩子会吞掉失败",
      "自动重定向到首页",
      "一个成功的 data 值"
    ],
    "correctIndex": 0,
    "explanation": "错误拦截器会观察失败，因此副作用会运行，因为拒绝会经过该钩子。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "```ts\nconst token = useCookie('session')\nconst { data } = await useFetch('/api/me', { headers: computed(() => ({ Authorization: token.value })) })\n```\n登录轮换 cookie 后（被监视的 URL 重新获取），headers……",
    "options": [
      "永远保留第一个 token",
      "在重新获取时使用新的 token 值",
      "变成路由参数",
      "被 Nuxt 剥离"
    ],
    "correctIndex": 1,
    "explanation": "响应式 headers 会在每次获取时重新计算，因此新的凭据会生效，因为来源被追踪。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => $fetch('/upstream/report'))\n```\n为什么在此处理函数内使用 $fetch 而不是 useFetch？",
    "options": [
      "处理函数无法获取",
      "useFetch 在那里渲染 HTML",
      "处理函数需要普通 promise，payload composable 适用于应用 setup",
      "$fetch 是一个组件"
    ],
    "correctIndex": 2,
    "explanation": "服务端处理函数运行在组件生命周期之外，因此普通 fetch 更合适，因为 SSR payload 状态在那里无关紧要。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "```ts\nlet calls = 0\n// setup SSR and hydration both call useState('n', () => ++calls)\n```\n水合之后，calls 总计是……",
    "options": [
      "0，初始化函数从未运行",
      "2，初始化函数在两端都运行了",
      "1，客户端复用了序列化的服务端值",
      "calls 在客户端是 undefined"
    ],
    "correctIndex": 2,
    "explanation": "序列化的状态会跳过客户端初始化，因此工厂在服务端只运行一次，因为复用依据 key。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "```ts\n// CompA: useState('shared', () => 'from-a')\n// CompB: useState('shared', () => 'from-b')\n```\n两个组件都显示……",
    "options": [
      "重复 key 的错误",
      "各自初始化函数的结果",
      "两者组成的数组",
      "'shared' 最先创建的值"
    ],
    "correctIndex": 3,
    "explanation": "一个 key 映射到一个 ref，因此后续初始化函数被忽略，因为标识已存在。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "```ts\nconst cart = useState('cart', () => [])\ncart.value.push({ id: 1 })\n```\n另一个读取 cart 的组件看到……",
    "options": [
      "被推入的条目，同一个响应式数组",
      "重新加载前是空数组",
      "仅服务端快照",
      "创建时冻结的副本"
    ],
    "correctIndex": 0,
    "explanation": "共享的 ref 暴露同一个代理，因此变更可见，因为两者持有同一个响应式数组。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "```ts\nconst user = useState('user', () => null)\nuser.value = { name: 'Ada' }\n// full page reload, no persistence configured\n```\n重新加载后 user 是……",
    "options": [
      "{ name: 'Ada' } 被恢复",
      "由新的初始化函数返回的 null",
      "上一会话的 user",
      "永远是 undefined"
    ],
    "correctIndex": 1,
    "explanation": "内存中的状态不会在重新加载后保留，因此初始化函数重新填充，因为存储从未持久化。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "```ts\n// SSR sets useState('visits', () => 0), increments during render\n// second concurrent request renders same page\n```\n第二个响应的 visits 值是……",
    "options": [
      "全局模块计数器",
      "继续第一个请求的计数",
      "自己的计数从 0 开始，请求相互隔离",
      "在用户之间共享"
    ],
    "correctIndex": 2,
    "explanation": "每个请求的应用实例会隔离状态，因此并发渲染不会泄漏，因为每个实例都有自己的存储。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "```ts\nconst copied = useState('theme', () => 'light').value\n// elsewhere theme changes to dark\n```\n显示 copied 的组件会显示……",
    "options": [
      "undefined",
      "dark，字符串会神奇地同步",
      "一个错误",
      "light，它持有的是分离的快照"
    ],
    "correctIndex": 3,
    "explanation": "将 .value 读入普通变量会对原始值做快照，因此之后的 ref 变更不可见，因为链接已被切断。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "```ts\n// feature X: useState('data', () => ({total: 1}))\n// feature Y: useState('data', () => ({name: 'x'}))\n```\n功能 Y 读取 data 时发现……",
    "options": [
      "功能 X 的对象结构，即 key 冲突",
      "自己的对象，key 按功能命名空间",
      "自动合并的结构",
      "空对象"
    ],
    "correctIndex": 0,
    "explanation": "未加命名空间的 key 会别名到同一个槽位，因此结构冲突，因为标识按 key 全局唯一。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "```ts\nconst prefs = useState('prefs', () => ({ lang: 'en' }))\nprefs.value.lang = 'fr'\n```\n读取 prefs.value.lang 的页头组件会显示……",
    "options": [
      "重新挂载前是 en",
      "fr，通过代理进行的深层变更",
      "永远只有服务端渲染的 en",
      "一个错误，嵌套赋值被阻止"
    ],
    "correctIndex": 1,
    "explanation": "响应式代理会追踪深层写入，因此读取方会更新，因为共享的是同一个对象。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "```ts\n// page A sets useState('draft', () => 'hello')\n// navigate (no reload) to page B with no such key yet\nconst d = useState('draft', () => 'empty')\n```\n页面 B 读取 d.value 得到……",
    "options": [
      "undefined",
      "empty，状态按页面重置",
      "hello，客户端导航保留应用状态",
      "服务端重新获取的值"
    ],
    "correctIndex": 2,
    "explanation": "客户端导航保留应用实例，因此状态跨页面持续存在，因为只有重新加载才会重置它。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "pages"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "```ts\n// SSR payload contains useState('cart-count', 3)\n// client setup: useState('cart-count', () => 0)\n```\n水合后的值是……",
    "options": [
      "点击前是 undefined",
      "来自客户端初始化函数的 0",
      "两者都有，取决于读取顺序",
      "来自服务端 payload 的 3"
    ],
    "correctIndex": 3,
    "explanation": "序列化的条目会覆盖客户端初始化函数，因此水合采用服务端状态，因为 key 匹配。",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "hydration"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "```ts\nconst lang = useCookie('lang', { default: () => 'en' })\n// user sets lang to fr, reloads\n```\n重新加载时，SSR 读取到的 lang 是……",
    "options": [
      "一个新的随机值",
      "en，默认值总是优先",
      "undefined，Cookie 仅存在于客户端",
      "fr，Cookie 随请求到达"
    ],
    "correctIndex": 3,
    "explanation": "Cookie 状态会持久保存并随请求传递，因此 SSR 会渲染出 fr，因为请求携带了已存储的偏好。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = storeToRefs(store)\n// another component calls store.setTheme('dark')\n```\ntheme 能响应式更新，是因为……",
    "options": [
      "storeToRefs 返回了与 store 关联的实时 ref",
      "解构出的副本本来就是响应式的",
      "Pinia 会轮询组件",
      "SSR 序列化了 dark"
    ],
    "correctIndex": 0,
    "explanation": "关联的 ref 会追踪 store 字段，因此外部的 action 变更能够传播，因为绑定关系被保留了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "composables"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```ts\nconst store = usePrefsStore()\nconst { theme } = store // plain destructure\n// store.setTheme('dark') elsewhere\n```\n执行该 action 后，本地的 theme 是……",
    "options": [
      "会自动更新",
      "保持不变，普通解构得到的只是值的快照",
      "抛出错误",
      "通过 Cookie 变为 dark"
    ],
    "correctIndex": 1,
    "explanation": "普通解构会断开原始值，因此追踪会丢失，因为副本并不是 ref。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "```ts\n// @pinia/nuxt installed, action during SSR sets cart.count = 2\n// client component reads store after hydration\n```\n客户端读取到的 count 是……",
    "options": [
      "undefined，直到某个 action 重新执行",
      "0，store 在水合时被重置",
      "2，由 Pinia Nuxt 模块序列化",
      "仅服务端可见、客户端无法访问的值"
    ],
    "correctIndex": 2,
    "explanation": "初始状态会被序列化进 payload，因此客户端的 store 在启动时已完成水合，因为该模块在实例之间做了桥接。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "```vue\n<!-- page A local ref open=false, navigates to B and back -->\n```\n返回后，本地的 ref 是……",
    "options": [
      "被序列化进 payload",
      "像 useState 一样被保留",
      "被存储在 Cookie 中",
      "被重置，页面组件重新挂载为全新实例"
    ],
    "correctIndex": 3,
    "explanation": "组件本地状态会随实例销毁，因此离开页面后它就被丢弃，因为没有任何共享对象持有该值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "```ts\nconst drawer = useState('drawer', () => false)\n// page A opens drawer, navigate to B (no reload)\n```\n页面 B 看到的 drawer 是……",
    "options": [
      "true，useState 在客户端导航之间保持不变",
      "false，状态会按页面重置",
      "undefined",
      "只有在 SSR 之后才有值"
    ],
    "correctIndex": 0,
    "explanation": "应用级状态在路由切换后依然存在，因此 B 会继承它，因为 Nuxt 应用实例是持久的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "```ts\n// preference must render correctly in SSR after reload\nconst theme = useCookie('theme', { default: () => 'light' })\n```\n回访用户携带 dark Cookie 时，首个 HTML 中的 theme 是……",
    "options": [
      "light，随后在 JS 执行后切换",
      "dark，Cookie 在 SSR 期间被读取",
      "空白，直到水合完成",
      "永远为 light"
    ],
    "correctIndex": 1,
    "explanation": "Cookie 属于请求数据，因此 SSR 能渲染出已存储的选择，因为服务器会收到它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "```ts\n// simple shared counter composable wrapping useState('count')\n// two components increment via the composable\n```\n两个显示能保持同步，是因为……",
    "options": [
      "SSR 稍后会将它们合并",
      "各自拿到了一份独立的计数器副本",
      "它们通过 key 读取同一个 useState ref",
      "Cookie 同步了计数值"
    ],
    "correctIndex": 2,
    "explanation": "一个 key 对应一个 ref，因此递增是共享的，因为两个使用方持有相同的响应式数据源。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "```ts\nconst region = useCookie('region', { default: () => 'eu', maxAge: 60 * 60 * 24 * 30 })\n```\n这里的 maxAge 表示该 Cookie ……",
    "options": [
      "每次读取都会续期",
      "在 30 次服务端请求内有效",
      "会预渲染一个月",
      "在浏览器中 30 天后过期"
    ],
    "correctIndex": 3,
    "explanation": "maxAge 是以秒为单位的生命周期，因此持久化会按计划结束，因为过期由浏览器强制执行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "security"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "```ts\n// server action in Pinia store fetches user during SSR setup of a page\n```\n要让客户端组件复用它，必须存在什么？",
    "options": [
      "@pinia/nuxt 将初始状态序列化进 payload",
      "每个字段一个 Cookie",
      "客户端挂载时总是重新请求",
      "手动编写 localStorage 镜像代码"
    ],
    "correctIndex": 0,
    "explanation": "由模块管理的序列化会把状态带过去，因此可以复用，因为水合时会采用 payload 中的 store 快照。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "plugins"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "```ts\n// server/api/tickets/[id].get.ts\nreturn { id: getRouterParam(event, 'id') }\n// GET /api/tickets/007\n```\n响应中的 id 是……",
    "options": [
      "\"007\"，带前导零的字符串",
      "数字 7",
      "undefined，直到被解析",
      "整个路径"
    ],
    "correctIndex": 0,
    "explanation": "路径片段是文本，因此前导零会被保留，因为不会发生数值强制转换。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "```ts\nconst q = getQuery(event)\n// GET /api/items?tag=a&tag=b&page=2\nreturn { tags: q.tag, pageType: typeof q.page }\n```\n结果是……",
    "options": [
      "tags 为 \"a\"，page 为数字 2",
      "tags 为 ['a','b']，pageType 为 \"string\"",
      "tags 为 undefined，重复参数无效",
      "page 为布尔值 true"
    ],
    "correctIndex": 1,
    "explanation": "重复的键会变成数组，而标量仍为字符串，因此上述两种结果都成立，因为 URL 解析是文本层面的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  setResponseStatus(event, 201)\n  return { id: 42 }\n})\n```\n客户端收到的是……",
    "options": [
      "重定向到 /42",
      "始终为状态码 200",
      "状态码 201，并带有 JSON { id: 42 }",
      "一个 HTML 页面"
    ],
    "correctIndex": 2,
    "explanation": "setResponseStatus 会标记即将发出的响应，因此“创建”语义与 JSON 响应体同时生效，因为二者都设置在同一个 event 上。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "```ts\n// GET /api/users/7/posts/9\nreturn getRouterParams(event)\n```\n返回的对象是……",
    "options": [
      "请求头对象",
      "{ id: '7/9' }，合并后的值",
      "仅包含查询参数值",
      "形如 { userId: '7', postId: '9' } 的捕获值"
    ],
    "correctIndex": 3,
    "explanation": "复数形式的 params 会收集所有具名片段，因此嵌套的 id 可以被解构，因为映射中保存了每一项捕获值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => { throw createError({ statusCode: 409, statusMessage: 'Seat taken' }) })\n```\n$fetch 调用方捕获到的错误带有……",
    "options": [
      "statusCode 409 以及消息 Seat taken",
      "一个已解析的空对象",
      "一个 200 成功响应",
      "仅有一个通用的网络失败"
    ],
    "correctIndex": 0,
    "explanation": "服务端抛出的错误会带着元数据拒绝客户端的请求，因此调用方可以据此分支处理，因为状态码随错误一起传递。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler(() => 42)\n// GET that route\n```\n响应体是……",
    "options": [
      "一个 JSON 错误",
      "42，作为纯文本/数字响应体",
      "始终为空",
      "一个渲染后的组件"
    ],
    "correctIndex": 1,
    "explanation": "返回原始值时会被直接序列化，因此标量端点会以该值作为响应，因为 Nitro 会把它作为响应体发送。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "```ts\nconst { seats } = await readBody(event)\nif (typeof seats !== 'number') throw createError({ statusCode: 400 })\n```\n客户端 POST { \"seats\": \"two\" }。结果是什么？",
    "options": [
      "201 已创建",
      "预订两个人的座位",
      "400，校验拒绝了字符串形式的 seats",
      "静默转换为 2"
    ],
    "correctIndex": 2,
    "explanation": "类型检查会守护逻辑，因此格式错误的输入会立即失败，因为处理器不能信任 payload。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "validation"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "```ts\n// cached expensive report handler, maxAge 120\n// 100 requests arrive in one minute\n```\n耗时报告的计算次数大约是……",
    "options": [
      "必然每个客户端 IP 一次",
      "一百次",
      "零次，带缓存的处理器会跳过首次调用",
      "在 TTL 窗口内一次"
    ],
    "correctIndex": 3,
    "explanation": "TTL 内的重放会直接返回重复请求，因此计算量大幅减少，因为包装层按路由进行缓存。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "caching"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "```ts\nreturn { q: getQuery(event).q, id: getRouterParam(event, 'id') }\n// GET /api/items/9?q=hat\n```\n响应是……",
    "options": [
      "{ q: 'hat', id: '9' }，来自不同的来源",
      "{ q: '9', id: 'hat' }，两者被交换",
      "{ q: undefined, id: undefined }",
      "一个错误，来源冲突"
    ],
    "correctIndex": 0,
    "explanation": "params 来自路径，query 来自 ?，因此二者各读各的通道，因为这些辅助函数针对的是 URL 的不同部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "```ts\nexport default defineEventHandler((event) => {\n  const body = await readBody(event)\n  return body.name\n})\n```\n对于 POST { \"name\": \"Aurora\" } 且 await 正确时，返回……",
    "options": [
      "查询字符串",
      "\"Aurora\"，来自解析后的 JSON 请求体",
      "一个请求头的值",
      "始终为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "readBody 会解析 JSON payload，因此字段可以被访问，因为请求体通道已被读取。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "```ts\n// middleware: event.context.requestId = 'r-7'\n// handler returns { id: event.context.requestId }\n```\nGET 返回……",
    "options": [
      "{ id: undefined }，context 是处理器本地的",
      "{ id: 'r-7' }，来自共享的 event context",
      "一个 Cookie 值",
      "中间件文件名"
    ],
    "correctIndex": 1,
    "explanation": "context 在整个请求管线中持续存在，因此下游能读到上游写入的值，因为二者共享同一个 event。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "server-routes"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "```ts\nsetHeader(event, 'X-Mode', 'a')\nsetHeader(event, 'X-Mode', 'b')\nreturn {}\n```\n响应中的 X-Mode 头是……",
    "options": [
      "a 和 b 合并后的值",
      "a，b 以列表形式追加",
      "b，set 会替换先前的值",
      "不存在，set 仅作用于请求"
    ],
    "correctIndex": 2,
    "explanation": "setHeader 会按名称覆盖，因此最后一次调用生效，因为在 set 语义下请求头是单值的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "```ts\nappendHeader(event, 'Set-Cookie', 'a=1')\nappendHeader(event, 'Set-Cookie', 'b=2')\nreturn {}\n```\n响应携带……",
    "options": [
      "一个合并后无效的 Cookie",
      "只有 b=2，append 会替换",
      "没有 Cookie，append 仅作用于请求侧",
      "两个 Cookie 头，作为各自独立的值"
    ],
    "correctIndex": 3,
    "explanation": "追加操作会保留多值头，因此两个 Cookie 都会被发送，因为每次调用都会添加一个值。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "```ts\nreturn getHeader(event, 'X-Request-Trace')\n// client sent x-request-trace: t-9\n```\n处理器返回……",
    "options": [
      "t-9，请求头查找不区分大小写",
      "undefined，大小写必须完全匹配",
      "查询字符串",
      "一个 404"
    ],
    "correctIndex": 0,
    "explanation": "HTTP 头名称不区分大小写，因此查找成功，因为大小写并不重要。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "```ts\nconst headers = readHeaders(event)\nreturn headers['accept-language']\n```\n客户端发送了 Accept-Language: fr。结果是……",
    "options": [
      "undefined，readHeaders 作用于响应侧",
      "fr，来自规范化后的请求头映射",
      "完整的请求体",
      "始终为 en"
    ],
    "correctIndex": 1,
    "explanation": "readHeaders 会把头名称转为小写并放入对象，因此语言协商可以读取它，因为键已被规范化。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "```ts\n// logout handler\ndeleteCookie(event, 'session')\nreturn { ok: true }\n```\n浏览器中的效果是……",
    "options": [
      "浏览器中的所有 Cookie 都被删除",
      "Cookie 永久变成会话 Cookie",
      "会话 Cookie 被过期/移除，后续请求不再携带它",
      "没有效果，删除仅作用于服务端内存"
    ],
    "correctIndex": 2,
    "explanation": "删除操作会发送一个已过期的 Cookie，因此浏览器会丢弃该名称，因为过期时间指示了移除。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'prefs', 'dark', { path: '/', maxAge: 60 * 60 * 24 * 7 })\n```\n该 Cookie ……",
    "options": [
      "会变成查询参数",
      "仅在此次响应渲染期间存在",
      "默认假定为 httpOnly",
      "由浏览器在根路径下存储一周"
    ],
    "correctIndex": 3,
    "explanation": "服务器带有 maxAge 的 Set-Cookie 会在客户端持久保存，因此后续请求能读到它，因为浏览器会保留它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "state-management"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "```ts\n// middleware branches: if (event.path.startsWith('/api/')) { /* api logic */ }\n```\n哪些请求会进入该分支？",
    "options": [
      "只有 /api/ 下的路径，其他请求会继续走后续流程",
      "所有请求，包括页面请求",
      "只有 POST 请求",
      "没有请求，path 不可用"
    ],
    "correctIndex": 0,
    "explanation": "event.path 携带 URL 的路径名，因此前缀判断可以限定中间件的范围，因为路由数据是可读的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "middleware"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "```ts\nconst body = await readBody(event)\nreturn { echoed: body.title }\n// POST { \"title\": \"Aurora\" }\n```\n响应是……",
    "options": [
      "{ echoed: undefined }，body 是查询参数",
      "{ echoed: 'Aurora' }",
      "一个重定向",
      "{ echoed: '' }，解析结果为空"
    ],
    "correctIndex": 1,
    "explanation": "readBody 会把 JSON 解析为字段，因此 title 会被原样回显，因为 payload 已被实例化。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' })\n```\n为什么为会话组合这些标志？",
    "options": [
      "它们会缓存 token",
      "它们让 Cookie 变为公开",
      "它们限制脚本访问、仅限 HTTPS 传输，并限制跨站发送",
      "它们会预渲染登录页"
    ],
    "correctIndex": 2,
    "explanation": "组合这些标志可以加固会话，因此被盗用和滥用的风险会降低，因为每个属性都封堵了一条渠道。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "security"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "```ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// POST { email: 'nope', seats: 2 } via readValidatedBody\n```\n处理程序的结果是……",
    "options": [
      "seats 被强制转换，email 被忽略",
      "返回 201，并存储了错误的 email",
      "返回 400 校验错误，预订未创建",
      "重定向到注册页"
    ],
    "correctIndex": 2,
    "explanation": "校验模式失败会在业务逻辑之前拒绝请求，因此无效的 email 会阻止创建，因为经过校验的读取会抛出错误。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "```ts\nz.coerce.number().int().min(1)\n// form sends seats as \"3\"\n```\n解析后的 seats 值是……",
    "options": [
      "布尔值 true",
      "字符串 \"3\" 被拒绝",
      "始终为 NaN",
      "强制转换后的数字 3"
    ],
    "correctIndex": 3,
    "explanation": "强制转换会显式地把文本转成数值，因此后续运算得到的是数字，因为校验模式定义了这次转换。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "```ts\ndefinePageMeta({ validate: (route) => /^\\d+$/.test(route.params.id) })\n// visit /items/abc\n```\n导航结果……",
    "options": [
      "校验失败并返回 404 错误",
      "仍然以 id abc 渲染",
      "重定向到 /items",
      "预渲染 abc"
    ],
    "correctIndex": 0,
    "explanation": "校验返回 false 会拒绝该记录，因此会响应错误页面，因为无效的参数绝不能渲染页面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "```ts\nconst { age } = await readBody(event)\nif (age === undefined) throw createError({ statusCode: 400, statusMessage: 'Age required' })\n```\nPOST {} 向 $fetch 调用方返回……",
    "options": [
      "201 成功，age 为 undefined",
      "被捕获的 400 Age required 错误",
      "仅服务器静默崩溃",
      "一次页面渲染"
    ],
    "correctIndex": 1,
    "explanation": "缺失字段会快速失败并返回客户端可见的状态码，因此调用方可以展示该消息，因为拒绝会向外传播。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "```ts\n// client form validates email, attacker posts directly with curl bypassing UI\n```\n是什么保护了该端点？",
    "options": [
      "按钮的禁用状态",
      "隐藏的表单字段",
      "服务器端对每个请求进行模式或手动检查",
      "浏览器的 type=email"
    ],
    "correctIndex": 2,
    "explanation": "直接请求会绕过界面规则，因此只有服务器端校验才算数，因为网络边界才是真正的执行点。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "```ts\nif (file.size > 5_000_000) throw createError({ statusCode: 413, statusMessage: 'Too large' })\n```\n一次 8MB 的上传尝试会得到……",
    "options": [
      "200 的部分成功",
      "先存储再警告",
      "自动压缩后接受",
      "在存储工作继续之前被 413 拒绝"
    ],
    "correctIndex": 3,
    "explanation": "大小检查会尽早拒绝过大的负载，因此资源得到保护，因为检查先于处理。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "form-handling"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "```ts\nconst level = z.enum(['basic', 'pro'])\n// POST { level: 'enterprise' }\n```\n校验结果是……",
    "options": [
      "被拒绝，enterprise 不在枚举范围内",
      "被强制转换为 pro",
      "作为自定义级别被接受",
      "静默使用默认值"
    ],
    "correctIndex": 0,
    "explanation": "枚举会给出允许值列表，因此未知的档位会失败，因为只有已命名的选项才能解析。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "```ts\n// shared schema used in page for instant feedback and in handler via readValidatedBody\n// rule changes in one place only\n```\n效果是……",
    "options": [
      "只有客户端更新",
      "两层保持一致地更新",
      "只有服务器更新",
      "页面停止编译"
    ],
    "correctIndex": 1,
    "explanation": "共享的定义不会发生偏移，因此反馈与执行保持一致，因为同一个来源同时供给两者。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "typescript-support"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "```vue\n<p>{{ userComment }}</p>\n<!-- comment text is <script>alert(1)</script> -->\n```\n渲染后的页面显示……",
    "options": [
      "空的评论",
      "执行的 alert",
      "转义后的字面文本，脚本不会执行",
      "把脚本当作组件"
    ],
    "correctIndex": 2,
    "explanation": "插值会转义 HTML，因此标记会变成文本，因为 Vue 默认把值当作文本。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "security"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "```ts\n// handler checks seats > availableSeats and throws 422 'Not enough seats'\n```\n为什么这里用 422 而不是 400？",
    "options": [
      "状态码只是可互换的标签",
      "422 表示服务器崩溃",
      "400 是留给路由用的",
      "语法没问题，但请求与当前状态或规则冲突"
    ],
    "correctIndex": 3,
    "explanation": "语义冲突符合不可处理的语义，因此客户端可以解释可用性，因为这次失败属于领域层面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "```vue\n<form @submit.prevent=\"save\"><input v-model=\"form.title\" /><button>Save</button></form>\n```\n提交时会……",
    "options": [
      "总是向同一 URL 发送 GET",
      "原生地重新加载页面",
      "预渲染标题",
      "在 JS 中调用 save，不重新加载文档"
    ],
    "correctIndex": 3,
    "explanation": "prevent 修饰符会阻止原生提交，因此由处理函数负责传输，因为应用保持挂载。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "```ts\nconst { pending, execute } = useFetch('/api/booking', { method: 'POST', body: form, immediate: false })\n// button :disabled=\"pending\" @click=\"execute()\"\n```\n请求进行期间，按钮……",
    "options": [
      "在 pending 为 true 时被禁用",
      "反复提交但没有效果",
      "变成一个链接",
      "永久隐藏表单"
    ],
    "correctIndex": 0,
    "explanation": "pending 绑定了控件状态，因此重复提交会被阻止，因为界面反映了进行中的工作。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "```ts\nconst fd = new FormData()\nfd.append('title', 'Aurora')\nfd.append('ticket', file)\nawait $fetch('/api/tickets', { method: 'POST', body: fd })\n```\n服务器读取 multipart 时会得到……",
    "options": [
      "只有 JSON 键",
      "title 字段 Aurora 和 ticket 文件部分",
      "只有查询参数",
      "什么都没有，FormData 需要 JSON"
    ],
    "correctIndex": 1,
    "explanation": "multipart 的各部分同时携带字段和文件，因此服务器两者都能读到，因为编码按名称分隔各部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "```ts\nconst file = input.files[0]\nawait $fetch('/api/upload', { method: 'POST', body: { file } })\n// user chose no file\n```\n这段代码的风险是……",
    "options": [
      "服务器会猜一个文件",
      "没有风险，files[0] 总是存在",
      "file 是 undefined，上传没有意义或会失败",
      "它变成了文本 Aurora"
    ],
    "correctIndex": 2,
    "explanation": "未选择时取到的是 undefined，因此未加防护的上传会出错，因为没有任何东西可发送。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "validation"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "```ts\ntry { await $fetch('/api/bookings', { method: 'POST', body: form }) }\ncatch (e) { fieldError.value = e.data?.message }\n```\n服务器返回的 422 会显示……",
    "options": [
      "必然会显示一个预渲染的错误页",
      "空白的成功状态",
      "只有用户看不见的控制台日志",
      "在相关字段旁显示服务器消息并加以处理"
    ],
    "correctIndex": 3,
    "explanation": "捕获到的错误会映射到界面状态，因此用户能看到原因，因为处理函数把消息呈现了出来。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "error-handling"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "```vue\n<form @submit=\"save\">\n```\n在 Nuxt 单页应用中不带 .prevent 时，提交会……",
    "options": [
      "触发浏览器原生提交或刷新，而不是留在应用内",
      "总是被 Nuxt 路由器自动拦截",
      "什么都不做",
      "预渲染表单"
    ],
    "correctIndex": 0,
    "explanation": "未被阻止的默认行为属于浏览器，因此文档会重新加载，因为没有处理函数接管该事件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "```ts\n// after successful POST\nform.title = ''; form.seats = 1; saved.value = true\n```\n为什么在这里重置字段？",
    "options": [
      "为了删除服务器数据",
      "为了呈现干净的下一次输入和成功状态",
      "为了清除 cookie",
      "为了禁用校验"
    ],
    "correctIndex": 1,
    "explanation": "完成后界面会切换状态，因此旧值不会诱发重复发送，因为成功已被确认。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "```ts\nfd.append('email', form.email)\nfd.append('note', form.note)\n// server reads multipart fields\n```\n服务器能读取 note 是因为……",
    "options": [
      "文件会携带文本字段",
      "备注会变成查询参数",
      "具名部分在 multipart 请求体中按键存放",
      "会自动创建 JSON"
    ],
    "correctIndex": 2,
    "explanation": "各部分的名称用于定位值，因此字段能在传输后保留，因为 multipart 是一个带标签的容器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "```vue\n<input v-model=\"form.email\" type=\"email\" required>\n```\n输入后在提交时读取 form.email 会得到……",
    "options": [
      "输入元素本身",
      "经过服务器校验的地址",
      "始终为空字符串",
      "来自响应式状态的当前输入值"
    ],
    "correctIndex": 3,
    "explanation": "v-model 会在每次按键时同步状态，因此提交时读到的是实时文本，因为绑定会镜像该字段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "composables"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "```ts\nawait $fetch('/api/contact', { method: 'POST', body: { name: 'Ann', msg: 'Hi' } })\n```\n服务器端的 readBody 会收到……",
    "options": [
      "对象 { name: 'Ann', msg: 'Hi' }",
      "查询参数",
      "FormData 的文件部分",
      "只有 name 字符串"
    ],
    "correctIndex": 0,
    "explanation": "JSON 请求体会解析为对象，因此字段以结构化形式到达，因为内容编码是 JSON。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Timetable', robots: 'noindex' })\n```\n渲染出的 head 中包含……",
    "options": [
      "标题 Timetable 和 robots noindex 元标签",
      "只有标题，robots 被忽略",
      "自动生成规范链接",
      "默认生成 JSON-LD"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta 会输出每个映射字段，因此 robots 会被渲染，因为该组合式函数会把选项转换为元标签。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogType: 'article', ogTitle: 'Harbour news', ogUrl: 'https://example/news' })\n```\n社交爬虫会读到……",
    "options": [
      "只有文档标题",
      "og:type article、og:title 和 og:url 标签",
      "默认推断出的 twitter 卡片",
      "路由参数"
    ],
    "correctIndex": 1,
    "explanation": "带 og 前缀的选项会变成 Open Graph 属性，因此类型、标题和 URL 都会出现，因为映射是直接的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "```ts\nuseHead({ htmlAttrs: { lang: 'fr' } })\n```\n渲染出的文档以……开头",
    "options": [
      "名为 lang 的元标签",
      "<html 仅在浏览器水合后出现",
      "<html lang=\"fr\" ...>",
      "html 元素没有变化"
    ],
    "correctIndex": 2,
    "explanation": "htmlAttrs 作用于根元素，因此服务端渲染输出会带上 lang，因为 head 配置作用于整个文档。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "i18n"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "```ts\nuseHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@type': 'Article' }) }] })\n```\n这会注入……",
    "options": [
      "一个路由定义",
      "一个可执行的跟踪脚本",
      "一个样式表",
      "一段 JSON-LD 结构化数据脚本到 head 中"
    ],
    "correctIndex": 3,
    "explanation": "类型为 ld+json 的脚本条目会嵌入数据块，因此富结果解析器可以读取它们，因为类型标记了载荷。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ twitterCard: 'summary_large_image', twitterTitle: 'Ferries' })\n```\nhead 中包含……",
    "options": [
      "twitter:card large-image 元标签和 twitter:title",
      "og:type 被强制为 website",
      "只有描述",
      "一个规范标签"
    ],
    "correctIndex": 0,
    "explanation": "Twitter 字段会映射到各自的元名称，因此卡片会以大型形式渲染，因为该组合式函数会转换它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'canonical', href: 'https://example.com/pricing' }] })\n```\n在 /pricing?plan=pro 上，这会声明……",
    "options": [
      "重定向到 plan=pro",
      "尽管有查询变体，仍把干净的 pricing URL 作为规范地址",
      "把查询路径作为主地址",
      "没有规范地址，查询参数会阻止它"
    ],
    "correctIndex": 1,
    "explanation": "规范 href 是显式的，因此各种变体会归并到声明的 URL，因为爬虫会遵循该链接。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ title: 'Guide', description: 'Install steps' })\n// page is SSR\n```\n用 curl 请求该页面时，会在……中看到",
    "options": [
      "CSS 注释",
      "只有 JS 执行之后",
      "首个响应的 head 标题和元描述",
      "API JSON"
    ],
    "correctIndex": 2,
    "explanation": "服务端渲染会在服务器渲染期间生成 head，因此 curl 能看到这些标签，因为它们是文档的一部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "```vue\n<!-- layout useSeoMeta title 'Site', page useSeoMeta title 'Pricing' -->\n```\n浏览器标签页显示……",
    "options": [
      "因冲突而显示空标题",
      "Site，布局总是优先",
      "Site | Pricing 拼接",
      "Pricing，页面级的调用在作用域内优先"
    ],
    "correctIndex": 3,
    "explanation": "嵌套的 head 调用会覆盖外层默认值，因此页面标题胜出，因为作用域更近者决定优先级。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "layouts"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "```ts\nuseHead({ titleTemplate: (t) => `${t} - Ferry Tales` })\n// page title Timetables\n```\n文档标题会变成……",
    "options": [
      "Timetables - Ferry Tales",
      "Ferry Tales - Timetables",
      "只有 Timetables，函数被忽略",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "函数模板会接收原始标题，因此自定义格式会生效，因为模板是一个回调。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "```ts\nuseSeoMeta({ ogImage: '/og-ferries.jpg', ogImageAlt: 'Ferry at pier' })\n```\n社交预览会获得……",
    "options": [
      "一个生成的图片文件",
      "og:image URL 和 og:image:alt 文本",
      "自动变成大型 Twitter 卡片",
      "只保留标题"
    ],
    "correctIndex": 1,
    "explanation": "图片字段会输出对应的标签，因此预览能正确显示图片，因为替代文本会随图片元数据一起提供。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "```ts\ndevtools: { enabled: false }\n// developer runs npx nuxi devtools\n```\n在这里禁用它有什么意义？",
    "options": [
      "仅凭这一点就能让生产构建变快",
      "此开发配置下不会暴露该面板",
      "路由会从路由器中隐藏",
      "模块会停止加载"
    ],
    "correctIndex": 1,
    "explanation": "启用标志控制是否提供该面板，因此禁用会隐藏该工具，因为暴露需要主动开启。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "```bash\nnpx nuxi dev\n# terminal prints a DevTools URL\n```\n打开该 URL 会……",
    "options": [
      "构建生产输出",
      "部署预览",
      "显示连接到开发应用的 DevTools 面板",
      "打开数据库管理后台"
    ],
    "correctIndex": 2,
    "explanation": "开发服务器会打印面板地址，因此从那里开始检查，因为该工具在本地提供服务。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "```\n# DevTools Payload view for /times shows key ferry-times = [...]\n```\n开发者用它来验证……",
    "options": [
      "Git 状态",
      "CSS 打包内容",
      "服务器 CPU 使用率",
      "序列化的 times 数据确实到达了客户端"
    ],
    "correctIndex": 3,
    "explanation": "Payload 键可以被检查，因此能确认数据流，因为 DevTools 读取的是序列化后的状态。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "payload-extraction"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "```\n# @nuxt/image expected but <NuxtImg> is unresolved\n# developer opens Modules tab\n```\n他们在检查什么？",
    "options": [
      "图片模块是否已注册/加载",
      "public 目录中是否存在图片",
      "浏览器缓存",
      "路由参数"
    ],
    "correctIndex": 0,
    "explanation": "组件无法解析通常意味着模块未加载，因此该标签页能证明注册情况，因为已加载的模块会列在其中。",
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
    "question": "```\n# /users/7 renders the wrong page\n# developer opens Pages/routes view\n```\n该视图回答了……",
    "options": [
      "哪个 CSS 文件胜出",
      "匹配到哪条路由记录及其参数",
      "设置了哪个 cookie",
      "加载了哪个图片提供方"
    ],
    "correctIndex": 1,
    "explanation": "路由检查会显示匹配到的记录，因此参数或文件的混淆得以厘清，因为匹配结果被展示出来。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "dynamic-routes"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "```bash\nnpx nuxi build\n# production preview\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\n为什么在生产环境保持开启值得商榷？",
    "options": [
      "压缩程度更低",
      "它会禁用 SSR",
      "它可能向访客暴露调试内部信息",
      "它会破坏静态资源"
    ],
    "correctIndex": 2,
    "explanation": "在生产环境暴露开发工具会扩大攻击面，因此合理的默认值是关闭，因为工具会揭示内部信息。",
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
    "question": "```\n# After navigation data looks stale\n# developer inspects payload keys in DevTools instead of adding logs\n```\n他们期望找到……",
    "options": [
      "构建配置中的机密",
      "服务器源代码",
      "用户密码",
      "预期键中保存的是新数据还是旧的序列化数据"
    ],
    "correctIndex": 3,
    "explanation": "检查 Payload 能把获取问题与渲染问题区分开，因为存储的值是可见的。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "```\n# Timeline view shows a long task on page load\n```\n下一步诊断操作是……",
    "options": [
      "找出开发环境下哪项工作阻塞了主线程",
      "全局禁用 SSR",
      "删除组件",
      "更快地发布到生产环境"
    ],
    "correctIndex": 0,
    "explanation": "计时数据指向耗时的阶段，因此性能分析能指导优化，因为元凶被定位了出来。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "```ts\n// module contributes a custom DevTools tab showing its cache\n```\n该面板会出现在哪里？",
    "options": [
      "作为公开的页面路由",
      "在 DevTools 中与内置标签页并列",
      "仅在浏览器的 CSS 调试工具中",
      "在 .output 中"
    ],
    "correctIndex": 1,
    "explanation": "模块标签页托管在同一个面板中，因此功能状态可被检查，因为贡献内容由外壳框定。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "```\n# Versions in DevTools overview mismatch docs (Nuxt 3 vs project 4)\n```\n开发者由此得知……",
    "options": [
      "路由需要重命名",
      "CSS 出了问题",
      "怀疑的 API 在这个主版本中可能并不存在",
      "数据库宕机了"
    ],
    "correctIndex": 2,
    "explanation": "版本可见性解释了缺失的功能，因此能判断文档是否滞后，因为主版本不同。",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "```bash\nPORT=8080 node .output/server/index.mjs\n```\n在 Node 主机上，该服务器监听……",
    "options": [
      "始终是 443 端口",
      "Nuxt 硬编码的 3000 端口",
      "来自环境变量的 8080 端口",
      "没有端口，仅限无服务器环境"
    ],
    "correctIndex": 2,
    "explanation": "Nitro 的 Node 输出会遵循 PORT，因此平台分配的端口能生效，因为运行时在启动时读取其环境变量。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "```\nApp served under https://example.com/portal/ but built with default baseURL\nAssets request /_nuxt/... and 404\n```\n修复方法是使用……重新构建",
    "options": [
      "一个服务器路由",
      "仅修改 CSS",
      "删除 .output",
      "app.baseURL '/portal/' 并匹配资源前缀"
    ],
    "correctIndex": 3,
    "explanation": "带前缀的路径必须写入生成的 URL，因此重新构建配置能修复问题，因为资源引用是生成出来的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "```ts\n// server/api/health.get.ts returns { ok: true }\n```\n部署后对 /api/health 的探测可验证……",
    "options": [
      "Nitro 服务器有响应且处理程序处于运行状态",
      "首页的 HTML 文本",
      "数据库内容",
      "Git 提交"
    ],
    "correctIndex": 0,
    "explanation": "一个简单的处理程序即可证明运行时可用，因此能检查就绪状态，因为探测会走服务器代码路径。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "server-routes"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "```bash\n# same .output artifact to staging and prod\nNUXT_PUBLIC_API_BASE=https://staging-api.example node .output/server/index.mjs\n```\n公共 API 基础地址不同，是因为……",
    "options": [
      "产物是按主机分别重新构建的",
      "部署时在服务器启动阶段注入了运行时环境变量",
      "浏览器猜测主机",
      "CSS 变量覆盖了配置"
    ],
    "correctIndex": 1,
    "explanation": "同一份产物读取不同的环境变量，因此行为随部署而异，因为运行时配置是启动时的数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "runtime-config"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "```bash\nnpx nuxi preview\n```\n该命令……",
    "options": [
      "仅预渲染",
      "以 HMR 启动开发服务器",
      "在本地提供生产构建以供最终检查",
      "自动发布"
    ],
    "correctIndex": 2,
    "explanation": "预览针对的是 .output，因此只会在生产环境出现的问题会浮现，因为产物按部署方式运行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "```\nLatest deploy is broken; previous .output artifact retained\n```\n最快的回滚方式是……",
    "options": [
      "以开发模式重新构建",
      "修改源码并碰运气",
      "删除环境变量",
      "原样重新部署上一份产物"
    ],
    "correctIndex": 3,
    "explanation": "不可变的产物可干净地回退，因此重新部署先前的字节内容即可恢复服务，因为没有东西改动过它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "```ts\nnitro: { preset: 'static' }\n// app relies on POST /api/bookings at runtime\n```\n在静态主机上，预订请求……",
    "options": [
      "没有可用的处理程序，该预设不适合此应用",
      "在浏览器中作为服务器代码运行",
      "每次 POST 都变成静态文件",
      "通过回退重写来工作"
    ],
    "correctIndex": 0,
    "explanation": "静态托管不执行处理程序，因此运行时 API 会消失，因为该预设只输出文件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "```bash\nnpm ci && npm run build\n# in CI, lockfile mismatched\n```\n使用 npm ci 时预期的 CI 行为是……",
    "options": [
      "自动更新锁文件",
      "直接报错失败，而不是悄悄安装不同版本",
      "跳过构建",
      "仍然部署"
    ],
    "correctIndex": 1,
    "explanation": "干净安装会强制执行锁文件，因此版本不匹配的错误会暴露出来，因为可复现性正是目的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "```ts\napp: { cdnURL: 'https://cdn.example/assets/' }\n```\n构建后的页面从……引用 JS/CSS 资源",
    "options": [
      "服务器路由",
      "仅应用源站的根路径",
      "为资源配置的 CDN 源站",
      "数据库 URL"
    ],
    "correctIndex": 2,
    "explanation": "cdnURL 会重写生成的资源 URL，因此静态文件从 CDN 加载，因为构建会输出绝对引用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nuxt-config"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "```\nDeployed serverless function: first request after idle is slow\n```\n可能的原因是……",
    "options": [
      "路由文件命名",
      "预渲染 HTML 过期",
      "Cookie 大小",
      "冷启动唤醒了函数实例"
    ],
    "correctIndex": 3,
    "explanation": "按需实例会在首次请求时初始化，因此延迟飙升，因为没有已预热的运行时在等待。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "```ts\nimport { setup, url } from '@nuxt/test-utils/e2e'\nawait setup({})\nconst data = await $fetch(url('/api/health'))\n```\nurl() 提供的是……",
    "options": [
      "一个模拟响应",
      "一个生产环境 URL",
      "处理程序的文件路径",
      "临时测试服务器的基础 URL"
    ],
    "correctIndex": 3,
    "explanation": "setup 会分配一个随机端口，因此 url() 能解析出它，因为测试必须指向实际的监听器。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "```ts\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.get('button').trigger('click')\nexpect(wrapper.text()).toContain('1')\n```\n该断言证明了……",
    "options": [
      "点击处理在 Nuxt 上下文中更新了响应式文本",
      "SSR 输出中包含 1",
      "服务器路由工作正常",
      "CSS 已应用"
    ],
    "correctIndex": 0,
    "explanation": "挂载后的交互会触发响应式机制，因此文本变化验证了行为，因为测试框架实际运行了该组件。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "```ts\nmockNuxtImport('useRoute', () => () => ({ params: { id: '7' } }))\n```\n被测组件调用 useRoute 时看到的是……",
    "options": [
      "始终是真实的路由参数",
      "来自模拟工厂的 params.id '7'",
      "undefined，模拟需要服务器",
      "一个页面组件"
    ],
    "correctIndex": 1,
    "explanation": "工厂模拟会替换该组合式函数，因此测试能控制路由状态，因为导入被拦截了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// component useFetch('/api/ferries')\n```\n组件数据是……",
    "options": [
      "为空，因为没有服务器运行",
      "实时的生产响应",
      "注册的伪造渡轮列表",
      "一个 CSS 资源"
    ],
    "correctIndex": 2,
    "explanation": "注册会在进程内拦截请求，因此伪造的响应得以流通，因为测试应用提供了它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-fetch"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": "```ts\nconst res = await $fetch(url('/api/missing'), { catch: true })\n```\n使用带错误捕获的请求时，测试可以断言……",
    "options": [
      "一个模拟的 200",
      "仅 HTML 内容",
      "无法断言状态",
      "来自真实测试服务器路由的 404 状态"
    ],
    "correctIndex": 3,
    "explanation": "真实的 HTTP 响应带有状态码，因此断言能验证约定，因为服务器确实作出了响应。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "api-handlers"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "```ts\n// Counter needs useState in setup\nconst wrapper = await mountSuspended(Counter)\n```\n与普通挂载相比，这额外提供了……",
    "options": [
      "Nuxt 应用上下文，使 useState 可用",
      "一个真实的浏览器窗口",
      "生产构建产物",
      "必然会进行网络拦截"
    ],
    "correctIndex": 0,
    "explanation": "感知 Nuxt 的挂载会提供应用服务，因此组合式函数能正常解析，因为测试框架会启动一个应用实例。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "use-state"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "```ts\nregisterEndpoint('/api/prices', { method: 'POST', handler: () => ({ saved: true }) })\n```\n测试中的 POST $fetch 会收到……",
    "options": [
      "405，因为端点仅支持 GET",
      "来自已注册处理程序的 { saved: true }",
      "实时的上游数据",
      "什么都没有，注册是只读的"
    ],
    "correctIndex": 1,
    "explanation": "能识别方法的注册会模拟路由，因此 POST 的替身会作出响应，因为处理程序定义了行为。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "```ts\n// spec file named ferry.spec.ts in tests/\n```\nVitest 的发现机制……",
    "options": [
      "需要在应用中手动注册",
      "除非重命名为 .test.vue，否则忽略它",
      "按 .spec.ts 模式将其纳入",
      "仅在生产环境运行"
    ],
    "correctIndex": 2,
    "explanation": "通配包含是基于约定的，因此命名很重要，因为运行器会收集匹配的路径。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "```vue\n<!-- component awaits useFetch in setup -->\nconst wrapper = await mountSuspended(Report)\n```\n在 mountSuspended 解析完成后立即……",
    "options": [
      "必须先运行 SSR",
      "请求将永远处于挂起状态",
      "只存在后备内容",
      "异步 setup 已完成，数据已渲染"
    ],
    "correctIndex": 3,
    "explanation": "挂起式挂载会等待 setup 完成，因此断言看到的是已定型的数据，因为 Promise 已解析。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "```ts\nconst html = await $fetch(url('/'))\nexpect(html).toContain('Harbour Ferries')\n```\n这个端到端断言检查……",
    "options": [
      "测试服务器返回的 SSR HTML 包含该标题",
      "仅客户端水合",
      "一次模拟的组件渲染",
      "CSS 类"
    ],
    "correctIndex": 0,
    "explanation": "获取文档会走服务器渲染，因此能证明内容存在，因为响应是经由 HTTP 返回的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "ssr"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "```ts\nimage: { presets: { card: { modifiers: { width: 640, format: 'webp' } } } }\n// <NuxtImg src=\"/x.jpg\" preset=\"card\" />\n```\n该组件请求的是……",
    "options": [
      "来自命名预设的 640px WebP 变体",
      "未经处理的原始文件",
      "名为 card 的路由",
      "来自该预设的 CSS"
    ],
    "correctIndex": 0,
    "explanation": "预设修饰符按名称生效，因此输出经过转换，因为配置只定义了一次该打包内容。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1200\" height=\"600\" fetchpriority=\"high\" />\n```\n这里为什么把 fetchpriority 设为 high？",
    "options": [
      "它会全局禁用懒加载",
      "主视觉图很可能是 LCP 元素，应尽早加载",
      "它能压缩得更多",
      "它设置了替代文本"
    ],
    "correctIndex": 1,
    "explanation": "优先级提示会为相互竞争的请求排序，因此主视觉图获得带宽，因为浏览器被告知它很重要。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/team.jpg\" width=\"400\" height=\"400\" loading=\"lazy\" />\n<!-- below the fold in a long page -->\n```\n加载行为是……",
    "options": [
      "点击前一直被阻塞",
      "立即以高优先级加载",
      "由懒加载推迟到接近视口时",
      "被服务端阻塞"
    ],
    "correctIndex": 2,
    "explanation": "懒加载图片节省初始带宽，因此首屏之外的图片会等待，因为浏览器降低了屏幕外加载的优先级。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "```vue\n<NuxtPicture src=\"/banner.jpg\" width=\"1600\" height=\"900\">\n  <source media=\"(max-width: 700px)\" srcset=\"/banner-mobile.jpg\">\n</NuxtPicture>\n```\n390px 宽的手机显示的是……",
    "options": [
      "仅一个占位符",
      "仅由 CSS 裁剪的桌面横幅",
      "两张图片叠加显示",
      "由媒体条件选中的移动端资源"
    ],
    "correctIndex": 3,
    "explanation": "图片源会按视口进行艺术指导，因此手机会得到其裁剪版本，因为媒体匹配选中了它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/photo.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" />\n```\n在 2x 视网膜屏上，浏览器可能获取……",
    "options": [
      "2x 密度变体以获得清晰度",
      "仅放大后的 1x 文件",
      "同时显示的两份副本",
      "一张懒加载缩略图"
    ],
    "correctIndex": 0,
    "explanation": "密度候选让性能足够的屏幕升级，因此清晰度与硬件匹配，因为 srcset 提供了多个变体。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/card.jpg\" width=\"600\" height=\"300\" fit=\"cover\" />\n```\n方形原图放入这个框后将会……",
    "options": [
      "被精确拉伸为 2:1",
      "裁剪以填充 2:1，而不是拉伸",
      "总是带大黑边显示",
      "因比例错误被拒绝"
    ],
    "correctIndex": 1,
    "explanation": "cover 行为会裁剪溢出部分，因此框被填满且不变形，因为宽高比处理是显式的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/logo.png\" alt=\"\" />\n<!-- decorative divider -->\n```\n空的 alt 正确表示……",
    "options": [
      "图片已损坏",
      "总是缺少 alt 的缺陷",
      "装饰性图片，辅助技术会忽略",
      "SEO 失败"
    ],
    "correctIndex": 2,
    "explanation": "空 alt 是装饰性图片的惯例，因此屏幕阅读器会跳过它，因为没有传达任何含义。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/missing.jpg\" alt=\"Ferry timetable chart\" />\n```\n如果文件返回 404，关闭图片的用户仍会得到……",
    "options": [
      "一个 CSS 背景",
      "什么都没有",
      "路由错误页面",
      "缺失图表的 alt 描述"
    ],
    "correctIndex": 3,
    "explanation": "alt 文本是回退渲染，因此含义得以保留，因为文本替代了加载失败的图像。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "seo-meta"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" format=\"avif\" />\n```\n在 NuxtImg 生成 Picture 回退的情况下，较旧的浏览器……",
    "options": [
      "仍可从 sources 获得兼容的格式",
      "无法渲染任何图片",
      "无论如何都收到 AVIF 字节",
      "始终只能看到 alt 文本"
    ],
    "correctIndex": 0,
    "explanation": "格式协商保留回退，因此由浏览器能力决定，因为 sources 按顺序列出备选格式。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/gallery.jpg\" placeholder />\n```\n完整图片加载期间，用户看到的是……",
    "options": [
      "一片空白且会跳动的空隙",
      "填充预留框的模糊小占位图",
      "仅有 alt 文本",
      "错误页面"
    ],
    "correctIndex": 1,
    "explanation": "占位图让感知到的加载更平滑，因此预留比例的框会显示预览，因为已声明了尺寸。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', weights: [400, 700] }] }\n```\n使用粗体 Inter 的页面会获取……",
    "options": [
      "Inter 有史以来的所有字重",
      "所需的常规体和粗体，而非每个字重",
      "仅一个系统回退字体",
      "运行时从第三方 CDN 获取的字体"
    ],
    "correctIndex": 1,
    "explanation": "声明的字重限制了生成的字体，因此浏览器只下载所需文件，因为枚举剔除了其余部分。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "```css\nbody { font-family: 'Inter', Arial, sans-serif; }\n```\n在 @nuxt/fonts 注册 Inter 的情况下，若 Inter 加载失败，文本显示为……",
    "options": [
      "模块强制使用的衬线体",
      "什么都没有，空白页面",
      "Arial，然后是通用的 sans-serif 回退",
      "错误页面"
    ],
    "correctIndex": 2,
    "explanation": "字体栈在失败时逐级下降，因此文本仍可读，因为回退是有顺序的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "```ts\nfonts: { families: [{ name: 'Inter', display: 'swap' }] }\n```\n在网络缓慢时，标题最初以……渲染",
    "options": [
      "文字的位图图像",
      "在 Inter 到达前不可见",
      "由服务器文本立即得到 Inter",
      "回退字体，加载完成后再切换到 Inter"
    ],
    "correctIndex": 3,
    "explanation": "swap 会先显示回退字体，因此阅读不会被阻塞，因为字体会异步到达。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "```ts\nmodules: ['@nuxt/fonts']\nfonts: { families: [{ name: 'Roboto', provider: 'google' }] }\n```\n在自托管的构建下，Roboto 文件……",
    "options": [
      "为站点下载并在本地打包",
      "在每个访客请求时从 Google 获取",
      "除非 CSS 链接它们，否则被忽略",
      "被转换为图片"
    ],
    "correctIndex": 0,
    "explanation": "提供方在构建时解析，资源本地化，因此运行时的第三方请求消失，因为交付来自第一方。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "```ts\nfonts: { adjustFontFallbacks: false }\n// Inter used in hero heading\n```\n这里接受的权衡是……",
    "options": [
      "完全没有字体",
      "回退字体切换到 Inter 时更多的布局偏移",
      "更快的 SSR 文本",
      "更小的 HTML"
    ],
    "correctIndex": 1,
    "explanation": "未调整的回退字体度量不匹配，因此重排增多，因为尺寸没有与真实字体对齐。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "```ts\nfamilies: [{ name: 'Fraunces', styles: ['normal', 'italic'] }]\n```\n斜体标题将会……",
    "options": [
      "回退到衬线斜体系统字体",
      "总是从常规体合成倾斜",
      "在生成/加载后使用斜体字面",
      "渲染失败"
    ],
    "correctIndex": 2,
    "explanation": "声明的样式会生成对应的字面，因此带样式的文本使用真正的斜体，因为该字体族包含它们。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "```css\nh1 { font-family: 'Fraunces', Georgia, serif; font-weight: 700; }\n```\n如果只配置了 400 字重，粗体标题……",
    "options": [
      "阻塞渲染",
      "在运行时自动从 Google 获取 700",
      "以 400 细体渲染",
      "可能合成粗体，或回退后出现明显的字重不匹配"
    ],
    "correctIndex": 3,
    "explanation": "缺失的字重不会被下载，因此浏览器会伪造或回退，因为只存在已声明的字面。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "```\nSite is French-only, font configured with latin subset only\n```\n一个意外的西里尔引号字符会……",
    "options": [
      "该字形回退到另一个系统字体",
      "破坏整行",
      "必然以品牌字体显示为豆腐块",
      "触发 SSR 失败"
    ],
    "correctIndex": 0,
    "explanation": "逐字形回退会填补空缺，因此缺失的覆盖范围只在局部降级，因为字体栈是按字符生效的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "```ts\n// variable font family configured, CSS uses font-weight 100..900 range via one face\n```\nUI 中的字重变化代价是……",
    "options": [
      "每个字重一个新文件",
      "无需额外下载文件，由浏览器插值",
      "一次服务端重新渲染",
      "一次路由切换"
    ],
    "correctIndex": 1,
    "explanation": "可变字体会对轴进行插值，因此单次下载后字重变化是免费的，因为文件编码了该范围。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "```css\n@font-face { font-family: 'Inter'; src: url(/fonts/inter.woff2) format('woff2'); }\n```\n在 @nuxt/fonts 管理 Inter 的情况下，手写的 @font-face……",
    "options": [
      "禁用了自托管",
      "是模块正常工作所必需的",
      "是不必要的重复，模块已为其输出字体声明",
      "仅全局设置字体族名称"
    ],
    "correctIndex": 2,
    "explanation": "模块生成的字体声明已覆盖注册，因此手写规则是重复的，因为 @font-face 输出由该流水线负责。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "```vue\n<!-- Parent.vue scoped -->\n<style scoped>.title { color: red; }</style>\n<!-- Child.vue renders <span class=\"title\"> internally -->\n```\n子组件内部的 span 是……",
    "options": [
      "仅在服务端为红色",
      "红色，因为类名是全局的",
      "不会被父组件的 scoped CSS 变为红色",
      "被 scoped CSS 隐藏"
    ],
    "correctIndex": 2,
    "explanation": "子组件内部元素缺少父组件的哈希，因此该规则不生效，因为作用域属性是按组件区分的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "```vue\n<style scoped>\n.panel :deep(.inner) { border: 1px solid navy; }\n</style>\n```\n这段样式作用于……",
    "options": [
      "路由过渡动画",
      "仅 .panel 元素本身",
      "全局所有 .inner",
      ".panel 内子组件中的 .inner 元素"
    ],
    "correctIndex": 3,
    "explanation": ":deep 会穿透作用域边界，因此嵌套的内部元素也能匹配，因为在组合器之后不再要求哈希。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "```vue\n<style module>.btn { padding: 8px; }</style>\n<template><button :class=\"$style.btn\">Go</button></template>\n```\n$style.btn 解析为……",
    "options": [
      ".btn 生成的哈希类名",
      "字面字符串 \"btn\" 的全局类名",
      "名为 btn 的路由",
      "内联样式对象"
    ],
    "correctIndex": 0,
    "explanation": "模块绑定将名称映射到生成的类名，因此避免了冲突，因为标识符被重写了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "```ts\ncss: ['~/assets/base.css', '~/assets/theme.css']\n/* both: h1 { font-size: ... } equal specificity */\n```\n最终生效的 h1 规则来自……",
    "options": [
      "base.css，先注册的总是胜出",
      "theme.css，在数组中靠后",
      "都不是，顺序被忽略",
      "组件作用域样式"
    ],
    "correctIndex": 1,
    "explanation": "相同优先级时取决于源顺序，因此靠后的样式表胜出，因为层叠是按顺序进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "```ts\ncss: ['some-lib/dist/lib.css', '~/assets/main.css']\n```\n第一个条目……",
    "options": [
      "为 lib.css 创建一条路由",
      "在运行时从 CDN 获取它",
      "从 node_modules 打包该库的样式表",
      "失败，因为只允许项目文件"
    ],
    "correctIndex": 2,
    "explanation": "包路径由打包器解析，因此库的 CSS 进入层叠，因为 Vite 会导入它。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "```css\n/* app/assets/main.css */\n.hero { background-image: url('../img/hero.png'); }\n```\n构建后，输出的背景 URL……",
    "options": [
      "被 Nuxt 移除",
      "保持 ../img/hero.png，字面上是失效的",
      "变成一条服务端路由",
      "指向处理后/带哈希的资源副本"
    ],
    "correctIndex": 3,
    "explanation": "打包器会重写 url() 引用，因此输出的路径有效，因为资源被复制并重命名。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "performance"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "```ts\nuseHead({ link: [{ rel: 'stylesheet', href: '/vendor.css' }] })\n```\n/vendor.css 来自哪里？",
    "options": [
      "一个原样提供的 public 文件，不经 css 配置打包",
      "css 数组处理流水线",
      "组件的样式块",
      "Nitro 存储"
    ],
    "correctIndex": 0,
    "explanation": "head 中的链接直接引用文档，因此不会发生打包，因为 href 是原样提供的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "seo-meta"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "```vue\n<style lang=\"scss\">\n$brand: navy;\n.title { color: $brand; }\n</style>\n```\n安装 sass 后，标题渲染出的颜色是……",
    "options": [
      "字面的 $brand 文本",
      "编译后变量得到的 navy",
      "默认的红色",
      "无样式，因为不支持 scss"
    ],
    "correctIndex": 1,
    "explanation": "Sass 编译会解析变量，因此 CSS 输出携带该值，因为预处理已经执行。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "```vue\n<!-- Parent scoped: .card { margin: 12px; } -->\n<!-- Child root element has class card -->\n```\n子组件的根元素……",
    "options": [
      "变成路由包装器",
      "像内部元素一样忽略它",
      "获得该 margin，根元素继承父作用域",
      "失去自己的类名"
    ],
    "correctIndex": 2,
    "explanation": "子组件根元素为外部布局携带父作用域 id，因此 .card 生效，因为根元素被标记了。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "```css\n/* public/print.css linked via useHead */\n@page { margin: 2cm; }\n```\n该文件……",
    "options": [
      "由打包器计算哈希",
      "由 Sass 自动编译",
      "限定于某个组件",
      "从 public 原样提供，未经处理"
    ],
    "correctIndex": 3,
    "explanation": "public 资源绕过处理，因此规则按原样到达浏览器，因为复制是原样进行的。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "```ts\n// en message: greeting: \"Hello {name}\"\nconst { t } = useI18n()\nt('greeting', { name: 'Marta' })\n```\n结果是……",
    "options": [
      "\"Marta Hello\"，顺序被重排",
      "\"Hello {name}\"，保持不变",
      "仅出现缺失键的警告",
      "\"Hello Marta\""
    ],
    "correctIndex": 3,
    "explanation": "具名插值会填充占位符，因此渲染出的字符串会包含该值，因为替换发生在调用时。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "```ts\n// message items: \"1 item | {count} items\"\nt('items', { count: 1 })\nt('items', { count: 5 })\n```\n输出为……",
    "options": [
      "1 时用单数形式，5 时用带数字 5 的复数形式",
      "两次都是相同的文本",
      "报错，复数形式需要模块",
      "输出中忽略计数"
    ],
    "correctIndex": 0,
    "explanation": "复数选择取决于 count，因此语法会变化，因为竖线分隔的形式由数字决定。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "```ts\n// fr lacks key 'tagline', en defines it, fallbackLocale en\n// active locale fr, template {{ t('tagline') }}\n```\n用户看到的是……",
    "options": [
      "原始的键名 tagline",
      "通过回退显示英文的 tagline",
      "空白的标题",
      "服务器错误页面"
    ],
    "correctIndex": 1,
    "explanation": "回退语言环境会填补空缺，因此缺失的翻译会降级而不会中断，因为查找会继续进行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "```ts\n// current /en/about?from=nav, strategy prefix\nconst fr = useSwitchLocalePath('fr')\n```\nfr 的路径是……",
    "options": [
      "/en/about，保持不变",
      "仅 /fr，路由被丢弃",
      "/fr/about，保留路由，查询参数的处理取决于链接用法",
      "路由名称对象"
    ],
    "correctIndex": 2,
    "explanation": "切换语言环境的路径会在目标语言环境中重建同一路由，因此目标保持等价，因为只有语言段发生变化。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "```ts\n// prefix_except_default, locales en default and fr\nlocalePath('product', { id: 5 })\n// active locale fr\n```\n构建出的路径是……",
    "options": [
      "字面量 /product/5",
      "fr 激活时为不带法语前缀的 /products/5",
      "查询字符串 ?id=5",
      "/fr/products/5 风格的本地化路径，参数已填充"
    ],
    "correctIndex": 3,
    "explanation": "本地化路径辅助函数会把策略前缀与参数组合起来，因此会出现法语 URL，因为当前语言环境会加前缀。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "```ts\n// detectBrowserLanguage true, browser prefers fr, strategy prefix_except_default\n// first visit to /\n```\n预期行为是……",
    "options": [
      "重定向/偏好设置会把用户带到法语语言环境",
      "首次访问总是英语",
      "强制显示语言选择页面",
      "根路径返回 404"
    ],
    "correctIndex": 0,
    "explanation": "检测会读取浏览器偏好，因此首次绘制即本地化，因为模块会在渲染前进行协商。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "```ts\n// messages: { home: { hero: { title: 'Welcome aboard' } } }\nt('home.hero.title')\n```\n结果是……",
    "options": [
      "\"home.hero.title\"，缺失键输出",
      "来自嵌套对象的 \"Welcome aboard\"",
      "路由 /home/hero/title",
      "抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "点号表示法会遍历嵌套消息，因此叶子字符串得以解析，因为键是指向对象的路径。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "```ts\nlocales: [{ code: 'en', name: 'English' }, { code: 'fr', name: 'Français' }]\n// switcher iterates locales\n```\n显示的标签是……",
    "options": [
      "路由路径",
      "仅 en 和 fr，忽略名称",
      "来自 name 的 English 和 Français，code 决定路由",
      "CSS 类名"
    ],
    "correctIndex": 2,
    "explanation": "对象形式的语言环境带有显示名称，因此切换器可读地标注，因为界面使用 name 而链接使用 code。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "```ts\n// strategy no_prefix, active en at /about, setLocale('fr')\n```\n切换后的 URL 是……",
    "options": [
      "首页 /",
      "带前缀的 /fr/about",
      "必须使用 /about?locale=fr",
      "仍是 /about，消息/上下文切换为法语"
    ],
    "correctIndex": 3,
    "explanation": "无前缀策略将语言环境与 URL 解耦，因此路径保持不变，因为路由不携带语言段。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "```ts\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n// strategy prefix_except_default, was /about in en\n```\n用户可见的效果包括……",
    "options": [
      "法语消息以及 /fr/about URL",
      "仅 cookie 变化，界面仍为英语",
      "完整的服务器重启",
      "法语 URL 上的英语消息"
    ],
    "correctIndex": 0,
    "explanation": "setLocale 会更新响应式语言环境和本地化路由，因此文本与路径保持一致，因为两者都跟随新的语言环境。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "state-management"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "```vue\n<NuxtLink to=\"/reports\">Reports</NuxtLink>\n<!-- visible in viewport in production build, not clicked yet -->\n```\n在任何点击之前，NuxtLink 可能会做什么？",
    "options": [
      "当它进入视野时预取 reports 的分块/数据",
      "就地不可见地渲染 reports 页面",
      "在服务器上预渲染 reports",
      "什么也不做，预取只能手动进行"
    ],
    "correctIndex": 0,
    "explanation": "可见的链接在生产环境中会预取，因此导航延迟被隐藏，因为加载在停留期间就已开始。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "```ts\nimport _ from 'lodash'\n// client plugin uses _.capitalize once\n```\n为了减小打包体积，更精细的导入方式是……",
    "options": [
      "从服务器文件中导入",
      "只导入所需的工具函数，以便摇树优化去掉其余部分",
      "把整个库内联到 CSS 中",
      "在服务器上懒加载该插件"
    ],
    "correctIndex": 1,
    "explanation": "具名导入让打包器进行剪枝，因此发布的代码变小，因为未使用的函数会被消除。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "plugins"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/below-fold-1.jpg\" loading=\"lazy\" />\n<NuxtImg src=\"/below-fold-2.jpg\" loading=\"lazy\" />\n```\n初始页面加载应当……",
    "options": [
      "因所有图片而阻塞绘制",
      "先平等地下载每张图片",
      "优先处理首屏资源，推迟这些图片",
      "完全跳过图片"
    ],
    "correctIndex": 2,
    "explanation": "懒加载推迟会释放首屏带宽，因此可见内容优先，因为屏幕外的文件会等待。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "```ts\n// page payload embeds a 200KB product catalogue in __NUXT_DATA__ though only 5 items render\n```\n可能的性能症状是……",
    "options": [
      "直接获得更好的 SEO 排名",
      "总是更快的水合",
      "自动获得更小的打包体积",
      "服务端渲染的 HTML 膨胀，首字节/解析更慢"
    ],
    "correctIndex": 3,
    "explanation": "过大的序列化状态会使文档膨胀，因此传输和解析变慢，因为载荷随之而来。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "```vue\nconst Report = defineAsyncComponent(() => import('~/components/Report.vue'))\n<!-- shown only after a filter button -->\n```\nReport 的分块下载时机是……",
    "options": [
      "组件首次渲染时",
      "总是随初始入口包一起",
      "仅在构建时",
      "从不，异步意味着未被使用"
    ],
    "correctIndex": 0,
    "explanation": "异步组件会拆分分块，因此条件性界面会推迟下载直到显示，因为挂载会触发导入。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/api/top-stories': { swr: 300 } }\n```\n五分钟内的流量高峰会导致处理函数运行大约……",
    "options": [
      "每位访客一次",
      "每个窗口一次，重放服务应对高峰",
      "每分钟三百次",
      "首次部署后永远为零"
    ],
    "correctIndex": 1,
    "explanation": "SWR 重放会吸收突发流量，因此源站执行次数骤减，因为缓存响应会应答重复请求。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "caching"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "```\n/output chunk for /admin is 900KB, initial route is 120KB\n```\n把 admin 拆分为独立的路由分块意味着……",
    "options": [
      "admin 页面变为静态",
      "无论如何每个人都下载所有内容",
      "落在首页的访客避免下载 admin",
      "水合被禁用"
    ],
    "correctIndex": 2,
    "explanation": "路由分块按目标加载，因此无关的沉重页面不会计入入口成本，因为拆分将它们隔离。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "```vue\n<!-- heavy globe widget behind a tab -->\n<LazyGlobe v-if=\"tab === 'globe'\" />\n```\n默认标签页上的首次绘制……",
    "options": [
      "服务器上没有 WebGL 时会失败",
      "无论如何都包含 globe 代码",
      "预渲染 globe",
      "在标签页打开前不包含 globe 的分块"
    ],
    "correctIndex": 3,
    "explanation": "条件性懒渲染会推迟分块，因此默认绘制保持轻量，因为组件按需挂载。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "```ts\n// /about prerendered and served by a CDN in front of the app\n```\n重复访问 /about 会给源站带来……",
    "options": [
      "每次访问毫无开销，由文件/CDN 应答",
      "每次都完整服务端渲染",
      "每次都查询数据库",
      "重新生成水合数据"
    ],
    "correctIndex": 0,
    "explanation": "静态交付会绕过服务器，因此重复访问没有开销，因为生成已在构建时完成。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "```vue\n<NuxtImg src=\"/hero.jpg\" width=\"1600\" height=\"900\" fetchpriority=\"high\" />\n```\n优先级提示会告诉浏览器……",
    "options": [
      "在首屏下方懒加载它",
      "优先于其他资源提前获取这张很可能是 LCP 的图片",
      "跳过压缩",
      "在服务器上渲染它"
    ],
    "correctIndex": 1,
    "explanation": "优先级排序会提升关键资源，因此首屏大图抢占带宽，因为浏览器按提示调度。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "image-module"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "```vue\n<div v-html=\"userBio\" />\n<!-- userBio contains <img src=x onerror=alert(1)> -->\n```\n渲染这段内容是……",
    "options": [
      "安全的，因为 Vue 会对 v-html 进行清理",
      "一个 XSS 漏洞，标记和处理程序会执行",
      "像插值一样被转义",
      "仅服务器端的 HTML"
    ],
    "correctIndex": 1,
    "explanation": "v-html 信任其输入，因此未清理的标记会被执行，因为插入按设计就是原始的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "```ts\n// signup stores: await hashPassword(password) in users.passwordHash\n// login verifies against the hash\n```\n数据库泄露现在会暴露……",
    "options": [
      "会话 cookie",
      "可直接登录的明文密码",
      "哈希值，而非可逆的明文密码",
      "运行时密钥"
    ],
    "correctIndex": 2,
    "explanation": "加盐哈希能抵御逆向，因此泄露的记录不能直接用于凭据填充，因为验证是单向的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "```ts\n// proxy handler reads user-supplied ?target= URL and $fetches it\n```\n风险是 SSRF，因为攻击者可以将其指向……",
    "options": [
      "CSS 文件",
      "必然只能是公共网站",
      "他们自己的浏览器",
      "服务器可访问的内部元数据/管理主机"
    ],
    "correctIndex": 3,
    "explanation": "服务器出站可到达受信任的网络，因此任意目标都很危险，因为获取器位于边界之内。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "```ts\nrouteRules: { '/app/**': { headers: { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' } } }\n```\n该部分的响应会获得……",
    "options": [
      "防嗅探和引用来源限制的响应头",
      "自动的身份验证",
      "预渲染",
      "Cookie 加密"
    ],
    "correctIndex": 0,
    "explanation": "路由规则响应头会给响应打上标记，因此浏览器保护生效，因为元数据随每次匹配一同发送。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "nuxt-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "```ts\nsetCookie(event, 'session', id, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 })\n```\n在纯 HTTP（非 localhost）下，浏览器……",
    "options": [
      "仍然发送，忽略 secure",
      "不会发送 Secure cookie，登录看起来不会保持",
      "将页面升级为 HTTPS",
      "将其存储在服务器端"
    ],
    "correctIndex": 1,
    "explanation": "Secure cookie 需要 HTTPS 传输，因此 HTTP 部署会丢弃它，因为该标志限制了通道。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "```ts\n// browser code: useRuntimeConfig().public.weatherKey used to call provider directly\n```\n为什么要将其重新设计为服务器代理？",
    "options": [
      "提供商禁止 fetch",
      "浏览器无法调用 API",
      "public 配置对每位访客可见，包括密钥",
      "SSR 需要该密钥"
    ],
    "correctIndex": 2,
    "explanation": "序列化的 public 值会被发布，因此密钥必须移到服务器端、置于处理函数之后，因为暴露是彻底的。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "```ts\n// login handler counts failures per account and returns 429 after threshold\n```\n尝试数千个密码的攻击者脚本会得到……",
    "options": [
      "每次尝试的会话 cookie",
      "最终成功登录",
      "预渲染的登录页面",
      "独立于任何客户端 UI 的 429 限流"
    ],
    "correctIndex": 3,
    "explanation": "服务器计数器会抑制猜测，因此暴力破解变慢，因为限制在端点处执行。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "```vue\n<p>{{ comment }}</p>\n<!-- comment text: <b>hi</b> -->\n```\n渲染输出是……",
    "options": [
      "显示字面文本 <b>hi</b>，标签被转义",
      "加粗的 hi 标记被执行",
      "一个图片元素",
      "一个脚本弹窗"
    ],
    "correctIndex": 0,
    "explanation": "插值会转义，因此标记成为惰性文本，因为 Vue 赋值的是文本内容。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "components"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "```ts\n// after successful login server issues a brand-new session cookie value\n```\n这种轮换可防御……",
    "options": [
      "CSS 注入",
      "带有预植入 id 的会话固定",
      "缓慢的服务端渲染",
      "图片盗链"
    ],
    "correctIndex": 1,
    "explanation": "权限变化会使旧标识符失效，因此植入的 id 失去价值，因为身份验证会生成全新状态。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "```ts\n// handler: if (hostOf(target) !== 'allowed.example') throw 400\n// const data = await $fetch(target)\n```\n允许列表检查实现了什么？",
    "options": [
      "缓存目标响应",
      "加速获取",
      "将服务器端获取限制在已批准的主机",
      "隐藏目标 URL"
    ],
    "correctIndex": 2,
    "explanation": "主机校验是 SSRF 边界，因此只获取经过审核的来源，因为任意出站会被拒绝。",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  }
];
