# `@rds/ui`

Accessible core React components built on top of `@rds/utils` and styled strictly with `@rds/tokens` / `@rds/theme` CSS Custom Properties.

## Exports

- `@rds/ui` — Components (`Button`, `Text`, `Input`, `Card`, `CardHeader`, `CardBody`, `CardFooter`) and TypeScript prop types.
- `@rds/ui/styles.css` — Component styles consuming `--rds-*` semantic CSS variables (including `:focus-visible` and `prefers-reduced-motion`).

## Usage

Import token and theme stylesheets before `@rds/ui/styles.css`:

```tsx
import "@rds/tokens/tokens.css";
import "@rds/theme/themes.css";
import "@rds/ui/styles.css";
import { Button, Card, CardBody, CardHeader, Input, Text } from "@rds/ui";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <Text as="h2" size="xl" weight="semibold">
          Welcome
        </Text>
      </CardHeader>
      <CardBody>
        <Input label="Email" placeholder="you@example.com" />
        <Button variant="primary">Continue</Button>
      </CardBody>
    </Card>
  );
}
```

## Scripts

- `pnpm build` — Compiles ESM + `.d.ts` and copies `styles.css` to `dist/styles.css`.
- `pnpm typecheck` — Type-checks without emitting.
- `pnpm test` — Runs Vitest + React Testing Library tests.
- `pnpm clean` — Removes `dist/`.
