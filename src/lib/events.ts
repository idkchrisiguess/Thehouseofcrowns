import {
    addDoc,
    collection
    }
    from "firebase/firestore";
    
    import {
    db
    }
    from "./firebase";
    
    import {
    applyEffect
    }
    from "./characters";

    import {
    recordEvent
    }
    from "./chronicle";
    export type HouseEvent = {
    name: string;
    effect: string | null;
    value: number;
    };

    const EVENTS: HouseEvent[] = [
    
    {
    name:
    "Golden Hunger",
    
    effect:
    "resolve",
    
    value:-1
    },
    
    {
    name:
    "Crown Watches",
    
    effect:
    "suspicion",
    
    value:1
    },
    
    {
    name:
    "Walls Shift",
    
    effect:
    "influence",
    
    value:-1
    },
    
    {
    name:
    "House Sleeps",
    
    effect:
    null,
    
    value:0
    }
    
    ];
    
    export async function triggerHouseEvent(){
    
    const event=
    
    EVENTS[
    Math.floor(
    Math.random()
    *
    EVENTS.length
    )
    ];
    
    if(
    event.effect
    ){
    
    await applyEffect(
    
    event.effect,
    
    event.value
    
    );
    
    }
    
    await addDoc(
    
    collection(
    db,
    "events"
    ),
    
    {
    
    name:
    event.name,
    
    effect:
    event.effect,
    
    value:
    event.value,
    
    createdAt:
    Date.now()
    
    }
    
    );

    await recordEvent(
    "HOUSE",
    event.name
    );
    
    return event;
    
    }