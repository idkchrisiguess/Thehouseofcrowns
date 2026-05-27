"use client";

import { useSession } from "@/src/lib/session";
import { useGame } from "@/src/lib/useGame";

function normalizeName(name: string) {
  return name.trim().toLowerCase();
}

/** True when this client’s player name matches the game’s claimed GM. */
export function useIsGM(): boolean {
  const { player, wantsGM } = useSession();
  const game = useGame();
  const gm = game?.gmPlayerName?.trim();
  if (!gm || !player.trim()) return false;
  if (!wantsGM) return false;
  return normalizeName(gm) === normalizeName(player);
}
