# House of Crowns VTT

Multiplayer browser VTT for a single-campaign social intrigue game.  
Stack: Next.js, Firestore, Zustand, Tailwind, Gemini-powered narration.

## Requirements

- Node.js 20+
- npm 10+
- Firebase project with Firestore enabled

## Local Setup

1. Run bootstrap:
   ```bash
   npm run setup:local
   ```
2. Fill values in `.env.local` (copied from `.env.example`).
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Required for app startup (validated at runtime):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Optional:

- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

## Commands

- `npm run dev` - start local development server
- `npm run build` - build production app
- `npm run start` - run built app
- `npm run lint` - run ESLint
- `npx tsc --noEmit` - type-check
- `npm run test` - run unit tests once
- `npm run test:watch` - run tests in watch mode
- `npm run test:coverage` - run tests with coverage
- `npm run ci:check` - lint + type-check + coverage

## Testing

Core reliability coverage is focused in `src/lib` (`game`, `votes`, `director`).  
Run:

```bash
npm run test:coverage
```

Manual episode verification checklist:

- [Smoke test checklist](docs/SMOKE_TEST.md)

## Architecture Brief

- UI components in `src/components` call service boundary modules in `src/lib/services`.
- Service boundary handles Firestore reads/writes and external side effects.
- Compatibility re-export modules remain in `src/lib` for gradual migration.
- Shared game/session/constants/types live in `src/lib` and `src/types`.

## Deployment Notes

- Deploy Firestore rules/indexes separately:
  ```bash
  firebase deploy --only firestore:rules,firestore:indexes
  ```
- Build app before deployment:
  ```bash
  npm run build
  ```
- Verify environment variables are set in hosting platform before rollout.
