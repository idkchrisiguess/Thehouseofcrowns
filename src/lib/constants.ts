/** Firestore `game/current` document id */
export const GAME_DOC_ID = "current" as const;

/** Game phase values used in Firestore and UI */
export const GAME_PHASE = {
  ARRIVAL: "ARRIVAL",
  CONCLAVE: "CONCLAVE",
  BETRAYAL: "BETRAYAL",
  RECKONING: "RECKONING",
  HOUSE_AWAKENS: "HOUSE_AWAKENS",
} as const;

export type GamePhase =
  (typeof GAME_PHASE)[keyof typeof GAME_PHASE];

export const GAME_PHASE_LABELS: Record<GamePhase, string> = {
  ARRIVAL: "The court assembles",
  CONCLAVE: "Conclave — cast your vote",
  BETRAYAL: "Votes laid bare",
  RECKONING: "Aftermath of betrayal",
  HOUSE_AWAKENS: "The House awakens",
};

const PHASE_NORMALIZATION_MAP: Record<string, GamePhase> = {
  LOBBY: GAME_PHASE.ARRIVAL,
  VOTING: GAME_PHASE.CONCLAVE,
  REVEAL: GAME_PHASE.BETRAYAL,
  HOUSE: GAME_PHASE.HOUSE_AWAKENS,
  ARRIVAL: GAME_PHASE.ARRIVAL,
  CONCLAVE: GAME_PHASE.CONCLAVE,
  BETRAYAL: GAME_PHASE.BETRAYAL,
  RECKONING: GAME_PHASE.RECKONING,
  HOUSE_AWAKENS: GAME_PHASE.HOUSE_AWAKENS,
  "HOUSE AWAKENS": GAME_PHASE.HOUSE_AWAKENS,
};

export function normalizeGamePhase(value: unknown): GamePhase {
  const normalizedKey =
    typeof value === "string"
      ? value.trim().toUpperCase().replace(/\s+/g, " ")
      : "";

  return PHASE_NORMALIZATION_MAP[normalizedKey] ?? GAME_PHASE.ARRIVAL;
}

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
