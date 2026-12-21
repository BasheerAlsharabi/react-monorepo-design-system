# React Monorepo Design System

A scalable, modular React Design System built with **pnpm Workspaces**, **Turborepo**, **TypeScript**, and **Vite**, following [`React_Monorepo_Design_System_Engineering_Guide.md`](./React_Monorepo_Design_System_Engineering_Guide.md).

## Architecture

```text
apps/docs ─────────────┐
apps/playground ───────┼────> packages/ui ──> packages/utils
apps/example-app ──────┘      ├──> packages/theme ──> packages/tokens
                              ├──> packages/icons
                              ├──> packages/hooks
                              └──> packages/utils
```

Planned dependency direction (target architecture):

```text
apps/docs ─────────────┐
apps/playground ───────┼────> packages/ui
apps/example-app ──────┘             │
                                     ├──> packages/theme ──> packages/tokens
                                     ├──> packages/icons
                                     ├──> packages/hooks
                                     └──> packages/utils
```

Rules:
- `apps/` may consume `packages/`; `packages/` must never depend on `apps/`.
- No circular dependencies between packages.
- Consumer apps import packages through their public `exports` (`dist/`), never internal `src/` paths.

## Current Status

| Phase | Status | Scope |
|---|---|---|
| 0. Repository & Environment | Implemented | Git (`origin` connected), `.gitignore`, `.npmrc`, `.gitattributes`, `LICENSE`, `CONTRIBUTING.md`, ADRs |
| 1. Monorepo Foundation | Implemented | `pnpm-workspace.yaml`, `turbo.json`, `@rds/tsconfig`, `@rds/utils`, `@rds/example-app` |
| 2. Quality Tooling | Implemented | ESLint 9, Prettier, Vitest, React Testing Library, `.github/workflows/ci.yml` |
| 3. Design Tokens | Implemented | `packages/tokens` (`@rds/tokens`: TS, `tokens.css`, `tokens.json`, `ADR-0004`) |
| 4. Theme System | Implemented | `packages/theme` (`@rds/theme`, `@rds/theme/react`, `@rds/theme/themes.css`) wired into `apps/example-app` |
| 5. UI Core | Implemented | `packages/ui` (`Button`, `Text`, `Input`, `Card`, `styles.css`) consumed by `apps/example-app` |
| 6. Advanced Components | Implemented | `Dialog`, `Tabs`, `Accordion`, `Select`, `Popover` in `packages/ui` with keyboard & focus management |
| 7. Docs & Playground | Implemented | `apps/docs` (`@rds/docs`, port `5175`) and `apps/playground` (`@rds/playground`, port `5176`) |
| 8. Build & Distribution | Implemented | `scripts/verify-packages.mjs` (`pnpm verify:packages`) + `pnpm pack --dry-run` verified across all 4 packages |
| 9. Versioning & Publishing | Implemented | `@changesets/cli` (`.changeset/config.json`), `CONTRIBUTING.md`, `LICENSE`, `.github/PULL_REQUEST_TEMPLATE.md` |
| 10. CI/CD | Implemented | `.github/workflows/ci.yml` (includes package audit & pack dry-run) and manual `.github/workflows/release.yml` |

## Prerequisites

- **Node.js**: >= 22.0.0 (verified with v22.19.0)
- **pnpm**: >= 10.0.0 (verified with v11.15.1)
- **Git**: verified with v2.51.0

## Quick Start

```powershell
pnpm install
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm verify:packages
pnpm test:e2e
pnpm --filter @rds/example-app dev  # http://localhost:5173
pnpm --filter @rds/docs dev         # http://localhost:5175
pnpm --filter @rds/playground dev   # http://localhost:5176
```

## Workspace Structure (Implemented)

- `tooling/typescript` (`@rds/tsconfig`): Shared TypeScript base, library, and React app configurations.
- `packages/tokens` (`@rds/tokens`): Framework-agnostic design tokens, CSS custom properties, and JSON output.
- `packages/theme` (`@rds/theme`): Theme contract, Light/Dark/Custom themes, `themes.css`, and optional React `ThemeProvider`/`useTheme`.
- `packages/icons` (`@rds/icons`): Accessible SVG icon library (`aria-hidden` decorative default, `label` for meaningful icons).
- `packages/hooks` (`@rds/hooks`): Reusable React hooks (`useControllableState`, `useDisclosure`, `useMediaQuery`).
- `packages/ui` (`@rds/ui`): Accessible React components (16 components: `Button`, `Text`, `Input`, `Card`, `Select`, `Dialog`, `Tabs`, `Accordion`, `Popover`, `Badge`, `Divider`, `Alert`, `Spinner`, `Skeleton`, `Checkbox`, `Switch`) and `@rds/ui/styles.css`.
- `packages/utils` (`@rds/utils`): Framework-agnostic utility library built to ESM + `.d.ts` in `dist/`.
- `e2e/` (`@playwright/test`): End-to-end tests across `example-app`, `docs`, and `playground`.
- `apps/docs` (`@rds/docs`): Documentation website with live token swatches, API prop tables, and theming guides.
- `apps/playground` (`@rds/playground`): Interactive prop playground with live JSX snippet preview.
- `apps/example-app` (`@rds/example-app`): React + Vite consumer app verifying public package `exports`.
- `docs/adr/`: Architecture Decision Records.
