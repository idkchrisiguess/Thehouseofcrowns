import {
  addDoc,
  collection,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./firebase";

export type Objective = {
  id?: string;
  player: string;
  title: string;
  description: string;
  completed: boolean;
};
    
    const OBJECTIVES=[
    
    {
    title:
    "Become Sovereign",
    
    description:
    "Reach Influence 10"
    },
    
    {
    title:
    "Destroy the House",
    
    description:
    "Trigger 3 House events"
    },
    
    {
    title:
    "Remain Hidden",
    
    description:
    "End with Suspicion under 3"
    },
    
    {
    title:
    "Control the Vote",
    
    description:
    "Survive 3 Conclaves"
    },
    
    {
    title:
    "Protect Another",
    
    description:
    "Keep one player alive"
    
    }
    
    ];
    
    export async function assignObjectives(){
    
    const chars=
    
    await getDocs(
    
    collection(
    db,
    "characters"
    )
    
    );
    
    for(
    const c
    of
    chars.docs
    ){
    
    const obj=
    
    OBJECTIVES[
    Math.floor(
    Math.random()
    *
    OBJECTIVES.length
    )
    ];
    
    await addDoc(
    
    collection(
    db,
    "objectives"
    ),
    
    {
    
    player: String(c.data().name).trim(),
    
    ...obj,
    
    completed:false
    
    }
    
    );
    
    }
}

export function subscribeObjectives(
  callback: (objectives: Objective[]) => void
) {
  return onSnapshot(collection(db, "objectives"), (snapshot) => {
    callback(
      snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<Objective, "id">),
      }))
    );
  });
}

export function objectivesForPlayer(
  objectives: Objective[],
  playerName: string
): Objective[] {
  const query = playerName.trim().toLowerCase();
  if (!query) return [];

  return objectives.filter(
    (o) => o.player.trim().toLowerCase() === query
  );
}