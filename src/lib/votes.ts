import {
    addDoc,
    collection,
    getDocs,
    updateDoc,
    doc,
    onSnapshot
  } from "firebase/firestore";
  
  import { db } from "./firebase";
  import {
    recordEvent
    }
    from "./chronicle";
export async function castVote(voter: string, target: string) {
  await recordEvent("VOTE", `${voter} voted against ${target}`);
  
    await addDoc(
      collection(
        db,
        "votes"
      ),
      {
        voter,
        target,
        revealed:false,
        createdAt:Date.now()
      }
    );
  
  }
  
  export async function revealVotes(){
  
  const snap=
  await getDocs(
  collection(
  db,
  "votes"
  )
  );
  
  for(
  const v
  of
  snap.docs
  ){
  
  await updateDoc(
  
  doc(
  db,
  "votes",
  v.id
  ),
  
  {
  revealed:true
  }
  
  );
  
  }
  
  }
  
  export function subscribeVotes(
  callback:any
  ){
  
  return onSnapshot(
  
  collection(
  db,
  "votes"
  ),
  
  (snapshot)=>{
  
  callback(
  
  snapshot.docs.map(
  d=>({
  
  id:d.id,
  
  ...d.data()
  
  }))
  
  );
  
  }
  
  );
  
  }