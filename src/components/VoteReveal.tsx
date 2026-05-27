"use client";

import { useEffect, useState } from "react";

import { subscribeVotes, revealVotes } from "@/src/lib/services/votes";
import { useGame } from "@/src/lib/useGame";
import { GAME_PHASE } from "@/src/lib/constants";
import { useIsGM } from "@/src/lib/gm";
import { useSession } from "@/src/lib/session";
import type { Vote } from "@/src/types/vote";

export default function VoteReveal() {
  const game = useGame();
  const isGM = useIsGM();
  const { player } = useSession();
  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeVotes(setVotes);
  }, []);

  const visible = votes.filter((v) => v.revealed);

  const totals: Record<string, number> = {};

  visible.forEach((v) => {
    totals[v.target] = (totals[v.target] ?? 0) + 1;
  });

  const loser = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];

  async function handleReveal() {
    setLoading(true);
    setError(null);

    try {
      await revealVotes(player);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to reveal votes"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-6 mt-10">
      <h2>Conclave Results</h2>

      {isGM ? (
        <button
          type="button"
          disabled={
            (game?.phase !== GAME_PHASE.BETRAYAL
              && game?.phase !== GAME_PHASE.RECKONING)
            || loading
          }
          className="border px-4 py-2 mt-2 disabled:opacity-30"
          onClick={handleReveal}
        >
          {loading ? "Unsealing…" : "Unseal the ballots"}
        </button>
      ) : (
        <p className="text-sm text-neutral-500 mt-2">
          The GM will unseal votes during Betrayal or Reckoning.
        </p>
      )}

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      {visible.length === 0 && !error && (
        <p className="text-sm text-neutral-500 mt-4">
          No revealed votes yet.
        </p>
      )}

      {visible.map((v) => (
        <div key={v.id}>
          🗳️ {v.voter} → {v.target}
        </div>
      ))}

      {loser && (
        <div className="mt-6 text-red-500 text-xl">
          🏛 Consumed by the House: {loser[0]} ({loser[1]} votes)
        </div>
      )}
    </div>
  );
}
