"use client";

import { useState } from "react";

import { evaluateVictory } from "@/src/lib/endgame";
import { ENDING_TYPE } from "@/src/lib/constants";
import { useIsGM } from "@/src/lib/gm";
import { useSession } from "@/src/lib/session";
import type { VictoryResult } from "@/src/types/endgame";

export default function EndingScreen() {
  const isGM = useIsGM();
  const { player } = useSession();
  const [ending, setEnding] = useState<VictoryResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function check() {
    setChecking(true);
    setError(null);
    try {
      const result = await evaluateVictory(player);
      setEnding(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to evaluate ending"
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="border p-8 mt-10">
      <h2>Final Outcome</h2>

      {isGM ? (
        <button
          type="button"
          className="border px-4 py-2 mt-2 disabled:opacity-50"
          onClick={check}
          disabled={checking}
        >
          {checking ? "Reading the court…" : "Proclaim ending"}
        </button>
      ) : (
        <p className="text-sm text-neutral-500 mt-2">
          Await the GM to read the fate of the court.
        </p>
      )}

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      {ending === null && isGM && !checking && !error && (
        <p className="text-sm text-neutral-500 mt-3">
          No victor yet — the intrigue continues.
        </p>
      )}

      {ending && (
        <div className="mt-6">
          <h1 className="text-3xl">
            {ending.ending === ENDING_TYPE.SOVEREIGN && "👑"}
            {ending.ending === ENDING_TYPE.CONSUMED && "🏛"}
            {ending.ending === ENDING_TYPE.EXILED && "⚔"}
          </h1>
          <div>{ending.winner}</div>
          <div className="text-sm mt-1">{ending.ending}</div>
        </div>
      )}
    </div>
  );
}
