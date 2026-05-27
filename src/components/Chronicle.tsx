"use client";

import { useEffect, useState } from "react";

import { subscribeChronicle } from "@/src/lib/services/chronicle";
import { CHRONICLE_EVENT_TYPE } from "@/src/lib/constants";
import type { ChronicleEntry } from "@/src/types/chronicle";

export default function Chronicle() {
  const [events, setEvents] = useState<ChronicleEntry[]>([]);

  useEffect(() => {
    return subscribeChronicle(setEvents);
  }, []);

  return (
    <div className="border p-8 mt-10">
      <h2>📜 Chronicle</h2>

      {events.length === 0 && (
        <p className="text-sm text-neutral-500 mt-3">
          The scroll is blank — deeds not yet written.
        </p>
      )}

      {events.map((e) => (
        <div key={e.id} className="py-2 text-sm">
          {e.type === CHRONICLE_EVENT_TYPE.ROLL && "🎲"}
          {e.type === CHRONICLE_EVENT_TYPE.VOTE && "🗳"}
          {e.type === CHRONICLE_EVENT_TYPE.HOUSE && "🏛"}
          {e.type === CHRONICLE_EVENT_TYPE.ENDING && "👑"}
          {e.type === CHRONICLE_EVENT_TYPE.NPC && "🎭"}{" "}
          {e.text}
        </div>
      ))}
    </div>
  );
}
