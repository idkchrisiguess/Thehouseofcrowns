import {
  collection,
  doc,
  getDocs,
  setDoc,
  writeBatch,
  type DocumentReference,
} from "firebase/firestore";

import {
  SESSION_COLLECTIONS,
  GAME_DOC_ID,
  GAME_PHASE,
} from "@/src/lib/constants";
import { db } from "@/src/lib/firebase";

const BATCH_LIMIT = 450;
const GAME_COLLECTION = "game";

async function collectSessionDocRefs(): Promise<DocumentReference[]> {
  const refs: DocumentReference[] = [];

  for (const name of SESSION_COLLECTIONS) {
    const snap = await getDocs(collection(db, name));
    for (const docSnap of snap.docs) {
      refs.push(docSnap.ref);
    }
  }

  return refs;
}

async function commitBatchedDeletes(refs: DocumentReference[]) {
  if (refs.length === 0) return;

  let batch = writeBatch(db);
  let ops = 0;

  for (const ref of refs) {
    batch.delete(ref);
    ops += 1;

    if (ops >= BATCH_LIMIT) {
      await batch.commit();
      batch = writeBatch(db);
      ops = 0;
    }
  }

  if (ops > 0) {
    await batch.commit();
  }
}

async function initializeGameDoc(updatedBy = "") {
  await setDoc(doc(db, GAME_COLLECTION, GAME_DOC_ID), {
    round: 1,
    phase: GAME_PHASE.ARRIVAL,
    votingOpen: false,
    houseActive: false,
    gmPlayerName: null,
    ...(updatedBy.trim() ? { updatedBy: updatedBy.trim() } : {}),
  });
}

/** Wipes session collections and reinitializes `game/current`. */
export async function resetSession(updatedBy = "") {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to reset the session.");
  }

  const refs = await collectSessionDocRefs();
  const gameRef = doc(db, GAME_COLLECTION, GAME_DOC_ID);

  await commitBatchedDeletes(refs);
  await commitBatchedDeletes([gameRef]);
  await initializeGameDoc(actor);
}
