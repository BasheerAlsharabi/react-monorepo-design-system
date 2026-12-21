# ADR-0002: Adopt pnpm Workspaces

## Status
Accepted

## Context
The monorepo needs fast dependency installation, strict dependency isolation (preventing phantom dependencies), and reliable local workspace package linking.

## Decision
Use pnpm Workspaces (`pnpm-workspace.yaml`) as the package manager and workspace linker, referencing internal packages via the `workspace:*` protocol.

## Consequences
- Strict `node_modules` layout catches undeclared dependencies early.
- Single lockfile (`pnpm-lock.yaml`) guarantees reproducible installs.
- Consumers cannot accidentally rely on hoisted transitive dependencies.

## Alternatives
- npm Workspaces (looser hoisting, slower disk usage).
- Yarn Workspaces (strong alternative, but pnpm matches project requirements and environment).
