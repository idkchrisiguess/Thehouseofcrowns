import {
  addDoc,
  collection,
  onSnapshot,
  getDocs,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "../firebase";
import { auditFields } from "@/src/lib/audit";
import type { ChronicleEntry } from "@/src/types/chronicle";

export async function recordEvent(
  type: string,
  text: string,
  updatedBy = ""
) {
  await addDoc(collection(db, "chronicle"), {
    type,
    text,
    createdAt: Date.now(),
    ...auditFields(updatedBy),
  });
}

export function subscribeChronicle(
  callback: (entries: ChronicleEntry[]) => void
): Unsubscribe {
  return onSnapshot(collection(db, "chronicle"), (snap) => {
    const data = snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ChronicleEntry, "id">),
      }))
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));

    callback(data);
  });
}

export async function getRecentEvents(): Promise<ChronicleEntry[]> {
  const snap = await getDocs(collection(db, "chronicle"));

  return snap.docs
    .map((d) => d.data() as ChronicleEntry)
    .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
    .slice(0, 10);
}
