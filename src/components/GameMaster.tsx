"use client";

import {
useEffect,
useState
}
from "react";
import { seedNPCs } from "@/src/lib/npcs";

import {

initGame,

subscribeGame,

setPhase,

nextRound

}

from "@/src/lib/game";

export default function GM(){

const[
game,
setGame
]=
useState<any>();

useEffect(()=>{
seedNPCs();
initGame();

return subscribeGame(
setGame
);

},[]);

return(

<div
className="
border
p-8
mb-10
"
>

<h1>

🎭 GM Screen

</h1>

<div>

Round:
{
game?.round
}

</div>

<div>

Phase:

<strong>

{
game?.phase
}

</strong>

</div>

<div
className="
flex
gap-2
mt-6
"
>

<button
onClick={()=>

setPhase(
"LOBBY"
)

}
>

Lobby

</button>

<button
onClick={()=>

setPhase(
"VOTING"
)

}
>

Voting

</button>

<button
onClick={()=>

setPhase(
"REVEAL"
)

}
>

Reveal

</button>

<button
onClick={()=>

setPhase(
"HOUSE"
)

}
>

House

</button>

<button
onClick={
nextRound
}
>

Next Round

</button>

</div>

</div>

);

}