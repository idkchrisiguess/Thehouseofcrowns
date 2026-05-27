"use client";

import {
useEffect,
useState
}
from "react";

import {
subscribeChronicle
}
from "@/src/lib/chronicle";

export default function Chronicle(){

const[
events,
setEvents
]=
useState<any[]>(
[]
);

useEffect(()=>{

return subscribeChronicle(
setEvents
);

},[]);

return(

<div
className="
border
p-8
mt-10
"
>

<h2>

📜 Chronicle

</h2>

{

events.map(
e=>(

<div
key={
e.id
}

className="
py-2
"
>

{

e.type==="ROLL"

&&
"🎲"

}

{

e.type==="VOTE"

&&
"🗳"

}

{

e.type==="HOUSE"

&&
"🏛"

}

{

e.type==="ENDING"

&&
"👑"

}

{

e.type==="NPC"

&&
"🎭"

}

{" "}

{
e.text
}

</div>

)

)

}

</div>

);

}