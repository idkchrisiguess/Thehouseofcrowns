import {
    getNPCs
    }
    from "./npcs";
    
    import {
    recordEvent
    }
    from "./chronicle";
    
    import {
    getCharacters,
    
    modifyCharacter
    
    }
    from "./characters";
    
    export async function runDirector(){
    
    const npcs=
    
    await getNPCs();
    
    const chars=
    
    await getCharacters();
    
    const npc=
    
    npcs[
    Math.floor(
    Math.random()
    *
    npcs.length
    )
    ];
    
    const target=
    
    chars[
    Math.floor(
    Math.random()
    *
    chars.length
    )
    ];
    
    const actions=[
    
    async()=>{
    
    await modifyCharacter(
    
    target.name,
    
    "influence",
    
    1
    
    );
    
    return `${npc.name}
    recruited
    ${target.name}
    (+1 Influence)`;
    
    },
    
    async()=>{
    
    await modifyCharacter(
    
    target.name,
    
    "suspicion",
    
    2
    
    );
    
    return `${npc.name}
    betrayed
    ${target.name}
    (+2 Suspicion)`;
    
    },
    
    async()=>{
    
    await modifyCharacter(
    
    target.name,
    
    "resolve",
    
    -1
    
    );
    
    return `${npc.name}
    pressured
    ${target.name}
    (-1 Resolve)`;
    
    }
    
    ];
    
    const result=
    
    await actions[
    
    Math.floor(
    Math.random()
    *
    actions.length
    )
    
    ]();
    
    await recordEvent(
    
    "NPC",
    
    result
    
    );
    
    return result;
    
    }