"use client";

import { useState } from "react";

import { triggerHouseEvent, type HouseEvent } from "@/src/lib/events";
import { useGame } from "@/src/lib/useGame";
export default function HousePanel() {
  const game = useGame();
  const [event, setEvent] = useState<HouseEvent | null>(null);

  async function trigger() {
    const result = await triggerHouseEvent();
    setEvent(result);
  }

  return (
    <div className="border p-6 mt-10 bg-black text-white">
      <h2>🏛 House of Crowns</h2>

      <button

disabled={
game?.phase!=="HOUSE"
}

className="
border
px-4
disabled:opacity-30
"

onClick={
trigger
}

>

Cast House Event

</button>

      {event && (
        <div className="mt-4">
          <div>{event.name}</div>
          <div>
            {event.effect
              ? `${event.value > 0 ? "+" : ""}${event.value} ${event.effect}`
              : "No effect"}
          </div>
        </div>
      )}
    </div>
  );
}
