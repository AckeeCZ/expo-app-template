# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Overview

pnpm workspaces + Turbo monorepo with one app and shared packages:

- `apps/mobile` — React Native / Expo 55 (React Navigation, React 19)
- `packages/` — shared API client, common utils, env, errors, localization, logger
- `tooling/` — shared ESLint, Prettier, TypeScript configs

Package manager: **pnpm 11.22.0** (corepack). Always use `pnpm`, never `npm` or `yarn`.

## Common Commands

### Root (runs across all workspaces via Turbo)

```bash
pnpm start         # start the mobile dev server via Turbo (expo start, interactive TUI)
pnpm lint          # lint all workspaces in parallel
pnpm lint:fix      # lint + auto-fix
pnpm format        # prettier all workspaces
pnpm cir-dep       # check for circular dependencies (madge)
pnpm build         # validation gate (lint, cir-dep, types-check, prettier --check)
```

### Mobile (`apps/mobile`)

```bash
pnpm start                 # expo start (dev server)
pnpm ios / pnpm android    # start on simulator/emulator
pnpm types-check           # tsc --noEmit
pnpm lint                  # expo lint
pnpm test:unit             # jest --watchAll
pnpm test:unit:ci          # jest --coverage
pnpm test:e2e              # maestro test .maestro/
pnpm build:ios             # EAS build for iOS (preview profile)
pnpm build:android         # EAS build for Android (preview profile)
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

- **Unit:** Jest with `jest-expo` preset. Test files: `**/__tests__/**/*.test.(tsx|ts)`. Run with `pnpm test:unit:ci` for CI (includes coverage).
- **E2E:** Maestro. Tests live in `.maestro/`. Run with `pnpm test:e2e`.

## Git Workflow

GitFlow branching:

- `main` — production
- `stage` — staging
- `dev` — development integration
- `feature/*`, `release/*`, `hotfix/*` — short-lived branches

CI runs on merge requests (GitLab CI). `pnpm install --frozen-lockfile` is used in CI — do not update `pnpm-lock.yaml` mid-PR unless intentional.

Git hooks (Husky):

- **pre-commit:** `pnpm pre-commit` — runs Prettier on staged files + ESLint fix
- **pre-push:** `pnpm cir-dep` — circular dependency check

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
