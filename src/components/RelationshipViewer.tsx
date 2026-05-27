"use client";

import {
useEffect,
useState
}
from "react";

import {
subscribeRelationships
}
from "@/src/lib/relationships";

import {
useSession
}
from "@/src/lib/session";

import type { Relationship } from "@/src/lib/relationships";

export default function Viewer(){

const{
player
}=

useSession();

const[
list,
setList
]=
useState<Relationship[]>(
[]
);

useEffect(()=>{

return subscribeRelationships(
setList
);

},[]);

const mine=

list.filter(
r=>
r.from===player
);

return(

<div
className="
border
p-6
mt-10
"
>

<h2>

Relationship Web

</h2>

{

mine.map(
r=>(

<div
key={
r.id
}
>

{

r.value>=0

?

"🤝"

:

"⚔"

}

{" "}

{
r.to
}

(

{
r.value
}

)

</div>

)

)

}

</div>

);

}