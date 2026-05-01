# Counter App

A React Native app demonstrating API interaction, state management, persistence, and animated UI.

## Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`

## Setup

```bash
npm install
npx expo start
```

Press `w` for web, `a` for Android, `i` for iOS.

## Run Tests

```bash
npm test
```

## Folder Structure

```
app/          screens + navigation layout
components/   UI components (one folder each)
constants/    design tokens (theme colors)
hooks/        custom hooks (fetch, theme)
store/        Zustand store
types/        shared domain types
```

## Architecture Decisions

### Zustand over Redux / Context

Zero boilerplate, selector-based subscriptions prevent unnecessary re-renders, and the `persist` middleware adds AsyncStorage persistence in one line. No Provider wrapping required.

### Custom Hook for Fetch (`useFetchItems`)

Separates API logic from state. The store only mutates; the hook only fetches. Each has one reason to change (Single Responsibility Principle). AbortController prevents race conditions and cleans up on unmount.

### Theme as Plain Objects, Not Context

`darkTheme` / `lightTheme` are plain constants in `constants/theme.ts`. `useTheme()` reads one boolean (`isDark`) from the store and returns the right object. No Provider, no wrapping, no prop drilling.

### Folder-per-Component

Complex logic is co-located with its component. If the component moves, the hook moves with it.

```
components/
  LiquidBall/
    index.tsx             ← render only
    useLiquidAnimation.ts ← animation logic
```

### `types/` as the Bottom Layer

`Item` lives in `types/index.ts` and is imported by both the store and UI components. Neither depends on the other for type definitions — the dependency arrow always points downward.

```
types/index.ts
    ↑               ↑
store/          components/
```

### Reanimated on the UI Thread

All liquid fill animations (`withSpring`, `withRepeat`, `interpolateColor`) run on the UI thread via Reanimated shared values. The JS thread is never blocked by animation work.
