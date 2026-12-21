# `@rds/tokens`

Framework-agnostic design tokens for the React Monorepo Design System. Contains primitive palettes, default semantic mappings, TypeScript definitions, and generated CSS Custom Properties and JSON artifacts.

## Exports

- `@rds/tokens` — TypeScript objects, types (`SemanticColorTokens`, `DesignTokens`), and CSS formatting helpers (`toCssVariablesMap`, `formatCssCustomProperties`, `toCssCustomProperties`).
- `@rds/tokens/tokens.css` — Generated `:root` CSS Custom Properties (`--rds-*`).
- `@rds/tokens/tokens.json` — Generated JSON representation of all tokens.

## Usage

```ts
import { primitiveColors, semanticColors, spacing } from "@rds/tokens";
import "@rds/tokens/tokens.css";
```

## Token Groups

- Primitive colors (`neutral`, `blue`, `green`, `amber`, `red`, `white`, `black`)
- Semantic colors (`surface`, `text`, `border`, `action`, `status`)
- Spacing (`0`–`16`)
- Typography (`fontFamily`, `fontSize`, `fontWeight`, `lineHeight`)
- Border radius (`radii`) and border width (`borderWidth`)
- Shadows, z-index, breakpoints, and motion (`duration`, `easing`)

## Scripts

- `pnpm build` — Compiles ESM + `.d.ts` and generates `dist/tokens.css` and `dist/tokens.json`.
- `pnpm typecheck` — Type-checks without emitting.
- `pnpm test` — Runs Vitest unit tests.
- `pnpm clean` — Removes `dist/`.
