# Changesets

This folder is managed by [`@changesets/cli`](https://github.com/changesets/changesets) for Semantic Versioning and release notes across publishable packages (`@rds/tokens`, `@rds/theme`, `@rds/ui`, `@rds/utils`).

Apps (`@rds/docs`, `@rds/playground`, `@rds/example-app`) and internal tooling (`@rds/tsconfig`) are ignored in `config.json`.

## Usage

```powershell
pnpm changeset            # Create a changeset describing your change and bump type
pnpm changeset status     # Check pending changesets
pnpm version-packages     # Apply version bumps and update changelogs
```

Before publishing publicly to npm, claim your package scope and change `"access"` in `config.json` from `"restricted"` to `"public"`.
