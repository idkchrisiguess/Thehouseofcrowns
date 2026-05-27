import { collection, getDocs } from "firebase/firestore";

import { db } from "./firebase";
import { ENDING_TYPE } from "@/src/lib/constants";
import { recordEvent } from "./chronicle";
import type { VictoryResult } from "@/src/types/endgame";

export async function evaluateVictory(
  updatedBy: string
): Promise<VictoryResult | null> {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to evaluate endings.");
  }

  const snap = await getDocs(collection(db, "characters"));
  const chars = snap.docs.map((d) => d.data());

  for (const c of chars) {
    const name = c.name as string;

    if (c.influence >= 10) {
      await recordEvent("ENDING", `${name} achieved SOVEREIGN`, actor);
      return { winner: name, ending: ENDING_TYPE.SOVEREIGN };
    }

    if (c.resolve <= 0) {
      await recordEvent("ENDING", `${name} achieved CONSUMED`, actor);
      return { winner: name, ending: ENDING_TYPE.CONSUMED };
    }

    if (c.suspicion >= 10) {
      await recordEvent("ENDING", `${name} achieved EXILED`, actor);
      return { winner: name, ending: ENDING_TYPE.EXILED };
    }
  }

  return null;
}
