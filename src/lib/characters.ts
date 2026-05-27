import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  updateDoc,
} from "firebase/firestore";

import { db } from "./firebase";
import type { Character } from "@/src/types/character";

export async function createCharacter(data: Omit<Character, "id">) {
  await addDoc(collection(db, "characters"), data);
}

export async function getCharacters(): Promise<Character[]> {
  const snapshot = await getDocs(collection(db, "characters"));

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      name: data.name as string,
      faction: data.faction as string,
      influence: data.influence as number,
      suspicion: data.suspicion as number,
      resolve: data.resolve as number,
      crownFavor: data.crownFavor as number,
    };
  });
}

export async function modifyCharacter(
  name: string,
  field: string,
  value: number
) {
  const snapshot = await getDocs(collection(db, "characters"));
  const target = snapshot.docs.find((docSnap) => docSnap.data().name === name);

  if (!target) return;

  await updateDoc(doc(db, "characters", target.id), {
    [field]: increment(value),
  });
}

export async function applyEffect(field: string, amount: number) {
  const snapshot = await getDocs(collection(db, "characters"));

  for (const docSnap of snapshot.docs) {
    await updateDoc(doc(db, "characters", docSnap.id), {
      [field]: increment(amount),
    });
  }
}
