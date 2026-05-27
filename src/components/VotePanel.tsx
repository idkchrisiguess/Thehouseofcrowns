"use client";

import { useState } from "react";

import { castVote } from "@/src/lib/services/votes";
import { useGame } from "@/src/lib/useGame";
import { GAME_PHASE } from "@/src/lib/constants";
import { useSession } from "@/src/lib/session";

export default function VotePanel() {
  const game = useGame();
  const { player } = useSession();
  const [voter, setVoter] = useState("");
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const who = voter.trim() || player.trim();

    setLoading(true);
    setError(null);

    try {
      await castVote(who, target.trim(), who);
      alert("Your ballot is cast.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to cast vote");
    } finally {
      setLoading(false);
    }
  }

  const votingOpen = game?.phase === GAME_PHASE.CONCLAVE;
  const submitDisabled = !votingOpen || loading;

  return (
    <div className="border p-6 mt-10">
      <h2>Conclave Vote</h2>

      <input
        className="border block mb-2 p-2 w-full max-w-md disabled:opacity-50"
        placeholder="Your name (defaults to session name)"
        value={voter}
        onChange={(e) => setVoter(e.target.value)}
        disabled={loading}
      />

      <input
        className="border block mb-4 p-2 w-full max-w-md disabled:opacity-50"
        placeholder="Vote against"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        disabled={loading}
      />

      <p className="mb-2 text-sm">
        {votingOpen ? "The conclave is open." : "The conclave is sealed."}
      </p>

      <button
        type="button"
        disabled={submitDisabled}
        className="border px-4 py-2 disabled:opacity-30"
        onClick={submit}
      >
        {loading ? "Casting…" : "Cast vote"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
