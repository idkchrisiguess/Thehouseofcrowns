import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  type DocumentData,
  type Query,
  type QuerySnapshot,
  type Transaction,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "./firebase";
import type { Objective } from "@/src/types/objective";

export type { Objective };

const OBJECTIVES = [
  {
    title: "Become Sovereign",
    description: "Reach Influence 10",
  },
  {
    title: "Destroy the House",
    description: "Trigger 3 House events",
  },
  {
    title: "Remain Hidden",
    description: "End with Suspicion under 3",
  },
  {
    title: "Control the Vote",
    description: "Survive 3 Conclaves",
  },
  {
    title: "Protect Another",
    description: "Keep one player alive",
  },
];

export type AssignObjectivesResult = {
  assigned: number;
  skipped: number;
};

const charactersQuery = collection(db, "characters");
const objectivesQuery = collection(db, "objectives");

/** Firestore supports query reads in transactions; SDK types lag behind. */
function getQueryInTransaction(
  tx: Transaction,
  query: Query<DocumentData, DocumentData>
): Promise<QuerySnapshot<DocumentData, DocumentData>> {
  const get = tx.get.bind(tx) as unknown as (
    q: Query<DocumentData, DocumentData>
  ) => Promise<QuerySnapshot<DocumentData, DocumentData>>;
  return get(query);
}

export async function assignObjectives(
  updatedBy = ""
): Promise<AssignObjectivesResult> {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to assign objectives.");
  }

  return runTransaction(db, async (tx) => {
    const [charsSnap, objSnap] = await Promise.all([
      getQueryInTransaction(tx, charactersQuery),
      getQueryInTransaction(tx, objectivesQuery),
    ]);

    const existingCharacterIds = new Set<string>();
    const existingPlayerNames = new Set<string>();

    for (const objDoc of objSnap.docs) {
      const data = objDoc.data();
      if (typeof data.characterId === "string" && data.characterId) {
        existingCharacterIds.add(data.characterId);
      }
      if (typeof data.player === "string") {
        existingPlayerNames.add(data.player.trim().toLowerCase());
      }
    }

    let assigned = 0;

    for (const charDoc of charsSnap.docs) {
      const characterId = charDoc.id;
      const name = String(charDoc.data().name ?? "").trim();
      if (!name) continue;

      if (
        existingCharacterIds.has(characterId) ||
        existingPlayerNames.has(name.toLowerCase())
      ) {
        continue;
      }

      const pick =
        OBJECTIVES[Math.floor(Math.random() * OBJECTIVES.length)];

      tx.set(doc(db, "objectives", characterId), {
        characterId,
        player: name,
        ...pick,
        completed: false,
        updatedBy: actor,
      });
      assigned++;
    }

    return {
      assigned,
      skipped: charsSnap.size - assigned,
    };
  });
}

export function subscribeObjectives(
  callback: (objectives: Objective[]) => void
): Unsubscribe {
  return onSnapshot(collection(db, "objectives"), (snapshot) => {
    callback(
      snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<Objective, "id">),
      }))
    );
  });
}

export function objectivesForPlayer(
  objectives: Objective[],
  playerName: string
): Objective[] {
  const query = playerName.trim().toLowerCase();
  if (!query) return [];

  return objectives.filter(
    (o) => o.player.trim().toLowerCase() === query
  );
}
