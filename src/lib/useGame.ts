"use client";

import { useEffect, useState } from "react";

import { subscribeGame } from "./game";
import type { GameState } from "@/src/types/game";

export function useGame(): GameState | null {
  const [game, setGame] = useState<GameState | null>(null);

  useEffect(() => {
    return subscribeGame((data) => {
      setGame(data ?? null);
    });
  }, []);

  return game;
}
