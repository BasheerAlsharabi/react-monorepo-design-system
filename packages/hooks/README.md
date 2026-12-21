# `@rds/hooks`

Reusable React hooks for state management and media queries in the React Monorepo Design System.

## Exports

- `useControllableState<T>({ value, defaultValue, onChange })` — Supports controlled and uncontrolled patterns.
- `useDisclosure(initialOpen?)` — Open/close/toggle state helpers for overlays and disclosures.
- `useMediaQuery(query)` — SSR-safe CSS media query hook with listener cleanup.

## Usage

```ts
import { useControllableState, useDisclosure, useMediaQuery } from "@rds/hooks";
```
