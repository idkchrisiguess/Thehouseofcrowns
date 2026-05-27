import {
    doc,
    setDoc,
    updateDoc,
    getDoc,
    onSnapshot
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  
  const GAME = "current";
  
  export async function initGame() {
    const ref =
      doc(
        db,
        "game",
        GAME
      );
  
    const existing =
      await getDoc(
        ref
      );
  
    if (
      existing.exists()
    )
      return;
  
    await setDoc(
      ref,
      {
        round: 1,
  
        phase:
          "LOBBY",
  
        votingOpen:
          false,
  
        houseActive:
          false
      }
    );
  }
  
  export async function setPhase(
    phase:string
  ){
  
  await updateDoc(
  
  doc(
  db,
  "game",
  GAME
  ),
  
  {
  
  phase,
  
  votingOpen:
  phase==="VOTING",
  
  houseActive:
  phase==="HOUSE"
  
  }
  
  );
  
  }
  
  export async function nextRound(){
  
  const ref=
  doc(
  db,
  "game",
  GAME
  );
  
  const snap=
  await getDoc(
  ref);
  
  const current=
  snap.data();
  
  await updateDoc(
  
  ref,
  
  {
  
  round:
  current?.round+1,
  
  phase:
  "LOBBY",
  
  votingOpen:
  false,
  
  houseActive:
  false
  
  }
  
  );
  
  }
  
  export function subscribeGame(
  callback:any
  ){
  
  return onSnapshot(
  
  doc(
  db,
  "game",
  GAME
  ),
  
  snap=>
  callback(
  snap.data()
  )
  
  );
  
  }