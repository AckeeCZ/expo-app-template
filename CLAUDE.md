# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Overview

Yarn Workspaces + Turbo monorepo with one app and shared packages:

- `apps/mobile` — React Native / Expo 55 (React Navigation, React 19)
- `packages/` — shared API client, common utils, env, errors, localization, logger
- `tooling/` — shared ESLint, Prettier, TypeScript configs

Package manager: **Yarn 4.9.1** (corepack). Always use `yarn`, never `npm` or `pnpm`.

## Common Commands

### Root (runs across all workspaces via Turbo)

```bash
yarn start         # start the mobile dev server via Turbo (expo start, interactive TUI)
yarn lint          # lint all workspaces in parallel
yarn lint:fix      # lint + auto-fix
yarn format        # prettier all workspaces
yarn cir-dep       # check for circular dependencies (madge)
yarn build         # validation gate (runs lint, format, cir-dep, types-check)
```

### Mobile (`apps/mobile`)

```bash
yarn start                 # expo start (dev server)
yarn ios / yarn android    # start on simulator/emulator
yarn types-check           # tsc --noEmit
yarn lint                  # expo lint
yarn test:unit             # jest --watchAll
yarn test:unit:ci          # jest --coverage
yarn test:e2e              # maestro test .maestro/
yarn build:ios             # EAS build for iOS (preview profile)
yarn build:android         # EAS build for Android (preview profile)
```

## Code Style

**Indentation: 4 spaces** (not 2 — enforced by Prettier and ESLint).

Prettier settings (from `tooling/prettier`):

- `singleQuote: true`, `jsxSingleQuote: true`
- `semi: true`
- `printWidth: 120`
- `tabWidth: 4`
- `trailingComma: 'all'`
- `arrowParens: 'avoid'`
- No trailing commas in JSON files (Prettier override)

**Import order** (enforced by `@ianvs/prettier-plugin-sort-imports`):

1. React / React Native
2. Node built-ins
3. Third-party packages
4. Workspace packages (`@workspace/*`)
5. Path aliases (`@/*`, `~/*`)
6. Relative imports

## TypeScript

Strict mode is enabled everywhere. Key non-default options:

- `verbatimModuleSyntax: true` — use `import type` for type-only imports
- `isolatedModules: true`
- `moduleDetection: 'force'`

Path aliases in `apps/mobile`:

- `@/*` → `src/*`
- `~/*` → `src/*`
- `@/assets/*` → `assets/*`

Workspace packages are imported as `@workspace/api`, `@workspace/common`, etc.

## ESLint

ESLint v9 **flat config** is used (not legacy `.eslintrc`). Config files are named `eslint.config.mjs`. The React Native config is at `tooling/eslint/config/react-native.js`.

Notable rule: **no anonymous default exports** for React components — always name your exports.

## Testing

Both unit and E2E tests are actively used:

- **Unit:** Jest with `jest-expo` preset. Test files: `**/__tests__/**/*.test.(tsx|ts)`. Run with `yarn test:unit:ci` for CI (includes coverage).
- **E2E:** Maestro. Tests live in `.maestro/`. Run with `yarn test:e2e`.

## Git Workflow

GitFlow branching:

- `main` — production
- `stage` — staging
- `dev` — development integration
- `feature/*`, `release/*`, `hotfix/*` — short-lived branches

CI runs on merge requests (GitLab CI). `yarn install --immutable` is used in CI — do not update `yarn.lock` mid-PR unless intentional.

Git hooks (Husky):

- **pre-commit:** `yarn pre-commit` — runs Prettier on staged files + ESLint fix
- **pre-push:** `yarn cir-dep` — circular dependency check

## Environment Setup

Copy `.env.template.local` to `.env.local` and fill in values before running locally:

```bash
cp apps/mobile/.env.template.local apps/mobile/.env.local
```

Key variables:

- `EXPO_PUBLIC_BUILD_ENV` — `development` | `stage` | `production`
- `EXPO_PUBLIC_SENTRY_DSN` — Sentry DSN (optional in development)
- `EXPO_PUBLIC_DEV_SENTRY_DISABLED` — set `"true"` to skip Sentry in dev
- `SENTRY_AUTH_TOKEN` — required for source map upload during EAS builds

## Git Conventions

- **Gitmoji** commit style: `<emoji> <Short imperative description>`
    - ✨ New feature, 🐛 Bug fix, ♻️ Refactor, 📝 Docs, ⬆️ Dependency upgrade, 💚 CI fix
- Main branch: `development`

## Mobile App Architecture

- **Routing:** React Navigation v7 — manual stack/tab setup in `src/App.tsx` (not file-based)
    - Root stack: `AppLoader` (redirect screen) → `TabNavigator`
    - Tab navigator: `HomeNavigator`, `MenuNavigator` (each a native stack)
    - Route names defined in `src/config/routes.ts`
    - Deep linking configured with `mobile://` scheme
- **Feature modules:** `src/modules/` — each module owns its own components, hooks, and types
    - `api/` — React Query providers and `QueryLoader`
    - `app/` — navigation components and screen stubs
    - `form/` — React Hook Form + Zod, localized error resolver
    - `intl/` — i18n provider, locale detection hooks
    - `sentry/` — Sentry init and app logger instance
- **Forms:** React Hook Form + Zod validation, with `useLocalizedResolver` for i18n error messages
- **i18n:** `expo-localization` for device locale detection, `react-intl` for message formatting, translations from `@workspace/localization`
- **Error tracking:** Sentry via `@sentry/react-native` — initialized in `src/modules/sentry/init.ts`, `Sentry.wrap()` at root, `<ErrorBoundary>` wraps the component tree
- **Logging:** `@workspace/logger` — use the `logger` export from `src/modules/sentry`
- **Animations:** Reanimated 4
- **React Compiler** is enabled (`experiments.reactCompiler: true` in `app.json`)
