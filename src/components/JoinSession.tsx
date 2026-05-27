"use client";

import { useState } from "react";

import { useSession } from "@/src/lib/session";

export default function JoinSession() {
  const [name, setName] = useState("");
  const { setPlayer } = useSession();

  return (
    <div className="border p-6 mb-8">
      <h2 className="text-xl">Join Session</h2>

      <input
        className="border p-2 mt-3"
        placeholder="Character Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        className="border ml-3 px-4"
        type="button"
        onClick={() => setPlayer(name.trim())}
      >
        Join
      </button>
    </div>
  );
}
