"use client";

import { useState } from "react";

import { triggerHouseEvent, type HouseEvent } from "@/src/lib/events";
import { useGame } from "@/src/lib/useGame";
import { GAME_PHASE } from "@/src/lib/constants";
import { useIsGM } from "@/src/lib/gm";
import { useSession } from "@/src/lib/session";

export default function HousePanel() {
  const game = useGame();
  const isGM = useIsGM();
  const { player } = useSession();
  const [event, setEvent] = useState<HouseEvent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function trigger() {
    setLoading(true);
    setError(null);

    try {
      const result = await triggerHouseEvent(player);
      setEvent(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to cast house event"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-6 mt-10 bg-black text-white">
      <h2>🏛 House of Crowns</h2>

      {isGM ? (
        <button
          type="button"
          disabled={game?.phase !== GAME_PHASE.HOUSE_AWAKENS || loading}
          className="border px-4 py-2 mt-2 disabled:opacity-30"
          onClick={trigger}
        >
          {loading ? "Casting…" : "Cast house event"}
        </button>
      ) : (
        <p className="text-sm text-neutral-400 mt-2">
          Only the GM may stir the House during this phase.
        </p>
      )}

      {error && (
        <p className="text-red-400 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      {event && (
        <div className="mt-4">
          <div>{event.name}</div>
          <div>
            {event.effect
              ? `${event.value > 0 ? "+" : ""}${event.value} ${event.effect}`
              : "The House sleeps — no effect"}
          </div>
        </div>
      )}
    </div>
  );
}
