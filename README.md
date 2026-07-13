# React Native Template by Ackee

This is a [React Native](https://reactnative.dev/) / [Expo](https://expo.dev/) monorepo bootstrapped with [`create-expo`](https://docs.expo.dev/more/create-expo/).

## Stack

- **App:** React Native + Expo 55, React 19, React Navigation v7
- **Monorepo:** Yarn Workspaces + Turbo
- **Forms:** React Hook Form + Zod
- **i18n:** expo-localization + react-intl + `@workspace/localization`
- **Error tracking:** Sentry (`@sentry/react-native`)
- **Animations:** Reanimated 4
- **React Compiler** enabled

## Getting Started

### 1. Enable package manager & install dependencies

This project uses `yarn@4.x` via Corepack:

```sh
corepack enable
yarn
```

### 2. Set up environment variables

Copy the template and fill in the required values:

```sh
cp apps/mobile/.env.template.local apps/mobile/.env.local
```

Key variables:

| Variable                          | Description                              |
| --------------------------------- | ---------------------------------------- |
| `EXPO_PUBLIC_BUILD_ENV`           | `development` \| `stage` \| `production` |
| `EXPO_PUBLIC_SENTRY_DSN`          | Sentry DSN (optional in development)     |
| `EXPO_PUBLIC_DEV_SENTRY_DISABLED` | Set `"true"` to disable Sentry locally   |
| `SENTRY_AUTH_TOKEN`               | Required for EAS source map uploads      |

### 3. Start the development server

```sh
# Start Expo dev server
yarn start

# Or launch directly on a simulator/emulator
yarn ios
yarn android
```

## Project Structure

```
apps/
  mobile/         # React Native / Expo app
packages/
  api/            # API client (React Query)
  common/         # Shared utilities
  env/            # Environment validation
  errors/         # Error types
  localization/   # i18n messages
  logger/         # Logger (Sentry-backed)
tooling/
  eslint/         # Shared ESLint flat config
  prettier/       # Shared Prettier config
  typescript/     # Shared TypeScript configs
```

## Common Commands

### Root (all workspaces via Turbo)

```sh
yarn lint          # lint all workspaces
yarn lint:fix      # lint + auto-fix
yarn format        # prettier all workspaces
yarn test:ci       # unit tests with coverage
yarn cir-dep       # circular dependency check
yarn build         # full build
```

### Mobile (`apps/mobile`)

```sh
yarn start              # expo start
yarn ios                # run on iOS simulator
yarn android            # run on Android emulator
yarn types-check        # tsc --noEmit
yarn lint               # expo lint
yarn test:unit          # jest --watchAll
yarn test:unit:ci       # jest --coverage
yarn test:e2e           # maestro test .maestro/
yarn build:ios          # EAS build for iOS (preview)
yarn build:android      # EAS build for Android (preview)
```

## Localizations

Translations live in `packages/localization`. The `@workspace/localization` package is consumed by the mobile app via `react-intl`.

To add or update translations, edit the message files directly in `packages/localization/translations/`.

## Release

The versioning follows:

- `major` — production releases
- `minor` — stage releases
- `patch` — hotfixes / minor fixes

Builds are created via EAS:

```sh
# From apps/mobile
yarn build:ios
yarn build:android
```

## Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [EAS Build](https://docs.expo.dev/build/introduction/)
