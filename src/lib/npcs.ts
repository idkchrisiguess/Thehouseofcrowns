import { addDoc, collection, doc, getDocs, runTransaction } from "firebase/firestore";

import { db } from "./firebase";

export type NPC = {
  id?: string;
  name: string;
  trait: string;
  trust?: Record<string, number>;
};

const NPCS = [
  {
    name: "Lady Beatrice",
    trait: "Protective",
    agenda: "Recruit Allies",
    favor: 0,
  },
  {
    name: "Archon Malichor",
    trait: "Suspicious",
    agenda: "Expose Traitors",
    favor: 0,
  },
  {
    name: "Brother Hollow",
    trait: "Manipulative",
    agenda: "Increase Chaos",
    favor: 0,
  },
  {
    name: "Speaker Vey",
    trait: "Ambitious",
    agenda: "Control Votes",
    favor: 0,
  },
];

export async function seedNPCs(updatedBy = "") {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to seed NPCs.");
  }

  const existing = await getDocs(collection(db, "npcs"));
  if (!existing.empty) return;

  for (const npc of NPCS) {
    await addDoc(collection(db, "npcs"), {
      ...npc,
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