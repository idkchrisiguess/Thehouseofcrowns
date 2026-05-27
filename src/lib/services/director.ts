import { recordEvent } from "./chronicle";
import { getCharacters, modifyCharacter } from "./characters";
import { getNPCs, updateNPCMemory } from "../npcs";

async function logConsequence(
  type: string,
  source: string,
  target: string,
  severity: number
) {
  try {
    const module = await import("../consequences");
    await module.createConsequence(type, source, target, severity);
  } catch {
    // Keep NPC actions functional in environments without Firebase runtime config.
  }
}

export async function runDirector() {
  const npcs = await getNPCs();
  const chars = await getCharacters();

  const npc = npcs[Math.floor(Math.random() * npcs.length)];
  const target = chars[Math.floor(Math.random() * chars.length)];

  if (!npc || !target?.id) {
    const fallback = "The House is silent. No NPC action occurred.";
    await recordEvent("NPC", fallback);
    return fallback;
  }

  const npcId = npc.id;
  const targetId = target.id;

  const actions = [
    async () => {
      await modifyCharacter(targetId, "influence", 1);
      if (npcId) await updateNPCMemory(npcId, target.name, 1);
      await logConsequence("OATH", npc.name, target.name, 1);
      await recordEvent("OATH", `${npc.name} recruited ${target.name}`, npc.name);
      return `${npc.name} supported ${target.name} (+1 Influence)`;
    },
    async () => {
      await modifyCharacter(targetId, "suspicion", 2);
      if (npcId) await updateNPCMemory(npcId, target.name, -2);
      return `${npc.name} betrayed ${target.name} (+2 Suspicion)`;
    },
    async () => {
      await modifyCharacter(targetId, "resolve", -1);
      if (npcId) await updateNPCMemory(npcId, target.name, -1);
      return `${npc.name} pressured ${target.name} (-1 Resolve)`;
    },
  ];

  const result = await actions[Math.floor(Math.random() * actions.length)]();
  await recordEvent("NPC", result);
  return result;
}
