"use client";

import { useEffect, useState } from "react";

import { seedNPCs } from "@/src/lib/npcs";
import {
  initGame,
  subscribeGame,
  setPhase,
  nextRound,
} from "@/src/lib/game";
import { GAME_PHASE, type GamePhase } from "@/src/lib/constants";
import { useIsGM } from "@/src/lib/gm";
import { resetSession } from "@/src/lib/reset";
import { useSession } from "@/src/lib/session";
import type { GameState } from "@/src/types/game";

export default function GM() {
  const isGM = useIsGM();
  const { player } = useSession();
  const [game, setGame] = useState<GameState | undefined>();
  const [resetting, setResetting] = useState(false);
  const [phaseBusy, setPhaseBusy] = useState(false);
  const [phaseError, setPhaseError] = useState<string | null>(null);

  useEffect(() => {
    if (!isGM) return;

    seedNPCs(player);
    initGame();

    return subscribeGame(setGame);
  }, [isGM, player]);

  if (!isGM) {
    return (
      <div className="border p-6 mb-10 text-sm text-neutral-500">
        The GM screen is veiled. Join as Game Master to command the episode.
      </div>
    );
  }

  async function runPhaseAction(action: () => Promise<void>) {
    setPhaseBusy(true);
    setPhaseError(null);
    try {
      await action();
    } catch (e) {
      setPhaseError(
        e instanceof Error ? e.message : "Phase update failed"
      );
    } finally {
      setPhaseBusy(false);
    }
  }

  function setPhaseSafe(phase: GamePhase) {
    return runPhaseAction(() => setPhase(phase, player));
  }

  async function handleReset() {
    const ok = window.confirm(
      "End this episode entirely? All characters, votes, objectives, and chronicle entries will be erased."
    );
    if (!ok) return;

    setResetting(true);
    try {
      await resetSession(player);
      await seedNPCs(player);
      alert("Session cleared. A new episode awaits.");
    } catch (e) {
      console.error(e);
      alert(
        e instanceof Error ? e.message : "Reset failed — check the console."
      );
    } finally {
      setResetting(false);
    }
  }

  return (
    <div className="border p-8 mb-10">
      <h1 className="text-xl">🎭 GM Screen</h1>

      <div className="mt-2 text-sm">
        Round {game?.round ?? "—"}
      </div>

      <div className="mt-1">
        Phase: <strong>{game?.phase ?? "—"}</strong>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => setPhaseSafe(GAME_PHASE.ARRIVAL)}
        >
          Arrival
        </button>
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => setPhaseSafe(GAME_PHASE.CONCLAVE)}
        >
          Conclave
        </button>
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => setPhaseSafe(GAME_PHASE.BETRAYAL)}
        >
          Betrayal
        </button>
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => setPhaseSafe(GAME_PHASE.RECKONING)}
        >
          Reckoning
        </button>
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => setPhaseSafe(GAME_PHASE.HOUSE_AWAKENS)}
        >
          House Awakens
        </button>
        <button
          type="button"
          className="border px-3 py-1 disabled:opacity-50"
          disabled={phaseBusy}
          onClick={() => runPhaseAction(() => nextRound(player))}
        >
          {phaseBusy ? "Updating…" : "Next Episode"}
        </button>
      </div>

      {phaseError && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {phaseError}
        </p>
      )}

      <div className="mt-8 pt-6 border-t">
        <button
          type="button"
          className="border border-red-800 text-red-800 px-4 py-2 disabled:opacity-50"
          disabled={resetting}
          onClick={handleReset}
        >
          {resetting ? "Clearing court…" : "Reset entire session"}
        </button>
      </div>
    </div>
  );
}
