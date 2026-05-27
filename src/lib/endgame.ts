import {
    collection,
    getDocs
    }
    from "firebase/firestore";
    
    import {
    db
    }
    from "./firebase";
    
    export async function evaluateVictory(){
    
    const snap=
    
    await getDocs(
    
    collection(
    db,
    "characters"
    
    )
    
    );
    
    const chars=
    
    snap.docs.map(
    d=>d.data()
    );
    
    for(
    const c
    of
    chars
    ){
    
    if(
    c.influence>=10
    ){
    
    return{
    
    winner:
    c.name,
    
    ending:
    "SOVEREIGN"
    
    };
    
    }
    
    if(
    c.resolve<=0
    ){
    
    return{
    
    winner:
    c.name,
    
    ending:
    "CONSUMED"
    
    };
    
    }
    
    if(
    c.suspicion>=10
    ){
    
    return{
    
    winner:
    c.name,
    
    ending:
    "EXILED"
    
    };
    
    }
    
    }
    
    return null;
    
    }