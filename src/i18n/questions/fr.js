// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quelle définition décrit le mieux Nuxt dans l'écosystème Vue ?",
    "options": [
      "Un méta-framework qui ajoute des conventions, le SSR et un moteur serveur par-dessus Vue",
      "Un framework utilitaire CSS pour styliser les applications Vue",
      "Une bibliothèque de gestion d'état similaire à Vuex",
      "Un outil de build qui ne produit que des fichiers HTML statiques"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt est un méta-framework opinionné construit sur Vue qui fournit le routage basé sur les fichiers, le rendu côté serveur, l'auto-import et le moteur serveur Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Dans un projet Nuxt 4 par défaut, dans quel répertoire se trouvent les composants de pages ?",
    "options": [
      "pages/",
      "app/pages/",
      "src/pages/",
      "app/views/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 utilise app/ comme répertoire source par défaut, les pages sont donc placées dans app/pages/ et mappées automatiquement vers les routes.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Quel fichier sert à configurer une application Nuxt au moment du build ?",
    "options": [
      "vite.config.ts",
      "app.vue",
      "nuxt.config.ts",
      "package.json"
    ],
    "correctIndex": 2,
    "explanation": "nuxt.config.ts (ou .js/.mjs) est le fichier de configuration principal lu par Nuxt au build et en développement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quelle section de runtimeConfig est exposée au navigateur ?",
    "options": [
      "private",
      "secret",
      "client",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs sous runtimeConfig.public sont sérialisées dans le payload client ; les valeurs privées de niveau supérieur restent réservées au serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quelle variable d'environnement surcharge runtimeConfig.public.apiBase à l'exécution ?",
    "options": [
      "NUXT_PUBLIC_API_BASE",
      "NUXT_API_BASE",
      "PUBLIC_API_BASE",
      "VITE_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt mappe les variables d'environnement préfixées par NUXT_ vers les clés de runtimeConfig ; les clés publiques utilisent NUXT_PUBLIC_ suivi du chemin en camelCase majuscules.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que fait Nuxt des composables placés dans app/composables/ ?",
    "options": [
      "Il les regroupe en routes serveur distinctes",
      "Il les importe automatiquement pour qu'ils puissent être utilisés sans import explicite",
      "Il les convertit en composants Vue",
      "Il exige un import manuel dans chaque composant"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt analyse app/composables/ et auto-importe ses exports dans l'application, de sorte qu'ils peuvent être appelés directement dans les composants et les pages.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quelle commande génère les déclarations de types .nuxt et le tsconfig.json d'un projet Nuxt ?",
    "options": [
      "nuxi build",
      "nuxi generate",
      "nuxi prepare",
      "nuxi dev"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare crée le répertoire .nuxt avec les types générés et un tsconfig.json, ce qui active la prise en charge de TypeScript dans l'éditeur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quel est le comportement du composant DevOnly dans Nuxt ?",
    "options": [
      "Il masque ses enfants aux moteurs de recherche",
      "Il rend les enfants uniquement sur le serveur",
      "Il ajoute une bannière de développement à la page",
      "Il rend ses enfants uniquement en développement et les supprime dans les builds de production"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly enveloppe le contenu qui ne doit apparaître qu'en développement ; ce contenu est supprimé des builds de production.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quel mode de rendu génère le HTML complet de chaque page sur le serveur au moment de la requête ?",
    "options": [
      "Le rendu côté serveur (SSR)",
      "Le rendu côté client (SPA)",
      "La génération de sites statiques",
      "La régénération statique incrémentale"
    ],
    "correctIndex": 0,
    "explanation": "En SSR, Nuxt rend la page en HTML à chaque requête via Nitro, puis l'hydrate dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "En mode SSR Nuxt, quand le HTML initial d'une page est-il produit ?",
    "options": [
      "Uniquement dans le navigateur après le chargement du JavaScript",
      "Sur le serveur pour chaque requête entrante",
      "Une seule fois au build pour toutes les pages",
      "Uniquement lorsqu'un utilisateur navigue côté client"
    ],
    "correctIndex": 1,
    "explanation": "Le SSR produit le HTML sur le serveur pour chaque requête, ce qui améliore le premier affichage et le SEO avant que le client prenne le relais.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Que signifie l'hydratation dans une application Nuxt ?",
    "options": [
      "Le rendu du HTML sur le serveur",
      "La compression des assets avant déploiement",
      "Vue rend le HTML rendu côté serveur interactif dans le navigateur",
      "La mise en cache des réponses API sur le serveur"
    ],
    "correctIndex": 2,
    "explanation": "Après la livraison du HTML par le SSR, Vue hydrate le DOM côté client en liant les gestionnaires d'événements et l'état réactif sans recréer le balisage.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Comment configurer une application Nuxt pour qu'elle fonctionne comme une SPA purement côté client ?",
    "options": [
      "Définir ssr: true dans nuxt.config.ts",
      "Ajouter une page spa.vue",
      "Définir target: spa dans nuxt.config.ts",
      "Définir ssr: false dans nuxt.config.ts"
    ],
    "correctIndex": 3,
    "explanation": "Définir ssr: false désactive le rendu côté serveur : Nuxt sert une seule coque HTML et rend tout dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quelle commande Nuxt pré-rend les pages en fichiers HTML statiques ?",
    "options": [
      "nuxi generate",
      "nuxi build",
      "nuxi dev",
      "nuxi prepare"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate builde l'application et pré-rend les routes en fichiers statiques servis depuis n'importe quel hébergeur statique.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Quel rôle Nitro joue-t-il dans une application Nuxt ?",
    "options": [
      "C'est le préprocesseur CSS",
      "C'est le moteur serveur qui gère les routes serveur et la sortie de déploiement",
      "C'est le routeur côté client",
      "C'est le scanner d'auto-import des composants"
    ],
    "correctIndex": 1,
    "explanation": "Nitro est le moteur serveur de Nuxt : il alimente les routes server/api, gère le SSR et produit un build serveur de production portable.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Dans quel répertoire créer les fichiers qui définissent les endpoints API ?",
    "options": [
      "app/api/",
      "app/pages/api/",
      "server/api/",
      "public/api/"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers de server/api/ sont transformés en endpoints API par Nitro ; par exemple server/api/hello.ts est servi à /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "À quelle URL app/pages/index.vue correspond-il ?",
    "options": [
      "/index",
      "/home",
      "/app",
      "/"
    ],
    "correctIndex": 3,
    "explanation": "Le routage basé sur les fichiers de Nuxt mappe index.vue vers le chemin racine de son répertoire, soit / pour la racine des pages.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Où sont stockés par défaut les composants de layout Nuxt ?",
    "options": [
      "app/layouts/",
      "app/components/layouts/",
      "layouts/",
      "app/pages/layouts/"
    ],
    "correctIndex": 0,
    "explanation": "Les layouts vivent dans app/layouts/ et sont référencés depuis les pages via les options layout de definePageMeta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Comment Nuxt traite-t-il les composants à fichier unique Vue placés dans app/components/ ?",
    "options": [
      "Il les traite comme des routes serveur",
      "Il les auto-importe pour qu'ils puissent être utilisés par nom de fichier sans import manuel",
      "Il les ignore sauf s'ils sont enregistrés manuellement",
      "Il les convertit en pages"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt analyse app/components/ et auto-importe chaque composant, permettant de l'utiliser directement dans les templates par son nom de fichier.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Lequel des composables Nuxt suivants fournit un état partagé compatible avec le SSR ?",
    "options": [
      "useRef",
      "useStore",
      "useState",
      "useReactive"
    ],
    "correctIndex": 2,
    "explanation": "useState crée un état réactif partagé entre le serveur et le client et sérialisé dans le payload pour éviter les désynchronisations d'hydratation.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "composables"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Dans quel répertoire placer les plugins Nuxt pour qu'ils s'exécutent avant le montage de l'application ?",
    "options": [
      "app/utils/",
      "server/plugins/",
      "plugins/",
      "app/plugins/"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins client et partagés de app/plugins/ sont chargés automatiquement avant la création de l'application Vue ; les plugins réservés au serveur vont dans server/plugins/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Où Nuxt cherche-t-il les modules locaux d'un projet ?",
    "options": [
      "modules/",
      "app/modules/",
      "server/modules/",
      "node_modules/"
    ],
    "correctIndex": 0,
    "explanation": "Les modules Nuxt locaux sont placés dans le répertoire modules/ et chargés automatiquement au démarrage de Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel répertoire contient les middlewares de route nommés dans Nuxt ?",
    "options": [
      "app/plugins/",
      "app/middleware/",
      "server/middleware/",
      "app/router/"
    ],
    "correctIndex": 1,
    "explanation": "Les middlewares de route nommés vivent dans app/middleware/ et peuvent être sélectionnés avec definePageMeta ; les middlewares serveur vont dans server/middleware/.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quel composable crée une erreur que Nuxt traite avec la page d'erreur plein écran ?",
    "options": [
      "useError",
      "throwError",
      "createError",
      "defineError"
    ],
    "correctIndex": 2,
    "explanation": "createError construit un objet d'erreur avec statusCode et statusMessage que Nuxt rend via sa couche de gestion d'erreurs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quel fichier permet de personnaliser la page d'erreur globale de l'application dans Nuxt 4 ?",
    "options": [
      "error.vue à la racine du projet",
      "app/pages/error.vue",
      "app/layouts/error.vue",
      "app/error.vue"
    ],
    "correctIndex": 3,
    "explanation": "Placer app/error.vue remplace la page d'erreur par défaut de Nuxt pour les erreurs client comme serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quel nom de fichier définit la route /users/:id dans Nuxt ?",
    "options": [
      "users/[id].vue",
      "users/:id.vue",
      "users/id.vue",
      "users/{id}.vue"
    ],
    "correctIndex": 0,
    "explanation": "Les crochets désignent les paramètres de route dynamiques : app/pages/users/[id].vue correspond à /users/123 et expose le paramètre id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quel composable Nuxt récupère les données sur le serveur et sérialise le résultat dans le payload ?",
    "options": [
      "useState",
      "useAsyncData",
      "useFetchCache",
      "useRoute"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData exécute une fonction asynchrone, déduplique les requêtes et transfère les données résolues au client via le payload Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "useFetch est en interne un wrapper autour de quoi ?",
    "options": [
      "useState et window.fetch",
      "useRoute et axios",
      "useAsyncData et l'utilitaire $fetch",
      "defineEventHandler et readBody"
    ],
    "correctIndex": 2,
    "explanation": "useFetch appelle useAsyncData avec $fetch en coulisses, offrant une récupération de données compatible avec le SSR avec gestion réactive de l'URL et de la clé.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel problème useState résout-il par rapport à un simple ref Vue dans une application Nuxt ?",
    "options": [
      "Il fait persister l'état dans localStorage automatiquement",
      "Il transforme l'état en propriété computed",
      "Il désactive l'hydratation pour cet état",
      "Il partage l'état entre serveur et client via le payload et évite une double initialisation"
    ],
    "correctIndex": 3,
    "explanation": "useState utilise une clé unique pour conserver une instance d'état par requête et la sérialise afin que le client s'hydrate avec des valeurs identiques.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quel composable Nuxt est recommandé pour un état réactif global simple ?",
    "options": [
      "useState",
      "useAsyncData",
      "useRuntimeConfig",
      "useHead"
    ],
    "correctIndex": 0,
    "explanation": "useState est la solution intégrée compatible avec le SSR pour un état global léger partagé entre composants.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Quelle fonction définit un gestionnaire d'événements Nitro pour une route API ?",
    "options": [
      "defineNuxtRouteMiddleware",
      "defineEventHandler",
      "definePageMeta",
      "defineNuxtComponent"
    ],
    "correctIndex": 1,
    "explanation": "defineEventHandler de Nitro et h3 enveloppe une fonction qui reçoit l'événement et renvoie la réponse d'une route serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quel utilitaire lit et parse le corps JSON d'une requête POST dans un gestionnaire Nitro ?",
    "options": [
      "getBody(event)",
      "parseRequest(event)",
      "readBody(event)",
      "useBody(event)"
    ],
    "correctIndex": 2,
    "explanation": "Nitro et h3 fournissent readBody(event) pour parser le corps d'une requête entrante, couramment utilisé pour les gestionnaires POST et PUT.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quelle option de useFetch empêche la requête de se lancer automatiquement pendant le setup ?",
    "options": [
      "lazy: false",
      "server: true",
      "watch: true",
      "immediate: false"
    ],
    "correctIndex": 3,
    "explanation": "Définir immediate: false retarde l'exécution jusqu'à l'appel de refresh() ou execute(), ce qui est utile pour les requêtes différées ou pilotées par un formulaire.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quelle option de useFetch indique à Nuxt de relancer la requête quand une dépendance réactive change ?",
    "options": [
      "watch",
      "immediate",
      "lazy",
      "dedupe"
    ],
    "correctIndex": 0,
    "explanation": "L'option watch accepte des sources réactives qui déclenchent un nouveau fetch à chaque changement de valeur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Quel composable Nuxt définit le titre du document et la meta description de manière type-safe ?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useMeta",
      "useDocument"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta mappe les champs SEO tels que title et description vers les balises HTML correctes avec une sécurité de type complète.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Quelle commande ouvre Nuxt DevTools pour un projet ?",
    "options": [
      "nuxi inspect",
      "nuxi dev --devtools",
      "nuxi devtools",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "La commande nuxi devtools ouvre l'interface Nuxt DevTools, et DevTools peut aussi être activé depuis nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quel répertoire contient la sortie du serveur de production après nuxi build ?",
    "options": [
      ".nuxt",
      "dist",
      "build",
      ".output"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build produit un bundle serveur Nitro dans .output, déployable sur Node, serverless ou des plateformes edge.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quel test runner est recommandé par défaut pour tester les composables et composants Nuxt en unitaire ?",
    "options": [
      "Vitest",
      "Jest",
      "Mocha",
      "Karma"
    ],
    "correctIndex": 0,
    "explanation": "Le guide de test Nuxt recommande Vitest avec @nuxt/test-utils pour des tests unitaires et de composants rapides.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Quel composant fourni par Nuxt Image rend une image optimisée et responsive ?",
    "options": [
      "NuxtPicture",
      "NuxtImg",
      "img",
      "Image"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt Image fournit NuxtImg pour les images uniques optimisées et NuxtPicture pour les éléments picture responsive.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quel module Nuxt peut auto-héberger et optimiser les polices Google ?",
    "options": [
      "@nuxt/image",
      "@nuxt/icons",
      "@nuxt/fonts",
      "@nuxt/meta"
    ],
    "correctIndex": 2,
    "explanation": "Le module @nuxt/fonts télécharge et auto-héberge les polices, en injectant automatiquement des règles font-face optimisées.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Où placer les fichiers CSS globaux pour que Nuxt les inclue via nuxt.config ?",
    "options": [
      "server/assets/",
      "public/css/",
      "static/css/",
      "app/assets/css/"
    ],
    "correctIndex": 3,
    "explanation": "Une convention courante est app/assets/css/ pour les feuilles de style globales, référencées via le tableau css dans nuxt.config.ts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Quel module est couramment utilisé pour ajouter l'internationalisation à une application Nuxt ?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxtjs/auth",
      "@nuxtjs/sitemap",
      "@nuxtjs/robots"
    ],
    "correctIndex": 0,
    "explanation": "Le module @nuxtjs/i18n fournit la détection de locale, les routes traduites et des fichiers de messages chargés paresseusement pour les applications Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Quelle technique réduit le JavaScript livré en différant du travail pendant l'hydratation ?",
    "options": [
      "Désactiver tous les auto-imports",
      "Différer l'hydratation des composants non critiques jusqu'à leur besoin",
      "Supprimer entièrement le SSR",
      "Inliner chaque appel API dans la page"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt prend en charge des stratégies d'hydratation paresseuse pour que les composants lourds ne s'hydratent que lorsqu'ils sont visibles ou que le navigateur est inactif, ce qui améliore les performances de chargement.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "hydration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Nuxt aide à garder les secrets uniquement sur le serveur ?",
    "options": [
      "runtimeConfig.public",
      "app.vue",
      "Les valeurs runtimeConfig privées sans la clé public",
      "ClientOnly"
    ],
    "correctIndex": 2,
    "explanation": "Les clés runtimeConfig de niveau supérieur sont réservées au serveur ; seules les valeurs placées sous public sont exposées au bundle client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Que fait server: false dans useAsyncData ?",
    "options": [
      "Il force la mise en cache permanente des données",
      "Il désactive entièrement le composable",
      "Il fait exécuter la requête deux fois sur le serveur",
      "Il saute la récupération de données pendant le rendu côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "Avec server: false, le fetch ne se fait que côté client, les données ne sont donc pas présentes dans le HTML rendu par le serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quel composable lit runtimeConfig dans un composant ?",
    "options": [
      "useRuntimeConfig",
      "useConfig",
      "useEnv",
      "useAppConfig"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig renvoie la configuration runtime fusionnée, y compris les valeurs publiques disponibles côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Dans quel répertoire de premier niveau vit le code serveur Nitro dans un projet Nuxt ?",
    "options": [
      "app/server/",
      "server/",
      "src/server/",
      "nitro/"
    ],
    "correctIndex": 1,
    "explanation": "Le répertoire server/ contient les routes API, les middlewares serveur et les plugins Nitro, tous gérés par le moteur serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nitro"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quelle option de nuxt.config.ts enregistre une feuille de style globale pour toute l'application ?",
    "options": [
      "styles: []",
      "assets: []",
      "css: []",
      "head: []"
    ],
    "correctIndex": 2,
    "explanation": "L'option css accepte un tableau de chemins de fichiers que Nuxt inclut globalement dans chaque page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "css"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Comment appliquer un middleware nommé auth à une page ?",
    "options": [
      "defineNuxtConfig({ middleware: \"auth\" })",
      "Ajouter un composant Middleware avec une prop name",
      "Placer un fichier auth.vue dans app/pages/",
      "definePageMeta({ middleware: \"auth\" })"
    ],
    "correctIndex": 3,
    "explanation": "definePageMeta enregistre un middleware nommé pour une page, et Nuxt l'exécute avant la fin de la navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Qu'est-ce que l'extraction du payload dans Nuxt ?",
    "options": [
      "Sérialiser les données et l'état côté serveur dans le HTML pour que le client s'hydrate sans nouveau fetch",
      "Extraire le CSS dans des fichiers séparés",
      "Supprimer les routes serveur inutilisées au build",
      "Découper le JavaScript en plus petits chunks"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt intègre le payload dans le HTML rendu afin que les données récupérées sur le serveur soient disponibles pendant l'hydratation côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quelle situation provoque couramment une erreur d'hydratation (mismatch) dans Nuxt ?",
    "options": [
      "Utiliser useFetch sur le serveur",
      "Rendre un balisage différent sur le serveur et le client, par exemple utiliser une valeur aléatoire pendant le rendu",
      "Définir un layout",
      "Définir un titre de page avec useSeoMeta"
    ],
    "correctIndex": 1,
    "explanation": "Les mismatches d'hydratation surviennent quand la sortie serveur et client diffèrent ; utilisez ClientOnly ou des valeurs déterministes pour les API propres au navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n```\n\nQuel est le résultat du build de cette application ?",
    "options": [
      "Chaque page est pré-rendue au moment du build",
      "Le serveur rend le HTML à chaque requête",
      "L'application est rendue entièrement dans le navigateur comme une SPA",
      "Nuxt échoue au build car ssr doit être une chaîne"
    ],
    "correctIndex": 2,
    "explanation": "ssr: false bascule Nuxt en mode SPA, produisant une seule coque HTML avec rendu côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "nuxt-config"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n```\n\nQuelle valeur est accessible dans le navigateur ?",
    "options": [
      "apiSecret uniquement",
      "apiBase et apiSecret",
      "Aucune des deux valeurs",
      "apiBase uniquement"
    ],
    "correctIndex": 3,
    "explanation": "Seules les clés sous runtimeConfig.public sont exposées au client ; apiSecret reste réservé au serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "```\n# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nQue renvoie useRuntimeConfig().public.apiBase à l'exécution ?",
    "options": [
      "https://api.example.com",
      "/api",
      "undefined",
      "NUXT_PUBLIC_API_BASE"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE surcharge runtimeConfig.public.apiBase à l'exécution, la valeur d'environnement l'emporte donc.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "```\n// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n```\n\nPourquoi cela fonctionne-t-il sans import ?",
    "options": [
      "Il les regroupe en routes serveur distinctes",
      "Nuxt auto-importe les exports de app/composables/",
      "Il les convertit en composants Vue",
      "Il exige un import manuel dans chaque composant"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt analyse app/composables/ et enregistre ses exports pour l'auto-import dans toute l'application.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "```\n// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n```\n\nQuel est l'intérêt d'étendre .nuxt/tsconfig.json ?",
    "options": [
      "Désactiver la vérification TypeScript",
      "Charger les modules CSS de Nuxt",
      "Hériter des chemins et types générés par Nuxt",
      "Configurer les règles de route SSR"
    ],
    "correctIndex": 2,
    "explanation": "Le .nuxt/tsconfig.json généré contient les types d'auto-import et les alias, que les projets étendent pour une inférence de types correcte.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "```\n<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n```\n\nQue se passe-t-il dans un build de production ?",
    "options": [
      "Il est rendu uniquement sur le serveur",
      "Il provoque une erreur de build",
      "Il devient un composant ClientOnly",
      "Le contenu du panneau de débogage n'est pas rendu"
    ],
    "correctIndex": 3,
    "explanation": "Les enfants de DevOnly sont supprimés des builds de production, le contenu de débogage n'apparaît donc jamais.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n```\n\nQuelle URL sert ce gestionnaire ?",
    "options": [
      "/api/hello",
      "/hello",
      "/server/api/hello",
      "/api/hello.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nitro mappe server/api/hello.ts vers l'endpoint /api/hello et sérialise l'objet renvoyé en JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "```\nconst { data, pending } = await useFetch(\"/api/items\")\n```\n\nQu'indique pending dans Nuxt ?",
    "options": [
      "Si le composant est hydraté",
      "Si la requête fetch est actuellement en cours",
      "Si la page est en production",
      "Si les données ont été mises en cache"
    ],
    "correctIndex": 1,
    "explanation": "useFetch renvoie pending pour refléter l'état en cours de la requête pendant sa résolution.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n```\n\nQue change lazy: true ?",
    "options": [
      "Les données ne sont jamais récupérées sur le serveur",
      "La requête est mise en cache définitivement",
      "La navigation n'est pas bloquée pendant le chargement des données",
      "La clé est ignorée"
    ],
    "correctIndex": 2,
    "explanation": "Avec lazy: true, la fonction asynchrone se résout après la navigation, les données peuvent donc être null initialement et doivent être gérées dans le template.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "```\nconst user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n```\n\nQuelle affirmation est vraie ?",
    "options": [
      "L'état est réinitialisé à chaque navigation",
      "L'état est stocké dans localStorage",
      "L'état n'est disponible que sur le serveur",
      "L'état est partagé entre les composants et sérialisé vers le client"
    ],
    "correctIndex": 3,
    "explanation": "useState conserve une seule instance compatible avec le SSR par requête, clé \"user\", et la transfère via le payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n```\n\nQue se passe-t-il quand un utilisateur non authentifié navigue ?",
    "options": [
      "Il est redirigé vers /login",
      "Une page d'erreur s'affiche",
      "La navigation se poursuit normalement",
      "Le middleware est sauté sur le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer navigateTo depuis un middleware de route redirige la navigation vers le chemin donné.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "```\n// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n```\n\nQuelles sont les deux fonctionnalités configurées ?",
    "options": [
      "Un plugin et un composant",
      "Un middleware nommé et un layout",
      "Une route serveur et un store",
      "Une balise head et un fichier CSS"
    ],
    "correctIndex": 1,
    "explanation": "definePageMeta déclare les options au niveau page telles que middleware et layout pour cette route.",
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
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n```\n\nQue affiche la visite de /users/42 ?",
    "options": [
      "[id]",
      "undefined",
      "42",
      "/users/42"
    ],
    "correctIndex": 2,
    "explanation": "Le segment dynamique [id] est exposé comme route.params.id, la valeur affichée est donc la chaîne \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\" })\n```\n\nQuel est le résultat dans Nuxt ?",
    "options": [
      "L'application ignore silencieusement l'erreur",
      "Un avertissement est journalisé mais la page se rend quand même",
      "Nuxt redirige vers la page d'accueil",
      "Nuxt rend la page d'erreur avec un statut 404"
    ],
    "correctIndex": 3,
    "explanation": "createError produit un objet d'erreur que Nuxt traite en rendant la page d'erreur avec le code de statut donné.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n```\n\nQue produit ceci ?",
    "options": [
      "Une balise title et une balise meta description",
      "Une nouvelle route",
      "Une réponse API serveur",
      "Un composant layout"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta mappe ses clés vers les balises head correspondantes pour le SEO.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n```\n\nL'envoi d'un POST { \"ok\": true } renvoie quoi ?",
    "options": [
      "Une réponse vide",
      "{ \"ok\": true } en JSON",
      "Une erreur 405",
      "Les en-têtes bruts de la requête"
    ],
    "correctIndex": 1,
    "explanation": "Le suffixe .post.ts limite la méthode à POST, readBody parse le corps JSON, et le renvoyer l'envoie en JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n```\n\nQu'est-ce qui est exposé aux appelants ?",
    "options": [
      "undefined car les secrets sont masqués",
      "La configuration publique uniquement",
      "La valeur privée apiSecret du serveur",
      "Une erreur car useRuntimeConfig est réservé au client"
    ],
    "correctIndex": 2,
    "explanation": "Le code côté serveur peut lire les clés runtimeConfig privées ; elles sont seulement masquées au bundle client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nitro"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n```\n\nQue fait nuxi generate avec /about ?",
    "options": [
      "Il saute entièrement /about",
      "Il sert /about uniquement à l'exécution",
      "Il redirige /about vers /",
      "Il pré-rend /about en fichier HTML statique"
    ],
    "correctIndex": 3,
    "explanation": "Les routes de prerender listées dans la config Nitro sont générées en HTML statique pendant nuxi generate.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n```\n\nQuel est l'effet pour les pages /admin ?",
    "options": [
      "Elles sont rendues uniquement côté client",
      "Elles sont entièrement statiques",
      "Elles sont rendues deux fois côté serveur",
      "Elles renvoient 404"
    ],
    "correctIndex": 0,
    "explanation": "Les règles de route du rendu hybride permettent de désactiver le SSR pour les chemins correspondants, produisant une coque SPA pour ces routes.",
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
    "question": "```\n<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n```\n\nPourquoi utiliser ClientOnly ici ?",
    "options": [
      "Pour pré-rendre la div au build",
      "Pour éviter de rendre des valeurs propres au navigateur sur le serveur",
      "Pour mettre le composant en cache",
      "Pour en faire un composant serveur"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly saute le rendu côté serveur de son contenu, évitant les mismatches pour les valeurs qui n'existent que dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "```\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n```\n\nQue se passe-t-il pour /blocked ?",
    "options": [
      "L'utilisateur est redirigé vers l'accueil",
      "Une erreur 500 est levée",
      "La navigation est interrompue et l'utilisateur reste sur la page actuelle",
      "La route se rend normalement"
    ],
    "correctIndex": 2,
    "explanation": "abortNavigation arrête la navigation en cours sans rediriger vers une autre route.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "```\n// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n```\n\nComment les composants accèdent-ils à greet ?",
    "options": [
      "useState(\"greet\")",
      "useRuntimeConfig().greet",
      "useRoute().greet",
      "useNuxtApp().$greet()"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs fournies par un plugin sont disponibles sur l'instance de l'application Nuxt, via useNuxtApp().$greet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "auto-imports"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtPage />\n</template>\n```\n\nQu'est-ce qui est requis pour que les pages se rendent ?",
    "options": [
      "app.vue doit contenir NuxtPage pour afficher les routes correspondantes",
      "Un répertoire layouts/ doit exister",
      "Le SSR doit être désactivé",
      "Une route serveur doit être définie"
    ],
    "correctIndex": 0,
    "explanation": "NuxtPage est le composant qui rend la page actuellement correspondante ; sans lui, les pages n'apparaissent pas.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nQue fait NuxtLayout ?",
    "options": [
      "Il enregistre une route serveur",
      "Il enveloppe la page dans le layout sélectionné",
      "Il désactive l'hydratation",
      "Il crée un nouveau middleware"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout rend le layout actif autour du contenu de son slot, permettant une structure de page partagée.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nQuand cela s'exécute-t-il ?",
    "options": [
      "Uniquement dans le navigateur",
      "Uniquement pendant le build",
      "À chaque requête serveur avant le traitement par les routes",
      "Uniquement pour les fichiers statiques"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware serveur dans server/middleware/ s'exécute à chaque requête entrante avant le gestionnaire de route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "nitro"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n```\n\nQue se passe-t-il ?",
    "options": [
      "Les deux requêtes s'exécutent indépendamment",
      "Une erreur de clé en double est levée",
      "Le second appel renvoie null",
      "Le second appel réutilise le résultat du premier grâce à la clé partagée"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData déduplique par clé, le second appel avec la même clé renvoie donc le résultat mis en cache du premier.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "```\nconst id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n```\n\nQue fait le changement de id à 2 ?",
    "options": [
      "Il relance le fetch vers /api/items/2",
      "Il conserve les données de /api/items/1",
      "Il provoque une erreur d'hydratation",
      "Il navigue vers une nouvelle page"
    ],
    "correctIndex": 0,
    "explanation": "L'option watch fait relancer useFetch à chaque changement de id, mettant à jour les données avec la nouvelle réponse.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n```\n\nQuel est l'effet ?",
    "options": [
      "Tailwind CSS est installé globalement sur la machine",
      "Nuxt charge le module Tailwind au démarrage",
      "Une nouvelle route API est créée",
      "Le SSR est désactivé"
    ],
    "correctIndex": 1,
    "explanation": "Le tableau modules enregistre les modules Nuxt qui étendent l'application avec configuration, plugins et composants.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "```\nexport default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n```\n\nQue renvoie ce gestionnaire ?",
    "options": [
      "Le corps de la requête",
      "Le code de statut de la réponse",
      "La valeur de l'en-tête de requête x-token",
      "L'objet d'en-têtes complet"
    ],
    "correctIndex": 2,
    "explanation": "getHeader lit un seul en-tête de requête depuis l'événement entrant ; un en-tête manquant renvoie undefined.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n```\n\nÀ quoi sert error ?",
    "options": [
      "C'est l'objet de la route actuelle",
      "C'est la configuration Nuxt",
      "C'est runtimeConfig",
      "Il expose statusCode et message de l'erreur traitée"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt passe l'objet d'erreur à app/error.vue pour que vous puissiez afficher codes de statut et messages.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "npx nuxi generate\n\nQuelle affirmation sur cette commande est correcte ?",
    "options": [
      "Elle builde l'application et pré-rend les routes en fichiers statiques",
      "Elle démarre uniquement un serveur de développement",
      "Elle génère uniquement les types TypeScript",
      "Elle déploie automatiquement sur Netlify"
    ],
    "correctIndex": 0,
    "explanation": "nuxi generate effectue un build de production suivi du pré-rendu statique des routes dans .output/public.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nQu'est-ce que cela active ?",
    "options": [
      "Le rendu côté serveur uniquement",
      "Nuxt DevTools en développement",
      "Les tests automatiques",
      "La génération statique"
    ],
    "correctIndex": 1,
    "explanation": "L'option devtools active Nuxt DevTools, qui fournit l'inspection de composants et le débogage.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "```\n// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n```\n\nPour quel test runner cet helper est-il conçu ?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt test-utils fournit des helpers qui fonctionnent avec Vitest pour les tests unitaires et de bout en bout.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n```\n\nQuel module fournit ce composant ?",
    "options": [
      "@nuxt/fonts",
      "@nuxt/icon",
      "@nuxt/assets",
      "@nuxt/image"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image fournit NuxtImg pour optimiser et redimensionner les images à la volée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nQue fait cette commande ?",
    "options": [
      "Elle exécute vue-tsc sur le projet TypeScript généré par Nuxt",
      "Elle formate uniquement le code",
      "Elle builde du HTML statique",
      "Elle démarre le serveur de dev"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck lance la vérification de types à l'aide du .nuxt/tsconfig.json généré.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n```\n\nQuel est l'effet ?",
    "options": [
      "Le gestionnaire s'exécute à chaque requête sans cache",
      "La réponse est mise en cache jusqu'à 60 secondes par Nitro",
      "La réponse est mise en cache uniquement dans le navigateur",
      "Il lève une erreur car le cache nécessite un module"
    ],
    "correctIndex": 1,
    "explanation": "defineCachedEventHandler stocke le résultat du gestionnaire dans le cache Nitro pendant maxAge secondes, réduisant les calculs répétés.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n```\n\nSi runtimeConfig.public.apiBase vaut /api par défaut, que se passe-t-il en dev ?",
    "options": [
      "Il reste /api car les valeurs par défaut l'emportent",
      "Il devient undefined",
      "Il se résout en /dev-api depuis le fichier .env",
      "Nuxt ignore les fichiers .env"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt charge les fichiers .env dans process.env, et les variables préfixées NUXT_ surchargent les valeurs par défaut de runtimeConfig.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n```\n\nComment la page d'accueil est-elle rendue ?",
    "options": [
      "Uniquement côté client",
      "Rendue côté serveur à chaque requête",
      "Pas rendue du tout",
      "Pré-rendue au moment du build"
    ],
    "correctIndex": 3,
    "explanation": "La règle de route prerender génère la page d'accueil en HTML statique au moment du build.",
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
    "question": "```\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n```\n\nPendant le SSR, où ces données sont-elles récupérées ?",
    "options": [
      "Sur le serveur et injectées dans le payload",
      "Uniquement dans le navigateur après l'hydratation",
      "Uniquement au moment du build",
      "Depuis localStorage"
    ],
    "correctIndex": 0,
    "explanation": "useFetch s'exécute sur le serveur pendant le SSR et sérialise son résultat afin que le client s'hydrate sans requête en double.",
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
    "question": "```\n// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n```\n\nOù les données sont-elles disponibles immédiatement après l'hydratation ?",
    "options": [
      "Uniquement après un nouveau fetch côté client",
      "Depuis le payload Nuxt intégré au HTML",
      "Depuis localStorage",
      "Elles sont toujours undefined"
    ],
    "correctIndex": 1,
    "explanation": "useAsyncData sérialise son résultat dans le payload afin que le client puisse le réutiliser sans nouveau fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "npx nuxi build\n\nQuel répertoire contient la sortie serveur Nitro déployable ?",
    "options": [
      ".nuxt",
      "dist",
      ".output",
      ".next"
    ],
    "correctIndex": 2,
    "explanation": "Le bundle du serveur de production est écrit dans .output et déployable sur Node ou des plateformes serverless.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n```\n\nQuelle affirmation sur les conventions Nuxt est vraie ?",
    "options": [
      "Il n'y a pas de répertoire source par défaut",
      "Tout le code doit vivre à la racine du projet",
      "srcDir n'affecte que les fichiers CSS",
      "Les pages vivent par défaut sous srcDir/pages"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 4 définit srcDir à app/ par défaut, pages, composants et composables sont donc résolus par rapport à app/.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "app/\n  components/\n  composables/\n  pages/\nserver/\n  api/\n\nQuel chemin contient un endpoint API Nitro ?",
    "options": [
      "server/api/",
      "app/components/",
      "app/pages/",
      "app/composables/"
    ],
    "correctIndex": 0,
    "explanation": "Les endpoints API sont définis sous server/api/, tandis que app/ contient le code d'application client et partagé.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "server-routes"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n```\n\nQuel module lit cette configuration ?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/i18n",
      "@nuxt/test-utils",
      "@nuxt/fonts"
    ],
    "correctIndex": 1,
    "explanation": "La clé de configuration i18n appartient à @nuxtjs/i18n, qui ajoute le routage par locale et la prise en charge des traductions.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "nuxt-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n```\n\nPourquoi databaseUrl n'est-elle pas exposée au client ?",
    "options": [
      "Sa valeur par défaut est vide",
      "C'est une chaîne",
      "Elle se trouve hors de runtimeConfig.public",
      "Elle nécessite un plugin"
    ],
    "correctIndex": 2,
    "explanation": "Seules les valeurs de runtimeConfig.public sont sérialisées vers le navigateur ; les clés de niveau supérieur restent réservées au serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "```\n<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n```\n\nQue fait le préfixe Lazy dans Nuxt ?",
    "options": [
      "Il fait du composant une route serveur",
      "Il désactive l'auto-import pour lui",
      "Il le rend uniquement côté serveur",
      "Il diffère le chargement du composant jusqu'à son besoin"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt auto-importe les composants préfixés Lazy comme composants asynchrones, en découpant leur code en morceaux séparés chargés à la demande jusqu'au rendu.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "```\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nQuel est l'effet ?",
    "options": [
      "main.css est inclus globalement dans l'application",
      "Cela crée une nouvelle page",
      "Cela active le SSR",
      "Cela enregistre un plugin"
    ],
    "correctIndex": 0,
    "explanation": "L'option css ajoute des feuilles de style au bundle global appliqué à toutes les pages.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n```\n\nComment lire ceci dans un composant ?",
    "options": [
      "useRuntimeConfig().theme.primary",
      "useAppConfig().theme.primary",
      "useState(\"theme\")",
      "useRoute().theme"
    ],
    "correctIndex": 1,
    "explanation": "useAppConfig expose la config d'application réactive définie dans app.config.ts, distincte de runtimeConfig basée sur l'environnement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "nuxt-config"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "```\n// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n```\n\nOù ce code s'exécute-t-il ?",
    "options": [
      "Dans le navigateur après l'hydratation",
      "Uniquement pendant la génération statique",
      "Dans le serveur Nitro pendant le rendu",
      "Dans le routeur Vue"
    ],
    "correctIndex": 2,
    "explanation": "Les plugins Nitro s'exécutent dans le moteur serveur et peuvent s'accrocher à des événements du cycle de vie serveur tels que render:response.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nQue renvoie une requête GET /api/items/7 ?",
    "options": [
      "undefined",
      "Le corps complet de la requête",
      "Un statut 404",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "getRouterParam lit le segment dynamique de la route, et .get.ts limite le gestionnaire aux requêtes GET.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel fichier est le composant Vue racine rendu par Nuxt 4 par défaut ?",
    "options": [
      "app/app.vue",
      "app/pages/index.vue",
      "app/layouts/default.vue",
      "nuxt.config.ts"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 4 utilise app/app.vue comme composant racine ; NuxtPage en son sein rend la page correspondante.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Où le réglage compatibilityDate est-il déclaré dans un projet Nuxt ?",
    "options": [
      "package.json",
      "nuxt.config.ts",
      "app/nuxt.ts",
      "server/config.ts"
    ],
    "correctIndex": 1,
    "explanation": "compatibilityDate est une option de premier niveau de nuxt.config.ts qui fige le comportement de Nuxt à une date choisie.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quel emplacement runtimeConfig doit contenir un secret API qu'il ne faut pas sérialiser dans le HTML ?",
    "options": [
      "runtimeConfig.public.apiSecret",
      "appConfig.apiSecret",
      "runtimeConfig.apiSecret",
      "process.env.NUXT_API_SECRET uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs runtimeConfig de niveau supérieur restent côté serveur et ne sont pas sérialisées dans le payload client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "D'où Nuxt charge-t-il un fichier .env par défaut en développement ?",
    "options": [
      "public/",
      "server/",
      ".nuxt/",
      "La racine du projet"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt charge les variables d'environnement depuis un fichier .env à la racine du projet en développement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quel module virtuel importe explicitement les helpers auto-importés de Nuxt ?",
    "options": [
      "#imports",
      "#app",
      "#build",
      "#nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt expose les composables et utilitaires auto-importés via le module virtuel #imports lorsque des imports explicites sont préférés.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel fichier généré contient les déclarations TypeScript pour les auto-imports Nuxt ?",
    "options": [
      "nuxt.config.ts",
      ".nuxt/imports.d.ts",
      "app/composables/index.ts",
      "server/tsconfig.json"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt génère .nuxt/imports.d.ts pour décrire les composables, composants et utilitaires auto-importés.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "auto-imports"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quel composant Nuxt est prévu pour les panneaux de débogage qui ne doivent pas être livrés aux utilisateurs de production ?",
    "options": [
      "ClientOnly",
      "ServerOnly",
      "DevOnly",
      "NoSSR"
    ],
    "correctIndex": 2,
    "explanation": "DevOnly rend ses enfants uniquement en développement et les supprime des builds de production.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quelle option nuxt.config configure le comportement de rendu par route ?",
    "options": [
      "serverHandlers",
      "renderModes",
      "pageMeta",
      "routeRules"
    ],
    "correctIndex": 3,
    "explanation": "routeRules mappe les patterns de routes vers des réglages de rendu, de cache et de prerendering.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Pendant une requête SSR universelle, où les composables de récupération de données Nuxt s'exécutent-ils en premier ?",
    "options": [
      "Dans le contexte de rendu serveur",
      "Uniquement dans le navigateur",
      "Uniquement dans le middleware Nitro",
      "Dans un service worker"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt exécute setup sur le serveur pour rendre le HTML initial, puis sérialise les données récupérées pour l'hydratation côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "payload-extraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Dans Nuxt, qu'est-ce qu'un mismatch d'hydratation ?",
    "options": [
      "Nitro renvoie du HTML compressé",
      "Le HTML SSR diffère du rendu initial côté client",
      "Une route n'a pas de composant",
      "Un plugin est enregistré deux fois"
    ],
    "correctIndex": 1,
    "explanation": "Un mismatch d'hydratation survient quand le rendu client diffère du HTML rendu côté serveur, ce qui peut forcer un nouveau rendu côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "En mode SPA Nuxt, que contient généralement le HTML initial ?",
    "options": [
      "Un payload de page entièrement rendu",
      "Du HTML statique pour chaque route",
      "Uniquement une coque d'application sans balisage de page pré-rendu",
      "Une page d'erreur rendue côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Avec ssr: false, Nuxt ne rend pas les pages sur le serveur, le navigateur monte donc l'application et la rend.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de prerender Nitro découvre des routes statiques supplémentaires en suivant les liens ?",
    "options": [
      "swr",
      "hydrate",
      "redirect",
      "crawlLinks"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate utilise le prerendering Nitro, et crawlLinks suit les liens internes pour découvrir les routes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Quelle convention Nitro rend les helpers de server/utils disponibles sans import dans les gestionnaires ?",
    "options": [
      "Ils sont auto-importés par Nitro",
      "Ils sont enregistrés comme composants Vue",
      "Ils sont copiés dans public/",
      "Ils deviennent des middlewares de route"
    ],
    "correctIndex": 0,
    "explanation": "Nitro analyse server/utils et auto-importe ses helpers exportés pour le code serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quel nom de fichier définit un gestionnaire API Nitro qui n'accepte que les requêtes POST ?",
    "options": [
      "server/api/items.ts",
      "server/api/items.post.ts",
      "server/api/post/items.ts",
      "app/api/items.ts"
    ],
    "correctIndex": 1,
    "explanation": "Nitro utilise des suffixes de méthode tels que .post.ts pour limiter un gestionnaire d'événements à une seule méthode HTTP.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "api-handlers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que signifie le cache SWR dans les règles de route Nitro ?",
    "options": [
      "Servir toujours uniquement du HTML frais",
      "Désactiver tout le cache pour les routes API",
      "Servir du contenu stale tout en revalidant en arrière-plan",
      "Stocker l'état dans localStorage du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Stale-while-revalidate permet à Nitro de servir rapidement du contenu en cache tout en mettant le cache à jour pour les requêtes suivantes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quel est l'objectif principal de l'extraction du payload dans Nuxt ?",
    "options": [
      "Supprimer tout le JavaScript de la page",
      "Pré-rendre chaque route au moment du build",
      "Convertir les routes API en fichiers statiques",
      "Déplacer les données nécessaires à l'hydratation dans un payload sérialisé"
    ],
    "correctIndex": 3,
    "explanation": "L'extraction du payload stocke les données récupérées dans le payload Nuxt afin que l'hydratation puisse les réutiliser au lieu de dupliquer le travail serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "ssr"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quel fichier de page correspond à l'URL /products dans le routage basé sur les fichiers de Nuxt ?",
    "options": [
      "app/pages/products/index.vue",
      "app/pages/product.vue",
      "app/pages/products/[id].vue",
      "app/views/products.vue"
    ],
    "correctIndex": 0,
    "explanation": "app/pages/products/index.vue correspond à /products, tandis qu'un fichier [id].vue serait une route enfant dynamique.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quel fichier de layout est utilisé automatiquement quand une page ne sélectionne pas de layout ?",
    "options": [
      "app/layouts/main.vue",
      "app/layouts/default.vue",
      "app/layouts/index.vue",
      "app/components/Layout.vue"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt applique app/layouts/default.vue par défaut et NuxtLayout enveloppe la page actuelle avec lui.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quel nom de composant Nuxt déduit-il de app/components/User/Card.vue ?",
    "options": [
      "Card",
      "ComponentsUserCard",
      "UserCard",
      "User/Card"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt génère les noms de composants à partir des chemins imbriqués, User et Card se combinent donc en UserCard.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quel composable Nuxt donne accès à l'instance actuelle de l'application Nuxt et aux valeurs fournies par les plugins ?",
    "options": [
      "useRuntimeConfig",
      "useAppConfig",
      "useRequestEvent",
      "useNuxtApp"
    ],
    "correctIndex": 3,
    "explanation": "useNuxtApp expose le contexte Nuxt partagé, les hooks, le payload et les injections de plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "plugins"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quel nom de fichier de plugin s'exécute uniquement dans le navigateur ?",
    "options": [
      "app/plugins/api.client.ts",
      "app/plugins/api.server.ts",
      "app/plugins/api.ts",
      "server/plugins/api.ts"
    ],
    "correctIndex": 0,
    "explanation": "Le suffixe .client.ts limite un plugin d'application Nuxt à l'exécution côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Quel helper Nuxt Kit enregistre un plugin depuis un module Nuxt local ?",
    "options": [
      "addComponent",
      "addPlugin",
      "addRoute",
      "addServer"
    ],
    "correctIndex": 1,
    "explanation": "addPlugin est un utilitaire Nuxt Kit pour enregistrer un plugin pendant la configuration du module.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Quelle convention de nom de fichier enregistre un middleware de route globalement dans Nuxt ?",
    "options": [
      "app/middleware/auth.ts",
      "app/middleware/global-auth.ts",
      "app/middleware/auth.global.ts",
      "server/middleware/auth.global.ts"
    ],
    "correctIndex": 2,
    "explanation": "Le suffixe .global.ts fait s'exécuter un middleware de route à chaque navigation sans definePageMeta.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quel composable Nuxt efface l'erreur actuelle et peut rediriger depuis une page d'erreur ?",
    "options": [
      "showError",
      "useError",
      "createError",
      "clearError"
    ],
    "correctIndex": 3,
    "explanation": "clearError réinitialise l'état d'erreur Nuxt et accepte des options telles que redirect.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quelle propriété d'erreur vérifie-t-on couramment pour rendre une UI spécifique au 404 dans app/error.vue ?",
    "options": [
      "statusCode",
      "message",
      "statusMessage",
      "stack"
    ],
    "correctIndex": 0,
    "explanation": "Les objets d'erreur Nuxt incluent statusCode, statusMessage et message, statusCode étant utilisé pour les branches selon le statut.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel fichier de page correspond à /posts/123/edit ?",
    "options": [
      "app/pages/posts/id/edit.vue",
      "app/pages/posts/[id]/edit.vue",
      "app/pages/posts/edit/[id].vue",
      "app/pages/[posts]/123/edit.vue"
    ],
    "correctIndex": 1,
    "explanation": "Le segment [id] capture un segment de chemin dynamique, posts/[id]/edit.vue correspond donc à /posts/123/edit.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "À quoi sert principalement le premier argument de useAsyncData ?",
    "options": [
      "L'URL de la requête",
      "La méthode HTTP",
      "Une clé unique pour le cache et la déduplication",
      "Le message d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "La clé identifie les données dans le payload SSR et les requêtes client, permettant à Nuxt de dédupliquer et réutiliser les résultats.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelle option de useFetch modifie la valeur résolue avant son stockage dans data ?",
    "options": [
      "pick",
      "filter",
      "map",
      "transform"
    ],
    "correctIndex": 3,
    "explanation": "transform reçoit le résultat récupéré et renvoie la valeur stockée dans la ref data.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Pourquoi les clés useState doivent-elles être uniques dans une application Nuxt ?",
    "options": [
      "Parce que la clé identifie l'état partagé dans le payload Nuxt",
      "Parce que les clés deviennent des noms de classes CSS",
      "Parce que les clés doivent correspondre aux noms de fichiers des composants",
      "Parce que les clés définissent les routes HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt utilise la clé pour partager la même instance d'état et la sérialiser en sécurité entre serveur et client.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quel composable Nuxt fournit un état cookie compatible avec le SSR pour une gestion d'état simple ?",
    "options": [
      "useState",
      "useCookie",
      "useFetch",
      "useStorage"
    ],
    "correctIndex": 1,
    "explanation": "useCookie lit et écrit les cookies de manière consciente de Nuxt, y compris sur le serveur pendant le SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel helper Nitro lit les paramètres de requête depuis un événement de requête entrante ?",
    "options": [
      "getRouterParam",
      "readBody",
      "getQuery",
      "getHeader"
    ],
    "correctIndex": 2,
    "explanation": "getQuery parse la chaîne de requête (query string) dans un gestionnaire d'événements Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-routes"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quel répertoire définit les routes serveur Nitro hors de l'espace de noms /api ?",
    "options": [
      "app/routes/",
      "public/routes/",
      "nuxt/routes/",
      "server/routes/"
    ],
    "correctIndex": 3,
    "explanation": "server/routes mappe les fichiers vers des URL serveur, tandis que server/api mappe les fichiers sous /api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "server-api"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quelle option definePageMeta peut rejeter une route avant la fin de la navigation ?",
    "options": [
      "validate",
      "middleware",
      "layout",
      "key"
    ],
    "correctIndex": 0,
    "explanation": "Le hook validate reçoit la route et peut renvoyer false ou une erreur pour bloquer la navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "pages"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quel résultat de useFetch est utile pour désactiver un bouton d'envoi pendant l'exécution d'une requête de formulaire Nuxt ?",
    "options": [
      "data",
      "pending",
      "refresh",
      "error"
    ],
    "correctIndex": 1,
    "explanation": "pending indique si la requête est actuellement en cours ; refresh, data et error servent à d'autres fins.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle option useHead définit un modèle pour le titre du document sur les pages Nuxt ?",
    "options": [
      "metaTemplate",
      "headTemplate",
      "titleTemplate",
      "ogTemplate"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate formate les titres de page globalement, souvent avec un suffixe de nom de site.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quelle commande CLI Nuxt ouvre l'interface DevTools pour un projet en cours d'exécution ?",
    "options": [
      "nuxi dev",
      "nuxi analyze",
      "nuxi info",
      "nuxi devtools"
    ],
    "correctIndex": 3,
    "explanation": "nuxi devtools lance l'interface Nuxt DevTools.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel preset Nitro est couramment utilisé pour déployer une application Nuxt sur un serveur Node.js ?",
    "options": [
      "node-server",
      "static",
      "browser",
      "spa"
    ],
    "correctIndex": 0,
    "explanation": "Le preset node-server builde une sortie Nitro compatible Node pour le déploiement.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel helper Nuxt Test Utils monte un composant avec le contexte de l'application Nuxt disponible ?",
    "options": [
      "mount",
      "mountSuspended",
      "shallowMount",
      "setupNuxt"
    ],
    "correctIndex": 1,
    "explanation": "mountSuspended monte un composant en attendant le comportement de setup compatible avec Suspense de Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Quel composant Nuxt Image rend des éléments picture responsive avec des sources optimisées ?",
    "options": [
      "NuxtImg",
      "NuxtImage",
      "NuxtPicture",
      "Picture"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPicture est fourni par Nuxt Image pour le balisage picture responsive.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel module est conçu pour auto-héberger et optimiser les polices web dans Nuxt ?",
    "options": [
      "@nuxt/image",
      "@nuxtjs/robots",
      "@nuxt/schema",
      "@nuxt/fonts"
    ],
    "correctIndex": 3,
    "explanation": "@nuxt/fonts télécharge et sert les assets de polices depuis l'application Nuxt au lieu de dépendre de CDN de polices externes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel chemin est un emplacement conventionnel pour le CSS global dans une application Nuxt 4 ?",
    "options": [
      "app/assets/css/main.css",
      "server/assets/main.css",
      "public/css/main.css",
      "nuxt/assets/main.css"
    ],
    "correctIndex": 0,
    "explanation": "app/assets est le répertoire source d'assets conventionnel, et le CSS global peut être enregistré depuis nuxt.config.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quelle option @nuxtjs/i18n déclare les locales prises en charge par une application Nuxt ?",
    "options": [
      "languages",
      "locales",
      "translations",
      "supportedLocales"
    ],
    "correctIndex": 1,
    "explanation": "L'option locales liste les codes de locale et métadonnées utilisés par le module i18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Nuxt crée automatiquement des chunks séparés pour chaque composant de page ?",
    "options": [
      "Les balises script manuelles",
      "Le prerendering Nitro",
      "Les pages basées sur les fichiers avec imports dynamiques",
      "Les composants DevOnly"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt transforme les fichiers de pages en composants de route chargés à la demande, offrant un découpage de code au niveau des routes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quel appel Nitro aide à protéger un cookie de session contre l'accès du JavaScript côté client ?",
    "options": [
      "useCookie(\"session\", { client: true })",
      "navigateTo(\"/session\")",
      "setResponseStatus(event, 200)",
      "setCookie(event, \"session\", value, { httpOnly: true })"
    ],
    "correctIndex": 3,
    "explanation": "Le flag httpOnly empêche le JavaScript du navigateur de lire le cookie tout en continuant de l'envoyer avec les requêtes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quel répertoire racine contient les fichiers statiques servis directement par Nuxt à des URL telles que /favicon.ico ?",
    "options": [
      "public/",
      "app/assets/",
      "server/public/",
      "static/"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de public/ sont copiés tels quels et servis depuis la racine du site.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quelle option nuxt.config préfixe toutes les routes Nuxt et URL d'assets avec un chemin de base ?",
    "options": [
      "router.base",
      "app.baseURL",
      "nitro.baseURL",
      "publicPath"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 utilise app.baseURL pour monter l'application et ses liens d'assets générés sous un chemin de base.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Quel helper lit les valeurs runtimeConfig dans un gestionnaire d'événements Nitro ?",
    "options": [
      "useAppConfig",
      "useFetch",
      "useRuntimeConfig",
      "useNuxtApp"
    ],
    "correctIndex": 2,
    "explanation": "useRuntimeConfig est disponible à la fois dans le code de l'application Nuxt et dans les gestionnaires serveur Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "api-handlers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quel fichier Nuxt charge-t-il automatiquement pour les variables d'environnement locales en développement ?",
    "options": [
      "config.env",
      "nuxt.env",
      "server/.env",
      ".env"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt charge un fichier .env à la racine en développement et mappe les variables NUXT_ dans la config runtime lorsque c'est configuré.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Nuxt permet aux composants d'utiliser ref et computed sans imports explicites ?",
    "options": [
      "auto-imports",
      "Les plugins Nitro",
      "Le prerendering",
      "L'extraction du payload"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-importe les API Vue, les composables Nuxt et les utilitaires du projet dans le code de l'application.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quel champ nuxt.config contrôle l'extraction expérimentale du payload ?",
    "options": [
      "nitro.payload",
      "experimental.payloadExtraction",
      "routeRules.payload",
      "app.payload"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt expose l'expérimentation d'extraction du payload sous l'espace de noms de configuration experimental.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "nuxt-config"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n```\n\nVisiter /about alors que app/pages/about.vue existe affiche quoi ?",
    "options": [
      "Uniquement le layout par défaut, sans contenu de page",
      "Une erreur 404 parce que app.vue n’a pas de route",
      "La page About dans NuxtLayout",
      "La route serveur Nitro pour /about"
    ],
    "correctIndex": 2,
    "explanation": "app.vue est le composant racine, NuxtPage affiche la page correspondant à la route, et NuxtLayout applique le layout sélectionné.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "layouts"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\n// app/pages/products/index.vue\n// app/pages/products/[id].vue\n```\n\nQuelle URL est prise en charge par app/pages/products/[id].vue ?",
    "options": [
      "/products",
      "/products/new/edit",
      "/api/products/42",
      "/products/42"
    ],
    "correctIndex": 3,
    "explanation": "Le segment dynamique [id] correspond à un segment d’URL imbriqué sous /products.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\n// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n```\n\nQue fait ce réglage de métadonnées de page ?",
    "options": [
      "Désactive l’habillage par un layout pour cette page",
      "Utilise app/layouts/false.vue",
      "Redirige vers /settings/false",
      "Enregistre un middleware nommé false"
    ],
    "correctIndex": 0,
    "explanation": "La valeur layout: false indique à NuxtLayout de ne pas entourer la page avec un layout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\n// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n```\n\nOù Nuxt résout-il FormsTextInput ?",
    "options": [
      "app/pages/forms/TextInput.vue",
      "app/components/forms/TextInput.vue",
      "server/components/forms/TextInput.vue",
      "public/forms/TextInput.vue"
    ],
    "correctIndex": 1,
    "explanation": "Les chemins de composants imbriqués construisent les noms de composants en joignant les segments de répertoire et de fichier.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\n// app/pages/url.vue\nconst url = useRequestURL()\n```\n\nQue fournit useRequestURL pendant le SSR ?",
    "options": [
      "Uniquement l’événement Nitro",
      "L’objet runtimeConfig",
      "L’URL de la requête courante avec un contexte serveur compatible Nuxt",
      "Le nom de la route du composant"
    ],
    "correctIndex": 2,
    "explanation": "useRequestURL renvoie l’URL de la requête entrante sous une forme utilisable côté serveur et côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\n// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n```\n\nQuand le log s’exécute-t-il ?",
    "options": [
      "Uniquement pendant le rendu serveur",
      "Dans chaque handler API Nitro",
      "Uniquement pendant le prérendu",
      "Uniquement dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Un plugin .client.ts est enregistré uniquement côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n```\n\nQue se passe-t-il lorsque ce module est installé ?",
    "options": [
      "Un plugin Nuxt est enregistré pendant la configuration du module",
      "Une route de page est créée sur /hello",
      "Un handler Nitro est ajouté sur /api/hello",
      "Un layout devient global"
    ],
    "correctIndex": 0,
    "explanation": "addPlugin enregistre le plugin runtime référencé auprès de l’application Nuxt pendant la configuration du module.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\n// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n```\n\nQu’est-ce qui déclenche la redirection ?",
    "options": [
      "N’importe quelle requête Nitro",
      "Toute page avec requiresAuth dans les métadonnées de route",
      "Uniquement les routes API nommées login",
      "Uniquement les builds de production"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware de route lit les métadonnées de la route et navigateTo redirige la navigation.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n```\n\nQue fait ceci lorsque la page d’erreur s’affiche ?",
    "options": [
      "Affiche la page d’erreur indéfiniment",
      "Lève une deuxième erreur serveur",
      "Redirige vers la page d’accueil et efface l’état d’erreur",
      "Désactive toutes les futures pages d’erreur"
    ],
    "correctIndex": 2,
    "explanation": "clearError réinitialise l’erreur Nuxt courante et peut rediriger vers une route sûre.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\n// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n```\n\nSi props.error.statusCode vaut 404, quel est un usage typique dans Nuxt ?",
    "options": [
      "Démarrer une nouvelle requête SSR",
      "Enregistrer un middleware global",
      "Récupérer les secrets de runtimeConfig",
      "Afficher une interface spécifique à l’erreur « introuvable »"
    ],
    "correctIndex": 3,
    "explanation": "app/error.vue reçoit l’objet d’erreur et peut brancher sur statusCode pour afficher une interface propre à chaque statut.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nVisiter /docs/a/b définit route.params.slug à quoi ?",
    "options": [
      "[\"a\", \"b\"]",
      "\"a\" uniquement",
      "undefined",
      "\"/docs/a/b\""
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre d’une route catch-all contient un tableau des segments de chemin correspondants.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n```\n\nQu’est-ce qui est stocké dans data ?",
    "options": [
      "La réponse brute de l’API",
      "Un objet contenant uniquement title",
      "La promesse de la requête",
      "Un objet de route Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "transform est appliquée avant que la référence data soit remplie.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\nconst { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n```\n\nQuand la requête se déclenche-t-elle ?",
    "options": [
      "Automatiquement pendant le SSR",
      "Uniquement une fois l’hydratation terminée",
      "Uniquement lorsque execute est appelé",
      "Jamais, car immediate vaut false"
    ],
    "correctIndex": 2,
    "explanation": "Définir immediate à false empêche la requête automatique, et execute la déclenche manuellement.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\n// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n```\n\nQu’est-ce qui est vrai après l’hydratation SSR ?",
    "options": [
      "Chaque client démarre avec un panier vide, quel que soit l’état du serveur",
      "Nuxt lève une erreur car les tableaux ne sont pas pris en charge par useState",
      "Le panier devient un cache Nitro global",
      "L’état du panier est sérialisé et restauré pour le client"
    ],
    "correctIndex": 3,
    "explanation": "L’état useState est partagé pendant le SSR et sérialisé dans le payload pour que le client reparte de la valeur du serveur.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n```\n\nQue se passe-t-il pour les routes API correspondantes ?",
    "options": [
      "Les réponses peuvent être servies périmées pendant leur revalidation en arrière-plan",
      "Tout le cache est désactivé",
      "Chaque requête contourne Nitro",
      "Les réponses sont prérendues en fichiers statiques"
    ],
    "correctIndex": 0,
    "explanation": "La règle swr ajoute un cache stale-while-revalidate via les routeRules de Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n```\n\nAvec useAsyncData sur une page SSR, où le client peut-il obtenir les données récupérées ?",
    "options": [
      "Uniquement depuis le localStorage du navigateur",
      "Depuis le payload Nuxt au lieu de devoir toujours refaire la requête",
      "Uniquement depuis une nouvelle requête API",
      "Depuis les assets de public/"
    ],
    "correctIndex": 1,
    "explanation": "L’extraction du payload sérialise les données pour que l’hydratation puisse les réutiliser sans répéter le même fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "use-async-data"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\n// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n```\n\nQuelle URL sert ce handler ?",
    "options": [
      "/api/robots.txt",
      "/server/routes/robots.txt",
      "/robots.txt",
      "/public/robots.txt"
    ],
    "correctIndex": 2,
    "explanation": "server/routes correspond directement aux URL du site, en dehors du préfixe /api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\n// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n```\n\nPourquoi cela fonctionne-t-il sans import ?",
    "options": [
      "Vue auto-importe tous les fichiers serveur",
      "Les fichiers de public/ sont injectés globalement",
      "Le middleware de route enregistre les utilitaires",
      "Nuxt auto-importe les utilitaires serveur dans les handlers Nitro"
    ],
    "correctIndex": 3,
    "explanation": "Nitro analyse server/utils et auto-importe les helpers exportés pour le code serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n```\n\nQuel est l’effet sur le routage Nuxt ?",
    "options": [
      "Les pages sont servies sous /admin/",
      "Seule la page /admin est prérendue",
      "Les routes API sont désactivées",
      "L’application est rendue uniquement en SPA"
    ],
    "correctIndex": 0,
    "explanation": "app.baseURL monte l’application Nuxt et ses liens d’assets générés sous le chemin de base.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "pages"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n```\n\nDans le navigateur, que vaut config.apiSecret ?",
    "options": [
      "\"s3cret\"",
      "undefined",
      "\"/api\"",
      "Un objet vide"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs privées de premier niveau de runtimeConfig ne sont pas exposées au client ; seul runtimeConfig.public est sérialisé.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n```\n\nQue doit-il exister pour que cela renvoie abc123 ?",
    "options": [
      "runtimeConfig.public.apiToken déclaré uniquement",
      "Un plugin nommé token",
      "runtimeConfig.apiToken déclaré avec la correspondance NUXT_API_TOKEN",
      "Une route de page nommée token"
    ],
    "correctIndex": 2,
    "explanation": "Les variables d’environnement NUXT_ remplacent les clés correspondantes de runtimeConfig, et les clés privées restent côté serveur.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n```\n\nQue fait l’option dirs ?",
    "options": [
      "Crée une route serveur nommée shared",
      "Ajoute un layout appelé shared",
      "Copie shared vers public/",
      "Ajoute shared aux répertoires d’auto-import de Nuxt"
    ],
    "correctIndex": 3,
    "explanation": "L’option imports.dirs ajoute des répertoires personnalisés dont les exports sont auto-importés dans le code de l’application Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "nuxt-config"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "npx nuxi typecheck\n\nQuelle configuration cette commande Nuxt utilise-t-elle pour la vérification de types ?",
    "options": [
      "Le .nuxt/tsconfig.json généré",
      "Uniquement vite.config.ts",
      "Uniquement server/tsconfig.json",
      "Le tsconfig.json du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "nuxi typecheck utilise la configuration TypeScript générée par Nuxt, y compris les déclarations d’auto-import.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n```\n\nQuelles balises Nuxt crée-t-il ?",
    "options": [
      "Uniquement des variables CSS",
      "Les métadonnées title et og:title",
      "Une route robots.txt",
      "Un composant layout"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta mappe les clés typées comme title et ogTitle vers les métadonnées du head du document.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\n// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n```\n\nVisiter /items/abc fait quoi ?",
    "options": [
      "La page s’affiche avec l’id abc",
      "Nuxt redirige vers /items",
      "La navigation est rejetée par la validation de la page",
      "Un middleware serveur lève une erreur 500"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction validate qui renvoie false bloque la navigation et laisse Nuxt gérer l’échec de validation.",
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
    "question": "```\nconst { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n```\n\nQue montre pending pendant execute ?",
    "options": [
      "Uniquement le code de statut de la réponse",
      "Les paramètres de route courants",
      "Le nombre de plugins enregistrés",
      "Si la requête POST est en cours"
    ],
    "correctIndex": 3,
    "explanation": "pending suit l’état en cours de la requête useFetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\n// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n```\n\nQue Nuxt utilise-t-il lorsqu’il n’existe aucun cookie de thème ?",
    "options": [
      "\"light\"",
      "null",
      "Une valeur aléatoire",
      "Le secret de runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "useCookie applique la fabrique par défaut et maintient la valeur du cookie synchronisée avec les requêtes SSR et du navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nQue produit nuxi build ?",
    "options": [
      "Un répertoire .output/public uniquement statique",
      "Une sortie serveur Nitro compatible Node",
      "Un bundle Vue CLI",
      "Un seul fichier HTML"
    ],
    "correctIndex": 1,
    "explanation": "Le preset node-server cible un déploiement Node et écrit la sortie serveur pour le déploiement.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nQu’est-ce que mountSuspended ajoute par rapport à un montage classique ?",
    "options": [
      "Il désactive tous les composables Nuxt",
      "Il convertit le composant en page",
      "Il attend la configuration asynchrone compatible Nuxt et les injections",
      "Il prérend le composant"
    ],
    "correctIndex": 2,
    "explanation": "mountSuspended est un helper de Nuxt Test Utils qui monte le composant avec le contexte de l’application et prend en charge la configuration asynchrone.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\n<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n```\n\nQue fait Nuxt Image ?",
    "options": [
      "Crée une nouvelle route de page",
      "Ajoute un reset CSS global",
      "Enregistre un handler API",
      "Sert une source d’image WebP optimisée"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt Image transforme et optimise les images via le fournisseur configuré.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n```\n\nQuel est l’effet principal ?",
    "options": [
      "Les polices sont gérées via le module Nuxt fonts",
      "Toutes les images deviennent WebP",
      "Les routes sont converties en mode SPA",
      "Les pages d’erreur sont désactivées"
    ],
    "correctIndex": 0,
    "explanation": "Enregistrer @nuxt/fonts active l’optimisation des polices et les fonctions d’auto-hébergement de Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "modules"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nuseHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n```\n\nOù Nuxt place-t-il ce lien ?",
    "options": [
      "Dans les routes server/api",
      "Dans le head du document géré par Unhead",
      "Automatiquement dans public/",
      "Uniquement dans le payload Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "useHead gère les balises du head du document, comme les feuilles de style, via la gestion du head de Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "css"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nQuelle locale est active avant qu’un utilisateur en choisisse une autre ?",
    "options": [
      "fr",
      "null",
      "en",
      "Les deux à la fois"
    ],
    "correctIndex": 2,
    "explanation": "L’option defaultLocale définit la locale initiale pour @nuxtjs/i18n.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n```\n\nComment les pages correspondantes sont-elles construites ?",
    "options": [
      "Rendu uniquement dans le navigateur",
      "Servies uniquement via des handlers API",
      "Exclues du build",
      "Prérendues en HTML statique pendant la génération"
    ],
    "correctIndex": 3,
    "explanation": "La règle prerender: true indique à Nitro de générer du HTML statique pour les routes correspondantes au moment du build.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "static-generation"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n```\n\nQue lit getCookie ?",
    "options": [
      "Le cookie de session issu de la requête",
      "Le corps JSON de la requête",
      "Les paramètres de route",
      "Les valeurs publiques de runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "getCookie lit un cookie nommé dans l’événement de requête Nitro entrant.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "api-handlers"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\n\n```\npublic/\n  favicon.ico\n```\n\nQuel fichier est servi sur /favicon.ico ?",
    "options": [
      "app/pages/index.vue",
      "public/favicon.ico",
      "server/api/health.ts",
      "Aucun fichier ; Nuxt renvoie 404"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de public/ sont servis directement depuis l’URL racine.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "npx nuxi devtools\n\nQuel est le résultat direct de cette commande Nuxt ?",
    "options": [
      "Elle prérend toutes les routes",
      "Elle crée un nouveau module",
      "Elle ouvre Nuxt DevTools",
      "Elle supprime .nuxt"
    ],
    "correctIndex": 2,
    "explanation": "La commande nuxi devtools lance l’interface DevTools du projet.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "npx nuxi@latest init my-app\n\nQue fait cette commande Nuxt ?",
    "options": [
      "Démarre un serveur de production",
      "Construit une seule route",
      "Publie chez un hébergeur",
      "Crée l’échafaudage d’un nouveau projet Nuxt"
    ],
    "correctIndex": 3,
    "explanation": "La commande nuxi init génère l’échafaudage d’une nouvelle application Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\n// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n```\n\nQu’est-ce qui est vrai dans le HTML serveur initial ?",
    "options": [
      "Il ne récupère pas les données de l’API et ne les inclut pas côté serveur",
      "Il contient l’heure récupérée depuis l’API",
      "Il contient toujours une erreur 500",
      "Il inclut uniquement les secrets de runtimeConfig"
    ],
    "correctIndex": 0,
    "explanation": "Définir server à false saute la récupération côté serveur, donc la requête se fait dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "ssr"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n```\n\nQue se passe-t-il pour la première requête de page ?",
    "options": [
      "Nuxt saute toute récupération de données",
      "Nuxt rend le HTML sur le serveur après avoir récupéré les données",
      "Nuxt redirige vers /api/hello",
      "Nuxt désactive l’hydratation"
    ],
    "correctIndex": 1,
    "explanation": "Le SSR universel exécute la récupération de données sur le serveur et inclut le résultat dans le HTML rendu et dans le payload.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "use-fetch"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n```\n\nComment la page d’accueil est-elle rendue ?",
    "options": [
      "Chaque route devient du HTML statique",
      "Les routes /api sont désactivées",
      "Côté client uniquement, tandis que d’autres routes peuvent rester en SSR",
      "Nuxt renvoie 404 pour /"
    ],
    "correctIndex": 2,
    "explanation": "Les routeRules permettent un rendu hybride : ssr: false rend côté client uniquement les routes correspondantes.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n```\n\nnpx nuxi generate\n\nQue fait crawlLinks ?",
    "options": [
      "Explore uniquement les liens externes",
      "Désactive tout le prérendu",
      "Convertit les pages SSR en routes API",
      "Suit les liens internes pour découvrir les routes à prérendre"
    ],
    "correctIndex": 3,
    "explanation": "L’exploration du prérendu Nitro découvre les pages internes liées pendant la génération statique.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n```\n\nPourquoi l’hydratation peut-elle réutiliser la valeur du serveur ?",
    "options": [
      "Nuxt sérialise les valeurs useState dans le payload",
      "Date.now est ignoré pendant le SSR",
      "Nuxt désactive toujours le SSR pour Date.now",
      "useState est stocké dans public/"
    ],
    "correctIndex": 0,
    "explanation": "useState est compatible avec le payload, ce qui évite de recréer un état différent pendant l’hydratation.",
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
    "question": "```\n// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n```\n\nQue vaut $api.base ?",
    "options": [
      "undefined",
      "\"/api\"",
      "Le secret de runtimeConfig",
      "Le chemin de la route courante"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs fournies par un plugin sont injectées dans l’application Nuxt et accessibles via useNuxtApp() avec un préfixe dollar, par convention.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins",
      "composables"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\n// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n```\n\nLe module n’est pas listé dans nuxt.config.ts. Pourquoi Nuxt peut-il quand même le charger ?",
    "options": [
      "Tous les fichiers TypeScript sont des modules Nuxt",
      "Nuxt charge les modules uniquement depuis server/",
      "Nuxt enregistre automatiquement les modules locaux depuis modules/",
      "Le log vient d’une route API"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt analyse le répertoire local des modules et enregistre automatiquement ceux qu’il y trouve.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n```\n\nQue fait Nuxt ?",
    "options": [
      "Crée une route Nitro",
      "Définit automatiquement un cookie",
      "Désactive le layout",
      "Lève une erreur d’application prise en charge par la page d’erreur"
    ],
    "correctIndex": 3,
    "explanation": "showError crée et lève une erreur que Nuxt affiche via son flux de gestion d’erreurs.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nconst { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n```\n\nQuel est l’objet de getCachedData ici ?",
    "options": [
      "Renvoyer des données de payload déjà obtenues avant de faire la requête",
      "Forcer chaque requête à passer par le réseau",
      "Enregistrer une routeRule de cache",
      "Transformer les objets produit"
    ],
    "correctIndex": 0,
    "explanation": "getCachedData permet à useFetch de fournir des données en cache depuis le payload de l’application Nuxt.",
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
    "question": "```\nconst { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n```\n\nQue contient le payload SSR pour cette clé ?",
    "options": [
      "La réponse complète de l’API",
      "Rien issu de cet appel désactivé côté serveur",
      "Uniquement l’objet d’erreur",
      "Un layout en cache"
    ],
    "correctIndex": 1,
    "explanation": "Définir server à false saute l’exécution côté serveur, donc cet appel ne remplit pas les données du payload SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "payload-extraction"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\n// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n```\n\nQue se passe-t-il lors de la navigation vers /old ?",
    "options": [
      "Nuxt affiche /old et /new ensemble",
      "Nuxt crée une route API nommée new",
      "Nuxt redirige vers /new",
      "Nuxt lève une erreur d’hydratation"
    ],
    "correctIndex": 2,
    "explanation": "L’option redirect de definePageMeta définit une redirection au niveau de la route avant l’affichage de la page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\n// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n```\n\nQuand ce handler s’exécute-t-il ?",
    "options": [
      "Uniquement lors d’une navigation côté client",
      "Uniquement lorsqu’un layout est monté",
      "Uniquement pendant npm install",
      "À chaque requête Nitro entrante, y compris les pages et les routes API"
    ],
    "correctIndex": 3,
    "explanation": "server/middleware enregistre un middleware Nitro qui s’exécute pour les requêtes serveur entrantes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "middleware",
      "server-routes"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quel est l’objectif principal du composable useState de Nuxt ?",
    "options": [
      "Gérer un état réactif partagé et compatible SSR, sérialisé dans le payload",
      "Persister automatiquement les données dans le localStorage",
      "Créer un store Vuex avec des modules",
      "Récupérer des données depuis une API externe"
    ],
    "correctIndex": 0,
    "explanation": "useState crée un état réactif partagé entre les composants et sérialisé dans le payload Nuxt pour résister à l’hydratation SSR. Il vise un état global simple plutôt qu’un store complet à la Vuex.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Où placer un fichier pour exposer un endpoint API sur /api/hello dans Nuxt ?",
    "options": [
      "app/pages/api/hello.vue",
      "server/api/hello.ts",
      "app/api/hello.ts",
      "plugins/hello.ts"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de server/api/ sont enregistrés automatiquement comme handlers API Nitro, donc server/api/hello.ts correspond à /api/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Quelle fonction définit un handler d’événement Nitro dans une route server/api ?",
    "options": [
      "defineComponent",
      "defineNuxtConfig",
      "defineEventHandler",
      "definePageMeta"
    ],
    "correctIndex": 2,
    "explanation": "defineEventHandler enregistre un handler qui reçoit l’événement et renvoie une réponse ; c’est la façon standard de construire les endpoints server/api.",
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
    "question": "Comment $fetch se comporte-t-il dans Nuxt lorsqu’un serveur répond avec un statut 4xx ou 5xx ?",
    "options": [
      "Il renvoie undefined en silence",
      "Il réessaie automatiquement trois fois",
      "Il se résout avec l’objet réponse d’erreur",
      "Il lève une erreur"
    ],
    "correctIndex": 3,
    "explanation": "$fetch rejette sur les codes de statut HTTP autres que succès : les échecs de validation doivent donc être gérés avec try/catch ou la référence error exposée par useFetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "use-fetch"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Quel utilitaire Nuxt convient le mieux pour soumettre un formulaire à un endpoint server/api depuis le client ?",
    "options": [
      "$fetch",
      "useSeoMeta",
      "defineNuxtRouteMiddleware",
      "useCssModule"
    ],
    "correctIndex": 0,
    "explanation": "$fetch effectue des requêtes HTTP et constitue le moyen habituel d’envoyer en POST les données d’un formulaire à un handler server/api depuis un gestionnaire d’événement de composant.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quel composable fournit un moyen typé de définir les balises méta SEO et sociales dans Nuxt ?",
    "options": [
      "useHead",
      "useSeoMeta",
      "useState",
      "useFetch"
    ],
    "correctIndex": 1,
    "explanation": "useSeoMeta définit les champs SEO comme title, description et ogImage sous forme d’objet plat et typé ; useHead est l’alternative de plus bas niveau.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel est l’objectif de Nuxt DevTools ?",
    "options": [
      "Il compile le bundle de production",
      "Il déploie l’application chez un hébergeur",
      "Il fournit un inspecteur intégré pour les composants, les données, les routes et les performances",
      "Il lint les fichiers TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt DevTools est une superposition réservée au développement pour inspecter les composants, les composables, les routes, les payloads et les performances pendant la construction de l’application.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel est le répertoire de sortie par défaut d’un build de production Nuxt ?",
    "options": [
      "dist/",
      ".nuxt/",
      "build/",
      ".output/"
    ],
    "correctIndex": 3,
    "explanation": "nuxi build produit un répertoire .output/ contenant le serveur Nitro et les assets client, prêt à être déployé avec le preset approprié.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quel package est la bibliothèque officielle d’utilitaires de test Nuxt ?",
    "options": [
      "@nuxt/test-utils",
      "@vue/test-utils-nuxt",
      "nuxt-jest",
      "@nuxt/playwright"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/test-utils fournit des helpers comme setup, mountSuspended et renderSuspended pour les tests unitaires et de bout en bout des applications Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quel composant @nuxt/image fournit-il pour les images optimisées ?",
    "options": [
      "<img> (natif uniquement)",
      "<NuxtImg>",
      "<ImageOptimizer>",
      "<Picture>"
    ],
    "correctIndex": 1,
    "explanation": "@nuxt/image fournit <NuxtImg> et <NuxtPicture> pour redimensionner, optimiser et charger paresseusement les images via le pipeline d’images de Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Que fait le module @nuxt/fonts par défaut ?",
    "options": [
      "Il convertit les polices en images",
      "Il supprime toutes les déclarations de polices",
      "Il télécharge et auto-héberge les polices référencées dans votre application",
      "Il ne fonctionne qu’avec les polices système"
    ],
    "correctIndex": 2,
    "explanation": "@nuxt/fonts détecte les usages de polices et les auto-héberge localement pour une meilleure confidentialité et de meilleures performances, avec une configuration sous la clé fonts.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quelle clé de nuxt.config enregistre les fichiers CSS globaux à inclure dans chaque page ?",
    "options": [
      "styles",
      "assets",
      "globalStyles",
      "css"
    ],
    "correctIndex": 3,
    "explanation": "Le tableau css de nuxt.config liste les chemins de feuilles de style globales que Nuxt injecte dans l’application ; les styles propres à un composant utilisent <style scoped> dans les fichiers .vue.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Dans @nuxtjs/i18n, que fait la stratégie 'prefix_except_default' aux URL ?",
    "options": [
      "Elle traduit automatiquement les composants de page",
      "Elle préfixe les codes de locale non par défaut dans les chemins, sans préfixer la locale par défaut",
      "Elle désactive le SSR pour les routes localisées",
      "Elle stocke les traductions dans Pinia"
    ],
    "correctIndex": 1,
    "explanation": "prefix_except_default ajoute le préfixe de locale uniquement aux langues non par défaut : la locale par défaut reste à la racine des URL.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de performance intégrée à Nuxt permet de réduire le poids initial des pages ?",
    "options": [
      "Désactiver tout le JavaScript",
      "L’extraction du payload des résultats useAsyncData",
      "Inliner chaque fichier CSS dans le HTML",
      "Charger tous les composants de façon eager"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt extrait les payloads useAsyncData dans un script séparé et prend en charge le code splitting et les composants paresseux pour réduire le HTML et le JS initiaux livrés.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "payload-extraction"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Où stocker une clé API secrète dans une application Nuxt ?",
    "options": [
      "Dans runtimeConfig.public pour qu’elle soit disponible partout",
      "Dans app.vue comme constante",
      "Dans runtimeConfig de premier niveau (privé), accessible uniquement sur le serveur",
      "Dans un template .vue"
    ],
    "correctIndex": 2,
    "explanation": "Les secrets ont leur place dans les clés privées de runtimeConfig, disponibles uniquement côté serveur ; tout ce qui est sous runtimeConfig.public est sérialisé vers le client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "runtime-config"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quelle fonction enveloppe l’objet de configuration dans nuxt.config.ts ?",
    "options": [
      "defineConfig",
      "createNuxtApp",
      "defineNuxtModule",
      "defineNuxtConfig"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig fournit le typage et l’autocomplétion pour l’objet de configuration Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quelle section de runtimeConfig peut être exposée sans risque au navigateur ?",
    "options": [
      "public",
      "private",
      "server",
      "secret"
    ],
    "correctIndex": 0,
    "explanation": "Seules les valeurs de runtimeConfig.public sont sérialisées dans le payload client ; les autres clés restent côté serveur uniquement.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Qu’est-ce qui permet d’utiliser ref() dans un composant Nuxt sans l’importer depuis 'vue' ?",
    "options": [
      "Un plugin Vue global nommé ref",
      "Les auto-imports de Nuxt",
      "Le répertoire components/",
      "Le répertoire pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt auto-importe les API de réactivité Vue, les composables de app/composables/ et les utilitaires pour qu’on puisse les utiliser sans imports explicites.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Comment active-t-on généralement un module Nuxt tiers dans un projet ?",
    "options": [
      "En l'important dans app.vue",
      "En le plaçant dans app/pages/",
      "En l’ajoutant au tableau modules de nuxt.config",
      "En nommant un fichier avec .module.vue"
    ],
    "correctIndex": 2,
    "explanation": "Les modules sont installés comme packages et listés dans le tableau modules de nuxt.config, où Nuxt les charge au démarrage.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Que détermine le choix d'un preset Nitro (par exemple node-server ou cloudflare-pages) ?",
    "options": [
      "Le framework CSS utilisé dans les composants",
      "Le format de sortie serveur et les adaptations runtime pour la cible de déploiement",
      "La base du routeur côté client",
      "La version de Vue installée par Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Un preset configure la sortie de Nitro (serveur Node, statique, edge ou serverless) et ses adaptations pour la plateforme, sans changer le code de l'application.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Quel mode de rendu génère le HTML sur le serveur pour chaque requête dans Nuxt ?",
    "options": [
      "Universel (SSR)",
      "SPA",
      "Génération statique",
      "Client uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le rendu universel (SSR) génère le HTML sur le serveur pour chaque requête, puis hydrate ce markup côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "ssr"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un mismatch d’hydratation dans Nuxt ?",
    "options": [
      "Lorsqu’un composant n’a pas de template",
      "Lorsque le HTML SSR diffère du premier rendu client",
      "Lorsque deux routes portent le même nom",
      "Lorsque le CSS ne se charge pas"
    ],
    "correctIndex": 1,
    "explanation": "Un mismatch d’hydratation survient lorsque le DOM produit sur le serveur diffère du rendu client, souvent à cause de valeurs propres au navigateur ; utilisez ClientOnly ou des valeurs déterministes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quelle commande prérend une application Nuxt en fichiers HTML statiques ?",
    "options": [
      "nuxi dev",
      "nuxi build",
      "nuxi generate",
      "nuxi analyze"
    ],
    "correctIndex": 2,
    "explanation": "nuxi generate construit l’application et prérend les routes en fichiers statiques adaptés à un hébergement statique.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Dans quel répertoire vivent les routes serveur générales (non API) dans Nuxt 4 ?",
    "options": [
      "app/server/",
      "pages/api/",
      ".output/server/",
      "server/"
    ],
    "correctIndex": 3,
    "explanation": "Les routes serveur et les middlewares vivent dans le répertoire de premier niveau server/, séparé du répertoire source app/ dans Nuxt 4.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes",
      "directory-structure"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quel helper Nitro crée un handler d’événement mis en cache avec prise en charge de la revalidation ?",
    "options": [
      "defineCachedEventHandler",
      "defineNuxtComponent",
      "useLazyFetch",
      "createError"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler, associé à swr dans les routeRules, permet à Nitro de mettre en cache les réponses avec revalidation pour accélérer les requêtes répétées.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quel est le principal avantage de l’extraction du payload Nuxt ?",
    "options": [
      "Elle supprime le besoin d’un serveur",
      "Elle réduit la taille du HTML en déplaçant les résultats useAsyncData dans un script séparé",
      "Elle minifie le CSS",
      "Elle désactive l’hydratation"
    ],
    "correctIndex": 1,
    "explanation": "L’extraction du payload déplace les données sérialisées dans un fichier payload JS séparé, ce qui réduit la taille du document HTML initial tout en gardant les données disponibles côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Dans Nuxt 4, quel fichier correspond à la route racine '/' ?",
    "options": [
      "app/index.vue",
      "app/pages/root.vue",
      "app/pages/index.vue",
      "pages/home.vue"
    ],
    "correctIndex": 2,
    "explanation": "Le routage basé sur les fichiers associe app/pages/index.vue à l’URL racine ; les autres fichiers correspondent à des chemins basés sur leurs noms.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "directory-structure"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quel composant enveloppe le contenu de la page avec le layout sélectionné dans Nuxt ?",
    "options": [
      "<NuxtPage>",
      "<NuxtLink>",
      "<ClientOnly>",
      "<NuxtLayout>"
    ],
    "correctIndex": 3,
    "explanation": "<NuxtLayout> affiche autour de la page courante le layout choisi via definePageMeta({ layout }).",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Où sont placés les composants Vue auto-importés dans un projet Nuxt 4 ?",
    "options": [
      "app/components/",
      "app/pages/",
      "server/components/",
      "static/components/"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-importe les composants de app/components/, pour qu’on puisse les utiliser dans les templates sans import explicite.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Quel répertoire Nuxt analyse-t-il pour auto-importer les composables ?",
    "options": [
      "app/utils/",
      "app/composables/",
      "server/api/",
      "plugins/"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de app/composables/ sont analysés et leurs exports sont auto-importés dans toute l’application.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quel est le rôle des fichiers de app/plugins/ dans Nuxt ?",
    "options": [
      "Ils définissent de nouvelles pages",
      "Ils configurent la sortie du build",
      "Ils s’exécutent pendant l’initialisation de l’application pour étendre l’application Nuxt",
      "Ce sont des assets statiques"
    ],
    "correctIndex": 2,
    "explanation": "Les plugins de app/plugins/ sont exécutés une fois à la création de l’application Nuxt, côté client ou serveur, pour installer des fonctionnalités.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Nuxt convient le mieux pour protéger une route qui exige une authentification ?",
    "options": [
      "Un module CSS",
      "Un plugin avec le suffixe .server",
      "useSeoMeta",
      "Le middleware de route"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware de route défini avec defineNuxtRouteMiddleware s’exécute avant la navigation et peut rediriger les utilisateurs non authentifiés avec navigateTo.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quel composable affiche une page d’erreur plein écran dans Nuxt ?",
    "options": [
      "showError",
      "useFetch",
      "useSeoMeta",
      "defineNuxtConfig"
    ],
    "correctIndex": 0,
    "explanation": "showError, ainsi que le lancement d’une erreur créée avec createError, déclenche la page d’erreur Nuxt ; useError lit l’erreur courante.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Où placer une page d’erreur personnalisée dans une application Nuxt 4 ?",
    "options": [
      "app/pages/error.vue",
      "app/error.vue",
      "server/error.vue",
      "error.html"
    ],
    "correctIndex": 1,
    "explanation": "app/error.vue est affichée pour les erreurs d’application et reçoit l’erreur ainsi qu’un helper clearError comme props.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quel fichier définit un segment de route dynamique pour une page comme /users/1 dans Nuxt ?",
    "options": [
      "app/pages/users/:id.vue",
      "app/pages/users/{id}.vue",
      "app/pages/users/[id].vue",
      "app/pages/users/id.vue"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt utilise des crochets pour les paramètres de route dynamiques : [id].vue capture un segment et l’expose via useRoute().params.id.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quel composable Nuxt récupère les données de façon compatible SSR et dédoublonne les requêtes entre serveur et client ?",
    "options": [
      "useFetch",
      "useState",
      "useRuntimeConfig",
      "useAsyncData"
    ],
    "correctIndex": 3,
    "explanation": "useAsyncData fournit une récupération de données compatible SSR avec des clés pour le dédoublonnage et la sérialisation du payload ; useFetch est un wrapper de commodité autour de $fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "use-fetch"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quel composable enveloppe $fetch pour qu’il fonctionne pendant le SSR et sérialise les résultats dans le payload ?",
    "options": [
      "useFetch",
      "useAsyncData",
      "useState",
      "useRequestFetch"
    ],
    "correctIndex": 0,
    "explanation": "useFetch combine useAsyncData et $fetch, rend les requêtes compatibles SSR et évite les fetchs en double côté client après l’hydratation.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Qu’est-ce qui donne à une instance useState une identité stable entre les composants ?",
    "options": [
      "Un wrapper ref",
      "Une chaîne de clé unique",
      "L’import d’un plugin",
      "Un nom de composant"
    ],
    "correctIndex": 1,
    "explanation": "useState prend une clé unique stockée dans le payload pour que le même état soit partagé entre les composants ; des clés différentes créent des états séparés.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quelle convention de nommage de variable d’environnement Nuxt utilise-t-il pour remplacer les valeurs de runtimeConfig ?",
    "options": [
      "Préfixe APP_",
      "Préfixe VITE_",
      "Préfixe NUXT_",
      "Préfixe PUBLIC_"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt lit au runtime les variables avec le préfixe NUXT_ pour remplacer les clés correspondantes de runtimeConfig, y compris NUXT_PUBLIC_ pour les valeurs publiques.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelle commande exécute la vérification de types TypeScript dans un projet Nuxt ?",
    "options": [
      "nuxi lint",
      "nuxi compile",
      "tsc --init",
      "nuxi typecheck"
    ],
    "correctIndex": 3,
    "explanation": "nuxi typecheck vérifie les types à l’aide du .nuxt/tsconfig.json généré ; Nuxt génère aussi automatiquement les types.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Que fait le composant <DevOnly> dans Nuxt ?",
    "options": [
      "Affiche ses enfants uniquement en mode développement",
      "Affiche ses enfants uniquement en production",
      "Masque le contenu aux moteurs de recherche",
      "Charge un composant paresseusement"
    ],
    "correctIndex": 0,
    "explanation": "<DevOnly> affiche le contenu de son slot uniquement pendant le développement et le retire des builds de production, ce qui est utile pour les panneaux de débogage.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Dans Nuxt 4, quel est le répertoire source par défaut du code de l’application ?",
    "options": [
      "src/",
      "app/",
      "root/",
      "pages/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 utilise par défaut app/ comme répertoire source, tandis que server/, public/ et nuxt.config.ts restent à la racine du projet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quel énoncé décrit le mieux Nuxt dans l’écosystème Vue ?",
    "options": [
      "Il remplace Vue par un autre framework",
      "C’est uniquement une bibliothèque de composants UI",
      "C’est un méta-framework construit sur Vue qui ajoute le routage, le SSR et un moteur serveur",
      "C’est un framework CSS"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt est un méta-framework opinionné construit sur Vue qui ajoute le routage basé sur les fichiers, le rendu côté serveur, les auto-imports et Nitro.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Comment configurer une application Nuxt pour qu’elle soit rendue entièrement dans le navigateur (mode SPA) ?",
    "options": [
      "spa: true dans nuxt.config",
      "ssr: 'client' dans nuxt.config",
      "mode: 'spa' dans nuxt.config",
      "ssr: false dans nuxt.config"
    ],
    "correctIndex": 3,
    "explanation": "Définir ssr: false désactive le rendu côté serveur : Nuxt produit une seule coquille HTML et rend tout côté client.",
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
    "question": "Quelle pratique aide à protéger les sessions utilisateur dans une route serveur Nuxt ?",
    "options": [
      "Lire et définir des cookies signés sur le serveur avec les helpers h3",
      "Stocker les jetons de session dans runtimeConfig.public",
      "Exposer la session dans le payload client",
      "Désactiver les flags HTTP-only"
    ],
    "correctIndex": 0,
    "explanation": "Les sessions doivent être gérées côté serveur avec des cookies sécurisés et HTTP-only via les helpers h3 ou un module de session, et jamais exposées via runtimeConfig.public.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle approche améliore le chargement d’un composant lourd nécessaire uniquement après une interaction utilisateur ?",
    "options": [
      "L’importer de façon eager au niveau supérieur",
      "Utiliser un composant dynamique paresseux (préfixé Lazy)",
      "L’inliner dans le layout",
      "Désactiver le code splitting"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt prend en charge les composants chargés paresseusement avec le préfixe Lazy, en divisant le code en chunks séparés qui ne se chargent qu’au besoin.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quel nom de propriété définit le titre Open Graph dans useSeoMeta ?",
    "options": [
      "openGraphTitle",
      "og_title",
      "ogTitle",
      "metaTitle"
    ],
    "correctIndex": 2,
    "explanation": "useSeoMeta utilise des clés camelCase comme ogTitle et ogDescription, qu’il associe aux balises méta Open Graph correspondantes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quelle commande Nuxt construit et prérend un site statique pour le déployer sur un CDN ?",
    "options": [
      "nuxi dev",
      "nuxi prepare",
      "nuxi upgrade",
      "nuxi generate"
    ],
    "correctIndex": 3,
    "explanation": "nuxi generate produit une sortie statique prérendue via le prérendeur Nitro, adaptée aux hébergeurs statiques et aux CDN.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quel helper de @nuxt/test-utils monte un composant dans un contexte d’application Nuxt complète pour les tests unitaires ?",
    "options": [
      "mountSuspended",
      "createApp",
      "defineComponent",
      "renderPage"
    ],
    "correctIndex": 0,
    "explanation": "mountSuspended monte un composant avec le contexte Nuxt, comme les auto-imports et les plugins, pour que des composables comme useRoute fonctionnent dans les tests unitaires.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quelle section de nuxt.config configure les fournisseurs et presets de @nuxt/image ?",
    "options": [
      "images",
      "image",
      "img",
      "assets"
    ],
    "correctIndex": 1,
    "explanation": "La clé image de nuxt.config configure les fournisseurs, écrans et presets utilisés par <NuxtImg> pour optimiser les images.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "nuxt-config"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\n// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n```\n\nQue renvoie GET /api/hello ?",
    "options": [
      "Le texte brut \"Hello\"",
      "Une erreur 404",
      "L’objet JSON { \"message\": \"Hello\" }",
      "Une réponse vide"
    ],
    "correctIndex": 2,
    "explanation": "Un handler qui renvoie un objet est sérialisé automatiquement en JSON par Nitro, donc l’endpoint répond en JSON.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\n// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n```\n\nQue se passe-t-il lorsqu’un des deux incrémente count ?",
    "options": [
      "Seul ce composant se met à jour",
      "La valeur se réinitialise à chaque rendu",
      "Nuxt lève une erreur de clé en double",
      "Les deux composants voient la mise à jour car ils partagent la même clé"
    ],
    "correctIndex": 3,
    "explanation": "Les instances useState qui partagent une clé utilisent une seule référence adossée au payload, donc les changements sont visibles dans tous les composants utilisant cette clé.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n```\n\nQuelle balise méta est produite pour ogTitle ?",
    "options": [
      "<meta property=\"og:title\" content=\"Home Page\">",
      "<meta name=\"ogTitle\" content=\"Home Page\">",
      "<title>Home Page</title>",
      "<meta name=\"description\" content=\"Home Page\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta associe ogTitle à la propriété Open Graph og:title, tandis que le champ title définit le titre du document.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n```\n\nQue fait @nuxt/image avec ce composant ?",
    "options": [
      "Il affiche un img natif sans aucun changement",
      "Il génère une image optimisée, redimensionnée et chargée paresseusement",
      "Il convertit l’image en SVG",
      "Il téléverse automatiquement l’image sur un CDN"
    ],
    "correctIndex": 1,
    "explanation": "NuxtImg utilise les fournisseurs configurés pour redimensionner et optimiser l’image, et diffère son chargement grâce à l’attribut de chargement paresseux.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n```\n\nQue configure ceci ?",
    "options": [
      "Une sortie uniquement statique",
      "Le rendu côté client uniquement",
      "Une sortie serveur Node.js pour le build de production",
      "Le serveur de développement Vite"
    ],
    "correctIndex": 2,
    "explanation": "Le preset Nitro node-server construit un serveur Node.js dans .output/, adapté à un déploiement sur un hébergement Node.",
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
    "question": "```\nasync function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n```\n\nQu’est-ce qui est envoyé au serveur ?",
    "options": [
      "Une requête GET avec des paramètres de requête",
      "Une requête POST avec des données encodées en formulaire",
      "Rien, car $fetch est réservé au serveur",
      "Une requête POST avec un corps JSON { name: \"Ann\" }"
    ],
    "correctIndex": 3,
    "explanation": "$fetch avec method: \"POST\" sérialise l’objet body en JSON et l’envoie au handler server/api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "server-api"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\n// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n```\n\nQue se passe-t-il lorsqu’email est absent ?",
    "options": [
      "Il répond avec une erreur 400",
      "Il renvoie quand même { ok: true }",
      "Il redirige vers /register",
      "Il provoque une erreur de build TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "createError avec statusCode 400 produit une réponse 400, que $fetch rejette côté client et qui peut être traitée comme une erreur de validation.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n```\n\nQuel est l’effet pendant le développement ?",
    "options": [
      "Il désactive le rechargement à chaud des modules",
      "Il active la superposition Nuxt DevTools pendant le développement",
      "Il force le mode production",
      "Il supprime tous les composants"
    ],
    "correctIndex": 1,
    "explanation": "L’option devtools.enabled active la superposition Nuxt DevTools, qui inspecte les composants, les routes et les données pendant le développement.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n```\n\nQue fait l’option families dans @nuxt/fonts ?",
    "options": [
      "Elle définit des variables de couleur CSS",
      "Elle liste les routes serveur à prérendre",
      "Elle configure les familles de polices que le module doit résoudre et charger",
      "Elle définit le preset de déploiement"
    ],
    "correctIndex": 2,
    "explanation": "L’option families indique à @nuxt/fonts quelles familles de polices résoudre ; le module trouve ensuite les fichiers de police correspondants et les auto-héberge.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n```\n\nQuel est le résultat ?",
    "options": [
      "La feuille de style n’est chargée que sur la page d’accueil",
      "Nuxt échoue parce que css doit être un objet",
      "Le fichier est copié mais jamais chargé",
      "La feuille de style est incluse globalement dans chaque page"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers listés dans le tableau css de nuxt.config sont injectés globalement dans toute l’application.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n```\n\nAvec @nuxtjs/i18n installé, que fait defaultLocale ?",
    "options": [
      "Il définit l’anglais comme locale par défaut de l’application",
      "Il désactive la locale fr",
      "Il force toutes les routes sous /fr",
      "Il supprime les fichiers de traduction"
    ],
    "correctIndex": 0,
    "explanation": "defaultLocale spécifie la locale utilisée avant qu’un utilisateur en choisisse une autre, tandis que locales liste les langues prises en charge.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\nconst { data } = await useLazyFetch(\"/api/slow\")\n```\n\nEn quoi useLazyFetch diffère-t-il de useFetch ?",
    "options": [
      "Il bloque la navigation jusqu’à l’arrivée des données",
      "Il ne bloque pas la navigation et les données sont initialement non définies",
      "Il ne fonctionne que sur le serveur",
      "Il désactive la sérialisation du payload"
    ],
    "correctIndex": 1,
    "explanation": "La variante paresseuse résout la navigation immédiatement et laisse les données non définies jusqu’à la fin de la requête, pour que l’interface puisse s’afficher d’abord.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "use-fetch"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\n// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n```\n\nOù apiSecret doit-il être défini ?",
    "options": [
      "Dans runtimeConfig.public pour que le handler puisse le lire",
      "Dans app.vue",
      "Dans runtimeConfig privé de premier niveau pour rester côté serveur uniquement",
      "Dans une variable d’environnement réservée au client"
    ],
    "correctIndex": 2,
    "explanation": "Les routes serveur lisent les clés privées de runtimeConfig ; garder le secret hors de public garantit qu’il n’est jamais envoyé au client.",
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
    "question": "```\n// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n```\n\nQue fournit mountSuspended ?",
    "options": [
      "Un build de production",
      "Uniquement une session navigateur de bout en bout",
      "Un site statique",
      "Un composant monté avec le contexte Nuxt complet dans un test unitaire"
    ],
    "correctIndex": 3,
    "explanation": "mountSuspended de @nuxt/test-utils monte un composant avec les plugins Nuxt et les auto-imports disponibles dans un environnement Vitest.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nconst { data, error, pending } = await useFetch(\"/api/items\")\n```\n\nQu’est-ce qui est vrai pendant que la requête est en cours ?",
    "options": [
      "pending vaut true et data est initialement non définie",
      "pending vaut false et data est remplie",
      "Une erreur est toujours levée",
      "data est une chaîne"
    ],
    "correctIndex": 0,
    "explanation": "useFetch renvoie des références ; pending vaut true pendant le chargement et data reste non définie jusqu’à l’arrivée d’une réponse.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "use-async-data"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n```\n\nQue vaut le premier argument \"users\" ?",
    "options": [
      "La méthode HTTP",
      "Une clé utilisée pour le dédoublonnage et le payload",
      "L’URL de base",
      "Un nom de composant"
    ],
    "correctIndex": 1,
    "explanation": "La clé identifie la requête pour le dédoublonnage et la sérialisation du payload, ce qui permet sa réutilisation entre composants et lors de l’hydratation SSR.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n```\n\nComment lire apiBase dans un composant ?",
    "options": [
      "useRuntimeConfig().apiBase",
      "useConfig().apiBase",
      "useRuntimeConfig().public.apiBase",
      "process.env.API_BASE uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs publiques vivent sous runtimeConfig.public, donc on les lit via useRuntimeConfig().public.apiBase côté serveur comme côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\n// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n```\n\nQuand ceci s’exécute-t-il ?",
    "options": [
      "Uniquement sur chaque réponse serveur",
      "Uniquement après l’hydratation",
      "Uniquement en production",
      "Avant la navigation vers les routes qui utilisent ce middleware"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware de route nommé s’exécute avant la navigation pour les pages qui le déclarent, ou globalement avec le suffixe .global.ts, et navigateTo redirige l’utilisateur.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\n// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n```\n\nOù la valeur fournie est-elle disponible ?",
    "options": [
      "Uniquement côté client, via useNuxtApp().$hello",
      "Uniquement côté serveur",
      "Dans les handlers server/api",
      "Uniquement dans nuxt.config"
    ],
    "correctIndex": 0,
    "explanation": "Le suffixe .client exécute le plugin uniquement côté client, et les valeurs fournies sont exposées via useNuxtApp() avec un préfixe $.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nthrow createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n```\n\nQue fait Nuxt ?",
    "options": [
      "Il ignore l’erreur",
      "Il affiche la page d’erreur plein écran",
      "Il redirige vers la page d’accueil",
      "Il journalise seulement un avertissement"
    ],
    "correctIndex": 1,
    "explanation": "Une erreur fatale déclenche la page d’erreur Nuxt (app/error.vue) au lieu d’afficher la page courante.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\n// app/pages/users/[id].vue\nconst route = useRoute()\n```\n\nVisiter /users/42 définit route.params.id à quoi ?",
    "options": [
      "undefined",
      "[\"42\"]",
      "\"42\"",
      "\"users\""
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers de segment dynamique capturent le segment d’URL dans route.params, donc [id].vue expose id comme la chaîne \"42\".",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\ndefinePageMeta({ layout: \"admin\" })\n```\n\nQue Nuxt cherche-t-il ?",
    "options": [
      "app/pages/admin.vue",
      "components/admin.vue",
      "server/layouts/admin.vue",
      "app/layouts/admin.vue"
    ],
    "correctIndex": 3,
    "explanation": "Les métadonnées de page sélectionnent un layout par nom dans app/layouts/, donc layout \"admin\" se résout en app/layouts/admin.vue.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\n// app/components/AppButton.vue\n```\n\nComment l’utilise-t-on dans un template sans import ?",
    "options": [
      "<AppButton>",
      "<button>",
      "<app-button> uniquement",
      "<NuxtButton>"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-importe les composants de app/components/ par le nom de fichier en PascalCase, donc AppButton.vue est disponible comme <AppButton>.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "auto-imports"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\n// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n```\n\nPourquoi les pages peuvent-elles appeler useUser() directement ?",
    "options": [
      "C’est une variable globale du navigateur",
      "Nuxt auto-importe les exports de app/composables/",
      "C’est enregistré comme composant",
      "Cela exige l’installation par un plugin"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt analyse app/composables/ et auto-importe les fonctions exportées, donc useUser est disponible partout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\nconst count = ref(0)\nconst doubled = computed(() => count.value * 2)\n```\n\nPourquoi aucun import n’est-il nécessaire dans un composant Nuxt ?",
    "options": [
      "Les API Vue sont globalement disponibles dans les navigateurs",
      "Nuxt les compile en CSS",
      "Nuxt auto-importe les helpers de réactivité Vue",
      "Ils sont fournis par Nitro"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt auto-importe les API Vue courantes comme ref et computed, pour qu’on puisse les utiliser sans les importer depuis 'vue'.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nexport default defineEventHandler(() => \"pong\")\n```\n\nQuelle couche traite ce handler ?",
    "options": [
      "Vite",
      "Le routeur du navigateur",
      "Le pipeline CSS",
      "Le moteur serveur Nitro"
    ],
    "correctIndex": 3,
    "explanation": "Les routes serveur sont prises en charge par Nitro, qui renvoie la chaîne comme réponse en texte brut.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nexport default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n```\n\nQue se passe-t-il lors de requêtes répétées dans les 60 secondes ?",
    "options": [
      "La réponse en cache est réutilisée, donc time reste identique",
      "Un nouveau Date.now() est calculé à chaque fois",
      "L’endpoint renvoie 500",
      "Nuxt désactive le handler"
    ],
    "correctIndex": 0,
    "explanation": "defineCachedEventHandler met le résultat en cache pendant maxAge secondes, donc les requêtes répétées renvoient la valeur en cache au lieu de la recalculer.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n```\n\nExécuter nuxi generate fera quoi ?",
    "options": [
      "Ignorer complètement /about",
      "Prérendre /about en fichier HTML statique",
      "Servir /about uniquement au runtime",
      "Échouer car routes doit contenir des objets"
    ],
    "correctIndex": 1,
    "explanation": "La liste nitro.prerender.routes indique au générateur quelles routes rendre en HTML statique au moment du build.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n```\n\nQue produit ceci pour la requête initiale ?",
    "options": [
      "Une coquille HTML vide",
      "Uniquement du JSON",
      "Le HTML rendu sur le serveur pour la page demandée",
      "Une redirection vers /index"
    ],
    "correctIndex": 2,
    "explanation": "Avec le SSR activé, qui est la valeur par défaut, Nuxt rend la page en HTML sur le serveur pour la requête initiale, puis hydrate côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\n<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n```\n\nPourquoi utiliser ClientOnly ici ?",
    "options": [
      "Pour afficher l’heure uniquement sur le serveur",
      "Pour mettre le composant en cache",
      "Pour transformer le composant en layout",
      "Pour éviter un mismatch d’hydratation dû à une heure différente entre serveur et client"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs dépendantes du temps diffèrent entre serveur et client, ce qui provoque des mismatches d’hydratation ; ClientOnly affiche le contenu uniquement côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nconst { data } = await useAsyncData(\"posts\", fetchPosts)\n```\n\nOù les données récupérées sont-elles stockées pour l’hydratation client ?",
    "options": [
      "Dans le payload Nuxt, extrait dans un script séparé",
      "Uniquement dans le localStorage",
      "Dans un cookie",
      "Elles sont jetées après le SSR"
    ],
    "correctIndex": 0,
    "explanation": "Les résultats de useAsyncData sont sérialisés dans le payload, que Nuxt extrait dans un script pour que le client puisse hydrater sans refaire la requête.",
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
    "question": "```\n// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n```\n\nQuelle est une limite de cet état ?",
    "options": [
      "Il ne peut pas être partagé entre composants",
      "Il doit contenir des données sérialisables pour résister à l’hydratation SSR",
      "Il ne fonctionne que côté client",
      "Il exige un store Vuex"
    ],
    "correctIndex": 1,
    "explanation": "useState est sérialisé dans le payload, donc les valeurs doivent être sérialisables ; les classes complexes ou les nœuds DOM ne résisteront pas à l’hydratation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "use-state"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\n// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n```\n\nQue renvoie GET /items/7 ?",
    "options": [
      "undefined",
      "Tout le corps de la requête",
      "\"7\"",
      "Une redirection"
    ],
    "correctIndex": 2,
    "explanation": "getRouterParam lit le segment de route dynamique, donc le handler renvoie la chaîne \"7\" pour /items/7.",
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
    "question": "```\n// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n```\n\nQue fait cet endpoint ?",
    "options": [
      "Renvoie la chaîne de requête",
      "Supprime le corps",
      "N’accepte que les requêtes GET",
      "Renvoie le corps JSON de la requête au client"
    ],
    "correctIndex": 3,
    "explanation": "readBody analyse le corps de la requête entrante, et le renvoyer envoie le même JSON en réponse.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nuseSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n```\n\nQuelle balise correspond à ogImage ?",
    "options": [
      "<meta property=\"og:image\" content=\"/og.png\">",
      "<meta name=\"ogImage\" content=\"/og.png\">",
      "<img src=\"/og.png\">",
      "<link rel=\"og\">"
    ],
    "correctIndex": 0,
    "explanation": "useSeoMeta associe ogImage à la propriété Open Graph og:image, utilisée pour les aperçus de partage social.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\n// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n```\n\nQue fait start ?",
    "options": [
      "Il reconstruit l’application",
      "Il lance le serveur de production Nitro construit",
      "Il exécute les tests unitaires",
      "Il active DevTools"
    ],
    "correctIndex": 1,
    "explanation": "Après nuxt build, .output/server/index.mjs est le point d’entrée du serveur Nitro ; l’exécuter avec node démarre le serveur de production.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nawait $fetch(\"/api/health\")\n```\n\nDans un test e2e @nuxt/test-utils, que vise $fetch ?",
    "options": [
      "Uniquement une API externe",
      "Un système de fichiers fictif",
      "Le serveur de test Nuxt démarré par setup()",
      "Le DOM du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Dans les tests e2e @nuxt/test-utils, setup() démarre l’application Nuxt sur un serveur de test local et $fetch l’appelle directement.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\n<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n```\n\nQue produit la prop sizes ?",
    "options": [
      "Une seule image en pleine taille",
      "Un téléchargement uniquement en webp",
      "Une erreur, car sizes n’est pas pris en charge",
      "Plusieurs variantes d’image responsive via srcset"
    ],
    "correctIndex": 3,
    "explanation": "La prop sizes permet à NuxtImg de générer des variantes responsive et un srcset correspondant, pour que le navigateur télécharge une image de taille appropriée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "performance"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "body {\n\n```\n  font-family: \"Roboto\", sans-serif;\n}\n```\n\nAvec @nuxt/fonts installé et sans configuration supplémentaire, que se passe-t-il au build ?",
    "options": [
      "Roboto est détecté et auto-hébergé localement",
      "La déclaration est ignorée",
      "Le CSS est converti en styles inline",
      "Le build échoue"
    ],
    "correctIndex": 0,
    "explanation": "@nuxt/fonts analyse les styles à la recherche de déclarations font-family et résout puis auto-héberge automatiquement les polices web référencées.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n```\n\nLorsque app/assets/css/theme.scss existe, à quoi l’alias ~ fait-il référence ?",
    "options": [
      "Au répertoire server/",
      "À la racine du répertoire source app/",
      "Uniquement à node_modules",
      "Au répertoire public/"
    ],
    "correctIndex": 1,
    "explanation": "Dans Nuxt 4, l’alias ~ pointe vers le srcDir (app/), donc ~/assets/css/theme.scss se résout en app/assets/css/theme.scss.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "directory-structure"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\nconst { t } = useI18n()\n```\n\nDans un composant, que renvoie t(\"welcome\") avec @nuxtjs/i18n ?",
    "options": [
      "La chaîne brute \"welcome\"",
      "Un objet de route",
      "Le message traduit pour la locale courante",
      "Une classe CSS"
    ],
    "correctIndex": 2,
    "explanation": "useI18n expose t(), qui recherche la clé dans les messages de la locale courante et renvoie la chaîne traduite.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nconst heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n```\n\nQuel est le principal avantage dans Nuxt ?",
    "options": [
      "Il affiche le composant uniquement sur le serveur",
      "Il désactive l’hydratation",
      "Il met le composant en cache dans le localStorage",
      "Il divise le composant en un chunk chargé paresseusement"
    ],
    "correctIndex": 3,
    "explanation": "Les composants asynchrones et paresseux sont découpés en chunks séparés qui se chargent à la demande, ce qui réduit la taille du bundle initial.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\n// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n```\n\nComment le serveur lit-il le secret au runtime ?",
    "options": [
      "useRuntimeConfig().apiSecret",
      "useRuntimeConfig().public.apiSecret",
      "process.env.NUXT_PUBLIC_API_SECRET",
      "useCookie(\"apiSecret\")"
    ],
    "correctIndex": 0,
    "explanation": "NUXT_API_SECRET remplace la clé privée runtimeConfig.apiSecret, qui est lue sur le serveur via useRuntimeConfig().apiSecret.",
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
    "question": "```\nconst { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n```\n\nQu’accomplit la vérification de error.value ?",
    "options": [
      "Elle réessaie automatiquement la requête",
      "Elle traite un fetch échoué au lieu de laisser la page cassée",
      "Elle valide les types TypeScript",
      "Elle vide le cache"
    ],
    "correctIndex": 1,
    "explanation": "useFetch expose une référence error plutôt que de lever une erreur de façon synchrone : la vérifier permet donc de traiter les requêtes échouées et d’afficher un état d’erreur.",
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
    "question": "```\n<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n```\n\nQue fait .prevent dans ce formulaire Nuxt ?",
    "options": [
      "Il empêche le composant de s’afficher",
      "Il saute la validation",
      "Il arrête l’envoi par défaut du navigateur pour que submit() puisse le gérer",
      "Il désactive l’input"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur .prevent arrête l’envoi natif du formulaire (un rechargement de page) et laisse le gestionnaire submit envoyer les données avec $fetch.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "npx nuxi devtools\n\nQuel est l’objectif de cette commande ?",
    "options": [
      "Elle installe TypeScript",
      "Elle déploie l’application",
      "Elle génère des fichiers statiques",
      "Elle active et ouvre Nuxt DevTools dans le projet courant"
    ],
    "correctIndex": 3,
    "explanation": "La commande nuxi devtools active Nuxt DevTools pour le projet, afin que la superposition d’inspection soit disponible pendant le développement.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n```\n\nQue renvoie useRuntimeConfig().public.apiBase ?",
    "options": [
      "\"https://api.example.com\"",
      "\"/api\"",
      "undefined",
      "\"NUXT_PUBLIC_API_BASE\""
    ],
    "correctIndex": 0,
    "explanation": "NUXT_PUBLIC_API_BASE remplace la clé public.apiBase au runtime, donc la valeur d’environnement est renvoyée.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n```\n\nQuand ce module est-il chargé ?",
    "options": [
      "Uniquement dans le navigateur au runtime",
      "Par Nuxt au démarrage et au build, pour étendre l’application",
      "Uniquement lorsqu’une route est visitée",
      "Jamais, sauf s’il est importé dans un composant"
    ],
    "correctIndex": 1,
    "explanation": "Les modules listés dans nuxt.config sont installés et exécutés par Nuxt au démarrage pour ajouter des fonctionnalités, des composants et de la configuration.",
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
    "question": "```\n// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n```\n\nPourquoi étendre .nuxt/tsconfig.json ?",
    "options": [
      "Pour désactiver la vérification TypeScript",
      "Pour configurer uniquement le CSS",
      "Pour hériter des chemins générés par Nuxt et des types d’auto-import",
      "Pour supprimer la prise en charge de Vue"
    ],
    "correctIndex": 2,
    "explanation": "Le .nuxt/tsconfig.json généré contient des alias et des déclarations de types d’auto-import : l’étendre donne aux éditeurs et à tsc les bons types Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\n<DevOnly>\n  <DebugPanel />\n</DevOnly>\n```\n\nQue se passe-t-il dans un build de production ?",
    "options": [
      "DebugPanel s’affiche uniquement sur le serveur",
      "Il lève une erreur en production",
      "Il s’affiche uniquement en production",
      "DebugPanel n’est ni affiché ni livré en production"
    ],
    "correctIndex": 3,
    "explanation": "DevOnly retire son contenu des builds de production, donc les outils de débogage ne sont présents que pendant le développement.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Quelle affirmation distingue correctement un module Nuxt d'un plugin Nuxt ?",
    "options": [
      "Un module est un fichier CSS, tandis qu'un plugin est une route",
      "Un module étend Nuxt au moment du build et peut enregistrer des plugins, des composants ou des handlers serveur, tandis qu'un plugin s'exécute dans l'instance de l'application au runtime",
      "Un plugin ne peut être écrit qu'en JavaScript, tandis qu'un module doit utiliser TypeScript",
      "Les deux ne servent qu'au moment du build et aucun n'ajoute de comportement runtime"
    ],
    "correctIndex": 1,
    "explanation": "Les modules s'exécutent pendant l'initialisation de l'instance Nuxt et peuvent enregistrer de nombreux types d'artefacts. Les plugins s'exécutent dans le contexte universel de l'application et fournissent généralement des services runtime.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Quel est le rôle du répertoire généré .nuxt dans un projet Nuxt ?",
    "options": [
      "C'est le dossier où les pages écrites à la main doivent être placées",
      "Il stocke des secrets de production déployés vers les clients",
      "Il contient les types, templates et artefacts de build générés que l'outillage doit consommer plutôt que modifier à la main",
      "C'est la sortie serveur déployable produite par nuxi build"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt génère les déclarations, le tsconfig et les templates dans .nuxt. Les modifications manuelles y sont écrasées lors de la régénération, et le serveur déployable se trouve dans .output.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Qu'apporte principalement le wrapping d'un export dans defineNuxtConfig ?",
    "options": [
      "Il chiffre les valeurs secrètes du fichier de configuration",
      "Il fusionne automatiquement la configuration avec package.json",
      "Il active le rendu côté serveur pour toute l'application",
      "L'inférence typée et l'autocomplétion de l'éditeur pour les clés de configuration"
    ],
    "correctIndex": 3,
    "explanation": "defineNuxtConfig est un helper de typage. Il offre IntelliSense et une validation pour les options connues, tandis que Nuxt lit toujours l'objet brut retourné.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Quand runtimeConfig est-il préférable à une valeur codée en dur dans nuxt.config.ts ?",
    "options": [
      "Quand la valeur doit être modifiée selon le déploiement sans reconstruire l'application",
      "Quand la valeur est un template de composant Vue",
      "Quand la valeur sélectionne la stratégie de routage",
      "Quand la valeur doit être compilée dans le CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de runtime config peuvent être remplacées par des variables d'environnement au démarrage du serveur. Les littéraux codés en dur au build exigent une reconstruction pour changer.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "environment-variables"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Un fichier .env définit NUXT_PUBLIC_SITE_URL. Où cette valeur peut-elle légitimement apparaître ?",
    "options": [
      "Uniquement dans un fichier de plugin Nitro",
      "Dans le payload du navigateur, car les valeurs publiques sont exposées au client",
      "Uniquement dans des propriétés personnalisées CSS",
      "Nulle part, car Nuxt ignore les fichiers .env"
    ],
    "correctIndex": 1,
    "explanation": "Le préfixe NUXT_PUBLIC_ correspond à runtimeConfig.public, qui est sérialisé pour le client. C'est pourquoi les variables publiques ne doivent jamais contenir de secrets.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque le code importe explicitement un symbole que Nuxt auto-importerait ?",
    "options": [
      "Nuxt échoue toujours avec une erreur de déclaration en double",
      "L'import explicite est supprimé et le build échoue",
      "L'import explicite fonctionne ; l'auto-import est une commodité, pas une obligation",
      "Seule la version auto-importée peut jamais être utilisée"
    ],
    "correctIndex": 2,
    "explanation": "Les auto-imports sont des imports générés. Un import explicite depuis le module réel est du JavaScript valide que Nuxt n'a pas besoin de transformer.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quelle affirmation sur TypeScript dans un projet Nuxt est correcte ?",
    "options": [
      "Chaque fichier .vue doit utiliser lang=\"ts\" ou Nuxt refuse de builder",
      "La vérification de types s'exécute automatiquement à chaque frappe dans les builds de production",
      "Les types TypeScript ne peuvent être utilisés que dans les routes serveur",
      "TypeScript est facultatif pour les composants, et les déclarations générées typent les auto-imports et les alias lorsqu'il est utilisé"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt génère des déclarations de types pour ses conventions dans tous les cas. Les projets peuvent utiliser du JavaScript pur, mais les utilisateurs de TypeScript bénéficient d'auto-imports et d'alias typés.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Comment le composant DevOnly décide-t-il de rendre son slot ou non ?",
    "options": [
      "Il rend le slot uniquement en développement et l'omet des builds de production",
      "Il rend le slot uniquement lorsque la route est prérendue",
      "Il rend le slot uniquement côté serveur et jamais dans le navigateur",
      "Il rend le slot uniquement lorsqu'un cookie nommé dev est présent"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly est un wrapper intégré pour l'UI réservée au développement, comme les panneaux de débogage. En production, le contenu enveloppé n'est pas rendu.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Que permet le rendu hybride avec routeRules dans Nuxt ?",
    "options": [
      "Un seul mode de rendu pour toute l'application",
      "Des routes différentes utilisent des stratégies de rendu différentes, comme le SSR pour un chemin et le prérendu pour un autre",
      "Les routes contournent entièrement le router",
      "Les routes serveur rendent directement des composants Vue"
    ],
    "correctIndex": 1,
    "explanation": "routeRules attribue des options par chemin comme ssr, prerender ou swr. Cela permet à un site majoritairement statique de garder ses sections dynamiques rendues côté serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "rendering-modes",
      "nuxt-config"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que signifie le terme rendu universel dans Nuxt ?",
    "options": [
      "Chaque route doit être prérendue au moment du build",
      "Le navigateur et le serveur utilisent des arbres de composants entièrement différents",
      "Le même code de composant peut s'exécuter côté serveur pour le premier rendu puis s'hydrater dans le navigateur",
      "Seul le CSS universel peut être utilisé"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu universel exécute l'application sur le serveur pour produire le HTML, puis hydrate la même application dans le navigateur. Les parties réservées au client peuvent s'en exempter avec ClientOnly.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "ssr",
      "rendering-modes"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Quand l'hydratation a-t-elle normalement lieu sur une page SSR Nuxt ?",
    "options": [
      "Pendant nuxi build, avant l'arrivée de toute requête",
      "Uniquement après le clic de l'utilisateur sur un bouton",
      "Lorsque Nitro redémarre le serveur",
      "Après le téléchargement par le navigateur du bundle JavaScript et son attachement au HTML rendu côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "Le HTML arrive en premier, puis le bundle client se monte et réutilise le DOM du serveur. Les données récupérées côté serveur sont réutilisées depuis le payload pendant cette étape.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "En mode SPA avec ssr désactivé, qu'est-ce qui sert un lien profond comme /settings/profile sur un hébergeur statique ?",
    "options": [
      "Le router côté client gère la route après que l'hôte sert le shell de secours de la SPA",
      "Nuxt rend cette route côté serveur à chaque requête",
      "La route renvoie une 404 sauf si elle a été prérendue",
      "Nitro génère par défaut un fichier HTML distinct pour chaque lien profond"
    ],
    "correctIndex": 0,
    "explanation": "Sans SSR, il n'y a qu'un seul shell HTML. Le fallback de l'hôte le renvoie et Vue Router résout le chemin profond entièrement dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "rendering-modes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quelle affirmation sur les routes prérendues dans un build SSR normal est correcte ?",
    "options": [
      "Les routes prérendues sont régénérées à chaque requête",
      "Les routes sélectionnées sont rendues à l'avance en HTML statique tandis que d'autres routes restent dynamiques",
      "Le prérendu désactive le bundle client pour toute l'application",
      "Le prérendu ne fonctionne que lorsque ssr est faux globalement"
    ],
    "correctIndex": 1,
    "explanation": "nuxi build peut prérendre les routes choisies tandis que le reste reste rendu côté serveur. nuxi generate prérend toute l'application comme un site statique.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un preset Nitro ?",
    "options": [
      "Un preset CSS pour Tailwind dans Nuxt",
      "Une liste de routes par défaut pour le router",
      "Une cible de déploiement qui sélectionne comment la sortie serveur est packagée et exécutée",
      "Un preset de types pour les fichiers tsconfig générés"
    ],
    "correctIndex": 2,
    "explanation": "Le preset adapte la sortie Nitro à une plateforme, par exemple un serveur Node, un hébergeur statique ou un runtime edge, sans changer le code de l'application.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "En quoi un fichier dans server/routes diffère-t-il d'un fichier dans server/api ?",
    "options": [
      "Les fichiers de server/routes ne peuvent pas exporter de handler",
      "Les fichiers de server/api sont servis comme actifs statiques",
      "server/routes sert uniquement aux middlewares",
      "server/routes monte les handlers à la racine, tandis que server/api les monte sous le préfixe /api"
    ],
    "correctIndex": 3,
    "explanation": "Les deux répertoires définissent des handlers Nitro. Le dossier api ajoute le préfixe /api, tandis que routes peut servir des chemins comme /robots.txt ou /sitemap.xml.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Dans une route rule Nitro, que permet couramment une option cache avec swr activé ?",
    "options": [
      "Les réponses sont servies depuis le cache pendant qu'une revalidation en arrière-plan les rafraîchit après le TTL",
      "Chaque requête contourne le serveur et atteint la base de données",
      "La réponse n'est mise en cache que dans le localStorage du navigateur",
      "Les en-têtes de cache sont supprimés de toutes les réponses"
    ],
    "correctIndex": 0,
    "explanation": "Stale-while-revalidate sert immédiatement la réponse en cache et revalide en arrière-plan. Les requêtes suivantes voient ensuite la valeur fraîche.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "nitro"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Quel est le principal avantage de l'extraction du payload pour la navigation côté client entre pages prérendues ?",
    "options": [
      "Elle supprime le besoin de tout bundle JavaScript",
      "Le client peut récupérer un petit JSON de payload pour la route suivante au lieu de refetcher les données de page à répétition",
      "Elle désactive l'hydratation pour les routes prérendues",
      "Elle stocke les secrets serveur dans un fichier JSON public"
    ],
    "correctIndex": 1,
    "explanation": "Avec l'extraction du payload, Nuxt écrit les données de payload par route. Lors d'une navigation, le client charge ce payload au lieu de relancer les mêmes récupérations serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Dans le file routing Nuxt, que permettent ensemble app/pages/users.vue et app/pages/users/profile.vue ?",
    "options": [
      "Ils entrent en conflit et un fichier doit être supprimé",
      "Ils correspondent tous les deux à la même URL exacte",
      "Une page parente sur /users qui rend une page enfant imbriquée pour /users/profile via NuxtPage",
      "Une route serveur sur /users/profile/api"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier de page avec un dossier correspondant crée une route imbriquée. Le parent rend l'enfant via un outlet NuxtPage imbriqué.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Quel fichier de layout est appliqué automatiquement lorsqu'une page ne choisit pas de layout ?",
    "options": [
      "app/layouts/base.vue",
      "app/layouts/root.vue",
      "app/layouts/main.vue",
      "app/layouts/default.vue"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt retombe sur default.vue lorsque definePageMeta ne sélectionne pas un autre layout. Une page peut aussi s'en exempter avec layout: false.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Que fait le préfixe Lazy lorsqu'un composant est utilisé comme LazySomeComponent dans Nuxt ?",
    "options": [
      "Il charge paresseusement le code du composant uniquement lorsque le composant est rendu",
      "Il fait rendre le composant uniquement côté serveur",
      "Il désactive la vérification des props pour ce composant",
      "Il convertit le composant en route serveur"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt auto-importe les composants comme des wrappers asynchrones lorsque le préfixe Lazy est présent. Cela code-split les composants lourds jusqu'à ce qu'ils soient réellement nécessaires.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Quelle pratique décrit le mieux un composable Nuxt bien formé dans app/composables ?",
    "options": [
      "Il doit retourner une seule promise brute et jamais de refs",
      "Il suit la convention de nommage useX, encapsule une logique réutilisable et retourne des refs ou des valeurs réactives",
      "Il doit être un composant Vue avec un template",
      "Il ne peut appeler que useFetch et rien d'autre"
    ],
    "correctIndex": 1,
    "explanation": "Les composables sont des fonctions plain qui composent la réactivité Vue. La convention useX permet à Nuxt de les auto-importer par nom de fichier.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Comment contrôler l'ordre d'exécution des plugins des fichiers dans app/plugins ?",
    "options": [
      "Uniquement via l'ordre des routes dans le router",
      "L'ordre des plugins ne peut pas du tout être influencé",
      "En renommant les fichiers, par exemple avec des préfixes numériques, car les plugins s'exécutent par ordre alphabétique par défaut",
      "En ajoutant les plugins au tableau css dans nuxt.config"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt trie les fichiers de plugins par ordre alphabétique, et les préfixes numériques rendent l'ordre explicite. L'ordre compte lorsqu'un plugin s'appuie sur les valeurs d'un autre, tandis que l'ordre du router et le tableau css ne contrôlent pas les plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Qu'identifie le champ meta.name dans defineNuxtModule ?",
    "options": [
      "Le nom du fichier HTML racine",
      "La classe CSS appliquée à la racine de l'application",
      "La route utilisée par la page d'administration du module",
      "L'identité du module et sa clé de configuration sous laquelle les utilisateurs fournissent les options"
    ],
    "correctIndex": 3,
    "explanation": "meta.name et meta.configKey nomment le module dans les devtools et décident où les options utilisateur sont lues dans nuxt.config.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Comment enregistre-t-on un fichier de middleware de route comme middleware global dans Nuxt ?",
    "options": [
      "En nommant le fichier avec le suffixe .global, comme auth.global.ts",
      "En le plaçant dans server/middleware au lieu de app/middleware",
      "En l'exportant depuis nuxt.config comme globalMiddleware",
      "Le middleware global n'est pas pris en charge dans Nuxt"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers se terminant par .global.ts dans app/middleware s'exécutent à chaque navigation. Le middleware nommé doit au contraire être référencé depuis la meta de la page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Quand showError est-il préférable au simple fait de lever createError et de le rattraper soi-même dans une page ?",
    "options": [
      "Quand vous voulez que l'erreur soit journalisée mais que la page actuelle continue de se rendre normalement",
      "Quand vous voulez que Nuxt rende immédiatement la page d'erreur plein écran depuis du code de composant",
      "Quand vous voulez retourner un corps JSON depuis un handler serveur",
      "Quand vous voulez supprimer complètement l'erreur"
    ],
    "correctIndex": 1,
    "explanation": "showError déclenche la page d'erreur Nuxt depuis le code de l'application, ce qui est utile dans les pages et les composants. Les handlers serveur doivent au contraire lever createError pour que Nitro renvoie la réponse d'erreur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que permet un segment dynamique optionnel comme app/pages/users/[[id]].vue ?",
    "options": [
      "Il permet deux paramètres dans un segment séparés par deux-points",
      "Il rend le paramètre id disponible uniquement côté serveur",
      "Il correspond à la fois à /users et /users/42, rendant le segment id optionnel",
      "Il désactive le router pour la page users"
    ],
    "correctIndex": 2,
    "explanation": "Les doubles crochets marquent le segment comme optionnel. La route correspond avec et sans valeur, contrairement à un segment [id] simple qui en exige une.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Quelles informations app/error.vue reçoit-il typiquement via sa prop error ?",
    "options": [
      "Uniquement la classe CSS du composant en échec",
      "L'objet query de la route actuelle",
      "Une liste de tous les plugins enregistrés",
      "Les détails de l'erreur comme statusCode et statusMessage pour rendre une UI adaptée"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt passe l'erreur créée au composant de page d'erreur. Vérifier statusCode permet à la page d'afficher un layout 404 plutôt qu'un message générique.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Pourquoi la clé passée à useAsyncData doit-elle être stable et descriptive entre le serveur et le client ?",
    "options": [
      "Elle sert à mettre en cache, dédupliquer et transférer le résultat récupéré via le payload sous cette clé",
      "Elle devient automatiquement le chemin URL de la requête",
      "Elle définit la méthode HTTP du handler",
      "Ce n'est qu'un libellé de débogage sans effet runtime"
    ],
    "correctIndex": 0,
    "explanation": "La clé identifie le résultat asynchrone dans le payload. Une clé stable évite les récupérations en double pendant l'hydratation et lors d'appels répétés avec la même clé.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Comment useFetch réagit-il lorsque son premier argument url est une ref qui change ?",
    "options": [
      "Il ignore le changement après la fin de la première requête",
      "Il refetch par défaut parce que l'url réactive est surveillée",
      "Il lève une erreur parce que les urls doivent être des littéraux chaîne",
      "Il ne refetch que si le composant se remonte"
    ],
    "correctIndex": 1,
    "explanation": "useFetch surveille les dépendances réactives, dont une ref url. Changer la valeur déclenche une nouvelle requête sauf si le comportement de watch est personnalisé.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Quand la fonction d'initialisation passée à useState s'exécute-t-elle ?",
    "options": [
      "À chaque appel de composant, créant une valeur distincte à chaque fois",
      "Uniquement au moment du build pendant le prérendu",
      "Une fois, lorsque l'entrée d'état est créée pour la première fois, après quoi la valeur stockée est réutilisée",
      "Jamais, sauf si la valeur est assignée manuellement ensuite"
    ],
    "correctIndex": 2,
    "explanation": "useState met en cache par clé, donc l'initialiseur ne s'exécute que pour la première création. Les appels suivants avec la même clé retournent la valeur réactive existante.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Comment les recommandations Nuxt positionnent-elles useState simple par rapport à un store dédié comme Pinia ?",
    "options": [
      "useState remplace toutes les fonctionnalités d'un store, y compris le time travel des devtools",
      "Pinia ne peut pas être utilisé dans une application Nuxt",
      "useState ne fonctionne qu'à l'intérieur des handlers serveur",
      "useState convient à l'état partagé simple, tandis qu'un module de store convient à un état complexe avec actions, getters et outillage dédié"
    ],
    "correctIndex": 3,
    "explanation": "useState est intégré et compatible SSR pour les valeurs partagées simples. Les applications plus grandes ajoutent souvent Pinia via un module pour des stores structurés et des actions.",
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
    "question": "Quel helper Nitro définit le code de statut HTTP d'une réponse dans un handler ?",
    "options": [
      "setResponseStatus(event, 201) définit le statut avant que le handler ne retourne son corps",
      "setStatusCode(route, 201) ne peut être utilisé que dans un middleware",
      "setHeader(event, \"status\", 201) est la manière standard de définir la ligne de statut",
      "Retourner un nombre depuis un handler définit toujours un statut 201"
    ],
    "correctIndex": 0,
    "explanation": "setResponseStatus écrit le statut sur la réponse de l'événement. Les en-têtes simples ne définissent pas la ligne de statut, et retourner un nombre nu est traité comme du contenu de corps.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "server-api"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que représente l'objet event à l'intérieur d'un defineEventHandler Nitro ?",
    "options": [
      "Une instance de composant Vue avec props et emits",
      "Le contexte requête et réponse, y compris le chemin, les en-têtes, les cookies et les paramètres du router",
      "Le seul payload Nuxt, sans données de requête",
      "Une connexion à une base de données gérée par Nitro"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers reçoivent l'événement H3. Les helpers comme getHeader, getCookie et getRouterParam lisent tous depuis ce contexte d'événement.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "api-handlers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Où la validation des entrées d'un endpoint API doit-elle être le mieux appliquée dans une application Nuxt ?",
    "options": [
      "Uniquement dans le navigateur, car les handlers serveur font confiance au payload client",
      "Uniquement dans le CSS, en masquant les champs invalides",
      "Côté serveur dans le handler avant d'utiliser les données, en renvoyant une erreur 400 pour les entrées invalides",
      "Dans nuxt.config, sous une clé validation que Nuxt applique toujours"
    ],
    "correctIndex": 2,
    "explanation": "Les contrôles côté client améliorent l'UX mais peuvent être contournés. Les handlers serveur doivent valider les corps et les paramètres et rejeter les entrées invalides avant d'agir.",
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
    "question": "Quel helper Nitro sert à lire des données de formulaire multipart avec téléversements de fichiers ?",
    "options": [
      "readBody, qui parse chaque téléversement multipart en objet plain",
      "getQuery, qui extrait les fichiers téléversés depuis l'url",
      "useFetch avec method POST depuis le handler serveur lui-même",
      "readMultipartFormData(event), qui retourne les champs de formulaire parsés et les parties de fichier"
    ],
    "correctIndex": 3,
    "explanation": "Les corps multipart ne peuvent pas être lus comme du JSON. readMultipartFormData parse les parties, y compris les fichiers, tandis que readBody sert aux corps JSON et urlencoded.",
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
    "question": "Quelle entrée useHead crée une balise link canonical pour la page actuelle ?",
    "options": [
      "link: [{ rel: \"canonical\", href: \"https://example.com/page\" }]",
      "meta: [{ name: \"canonical\", content: \"https://example.com/page\" }]",
      "canonical: \"https://example.com/page\" comme option top-level de useHead",
      "script: [{ rel: \"canonical\", href: \"https://example.com/page\" }]"
    ],
    "correctIndex": 0,
    "explanation": "Les URLs canonical sont des éléments link, pas des éléments meta. useHead et useSeoMeta rendent tous deux les entrées link avec rel canonical dans le head du document.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Qu'est-ce que Nuxt DevTools peut aider à inspecter pendant le développement ?",
    "options": [
      "Uniquement les tailles des fichiers CSS compilés",
      "Les routes, le payload, les modules, les événements de la timeline et la runtime config de l'application en cours d'exécution",
      "Les analytiques de trafic de production des visiteurs déployés",
      "L'historique Git du dépôt"
    ],
    "correctIndex": 1,
    "explanation": "DevTools s'intègre au serveur de développement et expose la structure de l'application et les détails runtime. C'est un outil de développement, pas un service de monitoring de production.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Pour un déploiement node-server, où un changement de NUXT_PUBLIC_API_BASE doit-il prendre effet ?",
    "options": [
      "Uniquement après un nouveau nuxi generate",
      "Uniquement après avoir modifié à la main le bundle client buildé",
      "Lorsque le processus serveur démarre avec le nouvel environnement, car la runtime config est lue au runtime",
      "Il ne peut jamais changer après le premier build"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur buildé lit la runtime config depuis l'environnement au démarrage. Changer la variable et redémarrer l'applique sans rebuild.",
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
    "question": "Dans un test end-to-end avec setup() de @nuxt/test-utils, que fournit le helper url() ?",
    "options": [
      "L'adresse de déploiement de production codée en dur dans nuxt.config",
      "Un sélecteur CSS pour interroger la page testée",
      "Le chemin du fichier de la fixture de test sur le disque",
      "L'url de base du serveur de test en cours d'exécution pour que les tests puissent l'appeler avec $fetch"
    ],
    "correctIndex": 3,
    "explanation": "setup() démarre un vrai serveur Nuxt sur un port aléatoire. url() retourne son adresse de base pour que les tests e2e puissent demander des pages et des routes api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que permettent les providers d'images de @nuxt/image ?",
    "options": [
      "Servir la même source via différents backends d'optimisation comme des fichiers locaux ou un provider CDN",
      "Supprimer entièrement le besoin d'attributs width et height",
      "Stocker les images dans runtimeConfig par défaut",
      "Rendre les images uniquement côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les providers s'adaptent à des sources comme un système de fichiers local ou un service d'images externe. L'API du composant reste identique tandis que le backend de traitement change.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Pourquoi l'ajustement des fallbacks de polices dans @nuxt/fonts peut-il compter pour la stabilité du layout ?",
    "options": [
      "Les fallbacks décident du statut HTTP de la requête de police",
      "Une métrique de fallback plus proche réduit le layout shift pendant le chargement de la police web",
      "Les fallbacks désactivent globalement le préchargement des polices",
      "Les fallbacks changent automatiquement le format de fichier de police en woff2"
    ],
    "correctIndex": 1,
    "explanation": "Les fallbacks ajustés en taille approchent les métriques réelles de la police. Cela réduit le cumulative layout shift lorsque la police téléchargée remplace le fallback.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre une feuille de style globale enregistrée dans le css de nuxt.config et un style scopé dans un composant ?",
    "options": [
      "Les styles globaux sont compilés et disparaissent, les styles scopés non",
      "Les styles scopés sont chargés avant le document HTML",
      "Les styles globaux s'appliquent à toute l'application une fois enregistrés, tandis que les styles scopés se limitent au markup du composant propriétaire",
      "Les styles scopés deviennent automatiquement des handlers serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le tableau css de la config injecte les styles dans chaque page. Les styles scopés Vue réécrivent au contraire les sélecteurs pour qu'ils ne correspondent qu'aux éléments de ce composant.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que fait la stratégie prefix_except_default dans @nuxtjs/i18n ?",
    "options": [
      "Elle préfixe chaque locale, y compris la locale par défaut, dans toutes les urls",
      "Elle supprime entièrement les préfixes de locale du router",
      "Elle stocke la locale uniquement dans un cookie et jamais dans l'url",
      "Elle préfixe les urls pour les locales non par défaut tout en laissant les urls de la locale par défaut sans préfixe"
    ],
    "correctIndex": 3,
    "explanation": "Avec prefix_except_default, la locale par défaut garde des urls propres comme /about, tandis que les autres locales utilisent des chemins du style /fr/about.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "modules"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Quel choix réduit le plus directement le JavaScript initial envoyé au navigateur dans Nuxt ?",
    "options": [
      "Le code-splitting des composants et pages lourds pour que leurs chunks se chargent à la demande plutôt qu'en amont",
      "La désactivation du SSR pour chaque route",
      "L'ajout de chaque dépendance comme plugin",
      "L'enregistrement de tous les fichiers CSS comme entrées css globales"
    ],
    "correctIndex": 0,
    "explanation": "Le splitting Lazy et par route diffère le téléchargement des chunks jusqu'à leur besoin. Désactiver le SSR ou gonfler les actifs globaux peut au contraire augmenter le travail initial.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Pourquoi l'option httpOnly est-elle importante lors de la définition d'un cookie de session dans un handler Nitro ?",
    "options": [
      "Elle rend le cookie lisible par le JavaScript client",
      "Elle empêche le JavaScript client de lire le cookie, réduisant le risque de vol par script",
      "Elle chiffre la valeur du cookie avec SSL",
      "Elle empêche l'envoi du cookie en HTTPS"
    ],
    "correctIndex": 1,
    "explanation": "httpOnly masque le cookie de document.cookie. Les scripts ne peuvent pas l'exfiltrer directement, bien que le navigateur l'envoie toujours avec les requêtes.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Quel ensemble nomme correctement les principales technologies sur lesquelles Nuxt est construit ?",
    "options": [
      "React, webpack et Express comme serveur par défaut",
      "Angular, esbuild et un backend PHP séparé",
      "Vue 3, Vue Router et le moteur serveur Nitro, bundlé avec Vite en développement",
      "SvelteKit, Rollup et une couche de base de données obligatoire"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt est un méta-framework Vue. Il compose Vue Router, rend de façon universelle et utilise Nitro comme moteur serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "À quoi sert le répertoire shared/ dans un projet Nuxt 4 ?",
    "options": [
      "Les actifs statiques publics servis à la racine",
      "Uniquement les composants de pages Vue",
      "Les migrations de base de données réservées au serveur",
      "Les types et utilitaires partagés entre le code client de l'application et les handlers serveur, sans imports dans de nombreux cas"
    ],
    "correctIndex": 3,
    "explanation": "Le répertoire shared est scanné pour le code utilisable des deux côtés. Il est distinct des actifs publics et des utils réservés au serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "directory-structure"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que permet le champ extends dans nuxt.config.ts ?",
    "options": [
      "Étendre et superposer une autre config Nuxt ou un layer, en héritant de sa structure et de ses personnalisations",
      "Étendre une interface TypeScript pour les props Vue",
      "Étendre automatiquement le schéma de la base de données",
      "Étendre le head HTML avec une balise script"
    ],
    "correctIndex": 0,
    "explanation": "Les layers permettent à un projet de réutiliser une application de base ou un thème. La config qui étend hérite de la configuration superposée et peut la remplacer.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "modules"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une valeur privée top-level de runtimeConfig est lue depuis du code navigateur via useRuntimeConfig ?",
    "options": [
      "Elle est toujours exposée car toute la runtimeConfig est sérialisée",
      "Elle vaut undefined dans le navigateur car les valeurs privées sont réservées au serveur",
      "Elle n'est lisible qu'après la fin de l'hydratation",
      "Elle apparaît dans le payload sous la clé public"
    ],
    "correctIndex": 1,
    "explanation": "Seule runtimeConfig.public est sérialisée vers le client. Les valeurs privées top-level restent sur le serveur, donc les lectures navigateur retournent undefined pour elles.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "security"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Pourquoi les fichiers .env doivent-ils normalement être exclus du contrôle de version ?",
    "options": [
      "Nuxt ne peut pas lire les fichiers suivis par git",
      "Les fichiers .env suivis cassent le file-based routing",
      "Ils contiennent souvent des secrets et des valeurs propres à la machine qui ne doivent ni être partagés ni être livrés",
      "Git supprime automatiquement les fichiers .env suivis lors du push"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers d'environnement contiennent couramment des identifiants. Les exclure de git évite les fuites, tandis que des exemples documentés peuvent montrer les noms de variables requis.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { sessionSecret: \"shh\", public: { siteName: \"DocsPortal\" } }\n})\n\n// app/pages/index.vue (browser code)\nconst name = useRuntimeConfig().public.siteName\n```\n\nQuelle est la valeur de name dans le navigateur ?",
    "options": [
      "\"DocsPortal\", car les valeurs sous public sont sérialisées pour le client",
      "\"shh\", car toute valeur de runtimeConfig est envoyée au navigateur",
      "undefined, car les valeurs public sont réservées au serveur",
      "Une erreur, car siteName n'a pas été importé depuis le fichier de config"
    ],
    "correctIndex": 0,
    "explanation": "useRuntimeConfig().public expose la section publique dans le navigateur. Le sessionSecret top-level reste sur le serveur et n'est pas sérialisé.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "runtime-config",
      "nuxt-config"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\n// app/pages/blog/index.vue\n// app/pages/blog/[slug].vue\n```\n\nUn visiteur demande l'URL /blog. Quel fichier traite cette requête ?",
    "options": [
      "app/pages/blog/[slug].vue, avec slug égal à une chaîne vide",
      "Aucun des deux fichiers, car /blog nécessite une route serveur",
      "app/pages/index.vue, car toute route de dossier retombe sur l'index racine",
      "app/pages/blog/index.vue, car une page index correspond à l'URL de son dossier"
    ],
    "correctIndex": 3,
    "explanation": "Un index.vue dans un dossier sert le chemin du dossier lui-même. Le [slug].vue voisin ne traite que les chemins avec un segment supplémentaire comme /blog/hello.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "directory-structure",
      "pages"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\n// terminal\nnpx nuxi init storefront\n```\n\nQue crée l'exécution de cette commande dans un dossier vide ?",
    "options": [
      "Un seul fichier index.html sans outillage de build",
      "Un projet Nuxt scaffoldé nommé storefront avec la structure app, nuxt.config.ts et package.json",
      "Un bundle serveur de production dans le dossier courant",
      "Une bibliothèque de composants Vue publiée sur npm"
    ],
    "correctIndex": 1,
    "explanation": "nuxi init scaffold une nouvelle application Nuxt. Il génère la structure de répertoires conventionnelle et le manifeste de dépendances plutôt qu'une sortie buildée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\n// app/composables/usePrice.ts\nexport function usePrice(amount) {\n  return computed(() => \"$\" + amount.value.toFixed(2))\n}\n\n// app/pages/cart.vue\nconst formatted = usePrice(total)\n```\n\nPourquoi cart.vue n'a-t-il besoin d'aucun import pour usePrice ou computed ?",
    "options": [
      "Parce que Nuxt bundle chaque fichier du projet dans un seul scope global",
      "Parce que les imports sont toujours des erreurs dans les composants Nuxt",
      "Parce que Nuxt auto-importe les composables depuis app/composables et les helpers de réactivité Vue",
      "Parce que cart.vue les hérite du template HTML environnant"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt scanne app/composables pour les exports préfixés par use et les auto-importe. Les helpers Vue comme computed sont aussi auto-importés, donc aucun import explicite n'est requis ici.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_REGION=eu-west\n\n// nuxt.config.ts (excerpt)\nruntimeConfig: { public: { region: \"local\" } }\n```\n\nQue retourne useRuntimeConfig().public.region au runtime ?",
    "options": [
      "\"eu-west\", car la variable d'environnement remplace la valeur par défaut configurée",
      "\"local\", car les valeurs du fichier de config gagnent toujours sur .env",
      "undefined, car region n'a été définie que dans un fichier texte",
      "La chaîne \"NUXT_PUBLIC_REGION\", car les noms de variables deviennent des valeurs"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe NUXT_PUBLIC_ correspond à runtimeConfig.public.region. Les valeurs d'environnement remplacent la valeur par défaut déclarée dans nuxt.config au démarrage du serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\n// app/components/Badge.vue\n<script setup lang=\"ts\">\ndefineProps<{ label: string; tone?: \"info\" | \"warn\" }>()\n</script>\n```\n\nQuel est l'avantage de cette forme TypeScript pour la prop label ?",
    "options": [
      "Elle fait rendre le composant uniquement côté serveur",
      "Elle supprime le besoin d'une section template",
      "Elle stocke automatiquement la prop dans runtimeConfig",
      "L'éditeur et le type checker signalent les appelants qui passent un label non-chaîne"
    ],
    "correctIndex": 3,
    "explanation": "Une déclaration defineProps typée vérifie les types de props pendant le développement. Passer un nombre ou omettre le label requis est signalé avant le runtime.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "components"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<template>\n  <DevOnly>\n    <p>Build diagnostics v9</p>\n  </DevOnly>\n  <h1>Status</h1>\n</template>\n```\n\nQue se passe-t-il pour le paragraphe de diagnostics dans un build de production ?",
    "options": [
      "Il se rend pour chaque visiteur avec une légende dev",
      "Il est entièrement omis du rendu",
      "Il se rend uniquement côté serveur pendant le prérendu",
      "Il reste dans le HTML mais masqué par du CSS"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly rend son slot uniquement en développement. Le texte de diagnostics est omis de la sortie de production, tandis que le titre se rend normalement.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false,\n  routeRules: { \"/reports/**\": { ssr: true } }\n})\n```\n\nUn visiteur ouvre /reports/monthly. Comment cette page est-elle initialement rendue ?",
    "options": [
      "Entièrement dans le navigateur comme toutes les autres routes",
      "Comme un fichier statique généré pendant nuxi generate",
      "Par le serveur pour la première réponse HTML, car la route rule active le SSR pour elle",
      "Elle renvoie une erreur car le ssr ne peut pas varier par route"
    ],
    "correctIndex": 2,
    "explanation": "routeRules peut remplacer le rendu par chemin. Même avec ssr: false globalement, la règle reports réactive le SSR pour les routes correspondantes.",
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
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ Math.random() }}</p></template>\n```\n\nLe HTML serveur affiche un nombre et le navigateur en affiche ensuite un autre. Comment appelle-t-on ce problème ?",
    "options": [
      "Un mismatch d'hydratation, car le premier rendu serveur et client diffèrent",
      "Un échec d'extraction du payload, car aucun fichier JSON n'a été écrit",
      "Une erreur de preset Nitro, car la route n'a pas été prérendue",
      "Un échec de composant lazy, car le template a utilisé Math"
    ],
    "correctIndex": 0,
    "explanation": "L'hydratation attend que le premier rendu client corresponde au HTML serveur. Appeler Math.random() pendant le rendu produit des valeurs différentes de chaque côté.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false, nitro: { preset: \"static\" } })\n```\n\nSur un hébergeur statique avec un fallback SPA, un utilisateur actualise /checkout/payment. Qu'est-ce qui permet le chargement de cette URL ?",
    "options": [
      "Le rendu serveur Nitro de /checkout/payment lors de l'actualisation",
      "Un fichier HTML prérendu nommé checkout/payment.html",
      "Le composant layout qui génère la route manquante",
      "L'hôte qui sert le shell SPA, puis le router client qui résout le chemin"
    ],
    "correctIndex": 3,
    "explanation": "En mode SPA, il n'y a qu'un seul document shell. Le fallback de l'hôte statique le renvoie pour le lien profond et Vue Router gère ensuite la route dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "static-generation"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/pricing\"] } }\n})\n```\n\nAprès nuxi build, comment une requête pour /pricing est-elle servie ?",
    "options": [
      "Depuis un fichier HTML statique produit au moment du build, tandis que les autres routes restent dynamiques",
      "En réexécutant le code de la page pricing à chaque requête",
      "Depuis le localStorage du navigateur, car les pages prérendues y sont mises en cache",
      "Avec une 404, car le prérendu ne fonctionne qu'avec nuxi generate"
    ],
    "correctIndex": 0,
    "explanation": "Lister une route sous prerender la rend à l'avance dans un build normal. Les routes non listées sont toujours rendues par le serveur à la demande.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"static\" }\n})\n```\n\nQue produit nuxi build avec ce preset ?",
    "options": [
      "Un point d'entrée de serveur Node de longue durée",
      "Une image Docker contenant les migrations de la base de données",
      "Un serveur qui a besoin de secrets d'environnement pour rendre les pages",
      "Une sortie statique dans .output/public qu'un hébergeur statique peut servir directement"
    ],
    "correctIndex": 3,
    "explanation": "Le preset static package l'application pour l'hébergement statique. Il n'y a pas de processus serveur au runtime, les pages et payloads sont donc émis comme des fichiers.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "deployment"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\n// server/routes/sitemap.xml.ts\nexport default defineEventHandler(() => {\n  return \"<urlset></urlset>\"\n})\n```\n\nQuelle URL ce handler traite-t-il ?",
    "options": [
      "/sitemap.xml, car server/routes monte les handlers à la racine",
      "/api/sitemap.xml, car tout fichier serveur vit sous /api",
      "/routes/sitemap.xml, car le nom du dossier devient un préfixe",
      "Aucune URL, car les fichiers routes doivent retourner un composant Vue"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de server/routes sont montés à leur chemin depuis la racine. Le fichier sitemap.xml.ts sert donc /sitemap.xml, contrairement aux fichiers de server/api.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\n// server/api/tick.get.ts\nexport default defineCachedEventHandler(() => ({ tick: Date.now() }), { maxAge: 10 })\n```\n\nDeux requêtes arrivent à 3 secondes d'intervalle. Que reçoit la seconde ?",
    "options": [
      "Un timestamp frais calculé pour cette requête",
      "Une erreur car les handlers mis en cache ne peuvent pas être appelés deux fois",
      "Un corps vide pendant que le cache se réchauffe",
      "La même valeur tick, servie depuis le cache dans la fenêtre de 10 secondes"
    ],
    "correctIndex": 3,
    "explanation": "defineCachedEventHandler met en cache le résultat du handler pendant maxAge secondes. Une seconde requête dans cette fenêtre réutilise la réponse stockée.",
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
    "question": "```\n// Prerendered pages /guide and /guide/next with payload extraction enabled\n```\n\nUn utilisateur clique un lien depuis /guide vers /guide/next. Que récupère généralement le client pour les données de la page suivante ?",
    "options": [
      "Un nouveau rendu complet de /guide/next côté serveur",
      "Le payload JSON pour /guide/next, au lieu de répéter les mêmes récupérations de données",
      "De nouveau le bundle JavaScript complet",
      "Rien, car les pages prérendues ne peuvent pas naviguer côté client"
    ],
    "correctIndex": 1,
    "explanation": "L'extraction du payload écrit les données de payload par route au moment du build. La navigation client charge ce payload plutôt que de relancer des récupérations serveur identiques.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "performance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\n// app/pages/shop/[[category]].vue\nconst route = useRoute()\n```\n\nUn visiteur ouvre /shop sans segment final. Que vaut route.params.category ?",
    "options": [
      "La chaîne \"shop\"",
      "Un tableau contenant \"shop\"",
      "undefined, car le segment à doubles crochets est optionnel",
      "Une chaîne requise qui lève une erreur si elle manque"
    ],
    "correctIndex": 2,
    "explanation": "Les doubles crochets rendent un segment dynamique optionnel. La même page correspond à /shop sans catégorie et à /shop/books avec une catégorie.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\n// app/pages/login.vue\ndefinePageMeta({ layout: \"bare\" })\n\n// app/layouts/bare.vue exists with a header-free shell\n```\n\nQu'est-ce qui enveloppe le contenu de la page login ?",
    "options": [
      "Le layout bare, car definePageMeta le sélectionne par nom",
      "Le layout par défaut, car les layouts de page meta sont ignorés",
      "Aucun layout, car bare n'est pas un mot réservé",
      "La page d'erreur, car login n'a pas d'en-tête"
    ],
    "correctIndex": 0,
    "explanation": "La valeur layout de la page meta choisit un fichier de app/layouts par nom. Nuxt rend ce layout autour de la page via NuxtLayout.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\n// app/pages/editor.vue\n<template>\n  <button @click=\"open = true\">Edit</button>\n  <LazyRichEditor v-if=\"open\" />\n</template>\n```\n\nQuand le chunk RichEditor est-il téléchargé ?",
    "options": [
      "Uniquement pendant nuxi build, jamais au runtime",
      "Dans le bundle initial pour chaque visiteur",
      "Uniquement lorsque le serveur rend la page editor",
      "Lorsque open devient vrai et que le composant lazy est rendu pour la première fois"
    ],
    "correctIndex": 3,
    "explanation": "Le préfixe Lazy transforme le composant en wrapper asynchrone. Son code est récupéré lorsque le composant se rend réellement, pas en amont pour tous les visiteurs.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/components",
    "topics": [
      "components",
      "performance"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\n// app/composables/useViewport.ts\nexport function useViewport() {\n  const width = ref(0)\n  return { width }\n}\n\n// app/pages/gallery.vue\nconst { width } = useViewport()\n```\n\nPourquoi gallery.vue compile-t-il sans importer useViewport ?",
    "options": [
      "Parce que les fichiers de composables sont copiés dans chaque fichier de page",
      "Parce que Nuxt auto-importe les exports depuis app/composables par leurs noms préfixés par use",
      "Parce que gallery.vue est dans le même dossier que le composable",
      "Parce que le serveur injecte la fonction au moment de la requête dans les templates"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de app/composables sont scannés pour les auto-imports. Appeler useViewport par son nom fonctionne sans import manuel dans la page.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "auto-imports"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\n// app/plugins/01.theme.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { themeName: \"ocean\" } }\n})\n\n// app/pages/index.vue\nconst theme = useNuxtApp().$themeName\n```\n\nQue vaut theme après l'initialisation ?",
    "options": [
      "\"default\", car les valeurs provide sont ignorées dans les pages",
      "undefined, car les plugins ne peuvent pas fournir de chaînes",
      "\"ocean\", car le plugin l'a fourni sur l'instance Nuxt de l'application",
      "Une fonction, car provide enveloppe toujours les valeurs dans un objet plugin"
    ],
    "correctIndex": 2,
    "explanation": "Une entrée provide nommée themeName devient $themeName sur l'instance de l'application. useNuxtApp() peut la lire dans les pages et les composants après l'exécution des plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/image\"]\n})\n```\n\nQu'est-ce que l'enregistrement de ce module met à disposition de l'application ?",
    "options": [
      "NuxtImg et les composants d'images associés avec optimisation basée sur provider",
      "Un ORM de base de données pour stocker les photos téléversées",
      "Uniquement la thématisation d'images en mode sombre automatique",
      "Un remplacement du répertoire pages"
    ],
    "correctIndex": 0,
    "explanation": "Lister @nuxt/image dans modules charge ses composants et sa config. Les templates peuvent alors utiliser NuxtImg avec des tailles responsive et des providers.",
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
    "question": "```\n// app/middleware/admin.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!isAdmin()) return navigateTo(\"/denied\")\n})\n\n// app/pages/dashboard.vue\ndefinePageMeta({ middleware: \"admin\" })\n```\n\nQue se passe-t-il lors d'une navigation vers /dashboard pour un non-admin ?",
    "options": [
      "La page se rend et le middleware est journalisé comme avertissement",
      "Nuxt lève une erreur de build car admin.ts n'a jamais été référencé",
      "La route serveur pour /dashboard est supprimée",
      "Le middleware admin s'exécute et redirige la navigation vers /denied"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware nommé dans app/middleware s'exécute lorsqu'une page le liste dans definePageMeta. Retourner navigateTo depuis lui redirige la navigation en attente.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\n// app/pages/billing.vue\n<script setup>\nif (!hasActivePlan()) {\n  showError({ statusCode: 402, statusMessage: \"Payment required\" })\n}\n</script>\n```\n\nQue voit le visiteur pour un utilisateur sans plan actif ?",
    "options": [
      "La page billing avec un titre vide",
      "La page d'erreur Nuxt portant le statut 402, au lieu de la page billing",
      "Un corps de réponse JSON avec seulement statusMessage",
      "Une page blanche car setup est retourné prématurément"
    ],
    "correctIndex": 1,
    "explanation": "showError sert au code d'application comme les pages et les composants. Il passe le contrôle à la page d'erreur avec les détails de statut fournis.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/error-handling",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\n// app/pages/docs/[...slug].vue\nconst route = useRoute()\n```\n\nUn visiteur ouvre /docs/guide/install. Que vaut route.params.slug ?",
    "options": [
      "\"guide/install\" comme une seule chaîne plain",
      "Un objet avec les clés guide et install",
      "[\"guide\", \"install\"], un tableau des segments de chemin restants",
      "undefined, car les segments catch-all suppriment les paramètres"
    ],
    "correctIndex": 2,
    "explanation": "Un segment catch-all collecte chaque segment restant dans un tableau. Visiter /docs/guide/install donne donc les entrées guide et install.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\n// app/components/ProfileCard.vue\nconst { data } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n\n// app/pages/profile.vue\nconst { data: sameProfile } = await useAsyncData(\"profile-42\", () => $fetch(\"/api/users/42\"))\n```\n\nQu'est-ce qui est partagé entre les deux appels avec la même clé ?",
    "options": [
      "Un seul résultat asynchrone en cache pour la clé profile-42, au lieu de deux récupérations indépendantes",
      "La même instance exacte de composant Vue",
      "Une seule connexion HTTP réutilisée pour toutes les requêtes suivantes",
      "Rien, car les clés ne servent qu'à la journalisation"
    ],
    "correctIndex": 0,
    "explanation": "useAsyncData met en cache et déduplique par clé. Deux appels avec la même clé stable partagent le résultat récupéré stocké dans l'état du payload.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\n// app/pages/search.vue\nconst term = ref(\"shoes\")\nconst { data } = await useFetch(() => `/api/items?q=${term.value}`)\n```\n\nAprès l'assignation de term.value à \"hats\" sans watcher, que se passe-t-il par défaut ?",
    "options": [
      "useFetch refetch car la fonction d'URL réactive est une source surveillée par défaut",
      "Rien ne se passe tant que le composant de page ne se remonte pas dans le navigateur",
      "La requête n'est renvoyée qu'à la route serveur, jamais via le cache useFetch",
      "Nuxt lève une erreur car les URLs de fetch doivent être des littéraux chaîne plain"
    ],
    "correctIndex": 0,
    "explanation": "Une source d'URL réactive est surveillée par useFetch. Changer term déclenche une nouvelle requête pour la requête hats sans remonter la page.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\n// app/pages/catalogue.vue\nconst page = ref(1)\nconst { data } = await useFetch(\"/api/products\", { query: computed(() => ({ page: page.value })) })\n```\n\nLorsque page.value devient 2, quelle requête suit ?",
    "options": [
      "Aucune requête, car les options query ne sont lues que pendant le premier rendu serveur",
      "Une requête vers /api/products?page=2, car la query computed est réactive",
      "Une requête vers /api/products/2, car la query page est convertie en segment de chemin",
      "Un POST de formulaire, car les changements de page sont soumis comme des champs de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Passer un computed comme query la maintient réactive. useFetch la surveille et refetch avec page=2 lorsque la valeur change.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "composables"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\n// server/api/feedback.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  if (!body.email?.includes(\"@\")) throw createError({ statusCode: 400, statusMessage: \"Bad email\" })\n  return { ok: true }\n})\n\n// page submits { email: \"no-at-sign\" } as JSON. Quelle est la réponse ?\n```",
    "options": [
      "200 avec { ok: true }, car les handlers serveur font confiance au JSON soumis",
      "200 avec l'email renvoyé, car la validation est réservée au navigateur",
      "400 avec statusMessage \"Bad email\", car le handler valide avant de retourner un succès",
      "405, car les handlers POST ne peuvent pas lire de corps JSON dans Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Le handler lit le corps JSON et vérifie l'email avant de répondre. Les entrées invalides sont rejetées avec l'erreur 400 créée au lieu d'un corps de succès.",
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
    "question": "```\n// app/pages/pricing.vue\nuseSeoMeta({\n  title: 'Pricing plans',\n  description: 'Team and solo plans',\n  ogTitle: 'Pricing plans'\n})\n```\n\nQu'apparaît-il dans le head du document rendu pour cette page ?",
    "options": [
      "Uniquement une balise <title>, car description et ogTitle exigent des entrées link useHead manuelles",
      "Un script JSON contenant l'objet SEO à parser pour les crawlers",
      "Des balises meta stockées uniquement dans runtimeConfig jusqu'au déploiement",
      "Les balises title, meta description et Open Graph title correspondant à ces valeurs"
    ],
    "correctIndex": 3,
    "explanation": "useSeoMeta traduit ses champs en balises title et meta, dont og:title. Les valeurs sont rendues dans le head pour cette page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ devtools: { enabled: true } })\n```\n\nUn développeur lance le serveur de développement et ouvre le projet. Que fournit ce réglage ?",
    "options": [
      "L'intégration Nuxt DevTools en développement pour inspecter routes, payload et modules",
      "Des analytiques de production sur la page du déploiement live",
      "Un second router de production pour les routes serveur",
      "La génération automatique de composants Vue depuis le fichier de config"
    ],
    "correctIndex": 0,
    "explanation": "Activer devtools en développement expose le panneau DevTools. Il aide à inspecter l'application en cours d'exécution mais n'est pas un service d'analytique de production.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "nuxt-config"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\n// tests/counter.spec.ts\nimport { mountSuspended } from \"@nuxt/test-utils/runtime\"\nconst wrapper = await mountSuspended(Counter)\nawait wrapper.find(\"button\").trigger(\"click\")\nexpect(wrapper.text()).toContain(\"1\")\n```\n\nPourquoi utilise-t-on mountSuspended plutôt qu'un mount Vue plain ici ?",
    "options": [
      "Il saute l'exécution du code setup pour que le test aille plus vite",
      "Il monte avec le support Nuxt et Vue Suspense pour que l'async setup dans le contexte Nuxt fonctionne",
      "Il ne monte que les routes serveur et jamais les composants",
      "Il remplace la bibliothèque d'assertions par des assertions Nuxt"
    ],
    "correctIndex": 1,
    "explanation": "Les composants Nuxt peuvent dépendre d'un async setup et du contexte Nuxt. mountSuspended des test utils met cela en place, contrairement à un mount Vue nu.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"],\n  fonts: { families: [{ name: \"Inter\", provider: \"google\" }] }\n})\n```\n\nQue fait la visite d'une page qui utilise Inter concernant les fichiers de police ?",
    "options": [
      "Elle télécharge Inter depuis un provider de polices au runtime et le sert avec des fallbacks",
      "Elle copie une police dans chaque template de composant Vue",
      "Elle auto-héberge Inter en le convertissant automatiquement en route serveur sans provider",
      "Rien, car les familles de polices n'affectent que les types TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Le module fonts résout la famille nommée via son provider configuré. Le CSS et les fichiers de police sont livrés pour les pages utilisant Inter, avec des fallbacks pendant le chargement.",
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
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ css: [\"~/assets/base.css\", \"~/assets/theme.css\"] })\n\n// app/components/Card.vue has <style scoped>.card { border: 0 }</style>\n```\n\nOù le style .card s'applique-t-il ?",
    "options": [
      "À chaque élément avec la classe card partout dans n'importe quelle page",
      "Uniquement au serveur, car les styles scopés ne servent qu'au build",
      "Aux fichiers de payload _nuxt, pas au markup rendu",
      "Uniquement au markup du composant Card, tandis que les deux entrées css s'appliquent à toute l'application dans l'ordre"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées css globales se chargent sur chaque page dans l'ordre listé. Les styles scopés sont réécrits pour ne correspondre qu'aux éléments appartenant à Card.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "components"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\n// app/pages/about.vue (i18n setup with locales en and fr)\nconst { locale, setLocale } = useI18n()\nawait setLocale('fr')\n```\n\nQuel effet visible par l'utilisateur setLocale('fr') vise-t-il ?",
    "options": [
      "Bascule la locale active vers le français pour que les chaînes traduites et le routage reflètent fr",
      "Traduit uniquement les identifiants de code source dans le fichier de page",
      "Change la langue système du serveur pour tous les visiteurs futurs",
      "Recharge les polices en glyphes français"
    ],
    "correctIndex": 0,
    "explanation": "setLocale change le contexte de locale i18n courant. Les composants utilisant des traductions rendent alors des chaînes françaises pour ce visiteur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\n// server/api/orders.get.ts\nexport default defineEventHandler(async () => {\n  return { total: 42 } satisfies { total: number }\n})\n\n// typed client\nconst data = await useFetch<{ total: number }>('/api/orders')\n```\n\nQue donne le générique `<{ total: number }>` au code client ?",
    "options": [
      "Il valide la réponse serveur au runtime et réécrit les mauvais types",
      "TypeScript sait que data.value a une propriété total numérique",
      "Il enregistre automatiquement /api/orders comme route serveur typée",
      "Il convertit la réponse JSON en prop de composant Vue"
    ],
    "correctIndex": 1,
    "explanation": "Le générique est une assertion de type à la compilation pour le résultat du fetch. Les éditeurs et le type checking traitent alors data.value.total comme un nombre.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "typescript-support",
      "use-fetch"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly><div ref=\"mapEl\">Leaflet map</div></ClientOnly>\n</template>\n```\n\nLa bibliothèque Leaflet touche window à l'import. Pourquoi ClientOnly est-il utile ici ?",
    "options": [
      "Il fait charger Leaflet plus vite depuis un CDN",
      "Il rend le markup de la carte deux fois, une fois par côté",
      "Il empêche le code réservé au navigateur de s'exécuter pendant le rendu serveur, évitant les erreurs window",
      "Il convertit la div en handler de route serveur"
    ],
    "correctIndex": 2,
    "explanation": "ClientOnly saute le rendu de son slot côté serveur. Les bibliothèques réservées au navigateur qui accèdent à window ne s'exécutent donc qu'après hydratation côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/admin/**\": { ssr: false } }\n})\n```\n\nComment une première visite à /admin/users est-elle rendue ?",
    "options": [
      "Par le prérendu Nitro de /admin/users au moment du build",
      "Comme une page rendue côté serveur avec des données d'hydratation complètes",
      "Via un handler server/api qui retourne du HTML de template Vue",
      "Comme une page rendue côté client car ssr est désactivé pour cette route rule"
    ],
    "correctIndex": 3,
    "explanation": "La route rule désactive le SSR pour les chemins admin. Le navigateur rend ces routes après le chargement du bundle client.",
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
    "question": "```\n// server/routes/robots.txt.ts\nexport default defineEventHandler(() => {\n  return 'User-agent: *\\nAllow: /'\n})\n```\n\nQue reçoit GET /robots.txt ?",
    "options": [
      "Ce corps en texte plain, car server/routes monte le handler au chemin racine",
      "Une page Vue intitulée robots.txt",
      "Une redirection vers /api/robots.txt",
      "Une 404 car les fichiers texte ne peuvent pas être des routes serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers de server/routes sont servis à leur chemin de fichier depuis la racine. Retourner une chaîne donne ce corps texte à GET /robots.txt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-routes"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\n// server/api/version.ts\nexport default defineCachedEventHandler(() => ({ v: \"1.4\" }), { maxAge: 60, swr: true })\n```\n\nUne requête arrive à t=30s et une autre à t=61s après le début de l'expiration. Que vise swr à faire à t=61s ?",
    "options": [
      "Bloquer chaque requête jusqu'au redémarrage manuel du handler",
      "Servir immédiatement la réponse en cache v: \"1.4\" tout en revalidant en arrière-plan",
      "Supprimer la route jusqu'au prochain déploiement",
      "Retourner un corps vide pendant le réchauffage du cache, sans fallback jamais"
    ],
    "correctIndex": 1,
    "explanation": "Avec swr, les réponses en cache périmées sont servies pendant qu'un rafraîchissement en arrière-plan s'exécute. Les requêtes ne sont pas bloquées en attendant la régénération après le passage de maxAge.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-api"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ experimental: { payloadExtraction: true } })\n\n// les pages /a et /b sont prérendues. Cliquer de /a vers /b dans le navigateur va...\n```",
    "options": [
      "Toujours faire un rechargement complet et rendre /b côté serveur",
      "Récupérer de nouveau le bundle client complet avant le routage",
      "Charger le payload extrait pour /b au lieu de relancer ses récupérations de données côté serveur",
      "Échouer car l'extraction du payload désactive la navigation client"
    ],
    "correctIndex": 2,
    "explanation": "L'extraction du payload écrit le JSON de payload par route au moment du build. La navigation client peut charger ce payload au lieu de relancer les mêmes récupérations.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\n// app/pages/checkout.vue\ndefinePageMeta({ layout: false })\n\n// app/layouts/default.vue exists\n```\n\nQu'est-ce qui enveloppe la page checkout ?",
    "options": [
      "default.vue, car layout:false est ignoré lorsqu'un défaut existe",
      "app.vue uniquement, car désactiver un layout supprime aussi le shell de l'application",
      "Le layout bare inféré du mot checkout",
      "Aucun composant layout, car layout:false exempte cette page des layouts"
    ],
    "correctIndex": 3,
    "explanation": "Définir layout à false dans la page meta saute l'enveloppement NuxtLayout pour cette page. Les autres pages utilisent toujours default.vue lorsqu'elles ne s'en exemptent pas.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\n// app/middleware/require-user.ts\nexport default defineNuxtRouteMiddleware(() => {\n  if (!useCookie('session').value) return navigateTo('/login')\n})\n\n// app/pages/account.vue\ndefinePageMeta({ middleware: ['require-user'] })\n```\n\nUn visiteur anonyme navigue vers /account. Que se passe-t-il ?",
    "options": [
      "Le middleware retourne une redirection login, donc /account ne finit pas de se rendre pour lui",
      "La page account se rend et un avertissement console est journalisé",
      "La page login est rendue dans /account sans changement d'URL",
      "Nuxt supprime la route account pour les utilisateurs anonymes"
    ],
    "correctIndex": 0,
    "explanation": "Le middleware nommé s'exécute avant la fin de la navigation de la route. Retourner navigateTo redirige les visiteurs anonymes vers /login.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "security"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\n// app/pages/feed.vue\nconst { data } = await useAsyncData('feed', () => $fetch('/api/feed'), {\n  transform: (raw) => raw.items.map((i) => i.title)\n})\n```\n\nQue vaut data.value après la résolution du fetch ?",
    "options": [
      "L'objet serveur brut incluant items",
      "Un tableau de chaînes de titres d'articles produits par transform",
      "La fonction transform elle-même",
      "undefined, car les transforms ne s'exécutent que côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "L'option transform mappe la réponse brute avant son stockage. data contient donc le tableau de titres, pas l'objet items original.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\n// app/components/CounterA.vue and CounterB.vue both call:\nconst count = useState(\"shared-count\", () => 0)\n```\n\nCounterA incrémente count. Qu'affiche CounterB ?",
    "options": [
      "Son propre 0 indépendant, car chaque composant reçoit une copie",
      "Une erreur de build, car les clés useState doivent être uniques par composant",
      "La valeur partagée incrémentée, car les deux appels useState référencent le même état par clé",
      "Le 0 rendu côté serveur pour toujours, car les incréments client sont ignorés"
    ],
    "correctIndex": 2,
    "explanation": "useState déduplique par clé dans l'état de l'application. Les composants partageant une clé partagent une seule valeur réactive, donc B voit l'incrément de A.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\n// server/api/signup.post.ts\nexport default defineEventHandler(async (event) => {\n  const { age } = await readBody(event)\n  if (typeof age !== 'number' || age < 18) {\n    throw createError({ statusCode: 422, statusMessage: 'Adults only' })\n  }\n  return { created: true }\n})\n```\n\nQue reçoit POST { age: 15 } ?",
    "options": [
      "201 Created, car le handler retourne created true de toute façon",
      "200 avec { created: true }, car age n'est vérifié que dans le navigateur",
      "Une redirection vers une page réservée aux adultes générée par createError",
      "422 \"Adults only\", car le handler rejette les entrées mineures avant de créer quoi que ce soit"
    ],
    "correctIndex": 3,
    "explanation": "Le handler valide age côté serveur avant d'agir. Une soumission de 15 ans échoue au contrôle et reçoit la réponse d'erreur 422.",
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
    "question": "```\n// app/pages/hero.vue\n<template><NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" densities=\"1x 2x\" /></template>\n```\n\nQue peut faire le navigateur avec densities=\"1x 2x\" sur un écran retina ?",
    "options": [
      "Choisir la variante en taille 2x de l'image de 800px pour la garder nette",
      "Télécharger les deux variantes et les afficher empilées",
      "Ne pas charger l'image car retina n'utilise que le CSS",
      "Demander huit copies car les densities multiplient width par height"
    ],
    "correctIndex": 0,
    "explanation": "Les densities génèrent des variantes srcset en 1x et 2x. Un navigateur retina choisit la variante 2x, plus nette pour la même taille CSS.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\n// app/plugins/auth.ts\nexport default defineNuxtPlugin(() => ({ provide: { authUser: \"marta\" } }))\n\n// app/pages/home.vue\nconst user = useNuxtApp().$authUser\n```\n\nQue vaut user dans la page ?",
    "options": [
      "undefined, car provide ne fonctionne que dans les handlers serveur",
      "\"marta\", fourni par le plugin auth sur l'instance Nuxt de l'application",
      "Un objet plugin qui doit être appelé comme une fonction",
      "La chaîne \"auth\", prise du nom de fichier du plugin"
    ],
    "correctIndex": 1,
    "explanation": "Une entrée provide authUser est exposée comme $authUser sur l'instance de l'application. Les pages la lisent via useNuxtApp après l'exécution des plugins.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\n// modules/greeting/index.ts\nexport default defineNuxtModule({\n  meta: { name: \"greeting\" },\n  setup() { /* registers a component */ }\n})\n\n// nuxt.config.ts modules: [\"~/modules/greeting\"]\n```\n\nQue se passe-t-il au démarrage du serveur de développement ?",
    "options": [
      "Le fichier du module est traité comme une route de page sur /modules/greeting",
      "Nuxt ignore les modules locaux qui ne viennent pas de npm",
      "setup() s'exécute pendant l'initialisation Nuxt et enregistre ses contributions à l'application",
      "Le module greeting devient un fichier CSS dans le tableau css"
    ],
    "correctIndex": 2,
    "explanation": "Les modules listés sont chargés par Nuxt et leurs hooks setup s'exécutent. Un module local peut enregistrer composants, imports ou plugins comme un module publié.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\n// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  setCookie(event, 'session', body.token, { httpOnly: true, path: '/' })\n  return { ok: true }\n})\n```\n\nAprès login, que voit le JavaScript du navigateur pour document.cookie concernant session ?",
    "options": [
      "La valeur du token, car httpOnly rend les cookies lisibles par script",
      "Le token plus chaque autre valeur de cookie déchiffrée",
      "Un token chiffré que les scripts peuvent déchiffrer avec le flag SSL",
      "Aucune valeur session, car httpOnly la masque du JavaScript client tandis que le navigateur l'envoie toujours"
    ],
    "correctIndex": 3,
    "explanation": "httpOnly garde le cookie hors de document.cookie. Le navigateur l'attache toujours aux requêtes, mais les scripts ne peuvent pas lire le token directement.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\n// app/error.vue\nconst err = useError()\n// template button:\n<button @click=\"clearError({ redirect: '/' })\">Home</button>\n```\n\nQue fait le clic sur ce bouton après une erreur fatale ?",
    "options": [
      "Il recharge la même page d'erreur avec un nouveau code de statut",
      "Il supprime du router la route qui a causé l'erreur",
      "Il efface l'état d'erreur et navigue vers /, redémarrant le rendu normal",
      "Il envoie l'objet erreur au serveur comme une soumission de formulaire"
    ],
    "correctIndex": 2,
    "explanation": "clearError réinitialise l'état d'erreur Nuxt. Avec une option redirect, il navigue aussi, permettant à l'application de se rendre normalement depuis la page d'accueil.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "En quoi app.config.ts diffère-t-il de runtimeConfig lorsqu'une valeur doit varier selon les déploiements ?",
    "options": [
      "app.config contient des réglages applicatifs au moment du build lus avec useAppConfig, tandis que les valeurs runtimeConfig peuvent être remplacées par déploiement via des variables d'environnement sans rebuild",
      "Les valeurs app.config sont chiffrées, tandis que les valeurs runtimeConfig sont compilées dans le CSS",
      "runtimeConfig ne peut être lu que côté serveur, tandis que app.config n'est disponible que dans les fichiers CSS",
      "Les deux sont des noms interchangeables pour le même objet et aucun n'affecte le build"
    ],
    "correctIndex": 0,
    "explanation": "app.config.ts fournit des réglages au niveau application comme des valeurs de thème résolues au build et lues via useAppConfig. runtimeConfig est conçu pour les valeurs qui changent par déploiement, donc les variables d'environnement peuvent les remplacer au démarrage sans rebuild.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Un plugin définit enforce: 'pre'. Que garantit cette déclaration par rapport aux autres plugins de l'application ?",
    "options": [
      "Il ne s'exécute que côté serveur et jamais dans le navigateur",
      "Il s'exécute avant les plugins qui ne déclarent pas pre, quel que soit son nom de fichier",
      "Il s'exécute après tous les autres plugins et remplace leurs valeurs fournies",
      "Il est exécuté au moment du build au lieu de la création de l'instance de l'application"
    ],
    "correctIndex": 1,
    "explanation": "enforce: 'pre' place le plugin tôt dans la phase plugin. Les préfixes numériques de nom de fichier ordonnent les plugins au sein du même groupe d'enforcement, donc un plugin pre peut préparer des services dont les plugins suivants dépendent.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/plugins",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Un projet étend un layer qui fournit app/pages/help.vue, et le projet définit aussi app/pages/help.vue. Quelle page est utilisée ?",
    "options": [
      "Nuxt fusionne les deux templates en un seul composant de page",
      "La page du layer hérité gagne car les layers sont résolus après le projet",
      "La page du projet est utilisée car le layer du projet consommateur a priorité sur les layers hérités",
      "Nuxt échoue le build car les chemins de pages en double sont ambigus"
    ],
    "correctIndex": 2,
    "explanation": "Les layers contribuent des fichiers au projet, mais le projet top-level a la plus haute priorité. Un fichier de même chemin dans le projet masque le fichier du layer hérité au lieu de fusionner avec lui.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Pourquoi Nuxt demande-t-il aux projets de définir compatibilityDate dans nuxt.config ?",
    "options": [
      "Il sélectionne le registre npm depuis lequel le projet installe les paquets",
      "Il enregistre la date d'émission du certificat du domaine",
      "Il fait mettre à jour chaque dépendance automatiquement à cette date",
      "Il épingle l'ensemble des valeurs par défaut de comportement du framework pour que les mises à niveau ultérieures ne changent pas silencieusement la façon dont l'application est buildée ou rendue"
    ],
    "correctIndex": 3,
    "explanation": "compatibilityDate indique à Nuxt quelles valeurs par défaut de compatibilité appliquer. L'épingler permet à un projet d'adopter délibérément les nouvelles valeurs cassantes lorsqu'il est prêt, plutôt que de les recevoir via une mise à niveau routinière.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Dans nuxt.config, routeRules associe '/guides/**' à une redirection vers '/docs/**' avec un statut 308. Que se passe-t-il lors d'une visite à /guides/intro ?",
    "options": [
      "Nuxt répond par une redirection vers /docs/intro, préservant la méthode de la requête comme l'exige un 308",
      "L'ancienne URL est rendue avec le contenu de la page docs sans aucune réponse de redirection",
      "Nuxt renvoie une 404 car routeRules ne peut pas correspondre à des chemins wildcard",
      "La visite est proxifiée vers un hôte externe nommé docs"
    ],
    "correctIndex": 0,
    "explanation": "Une redirection routeRules réécrit le chemin correspondant vers sa cible et répond avec le statut configuré. Un 308 est une redirection permanente qui préserve la méthode et le corps, contrairement à un 307 temporaire.",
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
    "question": "Quel est le trait définitoire d'un fichier placé dans server/middleware ?",
    "options": [
      "Il s'exécute dans le navigateur avant le montage de chaque composant Vue",
      "Il s'exécute sur les requêtes serveur avant les routes et les handlers API, donc il peut ajouter des en-têtes, des données de contexte ou rejeter une requête tôt",
      "Il ne s'exécute qu'après l'envoi complet de la réponse au client",
      "Il transforme les templates de pages au moment du build"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware serveur se place devant chaque requête Nitro. Les handlers y partagent le même objet événement que les handlers ultérieurs, ce qui les rend adaptés à la journalisation, aux en-têtes et au rejet précoce.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "En quoi un defineNitroPlugin diffère-t-il en cycle de vie d'un plugin d'application dans une application SSR ?",
    "options": [
      "Les plugins Nitro s'exécutent par onglet navigateur, tandis que les plugins d'application s'exécutent une fois au démarrage du serveur",
      "Les deux types s'exécutent exactement une fois par requête client",
      "Un plugin Nitro s'exécute une fois au démarrage du processus serveur, tandis que les plugins d'application s'exécutent dans l'instance d'application créée pour chaque requête serveur",
      "Les plugins Nitro sont compilés dans le CSS et n'ont aucun cycle de vie runtime"
    ],
    "correctIndex": 2,
    "explanation": "Les plugins Nitro s'accrochent au processus serveur durable et enregistrent le comportement de démarrage. Les plugins d'application s'exécutent pour chaque instance d'application universelle, une nouvelle sur le serveur par requête et une dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "nitro",
      "plugins"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Une préférence doit survivre aux rechargements de page et être lisible pendant le SSR à la requête suivante. Quel stockage convient mieux que useState seul ?",
    "options": [
      "Une variable plain au niveau module dans un composant de page",
      "Une propriété personnalisée CSS définie dans nuxt.config",
      "Le localStorage lu pendant le premier rendu SSR",
      "Une valeur adossée à un cookie comme useCookie, car le navigateur l'envoie avec chaque requête et Nuxt peut la lire et l'écrire côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "useState est un état universel en mémoire, donc un rechargement recommence à zéro. useCookie persiste la valeur dans un cookie que le navigateur renvoie, permettant au serveur et au client de lire la même préférence.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "state-management"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que permet globalement sameSite: 'lax' sur un cookie ?",
    "options": [
      "Le cookie n'est jamais envoyé à aucun serveur, y compris les requêtes same-site",
      "Le cookie est envoyé sur les requêtes same-site et les navigations GET cross-site top-level, mais généralement retenu sur les POST cross-site",
      "Le cookie est envoyé sur chaque requête cross-site quelle que soit la méthode",
      "La valeur du cookie est supprimée dès que l'onglet reçoit le focus"
    ],
    "correctIndex": 1,
    "explanation": "Lax est un juste milieu : les requêtes same-site portent toujours le cookie, et une navigation GET top-level depuis un autre site peut aussi le porter, tandis que les POST cross-site généralement non. Cela réduit l'exposition CSRF mais n'est pas une défense complète à lui seul.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Une page rend Math.random() directement dans son template pendant le SSR. Quel résultat client attend-on ?",
    "options": [
      "Le HTML serveur et le premier rendu client diffèrent, causant un mismatch d'hydratation et un nouveau rendu client de ce contenu",
      "Nuxt accepte silencieusement la différence et garde la valeur serveur indéfiniment",
      "La valeur aléatoire est régénérée à l'identique côté client",
      "Le SSR est automatiquement désactivé pour toute l'application"
    ],
    "correctIndex": 0,
    "explanation": "L'hydratation attend que le premier rendu client corresponde au HTML serveur. Une nouvelle valeur aléatoire casse cette correspondance, donc Vue signale un mismatch et re-rend le contenu affecté côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Avec l'extraction du payload activée, quels fichiers supplémentaires sont émis pour les pages prérendues qui utilisent la récupération de données ?",
    "options": [
      "Des copies de chaque fichier source dans server/api",
      "Des feuilles de style d'impression pour chaque route prérendue",
      "Des fichiers JSON de payload distincts que le client peut charger pendant la navigation au lieu d'intégrer chaque payload en ligne dans le HTML",
      "Des dumps de base de données contenant les lignes récupérées"
    ],
    "correctIndex": 2,
    "explanation": "L'extraction du payload écrit les données sérialisées pour les pages prérendues dans des fichiers autonomes. La navigation client peut récupérer juste le payload dont elle a besoin plutôt que de re-parser un gros script en ligne par page.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Dans les options nitro.prerender, que change failOnError: true pendant un build de production ?",
    "options": [
      "Les pages prérendues sont supprimées après la fin du build",
      "Les erreurs sont converties en redirections vers la page d'erreur",
      "Le prérendeur réessaie chaque route en échec trois fois",
      "Le build échoue lorsqu'une route prérendue lève une erreur, au lieu de se terminer avec une page manquante ou cassée"
    ],
    "correctIndex": 3,
    "explanation": "Sans failOnError, une route cassée peut entrer dans un build réussi comme un fichier incomplet. L'activer transforme les erreurs de prérendu en échecs de build pour que le problème soit attrapé avant le déploiement.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "nitro"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Qu'est-ce qui est rendu pendant qu'un wrapper ClientOnly attend le montage client, si un slot fallback est fourni ?",
    "options": [
      "Le contenu enveloppé rendu côté serveur avec un avertissement",
      "Le contenu fallback, remplacé par le contenu enveloppé après le montage du composant dans le navigateur",
      "Rien du tout, et fournir un slot fallback est une erreur",
      "La page d'erreur définie dans app/error.vue"
    ],
    "correctIndex": 1,
    "explanation": "ClientOnly saute le rendu serveur de son contenu. Jusqu'au montage client, il affiche le slot fallback lorsqu'il est fourni, puis échange avec le contenu réel.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Comment une application peut-elle donner à useRuntimeConfig().public.siteName un type chaîne précis au-delà de l'inférence depuis les valeurs par défaut configurées ?",
    "options": [
      "En castant chaque accès à any dans chaque composant",
      "En déplaçant siteName dans une variable CSS",
      "En augmentant les types du schéma runtime config Nuxt dans un fichier de déclaration pour que les valeurs publiques soient connues de TypeScript",
      "En désactivant le mode strict dans tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "L'augmentation TypeScript des interfaces de schéma Nuxt permet au projet de déclarer la forme de sa runtime config. Les éditeurs et le typecheck savent alors que siteName existe et est une chaîne même lorsque l'inférence est incomplète.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Une équipe garde des helpers de formatage partagés dans app/utils/format/. Quelle config les enregistre pour l'auto-import comme les composables ?",
    "options": [
      "Les ajouter au tableau css dans nuxt.config",
      "Lister le répertoire dans routeRules",
      "Les déplacer dans public/ pour qu'ils soient servis comme actifs",
      "Lister ce répertoire dans imports.dirs dans nuxt.config pour que Nuxt scanne et auto-importe ses exports"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt auto-importe les répertoires connus par défaut, et imports.dirs étend ce scan à des dossiers personnalisés. Les exports d'un répertoire enregistré peuvent alors être utilisés sans imports explicites.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Un composable lit window.innerWidth au moment du setup sur une page SSR. Qu'est-ce qui casse ?",
    "options": [
      "window est undefined pendant le rendu serveur, donc l'accès réservé au navigateur doit être différé au montage ou gardé",
      "Nuxt polyfille automatiquement window côté serveur avec la largeur client",
      "innerWidth est disponible côté serveur via useRuntimeConfig",
      "La page devient un fichier statique au moment du build"
    ],
    "correctIndex": 0,
    "explanation": "Le code universel s'exécute d'abord côté serveur, où les globaux navigateur comme window n'existent pas. Les composables ayant besoin de window doivent le lire après le montage ou derrière une garde côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Quand un middleware de route global s'exécute-t-il dans Nuxt ?",
    "options": [
      "Uniquement sur les navigations côté client après le premier chargement",
      "À la navigation initiale ainsi que sur les navigations client ultérieures, sauf s'il s'exempte délibérément du premier chargement",
      "Uniquement pendant le build de production",
      "Uniquement lorsqu'un composant de page l'appelle manuellement"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware global garde chaque changement de route y compris le premier, c'est pourquoi il convient aux contrôles d'authentification. Un middleware qui doit sauter l'hydratation peut inspecter le contexte Nuxt et retourner tôt.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Un layout lève createError avec fatal: true pendant le SSR. Où finit l'utilisateur ?",
    "options": [
      "Le layout est sauté et la page nue se rend sans chrome",
      "Nuxt réessaie la requête une fois puis rend la page",
      "L'erreur est journalisée et une réponse 200 vide est envoyée",
      "Nuxt rend la page d'erreur au niveau application, en utilisant app/error.vue lorsqu'elle est définie, au lieu du layout et de la page normaux"
    ],
    "correctIndex": 3,
    "explanation": "Une erreur fatale interrompt le rendu normal de tout l'arbre de l'application, layouts inclus. Nuxt retombe sur la page d'erreur top-level pour présenter l'échec de façon cohérente.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Pourquoi définir title et meta dans le setup de la page est-il préférable à les ajouter dans un composant qui se monte après interaction utilisateur ?",
    "options": [
      "Les composants montés tard ne peuvent pas du tout utiliser useHead",
      "Les entrées head du setup sont incluses dans le HTML SSR initial, tandis que les entrées montées tard arrivent après que les crawlers et le premier paint ont déjà vu la page",
      "Les balises meta ajoutées tard sont automatiquement supprimées par le navigateur",
      "useHead ne fonctionne que dans le middleware serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les entrées head enregistrées pendant le setup sont sérialisées dans le HTML rendu côté serveur. Les entrées ajoutées après interaction manquent la première réponse, donc les crawlers et le premier paint voient une page sans elles.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "ssr"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Dans Nuxt DevTools, qu'aide l'onglet Modules à vérifier pour un développeur ?",
    "options": [
      "Quelles vulnérabilités npm existent dans node_modules",
      "Quelles pages ont été prérendues pendant le dernier build",
      "Quels modules sont chargés et la configuration que chaque module a résolue pour l'application actuelle",
      "Quelles routes ont renvoyé un 500 en production la semaine dernière"
    ],
    "correctIndex": 2,
    "explanation": "La vue Modules liste les modules actifs dans l'application en cours d'exécution avec leurs options résolues. Cela rend visibles les modules mal configurés ou manquants sans lire toute la chaîne de config.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "modules"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que permet mockNuxtImport de @nuxt/test-utils à un test unitaire de faire avec un composable auto-importé ?",
    "options": [
      "Remplacer son implémentation par un double de test, car le mock est hoisté et enregistré auprès de l'environnement de test Nuxt",
      "Supprimer le fichier du composable avant l'exécution du test",
      "Exécuter le composable dans un vrai serveur de production",
      "Générer les types TypeScript du composable"
    ],
    "correctIndex": 0,
    "explanation": "mockNuxtImport enregistre un mock factory pour un helper auto-importé afin que les tests puissent substituer un comportement contrôlé. Comme les auto-imports sont réécrits à la transformation, le mock doit être hoisté comme les autres mocks de test.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "composables"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que fournit principalement le choix d'un preset zéro-config comme vercel ou netlify pour un build Nuxt ?",
    "options": [
      "Des crédits d'hébergement gratuits pour le projet",
      "L'achat automatique d'un domaine personnalisé",
      "Un build réservé au navigateur sans sortie serveur",
      "Une sortie de build adaptée à cette plateforme pour que le déploiement n'exige aucun adaptateur serveur écrit à la main"
    ],
    "correctIndex": 3,
    "explanation": "Les presets Nitro façonnent la sortie de build pour une plateforme cible, y compris ses conventions serverless ou edge. Un preset zéro-config signifie que la sortie est déjà sous la forme attendue par la plateforme.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Dans @nuxt/fonts, pourquoi font-display: swap peut-il causer un flash visible du texte de fallback ?",
    "options": [
      "Swap télécharge la police deux fois et retarde le premier paint",
      "Swap affiche immédiatement le texte de fallback et le remplace à l'arrivée de la police web, échangeant un bref changement de style contre un texte lisible plus tôt",
      "Swap désactive entièrement la police jusqu'au rechargement",
      "Swap force le navigateur à utiliser un fallback monospace pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "font-display: swap privilégie le texte lisible sur la correspondance avec la typographie finale. Le fallback est affiché immédiatement et échangé contre la police web à son arrivée, ce qui peut brièvement changer le layout.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Quand NuxtPicture de @nuxt/image est-il préférable à NuxtImg ?",
    "options": [
      "Quand l'image ne doit pas être optimisée du tout",
      "Quand il n'existe qu'un seul bitmap de taille fixe",
      "Quand une direction artistique est nécessaire, car NuxtPicture peut servir des recadrages ou images différents via des sources picture selon les conditions du viewport",
      "Quand l'image est référencée depuis des handlers server/api"
    ],
    "correctIndex": 2,
    "explanation": "NuxtImg rend un seul élément image responsive. NuxtPicture émet un élément picture avec plusieurs sources, donc différents recadrages peuvent être servis aux viewports étroits et larges.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Une feuille de style globale enregistrée dans nuxt.config se termine par .scss mais ses fonctionnalités Sass ne compilent pas. Que manque-t-il dans une configuration Nuxt typique basée sur Vite ?",
    "options": [
      "Le paquet préprocesseur Sass doit être installé pour que Vite puisse traiter les fichiers .scss",
      "Le fichier doit être déplacé dans server/assets",
      "Sass est activé en ajoutant le fichier à routeRules",
      "La feuille de style doit être importée depuis un plugin à la place"
    ],
    "correctIndex": 0,
    "explanation": "Vite délègue le traitement .scss au paquet sass lorsqu'il est présent. Sans cette dépendance, le fichier n'est pas traité comme du Sass, même si Nuxt l'inclut dans le tableau css.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Qu'est-ce qui a changé concernant l'emplacement par défaut du code d'application dans Nuxt 4 par rapport à la racine d'un projet Nuxt 3 ?",
    "options": [
      "Tout le code d'application vit toujours à la racine du dépôt et app/ ne sert qu'aux actifs",
      "Le répertoire source par défaut est app/, tandis que server/ et public/ restent au niveau top-level du projet",
      "Pages, composants et composables doivent tous être placés dans server/",
      "Nuxt 4 exige que chaque fichier vive sous src/ à la place"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 4 définit srcDir par défaut à app/, donc pages, layouts, composants et composables y vivent. server/ pour Nitro et public/ pour les actifs statiques restent à la racine du projet.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure",
    "topics": [
      "nuxt-intro",
      "directory-structure"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "runtimeConfig.public.api a une valeur baseUrl imbriquée. Quelle variable d'environnement la remplace au runtime ?",
    "options": [
      "NUXT_PUBLIC_API.BUEL_URL avec un point dans le nom",
      "PUBLIC_API_BASEURL",
      "NUXT_API_BASEURL seulement, car les clés imbriquées ne peuvent pas être remplacées",
      "NUXT_PUBLIC_API_BASEURL, formé en mettant en majuscules le chemin runtimeConfig imbriqué après le préfixe NUXT_"
    ],
    "correctIndex": 3,
    "explanation": "Les remplacements d'environnement reflètent le chemin runtimeConfig : le préfixe NUXT_ est suivi de PUBLIC puis de chaque clé imbriquée en majuscules, jointes par des underscores. Différents déploiements peuvent donc changer des valeurs publiques imbriquées sans rebuild.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Pourquoi exécuter nuxi prepare en CI avant un job de typecheck autonome ?",
    "options": [
      "Il builde le serveur de production dans .output",
      "Il installe les paquets Sass et PostCSS",
      "Il génère les types .nuxt et le tsconfig que le tsconfig du projet étend, pour que le typechecking puisse résoudre les types Nuxt sans démarrer un serveur de dev",
      "Il prérend chaque route dans routeRules"
    ],
    "correctIndex": 2,
    "explanation": "nuxi prepare génère le dossier .nuxt, y compris le tsconfig et les déclarations de types que les autres fichiers étendent. Une étape de typecheck CI a besoin que ces fichiers générés existent d'abord.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/typescript",
    "topics": [
      "typescript-support",
      "directory-structure"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "En quoi envelopper l'UI de débogage dans DevOnly diffère-t-il de vérifier import.meta.dev dans un composant ?",
    "options": [
      "DevOnly supprime son sous-arbre du rendu et de la sortie de production, tandis qu'un flag écrit à la main doit encore être géré par chaque composant qui l'utilise",
      "DevOnly n'est qu'un style visuel appliqué dans les navigateurs de développement",
      "Les vérifications import.meta.dev s'exécutent sur le serveur de production pour journaliser les erreurs",
      "Les deux affirmations sont identiques car Nuxt remplace l'une par l'autre automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "DevOnly est une garde intégrée que Nuxt comprend au moment du build, donc le contenu enveloppé est exclu de la production. Les flags manuels dispersent la même décision dans les composants et sont faciles à oublier dans un enfant imbriqué.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "performance"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Quel est le principal compromis SEO du réglage de ssr: false pour une page marketing publique ?",
    "options": [
      "Le HTML initial est principalement un shell d'application, donc le contenu significatif n'apparaît qu'après l'exécution du JavaScript",
      "Les moteurs de recherche reçoivent un fichier HTML statique avec tout le contenu déjà rendu",
      "Les balises meta sont dupliquées sur chaque route",
      "La page ne peut plus être déployée sur un CDN"
    ],
    "correctIndex": 0,
    "explanation": "Avec le SSR désactivé, le serveur envoie un shell et le navigateur construit la page. Les crawlers qui reposent sur la première réponse voient peu de contenu, ce qui affaiblit l'indexation et les aperçus sociaux pour les pages publiques.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "spa",
      "seo-meta"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Quand bloquer le rendu de page sur await useAsyncData est-il préférable à une variante lazy ?",
    "options": [
      "Chaque fois que les données ne servent qu'à un graphique analytics après interaction",
      "Lorsque le rendu ne doit jamais attendre aucune requête quelles que soient les circonstances",
      "Quand le handler ne doit s'exécuter que dans le navigateur",
      "Quand les données récupérées doivent être présentes dans le premier HTML pour le SEO, les aperçus partagés ou le premier paint"
    ],
    "correctIndex": 3,
    "explanation": "Attendre un fetch universel dans setup retarde le rendu jusqu'à la résolution des données, donc le HTML serveur les contient déjà. Les variantes lazy rendent d'abord et remplissent les données ensuite, ce qui convient au contenu secondaire.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "ssr"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Que permet definePageMeta({ alias: \"/home\" }) sur la page index ?",
    "options": [
      "Il redirige /home vers / et change l'URL visible",
      "Il désactive la route index et la remplace par /home",
      "Il enregistre /home comme chemin alternatif qui rend le même composant de page sans redirection",
      "Il crée une seconde copie du fichier de page dans app/pages"
    ],
    "correctIndex": 2,
    "explanation": "Un alias est un chemin de route supplémentaire pointant vers le même enregistrement de page. La barre d'adresse garde /home, et aucun fichier de page supplémentaire ni règle de redirection n'est nécessaire pour l'orthographe alternative.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Un composant racine rend <NuxtLayout name=\"bare\"> tandis qu'une page définit layout: \"docs\" dans definePageMeta. Quel layout gagne ?",
    "options": [
      "La prop name explicite sur NuxtLayout, car elle remplace le layout sélectionné par la page meta",
      "Le layout de la page meta, car la page meta surpasse toujours les props de template",
      "Aucun, car mélanger les deux mécanismes est une erreur",
      "Le layout par défaut, car les deux sélecteurs sont ignorés ensemble"
    ],
    "correctIndex": 0,
    "explanation": "NuxtLayout choisit le layout depuis sa prop name lorsqu'elle est donnée. La page meta fournit le layout uniquement lorsque le composant n'en nomme pas un explicitement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Pourquoi app/error.vue doit-il éviter de réutiliser le layout par défaut qui a pu causer l'échec ?",
    "options": [
      "Nuxt interdit tout markup dans les pages d'erreur",
      "Les layouts sont toujours rendus deux fois dans les pages d'erreur",
      "La page d'erreur est rendue dans le layout automatiquement",
      "La page d'erreur remplace tout l'arbre de l'application sans layout, donc imbriquer délibérément un layout suspect risque de répéter l'échec"
    ],
    "correctIndex": 3,
    "explanation": "Une erreur fatale affiche le composant d'erreur top-level au lieu du layout et de la page normaux. Garder ce template autonome évite de réentrer dans le chemin de code qui vient d'échouer.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-page",
      "error-handling"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Dans app/pages/ferries/[id].vue, un visiteur ouvre /ferries/07. Quel type et quelle valeur a route.params.id ?",
    "options": [
      "Le nombre 7, car les segments dynamiques sont parsés comme entiers",
      "Undefined, car les zéros en tête invalident le segment",
      "Un tableau contenant la chaîne \"07\"",
      "La chaîne \"07\", car les paramètres de route sont toujours des chaînes et doivent être parsés par la page si un nombre est nécessaire"
    ],
    "correctIndex": 3,
    "explanation": "Vue Router expose les segments capturés comme des chaînes. Le code ayant besoin d'un identifiant numérique doit convertir la chaîne lui-même plutôt que de supposer que le router l'a coercée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Que fait l'appel à la fonction refresh retournée par useAsyncData lorsqu'une valeur de payload existe déjà ?",
    "options": [
      "Il supprime la route et navigue vers la même page",
      "Il ne fonctionne qu'avant la fin du premier fetch",
      "Il réexécute le handler et met à jour les refs data et status même si une valeur en cache était disponible",
      "Il écrit la valeur actuelle dans un cookie pour les rechargements"
    ],
    "correctIndex": 2,
    "explanation": "refresh contourne délibérément le résultat en cache et relance le fetcher. C'est le moyen explicite de forcer des données fraîches après une mutation ou lorsque la source sous-jacente a changé.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "À quoi servent les options onRequest et onResponse de useFetch ?",
    "options": [
      "Elles enregistrent des callbacks qui s'exécutent autour de la requête pour ajouter des en-têtes et inspecter les réponses avant le stockage du résultat",
      "Elles ne s'exécutent que pendant le build de production",
      "Elles remplacent le composant de page pendant le SSR",
      "Ce sont des noms pour les dossiers de sortie serveur et client"
    ],
    "correctIndex": 0,
    "explanation": "onRequest s'exécute avant l'envoi, là où les en-têtes ou valeurs de query peuvent être ajustés. onResponse s'exécute à l'arrivée de la réponse, avant transform et assignation, pour vérifier centralement le statut ou les en-têtes.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "api-handlers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Pourquoi useState ne fuite-t-il pas de valeurs entre deux requêtes SSR concurrentes traitées par le même processus serveur ?",
    "options": [
      "Les valeurs useState sont stockées dans des cookies partagés par tous les visiteurs",
      "Chaque requête obtient sa propre instance Nuxt et payload, donc l'état créé pour une requête n'est visible par aucune autre",
      "Nuxt sérialise tout l'état sur disque entre les requêtes",
      "Les clés useState sont supprimées à l'arrivée d'une seconde requête"
    ],
    "correctIndex": 1,
    "explanation": "Le rendu universel crée une nouvelle instance d'application par requête. useState enregistre les valeurs sur cette instance et son payload, gardant les requêtes concurrentes isolées les unes des autres.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Avec @pinia/nuxt installé, comment l'état de store créé pendant le SSR atteint-il le navigateur ?",
    "options": [
      "Le navigateur réexécute chaque action de store au chargement",
      "L'état est écrit dans le localStorage par le serveur",
      "Les stores Pinia sont convertis en propriétés personnalisées CSS",
      "Le module sérialise l'état du store dans le payload pour que le store client soit réhydraté avec les valeurs serveur"
    ],
    "correctIndex": 3,
    "explanation": "L'intégration Nuxt Pinia transfère l'état du store via le payload comme les autres états universels. Le client hydrate ses stores depuis ce snapshot au lieu de tout refetcher au montage.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Pour server/api/boats/[id].get.ts, quels helpers lisent le segment id et une valeur de query ?units=km ?",
    "options": [
      "readBody pour l'id et getHeader pour units",
      "getCookie pour les deux valeurs",
      "getRouterParam(event, \"id\") pour le segment et getQuery(event) pour la chaîne de query",
      "useRoute().params fonctionne dans les handlers Nitro sans l'événement"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers Nitro reçoivent l'objet événement H3. Les segments dynamiques de nom de fichier sont des paramètres du router, tandis que la chaîne de query est parsée séparément avec getQuery.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Quel helper Nitro ajoute une autre valeur à un en-tête de réponse multi-valeurs sans remplacer les valeurs déjà définies ?",
    "options": [
      "setResponseStatus",
      "appendHeader",
      "getRouterParam",
      "readBody"
    ],
    "correctIndex": 1,
    "explanation": "appendHeader ajoute une valeur à côté des valeurs existantes, ce dont des en-têtes comme Set-Cookie ou Cache-Control à plusieurs entrées ont besoin. Définir le même en-tête à nouveau remplacerait la valeur antérieure.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Qu'ajoute readValidatedBody avec un schéma Zod par rapport à un readBody manuel suivi de vérifications typeof dans un handler Nitro ?",
    "options": [
      "Il rend un formulaire Vue pour les champs manquants",
      "Il stocke le corps dans useState pour le client",
      "Il saute le parsing et retourne le flux brut",
      "Il parse et valide le corps contre le schéma, produisant un échec de requête d'erreur de validation avant que le handler ne continue avec des données invalides"
    ],
    "correctIndex": 3,
    "explanation": "Les helpers de corps validé combinent parsing, vérification du schéma et un échec cohérent de type 400 en une étape. Le handler travaille alors avec des données qui satisfont déjà le schéma au lieu de revérifier chaque champ à la main.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "validation",
      "api-handlers"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Lors de l'envoi d'un objet FormData avec $fetch, pourquoi l'appelant ne doit-il pas définir un en-tête Content-Type manuellement ?",
    "options": [
      "$fetch rejette tout corps avec des en-têtes attachés",
      "Les corps FormData ne peuvent être envoyés que par des éléments form natifs",
      "Le runtime doit générer le Content-Type multipart incluant son paramètre boundary, qu'une valeur manuelle omettrait ou corromprait",
      "Les handlers serveur ne peuvent pas lire les corps multipart envoyés par $fetch"
    ],
    "correctIndex": 2,
    "explanation": "Les requêtes multipart ont besoin d'une boundary correspondant aux séparateurs du corps. L'implémentation fetch crée cette boundary et cet en-tête ensemble, donc remplacer Content-Type à la main casse le parsing côté serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "use-fetch"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Que produit un titleTemplate comme '%s | Ferry Tales' dans useHead pour une page intitulée 'Timetables' ?",
    "options": [
      "Le titre du document \"Timetables | Ferry Tales\"",
      "Un titre littéral contenant le texte %s inchangé",
      "Deux éléments title, un pour chaque segment",
      "Aucun titre, car les templates désactivent le titre de la page"
    ],
    "correctIndex": 0,
    "explanation": "titleTemplate enveloppe le titre de page en remplaçant son placeholder. Les pages continuent de fournir le titre court tandis que le template ajoute le suffixe de site partagé de façon cohérente.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Un développeur soupçonne des données périmées après navigation. Quelle vue Nuxt DevTools inspecte les clés de payload sérialisées pour la route actuelle ?",
    "options": [
      "La liste de configuration de l'onglet Modules",
      "La vue Payload montrant les données que Nuxt a sérialisées pour l'hydratation et la navigation",
      "La liste de fichiers des routes serveur",
      "Le panneau d'ordre source CSS"
    ],
    "correctIndex": 1,
    "explanation": "Le payload contient les données async indexées par les composables qui les ont récupérées. Inspecter ces clés montre si la navigation a réutilisé une entrée en cache ou en a récupéré une fraîche.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que permet registerEndpoint de @nuxt/test-utils à un test unitaire de faire ?",
    "options": [
      "Déployer une nouvelle route API en production",
      "Générer un schéma OpenAPI depuis les handlers",
      "Remplacer un composant de page pendant le SSR",
      "Stubber un endpoint serveur pour que le code testé reçoive des réponses contrôlées sans vrai serveur Nitro"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint installe un handler factice pour une URL dans l'environnement de test Nuxt. Les composants et composables peuvent alors exercer leur logique de fetch contre des réponses déterministes.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Que retourne useSwitchLocalePath de @nuxtjs/i18n ?",
    "options": [
      "Le texte traduit pour le nom de la route actuelle",
      "Une promise qui change immédiatement la langue active",
      "Le chemin localisé pour la route actuelle dans une autre locale, adapté à un href de lien",
      "La liste des noms de cookies utilisés par la session"
    ],
    "correctIndex": 2,
    "explanation": "useSwitchLocalePath construit l'URL que la page actuelle aurait dans une locale choisie sans naviguer. La rendre comme href de lien permet au navigateur d'effectuer le changement comme une navigation normale.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Pourquoi mapper un échec interne vers un statusMessage générique dans createError tout en journalisant l'erreur détaillée côté serveur ?",
    "options": [
      "Les messages génériques sont montrés à chaque visiteur, donc les détails internes comme les stack traces et le texte de query restent côté serveur au lieu de fuiter vers les clients",
      "createError supprime automatiquement la ligne de base de données en échec",
      "Les messages détaillés rendent le code de statut HTTP plus grand",
      "La journalisation empêche Nuxt d'envoyer toute réponse"
    ],
    "correctIndex": 0,
    "explanation": "Le statusMessage fait partie de la réponse d'erreur visible par le client. Le garder générique et journaliser les détails côté serveur donne aux utilisateurs un message sûr tout en préservant la diagnosticabilité dans les logs serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "validation"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Quel préchargement un NuxtLink effectue-t-il pour un lien visible dans l'application dans un build de production ?",
    "options": [
      "Il téléverse immédiatement le HTML de la page vers le serveur",
      "Il précharge les ressources de la route cible pour qu'un clic ultérieur navigue plus vite",
      "Il désactive le JavaScript pour la route cible",
      "Il rend la page cible cachée dans la page actuelle"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLink surveille l'entrée des liens dans le viewport et précharge le payload de la route et les chunks lazy. Un clic ultérieur affiche alors la destination avec moins d'attente.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quand le mode SPA avec ssr: false est-il un choix raisonnable malgré son coût SEO ?",
    "options": [
      "Pour un blog public qui dépend de l'indexation par les moteurs de recherche",
      "Pour des pages dont la seule valeur est une carte d'aperçu pour réseaux sociaux",
      "Pour une landing page prérendue servie depuis un CDN",
      "Pour un tableau de bord interne authentifié où le contenu est privé et que les crawlers ne voient de toute façon jamais"
    ],
    "correctIndex": 3,
    "explanation": "Le mode SPA échange le premier HTML rendu côté serveur contre un déploiement client-only plus simple. Derrière un login, où chaque vue exige JavaScript et authentification de toute façon, la perte SEO est généralement sans importance.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-intro",
      "spa"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\n// layers/base/pages/help.vue renders <h1>Base help</h1>\n// app/pages/help.vue renders <h1>Project help</h1>\n```\n\nUn visiteur ouvre /help. Quel titre est rendu ?",
    "options": [
      "Base help, car les layers hérités gagnent toujours sur le projet",
      "Une erreur, car le même chemin de page existe deux fois",
      "Project help, car le layer du projet consommateur a priorité sur les fichiers hérités d'un layer",
      "Les deux titres fusionnés en une seule page"
    ],
    "correctIndex": 2,
    "explanation": "Les layers fournissent des fichiers par défaut, mais le projet top-level masque un fichier de layer au même chemin. La page du projet remplace donc la page du layer de base pour /help.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "directory-structure"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { '/old-pricing': { redirect: { to: '/pricing', statusCode: 301 } } }\n})\n```\n\nUn navigateur demande GET /old-pricing. Quelle réponse reçoit-il ?",
    "options": [
      "Une redirection 301 vers /pricing",
      "Le HTML de la page pricing avec un statut 200 et l'ancienne URL préservée",
      "Une 404 car routeRules ne s'applique qu'aux routes prérendues",
      "Un corps JSON server/api décrivant la redirection"
    ],
    "correctIndex": 0,
    "explanation": "Les redirections routeRules sont répondues par le serveur avant le rendu de page. Le statusCode 301 en fait une redirection permanente vers le chemin cible.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "nuxt-config",
      "dynamic-routes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\n// .env\nNUXT_PUBLIC_API_BASEURL=https://ferries.example\n\n// nuxt.config.ts (excerpt)\nruntimeConfig: { public: { api: { baseUrl: '/local' } } }\n```\n\nQue retourne useRuntimeConfig().public.api.baseUrl au runtime ?",
    "options": [
      "\"/local\", car les valeurs imbriquées ignorent les variables d'environnement",
      "undefined, car le nom de variable ne correspond pas à la clé imbriquée",
      "\"ferries.example\" sans le schéma",
      "\"https://ferries.example\", car le remplacement NUXT_PUBLIC_API_BASEURL correspond à public.api.baseUrl"
    ],
    "correctIndex": 3,
    "explanation": "Chaque clé runtimeConfig imbriquée devient un segment en majuscules avec underscores après le préfixe NUXT_. PUBLIC_API_BASEURL remplace donc public.api.baseUrl par déploiement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "runtime-config"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\n// server/api/session.post.ts sets a cookie with sameSite: 'lax'.\n// A cross-site form then POSTs to /api/session (credentials included).\n```\n\nQue lit le handler depuis son cookie de session sur ce POST cross-site ?",
    "options": [
      "La valeur de session, car lax envoie les cookies sur chaque requête cross-site",
      "Aucune valeur de session, car un cookie lax est généralement retenu sur les POST cross-site",
      "Une copie chiffrée qu'il doit déchiffrer avec le flag SSL",
      "La valeur de chaque cookie stocké dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Les cookies lax voyagent avec les requêtes same-site et les navigations GET cross-site top-level, mais un POST cross-site se passe normalement d'eux. Le handler ne voit donc aucun cookie de ce type sur cette requête.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/recipes/sessions-and-authentication",
    "topics": [
      "security",
      "server-api"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\n// app/app.config.ts\nexport default defineAppConfig({ brand: { name: 'Ferry Tales' } })\n\n// app/pages/index.vue\nconst brand = useAppConfig().brand.name\n```\n\nQue vaut brand dans la page ?",
    "options": [
      "undefined, car app.config n'est utilisable que dans le CSS",
      "\"Ferry Tales\" uniquement si une variable d'environnement la remplace au runtime",
      "\"Ferry Tales\", lu depuis la config applicative au moment du build via useAppConfig",
      "Une fonction qui récupère le nom de la marque depuis /api"
    ],
    "correctIndex": 2,
    "explanation": "app.config.ts définit des réglages au niveau application résolus avec le build. useAppConfig expose les valeurs fusionnées aux composants côté serveur et client.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/nuxt-config",
    "topics": [
      "nuxt-config",
      "runtime-config"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\n// app/pages/map.vue\n<template>\n  <ClientOnly>\n    <MapWidget />\n    <template #fallback><p>Loading map...</p></template>\n  </ClientOnly>\n</template>\n```\n\nQue contient le HTML SSR initial pour cette section ?",
    "options": [
      "Le texte fallback \"Loading map...\", remplacé par MapWidget après le montage client",
      "Le markup MapWidget entièrement rendu depuis le serveur",
      "Une erreur d'hydratation car les slots fallback ne sont pas pris en charge",
      "Uniquement un commentaire marquant où la carte serait"
    ],
    "correctIndex": 0,
    "explanation": "ClientOnly ne rend pas son slot par défaut côté serveur. Le slot fallback remplit cette place dans le HTML SSR jusqu'au montage du vrai composant par le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "components",
      "hydration"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\n// app/pages/index.vue\n<script setup>\ndefinePageMeta({ alias: '/welcome' })\n</script>\n```\n\nUn visiteur navigue vers /welcome. Que se passe-t-il ?",
    "options": [
      "Nuxt renvoie une redirection 301 vers /",
      "Nuxt renvoie une 404 car aucun fichier welcome.vue n'existe",
      "Une seconde copie de la page est générée au moment du build",
      "La page index se rend sur /welcome sans redirection, car l'alias enregistre un chemin alternatif pour la même page"
    ],
    "correctIndex": 3,
    "explanation": "Les alias de page ajoutent des chemins supplémentaires au même enregistrement de route. /welcome rend le composant index tandis que l'URL du navigateur reste /welcome.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/pages",
    "topics": [
      "pages",
      "dynamic-routes"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\n// app/app.vue\n<template><NuxtLayout name=\"bare\"><NuxtPage /></NuxtLayout></template>\n\n// app/pages/docs.vue\ndefinePageMeta({ layout: 'docs' })\n```\n\nQuel layout enveloppe la page docs ?",
    "options": [
      "Le layout docs, car la page meta gagne toujours",
      "Le layout bare, car la prop name explicite sur NuxtLayout remplace le choix de la page meta",
      "Aucun layout, car combiner les deux sélecteurs est une erreur",
      "Le layout par défaut, car les deux sélecteurs s'annulent"
    ],
    "correctIndex": 1,
    "explanation": "NuxtLayout utilise sa prop name lorsqu'elle est fournie. La page meta ne sélectionne le layout que lorsque le composant n'en nomme pas un explicitement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/layouts",
    "topics": [
      "layouts",
      "pages"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data, refresh } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n\n// after an admin edits times via POST /api/times, a button calls refresh()\n```\n\nQue se passe-t-il pour data au clic sur le bouton ?",
    "options": [
      "Rien, car refresh ne fonctionne qu'avant la première requête",
      "data est vidé et reste vide jusqu'à un rechargement complet",
      "Le handler s'exécute à nouveau et data est mis à jour avec les horaires édités",
      "La page navigue vers /api/times dans le navigateur"
    ],
    "correctIndex": 2,
    "explanation": "refresh réexécute le handler async quel que soit le payload en cache. Après la mutation, l'appeler remplace data par la réponse fraîche.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "performance"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\n// app/pages/account.vue\nconst { data } = await useFetch('/api/account', {\n  onResponse({ response }) {\n    if (response.status === 401) navigateTo('/login')\n  }\n})\n```\n\nL'API répond 401. Que se passe-t-il ?",
    "options": [
      "Le hook onResponse envoie le navigateur vers /login",
      "Le 401 est silencieusement avalé et data garde sa valeur précédente",
      "Nuxt rend la page account avec un badge panier vide",
      "Le serveur redémarre car un statut non géré a été reçu"
    ],
    "correctIndex": 0,
    "explanation": "onResponse s'exécute à l'arrivée de la réponse et avant le stockage du résultat. Sa navigation prend donc le relais de la requête account échouée.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "security"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\n// app/pages/visit.vue\nconst visits = useState('visits', () => 0)\nvisits.value++\n<template><p>Visits this request: {{ visits }}</p></template>\n```\n\nDeux requêtes SSR fraîches distinctes arrivent. Quel nombre chaque réponse affiche-t-elle ?",
    "options": [
      "La première affiche 1 et la seconde 2, car useState persiste sur le processus serveur",
      "Les deux affichent 0, car les incréments sont jetés pendant le SSR",
      "Les deux affichent un nombre aléatoire, car l'état est initialisé par composant",
      "Chacune affiche 1, car chaque requête SSR obtient sa propre instance d'application et de payload"
    ],
    "correctIndex": 3,
    "explanation": "useState vit sur l'instance Nuxt et le payload par requête. Une requête fraîche le réinitialise, donc l'incrément finit à 1 à nouveau au lieu de s'accumuler entre visiteurs.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "use-state",
      "ssr"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\n// @pinia/nuxt is installed. A store action runs during SSR and sets cart.count to 3.\n// A component reads useCartStore().count after hydration.\n```\n\nQuelle valeur le composant client lit-il ?",
    "options": [
      "0, car l'état Pinia n'est jamais transféré au client",
      "3, car le module sérialise l'état du store dans le payload et le store client s'hydrate depuis lui",
      "undefined, sauf si le composant refetch le panier lui-même",
      "Une valeur aléatoire, car chaque instance de store diverge"
    ],
    "correctIndex": 1,
    "explanation": "Le module Pinia Nuxt inclut l'état du store dans le payload universel. Le store navigateur se réhydrate depuis ce snapshot, correspondant au count rendu côté serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/state-management",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\n// server/api/boats/[id].get.ts\nexport default defineEventHandler((event) => {\n  return { id: getRouterParam(event, 'id'), units: getQuery(event).units }\n})\n```\n\nUn client demande GET /api/boats/07?units=km. Quel JSON est retourné ?",
    "options": [
      "{ \"id\": 7, \"units\": \"km\" } avec un id numérique",
      "{ \"id\": \"07\" } avec la query ignorée",
      "{ \"id\": \"07\", \"units\": \"km\" } avec les deux valeurs en chaînes",
      "{ \"id\": \"km\", \"units\": \"07\" } avec les valeurs échangées"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres du router et les valeurs de query sont tous deux des chaînes. getRouterParam lit le segment [id] et getQuery parse units depuis la chaîne de query.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\n// server/api/regions.get.ts\nexport default defineEventHandler((event) => {\n  appendHeader(event, 'X-Region', 'eu')\n  appendHeader(event, 'X-Region', 'us')\n  return { ok: true }\n})\n```\n\nQue contiennent les en-têtes de réponse pour X-Region ?",
    "options": [
      "Les valeurs eu et us, car appendHeader ajoute sans remplacer",
      "Uniquement us, car le second appel remplace le premier",
      "Uniquement eu, car le premier appel verrouille l'en-tête",
      "Aucun en-tête X-Region, car appendHeader est un helper de requête"
    ],
    "correctIndex": 0,
    "explanation": "appendHeader ajoute une valeur à côté des valeurs existantes au lieu de les écraser. Les en-têtes multi-valeurs comme cette liste de régions personnalisée atteignent donc le client au complet.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "server-api",
      "caching"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\n// server/api/bookings.post.ts\nconst schema = z.object({ email: z.string().email(), seats: z.number().int().min(1) })\n// handler then calls readValidatedBody(event, schema)\n// and only afterwards creates the booking\n```\n\nPOST { \"email\": \"not-an-email\", \"seats\": 2 } arrive. Que se passe-t-il ?",
    "options": [
      "Une réservation est créée avec l'email invalide stocké",
      "Le handler reçoit la chaîne brute et parse le JSON lui-même",
      "Nuxt redirige le navigateur vers la page bookings avec une query d'erreur",
      "La validation échoue avec une réponse d'erreur et la réservation n'est jamais créée"
    ],
    "correctIndex": 3,
    "explanation": "readValidatedBody vérifie le corps parsé contre le schéma avant que le handler ne continue. Un email invalide échoue à la validation, donc le code de création après n'est pas atteint.",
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
    "question": "```\n// app/pages/upload.vue\nconst formData = new FormData()\nformData.append('ticket', fileInput.files[0])\nawait $fetch('/api/tickets', { method: 'POST', body: formData })\n\n// server/api/tickets.post.ts reads multipart form data\n```\n\nQue reçoit le serveur ?",
    "options": [
      "Un corps vide, car $fetch ne peut pas envoyer de fichiers",
      "Un corps multipart avec le champ de fichier ticket, avec la boundary générée par le runtime fetch",
      "Une chaîne JSON des octets du fichier, car FormData est sérialisé en JSON",
      "Uniquement le nom de fichier, car le contenu des fichiers est supprimé par $fetch"
    ],
    "correctIndex": 1,
    "explanation": "Passer un corps FormData laisse l'implémentation fetch sérialiser les champs et générer le Content-Type multipart correspondant. Le handler Nitro peut alors lire le champ fichier depuis les parties parsées.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "form-handling",
      "api-handlers"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\n// app/pages/timetables.vue\nuseHead({ title: 'Timetables', titleTemplate: '%s | Ferry Tales' })\n```\n\nQuel titre de document l'onglet du navigateur affiche-t-il ?",
    "options": [
      "\"%s | Ferry Tales\" avec le placeholder resté visible",
      "Aucun élément title, car les templates suppriment le titre de page",
      "\"Timetables | Ferry Tales\"",
      "\"Timetables\" suivi d'un second élément title avec le template"
    ],
    "correctIndex": 2,
    "explanation": "titleTemplate substitue le titre de page dans son placeholder. L'onglet affiche donc le titre de page suivi du suffixe de site partagé.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/seo-meta",
    "topics": [
      "seo-meta",
      "pages"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\n// app/pages/times.vue\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n```\n\nUn développeur ouvre Nuxt DevTools pendant le débogage de cette page. Quelle clé de payload contient les horaires récupérés ?",
    "options": [
      "\"ferry-times\", la clé stable passée comme premier argument à useAsyncData",
      "\"/api/times\", car les clés de payload sont des URLs de requête",
      "\"data\", car chaque fetch est stocké sous le nom de la ref retournée",
      "Aucune clé n'existe, car les données de payload ne sont pas inspectables"
    ],
    "correctIndex": 0,
    "explanation": "Le premier argument de useAsyncData est la clé de payload partagée par le serveur et le client. DevTools liste cette clé avec sa valeur sérialisée pour la route actuelle.",
    "docUrl": "https://nuxt.com/docs/4.x/api/commands/devtools",
    "topics": [
      "devtools",
      "use-async-data"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\n// tests/ferries.spec.ts\nregisterEndpoint('/api/ferries', () => [{ id: 1, name: 'MV Aurora' }])\n// the component under test calls useFetch('/api/ferries')\n```\n\nQuelles données le composant reçoit-il dans le test ?",
    "options": [
      "Une erreur de connexion, car aucun handler server/api/ferries n'existe dans le projet",
      "Un tableau vide, car les endpoints enregistrés ne retournent aucun corps",
      "La vraie liste de ferries de production récupérée sur le réseau",
      "[{ id: 1, name: \"MV Aurora\" }] depuis l'endpoint stub enregistré"
    ],
    "correctIndex": 3,
    "explanation": "registerEndpoint installe un handler factice pour l'URL dans l'environnement de test. Le composant récupérant cette URL reçoit la réponse stub sans vrai serveur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/testing",
    "topics": [
      "testing",
      "server-api"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\n// nuxt.config i18n: { locales: ['en', 'fr'], defaultLocale: 'en', strategy: 'prefix' }\n// current route is /en/about\nconst frPath = useSwitchLocalePath('fr')\n```\n\nQue vaut frPath ?",
    "options": [
      "\"/about\", car changer de locale supprime le préfixe",
      "\"/fr/about\", la même route exprimée avec le préfixe fr",
      "Le mot traduit pour \"about\" en français",
      "Une promise qui navigue immédiatement vers la page française"
    ],
    "correctIndex": 1,
    "explanation": "useSwitchLocalePath construit le chemin de la route actuelle pour une autre locale et le retourne comme chaîne. Avec la stratégie prefix, le chemin français porte le préfixe /fr.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "dynamic-routes"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\n// server/api/times.get.ts\ntry { return await readTimesFromDb() }\ncatch (e) {\n  console.error(e)\n  throw createError({ statusCode: 500, statusMessage: 'Timetables unavailable' })\n}\n```\n\nLa requête en base échoue. Que voit le client ?",
    "options": [
      "L'erreur complète de base de données incluant le texte SQL",
      "Une réponse 200 vide avec un corps vide",
      "Un 500 dont le message est \"Timetables unavailable\", tandis que le détail reste dans le log serveur",
      "Une redirection vers le chemin du fichier composant de la page d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "createError envoie le statut configuré et le message générique au client. L'exception attrapée est journalisée côté serveur au lieu d'être exposée dans la réponse.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/data-fetching",
    "topics": [
      "security",
      "error-handling"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\n// app/pages/index.vue (production build)\n<NuxtLink to=\"/pricing\">See pricing</NuxtLink>\n```\n\nLe lien défile dans la vue mais personne ne clique dessus. Que fait NuxtLink ?",
    "options": [
      "Il précharge les ressources de la route pricing pour qu'un clic ultérieur navigue plus vite",
      "Il rend la page pricing cachée dans la page index",
      "Il désactive la route pricing jusqu'au clic sur le lien",
      "Il téléverse une copie du HTML index vers le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les NuxtLinks visibles déclenchent le préchargement de la route de destination en production. Les chunks pricing et le payload sont prêts avant le clic.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/performance",
    "topics": [
      "performance",
      "pages"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: false })\n\n// app/pages/admin.vue is an authenticated dashboard\n```\n\nUn navigateur demande /admin directement. Que contient la première réponse HTML ?",
    "options": [
      "Le tableau du dashboard entièrement rendu depuis le serveur",
      "Une 404, car les routes admin exigent le rendu serveur",
      "La valeur du cookie de session intégrée dans le HTML",
      "Un shell d'application uniquement, avec le dashboard rendu après l'exécution du JavaScript et de l'authentification dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Avec le SSR désactivé, Nuxt sert un shell pour chaque route et le client construit la vue. Le dashboard n'apparaît qu'après le chargement du bundle et l'authentification de l'utilisateur.",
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
    "question": "```\n// app/composables/useViewportWidth.ts\nexport function useViewportWidth() {\n  const width = ref(0)\n  onMounted(() => { width.value = window.innerWidth })\n  return width\n}\n```\n\nUtilisé sur une page SSR, quand width détient-il pour la première fois la vraie largeur du viewport ?",
    "options": [
      "Pendant le rendu serveur initial",
      "Après le montage dans le navigateur, laissant la valeur SSR à 0",
      "Au moment du build, lorsque Nuxt mesure l'écran de la machine de déploiement",
      "Jamais, car window est indisponible dans les composables"
    ],
    "correctIndex": 1,
    "explanation": "Le callback onMounted ne s'exécute que dans le navigateur, où window existe. Le SSR garde le 0 initial et le client met à jour la ref après le montage.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/composables",
    "topics": [
      "composables",
      "hydration"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\n// server/middleware/request-id.ts\nexport default defineEventHandler((event) => {\n  event.context.requestId = 'r-42'\n  appendHeader(event, 'X-Request-Id', 'r-42')\n})\n\n// server/api/echo.get.ts returns { id: event.context.requestId }\n```\n\nQue retourne GET /api/echo, et quel en-tête est présent ?",
    "options": [
      "{ \"id\": null } et aucun en-tête X-Request-Id",
      "{ \"id\": \"r-42\" } avec l'en-tête manquant car le middleware s'exécute ensuite",
      "{ \"id\": \"r-42\" } avec un en-tête de réponse X-Request-Id: r-42",
      "Une 404, car le middleware serveur ne peut pas partager d'état avec les handlers"
    ],
    "correctIndex": 2,
    "explanation": "Le middleware serveur s'exécute avant les handlers API avec le même objet événement. Les valeurs stockées sur event.context et les en-têtes qu'il ajoute sont donc visibles par le handler et le client.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "nitro",
      "server-routes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\n// layers/base/nuxt.config.ts sets app.head.title to 'Base App'\n// nuxt.config.ts (project) sets extends: ['./layers/base'] and app.head.title to 'Harbor App'\n```\n\nQuel titre la config résolue utilise-t-elle ?",
    "options": [
      "\"Base App\", car les layers étendus remplacent le projet",
      "Une erreur, car title est défini dans deux configs",
      "Les deux titres joints par un séparateur",
      "\"Harbor App\", car les valeurs de config du projet gagnent sur les valeurs héritées du layer"
    ],
    "correctIndex": 3,
    "explanation": "Les configs de layer fournissent des valeurs par défaut que le projet consommateur remplace. Un scalaire comme app.head.title défini dans le projet remplace la valeur héritée.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "nuxt-config"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\n// modules/toast/index.ts\nsetup() { addPlugin(resolve('./runtime/plugin')) }\n// the runtime plugin provides { toast }\n\n// app/pages/index.vue\nconst { $toast } = useNuxtApp()\n```\n\nQue vaut $toast dans la page ?",
    "options": [
      "Le helper toast fourni par le plugin que le module a enregistré",
      "undefined, car les modules ne peuvent pas enregistrer de plugins",
      "Une classe CSS générée depuis le nom du module",
      "L'objet des options du module passé à la config defineNuxtModule"
    ],
    "correctIndex": 0,
    "explanation": "Les modules locaux exécutent leur setup pendant l'initialisation Nuxt et peuvent enregistrer des plugins runtime avec addPlugin. La valeur fournie est alors disponible via useNuxtApp comme tout autre service plugin.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "plugins"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\n// app/pages/ferry.vue\n<NuxtPicture src=\"/ferry.jpg\" width=\"1200\" height=\"800\">\n  <source media=\"(max-width: 600px)\" srcset=\"/ferry-mobile.jpg\" />\n</NuxtPicture>\n```\n\nUn viewport de téléphone de 390px charge la page. Quelle source d'image est sélectionnée ?",
    "options": [
      "La photo ferry desktop de 1200px, car width gagne toujours",
      "/ferry-mobile.jpg, car sa condition média correspond au viewport étroit",
      "Aucune image, car les sources picture avec NuxtPicture ne sont pas prises en charge",
      "Uniquement un placeholder flou, jusqu'au tap de l'utilisateur sur l'image"
    ],
    "correctIndex": 1,
    "explanation": "NuxtPicture émet un élément picture dont les sources sont évaluées par le navigateur. La source max-width 600px correspond à un viewport de 390px, donc l'image mobile est choisie.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/images",
    "topics": [
      "image-module",
      "components"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nmodules: ['@nuxt/fonts']\n// app/assets/css/main.css\nbody { font-family: 'Inter', sans-serif; }\n```\n\nQue fait le module fonts pour Inter dans cette configuration ?",
    "options": [
      "Il remplace la déclaration font-family par une police système",
      "Il télécharge Inter au runtime depuis un lien CDN public dans le HTML",
      "Il auto-héberge et optimise les fichiers de police Inter pour que la famille déclarée se résolve en actifs de police servis",
      "Il échoue le build car Inter doit être listé dans routeRules"
    ],
    "correctIndex": 2,
    "explanation": "Le module fonts résout les familles de polices utilisées par l'application, auto-héberge les fichiers et ajoute les règles font-face générées. La déclaration CSS charge alors les actifs Inter optimisés.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\n// nuxt.config.ts css: ['~/assets/scss/main.scss']  (sass package installed)\n// main.scss contains a nested rule: .card { .title { color: navy; } }\n```\n\nQuel CSS atteint le navigateur pour le titre dans une carte ?",
    "options": [
      "Le texte SCSS imbriqué brut, envoyé non compilé",
      "Aucun CSS, car les fichiers scss ne peuvent pas être enregistrés globalement",
      "Uniquement la règle .card, avec les règles imbriquées supprimées",
      "Une règle aplatie équivalente à .card .title { color: navy; }"
    ],
    "correctIndex": 3,
    "explanation": "Vite traite .scss via le préprocesseur Sass lorsque le paquet sass est présent. L'imbrication est compilée et disparaît, produisant le sélecteur descendant plat que le navigateur comprend.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/styling",
    "topics": [
      "css",
      "nuxt-config"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\n// nuxt.config.ts i18n: { lazy: true, langDir: 'locales', locales: ['en', 'fr'] }\n```\n\nLes utilisateurs passent de l'anglais au français. Quand locales/fr.json est-il chargé ?",
    "options": [
      "Lorsque le français est activé, car le lazy loading récupère les messages français à la demande",
      "Uniquement au moment du build, fusionné dans chaque HTML de page",
      "Jamais, car le mode lazy désactive le français",
      "À chaque frappe dans chaque champ de saisie"
    ],
    "correctIndex": 0,
    "explanation": "Avec lazy: true, le module i18n charge les fichiers de locale lorsqu'une locale est nécessaire pour la première fois au lieu de bundler tous les messages en amont. Passer au français déclenche la récupération du fichier français.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "performance"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { preset: 'vercel' }\n\n// terminal\nnpx nuxi build\n```\n\nQue produit principalement le build ?",
    "options": [
      "Un seul fichier HTML statique sans fonctions serveur",
      "Une sortie adaptée à la plateforme Vercel, incluant sa forme de fonction serverless pour les handlers Nitro",
      "Une image Docker poussée vers un registre",
      "Uniquement le bundle client dans dist sans dossier .output"
    ],
    "correctIndex": 1,
    "explanation": "Le preset vercel façonne la sortie Nitro pour le runtime de cette plateforme. Les handlers sont packagés comme des fonctions de plateforme tandis que les actifs prérendus sont émis à côté.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/deployment",
    "topics": [
      "deployment",
      "nitro"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nnitro: { prerender: { failOnError: true, routes: ['/times'] } }\n// /times throws while rendering\n\n// terminal\nnpx nuxi build\n```\n\nQuel est le résultat du build ?",
    "options": [
      "Le build réussit et /times est silencieusement sauté",
      "Le build réussit avec un fichier /times.html vide",
      "Le build échoue car une route prérendue a échoué avec failOnError activé",
      "Nuxt sert la page d'erreur comme /times avec un statut 200"
    ],
    "correctIndex": 2,
    "explanation": "failOnError promeut les échecs de prérendu en échecs de build. La CI s'arrête donc au lieu de déployer un build contenant une page prérendue cassée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/prerendering",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\n// app/middleware/auth.global.ts redirects unauthenticated visitors to /login\n// no session cookie is present\n```\n\nUn navigateur fait sa toute première requête vers /dashboard. Que se passe-t-il ?",
    "options": [
      "Le dashboard se rend et le middleware s'exécute après le montage comme un avertissement",
      "Le HTML du dashboard est envoyé puis remplacé par une redirection client",
      "La requête pend car le middleware ne peut pas s'exécuter pendant le SSR",
      "Le visiteur est redirigé vers /login avant le rendu de la page dashboard"
    ],
    "correctIndex": 3,
    "explanation": "Le middleware global garde aussi la navigation initiale, y compris la requête SSR. Sans session, il redirige avant le rendu du composant de la page protégée.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\n// app/layouts/default.vue throws a fatal createError during render\n// app/error.vue renders <h1>Harbor went quiet</h1> with the error status\n```\n\nQue voit le visiteur ?",
    "options": [
      "Le titre de la page d'erreur personnalisée avec le statut d'erreur, au lieu du layout et de la page cassés",
      "Le layout par défaut avec une zone de page vide là où docs se trouvait",
      "Un objet d'erreur JSON brut comme toute la page",
      "La page d'accueil rendue silencieusement avec le statut 200"
    ],
    "correctIndex": 0,
    "explanation": "Une erreur fatale remplace tout le rendu de l'application par le composant d'erreur top-level. Le contenu personnalisé de error.vue est affiché plutôt que de réessayer le layout en échec.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/error",
    "topics": [
      "error-handling",
      "error-page"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\n// app/pages/region.vue\nconst region = useCookie('region', { default: () => 'eu' })\n```\n\nAucun cookie region n'existe encore et la page est rendue côté serveur en production en HTTPS. Qu'est-ce qui est vrai ?",
    "options": [
      "region vaut null côté serveur et le cookie n'est jamais écrit",
      "region lit \"eu\" depuis la valeur par défaut et un cookie region est écrit avec la réponse SSR",
      "Le SSR échoue car les valeurs par défaut useCookie sont réservées au client",
      "region lit la valeur depuis le localStorage pendant le SSR"
    ],
    "correctIndex": 1,
    "explanation": "useCookie applique sa valeur par défaut lorsqu'aucun cookie n'arrive et persiste la valeur en définissant le cookie sur la réponse. Le serveur et le client s'accordent donc sur la région de départ.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-state",
    "topics": [
      "state-management",
      "ssr"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\n// app/components/TimesSummary.vue and app/pages/times.vue each call\nconst { data } = await useAsyncData('ferry-times', () => $fetch('/api/times'))\n// the handler increments a server-side counter each time it runs\n```\n\nCombien de fois le handler /api/times s'exécute-t-il pour un chargement de page SSR ?",
    "options": [
      "Deux fois, une par composant qui appelle useAsyncData",
      "Zéro fois, car le payload est construit au moment du build",
      "Une fois, car les deux appels partagent la même clé de payload et dédupliquent le fetch",
      "Une fois par cookie envoyé par le visiteur"
    ],
    "correctIndex": 2,
    "explanation": "Les appels avec la même clé partagent une seule entrée de payload. Le second appel réutilise le résultat en cours ou terminé au lieu d'émettre une nouvelle requête.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-async-data",
    "topics": [
      "use-async-data",
      "composables"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\n// app/pages/boats.vue\nconst { data } = await useFetch('/api/boats', {\n  pick: ['name'],\n  transform: (boats) => boats.map((b) => b.name.toUpperCase())\n})\n```\n\nL'API retourne [{ name: 'aurora', seats: 40 }]. Que vaut data ?",
    "options": [
      "L'objet complet { name: \"aurora\", seats: 40 } inchangé",
      "undefined, car pick et transform s'annulent",
      "40, car pick ne garde que les champs numériques",
      "[\"AURORA\"], car transform mappe la liste des noms choisis en chaînes majuscules"
    ],
    "correctIndex": 3,
    "explanation": "pick rétrécit la réponse aux clés listées avant l'exécution de transform. Mapper ces noms en majuscules donne un tableau de chaînes comme données stockées.",
    "docUrl": "https://nuxt.com/docs/4.x/api/composables/use-fetch",
    "topics": [
      "use-fetch",
      "validation"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\n// app/pages/boat.vue\ntry { await $fetch('/api/boats/missing') }\ncatch (e) { console.log(e.statusCode) }\n```\n\nLe handler répond 404 avec statusMessage 'No such boat'. Qu'est-ce qui est journalisé ?",
    "options": [
      "404, car $fetch lève un FetchError portant le statut de la réponse",
      "200, car $fetch se résout sur chaque statut HTTP",
      "undefined, car les erreurs $fetch n'ont pas de propriété status",
      "Le nom du bateau \"missing\", car le segment d'URL devient le statut"
    ],
    "correctIndex": 0,
    "explanation": "$fetch rejette sur les réponses 4xx et 5xx avec un objet erreur exposant statusCode et le message serveur. Les blocs catch peuvent brancher sur ce statut.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/server",
    "topics": [
      "api-handlers",
      "error-handling"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\n// app/middleware/guest-guard.ts (global)\nif (!loggedIn) return navigateTo('/login', { replace: true })\n```\n\nUne visite non authentifiée à /account redirige. Que se passe-t-il pour l'historique du navigateur ?",
    "options": [
      "L'entrée /account reste, donc Retour ramène à la garde et boucle",
      "La redirection remplace l'entrée d'historique actuelle, donc Retour ne retombe pas sur l'URL gardée qui ne s'est jamais rendue",
      "L'historique est vidé pour tout l'onglet",
      "Un nouvel onglet est ouvert pour /login"
    ],
    "correctIndex": 1,
    "explanation": "replace: true échange l'entrée d'historique actuelle au lieu d'en pousser une nouvelle. L'URL gardée qui a redirigé ailleurs n'est pas laissée comme l'entrée où Retour ramènerait.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/app/middleware",
    "topics": [
      "middleware",
      "pages"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\n// app/pages/ferries/[id].vue\nconst next = computed(() => Number(useRoute().params.id) + 1)\n```\n\nEn visitant /ferries/07, à quoi next.value s'évalue-t-il ?",
    "options": [
      "\"071\", car la concaténation de chaîne ajoute le chiffre",
      "NaN, car les paramètres de route ne peuvent pas être convertis",
      "8, car Number(\"07\") vaut 7 et le computed ajoute un",
      "undefined, car id est absent pour les segments à deux chiffres"
    ],
    "correctIndex": 2,
    "explanation": "Le paramètre arrive comme la chaîne \"07\". Le convertir avec Number donne 7, donc l'identifiant suivant du computed est le nombre 8.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/routing",
    "topics": [
      "dynamic-routes",
      "pages"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\n// app/nuxt.d.ts\ndeclare module 'nuxt/schema' {\n  interface PublicRuntimeConfig { siteName: string }\n}\n\n// a component reads useRuntimeConfig().public.siteName\n```\n\nQu'est-ce que l'augmentation change ?",
    "options": [
      "Elle crée la valeur siteName au runtime depuis la déclaration",
      "Elle écrit siteName dans chaque cookie de réponse",
      "Elle supprime siteName du payload de production",
      "TypeScript sait que siteName est une chaîne, tandis que la valeur runtime vient toujours de la config ou des variables d'environnement"
    ],
    "correctIndex": 3,
    "explanation": "L'augmentation de module est une déclaration à la compilation pour l'éditeur et le typechecker. Elle ne fournit pas de valeur ; la chaîne réelle vient toujours de runtimeConfig ou son remplacement d'environnement.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/going-further/runtime-config",
    "topics": [
      "typescript-support",
      "runtime-config"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\n// nuxt.config.ts imports: { dirs: ['app/utils/format'] }\n// app/utils/format/price.ts exports function formatPrice(cents)\n\n// app/pages/cart.vue calls formatPrice(1299) with no import statement\n```\n\nQue se passe-t-il ?",
    "options": [
      "formatPrice se résout via le scan auto-import du répertoire enregistré et retourne le prix formaté",
      "L'appel échoue car les utils doivent toujours être importés explicitement",
      "Nuxt traite formatPrice comme une route et y navigue",
      "La fonction n'est disponible que dans les handlers serveur"
    ],
    "correctIndex": 0,
    "explanation": "Enregistrer un répertoire dans imports.dirs fait scanner ses exports par Nuxt comme les dossiers composables par défaut. La page cart peut appeler formatPrice sans import.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/auto-imports",
    "topics": [
      "auto-imports",
      "composables"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\n// app/pages/status.vue\n<DevOnly><DeepDebugPanel /></DevOnly>\n```\n\nL'application est buildée pour la production. Que se passe-t-il pour DeepDebugPanel ?",
    "options": [
      "Il ne se rend que pour les admins connectés",
      "Il n'est ni rendu ni livré dans le build de production",
      "Il se rend côté serveur pendant le SSR mais pas dans le navigateur",
      "Il lève une erreur car DevOnly est une syntaxe réservée au développement"
    ],
    "correctIndex": 1,
    "explanation": "DevOnly supprime son sous-arbre de la sortie de production. Les panneaux de débogage enveloppés dedans n'atteignent jamais les utilisateurs de production ni le bundle livré.",
    "docUrl": "https://nuxt.com/docs/4.x/api/components/dev-only",
    "topics": [
      "dev-only",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\n// .env\nNUXT_SESSION_SECRET=s3cret-value\n\n// server/api/session.get.ts returns { hasSecret: Boolean(useRuntimeConfig().sessionSecret) }\n\n// nuxt.config runtimeConfig has sessionSecret: '' at the top level\n```\n\nQu'est-ce que le client apprend du payload sur le secret ?",
    "options": [
      "La valeur complète du secret, car toute la runtimeConfig est sérialisée",
      "Le secret tronqué à huit caractères",
      "Rien de la valeur : seul le handler serveur peut le lire, et l'endpoint signale seulement qu'un secret existe",
      "Le secret dans une clé publique nommée sessionSecret"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs top-level de runtimeConfig sont privées et exclues du payload client. Le serveur lit le secret remplacé tandis que le navigateur ne reçoit que le booléen que le handler a choisi de retourner.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/env",
    "topics": [
      "environment-variables",
      "security"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\n// app/pages/clock.vue\n<template><p>{{ new Date().toISOString() }}</p></template>\n```\n\nLe serveur rend à 10:00:00.100 et le client hydrate à 10:00:00.250. Que se passe-t-il ?",
    "options": [
      "Les deux rendus affichent le timestamp serveur indéfiniment",
      "Le SSR est automatiquement désactivé pour la route",
      "Le timestamp serveur est écrit dans un cookie pour réutilisation",
      "Un mismatch d'hydratation survient car le texte diffère, et le client re-rend avec son propre temps"
    ],
    "correctIndex": 3,
    "explanation": "Le template génère une chaîne différente de chaque côté. L'hydratation détecte le mismatch et re-rend le texte affecté côté client.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/best-practices/hydration",
    "topics": [
      "hydration",
      "ssr"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\n// Prerendered pages /ferries and /pricing use useFetch; payload extraction is enabled.\n// A visitor on /ferries clicks a NuxtLink to /pricing (client-side navigation).\n```\n\nQue récupère le client pour les données pricing ?",
    "options": [
      "Le fichier de payload extrait pour /pricing au lieu de re-parser un document HTML complet",
      "Le document HTML /pricing complet incluant tout le markup",
      "Rien, car la navigation client ne peut pas charger de données prérendues",
      "Une nouvelle requête SSR vers le serveur d'origine pour chaque clé"
    ],
    "correctIndex": 0,
    "explanation": "L'extraction du payload stocke les données des pages prérendues dans des fichiers distincts. La navigation client charge le payload dont elle a besoin sans télécharger et re-parser toute la page.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/rendering",
    "topics": [
      "payload-extraction",
      "static-generation"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\n// nuxt.config.ts\nrouteRules: { '/api/ferries/**': { swr: 60 } }\n// the handler returns the current time\n```\n\nDes requêtes arrivent avant et après la fenêtre de 60 secondes. Quel comportement de cache suit ?",
    "options": [
      "Chaque requête exécute le handler et aucun cache ne se produit",
      "Les réponses sont mises en cache et servies en stale-while-revalidate autour de la fenêtre de fraîcheur de 60 secondes",
      "La route est prérendue une fois au build et ne change jamais",
      "Les requêtes après 60 secondes reçoivent une 404 jusqu'au redéploiement"
    ],
    "correctIndex": 1,
    "explanation": "swr met la réponse en cache pour l'âge maximal configuré. Passée cette fenêtre, une réponse périmée peut être servie pendant que la génération suivante revalide en arrière-plan.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/concepts/server-engine",
    "topics": [
      "caching",
      "server-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\n// i18n config: locales en (default) and fr, strategy 'prefix_except_default'\n// The French locale is active. A template renders\n<NuxtLink :to=\"localePath('/about')\">About</NuxtLink>\n```\n\nOù pointe le lien ?",
    "options": [
      "\"/about\" sans aucun préfixe de locale",
      "\"/en/about\" dans la locale par défaut",
      "\"/fr/about\", le chemin about localisé pour la locale française active",
      "\"about\" comme chaîne traduite plutôt qu'un chemin"
    ],
    "correctIndex": 2,
    "explanation": "localePath résout un chemin pour la locale active selon la stratégie configurée. Avec le français actif et prefix_except_default, le lien de la page about utilise le préfixe /fr.",
    "docUrl": "https://nuxt.com/docs/4.x/guide/modules/ecosystem",
    "topics": [
      "i18n",
      "pages"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\n// modules/ferry-badge/index.ts\nsetup() { addComponentsDir({ path: resolve('./runtime/components') }) }\n// runtime/components/FerryBadge.vue exists in the module\n\n// app/pages/index.vue uses <FerryBadge /> with no import\n```\n\nQue se passe-t-il dans la page ?",
    "options": [
      "Nuxt échoue car les composants de module doivent être importés depuis des paquets npm",
      "FerryBadge se rend comme texte d'élément inconnu dans le navigateur",
      "Le composant est traité comme une route serveur et retourne du JSON",
      "FerryBadge se résout comme un composant auto-enregistré contribué par le module"
    ],
    "correctIndex": 3,
    "explanation": "Les modules peuvent contribuer des répertoires de composants au moment du setup. Une fois enregistrés, les composants du runtime du module sont auto-importés dans les templates comme ceux scannés localement.",
    "docUrl": "https://nuxt.com/docs/4.x/directory-structure/modules",
    "topics": [
      "modules",
      "components"
    ]
  }
];
