import {
    addDoc,
    collection,
    onSnapshot
    }
    from "firebase/firestore";
    
    import {
    db
    }
    from "./firebase";

export type Relationship = {
  id?: string;
  from: string;
  to: string;
  value: number;
  createdAt?: number;
};
    
    export async function updateRelationship(
    
    from:string,
    
    to:string,
    
    value:number
    
    ){
    
    await addDoc(
    
    collection(
    db,
    "relationships"
    ),
    
    {
    
    from,
    
    to,
    
    value,
    
    createdAt:
    Date.now()
    
    }
    
    );
    
    }
    
    export function subscribeRelationships(
    
    callback:any
    
    ){
    
    return onSnapshot(
    
    collection(
    db,
    "relationships"
    ),
    
    snap=>{
    
    callback(
    
    snap.docs.map(
    d=>({
    
    id:d.id,
    
    ...d.data()
    
    })
    
    )
    
    );
    
    }
    
    );
    
    }