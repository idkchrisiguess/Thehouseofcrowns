"use client";

import {
useEffect,
useState
}
from "react";

import {
subscribeRolls
}
from "@/src/lib/dice";

export default function SessionFeed(){

const[
rolls,
setRolls
]=useState<any[]>([]);

useEffect(()=>{

const unsub=

subscribeRolls(
setRolls
);

return()=>unsub();

},[]);

return(

<div
className="
border
p-6
mt-10
"
>

<h2
className="
text-xl
mb-4
"
>

Session Feed

</h2>

{

rolls.map(
r=>(

<div

key={
r.id
}

className="
border-b
py-2
"

>

🎲

<strong>

{r.player}

</strong>

rolled

{r.result}

</div>

)

)

}

</div>

);

}