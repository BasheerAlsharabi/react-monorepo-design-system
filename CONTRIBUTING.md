# Contributing

Thanks for contributing to **react-monorepo-design-system**!

## Branching & Commits

- Keep `main` stable and work on short-lived branches:
  - `feat/<name>` for new features or components
  - `fix/<name>` for bug fixes
  - `build/<name>` for packaging, exports, or build config
  - `chore/<name>` for tooling, docs, or CI
- Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat(ui): add button component`
  - `fix(theme): raise root theme selector specificity above :root`
  - `build: add package distribution and exports verification script`

## Local Verification Checklist

Run these before opening a Pull Request:

```powershell
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm verify:packages
```

## Versioning & Releases

1. For changes affecting a publishable package (`@rds/tokens`, `@rds/theme`, `@rds/ui`, `@rds/utils`), run `pnpm changeset` and commit the generated markdown file.
2. Document any **Breaking Changes** clearly with migration notes and mark a `major` bump.
3. Verify `pnpm verify:packages` and `pnpm pack --dry-run` before publishing.
4. Never commit tokens, credentials, or `.env` files. Use GitHub Actions secrets (`NPM_TOKEN`) for publishing.
5. Before publishing to npm publicly, update your package scope and change `"access"` in `.changeset/config.json` to `"public"`.
