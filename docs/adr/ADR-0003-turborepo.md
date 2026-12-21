# ADR-0003: Adopt Turborepo

## Status
Accepted

## Context
pnpm links workspace packages, but running tasks across interdependent packages (`build`, `typecheck`, `dev`) requires dependency-aware task ordering and caching.

## Decision
Use Turborepo (`turbo.json`) to orchestrate workspace tasks with explicit `dependsOn` relationships and cacheable `outputs`.

## Consequences
- Building or typechecking an app automatically ensures its workspace dependencies are built first (`^build`).
- Unchanged package builds can be reused from cache.
- Clear separation of responsibilities: pnpm manages dependencies; Turborepo orchestrates tasks.

## Alternatives
- Running `pnpm -r` scripts directly (no build caching, limited orchestration).
- Nx (more built-in scaffolding and plugins, higher configuration overhead than needed here).
