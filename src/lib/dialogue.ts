import {
    getRecentEvents
    }
    from "./chronicle";
    import {
        recordEvent
        }
        from "./chronicle";
    
    export async function generateDialogue(
    
    npc:string
    
    ){
    
    const history=
    
    await getRecentEvents();
    
    const context=
    
    history
    
    .map(
    e=>
    
    `${e.type}:
    ${e.text}`
    
    )
    
    .join(
    "\n"
    );
    
    const response=
    
    await fetch(
    
    "/api/narrate",
    
    {
    
    method:
    "POST",
    
    headers:{
    
    "Content-Type":
    "application/json"
    
    },
    
    body:
    
    JSON.stringify({
    
    prompt:`
    
    You are:
    
    ${npc}
    
    You live inside
    House of Crowns.
    
    Recent Events:
    
    ${context}
    
    Write:
    
    ONE statement.
    
    Stay in character.
    
    `
    
    })
    
    }
    
    );
    await recordEvent(

        "DIALOGUE",
        
        `${npc}
        spoke`
        
        );
    return response.json();
    
    }