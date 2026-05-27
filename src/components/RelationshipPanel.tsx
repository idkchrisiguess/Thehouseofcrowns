"use client";

import {
useState
}
from "react";

import {
updateRelationship
}
from "@/src/lib/relationships";

import {
useSession
}
from "@/src/lib/session";

export default function RelationshipPanel(){

const{
player
}=

useSession();

const[
target,
setTarget
]=useState("");

const[
value,
setValue
]=useState(0);

async function save(){

if(
!player
)return;

await updateRelationship(

player,

target,

value

);

setTarget("");

setValue(0);

}

return(

<div
className="
border
p-6
mt-10
"
>

<h2>

Relationships

</h2>

<div>

Current:
<strong>

{
player
||

"None"

}

</strong>

</div>

<input

className="
border
block
mt-3
"

placeholder="
Target
"

value={
target
}

onChange={
e=>
setTarget(
e.target.value
)
}

/>

<input

className="
border
block
mt-3
"

type="
number
"

min={
-5
}

max={
5
}

value={
value
}

onChange={
e=>

setValue(

Number(
e.target.value
)

)

}

/>

<button

className="
border
px-4
mt-4
"

onClick={
save
}

>

Update Trust

</button>

</div>

);

}