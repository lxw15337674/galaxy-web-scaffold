# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vinext + React 19 starter backed by Drizzle and Cloudflare Workers. Route entrypoints live in `app/`, with localized pages under `app/[locale]/` and API routes under `app/api/`. Shared shell and UI primitives live in `src/components/`. Locale config and copy live in `src/i18n/`. Database bootstrap lives in `src/db/`, while the minimal example schema lives in `db/schema.ts`. Worker-specific deployment code lives in `worker/`. Static assets live in `public/`.

## Build, Test, and Development Commands
Use `pnpm` throughout.

- `pnpm dev`: start the local app on port `3003`.
- `pnpm build`: produce the production build with Vinext.
- `pnpm start`: serve the built app locally.
- `pnpm lint`: run ESLint across the repo.
- `pnpm typecheck`: run TypeScript without emitting files.
- `pnpm db:generate` / `pnpm db:migrate`: generate and apply Drizzle migrations.
- `pnpm db:studio`: inspect the database locally.

## Coding Style & Naming Conventions
TypeScript runs in `strict` mode; keep types explicit at module boundaries. Use 2-space indentation, ESM imports, and the `@/*` path alias for files under `src/`. Use PascalCase for React components and kebab-case for route folders and non-component filenames. Keep the starter generic: new domain logic should be grouped by product area instead of inheriting names from the source project.

## Testing Guidelines
There is no dedicated unit test suite in the current repo. Treat `pnpm lint`, `pnpm typecheck`, and `pnpm build` as the validation baseline. For database changes, validate `pnpm db:generate` and review the generated migration before applying it.

## Commit & Pull Request Guidelines
Use short imperative Conventional Commit subjects such as `feat: add pricing shell` or `chore: simplify worker env`. Keep unrelated changes separate. Pull requests should summarize the user-facing change, affected routes or APIs, and any new env vars or migration requirements. Ensure validation passes before requesting review.

## Security & Configuration Tips
Secrets belong in local env files or deployment secret stores, never in source. Common values include `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, and `NEXT_PUBLIC_SITE_URL`. Before deploying, update `wrangler.jsonc` and confirm that your canonical URL matches the production domain.
