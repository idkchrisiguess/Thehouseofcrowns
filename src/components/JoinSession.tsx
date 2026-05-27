"use client";

import { useState } from "react";

import { claimGM } from "@/src/lib/game";
import { useSession } from "@/src/lib/session";

export default function JoinSession() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const { player, wantsGM, setPlayer, setWantsGM } = useSession();

  async function join() {
    const trimmed = name.trim();
    if (!trimmed) {
      setStatus("Enter a name to join the court.");
      return;
    }

    setPlayer(trimmed);
    setStatus(null);

    if (!wantsGM) return;

    const claimed = await claimGM(trimmed);
    if (!claimed) {
      setStatus("Another player already holds the GM seal.");
      setWantsGM(false);
      return;
    }

    setStatus("You hold the GM seal for this session.");
  }

  return (
    <div className="border p-6 mb-8">
      <h2 className="text-xl">Enter the Court</h2>
      <p className="text-sm text-neutral-600 mt-1">
        Claim the name that matches your character sheet.
      </p>

      <input
        className="border p-2 mt-3 block w-full max-w-md"
        placeholder="Character name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="flex items-center gap-2 mt-3 text-sm">
        <input
          type="checkbox"
          checked={wantsGM}
          onChange={(e) => setWantsGM(e.target.checked)}
        />
        I am the Game Master
      </label>

      <button
        className="border mt-3 px-4 py-2"
        type="button"
        onClick={join}
      >
        Join Session
      </button>

      {player && (
        <p className="text-sm mt-3 text-neutral-700">
          Playing as <strong>{player}</strong>
          {wantsGM ? " (GM intent)" : ""}.
        </p>
      )}

      {status && (
        <p className="text-sm mt-2 text-amber-800" role="status">
          {status}
        </p>
      )}
    </div>
  );
}
