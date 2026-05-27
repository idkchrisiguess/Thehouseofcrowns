"use client";

import { useEffect, useState } from "react";

import { subscribeCharacters } from "@/src/lib/services/characters";
import type { Character } from "@/src/types/character";

export default function CharacterList() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeCharacters(
      (list) => {
        setError(null);
        setCharacters(list);
      },
      (err) => {
        setError(err.message);
      }
    );
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-xl mb-4">Candidates at Court</h2>

      {error && (
        <p className="text-red-600 text-sm mb-4" role="alert">
          {error}
        </p>
      )}

      {characters.length === 0 && !error && (
        <p className="text-sm text-neutral-500">
          The hall is empty — create a character to begin.
        </p>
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
