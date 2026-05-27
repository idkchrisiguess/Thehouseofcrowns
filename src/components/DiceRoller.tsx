"use client";

import { useState } from "react";

import { rollDice } from "@/src/lib/dice";
import { useGame } from "@/src/lib/useGame";
import { useSession } from "@/src/lib/session";

export default function DiceRoller() {
  const game = useGame();
  const { player } = useSession();
  const [result, setResult] = useState<number | null>(null);

  const rollsDisabled = game?.phase === "REVEAL";

  async function roll() {
    if (rollsDisabled) return;

    if (!player) {
      alert("Join session first");
      return;
    }

    const value = await rollDice(player);
    setResult(value);
  }

  return (
    <div className="border p-6 mt-10">
      <h2>Dice Roller</h2>

      <div>
        Current: <strong>{player || "Not Joined"}</strong>
      </div>

      {rollsDisabled && (
        <p className="text-sm text-neutral-500 mt-2">
          No rolls during reveal.
        </p>
      )}

      <button
        type="button"
        className="border px-4 mt-3 disabled:opacity-30"
        disabled={rollsDisabled}
        onClick={roll}
      >
        Roll D20
      </button>

      {result !== null && (
        <div className="mt-4 text-3xl">🎲 {result}</div>
      )}
    </div>
  );
}
