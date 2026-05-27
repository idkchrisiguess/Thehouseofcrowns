"use client";

import { useState } from "react";

import { runDirector } from "@/src/lib/services/director";

export default function NPCDirector() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setError(null);

    try {
      const result = await runDirector();
      setText(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to resolve NPC agendas"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-8 mt-10">
      <h2>🎭 NPC Director</h2>

      <button
        type="button"
        className="border px-4 disabled:opacity-50"
        onClick={run}
        disabled={loading}
      >
        {loading ? "Resolving…" : "Resolve NPC Agendas"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6">{text}</div>
    </div>
  );
}
