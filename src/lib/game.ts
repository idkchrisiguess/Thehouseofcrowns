import {
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  runTransaction,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "./firebase";
import {
  GAME_DOC_ID,
  GAME_PHASE,
  type GamePhase,
  normalizeGamePhase,
} from "@/src/lib/constants";
import type { GameState } from "@/src/types/game";

const GAME_COLLECTION = "game";

function requireActorName(updatedBy: string): string {
  const actor = updatedBy.trim();
  if (!actor) throw new Error("GM identity is required for this action.");
  return actor;
}

function gameRef() {
  return doc(db, GAME_COLLECTION, GAME_DOC_ID);
}

export async function initGame() {
  const ref = gameRef();

  const existing = await getDoc(ref);

  if (existing.exists()) return;

  await setDoc(ref, {
    round: 1,
    phase: GAME_PHASE.ARRIVAL,
    votingOpen: false,
    houseActive: false,
    gmPlayerName: null,
    updatedBy: "",
  });
}

export async function claimGM(playerName: string): Promise<boolean> {
  const trimmed = playerName.trim();
  if (!trimmed) return false;

  return runTransaction(db, async (tx) => {
    const ref = gameRef();
    const snap = await tx.get(ref);

    if (!snap.exists()) {
      tx.set(ref, {
        round: 1,
        phase: GAME_PHASE.ARRIVAL,
        votingOpen: false,
        houseActive: false,
        gmPlayerName: trimmed,
        updatedBy: trimmed,
      });
      return true;
    }

    const data = snap.data() as GameState;
    const currentGm = data.gmPlayerName?.trim();

    if (currentGm && currentGm.toLowerCase() !== trimmed.toLowerCase()) {
      return false;
    }

    tx.update(ref, { gmPlayerName: trimmed, updatedBy: trimmed });
    return true;
  });
}

export async function setPhase(phase: GamePhase, updatedBy: string) {
  const actor = requireActorName(updatedBy);
  await runTransaction(db, async (tx) => {
    const ref = gameRef();
    const snap = await tx.get(ref);

    if (!snap.exists()) {
      throw new Error("Game document not initialized");
    }

    tx.update(ref, {
      phase,
      votingOpen: phase === GAME_PHASE.CONCLAVE,
      houseActive: phase === GAME_PHASE.HOUSE_AWAKENS,
      updatedBy: actor,
    });
  });
}

export async function nextRound(updatedBy: string) {
  const actor = requireActorName(updatedBy);
  await runTransaction(db, async (tx) => {
    const ref = gameRef();
    const snap = await tx.get(ref);

    if (!snap.exists()) {
      throw new Error("Game document not initialized");
    }

    const current = snap.data() as GameState;
    const round = typeof current.round === "number" ? current.round : 0;

    tx.update(ref, {
      round: round + 1,
      phase: GAME_PHASE.ARRIVAL,
      votingOpen: false,
      houseActive: false,
      updatedBy: actor,
    });
  });
}

export function subscribeGame(
  callback: (state: GameState | undefined) => void
): Unsubscribe {
  return onSnapshot(gameRef(), (snap) => {
    const data = snap.data() as GameState | undefined;
    if (!data) {
      callback(undefined);
      return;
    }

    const normalizedPhase = normalizeGamePhase(data.phase);
    callback({
      ...data,
      phase: normalizedPhase,
      votingOpen: normalizedPhase === GAME_PHASE.CONCLAVE,
      houseActive: normalizedPhase === GAME_PHASE.HOUSE_AWAKENS,
    });
  });
}
