import {
  addDoc,
  collection,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "./firebase";
import type { Relationship } from "@/src/types/relationship";

export type { Relationship };

export async function updateRelationship(
  from: string,
  to: string,
  value: number
) {
  await addDoc(collection(db, "relationships"), {
    from,
    to,
    value,
    createdAt: Date.now(),
  });
}

export function subscribeRelationships(
  callback: (relationships: Relationship[]) => void
): Unsubscribe {
  return onSnapshot(collection(db, "relationships"), (snap) => {
    callback(
      snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Relationship, "id">),
      }))
    );
  });
}
