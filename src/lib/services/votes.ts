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
import { createConsequence } from "@/src/lib/consequences";
import { recordEvent } from "@/src/lib/chronicle";
import type { Vote } from "@/src/types/vote";

async function isAlliedVote(voter: string, target: string): Promise<boolean> {
  const relationshipSnap = await getDocs(collection(db, "relationships"));
  const docs = Array.isArray(
    (relationshipSnap as { docs?: unknown[] } | undefined)?.docs
  )
    ? ((relationshipSnap as { docs: unknown[] }).docs as Array<{
        data?: () => Record<string, unknown>;
      }>)
    : [];
  const latest = docs
    .map((docSnap) =>
      typeof docSnap.data === "function" ? docSnap.data() : {}
    )
    .filter(
      (entry) =>
        (entry.from as string | undefined) === voter &&
        (entry.to as string | undefined) === target
    )
    .sort(
      (a, b) =>
        Number((b.createdAt as number | undefined) ?? 0) -
        Number((a.createdAt as number | undefined) ?? 0)
    )[0];

  return Number((latest?.value as number | undefined) ?? 0) > 0;
}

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

  if (await isAlliedVote(voter, target)) {
    await createConsequence("SCANDAL", voter, target, 2);
    await recordEvent("SCANDAL", `${voter} betrayed ally ${target}`, actor);
  }
}

export async function revealVotes(updatedBy: string) {
  const actor = updatedBy.trim();
  if (!actor) {
    throw new Error("GM identity is required to reveal votes.");
  }
  const audit = auditFields(actor);
  const preliminary = await getDocs(collection(db, "votes"));

  if (preliminary.empty) return;

  const docs = Array.isArray((preliminary as { docs?: unknown[] }).docs)
    ? ((preliminary as { docs: unknown[] }).docs as Array<{
        ref: unknown;
        data?: () => Record<string, unknown>;
      }>)
    : [];

  const pendingVotes = docs
    .map((voteDoc) => ({
      ref: voteDoc.ref,
      voter:
        typeof voteDoc.data === "function"
          ? (voteDoc.data().voter as string)
          : "",
      target:
        typeof voteDoc.data === "function"
          ? (voteDoc.data().target as string)
          : "",
      revealed:
        typeof voteDoc.data === "function"
          ? (voteDoc.data().revealed as boolean)
          : false,
    }))
    .filter((vote) => vote.revealed !== true);

  const refs = pendingVotes.map((vote) => vote.ref);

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

  for (const vote of pendingVotes) {
    if (!vote.voter || !vote.target) continue;
    await createConsequence("EXPOSURE", vote.voter, vote.target, 1);
    await recordEvent(
      "EXPOSURE",
      `${vote.voter} was exposed voting against ${vote.target}`,
      actor
    );
  }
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
