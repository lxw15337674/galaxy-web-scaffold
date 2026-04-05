import type { Locale } from '@/i18n/config';

interface LocaleMessages {
  common: {
    siteName: string;
    siteTagline: string;
    navHome: string;
    navStarter: string;
    navData: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
  };
  home: {
    metadataTitle: string;
    metadataDescription: string;
    metadataKeywords: string[];
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    foundationTitle: string;
    foundationDescription: string;
    foundationItems: string[];
    fullstackTitle: string;
    fullstackDescription: string;
    fullstackItems: string[];
    localesTitle: string;
    localesDescription: string;
    openLocale: string;
  };
  starter: {
    metadataTitle: string;
    metadataDescription: string;
    title: string;
    description: string;
    blocksTitle: string;
    blocks: string[];
    checklistTitle: string;
    checklist: string[];
  };
  data: {
    metadataTitle: string;
    metadataDescription: string;
    title: string;
    description: string;
    apiTitle: string;
    apiDescription: string;
    dbTitle: string;
    dbDescription: string;
    envTitle: string;
    envItems: string[];
    endpointHealthLabel: string;
    endpointExampleLabel: string;
    schemaHint: string;
  };
}

const messages: Record<Locale, LocaleMessages> = {
  en: {
    common: {
      siteName: 'Galaxy Web Scaffold',
      siteTagline: 'Vinext starter',
      navHome: 'Home',
      navStarter: 'Starter',
      navData: 'Data',
      themeLabel: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
    },
    home: {
      metadataTitle: 'Galaxy Web Scaffold',
      metadataDescription: 'A multilingual full-stack starter with Vinext, Cloudflare Worker deployment, and Drizzle/Turso wiring.',
      metadataKeywords: ['vinext starter', 'cloudflare worker', 'drizzle', 'turso', 'next-intl', 'tailwind'],
      eyebrow: 'Clean Full-Stack Base',
      title: 'Start from a working shell instead of an empty repo.',
      description:
        'This scaffold keeps the app shell, internationalized routing, Tailwind, shadcn/ui, Cloudflare Worker deployment, and a minimal Drizzle database layer.',
      primaryCta: 'Open starter guide',
      secondaryCta: 'Inspect data layer',
      foundationTitle: 'What stays',
      foundationDescription: 'The project still behaves like a deployable product, not a toy example.',
      foundationItems: [
        'Localized App Router structure with locale redirects and metadata alternates.',
        'Reusable app shell with theme switcher and responsive navigation.',
        'Cloudflare Worker entry ready for Vinext production output.',
      ],
      fullstackTitle: 'What you replace next',
      fullstackDescription: 'The remaining pieces are deliberately generic so new business code has a clean landing spot.',
      fullstackItems: [
        'Swap the sample schema in db/schema.ts for your real domain tables.',
        'Replace example routes and copy with your product pages and API handlers.',
        'Adjust wrangler.jsonc, environment variables, and deployment bindings for your stack.',
      ],
      localesTitle: 'Built-in locales',
      localesDescription: 'The starter ships with English, Chinese, Spanish, and Japanese locale routing.',
      openLocale: 'Open locale homepage',
    },
    starter: {
      metadataTitle: 'Starter Guide',
      metadataDescription: 'Overview of the reusable app shell and where to plug in product code.',
      title: 'Starter Guide',
      description: 'Use this page as the handoff point before product-specific implementation starts.',
      blocksTitle: 'Reusable building blocks',
      blocks: [
        'app/: localized routes, metadata routes, and API handlers.',
        'src/components/: app shell plus reusable shadcn/ui primitives.',
        'src/db/ + db/schema.ts: database bootstrap and a minimal example schema.',
      ],
      checklistTitle: 'First edits to make',
      checklist: [
        'Rename the project in package.json and wrangler.jsonc if this folder name changes.',
        'Replace starter copy in src/i18n/messages.ts with your product copy.',
        'Define real tables in db/schema.ts and generate your first migration.',
        'Swap example API routes for production handlers once your data model is ready.',
      ],
    },
    data: {
      metadataTitle: 'Data Layer',
      metadataDescription: 'Reference page for the example API routes and Turso/Drizzle setup.',
      title: 'Data Layer',
      description: 'The starter keeps a thin database connection layer and two small API endpoints for smoke testing.',
      apiTitle: 'API endpoints',
      apiDescription: 'Use the sample endpoints to verify routing, JSON responses, and DB configuration behavior.',
      dbTitle: 'Database skeleton',
      dbDescription: 'The scaffold keeps Turso connection bootstrap and a single example table so you can migrate from a working baseline.',
      envTitle: 'Environment variables',
      envItems: [
        'NEXT_PUBLIC_SITE_URL for canonical URLs and sitemap generation.',
        'TURSO_DATABASE_URL to point Drizzle at your libSQL or Turso database.',
        'TURSO_AUTH_TOKEN when your database requires authenticated access.',
      ],
      endpointHealthLabel: 'DB health endpoint',
      endpointExampleLabel: 'Example JSON endpoint',
      schemaHint: 'The example table is intentionally minimal so your first migration starts from clean intent.',
    },
  },
  zh: {
    common: {
      siteName: 'Galaxy Web Scaffold',
      siteTagline: 'Vinext 脚手架',
      navHome: '首页',
      navStarter: '脚手架说明',
      navData: '数据层',
      themeLabel: '主题',
      themeLight: '浅色',
      themeDark: '深色',
      themeSystem: '跟随系统',
    },
    home: {
      metadataTitle: 'Galaxy Web Scaffold',
      metadataDescription: '一个保留 Vinext、Cloudflare Worker 与 Drizzle/Turso 接入能力的多语言全栈脚手架。',
      metadataKeywords: ['vinext 脚手架', 'cloudflare worker', 'drizzle', 'turso', 'next-intl', 'tailwind'],
      eyebrow: '干净的全栈底座',
      title: '不要从空仓库开始，而是从一个能跑的壳子开始。',
      description: '这个脚手架保留了应用壳、多语言路由、Tailwind、shadcn/ui、Cloudflare Worker 部署入口，以及最小可用的 Drizzle 数据层。',
      primaryCta: '查看脚手架说明',
      secondaryCta: '查看数据层',
      foundationTitle: '保留下来的东西',
      foundationDescription: '它仍然是一个能部署的站点基础，不是只会展示按钮的玩具模板。',
      foundationItems: [
        '带 locale 重定向和 alternates 的多语言 App Router 结构。',
        '带主题切换和响应式导航的通用应用外壳。',
        '可直接承接 Vinext 产物的 Cloudflare Worker 入口。',
      ],
      fullstackTitle: '接下来要替换的东西',
      fullstackDescription: '留下来的代码刻意保持中性，方便你把新业务落进去。',
      fullstackItems: [
        '把 db/schema.ts 里的示例表替换成你的真实领域模型。',
        '把示例页面和 API 路由替换成你的产品逻辑。',
        '按你的环境修改 wrangler.jsonc、环境变量和部署绑定。',
      ],
      localesTitle: '内置语言',
      localesDescription: '脚手架默认带英文、中文、西班牙语、日语四套 locale 路由。',
      openLocale: '进入该语言首页',
    },
    starter: {
      metadataTitle: '脚手架说明',
      metadataDescription: '概览这个可复用应用壳，以及业务代码应该接在哪里。',
      title: '脚手架说明',
      description: '在真正写业务前，这一页就是新的接手入口。',
      blocksTitle: '可复用模块',
      blocks: [
        'app/：本地化页面、metadata 路由和 API 处理器。',
        'src/components/：应用壳和可复用的 shadcn/ui 组件。',
        'src/db/ + db/schema.ts：数据库初始化和最小示例 schema。',
      ],
      checklistTitle: '建议先改的地方',
      checklist: [
        '如果目录名还会变，先同步修改 package.json 和 wrangler.jsonc 的项目名。',
        '把 src/i18n/messages.ts 里的占位文案替换成你的产品文案。',
        '在 db/schema.ts 中定义真实表结构并生成第一版 migration。',
        '等数据模型稳定后，再把示例 API 路由替换成正式接口。',
      ],
    },
    data: {
      metadataTitle: '数据层',
      metadataDescription: '示例 API 路由与 Turso/Drizzle 接入方式说明。',
      title: '数据层',
      description: '这个脚手架保留了很薄的一层数据库连接能力，并附带两个用于 smoke test 的 API。',
      apiTitle: 'API 端点',
      apiDescription: '先用这两个示例端点验证路由、JSON 响应和数据库配置行为。',
      dbTitle: '数据库骨架',
      dbDescription: '项目保留 Turso 连接和一个示例表，方便你从可运行的基线开始演进。',
      envTitle: '环境变量',
      envItems: [
        'NEXT_PUBLIC_SITE_URL：用于 canonical URL 和 sitemap。',
        'TURSO_DATABASE_URL：Drizzle 连接 libSQL 或 Turso 数据库的地址。',
        'TURSO_AUTH_TOKEN：数据库开启鉴权时需要的访问令牌。',
      ],
      endpointHealthLabel: '数据库健康检查',
      endpointExampleLabel: '示例 JSON 接口',
      schemaHint: '示例表刻意保持最小化，方便你从干净的第一版 migration 开始。',
    },
  },
  es: {
    common: {
      siteName: 'Galaxy Web Scaffold',
      siteTagline: 'Starter Vinext',
      navHome: 'Inicio',
      navStarter: 'Starter',
      navData: 'Datos',
      themeLabel: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      themeSystem: 'Sistema',
    },
    home: {
      metadataTitle: 'Galaxy Web Scaffold',
      metadataDescription: 'Starter full-stack multilenguaje con Vinext, despliegue en Cloudflare Worker y base Drizzle/Turso.',
      metadataKeywords: ['starter vinext', 'cloudflare worker', 'drizzle', 'turso', 'next-intl', 'tailwind'],
      eyebrow: 'Base full-stack limpia',
      title: 'Empieza desde una base que ya funciona.',
      description: 'Este scaffold mantiene el shell de la app, el routing con locales, Tailwind, shadcn/ui, despliegue en Cloudflare Worker y una capa minima de Drizzle.',
      primaryCta: 'Ver guia starter',
      secondaryCta: 'Ver capa de datos',
      foundationTitle: 'Lo que se conserva',
      foundationDescription: 'Sigue siendo una base desplegable, no un ejemplo vacio.',
      foundationItems: [
        'Estructura App Router localizada con redirects de idioma y alternates.',
        'Shell reutilizable con cambio de tema y navegacion responsive.',
        'Entrada Cloudflare Worker lista para la salida de produccion de Vinext.',
      ],
      fullstackTitle: 'Lo que debes reemplazar',
      fullstackDescription: 'Las piezas restantes son genericas a proposito para que tu negocio entre limpio.',
      fullstackItems: [
        'Sustituye la tabla de ejemplo en db/schema.ts por tus tablas reales.',
        'Reemplaza rutas y copy de ejemplo por tus paginas y handlers.',
        'Ajusta wrangler.jsonc, variables de entorno y bindings segun tu entorno.',
      ],
      localesTitle: 'Idiomas incluidos',
      localesDescription: 'El starter incluye rutas para ingles, chino, espanol y japones.',
      openLocale: 'Abrir inicio del idioma',
    },
    starter: {
      metadataTitle: 'Guia Starter',
      metadataDescription: 'Resumen del shell reutilizable y donde conectar codigo de producto.',
      title: 'Guia Starter',
      description: 'Usa esta pagina como punto de partida antes de escribir codigo de negocio.',
      blocksTitle: 'Bloques reutilizables',
      blocks: [
        'app/: rutas localizadas, metadata y handlers API.',
        'src/components/: shell de la app y componentes reutilizables.',
        'src/db/ + db/schema.ts: bootstrap de base de datos y schema minimo.',
      ],
      checklistTitle: 'Primeros cambios',
      checklist: [
        'Renombra el proyecto en package.json y wrangler.jsonc si cambias el nombre de la carpeta.',
        'Reemplaza el copy starter en src/i18n/messages.ts.',
        'Define tus tablas reales en db/schema.ts y genera la primera migracion.',
        'Sustituye las rutas API de ejemplo cuando tu modelo de datos este listo.',
      ],
    },
    data: {
      metadataTitle: 'Capa de Datos',
      metadataDescription: 'Pagina de referencia para los endpoints de ejemplo y la integracion Turso/Drizzle.',
      title: 'Capa de Datos',
      description: 'El starter mantiene una conexion minima a la base de datos y dos endpoints pequenos para pruebas.',
      apiTitle: 'Endpoints API',
      apiDescription: 'Usa los endpoints de ejemplo para verificar routing, respuestas JSON y configuracion de base de datos.',
      dbTitle: 'Esqueleto de base de datos',
      dbDescription: 'El scaffold conserva la conexion a Turso y una tabla de ejemplo para empezar desde una base real.',
      envTitle: 'Variables de entorno',
      envItems: [
        'NEXT_PUBLIC_SITE_URL para URLs canonicas y sitemap.',
        'TURSO_DATABASE_URL para conectar Drizzle con libSQL o Turso.',
        'TURSO_AUTH_TOKEN cuando la base requiera autenticacion.',
      ],
      endpointHealthLabel: 'Endpoint de salud DB',
      endpointExampleLabel: 'Endpoint JSON de ejemplo',
      schemaHint: 'La tabla de ejemplo es minima a proposito para que tu primera migracion empiece desde una intencion clara.',
    },
  },
  ja: {
    common: {
      siteName: 'Galaxy Web Scaffold',
      siteTagline: 'Vinext スターター',
      navHome: 'ホーム',
      navStarter: 'スターター',
      navData: 'データ層',
      themeLabel: 'テーマ',
      themeLight: 'ライト',
      themeDark: 'ダーク',
      themeSystem: 'システム',
    },
    home: {
      metadataTitle: 'Galaxy Web Scaffold',
      metadataDescription: 'Vinext、Cloudflare Worker デプロイ、Drizzle/Turso 接続を残した多言語フルスタック用スターター。',
      metadataKeywords: ['vinext starter', 'cloudflare worker', 'drizzle', 'turso', 'next-intl', 'tailwind'],
      eyebrow: 'クリーンなフルスタック土台',
      title: '空のリポジトリではなく、動くシェルから始める。',
      description: 'このスターターは、アプリシェル、多言語ルーティング、Tailwind、shadcn/ui、Cloudflare Worker デプロイ、最小の Drizzle データ層を保持します。',
      primaryCta: 'スターターガイドを見る',
      secondaryCta: 'データ層を見る',
      foundationTitle: '残したもの',
      foundationDescription: 'デプロイ可能な基盤を残しており、単なる UI サンプルではありません。',
      foundationItems: [
        'locale リダイレクトと alternates を備えた App Router 構成。',
        'テーマ切り替えとレスポンシブナビ付きの再利用可能なアプリシェル。',
        'Vinext 本番出力を受けられる Cloudflare Worker エントリ。',
      ],
      fullstackTitle: 'これから置き換えるもの',
      fullstackDescription: '残したコードは意図的に中立なので、新しい業務コードをきれいに載せられます。',
      fullstackItems: [
        'db/schema.ts のサンプル表を実際のドメイン表に置き換える。',
        'サンプルページと API ルートを本番ロジックに差し替える。',
        'wrangler.jsonc、環境変数、binding を自分の環境に合わせて調整する。',
      ],
      localesTitle: '組み込みロケール',
      localesDescription: '英語、中国語、スペイン語、日本語の locale ルーティングを同梱しています。',
      openLocale: 'この言語のトップへ',
    },
    starter: {
      metadataTitle: 'スターターガイド',
      metadataDescription: '再利用可能なアプリシェルと、業務コードを接続する場所の概要。',
      title: 'スターターガイド',
      description: '業務実装を始める前の引き継ぎ地点として使ってください。',
      blocksTitle: '再利用できる構成',
      blocks: [
        'app/: locale ページ、metadata ルート、API ハンドラ。',
        'src/components/: アプリシェルと再利用 UI コンポーネント。',
        'src/db/ + db/schema.ts: DB 初期化と最小のサンプル schema。',
      ],
      checklistTitle: '最初にやる変更',
      checklist: [
        'フォルダ名が変わるなら package.json と wrangler.jsonc の名前を先に合わせる。',
        'src/i18n/messages.ts のスターター文言を製品文言に置き換える。',
        'db/schema.ts で実表を定義し、最初の migration を生成する。',
        'データモデルが固まったらサンプル API を本番用に置き換える。',
      ],
    },
    data: {
      metadataTitle: 'データ層',
      metadataDescription: 'サンプル API ルートと Turso/Drizzle 接続の参照ページ。',
      title: 'データ層',
      description: 'このスターターは薄い DB 接続層と、動作確認用の小さな API を 2 つ残しています。',
      apiTitle: 'API エンドポイント',
      apiDescription: 'ルーティング、JSON 応答、DB 設定の挙動確認にサンプル API を使えます。',
      dbTitle: 'データベース骨格',
      dbDescription: 'Turso 接続とサンプル表を残しているので、動く基準から拡張できます。',
      envTitle: '環境変数',
      envItems: [
        'NEXT_PUBLIC_SITE_URL: canonical URL と sitemap 用。',
        'TURSO_DATABASE_URL: Drizzle から libSQL または Turso へ接続する URL。',
        'TURSO_AUTH_TOKEN: DB に認証が必要な場合のトークン。',
      ],
      endpointHealthLabel: 'DB ヘルスチェック',
      endpointExampleLabel: 'サンプル JSON API',
      schemaHint: 'サンプル表は最小構成のままにしてあり、最初の migration をきれいに始められます。',
    },
  },
};

export function getMessages(locale: Locale) {
  return messages[locale];
}
