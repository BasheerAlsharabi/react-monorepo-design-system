# ADR-0001: Separate Apps and Packages

## Status
Accepted

## Context
We need a single repository containing consumer applications (documentation, playground, example consumer) and independently reusable, publishable libraries (tokens, theme, UI components, utilities).

## Decision
Use `apps/` for runnable applications and `packages/` for reusable libraries, with internal shared configs under `tooling/`.

## Consequences
- Apps may depend on packages.
- Packages must never depend on apps.
- Package boundaries require explicit ownership and public `exports`.
- Circular dependencies are prohibited.

## Alternatives
- A single shared `src/` directory without package boundaries.
- Separate repositories per package, which increases coordination overhead early on.
