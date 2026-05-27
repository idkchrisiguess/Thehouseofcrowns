"use client";

import { useState } from "react";

import { assignObjectives } from "@/src/lib/objectives";
import { useIsGM } from "@/src/lib/gm";
import { useSession } from "@/src/lib/session";

export default function ObjectivePanel() {
  const isGM = useIsGM();
  const { player } = useSession();
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function assign() {
    setBusy(true);
    try {
      await assignObjectives(player);
      setDone(true);
    } finally {
      setBusy(false);
    }
  }

  if (!isGM) {
    return null;
  }

  return (
    <div className="border p-6 mt-10">
      <h2>Secret Objectives (GM)</h2>
      <p className="text-sm text-neutral-600 mt-1">
        Deal hidden agendas once every character has joined the court.
      </p>

      <button
        type="button"
        className="border px-4 py-2 mt-3 disabled:opacity-50"
        onClick={assign}
        disabled={busy}
      >
        {busy ? "Dealing…" : "Assign objectives"}
      </button>

      {done && (
        <p className="mt-4 text-sm text-green-800">
          Objectives dealt. Players may consult their private scrolls.
        </p>
      )}
    </div>
  );
}
