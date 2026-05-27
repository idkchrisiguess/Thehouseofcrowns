/** Firestore `game/current` document id */
export const GAME_DOC_ID = "current" as const;

/** Game phase values used in Firestore and UI */
export const GAME_PHASE = {
  LOBBY: "LOBBY",
  VOTING: "VOTING",
  REVEAL: "REVEAL",
  HOUSE: "HOUSE",
} as const;

export type GamePhase =
  (typeof GAME_PHASE)[keyof typeof GAME_PHASE];

export const GAME_PHASE_LABELS: Record<GamePhase, string> = {
  LOBBY: "The court assembles",
  VOTING: "Conclave — cast your vote",
  REVEAL: "Votes laid bare",
  HOUSE: "The House awakens",
};

/** Collections cleared on session reset */
export const SESSION_COLLECTIONS = [
  "characters",
  "objectives",
  "votes",
  "relationships",
  "events",
  "chronicle",
  "npcs",
  "rolls",
] as const;

export type SessionCollection =
  (typeof SESSION_COLLECTIONS)[number];

/** Chronicle / audit event types */
export const CHRONICLE_EVENT_TYPE = {
  ROLL: "ROLL",
  VOTE: "VOTE",
  HOUSE: "HOUSE",
  ENDING: "ENDING",
  NPC: "NPC",
} as const;

export type ChronicleEventType =
  (typeof CHRONICLE_EVENT_TYPE)[keyof typeof CHRONICLE_EVENT_TYPE];

export const ENDING_TYPE = {
  SOVEREIGN: "SOVEREIGN",
  CONSUMED: "CONSUMED",
  EXILED: "EXILED",
} as const;

export type EndingType =
  (typeof ENDING_TYPE)[keyof typeof ENDING_TYPE];

export const GM_STORAGE_KEY = "hoc-is-gm";
