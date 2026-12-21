# `@rds/icons`

Accessible, lightweight SVG icons authored under the repository's MIT license.

## Exports

- `SearchIcon`, `CheckIcon`, `XIcon`, `SunIcon`, `MoonIcon`, `AlertCircleIcon`, `InfoIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `RefreshIcon`
- `createIcon(displayName, paths)` — helper for custom icons sharing the same accessibility contract.

## Accessibility Contract

- Omit `label` for decorative icons (`aria-hidden="true"`).
- Pass `label` when an icon conveys standalone meaning (`role="img"` + `aria-label`).
- `size` accepts `"sm"` (`16px`), `"md"` (`20px`), `"lg"` (`24px`), or a numeric pixel size.

## License

All SVG paths in this package are original minimal geometric icons released under the repository MIT license.
