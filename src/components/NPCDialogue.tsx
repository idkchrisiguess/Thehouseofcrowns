"use client";

import { useState } from "react";

import { generateDialogue } from "@/src/lib/services/dialogue";

export default function NPCDialogue() {
  const [npc, setNPC] = useState("Lady Beatrice");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function speak() {
    setLoading(true);
    setError(null);

    try {
      const result = await generateDialogue(npc);
      setText(result.text ?? "");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate dialogue"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-8 mt-10">
      <h2>🗣 NPC Dialogue</h2>

      <select
        value={npc}
        onChange={(e) => setNPC(e.target.value)}
      >
        <option>Lady Beatrice</option>
        <option>Archon Malichor</option>
        <option>Brother Hollow</option>
        <option>Speaker Vey</option>
      </select>

      <button
        type="button"
        className="border ml-3 px-4 disabled:opacity-50"
        onClick={speak}
        disabled={loading}
      >
        {loading ? "..." : "Speak"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 italic">{text}</div>
    </div>
  );
}
