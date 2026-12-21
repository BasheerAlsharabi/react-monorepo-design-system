# `@rds/theme`

Theme contract, built-in Light/Dark themes, custom theme builder, runtime switching helpers, and optional React integration built on top of `@rds/tokens`.

## Exports

- `@rds/theme` — Framework-agnostic theme definitions (`lightTheme`, `darkTheme`, `createTheme`), CSS serialization (`themeToCss`, `themeToCssVariables`), and runtime utilities (`applyTheme`, `resolveTheme`, `getSystemTheme`, `watchSystemTheme`, `readStoredTheme`, `persistTheme`, `isThemePreference`).
- `@rds/theme/react` — Optional React `ThemeProvider` and `useTheme()` hook (React is an optional `peerDependency`).
- `@rds/theme/themes.css` — Generated CSS custom properties for `:root, [data-theme="light"]` and `[data-theme="dark"]`.

## Usage

```tsx
import "@rds/tokens/tokens.css";
import "@rds/theme/themes.css";
import { ThemeProvider, useTheme } from "@rds/theme/react";

function ThemeSwitcher() {
  const { preference, resolvedTheme, setPreference } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setPreference(resolvedTheme === "dark" ? "light" : "dark")}
    >
      Theme: {preference} ({resolvedTheme})
    </button>
  );
}

export function Root() {
  return (
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>
  );
}
```

## Scripts

- `pnpm build` — Compiles ESM + `.d.ts` and generates `dist/themes.css`.
- `pnpm typecheck` — Type-checks without emitting.
- `pnpm test` — Runs Vitest unit tests.
- `pnpm clean` — Removes `dist/`.
