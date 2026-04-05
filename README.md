# Galaxy Web Scaffold

`Galaxy Web Scaffold` is a cleaned full-stack starter extracted from `galaxy-trending-web`.

What it keeps:

- Vinext + Next App Router
- Cloudflare Worker deployment entry
- Tailwind + shadcn/ui foundation
- `next-intl` locale routing
- Drizzle + Turso connection skeleton

What it removes:

- Trend-platform business routes
- Platform-specific schemas and migrations
- Crawlers, cron jobs, and ingestion scripts
- Business API routes and SEO wiring

## Structure

- `app/`: localized routes, metadata routes, and API handlers
- `src/components/`: app shell and reusable UI components
- `src/i18n/`: locale config and copy
- `src/db/`: database client bootstrap
- `db/schema.ts`: minimal example schema for Drizzle
- `worker/`: Cloudflare Worker entry for production deploys

## Local Development

```bash
pnpm install
pnpm dev
```

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Database

Required when you want database access:

- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`

Recommended in production:

- `NEXT_PUBLIC_SITE_URL`

Common workflow:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:studio
```

The starter exposes:

- `GET /api/db-health`
- `GET /api/example-items`

## Deployment

Local preview still uses:

```bash
pnpm build
pnpm start
```

Cloudflare deploy commands:

```bash
pnpm deploy:cloudflare
pnpm deploy:cloudflare:preview
```

Before deploying, customize:

- `wrangler.jsonc`
- `NEXT_PUBLIC_SITE_URL`
- `db/schema.ts`
- starter copy in `src/i18n/messages.ts`
