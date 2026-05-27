# House of Crowns — Smoke Test

Manual checklist for a full episode. Run against a Firebase project with Firestore rules deployed (`firebase deploy --only firestore:rules`).

For local setup and command reference, see `README.md`.

## Setup

- [ ] Copy `.env.local` with Firebase web config (`NEXT_PUBLIC_FIREBASE_*`).
- [ ] Ensure `GEMINI_API_KEY` is set for narration API coverage.
- [ ] `npm run dev` — open http://localhost:3000

## 1. Join & GM

- [ ] Player A: enter name, check **I am the Game Master**, Join — sees GM Screen with phase buttons.
- [ ] Player B: join with another name (no GM) — sees veiled GM message, not phase controls.

## 2. Characters

- [ ] Create two characters (name + faction) via **Petition the Court**.
- [ ] **Candidates at Court** lists both (live via snapshot).
- [ ] Each player joins with a name matching a character; **Character Dashboard** shows stats.

## 3. Objectives (GM)

- [ ] GM clicks **Assign objectives** (panel visible only to GM).
- [ ] Each player sees **My Objective** after joining with matching name.

## 4. Conclave (vote → reveal)

- [ ] GM: **Open Conclave** — banner shows voting copy; Vote panel enabled.
- [ ] Each player casts a vote.
- [ ] GM enters **Betrayal** (or **Reckoning**), then **Unseal the ballots** — votes appear; tally shows consumed target.

## 5. House

- [ ] GM: **Awaken the House** — House panel button enabled for GM only.
- [ ] GM casts house event — chronicle entry; character stats may shift.

## 6. Ending

- [ ] GM: **Proclaim ending** — sovereign / consumed / exiled when thresholds met.

## 7. Reset (GM)

- [ ] GM: **Reset entire session** — confirm — collections cleared, round 1 / ARRIVAL restored.

## Known gaps (code review)

- Firestore rules are open (`allow read,write: if true`) — tighten before public deploy.
- Re-assign skips characters that already have objectives (idempotent).
- Ending has no dedicated `ENDING` game phase; GM uses **Proclaim ending** ad hoc.

## Build

```bash
npm run ci:check
npm run build
```
