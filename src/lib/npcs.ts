import { addDoc, collection, doc, getDocs, runTransaction } from "firebase/firestore";

import { CANON_NPCS } from "./canon/npcs";
import { db } from "./firebase";

export type NPC = {
  id?: string;
  name: string;
  trait: string;
  trust?: Record<string, number>;
};

export async function seedNPCs(updatedBy = "") {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to seed NPCs.");
  }

  const existing = await getDocs(collection(db, "npcs"));
  if (!existing.empty) return;

  for (const npc of CANON_NPCS) {
    await addDoc(collection(db, "npcs"), {
      name: npc.name,
      trait: npc.archetype,
      agenda: npc.agenda,
      favor: 0,
      memory: {},
      reputation: {},
      lastAction: null,
      updatedBy: actor,
    });
  }
}

export async function getNPCs(): Promise<NPC[]> {
  const snap = await getDocs(collection(db, "npcs"));

  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      name: data.name as string,
      trait: data.trait as string,
      trust: (data.trust as Record<string, number> | undefined) ?? {},
    };
  });
}

export async function updateNPCMemory(npcId: string, player: string, delta: number) {
  const ref = doc(db, "npcs", npcId);

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return;

    const data = snap.data();
    const memory: Record<string, number> = {
      ...((data.memory as Record<string, number> | undefined) ?? {}),
    };
    memory[player] = (memory[player] ?? 0) + delta;

    tx.update(ref, { memory });
  });
}