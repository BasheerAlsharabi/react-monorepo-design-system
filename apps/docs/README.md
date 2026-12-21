# `@rds/docs` — Projects Portal & Documentation

Unified portal and documentation app powered by **TanStack Router**, `@rds/ui`, `@rds/theme`, `@rds/tokens`, and `@rds/icons`.

## Routes

- `/` — Projects Portal (search by name/description/tags, filter by category/status, validated search params `q`, `category`, `status`).
- `/projects/$projectId` — Project detail view with metadata, tags, and usage/import snippet.
- `/docs?section=<id>` — Design System documentation (`getting-started`, `architecture`, `tokens`, `theming`, `components`, `icons-hooks`, `a11y`).
- `/playground` — Embedded quick sandbox with optional link to standalone `@rds/playground`.
- `*` — Accessible 404 route.

## Environment Variables (Optional)

- `VITE_PLAYGROUND_URL` — Deployed URL for `@rds/playground`.
- `VITE_EXAMPLE_APP_URL` — Deployed URL for `@rds/example-app`.

No `localhost` URLs are hardcoded into the production bundle.

## Hosting Note (SPA Fallback)

Configure your static host to rewrite unknown paths (e.g. `/docs`, `/projects/ui`) to `index.html` so direct links and page reloads resolve cleanly via TanStack Router.

## Deferred TanStack Libraries

- **TanStack Query:** Intentionally deferred while `src/data/projects.ts` is a static TypeScript module. Introduce when project data comes from a live API.
- **TanStack Virtual / Form:** Intentionally deferred until large lists or complex multi-field forms exist.
