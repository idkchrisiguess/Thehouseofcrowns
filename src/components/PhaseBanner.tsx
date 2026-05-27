"use client";

import {
useEffect,
useState
}
from "react";

import {
subscribeGame
}
from "@/src/lib/game";

export default function PhaseBanner(){

const[
game,
setGame
]=
useState<any>();

useEffect(()=>{

return subscribeGame(
setGame
);

},[]);

return(

<div
className="
sticky
top-0
bg-black
text-white
p-6
mb-6
"
>

🎬 EPISODE

{
game?.round
}

—

phase==="HOUSE"

?

"THE HOUSE AWAKENS"

:

phase

</div>

);

}