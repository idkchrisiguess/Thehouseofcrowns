import {
    addDoc,
    collection,
    onSnapshot,
    orderBy,
    query,
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  
  export async function rollDice(
    player: string,
    sides = 20
  ) {
    const result =
      Math.floor(
        Math.random() *
        sides
      ) + 1;
  
    await addDoc(
      collection(
        db,
        "rolls"
      ),
      {
        player,
        result,
        createdAt:
          Date.now(),
      }
    );
  
    return result;
  }
  
  export function subscribeRolls(
    callback: any
  ) {
  
    const q =
      query(
        collection(
          db,
          "rolls"
        ),
        orderBy(
          "createdAt",
          "desc"
        )
      );
  
    return onSnapshot(
      q,
      (
        snapshot
      ) => {
  
        callback(
  
          snapshot.docs.map(
            d=>({
  
              id:d.id,
  
              ...d.data()
  
            })
  
          )
  
        );
  
      }
  
    );
  
  }