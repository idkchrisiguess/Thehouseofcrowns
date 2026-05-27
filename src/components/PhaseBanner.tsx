"use client";

import { useEffect, useState } from "react";

import { subscribeGame } from "@/src/lib/game";
import { GAME_PHASE } from "@/src/lib/constants";
import type { GameState } from "@/src/types/game";

export default function PhaseBanner() {
  const [game, setGame] = useState<GameState | undefined>();

  useEffect(() => {
    return subscribeGame(setGame);
  }, []);

  const phase = game?.phase;
  const chapterTag = phase ?? GAME_PHASE.ARRIVAL;

  return (
    <div className="sticky top-0 bg-black text-white p-6 mb-6 text-center">
      <div className="text-sm tracking-[0.3em] uppercase opacity-80">ACT II</div>
      <div className="text-xl mt-1">Whispers of the Leviathan</div>
      <div className="text-sm mt-1 tracking-[0.2em] uppercase">
        {chapterTag.replaceAll("_", " ")}
      </div>
    </div>
  );
}
