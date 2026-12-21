# `@rds/ui`

Accessible core and interactive React components built on top of `@rds/utils` and styled strictly with `@rds/tokens` / `@rds/theme` CSS Custom Properties.

## Exports

- `@rds/ui`
  - **Core:** `Button`, `Text`, `Input`, `Card` (`CardHeader`, `CardBody`, `CardFooter`)
  - **Forms & Interaction:** `Select`, `Dialog` (`DialogFooter`), `Tabs` (`TabList`, `Tab`, `TabPanel`), `Accordion` (`AccordionItem`, `AccordionTrigger`, `AccordionContent`), `Popover` (`PopoverTrigger`, `PopoverContent`)
- `@rds/ui/styles.css` — Component styles consuming `--rds-*` semantic CSS variables (with `:focus-visible` and `prefers-reduced-motion`).

## Usage

Import token and theme stylesheets before `@rds/ui/styles.css`:

```tsx
import "@rds/tokens/tokens.css";
import "@rds/theme/themes.css";
import "@rds/ui/styles.css";
import { Button, Card, CardBody, CardHeader, Input, Text } from "@rds/ui";
```

## Scripts

- `pnpm build` — Compiles ESM + `.d.ts` and copies `styles.css` to `dist/styles.css`.
- `pnpm typecheck` — Type-checks without emitting.
- `pnpm test` — Runs Vitest + React Testing Library tests.
- `pnpm clean` — Removes `dist/`.
