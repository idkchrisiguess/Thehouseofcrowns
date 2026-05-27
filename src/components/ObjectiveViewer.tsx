"use client";

import { useEffect, useMemo, useState } from "react";

import {
  objectivesForPlayer,
  subscribeObjectives,
  type Objective,
} from "@/src/lib/objectives";
import { useSession } from "@/src/lib/session";

export default function ObjectiveViewer() {
  const { player: name } = useSession();
  const [objectives, setObjectives] = useState<Objective[]>([]);

  useEffect(() => {
    return subscribeObjectives(setObjectives);
  }, []);

  const mine = useMemo(
    () => objectivesForPlayer(objectives, name),
    [objectives, name]
  );

  const trimmed = name.trim();
  const hasPlayer = trimmed.length > 0;

  return (
    <div className="border p-6 mt-10">
      <h2>My Objective</h2>

      {!hasPlayer && (
        <p className="text-sm text-neutral-500">
          Join the session above with your character name to see your secret
          objective.
        </p>
      )}

      {hasPlayer && mine.length === 0 && (
        <p className="text-sm text-neutral-500">
          No objective found for &ldquo;{trimmed}&rdquo;. Ask the GM to assign
          objectives.
        </p>
      )}

      {mine.map((o) => (
        <div key={o.id ?? `${o.player}-${o.title}`} className="mt-4">
          <div className="font-medium">🏛 {o.title}</div>
          <div className="text-sm mt-1">{o.description}</div>
          {o.completed && (
            <div className="text-sm text-green-700 mt-1">Completed</div>
          )}
        </div>
      ))}
    </div>
  );
}
