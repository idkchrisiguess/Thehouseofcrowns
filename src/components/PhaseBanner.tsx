"use client";

import { useEffect, useState } from "react";

import { subscribeGame } from "@/src/lib/game";
import {
  GAME_PHASE,
  GAME_PHASE_LABELS,
} from "@/src/lib/constants";
import type { GameState } from "@/src/types/game";

export default function PhaseBanner() {
  const [game, setGame] = useState<GameState | undefined>();

  useEffect(() => {
    return subscribeGame(setGame);
  }, []);

  const phase = game?.phase;
  const label =
    phase && phase in GAME_PHASE_LABELS
      ? GAME_PHASE_LABELS[phase as keyof typeof GAME_PHASE_LABELS]
      : phase ?? "Awaiting the court";

  const headline =
    phase === GAME_PHASE.HOUSE ? "THE HOUSE AWAKENS" : label;

  return (
    <div className="sticky top-0 bg-black text-white p-6 mb-6">
      🎬 Episode {game?.round ?? "—"} — {headline}
    </div>
  );
}
