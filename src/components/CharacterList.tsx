"use client";

import { useEffect, useState } from "react";

import { getCharacters } from "@/src/lib/characters";
import type { Character } from "@/src/types/character";

export default function CharacterList() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setError(null);
        const list = await getCharacters();
        setCharacters(list as Character[]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load characters");
      }
    }

    load();

    const timer = setInterval(load, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-xl mb-4">Current Candidates</h2>

      {error && (
        <p className="text-red-600 text-sm mb-4" role="alert">
          {error}
        </p>
      )}

      {characters.length === 0 && !error && (
        <p className="text-sm text-neutral-500">No characters yet.</p>
      )}

      {characters.map((c) => (
        <div key={c.id} className="border p-3 my-2">
          <div>{c.name}</div>
          <div>{c.faction}</div>
          <div>Influence: {c.influence}</div>
          <div>Suspicion: {c.suspicion}</div>
        </div>
      ))}
    </div>
  );
}
