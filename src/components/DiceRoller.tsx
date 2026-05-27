"use client";

import { useState } from "react";

import { rollDice } from "@/src/lib/dice";
import { useGame } from "@/src/lib/useGame";
import { useSession } from "@/src/lib/session";
import { GAME_PHASE } from "@/src/lib/constants";

export default function DiceRoller() {
  const game = useGame();
  const { player } = useSession();
  const [result, setResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const rollsDisabled =
    game?.phase === GAME_PHASE.BETRAYAL
    || game?.phase === GAME_PHASE.RECKONING;

  async function roll() {
    if (rollsDisabled) return;

    if (!player?.trim()) {
      setError("Join session first.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const value = await rollDice(player);
      setResult(value);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Roll failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-6 mt-10">
      <h2>Dice Roller</h2>

      <div>
        Current: <strong>{player || "Not Joined"}</strong>
      </div>

      {rollsDisabled && (
        <p className="text-sm text-neutral-500 mt-2">
          No rolls during betrayal or reckoning.
        </p>
      )}

      <button
        type="button"
        className="border px-4 mt-3 disabled:opacity-30"
        disabled={rollsDisabled || loading}
        onClick={roll}
      >
        {loading ? "Rolling…" : "Roll D20"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      {result !== null && !error && (
        <div className="mt-4 text-3xl">🎲 {result}</div>
      )}
    </div>
  );
}
