import {
    getRecentEvents
    }
    from "./chronicle";
    
    export async function narrate(){
    
    const events=
    
    await getRecentEvents();
    
    const history=
    
    events
    
    .map(
    e=>
    
    `${e.type}:
    ${e.text}`
    
    )
    
    .join(
    "\n"
    );
    
    const prompt=`
    
    You are the narrator
    for House of Crowns.
    
    World:
    
    Living palace.
    
    Political horror.
    
    Current history:
    
    ${history}
    
    Generate:
    
    1.
    Session Summary
    
    2.
    Current Tension
    
    3.
    Predicted Consequence
    
    Write dramatically.
    
    `;
    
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
    
    prompt
    
    })
    
    }
    
    );
    
    return response.json();
    
    }