"use client";

import { useState } from "react";
import { createCharacter } from "@/src/lib/services/characters";

export default function CharacterSheet() {
  const [name, setName] = useState("");
  const [faction, setFaction] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!name.trim() || !faction.trim()) {
      setError("Name and faction are required.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await createCharacter({
        name: name.trim(),
        faction: faction.trim(),
        influence: 5,
        suspicion: 0,
        resolve: 10,
        crownFavor: 0,
      });

      setName("");
      setFaction("");
      alert("Your petition is entered at court.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to create character";
      setError(message);
      console.error("createCharacter failed:", err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">Petition the Court</h1>
      <p className="text-sm text-neutral-600 mb-4">
        Register a new candidate before the GM deals secret objectives.
      </p>

      <input
        className="border p-2 mb-2 block"
        placeholder="Character name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 mb-4 block"
        placeholder="Faction"
        value={faction}
        onChange={(e) => setFaction(e.target.value)}
      />

      {error && (
        <p className="text-red-600 mb-4 text-sm" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        className="border px-4 py-2 disabled:opacity-50"
        onClick={submit}
        disabled={saving}
      >
        {saving ? "Entering court…" : "Create character"}
      </button>
    </main>
  );
}
