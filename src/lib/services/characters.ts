import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  onSnapshot,
  updateDoc,
  writeBatch,
} from "firebase/firestore";

import { db } from "../firebase";
import type { Character } from "@/src/types/character";

const CHARACTER_FIELDS = [
  "influence",
  "suspicion",
  "resolve",
  "crownFavor",
] as const;

export type CharacterStatField = (typeof CHARACTER_FIELDS)[number];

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

export function subscribeCharacters(
  callback: (characters: Character[]) => void,
  onError?: (error: Error) => void
) {
  return onSnapshot(
    collection(db, "characters"),
    (snapshot) => {
      callback(
        snapshot.docs.map((docSnap) => {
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
        })
      );
    },
    (err) => onError?.(err)
  );
}

export async function modifyCharacter(
  characterId: string,
  field: CharacterStatField,
  value: number
) {
  if (!characterId || !CHARACTER_FIELDS.includes(field)) return;

  await updateDoc(doc(db, "characters", characterId), {
    [field]: increment(value),
  });
}

export async function applyEffect(field: CharacterStatField, amount: number) {
  if (!CHARACTER_FIELDS.includes(field)) return;

  const snapshot = await getDocs(collection(db, "characters"));
  const batch = writeBatch(db);

  for (const docSnap of snapshot.docs) {
    batch.update(doc(db, "characters", docSnap.id), {
      [field]: increment(amount),
    });
  }

  await batch.commit();
}
