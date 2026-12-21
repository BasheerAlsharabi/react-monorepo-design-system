# `@rds/utils`

Framework-agnostic utility functions for the React Monorepo Design System. This package has zero runtime dependencies and does not depend on React.

## Usage

```ts
import { cn, isDefined } from "@rds/utils";

const className = cn("btn", { "btn--active": true, "btn--disabled": false });
// => "btn btn--active"

const values = ["a", null, "b", undefined].filter(isDefined);
// => ["a", "b"]
```

## Public API

- `cn(...inputs: ClassValue[]): string` — Composes class name strings from strings, numbers, arrays, and condition dictionaries.
- `isDefined<T>(value: T | null | undefined): value is T` — Type guard excluding `null` and `undefined`.
- `assertNever(value: never, message?: string): never` — Exhaustiveness check helper for discriminated unions.

## Scripts

- `pnpm build` — Emits ESM JavaScript, source maps, and `.d.ts` declarations to `dist/`.
- `pnpm typecheck` — Type-checks source files without emitting.
- `pnpm clean` — Removes `dist/`.
