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
  }
];
