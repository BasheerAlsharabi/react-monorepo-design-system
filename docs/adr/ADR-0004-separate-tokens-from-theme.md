# ADR-0004: Separate Design Tokens from Theme Engine

## Status
Accepted

## Context
The design system needs both framework-agnostic design values (colors, spacing, typography, radii, shadows, z-index, breakpoints, motion) and runtime theme management (light, dark, custom themes, system preference detection, and React integration).

## Decision
Split these responsibilities into two packages:
- `@rds/tokens`: Pure, framework-agnostic primitive and default semantic design tokens exported as TypeScript objects/types, CSS Custom Properties (`tokens.css`), and JSON (`tokens.json`).
- `@rds/theme`: Theme contract, Light/Dark/Custom theme definitions mapped to semantic token slots, runtime theme switching (`data-theme` / `prefers-color-scheme`), and optional React integration.

## Consequences
- Non-React consumers or build tools can consume `@rds/tokens` directly without pulling in runtime theme logic or React.
- Semantic tokens prevent UI components from hardcoding raw hex values or spacing numbers.
- Theme authors override semantic variables only, keeping component styles stable across themes.
- Both packages stay small and testable, with a strict one-way dependency: `@rds/theme -> @rds/tokens`.

## Alternatives
- Merging tokens and runtime theme engine into a single `@rds/theme` package (simpler package count, but couples static build-time tokens with runtime DOM/React APIs).
- Defining raw CSS variables directly inside `@rds/ui` (harder to share or override outside React components).
