# Study with Love

A new independent cross-platform rebuild of Study with Love using TypeScript, React Native and Expo. The legacy Kotlin app is not modified and user data is intentionally not migrated.

## Stack

- Expo SDK 58 / React Native 0.88
- TypeScript strict mode
- React Native New Architecture enabled
- Expo Router file-based navigation
- Reanimated 4 + Worklets, Gesture Handler 3 and Skia
- Expo SQLite + Drizzle ORM
- Zustand and Zod
- EAS Build and GitHub Actions

## Requirements

- Node.js 22.13.1 or newer supported by Expo SDK 58
- npm
- Android Studio and Android SDK for local Android builds
- macOS with Xcode for local iOS builds

## Setup

```bash
npm install
npx expo install --fix
npx expo-doctor
npm run typecheck
```

Install or configure EAS and build a development client (Expo Go is not the target runtime):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --profile development --platform android
```

Start the development client:

```bash
npm run start
```

## Structure

- `app/` — Expo Router routes and tab navigation
- `src/theme/` — shared color, spacing, radius, typography and motion tokens
- `src/components/` — reusable UI components
- `src/features/` — feature modules and screen logic
- `src/database/` — SQLite client and Drizzle schema
- `src/services/` — future AI, notifications and updater services
- `src/hooks/`, `src/store/`, `src/utils/`, `src/types/` — shared application logic
- `plugins/` — future native config plugins, including Android-only APK installation

## Engineering rules

1. Keep business logic separate from presentational components.
2. Read colors and dimensions from shared theme tokens.
3. Run complex animations on the UI thread using Reanimated worklets.
4. Access SQLite through repositories and keep core features offline-first.
5. Keep Android-only APK installation behind a platform-specific native module/config plugin and explicit user confirmation.
6. Use development builds for native modules; do not depend on Expo Go.
7. Pin dependencies and verify SDK compatibility before upgrades.

## Build profiles

- `development` — internal development client
- `preview` — internal Android APK
- `production` — production build

## Current status

The initial foundation is in place: strict TypeScript, Expo Router, tab placeholders, shared theme tokens, SQLite/Drizzle schema, EAS profiles and a GitHub Actions validation workflow. Feature parity with the legacy app is not complete yet; features will be implemented and tested incrementally.

## License

No license has been added. All rights remain reserved by the repository owner.
