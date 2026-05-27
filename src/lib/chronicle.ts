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
    
    export async function recordEvent(
    
    type:string,
    
    text:string
    
    ){
    
    await addDoc(
    
    collection(
    db,
    "chronicle"
    ),
    
    {
    
    type,
    
    text,
    
    createdAt:
    Date.now()
    
    }
    
    );
    
    }
    
    export function subscribeChronicle(
    
    callback:any
    
    ){
    
    return onSnapshot(
    
    collection(
    db,
    "chronicle"
    ),
    
    snap=>{
    
    const data=
    
    snap.docs
    
    .map(
    d=>({
    
    id:d.id,
    
    ...d.data()
    
    })
    
    )
    
    .sort(
    
    (
    a:any,
    b:any
    )=>
    
    b.createdAt-
    a.createdAt
    
    );
    
    callback(
    data
    );
    
    }
    
    );
    
    }
    import {
        getDocs
        } from "firebase/firestore";
        
        export async function getRecentEvents(){
        
        const snap=
        
        await getDocs(
        
        collection(
        db,
        "chronicle"
        
        )
        
        );
        
        return snap.docs
        
        .map(
        d=>
        d.data()
        )
        
        .sort(
        (
        a:any,
        b:any
        )=>
        
        b.createdAt-
        a.createdAt
        
        )
        
        .slice(
        0,
        10
        );
        
        }