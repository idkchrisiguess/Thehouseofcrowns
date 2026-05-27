import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  runTransaction,
  writeBatch,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "../firebase";
import { auditFields } from "@/src/lib/audit";
import type { Vote } from "@/src/types/vote";

export async function castVote(
  voter: string,
  target: string,
  updatedBy?: string
) {
  const actor = updatedBy ?? voter;
  const audit = auditFields(actor);
  const now = Date.now();
  const batch = writeBatch(db);

  batch.set(doc(collection(db, "votes")), {
    voter,
    target,
    revealed: false,
    createdAt: now,
    ...audit,
  });

  batch.set(doc(collection(db, "chronicle")), {
    type: "VOTE",
    text: `${voter} voted against ${target}`,
    createdAt: now,
    ...audit,
  });

  await batch.commit();
}

export async function revealVotes(updatedBy: string) {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to reveal votes.");
  }
  const audit = auditFields(actor);
  const preliminary = await getDocs(collection(db, "votes"));

  if (preliminary.empty) return;

  const refs = preliminary.docs.map((voteDoc) => voteDoc.ref);

  await runTransaction(db, async (tx) => {
    for (const ref of refs) {
      const voteDoc = await tx.get(ref);
      if (!voteDoc.exists()) continue;
      if (voteDoc.data().revealed === true) continue;
      tx.update(ref, {
        revealed: true,
        ...audit,
      });
    }
  });
}

export function subscribeVotes(
  callback: (votes: Vote[]) => void
): Unsubscribe {
  return onSnapshot(collection(db, "votes"), (snapshot) => {
    callback(
      snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Vote, "id">),
      }))
    );
  });
}
