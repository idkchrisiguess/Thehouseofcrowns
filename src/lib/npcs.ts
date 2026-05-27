import {
    addDoc,
    collection,
    getDocs
    }
    from "firebase/firestore";
    
    import {
    db
    }
    from "./firebase";
    import {
        doc,
        updateDoc
        }
        from "firebase/firestore";

export type NPC = {
  id?: string;
  name: string;
  trait: string;
  trust?: Record<string, number>;
};
    

    
    const NPCS=[

        {
        name:
        "Lady Beatrice",
        
        trait:
        "Protective",
        
        agenda:
        "Recruit Allies",
        
        favor:0
        
        },
        
        {
        name:
        "Archon Malichor",
        
        trait:
        "Suspicious",
        
        agenda:
        "Expose Traitors",
        
        favor:0
        
        },
        
        {
        name:
        "Brother Hollow",
        
        trait:
        "Manipulative",
        
        agenda:
        "Increase Chaos",
        
        favor:0
        
        },
        
        {
        name:
        "Speaker Vey",
        
        trait:
        "Ambitious",
        
        agenda:
        "Control Votes",
        
        favor:0
        
        }
        
        ];
    
    
    export async function seedNPCs(){
    
    const existing=
    
    await getDocs(
    
    collection(
    db,
    "npcs"
    
    )
    
    );
    
    if(
    !existing.empty
    )
    
    return;
    
    for(
    const npc
    of
    NPCS
    ){
    
    await addDoc(
    
    collection(
    db,
    "npcs"
    ),
    
    {
    
    ...npc,
    
    memory:{},

reputation:{},

lastAction:null
    
    }
    
    );
    
    }
    
    }
    
export async function getNPCs(): Promise<NPC[]>{
    
    const snap=
    
    await getDocs(
    
    collection(
    db,
    "npcs"
    
    )
    
    );
    
return snap.docs.map((d) => {
const data = d.data();
return {
id: d.id,
name: data.name as string,
trait: data.trait as string,
trust: (data.trust as Record<string, number> | undefined) ?? {},
};
});
}
export async function updateNPCMemory(

    npcId:string,
    
    player:string,
    
    delta:number
    
    ){
    
    const snap=
    
    await getDocs(
    
    collection(
    db,
    "npcs"
    
    )
    
    );
    
    const npc=
    
    snap.docs.find(
    n=>
    n.id===npcId
    );
    
    if(
    !npc
    )
    
    return;
    
    const data=
    
    npc.data();
    
    const memory=
    
    data.memory||{};
    
    memory[player]=
    
    (
    memory[player]
    ||
    0
    )+delta;
    
    await updateDoc(
    
    doc(
    db,
    "npcs",
    npcId
    ),
    
    {
    
    memory
    
    }
    
    );
    
    }