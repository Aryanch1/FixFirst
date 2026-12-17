# FixFirst

Home repair triage companion for renters and homeowners. Pick the problem, answer five quick severity checks, and get an urgency level (act now / today / this week / monitor), safe first steps, what NOT to touch, tools to grab, a rough cost and time range labelled estimate, when to call a pro, and a landlord or pro message draft, plus a plain words AI coach.

Copyright (c) 2026 Aryanmouli Cherupalli

Design file: https://www.figma.com/design/PKG3j2RQJnM1ldfKHIaU7J

## Who it helps

Renters who need to know what to do first and what to tell their landlord, and homeowners who want a calm, safe first plan before calling a tradesperson. Twelve problem guides ship in the app: leak, no heat, tripped breaker, clogged drain, appliance noise, door or lock, no water, pests, mold or damp, broken window, chirping alarm, and something else.

## Features

- Triage home with a problem picker grid, five severity checks, and a live urgency gauge
- Fix plan with step by step safe first steps you can tick off, a do not touch list, tools, cost estimate, and message drafts for your landlord or a pro
- Plain words coach with starter questions; labelled DEMO on-device engine offline, live through the Java backend when connected
- Problem guide detail screen, history with one tap re-use (selections start fresh every visit), settings with profile, and help
- Standard accounts system: welcome gate with Continue with Google, Create account, Log in with forgot password, and Continue without an account; guest mode is per visit only
- Blueprint workshop design: deep blueprint navy, safety yellow, warm paper, teal accent, Archivo display type, top segmented tabs, dashed ticket stub cards, urgency gauge, wrench tightening refresh
- Responsive from small phones to desktop, spring press states, haptics, staggered entrances

## Disclaimer

FixFirst gives general home guidance only. It is not a substitute for a licensed professional, and it cannot see your home. If you smell gas, see sparking or smoke, have flooding you cannot stop, or anyone is in danger, leave the area and call emergency services or your utility first. When in doubt, call a licensed pro. Cost ranges are estimates only.

## Run it

```bash
npm install
npm run web        # web
npm run android    # Android via Expo
npm run ios        # iOS via Expo Go
npm run typecheck
npm run lint
npx expo export --platform web
```

## Java backend

Spring Boot 3, Java 17, in `backend/`. It exposes `POST /api/coach` and `GET /api/health`, calls Gemini `gemini-3.5-flash-lite` server side, and returns a labelled demo answer when no key is configured.

```bash
cd backend
GEMINI_API_KEY=your_key_here mvn spring-boot:run
# then point the app at it:
EXPO_PUBLIC_API_URL=http://localhost:8080 npm run web
```

The Gemini key lives server side only, in the `GEMINI_API_KEY` environment variable. It is never in app code or this repo.

## Accounts and Firebase

The app ships with Firebase placeholders (`firebaseConfigured = false`) and runs fully in local and guest mode. To enable accounts, create a Firebase project, enable Email/Password and Google sign-in (email link off), add your web domain to authorized domains, apply the owner only rules in `firestore.rules`, paste the web config into `lib/firebase.ts` and `lib/firebase.native.ts`, and set `firebaseConfigured = true` in `lib/config.ts`. Per user data lives under `users/{uid}` with owner only rules. Passwords are handled by Firebase Auth only, never stored by the app.

## Tech stack

React Native and Expo (SDK 58) with TypeScript and expo-router, one codebase for Android, iOS and web. Java 17 Spring Boot backend. Google Gemini for the live coach. Firebase Auth and Firestore for accounts when configured. Reanimated springs, expo-blur glass, expo-haptics, Archivo display font.

## License

MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See [LICENSE](LICENSE).
