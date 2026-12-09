// Nuxt questions (zh), from the standalone question bank.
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n\n构建此应用的结果是什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n\n哪个值可在浏览器中访问？",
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
    "question": "# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n\n运行时 useRuntimeConfig().public.apiBase 返回什么？",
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
    "question": "// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n\n为什么这里无需导入也能工作？",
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
    "question": "// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n\n扩展 .nuxt/tsconfig.json 的目的是什么？",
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
    "question": "<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n\n在生产构建中会发生什么？",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n\n哪个 URL 提供此处理器？",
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
    "question": "const { data, pending } = await useFetch(\"/api/items\")\n\nNuxt 中 pending 表示什么？",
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
    "question": "const { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n\nlazy: true 改变了什么？",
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
    "question": "const user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n\n以下哪个说法正确？",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n\n未登录用户导航时会发生什么？",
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
    "question": "// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n\n配置了哪两个功能？",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n\n访问 /users/42 会输出什么？",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\" })\n\n在 Nuxt 中结果是什么？",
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
    "question": "useSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n\n这会生成什么？",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n\n发送 POST { \"ok\": true } 会返回什么？",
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
    "question": "export default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n\n调用方会获得什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n\nnuxi generate 对 /about 做了什么？",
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
    "question": "export default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n\n对 /admin 页面的效果是什么？",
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
    "question": "<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n\n这里为什么使用 ClientOnly？",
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
    "question": "export default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n\n对 /blocked 会发生什么？",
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
    "question": "// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n\n组件如何访问 greet？",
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
    "question": "<template>\n  <NuxtPage />\n</template>\n\n页面渲染需要什么？",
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
    "question": "<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nNuxtLayout 做什么？",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\n它何时运行？",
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
    "question": "const { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n\n会发生什么？",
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
    "question": "const id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n\n将 id 改为 2 会发生什么？",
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
    "question": "export default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n\n效果是什么？",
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
    "question": "export default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n\n此处理器返回什么？",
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
    "question": "// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n\nerror 用于什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\n这启用了什么？",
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
    "question": "// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n\n此辅助工具是为哪个测试运行器设计的？",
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
    "question": "<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n\n哪个模块提供此组件？",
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
    "question": "export default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n\n效果是什么？",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n\n如果 runtimeConfig.public.apiBase 默认值为 /api，在开发环境中会发生什么？",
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
    "question": "// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n\n主页如何渲染？",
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
    "question": "// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n\n在 SSR 期间，此数据在哪里获取？",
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
    "question": "// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n\n水合后 data 立即可从哪里获得？",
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
    "question": "export default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n\n关于 Nuxt 约定，以下哪个说法正确？",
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
    "question": "export default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n\n哪个模块读取此配置？",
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
    "question": "export default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n\n为什么 databaseUrl 不会暴露给客户端？",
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
    "question": "<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n\nNuxt 中 Lazy 前缀有什么作用？",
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
    "question": "export default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\n效果是什么？",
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
    "question": "// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n\n如何在组件中读取它？",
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
    "question": "// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n\n此代码在哪里运行？",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\n请求 GET /api/items/7 会返回什么？",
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
    "question": "// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\n当 app/pages/about.vue 存在时，访问 /about 会渲染什么？",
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
    "question": "// app/pages/products/index.vue\n// app/pages/products/[id].vue\n\n哪个 URL 由 app/pages/products/[id].vue 处理？",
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
    "question": "// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n\n这个页面 meta 设置有什么作用？",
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
    "question": "// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n\nNuxt 从哪里解析 FormsTextInput？",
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
    "question": "// app/pages/url.vue\nconst url = useRequestURL()\n\nSSR 期间 useRequestURL 提供什么？",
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
    "question": "// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n\n这条日志什么时候运行？",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n\n安装这个模块后会发生什么？",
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
    "question": "// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n\n什么会触发这个重定向？",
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
    "question": "// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n\n错误页面渲染时这段代码会做什么？",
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
    "question": "// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n\n若 props.error.statusCode 为 404，这是 Nuxt 中一个典型的什么用途？",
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
    "question": "// app/pages/docs/[...slug].vue\nconst route = useRoute()\n\n访问 /docs/a/b 时，route.params.slug 会被设置为多少？",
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
    "question": "const { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n\ndata 中存储的是什么？",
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
    "question": "const { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n\n请求什么时候触发？",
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
    "question": "// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n\nSSR 水合之后，下列哪项陈述为真？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n\n匹配的 API 路由会发生什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n\n在 SSR 页面上使用 useAsyncData 时，客户端从哪里获取已获取的数据？",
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
    "question": "// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n\n哪个 URL 提供该处理函数？",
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
    "question": "// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n\n为什么不需要 import 就能这样工作？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n\n这对 Nuxt 路由有什么影响？",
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
    "question": "// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n\n在浏览器中，config.apiSecret 的值是什么？",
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
    "question": "// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n\n要让它返回 abc123，必须存在什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n\ndirs 选项的作用是什么？",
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
    "question": "useSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n\nNuxt 会创建哪些标签？",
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
    "question": "// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n\n访问 /items/abc 会发生什么？",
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
    "question": "const { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n\nexecute 执行期间 pending 显示什么？",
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
    "question": "// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n\n不存在 theme cookie 时，Nuxt 使用什么值？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nnuxi build 会产出什么？",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\n与普通挂载相比，mountSuspended 增加了什么？",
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
    "question": "<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n\nNuxt Image 会做什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n\n主要效果是什么？",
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
    "question": "useHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n\nNuxt 把这个 link 放在哪里？",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\n在用户选择其他语言之前，哪个语言环境处于激活状态？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n\n匹配的页面是如何构建的？",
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
    "question": "// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n\ngetCookie 读取什么？",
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
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\npublic/\n  favicon.ico\n\n哪个文件在 /favicon.ico 提供服务？",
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
    "question": "// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n\n最初的服务器 HTML 中，下列哪项为真？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n\n第一次请求该页面时，会发生什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n\n首页是如何渲染的？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n\nnpx nuxi generate\n\ncrawlLinks 有什么作用？",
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
    "question": "// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n\n水合为什么能复用服务器端的值？",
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
    "question": "// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n\n$api.base 是什么？",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n\n该模块未列在 nuxt.config.ts 中。Nuxt 为何仍能加载它？",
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
    "question": "// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n\nNuxt 会做什么？",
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
    "question": "const { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n\n此处 getCachedData 的目的是什么？",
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
    "question": "const { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n\n这个键在 SSR payload 中放入了什么？",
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
    "question": "// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n\n导航到 /old 时会发生什么？",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\n这个处理函数什么时候运行？",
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
      "<img> (native only)",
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
    "question": "哪个模块常用于给 Nuxt 应用添加国际化？",
    "options": [
      "@nuxtjs/i18n",
      "@nuxt/locales",
      "nuxt-translate",
      "@nuxtjs/lang"
    ],
    "correctIndex": 0,
    "explanation": "@nuxtjs/i18n 是社区模块，通过 useI18n 提供语言环境切换、路由本地化和翻译辅助。",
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
    "question": "Nuxt 应用中的密钥 API 密钥应存放在哪里？",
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
    "question": "Nitro 在 Nuxt 应用中扮演什么角色？",
    "options": [
      "它是 CSS 预处理器",
      "它是客户端路由器",
      "它是状态管理库",
      "它是驱动服务器路由和部署目标的服务器引擎"
    ],
    "correctIndex": 3,
    "explanation": "Nitro 是服务器路由和 API 端点背后的服务器引擎，可通过预设部署到许多托管平台。",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n\nGET /api/hello 返回什么？",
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
    "question": "// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n\n当其中一个组件增加 count 时会发生什么？",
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
    "question": "useSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n\nogTitle 会生成哪个 meta 标签？",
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
    "question": "<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n\n@nuxt/image 对这个组件做什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\n这配置了什么？",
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
    "question": "async function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n\n发送给服务器的是什么？",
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
    "question": "// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n\n缺少 email 时会发生什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\n开发期间的效果是什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n\n@nuxt/fonts 中的 families 选项做什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\n结果是什么？",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\n已安装 @nuxtjs/i18n 时，defaultLocale 有什么作用？",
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
    "question": "const { data } = await useLazyFetch(\"/api/slow\")\n\nuseLazyFetch 与 useFetch 有何区别？",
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
    "question": "// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n\napiSecret 必须定义在哪里？",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nmountSuspended 提供什么？",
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
    "question": "const { data, error, pending } = await useFetch(\"/api/items\")\n\n请求进行期间，下列哪项为真？",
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
    "question": "const { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n\n第一个参数 \"users\" 是什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n\n如何在组件中读取 apiBase？",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n\n它什么时候运行？",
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
    "question": "// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n\n提供的值在哪里可用？",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n\nNuxt 会做什么？",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\n\n访问 /users/42 时，route.params.id 被设置为多少？",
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
    "question": "definePageMeta({ layout: \"admin\" })\n\nNuxt 会查找什么？",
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
    "question": "// app/components/AppButton.vue\n\n如何在模板中不导入就使用它？",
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
    "question": "// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n\n页面为什么能直接调用 useUser()？",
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
    "question": "const count = ref(0)\nconst doubled = computed(() => count.value * 2)\n\nNuxt 组件中为什么无需导入？",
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
    "question": "export default defineEventHandler(() => \"pong\")\n\n哪个层处理这个处理函数？",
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
    "question": "export default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n\n60 秒内重复请求会发生什么？",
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
    "question": "// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n\n运行 nuxi generate 会做什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n这对初始请求会产生什么？",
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
    "question": "<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n\n为何这里使用 ClientOnly？",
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
    "question": "const { data } = await useAsyncData(\"posts\", fetchPosts)\n\n获取的数据为客户端水合保存在哪里？",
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
    "question": "// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n\n这种状态有什么限制？",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nGET /items/7 返回什么？",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n\n这个端点做什么？",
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
    "question": "useSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n\n哪个标签对应 ogImage？",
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
    "question": "// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n\nstart 做什么？",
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
    "question": "await $fetch(\"/api/health\")\n\n在 @nuxt/test-utils 的 e2e 测试内部，$fetch 指向什么？",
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
    "question": "<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n\nsizes prop 产生什么？",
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
    "question": "body {\n  font-family: \"Roboto\", sans-serif;\n}\n\n已安装 @nuxt/fonts 且无额外配置时，构建时会发生什么？",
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
    "question": "// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n\n当 app/assets/css/theme.scss 存在时，~ 别名指什么？",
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
    "question": "const { t } = useI18n()\n\n在组件中，使用 @nuxtjs/i18n 时 t(\"welcome\") 返回什么？",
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
    "question": "const heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n\n在 Nuxt 中的主要好处是什么？",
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
    "question": "// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n\n服务器运行时如何读取该密钥？",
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
    "question": "const { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n\n检查 error.value 有什么作用？",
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
    "question": "<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n\n在这个 Nuxt 表单中，.prevent 做什么？",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n\nuseRuntimeConfig().public.apiBase 返回什么？",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n\n这个模块何时加载？",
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
    "question": "// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n\n为什么要继承 .nuxt/tsconfig.json？",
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
    "question": "<DevOnly>\n  <DebugPanel />\n</DevOnly>\n\n生产构建时会发生什么？",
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
  }
];
