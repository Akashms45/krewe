# React Native + Expo Reusable Starter

A clean, reusable React Native development environment built with Expo, TypeScript, NativeWind, Expo Router, Redux Toolkit, Axios, React Hook Form, Zod, and Lucide React Native.

## Stack

- **Framework**: React Native + Expo (Expo Router)
- **Language**: TypeScript (strict mode + `@/*` path alias)
- **Styling**: NativeWind v4 + Tailwind CSS v3
- **State**: Redux Toolkit + React Redux
- **HTTP Client**: Axios (with typed error normalization and interceptor stubs)
- **Forms & Validation**: React Hook Form + Zod + `@hookform/resolvers`
- **Icons**: Lucide React Native + `react-native-svg`
- **Quality**: ESLint (`eslint-config-expo`) + Prettier

## Folder Structure

```text
├── src/
│   ├── app/              # Expo Router file-based routes (_layout, index, +not-found)
│   ├── components/       # Reusable shared UI components (components/ui/)
│   ├── constants/        # App constants and typed EXPO_PUBLIC_* environment access
│   ├── features/         # Self-contained future feature modules
│   ├── hooks/            # Reusable custom hooks and typed store hook re-exports
│   ├── services/         # Axios client and API service modules
│   ├── store/            # Redux Toolkit store, typed hooks, and slices
│   ├── theme/            # Shared design tokens (colors, spacing, radius)
│   ├── types/            # Shared TypeScript interfaces and env declarations
│   └── utils/            # Pure helpers (cn, Zod validation wrappers)
├── assets/               # App icons, splash screen, favicon
├── .env.example          # Environment variable template (copy to .env.local)
├── app.json              # Expo configuration (rename for each new project)
├── babel.config.js       # Babel preset with NativeWind jsxImportSource
├── eas.json              # EAS Build profiles for Android & iOS
├── eslint.config.js      # ESLint flat config
├── metro.config.js       # Metro bundler wrapped with withNativeWind
├── nativewind-env.d.ts   # NativeWind className type declarations
├── tailwind.config.js    # Tailwind CSS v3 config using nativewind/preset
└── tsconfig.json         # Strict TypeScript config with @/* -> ./src/*
```

## Quick Start

> **Windows PowerShell tip**: If `npm` or `npx` fails with `AuthorizationManager check failed`, either use `npm.cmd` / `npx.cmd` or run:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

```powershell
# 1. Copy environment template
Copy-Item .env.example .env.local

# 2. Install dependencies (for a fresh clone)
npm install

# 3. Start the Expo dev server
npm start

# Clear Metro cache if styles or Babel config change
npx expo start --clear
```

## Common Commands

```powershell
npm start                 # Start Expo dev server (scan QR code in Expo Go)
npm run android           # Open on Android emulator or connected USB device
npm run ios               # Open on iOS (requires macOS simulator; use Expo Go on Windows)
npm run web               # Run in web browser
npm run lint              # Run ESLint checks
npm run format            # Format code with Prettier
npm run format:check      # Check formatting without modifying files
npm run typecheck         # Run TypeScript compiler check (tsc --noEmit)
npx expo-doctor           # Diagnose dependency and config compatibility
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development. Variables exposed to React Native code **must** begin with `EXPO_PUBLIC_`. Never commit secrets or `.env.local`.

## Reusing This Setup for a New Project

1. Copy this folder (excluding `node_modules/` and `.expo/`) to your new project directory.
2. Update `name`, `slug`, `scheme`, `ios.bundleIdentifier`, and `android.package` in `app.json`.
3. Update `name` in `package.json` and `APP_CONFIG.name` in `src/constants/app.ts`.
4. Copy `.env.example` to `.env.local` and set your API base URL.
5. Run `npm install` and `npm start`.

## Android Emulator Setup (Windows)

For local Android emulator builds, install **Android Studio** with:

- Android SDK Platform (latest stable)
- Android SDK Platform-Tools (`adb`)
- Android SDK Build-Tools
- Android Emulator + a Virtual Device (AVD)

Then configure Windows user environment variables:

- `ANDROID_HOME` = `%LOCALAPPDATA%\Android\Sdk`
- Add to `Path`:
  - `%LOCALAPPDATA%\Android\Sdk\platform-tools`
  - `%LOCALAPPDATA%\Android\Sdk\emulator`

You can verify Java (`JAVA_HOME` should point to JDK 17) and Android tools with:

```powershell
java -version
adb --version
emulator -list-avds
```

## Building Android & iOS From Windows (EAS Build)

You do **not** need a Mac to build iOS apps. Expo Application Services (EAS Build) compiles Android and iOS binaries on cloud infrastructure:

- **Testing during development**: Use **Expo Go** on a physical iPhone or Android phone (works directly from Windows on the same Wi-Fi network or with `--tunnel`).
- **Custom native modules / dev clients**:
  ```powershell
  eas login
  eas build:configure
  eas build --platform android --profile development
  eas build --platform ios --profile development
  ```
- **Internal preview builds**:
  ```powershell
  eas build --platform android --profile preview
  eas build --platform ios --profile preview
  ```
- **Store production builds**:
  ```powershell
  eas build --platform all --profile production
  ```

Note: Building iOS binaries for physical devices or the App Store requires an Apple Developer account. Simulator builds (`ios.simulator: true`) can only be run on macOS, though EAS can build them in the cloud.
