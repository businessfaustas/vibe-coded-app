# PRIMER

"What should I do right before this workout?" in three taps. Expo + React Native + TypeScript (strict), no backend.
The name lives in one constant: `src/constants.ts` (`APP_NAME`).

## Run in Expo Go
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go (iOS Camera app or the Android Expo Go app). Same Wi-Fi as your computer, or add `--tunnel`.

## Add exercise videos
Put MP4 loops in `assets/exercises/` and register each one in `src/data/media.ts`. Missing files show a designed placeholder.

## Billing
Screens only use `src/services/purchases.ts` (an interface plus a local mock). Add a RevenueCat implementation there. Home Workout is the gated kind (`pro: true` in `src/data/catalog.ts`).
