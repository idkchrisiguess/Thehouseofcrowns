"use client";

import {
useState
}
from "react";

import {
evaluateVictory
}
from "@/src/lib/endgame";

export default function EndingScreen(){

const[
ending,
setEnding
]=
useState<any>(
null
);

async function check(){

const result=

await evaluateVictory();

setEnding(
result
);

}

return(

<div
className="
border
p-8
mt-10
"
>

<h2>

Final Outcome

</h2>

<button

className="
border
px-4
"

onClick={
check
}

>

Check Ending

</button>

{

ending&&(

<div
className="
mt-6
"
>

<h1
className="
text-3xl
"
>

{

ending.ending==="SOVEREIGN"

&&
"👑"

}

{

ending.ending==="CONSUMED"

&&
"🏛"

}

{

ending.ending==="EXILED"

&&
"⚔"

}

</h1>

<div>

{
ending.winner
}

</div>

<div>

{
ending.ending
}

</div>

</div>

)

}

</div>

);

}