import { addDoc, collection } from "firebase/firestore";

import { db } from "./firebase";
import { applyEffect } from "./characters";
import { recordEvent } from "./chronicle";
import { auditFields } from "@/src/lib/audit";
import type { HouseEventTemplate } from "@/src/types/house-event";

const EVENTS: HouseEventTemplate[] = [
  {
    name: "Golden Hunger",
    effect: "resolve",
    value: -1,
  },
  {
    name: "Crown Watches",
    effect: "suspicion",
    value: 1,
  },
  {
    name: "Walls Shift",
    effect: "influence",
    value: -1,
  },
  {
    name: "House Sleeps",
    effect: null,
    value: 0,
  },
];

export type { HouseEventTemplate as HouseEvent };

export async function triggerHouseEvent(updatedBy = "") {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to trigger house events.");
  }

  const event =
    EVENTS[Math.floor(Math.random() * EVENTS.length)];

  if (event.effect) {
    await applyEffect(event.effect, event.value);
  }

  await addDoc(collection(db, "events"), {
    name: event.name,
    effect: event.effect,
    value: event.value,
    createdAt: Date.now(),
    ...auditFields(actor),
  });

  await recordEvent("HOUSE", event.name, actor);

  return event;
}
