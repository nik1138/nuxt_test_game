// Nuxt questions (fr), from the standalone question bank.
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  ssr: false\n})\n\nQuel est le résultat du build de cette application ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: {\n    apiSecret: \"secret\",\n    public: { apiBase: \"/api\" }\n  }\n})\n\nQuelle valeur est accessible dans le navigateur ?",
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
    "question": "# .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n\n// nuxt.config.ts\nruntimeConfig: { public: { apiBase: \"/api\" } }\n\nQue renvoie useRuntimeConfig().public.apiBase à l'exécution ?",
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
    "question": "// app/composables/useCounter.ts\nexport function useCounter() {\n  return useState(\"count\", () => 0)\n}\n\n// app/pages/index.vue\nconst count = useCounter()\n\nPourquoi cela fonctionne-t-il sans import ?",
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
    "question": "// tsconfig.json\n{\n  \"extends\": \"./.nuxt/tsconfig.json\"\n}\n\nQuel est l'intérêt d'étendre .nuxt/tsconfig.json ?",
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
    "question": "<template>\n  <DevOnly>\n    <p>Debug panel</p>\n  </DevOnly>\n</template>\n\nQue se passe-t-il dans un build de production ?",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"hi\" }\n})\n\nQuelle URL sert ce gestionnaire ?",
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
    "question": "const { data, pending } = await useFetch(\"/api/items\")\n\nQu'indique pending dans Nuxt ?",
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
    "question": "const { data } = await useAsyncData(\"posts\", () => $fetch(\"/api/posts\"), { lazy: true })\n\nQue change lazy: true ?",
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
    "question": "const user = useState(\"user\", () => null)\nuser.value = { name: \"Ada\" }\n\nQuelle affirmation est vraie ?",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useAuth().isLoggedIn.value) {\n    return navigateTo(\"/login\")\n  }\n})\n\nQue se passe-t-il quand un utilisateur non authentifié navigue ?",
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
    "question": "// app/pages/admin.vue\ndefinePageMeta({ middleware: \"auth\", layout: \"dashboard\" })\n\nQuelles sont les deux fonctionnalités configurées ?",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\nconsole.log(route.params.id)\n\nQue affiche la visite de /users/42 ?",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\" })\n\nQuel est le résultat dans Nuxt ?",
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
    "question": "useSeoMeta({\n  title: \"My page\",\n  description: \"A Nuxt page\"\n})\n\nQue produit ceci ?",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  const body = await readBody(event)\n  return body\n})\n\nL'envoi d'un POST { \"ok\": true } renvoie quoi ?",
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
    "question": "export default defineEventHandler(() => {\n  return useRuntimeConfig().apiSecret\n})\n\nQu'est-ce qui est exposé aux appelants ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { routes: [\"/about\"] } }\n})\n\nQue fait nuxi generate avec /about ?",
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
    "question": "export default defineNuxtConfig({\n  routeRules: {\n    \"/admin/**\": { ssr: false }\n  }\n})\n\nQuel est l'effet pour les pages /admin ?",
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
    "question": "<template>\n  <ClientOnly>\n    <div>{{ browserValue }}</div>\n  </ClientOnly>\n</template>\n\nPourquoi utiliser ClientOnly ici ?",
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
    "question": "export default defineNuxtRouteMiddleware((to) => {\n  if (to.path === \"/blocked\") return abortNavigation()\n})\n\nQue se passe-t-il pour /blocked ?",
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
    "question": "// app/plugins/hello.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { greet: () => \"hi\" } }\n})\n\nComment les composants accèdent-ils à greet ?",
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
    "question": "<template>\n  <NuxtPage />\n</template>\n\nQu'est-ce qui est requis pour que les pages se rendent ?",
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
    "question": "<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nQue fait NuxtLayout ?",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nQuand cela s'exécute-t-il ?",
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
    "question": "const { data } = await useAsyncData(\"same-key\", () => $fetch(\"/api/a\"))\nconst { data: d2 } = await useAsyncData(\"same-key\", () => $fetch(\"/api/b\"))\n\nQue se passe-t-il ?",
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
    "question": "const id = ref(1)\nconst { data } = await useFetch(\"/api/items/\" + id.value, { watch: [id] })\n\nQue fait le changement de id à 2 ?",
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
    "question": "export default defineNuxtConfig({\n  modules: [\"@nuxtjs/tailwindcss\"]\n})\n\nQuel est l'effet ?",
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
    "question": "export default defineEventHandler((event) => {\n  return getHeader(event, \"x-token\")\n})\n\nQue renvoie ce gestionnaire ?",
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
    "question": "// app/error.vue\n<script setup>\ndefineProps({ error: { type: Object, required: true } })\n</script>\n\nÀ quoi sert error ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nQu'est-ce que cela active ?",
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
    "question": "// tests/nuxt.spec.ts\nimport { setup } from \"@nuxt/test-utils\"\nawait setup({ rootDir: \".\" })\n\nPour quel test runner cet helper est-il conçu ?",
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
    "question": "<template>\n  <NuxtImg src=\"/logo.png\" width=\"200\" />\n</template>\n\nQuel module fournit ce composant ?",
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
    "question": "export default defineCachedEventHandler(() => {\n  return { value: Date.now() }\n}, { maxAge: 60 })\n\nQuel est l'effet ?",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=/dev-api\n\nSi runtimeConfig.public.apiBase vaut /api par défaut, que se passe-t-il en dev ?",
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
    "question": "// nuxt.config.ts\nrouteRules: {\n  \"/\": { prerender: true },\n  \"/live/**\": { ssr: true }\n}\n\nComment la page d'accueil est-elle rendue ?",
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
    "question": "// app/pages/index.vue\nconst { data } = await useFetch(\"/api/time\")\n\nPendant le SSR, où ces données sont-elles récupérées ?",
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
    "question": "// On an SSR page\nconst { data } = await useAsyncData(\"k\", () => $fetch(\"/api/k\"))\n\nOù les données sont-elles disponibles immédiatement après l'hydratation ?",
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
    "question": "export default defineNuxtConfig({\n  srcDir: \"app/\",\n  ssr: true\n})\n\nQuelle affirmation sur les conventions Nuxt est vraie ?",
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
    "question": "export default defineNuxtConfig({\n  i18n: {\n    locales: [\"en\", \"fr\"],\n    defaultLocale: \"en\"\n  }\n})\n\nQuel module lit cette configuration ?",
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
    "question": "export default defineNuxtConfig({\n  runtimeConfig: {\n    databaseUrl: \"\"\n  }\n})\n\nPourquoi databaseUrl n'est-elle pas exposée au client ?",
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
    "question": "<template>\n  <LazyHeavyChart v-if=\"show\" />\n</template>\n\nQue fait le préfixe Lazy dans Nuxt ?",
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
    "question": "export default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nQuel est l'effet ?",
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
    "question": "// app/app.config.ts\nexport default defineAppConfig({\n  theme: { primary: \"blue\" }\n})\n\nComment lire ceci dans un composant ?",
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
    "question": "// server/plugins/ready.ts\nexport default defineNitroPlugin((nitroApp) => {\n  nitroApp.hooks.hook(\"render:response\", (response) => { /* ... */ })\n})\n\nOù ce code s'exécute-t-il ?",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nQue renvoie une requête GET /api/items/7 ?",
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
    "question": "// app/app.vue\n<template>\n  <NuxtLayout>\n    <NuxtPage />\n  </NuxtLayout>\n</template>\n\nVisiter /about alors que app/pages/about.vue existe affiche quoi ?",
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
    "question": "// app/pages/products/index.vue\n// app/pages/products/[id].vue\n\nQuelle URL est prise en charge par app/pages/products/[id].vue ?",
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
    "question": "// app/pages/settings.vue\ndefinePageMeta({ layout: false })\n\nQue fait ce réglage de métadonnées de page ?",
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
    "question": "// app/components/forms/TextInput.vue\n\n<template>\n  <FormsTextInput />\n</template>\n\nOù Nuxt résout-il FormsTextInput ?",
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
    "question": "// app/pages/url.vue\nconst url = useRequestURL()\n\nQue fournit useRequestURL pendant le SSR ?",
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
    "question": "// app/plugins/analytics.client.ts\nexport default defineNuxtPlugin(() => {\n  console.log(\"browser plugin\")\n})\n\nQuand le log s’exécute-t-il ?",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () {\n    addPlugin(resolve(\"./runtime/plugin\"))\n  }\n})\n\nQue se passe-t-il lorsque ce module est installé ?",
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
    "question": "// app/middleware/requires-auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (to.meta.requiresAuth) return navigateTo(\"/login\")\n})\n\nQu’est-ce qui déclenche la redirection ?",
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
    "question": "// app/error.vue\n<script setup>\nclearError({ redirect: \"/\" })\n</script>\n\nQue fait ceci lorsque la page d’erreur s’affiche ?",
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
    "question": "// app/error.vue\n<script setup>\nconst props = defineProps({ error: Object })\n</script>\n\nSi props.error.statusCode vaut 404, quel est un usage typique dans Nuxt ?",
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
    "question": "// app/pages/docs/[...slug].vue\nconst route = useRoute()\n\nVisiter /docs/a/b définit route.params.slug à quoi ?",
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
    "question": "const { data } = await useAsyncData(\"product\", () => $fetch(\"/api/product\"), {\n  transform: (item) => ({ title: item.name })\n})\n\nQu’est-ce qui est stocké dans data ?",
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
    "question": "const { execute, data } = await useFetch(\"/api/report\", { immediate: false })\n\nexecute()\n\nQuand la requête se déclenche-t-elle ?",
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
    "question": "// app/pages/cart.vue\nconst cart = useState(\"cart\", () => [])\ncart.value.push({ id: 1 })\n\nQu’est-ce qui est vrai après l’hydratation SSR ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/api/**\": { swr: 60 } }\n})\n\nQue se passe-t-il pour les routes API correspondantes ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  experimental: { payloadExtraction: true }\n})\n\nAvec useAsyncData sur une page SSR, où le client peut-il obtenir les données récupérées ?",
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
    "question": "// server/routes/robots.txt.get.ts\nexport default defineEventHandler(() => \"User-agent: *\")\n\nQuelle URL sert ce handler ?",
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
    "question": "// server/utils/db.ts\nexport function getDb () { return \"db\" }\n\n// server/api/status.ts\nexport default defineEventHandler(() => getDb())\n\nPourquoi cela fonctionne-t-il sans import ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  app: { baseURL: \"/admin/\" }\n})\n\nQuel est l’effet sur le routage Nuxt ?",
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
    "question": "// nuxt.config.ts\nruntimeConfig: { apiSecret: \"s3cret\", public: { apiBase: \"/api\" } }\n\n// app/pages/index.vue\nconst config = useRuntimeConfig()\n\nDans le navigateur, que vaut config.apiSecret ?",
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
    "question": "// .env\nNUXT_API_TOKEN=abc123\n\n// server/api/token.ts\nexport default defineEventHandler(() => useRuntimeConfig().apiToken)\n\nQue doit-il exister pour que cela renvoie abc123 ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  imports: { dirs: [\"shared\"] }\n})\n\nQue fait l’option dirs ?",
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
    "question": "useSeoMeta({\n  title: \"Nuxt Guide\",\n  ogTitle: \"Learn Nuxt\"\n})\n\nQuelles balises Nuxt crée-t-il ?",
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
    "question": "// app/pages/items/[id].vue\ndefinePageMeta({\n  validate: (route) => route.params.id === \"123\"\n})\n\nVisiter /items/abc fait quoi ?",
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
    "question": "const { execute, pending } = await useFetch(\"/api/subscribe\", {\n  method: \"POST\",\n  body: form,\n  immediate: false\n})\nexecute()\n\nQue montre pending pendant execute ?",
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
    "question": "// app/pages/prefs.vue\nconst theme = useCookie(\"theme\", { default: () => \"light\" })\n\nQue Nuxt utilise-t-il lorsqu’il n’existe aucun cookie de thème ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nQue produit nuxi build ?",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nQu’est-ce que mountSuspended ajoute par rapport à un montage classique ?",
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
    "question": "<template>\n  <NuxtImg src=\"/hero.jpg\" format=\"webp\" />\n</template>\n\nQue fait Nuxt Image ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxt/fonts\"]\n})\n\nQuel est l’effet principal ?",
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
    "question": "useHead({\n  link: [{ rel: \"stylesheet\", href: \"/brand.css\" }]\n})\n\nOù Nuxt place-t-il ce lien ?",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nQuelle locale est active avant qu’un utilisateur en choisisse une autre ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/marketing/**\": { prerender: true } }\n})\n\nComment les pages correspondantes sont-elles construites ?",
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
    "question": "// server/api/login.post.ts\nexport default defineEventHandler(async (event) => {\n  const token = getCookie(event, \"session\")\n  return { token }\n})\n\nQue lit getCookie ?",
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
    "question": "app/\n  pages/index.vue\nserver/\n  api/health.ts\npublic/\n  favicon.ico\n\nQuel fichier est servi sur /favicon.ico ?",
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
    "question": "// app/pages/time.vue\nconst { data } = await useFetch(\"/api/time\", { server: false })\n\nQu’est-ce qui est vrai dans le HTML serveur initial ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\n// app/pages/index.vue\nconst { data } = await useFetch(\"/api/hello\")\n\nQue se passe-t-il pour la première requête de page ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  routeRules: { \"/\": { ssr: false } }\n})\n\nComment la page d’accueil est-elle rendue ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { prerender: { crawlLinks: true } }\n})\n\nnpx nuxi generate\n\nQue fait crawlLinks ?",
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
    "question": "// app/pages/clock.vue\nconst now = useState(\"now\", () => Date.now())\n\nPourquoi l’hydratation peut-elle réutiliser la valeur du serveur ?",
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
    "question": "// app/plugins/api.ts\nexport default defineNuxtPlugin(() => ({\n  provide: { api: { base: \"/api\" } }\n}))\n\n// app/pages/index.vue\nconst { $api } = useNuxtApp()\n\nQue vaut $api.base ?",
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
    "question": "// modules/hello.ts\nexport default defineNuxtModule({\n  setup () { console.log(\"hello module\") }\n})\n\nLe module n’est pas listé dans nuxt.config.ts. Pourquoi Nuxt peut-il quand même le charger ?",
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
    "question": "// app/pages/checkout.vue\nshowError(\"Checkout unavailable\")\n\nQue fait Nuxt ?",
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
    "question": "const { data } = await useFetch(\"/api/products\", {\n  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key]\n})\n\nQuel est l’objet de getCachedData ici ?",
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
    "question": "const { data } = await useAsyncData(\"offline\", () => $fetch(\"/api/offline\"), {\n  server: false\n})\n\nQue contient le payload SSR pour cette clé ?",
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
    "question": "// app/pages/old.vue\ndefinePageMeta({ redirect: \"/new\" })\n\nQue se passe-t-il lors de la navigation vers /old ?",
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
    "question": "// server/middleware/log.ts\nexport default defineEventHandler((event) => {\n  console.log(event.path)\n})\n\nQuand ce handler s’exécute-t-il ?",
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
    "question": "Quel module est couramment utilisé pour ajouter l’internationalisation à une application Nuxt ?",
    "options": [
      "@nuxtjs/i18n",
      "@nuxt/locales",
      "nuxt-translate",
      "@nuxtjs/lang"
    ],
    "correctIndex": 0,
    "explanation": "@nuxtjs/i18n est le module communautaire qui fournit le changement de locale, la localisation des routes et des helpers de traduction via useI18n.",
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
    "question": "Quel rôle Nitro joue-t-il dans une application Nuxt ?",
    "options": [
      "C’est le préprocesseur CSS",
      "C’est le routeur côté client",
      "C’est la bibliothèque de gestion d’état",
      "C’est le moteur serveur qui alimente les routes serveur et les cibles de déploiement"
    ],
    "correctIndex": 3,
    "explanation": "Nitro est le moteur serveur derrière les routes serveur et les endpoints API, et il peut être déployé sur de nombreuses plateformes d’hébergement via des presets.",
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
    "question": "// server/api/hello.ts\nexport default defineEventHandler(() => {\n  return { message: \"Hello\" }\n})\n\nQue renvoie GET /api/hello ?",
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
    "question": "// app/composables/useCount.ts\nexport const useCount = () => useState(\"count\", () => 0)\n\n// Two components each call useCount().\n\nQue se passe-t-il lorsqu’un des deux incrémente count ?",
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
    "question": "useSeoMeta({\n  title: \"Home\",\n  description: \"Welcome\",\n  ogTitle: \"Home Page\"\n})\n\nQuelle balise méta est produite pour ogTitle ?",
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
    "question": "<NuxtImg src=\"/hero.jpg\" width=\"800\" height=\"400\" loading=\"lazy\" />\n\nQue fait @nuxt/image avec ce composant ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  nitro: { preset: \"node-server\" }\n})\n\nQue configure ceci ?",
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
    "question": "async function submit() {\n  await $fetch(\"/api/contact\", {\n    method: \"POST\",\n    body: { name: \"Ann\" }\n  })\n}\n\nQu’est-ce qui est envoyé au serveur ?",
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
    "question": "// server/api/register.post.ts\nexport default defineEventHandler(async (event) => {\n  const { email } = await readBody(event)\n  if (!email) throw createError({ statusCode: 400, statusMessage: \"Email required\" })\n  return { ok: true }\n})\n\nQue se passe-t-il lorsqu’email est absent ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  devtools: { enabled: true }\n})\n\nQuel est l’effet pendant le développement ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  fonts: { families: [{ name: \"Inter\" }] }\n})\n\nQue fait l’option families dans @nuxt/fonts ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  css: [\"~/assets/css/main.css\"]\n})\n\nQuel est le résultat ?",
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
    "question": "// nuxt.config.ts\ni18n: {\n  locales: [\"en\", \"fr\"],\n  defaultLocale: \"en\"\n}\n\nAvec @nuxtjs/i18n installé, que fait defaultLocale ?",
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
    "question": "const { data } = await useLazyFetch(\"/api/slow\")\n\nEn quoi useLazyFetch diffère-t-il de useFetch ?",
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
    "question": "// server/api/secret.get.ts\nexport default defineEventHandler((event) => {\n  return { key: useRuntimeConfig().apiSecret }\n})\n\nOù apiSecret doit-il être défini ?",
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
    "question": "// tests/component.spec.ts\nconst wrapper = await mountSuspended(MyComponent)\n\nQue fournit mountSuspended ?",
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
    "question": "const { data, error, pending } = await useFetch(\"/api/items\")\n\nQu’est-ce qui est vrai pendant que la requête est en cours ?",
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
    "question": "const { data } = await useAsyncData(\"users\", () => $fetch(\"/api/users\"))\n\nQue vaut le premier argument \"users\" ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  runtimeConfig: { public: { apiBase: \"/api\" } }\n})\n\nComment lire apiBase dans un composant ?",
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
    "question": "// app/middleware/auth.ts\nexport default defineNuxtRouteMiddleware((to) => {\n  if (!useState(\"auth\").value) return navigateTo(\"/login\")\n})\n\nQuand ceci s’exécute-t-il ?",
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
    "question": "// app/plugins/api.client.ts\nexport default defineNuxtPlugin(() => {\n  return { provide: { hello: \"world\" } }\n})\n\nOù la valeur fournie est-elle disponible ?",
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
    "question": "throw createError({ statusCode: 404, statusMessage: \"Not found\", fatal: true })\n\nQue fait Nuxt ?",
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
    "question": "// app/pages/users/[id].vue\nconst route = useRoute()\n\nVisiter /users/42 définit route.params.id à quoi ?",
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
    "question": "definePageMeta({ layout: \"admin\" })\n\nQue Nuxt cherche-t-il ?",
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
    "question": "// app/components/AppButton.vue\n\nComment l’utilise-t-on dans un template sans import ?",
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
    "question": "// app/composables/useUser.ts\nexport function useUser() { return useState(\"user\", () => null) }\n\nPourquoi les pages peuvent-elles appeler useUser() directement ?",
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
    "question": "const count = ref(0)\nconst doubled = computed(() => count.value * 2)\n\nPourquoi aucun import n’est-il nécessaire dans un composant Nuxt ?",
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
    "question": "export default defineEventHandler(() => \"pong\")\n\nQuelle couche traite ce handler ?",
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
    "question": "export default defineCachedEventHandler(() => ({ time: Date.now() }), { maxAge: 60 })\n\nQue se passe-t-il lors de requêtes répétées dans les 60 secondes ?",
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
    "question": "// nuxt.config.ts\nnitro: { prerender: { routes: [\"/about\"] } }\n\nExécuter nuxi generate fera quoi ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({ ssr: true })\n\nQue produit ceci pour la requête initiale ?",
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
    "question": "<ClientOnly>\n  <div>{{ new Date().toISOString() }}</div>\n</ClientOnly>\n\nPourquoi utiliser ClientOnly ici ?",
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
    "question": "const { data } = await useAsyncData(\"posts\", fetchPosts)\n\nOù les données récupérées sont-elles stockées pour l’hydratation client ?",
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
    "question": "// app/composables/useCart.ts\nexport const useCart = () => useState(\"cart\", () => [])\n\nQuelle est une limite de cet état ?",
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
    "question": "// server/api/items/[id].get.ts\nexport default defineEventHandler((event) => {\n  return getRouterParam(event, \"id\")\n})\n\nQue renvoie GET /items/7 ?",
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
    "question": "// server/api/echo.post.ts\nexport default defineEventHandler(async (event) => {\n  return await readBody(event)\n})\n\nQue fait cet endpoint ?",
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
    "question": "useSeoMeta({\n  title: \"Products\",\n  description: \"Our catalog\",\n  ogImage: \"/og.png\"\n})\n\nQuelle balise correspond à ogImage ?",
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
    "question": "// package.json scripts\n\"build\": \"nuxt build\",\n\"start\": \"node .output/server/index.mjs\"\n\nQue fait start ?",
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
    "question": "await $fetch(\"/api/health\")\n\nDans un test e2e @nuxt/test-utils, que vise $fetch ?",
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
    "question": "<NuxtImg src=\"/photo.jpg\" sizes=\"sm:100vw md:50vw lg:400px\" format=\"webp\" />\n\nQue produit la prop sizes ?",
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
    "question": "body {\n  font-family: \"Roboto\", sans-serif;\n}\n\nAvec @nuxt/fonts installé et sans configuration supplémentaire, que se passe-t-il au build ?",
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
    "question": "// nuxt.config.ts\ncss: [\"~/assets/css/theme.scss\"]\n\nLorsque app/assets/css/theme.scss existe, à quoi l’alias ~ fait-il référence ?",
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
    "question": "const { t } = useI18n()\n\nDans un composant, que renvoie t(\"welcome\") avec @nuxtjs/i18n ?",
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
    "question": "const heavy = defineAsyncComponent(() => import(\"~/components/Heavy.vue\"))\n\nQuel est le principal avantage dans Nuxt ?",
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
    "question": "// .env\nNUXT_API_SECRET=abc123\n// nuxt.config.ts\nruntimeConfig: { apiSecret: \"\" }\n\nComment le serveur lit-il le secret au runtime ?",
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
    "question": "const { error } = await useFetch(\"/api/items\")\nif (error.value) showError(error.value)\n\nQu’accomplit la vérification de error.value ?",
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
    "question": "<form @submit.prevent=\"submit\">\n  <input v-model=\"form.email\" />\n</form>\n\nQue fait .prevent dans ce formulaire Nuxt ?",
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
    "question": "// .env\nNUXT_PUBLIC_API_BASE=https://api.example.com\n// runtimeConfig: { public: { apiBase: \"/api\" } }\n\nQue renvoie useRuntimeConfig().public.apiBase ?",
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
    "question": "// nuxt.config.ts\nexport default defineNuxtConfig({\n  modules: [\"@nuxtjs/i18n\"]\n})\n\nQuand ce module est-il chargé ?",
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
    "question": "// tsconfig.json\n{ \"extends\": \"./.nuxt/tsconfig.json\" }\n\nPourquoi étendre .nuxt/tsconfig.json ?",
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
    "question": "<DevOnly>\n  <DebugPanel />\n</DevOnly>\n\nQue se passe-t-il dans un build de production ?",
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
  }
];
