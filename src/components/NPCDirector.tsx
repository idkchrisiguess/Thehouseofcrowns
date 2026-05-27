"use client";

import {
useState
}
from "react";

import {
runDirector
}
from "@/src/lib/director";

export default function NPCDirector(){

const[
text,
setText
]=
useState("");

async function run(){

const result=

await runDirector();

setText(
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

🎭 NPC Director

</h2>

<button

className="
border
px-4
"

onClick={
run
}

>

Resolve NPC Agendas

</button>

<div
className="
mt-6
"
>

{
text
}

</div>

</div>

);

}