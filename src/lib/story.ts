const FLOW=[

    "ARRIVAL",
    
    "CONCLAVE",
    
    "BETRAYAL",
    
    "HOUSE_AWAKENS",
    
    "RECKONING",
    
    "AFTERMATH"
    
    ];
    
    export function nextNarrativePhase(
    
    current:string
    
    ){
    
    const index=
    
    FLOW.indexOf(
    current
    );
    
    return FLOW[
    (index+1)
    %
    FLOW.length
    ];
    
    }