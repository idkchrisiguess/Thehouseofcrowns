export type CanonNPC = {

    id:string
    
    name:string
    
    faction:string
    
    archetype:string
    
    coreDesire:string
    
    coreFear:string
    
    falseBelief:string
    
    voiceStyle:string
    
    agenda:string
    
    status:
    "ACTIVE"|
    "BROKEN"|
    "CONSUMED"
    
    };
    
    export type Consequence = {
    
    id:string
    
    type:
    "SCANDAL"|
    "DEBT"|
    "OATH"|
    "EXPOSURE"
    
    severity:number
    
    source:string
    
    target:string
    
    resolved:boolean
    
    };
    
    export type NarrativePhase =
    
    "ARRIVAL"|
    "CONCLAVE"|
    "BETRAYAL"|
    "HOUSE_AWAKENS"|
    "RECKONING"|
    "AFTERMATH";
    
    export type StoryState = {
    
    act:number
    
    chapter:number
    
    phase:NarrativePhase
    
    houseState:
    "DORMANT"|
    "HUNGRY"|
    "AWAKE"
    
    tone:
    "STABLE"|
    "FRACTURED"|
    "COLLAPSING"
    
    };