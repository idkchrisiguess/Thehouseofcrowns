import {
    addDoc,
    collection
    }
    from "firebase/firestore";
    
    import {
    db
    }
    from "./firebase";
    
    export async function createConsequence(
    
    type:string,
    
    source:string,
    
    target:string,
    
    severity:number
    
    ){
    
    await addDoc(
    
    collection(
    db,
    "consequences"
    ),
    
    {
    
    type,
    
    source,
    
    target,
    
    severity,
    
    resolved:false,
    
    createdAt:
    Date.now()
    
    }
    
    );
    
    }